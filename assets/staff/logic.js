/*
  Staff app: the pure logic (records in, results out, no text, no DOM). Runs in the browser and in Node
  (tests/staff/logic.test.js). Mechanics follow the MKG owner view (today.js, crewday.js, money.js);
  the data and wording are this template's own.

    availability(date, ctx)   which windows a customer can book on a day
    derive(src)               the owner's Today items, by question, in priority order
    daySpan / suggest / dayShares / payday   end-of-day crew cost math (cents exact)
*/
(function (root) {
  "use strict";

  var CLOSED = { done: true, cancelled: true, declined: true };
  var OPEN_SHIFT_HOURS = 12;
  var LOOKBACK_DAYS = 14;
  var WAITING_SHOWN = 5;
  var BOOK_AHEAD_MIN = 120;   // a customer can't book a window starting less than 2 hours from now

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(day) { var p = day.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(day, n) { var d = parse(day); d.setDate(d.getDate() + n); return ymd(d); }
  function weekday(day) { return parse(day).getDay(); }   // 0 = Sunday
  function slotMs(day, slot) {
    var m = /^(\d{2})(\d{2})$/.exec(slot || ""), d = parse(day);
    d.setHours(m ? +m[1] : 8, m ? +m[2] : 0, 0, 0);
    return d.getTime();
  }
  function round2(n) { return Math.round(n * 100) / 100; }
  function active(r) { return !CLOSED[r.status || "new"]; }

  // ---------- customer booking ----------
  /*
    ctx = { now: ms, slots: ["0800", …], capacity: jobs per window, openDays: [weekday numbers],
            days: { "YYYY-MM-DD": { closed, blockedSlots: [] } }, bookings: [{ date, slot, status }],
            horizon: days ahead customers may book }
    → { date, state: "open" | "closed" | "past" | "beyond", windows: [{ slot, state: "open" | "full" | "blocked" | "past", left }] }
  */
  function availability(date, ctx) {
    var today = ymd(new Date(ctx.now)), rec = (ctx.days || {})[date] || {};
    var out = { date: date, state: "open", windows: [] };
    if (date < today) { out.state = "past"; return out; }
    if (ctx.horizon && date > addDays(today, ctx.horizon)) { out.state = "beyond"; return out; }
    var dayOpen = rec.closed != null ? !rec.closed : (ctx.openDays || []).indexOf(weekday(date)) > -1;
    if (rec.open === true) dayOpen = true;   // a normally closed day opened for this date
    if (!dayOpen) { out.state = "closed"; return out; }
    var blocked = rec.blockedSlots || [], cap = ctx.capacity;
    ctx.slots.forEach(function (slot) {
      var n = (ctx.bookings || []).filter(function (b) { return b.date === date && b.slot === slot && active(b); }).length;
      var w = { slot: slot, left: Math.max(0, cap - n) };
      if (slotMs(date, slot) < ctx.now + BOOK_AHEAD_MIN * 60000) w.state = "past";
      else if (blocked.indexOf(slot) > -1) w.state = "blocked";
      else if (n >= cap) w.state = "full";
      else w.state = "open";
      out.windows.push(w);
    });
    if (!out.windows.some(function (w) { return w.state === "open"; })) out.state = "full";
    return out;
  }

  // ---------- the owner's Today ----------
  /*
    src = { now, today, capacity,
            requests: [ { id, name, date, slot, status, assignedTo, lang, emergency, createdAt, timeIn, timeOut, paid } ] | null,
            day: { closed, blockedSlots } | null }   (null = didn't load: that question is Unknown)
    Time in and out are kept on the job, so "shifts" are the jobs' times.
  */
  function derive(src) {
    var now = src.now, today = src.today, reqs = src.requests, out = { q: {}, items: [] };
    [1, 2, 3, 4].forEach(function (n) { out.q[n] = { state: "unknown", items: [], extra: {} }; });
    function add(q, it) { it.q = q; out.q[q].items.push(it); out.items.push(it); }
    function nm(r) { return r.name || "?"; }

    if (reqs) {
      var todays = reqs.filter(function (r) { return r.date === today && active(r); });
      out.q[1].extra.booked = todays.length;
      var bySlot = {}, flagged = {};
      todays.forEach(function (r) { if (r.slot) (bySlot[r.slot] = bySlot[r.slot] || []).push(r); });
      Object.keys(bySlot).sort().forEach(function (slot) {
        var l = bySlot[slot];
        if (l.length > src.capacity) add(1, { kind: "overWindow", sev: "bad", slot: slot, count: l.length, cap: src.capacity, names: l.map(nm), dueMs: slotMs(today, slot), dest: { type: "day", id: today } });
      });
      if (src.day && src.day.closed && todays.length) {
        add(1, { kind: "closedDay", sev: "bad", count: todays.length, names: todays.map(nm), dueMs: slotMs(today, "0800"), dest: { type: "day", id: today } });
      } else if (src.day) {
        (src.day.blockedSlots || []).forEach(function (slot) {
          var l = bySlot[slot] || [];
          if (l.length) add(1, { kind: "blocked", sev: "bad", slot: slot, count: l.length, names: l.map(nm), dueMs: slotMs(today, slot), dest: { type: "day", id: today } });
        });
      }
      todays.forEach(function (r) {
        var due = slotMs(today, r.slot);
        if ((r.status || "new") === "new") { flagged[r.id] = 1; add(1, { kind: "notConfirmed", sev: "bad", id: r.id, name: nm(r), slot: r.slot, assignee: r.assignedTo || "", dueMs: due, dest: { type: "request", id: r.id } }); }
        else if (!r.assignedTo) { flagged[r.id] = 1; add(1, { kind: "unassigned", sev: "bad", id: r.id, name: nm(r), slot: r.slot, dueMs: due, dest: { type: "request", id: r.id } }); }
      });
      out.q[1].state = out.q[1].items.length ? "no" : todays.length ? "yes" : "empty";

      var waiting = reqs.filter(function (r) { return (r.status || "new") === "new" && !flagged[r.id] && !r.assignedTo; })
        .sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); });
      waiting.slice(0, WAITING_SHOWN).forEach(function (r) {
        add(2, { kind: "waiting", sev: "warn", id: r.id, name: nm(r), spanish: r.lang === "es", emergency: !!r.emergency, sinceMs: r.createdAt || 0, dueMs: null, dest: { type: "request", id: r.id } });
      });
      out.q[2].extra.more = Math.max(0, waiting.length - WAITING_SHOWN);
      out.q[2].state = waiting.length ? "some" : "none";

      var from = addDays(today, -LOOKBACK_DAYS);
      reqs.forEach(function (r) {
        var s = r.status || "new";
        if (!r.date || r.date < from || r.date > today) return;
        var since = slotMs(r.date, r.slot);
        if (r.date < today && (s === "new" || s === "confirmed")) add(3, { kind: "pastOpen", sev: "warn", id: r.id, name: nm(r), date: r.date, sinceMs: since, dueMs: null, dest: { type: "request", id: r.id } });
        else if (s === "done" && !r.timeIn) add(3, { kind: "noTime", sev: "warn", id: r.id, name: nm(r), date: r.date, sinceMs: since, dueMs: null, dest: { type: "request", id: r.id } });
        else if (s === "done" && r.paid == null) add(3, { kind: "noPayment", sev: "warn", id: r.id, name: nm(r), date: r.date, sinceMs: since, dueMs: null, dest: { type: "request", id: r.id } });
        if (r.timeIn && !r.timeOut && now - r.timeIn > OPEN_SHIFT_HOURS * 36e5) add(3, { kind: "longShift", sev: "warn", id: r.id, name: nm(r), sinceMs: r.timeIn, hours: OPEN_SHIFT_HOURS, dueMs: null, dest: { type: "request", id: r.id } });
      });
      out.q[3].state = out.q[3].items.length ? "some" : "none";
    }

    // 4 · no books or bank are connected: Unknown, shown last, never the first action.
    var cash = { q: 4, kind: "cash", sev: "unk", dueMs: null, sinceMs: Infinity, dest: { type: "none" } };
    out.q[4].items.push(cash);

    out.items.sort(function (a, b) {
      var ad = a.dueMs == null ? Infinity : a.dueMs, bd = b.dueMs == null ? Infinity : b.dueMs;
      if (ad !== bd) return ad - bd;
      var as = a.sinceMs == null ? Infinity : a.sinceMs, bs = b.sinceMs == null ? Infinity : b.sinceMs;
      if (as !== bs) return as - bs;
      return a.q - b.q;
    });
    out.items.push(cash);
    return out;
  }

  // ---------- end-of-day crew cost ----------
  function crewDayJobs(reqs, date) {
    return (reqs || []).filter(function (r) { return r.date === date && r.status !== "cancelled" && r.status !== "declined"; })
      .sort(function (a, b) { return (a.slot || "").localeCompare(b.slot || "") || String(a.id).localeCompare(String(b.id)); });
  }
  function jobHours(r) { return r.timeIn && r.timeOut && r.timeOut > r.timeIn ? (r.timeOut - r.timeIn) / 36e5 : null; }
  // First Time in to last Time out, so the time between jobs counts.
  function daySpan(jobs) {
    var ins = jobs.map(function (r) { return r.timeIn; }).filter(Boolean), outs = jobs.map(function (r) { return r.timeOut; }).filter(Boolean);
    if (!ins.length || !outs.length) return null;
    var a = Math.min.apply(null, ins), b = Math.max.apply(null, outs);
    if (b <= a) return null;
    return { fromMs: a, toMs: b, hours: round2((b - a) / 36e5) };
  }
  // crew = { id: { rate, per: "hour" | "job" } } → { id: amount | null }
  function suggest(jobs, ids, crew) {
    var span = daySpan(jobs), out = {};
    ids.forEach(function (id) {
      var w = crew[id];
      if (!w || !(w.rate > 0)) out[id] = null;
      else if (w.per === "job") out[id] = jobs.length ? round2(w.rate * jobs.length) : null;
      else out[id] = span ? round2(w.rate * span.hours) : null;
    });
    return out;
  }
  // The day's total split over its jobs by job hours (equal when any job has none); cents add up exactly.
  function dayShares(jobs, total) {
    var out = {};
    if (!jobs.length || total == null) return out;
    var cents = Math.round(total * 100), hrs = jobs.map(jobHours);
    var w = hrs.every(function (h) { return h > 0; }) ? hrs : jobs.map(function () { return 1; });
    var sum = w.reduce(function (a, b) { return a + b; }, 0);
    var raw = w.map(function (x) { return cents * x / sum; }), base = raw.map(Math.floor);
    var left = cents - base.reduce(function (a, b) { return a + b; }, 0);
    raw.map(function (x, i) { return { i: i, f: x - base[i] }; })
      .sort(function (a, b) { return b.f - a.f || a.i - b.i; })
      .slice(0, left).forEach(function (o) { base[o.i] += 1; });
    jobs.forEach(function (r, i) { out[r.id] = base[i] / 100; });
    return out;
  }
  function dayTotal(rec) { return rec && rec.total != null ? rec.total : null; }
  // One person's pay over some days: their saved amount for the day, else hours × rate for that day.
  function payday(id, dates, crewDays, reqs, crew) {
    var w = crew[id] || {}, total = 0, lines = [];
    dates.forEach(function (date) {
      var rec = crewDays[date], e = rec && (rec.entries || []).filter(function (x) { return x.id === id; })[0];
      var jobs = crewDayJobs(reqs, date), amt = null, how = "none";
      if (e && e.amount != null) { amt = e.amount; how = "entered"; }
      else {
        var s = suggest(jobs, [id], crew)[id];
        if (s != null && jobs.some(function (r) { return r.assignedTo === id; })) { amt = s; how = w.per === "job" ? "jobs" : "hours"; }
      }
      if (amt != null) { total += Math.round(amt * 100); lines.push({ date: date, amount: amt, how: how }); }
    });
    return { total: total / 100, lines: lines };
  }
  // Reports count each day's total once, however many people it was split between.
  function costTotal(crewDays, dates) {
    return dates.reduce(function (a, d) { var t = dayTotal(crewDays[d]); return a + (t == null ? 0 : Math.round(t * 100)); }, 0) / 100;
  }

  root.JDStaff = root.JDStaff || {};
  root.JDStaff.logic = {
    availability: availability, derive: derive, crewDayJobs: crewDayJobs, jobHours: jobHours, daySpan: daySpan,
    suggest: suggest, dayShares: dayShares, dayTotal: dayTotal, payday: payday, costTotal: costTotal,
    ymd: ymd, addDays: addDays, slotMs: slotMs, weekday: weekday, round2: round2,
    BOOK_AHEAD_MIN: BOOK_AHEAD_MIN, OPEN_SHIFT_HOURS: OPEN_SHIFT_HOURS
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.JDStaff.logic;
})(typeof window !== "undefined" ? window : globalThis);

/*
  book.html: the customer booking page. A customer picks a service, a day and an open window; each day and
  window shows whether it's open, full, blocked by the owner or closed, from the same availability() the owner's
  calendar uses. Only per-window counts come from the backend, never other customers' details.
*/
(function (root) {
  "use strict";
  var J = root.JDStaff, I = J.i18n, U = J.ui, L = J.logic, C = J.config, B = J.backend(C), t = I.t, esc = U.esc;
  var state = { month: "", date: "", slot: "", service: C.services[0].id, pub: null, err: "", done: null, failed: false, busy: false, form: {} };
  var $ = function (s) { return document.querySelector(s); };

  function load() {
    var from0 = L.ymd(new Date(B.now()));
    B.publicAvailability(from0, L.addDays(from0, C.horizon)).then(function (p) { state.pub = p; state.failed = false; render(); })
      .catch(function () { state.failed = true; render(); });
  }
  function avail(date) {
    var p = state.pub;
    return L.availability(date, { now: B.now(), slots: C.slots, capacity: p.settings.capacity, openDays: p.settings.openDays, days: p.days, bookings: p.bookings, horizon: C.horizon });
  }
  function keepForm() {
    var f = $("[data-book-form]");
    if (!f) return;
    ["name", "phone", "address", "notes"].forEach(function (k) { var el = f.elements[k]; if (el) state.form[k] = el.value; });
    if (f.elements.emergency) state.form.emergency = f.elements.emergency.checked;
    if (f.elements.service) state.service = f.elements.service.value;
  }

  // Each window of a day as a little meter: booked, blocked or open, so a customer sees how full it is at a glance.
  function meter(a) {
    if (a.state === "closed" || a.state === "beyond" || a.state === "past") return "";
    return '<span class="meter" aria-hidden="true">' + a.windows.map(function (w) { return '<i class="m-' + w.state + '"></i>'; }).join("") + "</span>";
  }
  function dayTag(a) {
    var open = a.windows.filter(function (w) { return w.state === "open"; }).length;
    if (a.state === "closed") return t("book.legend.closed");
    if (a.state === "full") return t("book.legend.full");
    if (a.state === "past" || a.state === "beyond") return "";
    return open === 1 ? t("book.win1") : t("book.wins", { n: open });
  }
  // "Some left" means some windows are booked or blocked; windows that are only too soon today don't count.
  function dayClass(a) {
    if (a.state !== "open") return "st-" + a.state;
    return a.windows.some(function (w) { return w.state === "full" || w.state === "blocked"; }) ? "st-open st-some" : "st-open";
  }

  // In the last days of a month, open on the next one so the customer sees a month of choices.
  function startMonth(today) {
    var d = U.parseDay(today), last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    if (last - d.getDate() < 5) { d.setDate(1); d.setMonth(d.getMonth() + 1); return L.ymd(d).slice(0, 7); }
    return today.slice(0, 7);
  }

  function render() {
    var box = $("[data-book]");
    if (!C.site) {   // the demo's own page; on the public site the page around it has its own heading
      document.title = t("book.title") + " | " + C.name;
      $("[data-h1]").textContent = t("book.title");
      $("[data-lede]").textContent = t("book.lede", { name: C.shortName });
      $("[data-staff-link]").textContent = t("book.staffLink");
    }
    var act = C.site ? C.siteAction[I.lang] : null;
    function actHTML(cls) { return act ? '<a class="btn ' + cls + '" href="' + esc(act.href) + '">' + esc(act.text) + "</a>" : ""; }
    U.chrome($("[data-banner]"));
    U.langButton($("[data-lang]"));
    if (state.done) {
      var dh = t(C.site ? "book.site.doneH" : "book.done.h", { day: U.fmtDay(state.done.date, { weekday: "long", month: "long", day: "numeric" }), window: U.slotLabel(state.done.slot) });
      box.innerHTML = '<section class="panel done" role="status"><span class="done-mark" aria-hidden="true"></span><h2>' + esc(dh) + "</h2>" +
        (C.site ? "<p>" + esc(t("book.site.done")) + '</p><p class="actions center">' + actHTML("") + "</p>" : "<p>" + esc(t("book.done.p", { name: C.shortName })) + "</p>") +
        '<p><button type="button" class="btn btn-alt" data-again>' + esc(t("book.another")) + "</button></p></section>";
      return;
    }
    if (state.failed) { box.innerHTML = '<p class="error" role="alert">' + esc(t("common.failed")) + "</p>"; return; }
    if (!state.pub) { box.innerHTML = '<p class="muted">' + esc(t("common.loading")) + "</p>"; return; }
    var today = L.ymd(new Date(B.now())), month = state.month || startMonth(today);
    var first = U.parseDay(month + "-01"), lead = first.getDay(), n = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    var lastDay = L.addDays(today, C.horizon), canNext = month < lastDay.slice(0, 7), canPrev = month > today.slice(0, 7);
    var f = state.form;

    var h = (C.site ? '<p class="site-note" role="note">' + esc(t("book.site.note")) + "</p>" : "") +
      '<form class="book-form" data-book-form novalidate><div class="book-grid"><div class="book-main">';
    // 1 · service
    h += '<fieldset class="step"><legend><span class="n">1</span>' + esc(t("book.service")) + '</legend><div class="svc-pick">' +
      C.services.map(function (sv) { return '<label class="svc-opt' + (sv.id === state.service ? " is-on" : "") + '"><input type="radio" name="service" value="' + esc(sv.id) + '"' + (sv.id === state.service ? " checked" : "") + "><span>" + esc(U.serviceName(sv.id)) + "</span></label>"; }).join("") + "</div></fieldset>";
    // 2 · day, on a full month
    h += '<fieldset class="step"><legend><span class="n">2</span>' + esc(t("book.day")) + "</legend>" +
      '<div class="month-head"><button type="button" class="nav-btn" data-month="-1"' + (canPrev ? "" : " disabled") + ' aria-label="' + esc(t("book.prev")) + '">‹</button><h2 aria-live="polite">' + esc(first.toLocaleDateString(I.locale(), { month: "long", year: "numeric" })) + '</h2><button type="button" class="nav-btn" data-month="1"' + (canNext ? "" : " disabled") + ' aria-label="' + esc(t("book.next")) + '">›</button></div>' +
      '<div class="month" role="group"><div class="dow">';
    for (var w = 0; w < 7; w += 1) h += "<span>" + esc(new Date(2026, 10, 1 + w).toLocaleDateString(I.locale(), { weekday: "short" })) + "</span>";
    h += '</div><div class="cells">';
    for (var p = 0; p < lead; p += 1) h += '<span class="cell pad"></span>';
    for (var i = 1; i <= n; i += 1) {
      var d = month + "-" + (i < 10 ? "0" : "") + i, a = avail(d), off = a.state === "past" || a.state === "beyond";
      h += '<button type="button" class="day cell ' + dayClass(a) + (d === state.date ? " is-on" : "") + (d === today ? " is-today" : "") + '" data-day="' + d + '" aria-pressed="' + (d === state.date) + '"' + (off ? " disabled" : "") +
        ' aria-label="' + esc(U.fmtDay(d, { weekday: "long", month: "long", day: "numeric" }) + (dayTag(a) ? ": " + dayTag(a) : "")) + '"><b>' + i + "</b>" + meter(a) + '<span class="dt">' + esc(dayTag(a)) + "</span></button>";
    }
    h += '</div></div><ul class="legend"><li class="k-open">' + esc(t("book.legend.open")) + '</li><li class="k-some">' + esc(t("book.legend.some")) + '</li><li class="k-booked">' + esc(t("book.legend.full")) + '</li><li class="k-blocked">' + esc(t("book.legend.blocked")) + "</li></ul></fieldset>";
    // the chosen day's windows
    h += '<fieldset class="step windows" id="windows"><legend><span class="n">3</span>' + esc(t("book.window")) + "</legend>";
    if (!state.date) h += '<p class="muted">' + esc(t("book.pickDay")) + "</p>";
    else {
      var av = avail(state.date);
      h += '<p class="win-day">' + esc(U.fmtDay(state.date, { weekday: "long", month: "long", day: "numeric" })) + "</p>";
      if (av.state === "closed") h += '<p class="muted">' + esc(t("book.dayClosed")) + "</p>";
      else {
        if (av.state === "full") h += '<p class="muted">' + esc(t("book.dayFull")) + "</p>";
        var cap = state.pub.settings.capacity;
        h += '<div class="win-grid">' + av.windows.map(function (x) {
          var lbl = x.state === "open" ? (x.left === 1 ? t("book.left1") : t("book.left", { n: x.left })) : t("book.st." + x.state);
          var dots = ""; for (var k = 0; k < cap; k += 1) dots += '<i class="' + (k < cap - x.left ? "used" : "") + '"></i>';
          return '<label class="win st-' + x.state + (x.slot === state.slot ? " is-on" : "") + '"><input type="radio" name="slot" value="' + x.slot + '"' + (x.state !== "open" ? " disabled" : "") + (x.slot === state.slot ? " checked" : "") + ">" +
            "<b>" + esc(U.slotLabel(x.slot)) + '</b><span class="cap" aria-hidden="true">' + (x.state === "blocked" || x.state === "past" ? "" : dots) + "</span><span>" + esc(lbl) + "</span></label>";
        }).join("") + "</div>";
      }
    }
    h += "</fieldset>";
    // 4 · details
    h += '<fieldset class="step details"><legend><span class="n">4</span>' + esc(t("book.details")) + '</legend><div class="two">' +
      field("name", "text", "name") + field("phone", "tel", "tel") + "</div>" + field("address", "text", "street-address") +
      '<div class="field"><label for="b-notes">' + esc(t("book.notes")) + '</label><textarea id="b-notes" name="notes" class="input" rows="3">' + esc(f.notes || "") + "</textarea></div>" +
      '<label class="check urgent"><input type="checkbox" name="emergency"' + (f.emergency ? " checked" : "") + "> " + esc(t("book.emergency")) + "</label>" +
      '<input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"></fieldset></div>';
    // the summary that stays in view
    var picked = state.date && state.slot;
    h += '<aside class="summary" aria-labelledby="sum-h"><h2 id="sum-h">' + esc(t("book.sum.h")) + "</h2>" +
      '<dl><div class="s-svc"><dt>' + esc(t("book.service")) + "</dt><dd>" + esc(U.serviceName(state.service)) + "</dd></div>" +
      "<div><dt>" + esc(t("book.day")) + '</dt><dd class="cap1">' + esc(state.date ? U.fmtDay(state.date, { weekday: "long", month: "long", day: "numeric" }) : t("book.sum.none")) + "</dd></div>" +
      "<div><dt>" + esc(t("book.window")) + "</dt><dd>" + esc(state.slot ? U.slotLabel(state.slot) : t("book.sum.none")) + "</dd></div></dl>" +
      '<p class="error" role="alert">' + esc(state.err) + '</p><button class="btn btn-wide" type="submit"' + (state.busy ? " disabled" : "") + ">" + esc(state.busy ? t("common.saving") : picked ? t("book.submit") : t("book.sum.cta")) + "</button>" +
      '<p class="muted small">' + esc(t("book.sum.note", { name: C.shortName, cap: state.pub.settings.capacity })) + "</p>" + (C.site ? actHTML("btn-alt btn-wide") : "") + "</aside></div></form>";
    box.innerHTML = h;
    function field(k, type, ac) {
      return '<div class="field"><label for="b-' + k + '">' + esc(t("book." + k)) + '</label><input id="b-' + k + '" name="' + k + '" type="' + type + '" autocomplete="' + ac + '" class="input" required value="' + esc(f[k] || "") + '"></div>';
    }
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("button, input");
    if (!el) return;
    if (el.hasAttribute("data-day")) { keepForm(); state.date = el.getAttribute("data-day"); state.slot = ""; state.err = ""; render(); var w = $(".win input:not([disabled])"); if (w) { w.focus(); if (root.matchMedia("(max-width:900px)").matches) $("#windows").scrollIntoView({ block: "start" }); } else $("[data-day='" + state.date + "']").focus(); }
    else if (el.hasAttribute("data-month")) { keepForm(); var m = U.parseDay((state.month || startMonth(L.ymd(new Date(B.now())))) + "-01"); m.setMonth(m.getMonth() + +el.getAttribute("data-month")); state.month = L.ymd(m).slice(0, 7); render(); var nb = $("[data-month='" + el.getAttribute("data-month") + "']"); if (nb && !nb.disabled) nb.focus(); }
    else if (el.name === "service") { keepForm(); render(); var sv = $(".svc-opt input:checked"); if (sv) sv.focus(); }
    else if (el.name === "slot") { keepForm(); state.slot = el.value; state.err = ""; render(); var r = $(".win input[value='" + state.slot + "']"); if (r) r.focus(); }
    else if (el.hasAttribute("data-again")) { state.done = null; state.date = ""; state.slot = ""; state.form = {}; state.month = ""; load(); }
  });
  document.addEventListener("submit", function (ev) {
    if (!ev.target.matches("[data-book-form]")) return;
    ev.preventDefault();
    keepForm();
    var f = ev.target, F = state.form;
    if (f.elements._gotcha.value) return;   // a robot filled the hidden field
    if (!state.date || !state.slot) { state.err = t("book.err.window"); render(); return; }
    if (!(F.name || "").trim() || !(F.phone || "").trim() || !(F.address || "").trim()) { state.err = t("book.err.fields"); render(); return; }
    state.busy = true; state.err = ""; render();
    B.createRequest({ name: F.name.trim(), phone: F.phone.trim(), address: F.address.trim(), notes: (F.notes || "").trim(), emergency: !!F.emergency, service: state.service, date: state.date, slot: state.slot, lang: I.lang })
      .then(function () { state.busy = false; state.done = { date: state.date, slot: state.slot }; render(); var h = $(".done h2"); if (h) { h.tabIndex = -1; h.focus(); } })
      .catch(function (e) { state.busy = false; state.err = e.code === "slot-taken" ? t("book.err.taken") : t("common.failed"); state.slot = ""; load(); });
  });
  document.addEventListener("jdstaff:lang", function () { keepForm(); render(); });
  B.on(function () { if (state.pub) load(); });   // also hears changes made in another tab
  if (!C.site) document.documentElement.lang = I.lang;   // on the site the page sets its own (es-US, en-US)
  load();
})(window);

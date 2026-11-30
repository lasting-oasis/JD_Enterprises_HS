/*
  Staff app: the one data interface every screen uses. Today it runs the DEMO backend: records live in this
  browser's storage, seeded with simulated sample data around today's date, and nothing leaves the device.
  The Firebase backend replaces this file's DemoBackend with the same methods once J&D's Firebase project
  exists (docs/DECISIONS.md, 2026-11-30); the screens don't change.

  Every method returns a Promise. Records:
    request  { id, name, phone, address, service, date, slot, lang, emergency, notes, status, assignedTo,
               createdAt, updatedAt, timeIn, timeOut, paid }
    day      days[YYYY-MM-DD] = { closed?, blockedSlots: [] }
    crewday  crewDays[YYYY-MM-DD] = { entries: [{ id, amount? }], total, updatedAt }   (owner only)
    settings { capacity, openDays, crew: [{ id, name, rate, per }] }

  Test hooks (demo only): ?fail=requests|days makes that load fail; ?demoNow=<ms> fixes "now".
*/
(function (root) {
  "use strict";
  var L = root.JDStaff.logic;
  var KEY = "jdstaff.demo.v1";   // the public site's preview uses its own key (cfg.site), so the two never mix
  var params = new URLSearchParams(root.location ? root.location.search : "");
  var FAIL = (params.get("fail") || "").split(",");
  var FIXED_NOW = +params.get("demoNow") || 0;

  function now() { return FIXED_NOW || Date.now(); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function store() { try { return root.localStorage; } catch (e) { return null; } }

  // A small fixed-seed generator: a given date always gives the same sample.
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  var NAMES = ["Sample Customer A", "Sample Customer B", "Sample Customer C", "Sample Customer D", "Sample Customer E",
    "Sample Customer F", "Sample Customer G", "Sample Customer H", "Sample Customer I", "Sample Customer J", "Sample Customer K", "Sample Customer L"];

  function seed(cfg) {
    // The public site's preview starts empty: no sample customers, no sample money, nothing blocked (rule 3).
    if (cfg.site) return { seededFor: "", requests: [], days: {}, crewDays: {}, settings: { capacity: cfg.capacity, openDays: cfg.openDays.slice(), crew: [] }, session: null };
    var t = now(), today = L.ymd(new Date(t)), r = rng(+today.replace(/-/g, ""));
    var svc = cfg.services.map(function (s) { return s.id; }), slots = cfg.slots, reqs = [], n = 0;
    function at(day, h, m) { var p = day.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], h, m || 0).getTime(); }
    function mk(o) {
      n += 1;
      return Object.assign({ id: "demo-" + n, name: NAMES[(n - 1) % NAMES.length], phone: "[sample phone]", address: "[sample address], " + cfg.city,
        service: svc[Math.floor(r() * svc.length)], lang: "en", emergency: false, notes: "", status: "new", assignedTo: "",
        createdAt: t - Math.round((2 + r() * 40) * 36e5), timeIn: 0, timeOut: 0, paid: null }, o);
    }
    // Yesterday: three done jobs with time and payments (one missing its time), plus one left open.
    var y = L.addDays(today, -1);
    reqs.push(mk({ date: y, slot: slots[0], status: "done", assignedTo: "crew-1", timeIn: at(y, 8, 5), timeOut: at(y, 9, 40), paid: 189 }));
    reqs.push(mk({ date: y, slot: slots[2], status: "done", assignedTo: "crew-1", timeIn: at(y, 12, 10), timeOut: at(y, 14, 0), paid: 425 }));
    reqs.push(mk({ date: y, slot: slots[3], status: "done", assignedTo: "crew-1", paid: 139 }));
    reqs.push(mk({ date: y, slot: slots[4], status: "confirmed", assignedTo: "crew-1" }));
    // Today: a full window, one unconfirmed, one with nobody assigned.
    reqs.push(mk({ date: today, slot: slots[1], status: "confirmed", assignedTo: "crew-1" }));
    reqs.push(mk({ date: today, slot: slots[1], status: "confirmed", assignedTo: "crew-1" }));
    reqs.push(mk({ date: today, slot: slots[2], status: "new", lang: "es" }));
    reqs.push(mk({ date: today, slot: slots[3], status: "confirmed" }));
    // Coming days: a few bookings and new requests waiting, one emergency, one in Spanish.
    for (var d = 1; d <= 6; d += 1) {
      var day = L.addDays(today, d);
      if ((cfg.openDays || []).indexOf(L.weekday(day)) < 0) continue;
      var k = 1 + Math.floor(r() * 3);
      for (var i = 0; i < k; i += 1) reqs.push(mk({ date: day, slot: slots[Math.floor(r() * slots.length)], status: r() < 0.6 ? "confirmed" : "new", assignedTo: r() < 0.6 ? "crew-1" : "" }));
    }
    reqs.push(mk({ date: L.addDays(today, 2), slot: slots[0], emergency: true, createdAt: t - 50 * 60000 }));
    reqs.push(mk({ date: L.addDays(today, 3), slot: slots[2], lang: "es", createdAt: t - 5 * 36e5 }));
    // The next open day after tomorrow has its afternoon window blocked.
    var days = {}, b = L.addDays(today, 2);
    days[b] = { blockedSlots: [slots[slots.length - 1]] };
    var crewDays = {};
    crewDays[y] = { entries: [{ id: "crew-1", amount: 168 }, { id: "crew-2", amount: 112 }], total: 280, updatedAt: t - 14 * 36e5 };
    return {
      seededFor: today, requests: reqs, days: days, crewDays: crewDays,
      settings: { capacity: cfg.capacity, openDays: cfg.openDays.slice(),
        crew: [{ id: "crew-1", name: "Sample Tech 1", rate: 24, per: "hour" }, { id: "crew-2", name: "Sample Tech 2", rate: 70, per: "job" }] },
      session: null
    };
  }

  function DemoBackend(cfg) {
    this.cfg = cfg; this.listeners = []; this.mode = "demo";
    this.key = KEY + (cfg.site ? ".site" : "");
    var raw = store() && store().getItem(this.key), db = null;
    try { db = raw ? JSON.parse(raw) : null; } catch (e) { db = null; }
    this.db = db || seed(cfg);
    this.save();
    // A change saved in another tab (the owner's calendar, a customer's booking) shows here too.
    var self = this;
    if (root.addEventListener) root.addEventListener("storage", function (e) {
      if (e.key !== self.key || !e.newValue) return;
      try { self.db = JSON.parse(e.newValue); } catch (x) { return; }
      self.listeners.forEach(function (fn) { try { fn(); } catch (x) { /* a screen failed to redraw */ } });
    });
  }
  DemoBackend.prototype = {
    save: function () { var s = store(); if (s) try { s.setItem(this.key, JSON.stringify(this.db)); } catch (e) { /* full or blocked */ } },
    changed: function () { this.save(); this.listeners.forEach(function (fn) { try { fn(); } catch (e) { if (root.console) console.warn(e); } }); },
    on: function (fn) { this.listeners.push(fn); },
    now: now,
    fail: function (what) { return FAIL.indexOf(what) > -1 ? Promise.reject(new Error("demo: " + what + " failed to load")) : null; },

    // ----- public (customers) -----
    // Only what the booking page needs: per-window counts, never names or details.
    publicAvailability: function (from, to) {
      var f = this.fail("days"); if (f) return f;
      var db = this.db;
      return Promise.resolve({
        days: clone(db.days), settings: { capacity: db.settings.capacity, openDays: db.settings.openDays },
        bookings: db.requests.filter(function (r) { return r.date >= from && r.date <= to; }).map(function (r) { return { date: r.date, slot: r.slot, status: r.status }; })
      });
    },
    createRequest: function (data) {
      var self = this, t = now();
      return this.publicAvailability(data.date, data.date).then(function (pub) {
        var a = L.availability(data.date, { now: t, slots: self.cfg.slots, capacity: pub.settings.capacity, openDays: pub.settings.openDays, days: pub.days, bookings: pub.bookings, horizon: self.cfg.horizon });
        var w = a.windows.filter(function (x) { return x.slot === data.slot; })[0];
        if (!w || w.state !== "open") { var e = new Error("slot-taken"); e.code = "slot-taken"; throw e; }
        var id = "req-" + t.toString(36);
        self.db.requests.push(Object.assign({ id: id, status: "new", assignedTo: "", createdAt: t, updatedAt: t, timeIn: 0, timeOut: 0, paid: null, emergency: false, notes: "" }, data));
        self.changed();
        return { id: id };
      });
    },

    // ----- sign in (demo: no password is checked; Firebase Auth replaces this) -----
    me: function () { return this.db.session ? clone(this.db.session) : null; },
    signIn: function (email) { this.db.session = { email: email || "owner@demo", role: "owner" }; this.changed(); return Promise.resolve(this.me()); },
    signOut: function () { this.db.session = null; this.changed(); return Promise.resolve(); },
    owner: function () { if (!this.db.session || this.db.session.role !== "owner") return Promise.reject(new Error("owner only")); return null; },

    // ----- owner only -----
    requests: function () { return this.owner() || this.fail("requests") || Promise.resolve(clone(this.db.requests)); },
    updateRequest: function (id, patch) {
      var no = this.owner(); if (no) return no;
      var r = this.db.requests.filter(function (x) { return x.id === id; })[0];
      if (!r) return Promise.reject(new Error("not found"));
      Object.assign(r, patch, { updatedAt: now() }); this.changed(); return Promise.resolve(clone(r));
    },
    days: function () { return this.owner() || this.fail("days") || Promise.resolve(clone(this.db.days)); },
    setDay: function (date, rec) {
      var no = this.owner(); if (no) return no;
      if (!rec || (!rec.closed && rec.closed !== false && !(rec.blockedSlots || []).length)) delete this.db.days[date];
      else this.db.days[date] = { closed: rec.closed, blockedSlots: (rec.blockedSlots || []).slice() };
      this.changed(); return Promise.resolve();
    },
    settings: function () { return this.owner() || Promise.resolve(clone(this.db.settings)); },
    saveSettings: function (s) { var no = this.owner(); if (no) return no; this.db.settings = clone(s); this.changed(); return Promise.resolve(); },
    crewDays: function () { return this.owner() || Promise.resolve(clone(this.db.crewDays)); },
    saveCrewDay: function (date, rec) {
      var no = this.owner(); if (no) return no;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return Promise.reject(new Error("bad date"));
      this.db.crewDays[date] = { entries: rec.entries, total: rec.total, updatedAt: now() }; this.changed(); return Promise.resolve();
    },
    deleteCrewDay: function (date) { var no = this.owner(); if (no) return no; delete this.db.crewDays[date]; this.changed(); return Promise.resolve(); },

    resetDemo: function () { var s = this.db.session; this.db = seed(this.cfg); this.db.session = s; this.changed(); return Promise.resolve(); }
  };

  root.JDStaff.backend = function (cfg) {
    // One backend per page; cfg.backend === "firebase" will select the Firebase one when it exists.
    if (!root.JDStaff._backend) root.JDStaff._backend = new DemoBackend(cfg);
    return root.JDStaff._backend;
  };
})(typeof window !== "undefined" ? window : globalThis);

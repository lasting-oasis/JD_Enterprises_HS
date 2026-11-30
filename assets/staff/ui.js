/* Staff app: small shared helpers for both pages (formatting, the demo banner, the language switch). */
(function (root) {
  "use strict";
  var J = root.JDStaff, I = J.i18n, C = J.config;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return n == null ? "—" : new Intl.NumberFormat(I.locale(), { style: "currency", currency: "USD" }).format(n); }
  function parseDay(d) { var p = d.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDay(d, opts) { return parseDay(d).toLocaleDateString(I.locale(), opts || { weekday: "short", month: "short", day: "numeric" }); }
  function fmtTime(ms) { return new Date(ms).toLocaleTimeString(I.locale(), { hour: "numeric", minute: "2-digit" }); }
  function slotLabel(slot) {
    if (!slot) return I.t("common.anyWindow");
    var h = +slot.slice(0, 2), m = +slot.slice(2), a = new Date(2000, 0, 1, h, m), b = new Date(2000, 0, 1, h + C.windowHours, m);
    var f = function (d) { return d.toLocaleTimeString(I.locale(), { hour: "numeric", minute: m ? "2-digit" : undefined }); };
    return f(a) + "–" + f(b);
  }
  function serviceName(id) { var s = C.services.filter(function (x) { return x.id === id; })[0]; return s ? s.name[I.lang] || s.name.en || s.name[Object.keys(s.name)[0]] : id; }
  function chrome(el) {
    if (!el) return;
    el.innerHTML = '<p class="demo-banner" role="note">' + esc(I.t("demo.banner")) + "</p>";
  }
  function langButton(btn) {
    if (!btn) return;
    btn.textContent = I.t("lang.switch");
    btn.setAttribute("lang", I.lang === "en" ? "es" : "en");
    btn.onclick = function () { I.set(I.lang === "en" ? "es" : "en"); };
  }
  J.ui = { esc: esc, money: money, fmtDay: fmtDay, fmtTime: fmtTime, slotLabel: slotLabel, serviceName: serviceName, chrome: chrome, langButton: langButton, parseDay: parseDay };
})(window);

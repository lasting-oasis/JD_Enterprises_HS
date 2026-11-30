/*
  Staff app strings, English and Spanish (usted, neutral US/Latin American; terms as in i18n/glossary.md).
  tests/staff/i18n.test.js checks both languages have the same keys and placeholders.
*/
(function (root) {
  "use strict";
  var S = {
    en: {
      "demo.reset": "Reset demo",
      "demo.resetConfirm": "Press again to put back the sample data",
      "lang.switch": "Español",
      "common.loading": "Loading…",
      "common.failed": "Couldn't load. Check your connection and try again.",
      "common.save": "Save", "common.saving": "Saving…", "common.cancel": "Cancel", "common.close": "Close",
      "common.anyWindow": "No window",

      "book.title": "Book a visit",
      "book.lede": "See the whole month at a glance: every day shows how many time windows are still open. Pick one and {name} confirms before the visit.",
      "book.service": "Service",
      "book.day": "Day",
      "book.window": "Time window",
      "book.prev": "Earlier days", "book.next": "Later days",
      "book.legend.open": "Open", "book.legend.full": "Booked", "book.legend.blocked": "Not available", "book.legend.closed": "Closed",
      "book.wins": "{n} open", "book.win1": "1 open", "book.legend.some": "Some left", "book.sum.h": "Your visit", "book.sum.none": "Not picked yet", "book.sum.cta": "Book this window", "book.sum.note": "Each window holds {cap} visits. Booking holds your place; {name} confirms by phone or text.",
      "book.left": "{n} left", "book.left1": "1 left",
      "book.dayClosed": "Closed this day.", "book.dayFull": "Every window is booked this day.",
      "book.pickDay": "Pick a day to see its windows.",
      "book.st.open": "Open", "book.st.full": "Full", "book.st.blocked": "Not available", "book.st.past": "Too soon",
      "book.details": "Your details",
      "book.name": "Name", "book.phone": "Phone", "book.address": "Service address", "book.notes": "What's going on? (optional)",
      "book.emergency": "No heat or no cooling right now",
      "book.submit": "Book this window",
      "book.err.window": "Pick an open time window.",
      "book.err.fields": "Fill in your name, phone and service address.",
      "book.err.taken": "That window just filled up. Pick another one.",
      "book.done.h": "Booked: {day}, {window}",
      "book.done.p": "This is a demo, so nobody was notified. On the live site, {name} confirms by phone or text.",
      "book.another": "Book another visit",
      "book.site.note": "Online booking isn't switched on yet. Try the calendar, but nothing is sent: to book, use the button below.",
      "book.site.doneH": "You picked {day}, {window}",
      "book.site.done": "Online booking isn't switched on yet, so this request wasn't sent. To book this visit:",
      "book.staffLink": "Staff sign-in",

      "signin.title": "Staff sign-in",
      "signin.demo": "Demo mode: no password is checked and anyone on this device can sign in. The live version uses accounts that only J&D's owner can create.",
      "signin.email": "Email", "signin.password": "Password",
      "signin.submit": "Sign in", "signin.out": "Sign out",
      "signin.as": "Signed in as {email} (owner)",
      "signin.publicLink": "Customer booking page",

      "tab.today": "Today", "tab.calendar": "Calendar", "tab.requests": "Requests", "tab.money": "Money", "tab.settings": "Settings",

      "today.h": "Start my day", "today.asOf": "{date} · as of {time}",
      "today.first": "Start here", "today.calm": "Nothing needs you right now.", "today.cantTell": "Can't tell yet: requests didn't load.",
      "today.calmNote": "Money is not connected, so it is never the first action.",
      "today.q1": "Can today's jobs be covered?", "today.q2": "Who is waiting on us?", "today.q3": "Which jobs need correction?", "today.q4": "Is there a money decision today?",
      "today.a.unknown": "Unknown", "today.a1.no": "No: {n} to fix", "today.a1.yes": "Yes: {n} booked", "today.a1.empty": "Yes: nothing booked",
      "today.a2.some": "{n} waiting", "today.a2.none": "No one", "today.a3.some": "{n} to fix", "today.a3.none": "None",
      "today.why": "Why", "today.next": "Next", "today.who": "Who", "today.by": "By", "today.source": "Source",
      "today.by.at": "Today by {time}", "today.by.late": "Was due {time}", "today.by.none": "As soon as you can", "today.by.beforeSpending": "Before spending",
      "today.who.you": "You", "today.who.crew": "{who} or you",
      "today.age.min": "{n} min", "today.age.h": "{n} h", "today.age.d": "{n} days",
      "today.capacityNote": "Capacity: {cap} jobs per window (Settings).",
      "today.more": "{n} more waiting",
      "today.k.overWindow.what": "{window}: {count} jobs booked, room for {cap}",
      "today.k.overWindow.why": "Booked: {names}.", "today.k.overWindow.next": "Move a job to another window",
      "today.k.closedDay.what": "{count} jobs booked on a closed day", "today.k.closedDay.why": "Booked: {names}.", "today.k.closedDay.next": "Reopen the day or move the jobs",
      "today.k.blocked.what": "{count} jobs in the blocked {window} window", "today.k.blocked.why": "Booked: {names}.", "today.k.blocked.next": "Unblock the window or move the jobs",
      "today.k.notConfirmed.what": "{name} isn't confirmed", "today.k.notConfirmed.why": "Booked for {window} today.", "today.k.notConfirmed.next": "Call and confirm the visit",
      "today.k.unassigned.what": "Nobody is assigned to {name}", "today.k.unassigned.why": "Confirmed for {window} today.", "today.k.unassigned.next": "Assign a tech",
      "today.k.waiting.what": "{name} is waiting", "today.k.waiting.why": "New request, {age} ago.", "today.k.waiting.es": "Asked in Spanish.", "today.k.waiting.emergency": "No heat or no cooling.", "today.k.waiting.next": "Call back and confirm a window",
      "today.k.pastOpen.what": "{name} on {date} is still open", "today.k.pastOpen.why": "The day has passed.", "today.k.pastOpen.next": "Mark it done or cancelled",
      "today.k.noTime.what": "{name} on {date} has no time", "today.k.noTime.why": "Done, but no Time in or Time out.", "today.k.noTime.next": "Add the time",
      "today.k.noPayment.what": "{name} on {date} has no payment", "today.k.noPayment.why": "Done, but no client payment recorded.", "today.k.noPayment.next": "Record the payment",
      "today.k.longShift.what": "{name}: clocked in since {since}", "today.k.longShift.why": "Open more than {hours} hours.", "today.k.longShift.next": "Add the Time out",
      "today.k.cash.what": "Cash on hand", "today.k.cash.why": "No bank or books are connected.", "today.k.cash.next": "Check the bank before spending",
      "today.go.request": "Open the request", "today.go.day": "Open the day", "today.go.none": "Nothing to open here",
      "today.src.h": "Sources", "today.src.requests": "Requests", "today.src.calendar": "Calendar", "today.src.time": "Time in and out", "today.src.capacity": "Capacity", "today.src.books": "Bank and books",
      "today.st.live": "Live", "today.st.stale": "Stale", "today.st.unknown": "Unknown", "today.st.notConnected": "Not connected", "today.st.at": "updated {time}",
      "today.dep.books": "Connect QuickBooks or a bank feed to answer this.",
      "today.offline": "Offline since {time}. What you see may be out of date.",

      "cal.h": "Calendar", "cal.prev": "Previous month", "cal.next": "Next month",
      "cal.closed": "Closed", "cal.blocked": "{n} blocked", "cal.jobs": "{n} jobs", "cal.jobs1": "1 job",
      "cal.dayH": "{date}", "cal.openDay": "Open this day", "cal.closeDay": "Close this day",
      "cal.window": "{window}", "cal.block": "Block", "cal.unblock": "Unblock", "cal.booked": "{n} of {cap} booked",
      "cal.closedNote": "Customers can't book this day.", "cal.normallyClosed": "Normally closed (Settings).",

      "req.h": "Requests", "req.filter.open": "Open", "req.filter.all": "All",
      "req.none": "No requests.",
      "req.status.new": "New", "req.status.confirmed": "Confirmed", "req.status.done": "Done", "req.status.cancelled": "Cancelled",
      "req.service": "Service", "req.when": "When", "req.phone": "Phone", "req.address": "Address", "req.notes": "Notes",
      "req.assign": "Assigned to", "req.nobody": "Nobody", "req.status": "Status",
      "req.timeIn": "Time in", "req.timeOut": "Time out", "req.paid": "Client paid ($)",
      "req.lang.es": "Spanish", "req.emergency": "No heat or no cooling",
      "req.saved": "Saved.",

      "cd.h": "End of day: crew expense", "cd.day": "Day",
      "cd.paid": "Client payments", "cd.cost": "Crew expense", "cd.left": "What's left", "cd.notYet": "Not entered",
      "cd.span": "First Time in {from} to last Time out {to}: {hours} h, {n} jobs.", "cd.noSpan": "No Time in and Time out yet, so no hourly suggestion.", "cd.noJobs": "No jobs this day.",
      "cd.member": "Crew member", "cd.pick": "Pick someone", "cd.amount": "Amount ($)", "cd.removed": "(removed from Settings)",
      "cd.suggested": "Use {amount}", "cd.add": "Add a person", "cd.remove": "Remove this row",
      "cd.total": "Day's total ($)", "cd.totalHint": "Or enter only the day's total.", "cd.totalRows": "Total: {amount}",
      "cd.save": "Save the crew expense", "cd.clear": "Clear", "cd.clearConfirm": "Press again to clear",
      "cd.saved": "Saved {amount}, split over {n} jobs.", "cd.savedNoJobs": "Saved {amount}.", "cd.cleared": "Cleared.",
      "cd.sharesH": "Direct cost per job ({n})", "cd.sharesHours": "Split by job hours.", "cd.sharesEqual": "Split equally: some jobs have no hours.",
      "cd.err.who": "Pick a person for each amount.", "cd.err.twice": "Each person once.", "cd.err.amount": "Amounts are numbers, like 120 or 120.50.", "cd.err.empty": "Enter an amount or the day's total.",
      "cd.noCrew": "Add your crew in Settings first.",

      "money.h": "Money", "money.week": "Last 7 days",
      "money.paid": "Client payments", "money.cost": "Crew expense", "money.left": "What's left",
      "money.note": "From jobs and crew expenses entered here. Bank and books are not connected, so this is not cash available.",
      "money.payday": "Payday (last 7 days)", "money.payH": "{name}: {amount}", "money.how.entered": "entered", "money.how.hours": "hours × rate", "money.how.jobs": "jobs × rate",

      "set.h": "Settings", "set.capacity": "Jobs per window", "set.days": "Open days",
      "set.crew": "Crew", "set.name": "Name", "set.rate": "Pay rate ($)", "set.per": "Per", "set.per.hour": "hour", "set.per.job": "job",
      "set.addCrew": "Add a crew member", "set.saved": "Settings saved.",
      "set.daysDefault": "Demo default. J&D's real hours aren't confirmed yet."
    },
    es: {
      "demo.reset": "Reiniciar la demostración",
      "demo.resetConfirm": "Presione otra vez para volver a los datos de ejemplo",
      "lang.switch": "English",
      "common.loading": "Cargando…",
      "common.failed": "No se pudo cargar. Revise su conexión e inténtelo de nuevo.",
      "common.save": "Guardar", "common.saving": "Guardando…", "common.cancel": "Cancelar", "common.close": "Cerrar",
      "common.anyWindow": "Sin horario",

      "book.title": "Programar una visita",
      "book.lede": "Vea todo el mes de un vistazo: cada día muestra cuántos horarios quedan libres. Elija uno y {name} confirma antes de la visita.",
      "book.service": "Servicio",
      "book.day": "Día",
      "book.window": "Horario",
      "book.prev": "Días anteriores", "book.next": "Días siguientes",
      "book.legend.open": "Disponible", "book.legend.full": "Ocupado", "book.legend.blocked": "No disponible", "book.legend.closed": "Cerrado",
      "book.wins": "{n} libres", "book.win1": "1 libre", "book.legend.some": "Quedan pocos", "book.sum.h": "Su visita", "book.sum.none": "Sin elegir", "book.sum.cta": "Reservar este horario", "book.sum.note": "Cada horario tiene cupo para {cap} visitas. La reserva aparta su lugar; {name} confirma por teléfono o mensaje de texto.",
      "book.left": "Quedan {n}", "book.left1": "Queda 1",
      "book.dayClosed": "Cerrado este día.", "book.dayFull": "Todos los horarios de este día están ocupados.",
      "book.pickDay": "Elija un día para ver sus horarios.",
      "book.st.open": "Disponible", "book.st.full": "Lleno", "book.st.blocked": "No disponible", "book.st.past": "Muy pronto",
      "book.details": "Sus datos",
      "book.name": "Nombre", "book.phone": "Teléfono", "book.address": "Dirección del servicio", "book.notes": "¿Qué está pasando? (opcional)",
      "book.emergency": "Sin calefacción o sin aire acondicionado ahora mismo",
      "book.submit": "Reservar este horario",
      "book.err.window": "Elija un horario disponible.",
      "book.err.fields": "Escriba su nombre, teléfono y dirección del servicio.",
      "book.err.taken": "Ese horario acaba de llenarse. Elija otro.",
      "book.done.h": "Reservado: {day}, {window}",
      "book.done.p": "Esto es una demostración, así que no se avisó a nadie. En el sitio real, {name} confirma por teléfono o mensaje de texto.",
      "book.another": "Programar otra visita",
      "book.site.note": "Las citas en línea todavía no están activadas. Puede probar el calendario, pero no se envía nada: para programar, use el botón de abajo.",
      "book.site.doneH": "Eligió {day}, {window}",
      "book.site.done": "Las citas en línea todavía no están activadas, así que esta solicitud no se envió. Para programar esta visita:",
      "book.staffLink": "Acceso del personal",

      "signin.title": "Acceso del personal",
      "signin.demo": "Modo de demostración: no se revisa la contraseña y cualquiera en este dispositivo puede entrar. La versión real usa cuentas que solo el dueño de J&D puede crear.",
      "signin.email": "Correo electrónico", "signin.password": "Contraseña",
      "signin.submit": "Entrar", "signin.out": "Salir",
      "signin.as": "Sesión de {email} (dueño)",
      "signin.publicLink": "Página de citas para clientes",

      "tab.today": "Hoy", "tab.calendar": "Calendario", "tab.requests": "Solicitudes", "tab.money": "Dinero", "tab.settings": "Ajustes",

      "today.h": "Empezar el día", "today.asOf": "{date} · a las {time}",
      "today.first": "Empiece aquí", "today.calm": "Nada lo necesita ahora mismo.", "today.cantTell": "Todavía no se sabe: las solicitudes no cargaron.",
      "today.calmNote": "El dinero no está conectado, así que nunca es la primera acción.",
      "today.q1": "¿Se pueden cubrir los trabajos de hoy?", "today.q2": "¿Quién nos está esperando?", "today.q3": "¿Qué trabajos hay que corregir?", "today.q4": "¿Hay una decisión de dinero hoy?",
      "today.a.unknown": "Se desconoce", "today.a1.no": "No: {n} por resolver", "today.a1.yes": "Sí: {n} programados", "today.a1.empty": "Sí: nada programado",
      "today.a2.some": "{n} esperando", "today.a2.none": "Nadie", "today.a3.some": "{n} por corregir", "today.a3.none": "Ninguno",
      "today.why": "Por qué", "today.next": "Siguiente", "today.who": "Quién", "today.by": "Para", "today.source": "Fuente",
      "today.by.at": "Hoy antes de las {time}", "today.by.late": "Vencía a las {time}", "today.by.none": "En cuanto pueda", "today.by.beforeSpending": "Antes de gastar",
      "today.who.you": "Usted", "today.who.crew": "{who} o usted",
      "today.age.min": "{n} min", "today.age.h": "{n} h", "today.age.d": "{n} días",
      "today.capacityNote": "Capacidad: {cap} trabajos por horario (Ajustes).",
      "today.more": "{n} más esperando",
      "today.k.overWindow.what": "{window}: {count} trabajos programados, cupo para {cap}",
      "today.k.overWindow.why": "Programados: {names}.", "today.k.overWindow.next": "Mover un trabajo a otro horario",
      "today.k.closedDay.what": "{count} trabajos programados en un día cerrado", "today.k.closedDay.why": "Programados: {names}.", "today.k.closedDay.next": "Abrir el día o mover los trabajos",
      "today.k.blocked.what": "{count} trabajos en el horario bloqueado de {window}", "today.k.blocked.why": "Programados: {names}.", "today.k.blocked.next": "Desbloquear el horario o mover los trabajos",
      "today.k.notConfirmed.what": "{name} no está confirmado", "today.k.notConfirmed.why": "Programado para {window} hoy.", "today.k.notConfirmed.next": "Llamar y confirmar la visita",
      "today.k.unassigned.what": "Nadie está asignado a {name}", "today.k.unassigned.why": "Confirmado para {window} hoy.", "today.k.unassigned.next": "Asignar un técnico",
      "today.k.waiting.what": "{name} está esperando", "today.k.waiting.why": "Solicitud nueva, hace {age}.", "today.k.waiting.es": "Pidió en español.", "today.k.waiting.emergency": "Sin calefacción o sin aire acondicionado.", "today.k.waiting.next": "Devolver la llamada y confirmar un horario",
      "today.k.pastOpen.what": "{name} del {date} sigue abierto", "today.k.pastOpen.why": "El día ya pasó.", "today.k.pastOpen.next": "Marcarlo terminado o cancelado",
      "today.k.noTime.what": "{name} del {date} no tiene horas", "today.k.noTime.why": "Terminado, pero sin hora de entrada ni de salida.", "today.k.noTime.next": "Agregar las horas",
      "today.k.noPayment.what": "{name} del {date} no tiene pago", "today.k.noPayment.why": "Terminado, pero sin pago del cliente registrado.", "today.k.noPayment.next": "Registrar el pago",
      "today.k.longShift.what": "{name}: con entrada desde {since}", "today.k.longShift.why": "Abierto más de {hours} horas.", "today.k.longShift.next": "Agregar la hora de salida",
      "today.k.cash.what": "Efectivo disponible", "today.k.cash.why": "No hay banco ni contabilidad conectados.", "today.k.cash.next": "Revisar el banco antes de gastar",
      "today.go.request": "Abrir la solicitud", "today.go.day": "Abrir el día", "today.go.none": "No hay nada que abrir aquí",
      "today.src.h": "Fuentes", "today.src.requests": "Solicitudes", "today.src.calendar": "Calendario", "today.src.time": "Horas de entrada y salida", "today.src.capacity": "Capacidad", "today.src.books": "Banco y contabilidad",
      "today.st.live": "En vivo", "today.st.stale": "Desactualizado", "today.st.unknown": "Se desconoce", "today.st.notConnected": "No conectado", "today.st.at": "actualizado {time}",
      "today.dep.books": "Conecte QuickBooks o el banco para responder esto.",
      "today.offline": "Sin conexión desde las {time}. Lo que ve puede estar desactualizado.",

      "cal.h": "Calendario", "cal.prev": "Mes anterior", "cal.next": "Mes siguiente",
      "cal.closed": "Cerrado", "cal.blocked": "{n} bloqueados", "cal.jobs": "{n} trabajos", "cal.jobs1": "1 trabajo",
      "cal.dayH": "{date}", "cal.openDay": "Abrir este día", "cal.closeDay": "Cerrar este día",
      "cal.window": "{window}", "cal.block": "Bloquear", "cal.unblock": "Desbloquear", "cal.booked": "{n} de {cap} programados",
      "cal.closedNote": "Los clientes no pueden reservar este día.", "cal.normallyClosed": "Normalmente cerrado (Ajustes).",

      "req.h": "Solicitudes", "req.filter.open": "Abiertas", "req.filter.all": "Todas",
      "req.none": "No hay solicitudes.",
      "req.status.new": "Nueva", "req.status.confirmed": "Confirmada", "req.status.done": "Terminada", "req.status.cancelled": "Cancelada",
      "req.service": "Servicio", "req.when": "Cuándo", "req.phone": "Teléfono", "req.address": "Dirección", "req.notes": "Notas",
      "req.assign": "Asignado a", "req.nobody": "Nadie", "req.status": "Estado",
      "req.timeIn": "Hora de entrada", "req.timeOut": "Hora de salida", "req.paid": "Pago del cliente ($)",
      "req.lang.es": "Español", "req.emergency": "Sin calefacción o sin aire acondicionado",
      "req.saved": "Guardado.",

      "cd.h": "Fin del día: gasto del equipo", "cd.day": "Día",
      "cd.paid": "Pagos de clientes", "cd.cost": "Gasto del equipo", "cd.left": "Lo que queda", "cd.notYet": "Sin registrar",
      "cd.span": "Primera entrada {from} a última salida {to}: {hours} h, {n} trabajos.", "cd.noSpan": "Todavía no hay horas de entrada y salida, así que no hay sugerencia por hora.", "cd.noJobs": "No hay trabajos este día.",
      "cd.member": "Miembro del equipo", "cd.pick": "Elija a alguien", "cd.amount": "Monto ($)", "cd.removed": "(quitado de Ajustes)",
      "cd.suggested": "Usar {amount}", "cd.add": "Agregar a una persona", "cd.remove": "Quitar esta fila",
      "cd.total": "Total del día ($)", "cd.totalHint": "O escriba solo el total del día.", "cd.totalRows": "Total: {amount}",
      "cd.save": "Guardar el gasto del equipo", "cd.clear": "Borrar", "cd.clearConfirm": "Presione otra vez para borrar",
      "cd.saved": "Guardado {amount}, repartido entre {n} trabajos.", "cd.savedNoJobs": "Guardado {amount}.", "cd.cleared": "Borrado.",
      "cd.sharesH": "Costo directo por trabajo ({n})", "cd.sharesHours": "Repartido según las horas de cada trabajo.", "cd.sharesEqual": "Repartido por igual: algunos trabajos no tienen horas.",
      "cd.err.who": "Elija a una persona para cada monto.", "cd.err.twice": "Cada persona una sola vez.", "cd.err.amount": "Los montos son números, como 120 o 120.50.", "cd.err.empty": "Escriba un monto o el total del día.",
      "cd.noCrew": "Primero agregue a su equipo en Ajustes.",

      "money.h": "Dinero", "money.week": "Últimos 7 días",
      "money.paid": "Pagos de clientes", "money.cost": "Gasto del equipo", "money.left": "Lo que queda",
      "money.note": "Según los trabajos y gastos del equipo registrados aquí. El banco y la contabilidad no están conectados, así que esto no es efectivo disponible.",
      "money.payday": "Día de pago (últimos 7 días)", "money.payH": "{name}: {amount}", "money.how.entered": "registrado", "money.how.hours": "horas × tarifa", "money.how.jobs": "trabajos × tarifa",

      "set.h": "Ajustes", "set.capacity": "Trabajos por horario", "set.days": "Días abiertos",
      "set.crew": "Equipo", "set.name": "Nombre", "set.rate": "Tarifa de pago ($)", "set.per": "Por", "set.per.hour": "hora", "set.per.job": "trabajo",
      "set.addCrew": "Agregar a un miembro del equipo", "set.saved": "Ajustes guardados.",
      "set.daysDefault": "Valor de demostración. El horario real de J&D aún no está confirmado."
    }
  };

  function pick() {
    // On the public site the page's own language decides (/en/ or /es/).
    var cfg = root.JDStaff && root.JDStaff.config;
    if (cfg && cfg.site && root.document) return /^es\b/i.test(root.document.documentElement.lang || "") ? "es" : "en";
    var q = new URLSearchParams(root.location ? root.location.search : "").get("lang");
    if (q === "en" || q === "es") return q;
    try { var s = root.localStorage.getItem("jdstaff.lang"); if (s === "en" || s === "es") return s; } catch (e) { /* no storage */ }
    return "en";
  }
  var I = {
    strings: S, lang: pick(),
    t: function (key, vars) {
      var s = (S[I.lang] && S[I.lang][key]) != null ? S[I.lang][key] : (S.en[key] != null ? S.en[key] : key);
      return s.replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
    },
    set: function (lang) {
      I.lang = lang;
      try { root.localStorage.setItem("jdstaff.lang", lang); } catch (e) { /* no storage */ }
      if (root.document) { root.document.documentElement.lang = lang; root.document.dispatchEvent(new Event("jdstaff:lang")); }
    },
    locale: function () { return I.lang === "es" ? "es-US" : "en-US"; }
  };
  root.JDStaff = root.JDStaff || {};
  root.JDStaff.i18n = I;
  if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : globalThis);

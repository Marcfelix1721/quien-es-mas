/* ¿Quién es más…? Encuesta anónima del grupo. Sin dependencias. */
(function () {
  "use strict";

  var CFG = window.QEM_CONFIG || { url: "", key: "" };

  var PEOPLE = [
    { id: "adria", name: "Ardi" },
    { id: "alex", name: "Jarne" },
    { id: "asier", name: "Asier" },
    { id: "joel", name: "Jowy" },
    { id: "jon", name: "Jon" },
    { id: "lluc", name: "Lluc" },
    { id: "luis-felipe", name: "Parce" },
    { id: "marc", name: "Marc" },
    { id: "pau", name: "Pau" },
    { id: "pitiplini", name: "Piti" },
    { id: "pol-planas", name: "Pol Planas" },
    { id: "pol-vidal", name: "Pol Vidal" },
    { id: "robert", name: "Poni" },
    { id: "ruben", name: "Ruben" },
    { id: "santi-bello", name: "Bello" },
    { id: "santi-montalt", name: "Flama" },
    { id: "sergio", name: "Mawa" },
    { id: "teo", name: "Aqui Theo" },
    { id: "uri", name: "Uri" },
    { id: "xavi", name: "Ruyra" },
  ];

  var QUESTIONS = [
    { id: "q01", block: "Futuro", emoji: "💰", text: "¿Quién será el más rico?" },
    { id: "q02", block: "Futuro", emoji: "💍", text: "¿Quién se casará primero?" },
    { id: "q03", block: "Futuro", emoji: "🍼", text: "¿Quién será padre primero?" },
    { id: "q04", block: "Futuro", emoji: "✈️", text: "¿Quién acabará viviendo en el extranjero?" },
    { id: "q05", block: "Futuro", emoji: "👔", text: "¿Quién será el jefe de todos los demás?" },
    { id: "q06", block: "Futuro", emoji: "🌟", text: "¿Quién se hará famoso?" },
    { id: "q07", block: "Futuro", emoji: "🏠", text: "¿Quién seguirá viviendo con sus padres a los 35?" },
    { id: "q08", block: "Futuro", emoji: "🚀", text: "¿Quién montará un negocio que lo pete?" },
    { id: "q09", block: "Futuro", emoji: "🎰", text: "¿Quién perdería todo su dinero en una noche?" },
    { id: "q10", block: "Futuro", emoji: "🏛️", text: "¿Quién acabará siendo alcalde de su pueblo?" },
    { id: "q11", block: "Risas", emoji: "😂", text: "¿Quién es el más gracioso?" },
    { id: "q12", block: "Risas", emoji: "🪙", text: "¿Quién es el más tacaño?" },
    { id: "q13", block: "Risas", emoji: "⏰", text: "¿Quién llega siempre tarde?" },
    { id: "q14", block: "Risas", emoji: "🥟", text: "¿Quién es el más empanado?" },
    { id: "q15", block: "Risas", emoji: "👻", text: "¿Quién es el más fantasma?" },
    { id: "q16", block: "Risas", emoji: "📵", text: "¿Quién tarda más en contestar los WhatsApp?" },
    { id: "q17", block: "Risas", emoji: "🚗", text: "¿Quién conduce peor?" },
    { id: "q18", block: "Risas", emoji: "🧟", text: "¿Quién sobreviviría más en un apocalipsis zombi?" },
    { id: "q19", block: "Risas", emoji: "🎬", text: "¿Quién moriría el primero en una peli de miedo?" },
    { id: "q20", block: "Risas", emoji: "🙅", text: "¿Quién cancela los planes a última hora?" },
    { id: "q21", block: "Risas", emoji: "🙋", text: "¿Quién se apunta siempre a todo?" },
    { id: "q22", block: "Risas", emoji: "👀", text: "¿Quién es el más cotilla?" },
    { id: "q23", block: "Risas", emoji: "🤐", text: "¿A quién le contarías un secreto?" },
    { id: "q24", block: "Risas", emoji: "📞", text: "¿A quién llamarías a las 4 de la mañana si tienes un problema?" },
    { id: "q25", block: "Picante", emoji: "😏", text: "¿Quién liga más?" },
    { id: "q26", block: "Picante", emoji: "🗣️", text: "¿Quién tiene más labia?" },
    { id: "q27", block: "Picante", emoji: "😍", text: "¿Quién es el más enamoradizo?" },
    { id: "q28", block: "Picante", emoji: "🔁", text: "¿Quién volvería con su ex?" },
    { id: "q29", block: "Picante", emoji: "🎉", text: "¿Quién la lía más de fiesta?" },
    { id: "q30", block: "Picante", emoji: "🍺", text: "¿Quién aguanta peor el alcohol?" },
    { id: "q31", block: "Picante", emoji: "🪞", text: "¿Quién se cree el más guapo?" },
    { id: "q32", block: "Picante", emoji: "🚩", text: "¿Quién sería el peor novio?" },
  ];

  var AVATAR_COLORS = ["#FFD60A", "#FF4D8D", "#23D5AB", "#8AB4FF", "#FF9F1C", "#C8F560"];
  var LOGO = "¿Quién es más…?";

  /* ---------- utilidades ---------- */
  var memory = {};
  var store = {
    get: function (k) {
      try { return window.localStorage.getItem(k); } catch (e) { return k in memory ? memory[k] : null; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, v); } catch (e) { memory[k] = v; }
    },
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function initials(name) {
    var parts = name.split(" ").filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }

  function avatar(index) {
    return (
      '<span class="qm-avatar" aria-hidden="true" style="background:' +
      AVATAR_COLORS[index % AVATAR_COLORS.length] + '">' + esc(initials(PEOPLE[index].name)) + "</span>"
    );
  }

  function votesLabel(n) { return n + " " + (n === 1 ? "voto" : "votos"); }

  function getToken() {
    var t = store.get("qem:token");
    if (!t) {
      if (window.crypto && typeof window.crypto.randomUUID === "function") {
        t = window.crypto.randomUUID();
      } else {
        var b = window.crypto.getRandomValues(new Uint8Array(16));
        b[6] = (b[6] & 0x0f) | 0x40;
        b[8] = (b[8] & 0x3f) | 0x80;
        var h = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
        t = h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
      }
      store.set("qem:token", t);
    }
    return t;
  }

  function rpc(fn, args) {
    return fetch(CFG.url + "/rest/v1/rpc/" + fn, {
      method: "POST",
      headers: { apikey: CFG.key, "content-type": "application/json" },
      body: JSON.stringify(args || {}),
    }).then(function (r) {
      if (!r.ok) throw new Error("http_" + r.status);
      return r.json();
    });
  }

  function fireConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var canvas = document.createElement("canvas");
    canvas.className = "qm-confetti";
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth, h = window.innerHeight, duration = 1900;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
    var colors = ["#FFD60A", "#FF4D8D", "#23D5AB", "#FFFFFF", "#0E0B2B"];
    var parts = [];
    for (var i = 0; i < 150; i++) {
      parts.push({
        x: w / 2 + (Math.random() - 0.5) * w * 0.4, y: h * 0.38,
        vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 15 - 4,
        s: 6 + Math.random() * 8, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
        c: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    var start = performance.now();
    function frame(now) {
      var t = now - start;
      ctx.clearRect(0, 0, w, h);
      for (var k = 0; k < parts.length; k++) {
        var p = parts[k];
        p.vy += 0.45; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - t / duration);
        ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66); ctx.restore();
      }
      if (t < duration) requestAnimationFrame(frame); else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  function copyLink(done) {
    var link = window.location.origin + window.location.pathname;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(function () { done(true); }, function () { done(false); });
    } else { done(false); }
  }

  /* ---------- estado ---------- */
  var S = {
    route: "home", // home | results | admin
    phase: "intro", // intro | vote | extra | done
    idx: 0, answers: {}, message: "", voted: false,
    poll: null, sending: false, error: null, copied: false, fresh: true,
    res: { data: null, raw: "", closedVotes: null, failed: false, view: "gala", gi: 0, step: 0, freshStep: false },
    adm: { key: "", data: null, denied: false, busy: false, confirm: "", copied: false },
  };
  var advanceTimer = null;
  var resultsTimer = null;
  var $app = document.getElementById("app");

  function answeredCount() {
    return QUESTIONS.filter(function (q) { return S.answers[q.id]; }).length;
  }

  /* ---------- pantallas ---------- */
  function top(pill, linked) {
    var logo = linked ? '<a class="qm-logo" href="#">' + LOGO + "</a>" : '<span class="qm-logo">' + LOGO + "</span>";
    return '<header class="qm-top">' + logo + (pill ? '<span class="qm-pill">' + esc(pill) + "</span>" : "") + "</header>";
  }

  function resultsNote() {
    return S.poll && S.poll.resultsOpen
      ? '<a class="qm-reveal" href="#resultados">Ver resultados</a>'
      : '<p class="qm-muted">Los resultados se destapan cuando haya votado todo el mundo.</p>';
  }

  function viewIntro() {
    var votes = S.poll ? S.poll.votes : 0;
    var answered = answeredCount();
    var cta = S.voted ? "Cambiar mis votos" : answered > 0 ? "Seguir votando" : "Empezar a votar";
    return (
      '<main class="qm-shell">' + top("100% anónimo") +
      '<section class="qm-hero">' +
      '<p class="qm-kicker">La encuesta del grupo</p>' +
      "<h1>¿Quién es <em>más</em>…?</h1>" +
      '<p class="qm-lead">' + QUESTIONS.length + " preguntas, " + PEOPLE.length +
      " sospechosos y ninguna prueba. Votas en 3 minutos y nadie sabe qué has puesto.</p>" +
      '<button type="button" class="qm-start" data-a="start">' + cta + "</button>" +
      '<div class="qm-card"><div class="qm-meter-row"><span>' +
      (S.voted ? "Tu voto ya está dentro" : "Han votado") + "</span><strong>" +
      (S.poll ? votes + "/" + PEOPLE.length : "…") + "</strong></div>" +
      '<div class="qm-progress" role="progressbar" aria-label="Gente que ha votado" aria-valuemin="0" aria-valuemax="' +
      PEOPLE.length + '" aria-valuenow="' + Math.min(votes, PEOPLE.length) + '"><i style="width:' +
      Math.min(100, (votes / PEOPLE.length) * 100) + '%"></i></div>' + resultsNote() + "</div>" +
      '<ul class="qm-suspects" aria-label="Los sospechosos">' +
      PEOPLE.map(function (p) { return "<li>" + esc(p.name) + "</li>"; }).join("") +
      "</ul></section></main>"
    );
  }

  function viewVote() {
    var q = QUESTIONS[S.idx];
    var picked = S.answers[q.id];
    return (
      '<main class="qm-shell"><div class="qm-votebar">' +
      '<button type="button" class="qm-back" data-a="back" aria-label="' +
      (S.idx === 0 ? "Volver al inicio" : "Pregunta anterior") + '">←</button>' +
      '<div class="qm-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + QUESTIONS.length +
      '" aria-valuenow="' + (S.idx + 1) + '"><i style="width:' + ((S.idx + 1) / QUESTIONS.length) * 100 + '%"></i></div>' +
      '<span class="qm-count">' + (S.idx + 1) + "/" + QUESTIONS.length + "</span></div>" +
      '<section class="qm-card qm-q' + (S.fresh ? " is-new" : "") + '"><div class="qm-q-head">' +
      '<span class="qm-block qm-block-' + q.block.toLowerCase() + '">' + q.block + "</span>" +
      '<span class="qm-q-emoji" aria-hidden="true">' + q.emoji + "</span></div><h2>" + esc(q.text) + "</h2></section>" +
      '<div class="qm-people">' +
      PEOPLE.map(function (p, i) {
        var on = picked === p.id;
        return (
          '<button type="button" class="qm-person' + (on ? " is-picked" : "") + '" aria-pressed="' + on +
          '" data-a="pick" data-id="' + p.id + '">' + avatar(i) + "<span>" + esc(p.name) + "</span></button>"
        );
      }).join("") +
      '</div><button type="button" class="qm-skip" data-a="skip">Saltar esta</button></main>'
    );
  }

  function viewExtra() {
    return (
      '<main class="qm-shell">' + top("Último paso") +
      '<section class="qm-card"><p class="qm-big-emoji" aria-hidden="true">✍️</p>' +
      '<h1 class="qm-h2">¿Algo que decir sin dar la cara?</h1>' +
      '<p class="qm-muted">Opcional. Saldrá en los resultados sin nombre.</p>' +
      '<textarea id="qm-message" class="qm-textarea" aria-label="Mensaje anónimo" maxlength="240" rows="3" ' +
      'placeholder="Escribe aquí si te atreves">' + esc(S.message) + "</textarea>" +
      '<p class="qm-muted">Has contestado ' + answeredCount() + " de " + QUESTIONS.length + " preguntas.</p>" +
      (S.error ? '<p class="qm-error" role="alert">' + esc(S.error) + "</p>" : "") +
      '<button type="button" class="qm-start" data-a="submit"' + (S.sending ? " disabled" : "") + ">" +
      (S.sending ? "Guardando…" : "Enviar mis votos") + "</button>" +
      '<button type="button" class="qm-skip qm-skip-dark" data-a="review">Repasar respuestas</button>' +
      "</section></main>"
    );
  }

  function viewDone() {
    return (
      '<main class="qm-shell"><section class="qm-card qm-center">' +
      '<p class="qm-big-emoji" aria-hidden="true">🗳️</p><h1 class="qm-h2">¡Voto dentro!</h1>' +
      "<p>Nadie sabrá qué has votado." + (S.poll ? " Ya van " + S.poll.votes + " de " + PEOPLE.length + "." : "") + "</p>" +
      '<button type="button" class="qm-start" data-a="copy">' + (S.copied ? "Link copiado" : "Copiar link para el grupo") + "</button>" +
      resultsNote() +
      '<button type="button" class="qm-skip qm-skip-dark" data-a="start">Cambiar mis votos</button>' +
      "</section></main>"
    );
  }

  /* ---------- resultados ---------- */
  function ranking(counts, qid) {
    var c = counts[qid] || {};
    return PEOPLE.map(function (person, index) { return { person: person, index: index, n: c[person.id] || 0 }; })
      .filter(function (e) { return e.n > 0; })
      .sort(function (a, b) { return b.n - a.n || a.index - b.index; });
  }

  // Puesto con empates: dos personas con los mismos votos comparten puesto.
  function placeOf(entries, k) {
    var higher = {};
    entries.forEach(function (e) { if (e.n > entries[k].n) higher[e.n] = true; });
    return Object.keys(higher).length + 1;
  }

  function bars(entries, max) {
    return (
      '<ul class="qm-bars">' +
      entries.map(function (e) {
        return (
          '<li class="qm-bar"><span class="qm-bar-name">' + esc(e.person.name) + "</span>" +
          '<span class="qm-bar-track"><i style="width:' + Math.max(8, (e.n / max) * 100) + "%;background:" +
          AVATAR_COLORS[e.index % AVATAR_COLORS.length] + '"></i></span><span class="qm-bar-n">' + e.n + "</span></li>"
        );
      }).join("") + "</ul>"
    );
  }

  function galaView(counts) {
    var R = S.res;
    var q = QUESTIONS[R.gi];
    var topThree = ranking(counts, q.id).slice(0, 3);
    var done = R.step >= topThree.length;
    var places = topThree.length === 0
      ? '<p class="qm-muted">Nadie ha contestado esta todavía.</p>'
      : '<ol class="qm-places" aria-live="polite">' +
        topThree.map(function (e, k) {
          var shown = k >= topThree.length - R.step;
          var justShown = R.freshStep && k === topThree.length - R.step;
          var place = placeOf(topThree, k);
          return (
            '<li class="qm-place' + (shown ? "" : " is-hidden") + (justShown ? " is-fresh" : "") +
            (shown && place === 1 ? " is-first" : "") + '"><span class="qm-medal">' + place + "º</span>" +
            (shown
              ? avatar(e.index) + '<span class="qm-place-name">' + esc(e.person.name) + "</span>" +
                '<span class="qm-place-n">' + votesLabel(e.n) + "</span>"
              : '<span class="qm-place-name">¿Quién será?</span>') + "</li>"
          );
        }).join("") + "</ol>";
    var label = done ? "Siguiente premio" : R.step === topThree.length - 1 ? "Destapar al ganador" : "Destapar";
    return (
      '<section class="qm-card"><div class="qm-gala-head">' +
      '<span class="qm-block qm-block-' + q.block.toLowerCase() + '">' + q.block + "</span>" +
      "<span>Premio " + (R.gi + 1) + " de " + QUESTIONS.length + "</span></div>" +
      '<p class="qm-big-emoji" aria-hidden="true">' + q.emoji + '</p><h1 class="qm-h2">' + esc(q.text) + "</h1>" +
      places + '<button type="button" class="qm-reveal" data-a="gala-next">' + label + "</button>" +
      '<div class="qm-gala-nav"><button type="button" data-a="gala-prev">← Anterior</button>' +
      '<button type="button" data-a="gala-skip">Saltar →</button></div></section>'
    );
  }

  function todoView(counts) {
    return (
      '<div class="qm-stack">' +
      QUESTIONS.map(function (q) {
        var r = ranking(counts, q.id);
        var max = r.length ? r[0].n : 0;
        var rest = r.slice(5);
        return (
          '<section class="qm-card qm-qres"><h3><span aria-hidden="true">' + q.emoji + "</span> " + esc(q.text) + "</h3>" +
          (r.length === 0
            ? '<p class="qm-muted">Sin votos todavía.</p>'
            : bars(r.slice(0, 5), max) +
              (rest.length ? "<details><summary>Ver " + rest.length + " más</summary>" + bars(rest, max) + "</details>" : "")) +
          "</section>"
        );
      }).join("") + "</div>"
    );
  }

  function palmaresView(counts) {
    var rows = PEOPLE.map(function (person, index) { return { person: person, index: index, wins: [], votes: 0 }; });
    QUESTIONS.forEach(function (q) {
      var r = ranking(counts, q.id);
      var max = r.length ? r[0].n : 0;
      r.forEach(function (e) {
        rows[e.index].votes += e.n;
        if (e.n === max) rows[e.index].wins.push(q);
      });
    });
    rows.sort(function (a, b) { return b.wins.length - a.wins.length || b.votes - a.votes || a.index - b.index; });
    return (
      '<ol class="qm-stack">' +
      rows.map(function (row, k) {
        return (
          '<li class="qm-card qm-pal' + (k < 3 && row.wins.length > 0 ? " is-top" : "") + '"><div class="qm-pal-head">' +
          '<span class="qm-medal">' + (k + 1) + "º</span>" + avatar(row.index) +
          '<span class="qm-place-name">' + esc(row.person.name) + '</span><span class="qm-place-n">' +
          row.wins.length + " " + (row.wins.length === 1 ? "premio" : "premios") + " · " + votesLabel(row.votes) +
          "</span></div>" +
          (row.wins.length
            ? '<ul class="qm-titles">' + row.wins.map(function (q) {
                return '<li><span aria-hidden="true">' + q.emoji + "</span> " + esc(q.text.replace(/^¿|\?$/g, "")) + "</li>";
              }).join("") + "</ul>"
            : "") + "</li>"
        );
      }).join("") + "</ol>"
    );
  }

  function mensajesView(messages) {
    if (!messages.length) {
      return '<section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">🤐</p>' +
        '<p class="qm-muted">Nadie ha dejado mensaje anónimo.</p></section>';
    }
    return '<div class="qm-stack">' + messages.map(function (text) {
      return '<section class="qm-card"><p class="qm-msg">“' + esc(text) + '”</p><p class="qm-muted">Anónimo</p></section>';
    }).join("") + "</div>";
  }

  function viewResults() {
    var R = S.res;
    var body;
    if (R.data) {
      var tabs = [["gala", "La gala"], ["todo", "Todo"], ["palmares", "Palmarés"], ["mensajes", "Mensajes"]];
      var counts = R.data.counts || {};
      body =
        (R.data.open ? "" : '<p class="qm-banner">Vista previa del organizador: el resto todavía no ve esto.</p>') +
        '<div class="qm-tabs" role="tablist" aria-label="Vistas de resultados">' +
        tabs.map(function (t) {
          return '<button type="button" role="tab" class="qm-tab" aria-selected="' + (R.view === t[0]) +
            '" data-a="tab" data-id="' + t[0] + '">' + t[1] + "</button>";
        }).join("") + "</div>" +
        (R.view === "gala" ? galaView(counts)
          : R.view === "todo" ? todoView(counts)
          : R.view === "palmares" ? palmaresView(counts)
          : mensajesView(R.data.messages || []));
    } else if (R.closedVotes !== null) {
      body =
        '<section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">🔒</p>' +
        '<h1 class="qm-h2">Aún bajo llave</h1><p>Han votado ' + R.closedVotes + " de " + PEOPLE.length +
        '. Los resultados se destapan cuando haya votado todo el mundo.</p><a class="qm-start" href="#">Ir a votar</a></section>';
    } else if (R.failed) {
      body =
        '<section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">📡</p>' +
        '<h1 class="qm-h2">No llegan los resultados</h1><p class="qm-muted">Revisa la conexión. Se vuelve a intentar solo.</p></section>';
    } else {
      body = '<section class="qm-card qm-center"><p class="qm-muted">Contando votos…</p></section>';
    }
    return '<main class="qm-shell">' + top(R.data ? votesLabel(R.data.total) : "", true) + body + "</main>";
  }

  /* ---------- organizador ---------- */
  function viewAdmin() {
    var A = S.adm;
    if (A.denied) {
      return '<main class="qm-shell"><section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">🚫</p>' +
        '<h1 class="qm-h2">Este link de organizador no vale</h1><a class="qm-start" href="#">Ir a la encuesta</a></section></main>';
    }
    var d = A.data;
    var msgs = !d ? "" : d.messages.length === 0
      ? '<p class="qm-muted">Todavía no hay ninguno.</p>'
      : d.messages.map(function (m) {
          return '<div class="qm-msg-row"><span>' + esc(m.text) + '</span><button type="button" class="qm-mini" data-a="adm-del" data-id="' +
            esc(m.id) + '"' + (A.busy ? " disabled" : "") + ">Quitar</button></div>";
        }).join("");
    return (
      '<main class="qm-shell">' + top("Organizador", true) +
      '<section class="qm-card"><h1 class="qm-h2">Panel del organizador</h1>' +
      '<p class="qm-muted">No compartas este link: solo quien lo tiene puede destapar o borrar.</p>' +
      '<div class="qm-meter-row"><span>Han votado</span><strong>' + (d ? d.votes + "/" + PEOPLE.length : "…") + "</strong></div>" +
      '<button type="button" class="qm-start" data-a="adm-copy">' + (A.copied ? "Link copiado" : "Copiar link para el grupo") + "</button></section>" +
      '<section class="qm-card"><h2 class="qm-h2">Resultados</h2><p>' +
      (d && d.resultsOpen ? "Destapados: cualquiera con el link de la encuesta los ve." : "Tapados: solo tú puedes verlos desde aquí.") + "</p>" +
      '<button type="button" class="qm-reveal" data-a="adm-toggle"' + (A.busy || !d ? " disabled" : "") + ">" +
      (d && d.resultsOpen ? "Volver a tapar" : "Destapar para todos") + "</button>" +
      '<a class="qm-skip qm-skip-dark" href="#resultados">Ver resultados</a></section>' +
      '<section class="qm-card"><h2 class="qm-h2">Mensajes anónimos</h2>' + msgs + "</section>" +
      '<section class="qm-card"><h2 class="qm-h2">Empezar de cero</h2>' +
      '<p class="qm-muted">Borra todos los votos y mensajes. No se puede deshacer. Escribe BORRAR para activarlo.</p>' +
      '<input id="qm-reset-confirm" class="qm-input" aria-label="Escribe BORRAR para confirmar" autocomplete="off" value="' + esc(A.confirm) + '" />' +
      '<button type="button" id="qm-reset-btn" class="qm-mini qm-danger" data-a="adm-reset"' +
      (A.busy || A.confirm !== "BORRAR" ? " disabled" : "") + ">Borrar todos los votos</button></section></main>"
    );
  }

  /* ---------- render y datos ---------- */
  function render() {
    var html;
    if (S.route === "results") html = viewResults();
    else if (S.route === "admin") html = viewAdmin();
    else if (S.phase === "vote") html = viewVote();
    else if (S.phase === "extra") html = viewExtra();
    else if (S.phase === "done") html = viewDone();
    else html = viewIntro();
    $app.innerHTML = html;
    S.fresh = false;
    S.res.freshStep = false;
  }

  function refreshState() {
    rpc("qem_state").then(function (d) {
      S.poll = d;
      if (S.route === "home" && S.phase !== "vote" && S.phase !== "extra") render();
    }, function () {});
  }

  function loadResults() {
    var key = store.get("qem:admin");
    rpc("qem_results", { p_key: key || null }).then(function (body) {
      var R = S.res;
      if (body && body.ok) {
        var raw = JSON.stringify(body);
        var changed = raw !== R.raw || R.closedVotes !== null || R.failed;
        R.data = body; R.raw = raw; R.closedVotes = null; R.failed = false;
        if (changed && S.route === "results") render();
      } else if (body && body.code === "closed") {
        var was = R.closedVotes;
        R.data = null; R.raw = ""; R.closedVotes = body.votes || 0; R.failed = false;
        if (S.route === "results" && was !== R.closedVotes) render();
      } else {
        R.failed = true;
        if (S.route === "results") render();
      }
    }, function () {
      if (!S.res.failed) { S.res.failed = true; if (S.route === "results") render(); }
    });
  }

  function adminCall(action, id) {
    var A = S.adm;
    A.busy = true; render();
    rpc("qem_admin", { p_key: A.key, p_action: action, p_id: id || null }).then(function (body) {
      A.busy = false;
      if (body && body.ok) { A.data = body; A.denied = false; }
      else if (body && body.code === "forbidden") { A.denied = true; }
      if (S.route === "admin") render();
    }, function () {
      A.busy = false;
      if (S.route === "admin") render();
    });
  }

  function goNext(from) {
    if (from >= QUESTIONS.length - 1) S.phase = "extra";
    else S.idx = from + 1;
    S.fresh = true;
    render();
    window.scrollTo(0, 0);
  }

  function startVoting() {
    var firstOpen = -1;
    for (var i = 0; i < QUESTIONS.length; i++) { if (!S.answers[QUESTIONS[i].id]) { firstOpen = i; break; } }
    S.idx = S.voted || firstOpen < 0 ? 0 : firstOpen;
    S.phase = "vote"; S.fresh = true; S.copied = false;
    render();
    window.scrollTo(0, 0);
  }

  function submitVote() {
    if (S.sending) return;
    S.sending = true; S.error = null; render();
    rpc("qem_vote", { p_token: getToken(), p_answers: S.answers, p_message: S.message }).then(function (d) {
      S.sending = false;
      if (!d || !d.ok) {
        S.error = d && d.code === "empty" ? "Contesta al menos una pregunta antes de enviar."
          : d && d.code === "full" ? "La encuesta ya está llena. Avisa a Marc."
          : "No se ha podido guardar. Prueba otra vez.";
        render();
        return;
      }
      store.set("qem:voted", "1");
      S.voted = true; S.phase = "done";
      if (S.poll) S.poll.votes = d.votes; else S.poll = { votes: d.votes, resultsOpen: false };
      render();
      window.scrollTo(0, 0);
      fireConfetti();
      refreshState();
    }, function () {
      S.sending = false;
      S.error = "No se ha podido guardar. Revisa la conexión y prueba otra vez.";
      render();
    });
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-a]") : null;
    if (!el || el.disabled) return;
    var a = el.getAttribute("data-a");
    var id = el.getAttribute("data-id");
    var R = S.res;

    if (a === "start") startVoting();
    else if (a === "pick") {
      var current = S.idx;
      S.answers[QUESTIONS[current].id] = id;
      store.set("qem:answers", JSON.stringify(S.answers));
      render();
      if (advanceTimer) window.clearTimeout(advanceTimer);
      advanceTimer = window.setTimeout(function () {
        if (S.route === "home" && S.phase === "vote" && S.idx === current) goNext(current);
      }, 260);
    } else if (a === "skip") {
      if (advanceTimer) window.clearTimeout(advanceTimer);
      goNext(S.idx);
    } else if (a === "back") {
      if (advanceTimer) window.clearTimeout(advanceTimer);
      if (S.idx === 0) S.phase = "intro"; else S.idx -= 1;
      S.fresh = true; render(); window.scrollTo(0, 0);
    } else if (a === "review") {
      S.idx = 0; S.phase = "vote"; S.fresh = true; render(); window.scrollTo(0, 0);
    } else if (a === "submit") submitVote();
    else if (a === "copy") copyLink(function (ok) { S.copied = ok; render(); });
    else if (a === "tab") { R.view = id; render(); }
    else if (a === "gala-next") {
      var topN = ranking((R.data && R.data.counts) || {}, QUESTIONS[R.gi].id).slice(0, 3).length;
      if (R.step < topN) {
        R.step += 1; R.freshStep = true; render();
        if (R.step >= topN) fireConfetti();
      } else { R.gi = (R.gi + 1) % QUESTIONS.length; R.step = 0; render(); }
    } else if (a === "gala-prev" || a === "gala-skip") {
      R.gi = (R.gi + (a === "gala-prev" ? -1 : 1) + QUESTIONS.length) % QUESTIONS.length;
      R.step = 0; render();
    } else if (a === "adm-toggle") adminCall(S.adm.data && S.adm.data.resultsOpen ? "close" : "open");
    else if (a === "adm-del") adminCall("delete_message", id);
    else if (a === "adm-reset") { if (S.adm.confirm === "BORRAR") { S.adm.confirm = ""; adminCall("reset"); } }
    else if (a === "adm-copy") copyLink(function (ok) { S.adm.copied = ok; render(); });
  });

  document.addEventListener("input", function (ev) {
    var t = ev.target;
    if (t.id === "qm-message") {
      S.message = t.value;
      store.set("qem:message", t.value);
    } else if (t.id === "qm-reset-confirm") {
      S.adm.confirm = t.value;
      var btn = document.getElementById("qm-reset-btn");
      if (btn) btn.disabled = S.adm.busy || t.value !== "BORRAR";
    }
  });

  /* ---------- rutas ---------- */
  function route() {
    var hash = window.location.hash || "";
    if (resultsTimer) { window.clearInterval(resultsTimer); resultsTimer = null; }
    if (hash.indexOf("#admin/") === 0) {
      S.route = "admin";
      S.adm.key = decodeURIComponent(hash.slice(7));
      S.adm.denied = false;
      store.set("qem:admin", S.adm.key);
      render();
      adminCall("status");
    } else if (hash === "#resultados") {
      S.route = "results";
      render();
      loadResults();
      resultsTimer = window.setInterval(loadResults, 20000);
    } else {
      S.route = "home";
      if (S.phase === "done" || S.phase === "extra") S.phase = "intro";
      render();
      refreshState();
    }
    window.scrollTo(0, 0);
  }

  function init() {
    var saved = store.get("qem:answers");
    if (saved) {
      try {
        var parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") S.answers = parsed;
      } catch (e) { /* respuestas guardadas ilegibles: se empieza de cero */ }
    }
    S.message = store.get("qem:message") || "";
    S.voted = store.get("qem:voted") === "1";
    window.addEventListener("hashchange", route);
    route();
  }

  init();
})();

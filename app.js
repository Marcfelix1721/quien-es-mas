/* ¿Quién es más…? Encuesta anónima del grupo. Sin dependencias. */
(() => {
  "use strict";

  const CFG = window.QEM_CONFIG || { url: "", key: "" };

  const PEOPLE = [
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

  const QUESTIONS = [
    { id: "q01", block: "Futuro", emoji: "💰", text: "¿Quién será el más rico?" },
    { id: "q02", block: "Futuro", emoji: "💍", text: "¿Quién se casará primero?" },
    { id: "q03", block: "Futuro", emoji: "🍼", text: "¿Quién será padre primero?" },
    { id: "q05", block: "Futuro", emoji: "👔", text: "¿Quién es más probable que acabe siendo jefe?" },
    { id: "q06", block: "Futuro", emoji: "🌟", text: "¿Quién se hará famoso?" },
    { id: "q07", block: "Futuro", emoji: "🏠", text: "¿Quién seguirá viviendo con sus padres a los 35?" },
    { id: "q08", block: "Futuro", emoji: "🚀", text: "¿Quién montará un negocio que lo pete?" },
    { id: "q09", block: "Futuro", emoji: "🎰", text: "¿Quién perdería todo su dinero en una noche?" },
    { id: "q10", block: "Futuro", emoji: "🏛️", text: "¿Quién es más probable que acabe de alcalde de su pueblo?" },
    { id: "q11", block: "Risas", emoji: "😂", text: "¿Quién es el más gracioso?" },
    { id: "q12", block: "Risas", emoji: "🪙", text: "¿Quién es el más tacaño?" },
    { id: "q13", block: "Risas", emoji: "⏰", text: "¿Quién llega siempre tarde?" },
    { id: "q14", block: "Risas", emoji: "🥟", text: "¿Quién es el más empanado?" },
    { id: "q15", block: "Risas", emoji: "👻", text: "¿Quién es el más fantasma?" },
    { id: "q16", block: "Risas", emoji: "📵", text: "¿Quién tarda más en contestar los WhatsApp?" },
    { id: "q17", block: "Risas", emoji: "🚗", text: "¿Quién conduce peor?" },
    { id: "q20", block: "Risas", emoji: "🙅", text: "¿Quién cancela los planes a última hora?" },
    { id: "q21", block: "Risas", emoji: "🙋", text: "¿Quién se apunta siempre a todo?" },
    { id: "q22", block: "Risas", emoji: "👀", text: "¿Quién es el más cotilla?" },
    { id: "q23", block: "Risas", emoji: "🤐", text: "¿A quién le contarías un secreto?" },
    { id: "q24", block: "Risas", emoji: "📞", text: "¿A quién llamarías a las 4 de la mañana si tienes un problema?" },
    { id: "q25", block: "Picante", emoji: "😏", text: "¿Quién liga más?" },
    { id: "q26", block: "Picante", emoji: "🗣️", text: "¿Quién tiene más labia?" },
    { id: "q29", block: "Picante", emoji: "🎉", text: "¿Quién la lía más de fiesta?" },
    { id: "q30", block: "Picante", emoji: "🍺", text: "¿Quién aguanta peor el alcohol?" },
    { id: "q31", block: "Picante", emoji: "🪞", text: "¿Quién se cree el más guapo?" },
    { id: "q32", block: "Picante", emoji: "🚩", text: "¿Quién sería el peor novio?" },
  ];

  const ROUNDS = {
    Futuro: { emoji: "🔮", tag: "Bola de cristal: cómo acabará cada uno" },
    Risas: { emoji: "😂", tag: "Sin anestesia: cómo sois de verdad" },
    Picante: { emoji: "🌶️", tag: "Aquí ya no hay amigos" },
  };
  const BLOCKS = QUESTIONS.map((q) => q.block).filter((b, i, a) => a.indexOf(b) === i);

  const AVATAR_COLORS = ["#FFD60A", "#FF4D8D", "#23D5AB", "#8AB4FF", "#FF9F1C", "#C8F560"];
  const LOGO = "¿Quién es más…?";
  const N = PEOPLE.length;

  /* ---------- utilidades ---------- */
  const memory = {};
  const store = {
    get(k) {
      try { return window.localStorage.getItem(k); } catch (e) { return k in memory ? memory[k] : null; }
    },
    set(k, v) {
      try { window.localStorage.setItem(k, v); } catch (e) { memory[k] = v; }
    },
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initials(name) {
    const parts = name.split(" ").filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }

  const avatar = (index) =>
    `<span class="qm-avatar" aria-hidden="true" style="background:${AVATAR_COLORS[index % AVATAR_COLORS.length]}">${esc(
      initials(PEOPLE[index].name),
    )}</span>`;

  const votesLabel = (n) => `${n} ${n === 1 ? "voto" : "votos"}`;
  const blockClass = (b) => b.toLowerCase();

  function getToken() {
    let t = store.get("qem:token");
    if (!t) {
      if (window.crypto && typeof window.crypto.randomUUID === "function") {
        t = window.crypto.randomUUID();
      } else {
        const b = window.crypto.getRandomValues(new Uint8Array(16));
        b[6] = (b[6] & 0x0f) | 0x40;
        b[8] = (b[8] & 0x3f) | 0x80;
        const h = Array.from(b, (x) => ("0" + x.toString(16)).slice(-2)).join("");
        t = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
      }
      store.set("qem:token", t);
    }
    return t;
  }

  function rpc(fn, args) {
    return fetch(`${CFG.url}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: CFG.key, "content-type": "application/json" },
      body: JSON.stringify(args || {}),
    }).then((r) => {
      if (!r.ok) throw new Error("http_" + r.status);
      return r.json();
    });
  }

  /* ---------- sonido y vibración ---------- */
  const audio = { ctx: null, on: store.get("qem:sound") !== "0" };

  function audioCtx() {
    if (!audio.on) return null;
    try {
      if (!audio.ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        audio.ctx = new C();
      }
      if (audio.ctx.state === "suspended") audio.ctx.resume();
      return audio.ctx;
    } catch (e) {
      return null;
    }
  }

  function tone(freq, dur, type, vol, when) {
    const c = audioCtx();
    if (!c) return;
    try {
      const t = c.currentTime + (when || 0);
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type || "triangle";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.07, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    } catch (e) {
      /* sin audio: la web sigue igual */
    }
  }

  const sfx = {
    pick() { tone(660, 0.07, "triangle", 0.07); tone(990, 0.1, "triangle", 0.06, 0.06); },
    skip() { tone(330, 0.07, "sine", 0.05); },
    round() { [523, 659, 784].forEach((f, i) => tone(f, 0.16, "triangle", 0.07, i * 0.09)); },
    reveal() { tone(392, 0.14, "square", 0.035); tone(523, 0.12, "square", 0.03, 0.08); },
    drum(seconds) {
      for (let t = 0; t < seconds; t += 0.06) tone(105 + Math.random() * 25, 0.05, "square", 0.03 + 0.035 * (t / seconds), t);
    },
    fanfare() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 0.55 : 0.15, "triangle", 0.09, i * 0.11)); },
    story() { tone(740, 0.05, "sine", 0.04); },
  };

  function vibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* no pasa nada */ }
  }

  /* ---------- efectos ---------- */
  function fireConfetti() {
    if (reduced()) return;
    const canvas = document.createElement("canvas");
    canvas.className = "qm-confetti";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight, duration = 2200;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
    const colors = ["#FFD60A", "#FF4D8D", "#23D5AB", "#FFFFFF", "#0E0B2B", "#8AB4FF"];
    const parts = [];
    for (let i = 0; i < 190; i++) {
      const side = i % 3;
      parts.push({
        x: side === 0 ? w * 0.5 + (Math.random() - 0.5) * w * 0.3 : side === 1 ? -10 : w + 10,
        y: side === 0 ? h * 0.42 : h * 0.75,
        vx: side === 0 ? (Math.random() - 0.5) * 16 : (side === 1 ? 1 : -1) * (4 + Math.random() * 10),
        vy: -Math.random() * 17 - 5,
        s: 6 + Math.random() * 9, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.45,
        c: colors[Math.floor(Math.random() * colors.length)], round: Math.random() < 0.25,
      });
    }
    const start = performance.now();
    const frame = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.vy += 0.42; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - t / duration);
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.4, 0, 7); ctx.fill(); }
        else ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66);
        ctx.restore();
      }
      if (t < duration) requestAnimationFrame(frame); else canvas.remove();
    };
    requestAnimationFrame(frame);
  }

  function burst(x, y, emoji) {
    if (reduced()) return;
    for (let i = 0; i < 7; i++) {
      const el = document.createElement("span");
      el.className = "qm-burst";
      el.textContent = emoji;
      el.setAttribute("aria-hidden", "true");
      const ang = (Math.PI * 2 * i) / 7 + Math.random() * 0.6;
      const dist = 46 + Math.random() * 40;
      el.style.left = x - 11 + "px";
      el.style.top = y - 14 + "px";
      el.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      el.style.setProperty("--dy", Math.sin(ang) * dist - 24 + "px");
      el.style.setProperty("--r", (Math.random() - 0.5) * 120 + "deg");
      document.body.appendChild(el);
      window.setTimeout(() => el.remove(), 700);
    }
  }

  const pageLink = () => window.location.origin + window.location.pathname;

  function copyLink(done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pageLink()).then(() => done(true), () => done(false));
    } else done(false);
  }

  function shareLink(done) {
    if (navigator.share) {
      navigator
        .share({ title: LOGO, text: "¿Quién es más…? La encuesta anónima del grupo. Vota aquí:", url: pageLink() })
        .then(() => done("shared"), () => done("cancel"));
    } else copyLink((ok) => done(ok ? "copied" : "fail"));
  }

  /* ---------- estado ---------- */
  const S = {
    route: "home", // home | results | admin
    phase: "intro", // intro | round | vote | extra | done
    idx: 0, answers: {}, message: "", voted: false, round: null,
    poll: null, sending: false, error: null, shareMsg: "", fresh: true, leaving: false,
    res: {
      data: null, raw: "", closedVotes: null, failed: false, view: "gala",
      gi: 0, others: 0, spin: false, won: false, busy: false, fresh: "", timers: [], pending: false,
      story: 0,
    },
    adm: { key: "", data: null, denied: false, busy: false, confirm: "", copied: false },
  };
  let advanceTimer = null, roundTimer = null, resultsTimer = null, storyTimer = null, slotTimer = null;
  const $app = document.getElementById("app");
  const R = S.res;

  const answeredCount = () => QUESTIONS.filter((q) => S.answers[q.id]).length;

  /* ---------- piezas comunes ---------- */
  function top(pill, linked) {
    const logo = linked ? `<a class="qm-logo" href="#">${LOGO}</a>` : `<span class="qm-logo">${LOGO}</span>`;
    return `<header class="qm-top">${logo}<div class="qm-top-right">${
      pill ? `<span class="qm-pill">${esc(pill)}</span>` : ""
    }<button type="button" class="qm-sound" data-a="sound" aria-pressed="${audio.on}" aria-label="${
      audio.on ? "Quitar el sonido" : "Poner el sonido"
    }">${audio.on ? "🔊" : "🔇"}</button></div></header>`;
  }

  const resultsNote = () =>
    S.poll && S.poll.resultsOpen
      ? '<a class="qm-reveal" href="#resultados">Ver resultados</a>'
      : '<p class="qm-muted">Los resultados se destapan cuando haya votado todo el mundo.</p>';

  function meterInner() {
    const votes = S.poll ? S.poll.votes : 0;
    let dots = "";
    for (let i = 0; i < N; i++) dots += `<i class="${i < votes ? "on" : ""}"></i>`;
    return (
      `<div class="qm-meter-row"><span>${S.voted ? "Tu voto ya está dentro" : "Han votado"}</span><strong>${
        S.poll ? votes + "/" + N : "…"
      }</strong></div>` +
      `<div class="qm-dots" role="img" aria-label="Han votado ${votes} de ${N}">${dots}</div>` +
      resultsNote()
    );
  }

  /* ---------- portada ---------- */
  function viewIntro() {
    const answered = answeredCount();
    const cta = S.voted ? "Cambiar mis votos" : answered > 0 ? "Seguir votando" : "Empezar a votar";
    const chip = (p) => `<span class="qm-chip">${esc(p.name)}</span>`;
    const half = Math.ceil(N / 2);
    const rowA = PEOPLE.slice(0, half).map(chip).join("");
    const rowB = PEOPLE.slice(half).map(chip).join("");
    const floats = ["💰", "👻", "😏", "🚩", "🎰", "👀", "🍺", "🌟"]
      .map(
        (e, i) =>
          `<span style="left:${6 + i * 12}%;animation-duration:${13 + ((i * 5) % 9)}s;animation-delay:-${(i * 3.7) % 13}s">${e}</span>`,
      )
      .join("");
    return (
      `<main class="qm-shell qm-home"><div class="qm-float" aria-hidden="true">${floats}</div>` +
      top("100% anónimo") +
      '<section class="qm-hero"><p class="qm-kicker">La encuesta del grupo</p>' +
      '<h1><span class="w">¿Quién</span> <span class="w">es</span> <em class="w">más</em><span class="w">…?</span></h1>' +
      `<p class="qm-lead">${QUESTIONS.length} preguntas, ${N} sospechosos y ninguna prueba. Votas en 3 minutos y nadie sabe qué has puesto.</p>` +
      `<button type="button" class="qm-start qm-pulse" data-a="start">${cta}</button>` +
      `<div class="qm-card" id="qm-meter">${meterInner()}</div></section>` +
      `<div class="qm-marquee" aria-label="Los sospechosos"><div class="qm-marquee-track">${rowA}${rowA}</div>` +
      `<div class="qm-marquee-track rev" aria-hidden="true">${rowB}${rowB}</div></div></main>`
    );
  }

  /* ---------- rondas y votación ---------- */
  function viewRound() {
    const block = S.round.block;
    const info = ROUNDS[block] || { emoji: "🎤", tag: "" };
    const count = QUESTIONS.filter((q) => q.block === block).length;
    return (
      `<main class="qm-shell qm-round qm-round-${blockClass(block)}" data-a="round-go"><div class="qm-round-in">` +
      `<p class="qm-round-n">Ronda ${BLOCKS.indexOf(block) + 1} de ${BLOCKS.length}</p>` +
      `<p class="qm-round-emoji" aria-hidden="true">${info.emoji}</p><h1>${esc(block)}</h1>` +
      `<p class="qm-round-tag">${esc(info.tag)}</p>` +
      `<p class="qm-round-hint">${count} preguntas · toca para empezar</p>` +
      '<div class="qm-round-bar"><i></i></div></div></main>'
    );
  }

  function cheer() {
    const total = QUESTIONS.length, i = S.idx, q = QUESTIONS[i];
    let extra = "";
    if (i === total - 1) extra = " · la última";
    else if (total - i === 3) extra = " · últimas 3";
    else if (i === Math.floor(total / 2)) extra = " · mitad hecha";
    return `Ronda ${BLOCKS.indexOf(q.block) + 1} de ${BLOCKS.length} · ${q.block}${extra}`;
  }

  function viewVote() {
    const q = QUESTIONS[S.idx];
    const picked = S.answers[q.id];
    const total = QUESTIONS.length;
    return (
      '<main class="qm-shell"><div class="qm-votebar">' +
      `<button type="button" class="qm-back" data-a="back" aria-label="${S.idx === 0 ? "Volver al inicio" : "Pregunta anterior"}">←</button>` +
      `<div class="qm-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${S.idx + 1}"><i style="width:${
        ((S.idx + 1) / total) * 100
      }%"></i></div><span class="qm-count">${S.idx + 1}/${total}</span></div>` +
      `<p class="qm-cheer">${esc(cheer())}</p>` +
      `<section class="qm-card qm-q qm-q-${blockClass(q.block)}${S.fresh ? " is-new" : ""}"><span class="qm-q-emoji" aria-hidden="true">${q.emoji}</span><h2>${esc(
        q.text,
      )}</h2></section><div class="qm-people">` +
      PEOPLE.map((p, i) => {
        const on = picked === p.id;
        return `<button type="button" class="qm-person${on ? " is-picked" : ""}${S.fresh ? " is-in" : ""}" style="animation-delay:${
          i * 14
        }ms" aria-pressed="${on}" data-a="pick" data-id="${p.id}">${avatar(i)}<span>${esc(p.name)}</span></button>`;
      }).join("") +
      '</div><button type="button" class="qm-skip" data-a="skip">Saltar esta</button></main>'
    );
  }

  function viewExtra() {
    return (
      '<main class="qm-shell">' + top("Último paso") +
      '<section class="qm-card qm-rise"><p class="qm-big-emoji" aria-hidden="true">✍️</p>' +
      '<h1 class="qm-h2">¿Algo que decir sin dar la cara?</h1>' +
      '<p class="qm-muted">Opcional. Saldrá en los resultados sin nombre.</p>' +
      `<textarea id="qm-message" class="qm-textarea" aria-label="Mensaje anónimo" maxlength="240" rows="3" placeholder="Escribe aquí si te atreves">${esc(
        S.message,
      )}</textarea>` +
      `<p class="qm-muted">Has contestado ${answeredCount()} de ${QUESTIONS.length} preguntas.</p>` +
      (S.error ? `<p class="qm-error" role="alert">${esc(S.error)}</p>` : "") +
      `<button type="button" class="qm-start" data-a="submit"${S.sending ? " disabled" : ""}>${
        S.sending ? "Guardando…" : "Enviar mis votos"
      }</button><button type="button" class="qm-skip qm-skip-dark" data-a="review">Repasar respuestas</button></section></main>`
    );
  }

  function viewDone() {
    const votes = S.poll ? S.poll.votes : 0;
    const left = S.poll ? (votes >= N ? " Ya habéis votado todos." : ` Ya van ${votes} de ${N}: faltan ${N - votes}.`) : "";
    return (
      '<main class="qm-shell"><section class="qm-card qm-center qm-rise">' +
      '<p class="qm-big-emoji qm-stamp" aria-hidden="true">🗳️</p><h1 class="qm-h2">¡Voto dentro!</h1>' +
      `<p>Nadie sabrá qué has votado.${left}</p>` +
      `<button type="button" class="qm-start" data-a="share">${S.shareMsg || "Pasarlo al grupo"}</button>` +
      resultsNote() +
      '<button type="button" class="qm-skip qm-skip-dark" data-a="start">Cambiar mis votos</button></section></main>'
    );
  }

  /* ---------- cálculos de resultados ---------- */
  function ranking(counts, qid) {
    const c = counts[qid] || {};
    return PEOPLE.map((person, index) => ({ person, index, n: c[person.id] || 0 }))
      .filter((e) => e.n > 0)
      .sort((a, b) => b.n - a.n || a.index - b.index);
  }

  // Puesto con empates: dos personas con los mismos votos comparten puesto.
  function placeOf(entries, k) {
    const higher = {};
    entries.forEach((e) => { if (e.n > entries[k].n) higher[e.n] = true; });
    return Object.keys(higher).length + 1;
  }

  const joinNames = (list) =>
    list.length <= 1 ? list.join("") : list.slice(0, -1).join(", ") + " y " + list[list.length - 1];

  function galaInfo(counts) {
    const q = QUESTIONS[R.gi];
    const all = ranking(counts, q.id);
    const totalQ = all.reduce((a, e) => a + e.n, 0);
    const winners = all.length ? all.filter((e) => e.n === all[0].n) : [];
    const others = all.slice(winners.length, Math.max(winners.length, 3)).map((e) => ({ e, place: placeOf(all, all.indexOf(e)) }));
    return { q, all, totalQ, winners, others };
  }

  function stats(counts) {
    const rows = PEOPLE.map((person, index) => ({ person, index, wins: [], votes: 0 }));
    let cast = 0, clearest = null, closest = null;
    QUESTIONS.forEach((q) => {
      const r = ranking(counts, q.id);
      if (!r.length) return;
      const totalQ = r.reduce((a, e) => a + e.n, 0);
      cast += totalQ;
      r.forEach((e) => {
        rows[e.index].votes += e.n;
        if (e.n === r[0].n) rows[e.index].wins.push(q);
      });
      const share = r[0].n / totalQ;
      if (!clearest || share > clearest.share || (share === clearest.share && r[0].n > clearest.r[0].n)) {
        clearest = { q, r, totalQ, share };
      }
      if (r.length >= 2) {
        const margin = r[0].n - r[1].n;
        if (!closest || margin < closest.margin || (margin === closest.margin && totalQ > closest.totalQ)) {
          closest = { q, r, totalQ, margin };
        }
      }
    });
    return { rows, cast, clearest, closest };
  }

  /* ---------- la gala ---------- */
  function galaView(counts) {
    const g = galaInfo(counts);
    const head =
      `<div class="qm-gala-head"><span class="qm-block qm-block-${blockClass(g.q.block)}">${g.q.block}</span>` +
      `<span>Premio ${R.gi + 1} de ${QUESTIONS.length}</span></div>` +
      `<p class="qm-big-emoji${R.busy ? " qm-shake" : ""}" aria-hidden="true">${g.q.emoji}</p><h1 class="qm-h2">${esc(g.q.text)}</h1>`;
    const nav =
      '<div class="qm-gala-nav"><button type="button" data-a="gala-prev">← Anterior</button>' +
      '<button type="button" data-a="gala-skip">Saltar →</button></div>';

    if (!g.all.length) {
      return `<section class="qm-card qm-stage">${head}<p class="qm-stage-note">Nadie ha contestado esta todavía.</p>` +
        `<button type="button" class="qm-reveal qm-reveal-sun" data-a="gala-next">Siguiente premio →</button>${nav}</section>`;
    }

    let first;
    if (R.won) {
      first = g.winners
        .map(
          (w) =>
            `<li class="qm-place is-first${R.fresh === "win" ? " is-fresh" : ""}"><span class="qm-crown" aria-hidden="true">👑</span>${avatar(
              w.index,
            )}<span class="qm-place-name">${esc(w.person.name)}</span><span class="qm-place-n">${votesLabel(w.n)}</span></li>`,
        )
        .join("");
    } else if (R.spin) {
      first = '<li class="qm-place is-spin"><span class="qm-medal">1º</span><span class="qm-place-name" id="qm-slot">…</span></li>';
    } else {
      first = '<li class="qm-place is-hidden"><span class="qm-medal">1º</span><span class="qm-place-name">¿Quién será?</span></li>';
    }
    const rest = g.others
      .map((o, k) => {
        const shown = k >= g.others.length - R.others;
        const justShown = R.fresh === "other" && k === g.others.length - R.others;
        return shown
          ? `<li class="qm-place${justShown ? " is-fresh" : ""}"><span class="qm-medal">${o.place}º</span>${avatar(o.e.index)}<span class="qm-place-name">${esc(
              o.e.person.name,
            )}</span><span class="qm-place-n">${votesLabel(o.e.n)}</span></li>`
          : `<li class="qm-place is-hidden"><span class="qm-medal">${o.place}º</span><span class="qm-place-name">¿Quién será?</span></li>`;
      })
      .join("");

    let foot;
    if (R.won) {
      const pct = Math.round((g.winners[0].n / g.totalQ) * 100);
      foot =
        `<p class="qm-stage-note">${g.winners.length > 1 ? "Empate arriba. " : ""}${pct}% de los ${votesLabel(g.totalQ)} de esta pregunta.</p>` +
        '<button type="button" class="qm-reveal qm-reveal-sun" data-a="gala-next">Siguiente premio →</button>' +
        '<button type="button" class="qm-share" data-a="gala-share">Compartir este premio</button>';
    } else if (R.busy) {
      foot = '<button type="button" class="qm-reveal qm-reveal-sun" disabled>Redoble…</button>';
    } else {
      foot = '<button type="button" class="qm-reveal qm-reveal-sun" data-a="gala-go">🥁 Destapar premio</button>';
    }
    return `<section class="qm-card qm-stage">${head}<ol class="qm-places" aria-live="polite">${first}${rest}</ol>${foot}${nav}</section>`;
  }

  function stopSlot() {
    if (slotTimer) { window.clearInterval(slotTimer); slotTimer = null; }
  }

  function resetGala() {
    R.timers.forEach((t) => window.clearTimeout(t));
    R.timers = [];
    stopSlot();
    R.others = 0; R.spin = false; R.won = false; R.busy = false; R.fresh = "";
  }

  function runGala() {
    const counts = (R.data && R.data.counts) || {};
    const g = galaInfo(counts);
    if (!g.all.length || R.busy || R.won) return;
    const quick = reduced();
    const gap = quick ? 120 : 700;
    const spinMs = quick ? 150 : 1700;
    let at = quick ? 0 : 250;
    const later = (fn, wait) => { at += wait; R.timers.push(window.setTimeout(fn, at)); };
    R.busy = true;
    render();
    g.others.forEach((o, k) => {
      later(() => { R.others = k + 1; R.fresh = "other"; render(); sfx.reveal(); vibrate(10); }, k === 0 ? 0 : gap);
    });
    later(() => {
      R.spin = true; R.fresh = ""; render();
      sfx.drum(spinMs / 1000);
      stopSlot();
      slotTimer = window.setInterval(() => {
        const el = document.getElementById("qm-slot");
        if (el) el.textContent = PEOPLE[Math.floor(Math.random() * N)].name;
      }, 70);
    }, g.others.length ? gap : 0);
    later(() => {
      stopSlot();
      R.spin = false; R.won = true; R.busy = false; R.fresh = "win"; R.pending = false;
      render();
      sfx.fanfare(); vibrate([30, 40, 90]); fireConfetti();
    }, spinMs);
  }

  /* ---------- imagen para compartir un premio ---------- */
  function roundRect(x, px, py, w, h, r, fill, stroke, lw) {
    x.beginPath();
    x.moveTo(px + r, py);
    x.arcTo(px + w, py, px + w, py + h, r);
    x.arcTo(px + w, py + h, px, py + h, r);
    x.arcTo(px, py + h, px, py, r);
    x.arcTo(px, py, px + w, py, r);
    x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 6; x.stroke(); }
  }

  function textLines(x, text, maxW) {
    const lines = [];
    let line = "";
    text.split(" ").forEach((w) => {
      const test = line ? line + " " + w : w;
      if (x.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  async function awardImage(q, names, votesTxt) {
    try {
      await Promise.all([document.fonts.load('900 60px "Unbounded"'), document.fonts.load('700 40px "Onest"')]);
    } catch (e) { /* se dibuja con la fuente que haya */ }
    const W = 1080, H = 1350;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d");
    if (!x) return null;
    const DISPLAY = '"Unbounded", system-ui, sans-serif', BODY = '"Onest", system-ui, sans-serif';
    x.fillStyle = "#2B3BFF"; x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(255,255,255,0.16)";
    for (let yy = 22; yy < H; yy += 44) for (let xx = 22; xx < W; xx += 44) { x.beginPath(); x.arc(xx, yy, 3, 0, 7); x.fill(); }
    roundRect(x, 108, 168, 900, 980, 60, "#0E0B2B");
    roundRect(x, 90, 150, 900, 980, 60, "#FFFFFF", "#0E0B2B", 9);
    x.textAlign = "center"; x.textBaseline = "alphabetic";
    roundRect(x, W / 2 - 215, 205, 430, 68, 34, "#FF4D8D", "#0E0B2B", 6);
    x.fillStyle = "#FFFFFF"; x.font = `700 34px ${BODY}`; x.fillText("PREMIO DEL GRUPO", W / 2, 251);
    x.fillStyle = "#0E0B2B"; x.font = '170px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    x.fillText(q.emoji, W / 2, 500);
    let qSize = 54, qLines;
    do {
      x.font = `900 ${qSize}px ${DISPLAY}`;
      qLines = textLines(x, q.text, 780);
      if (qLines.length <= 2 || qSize <= 36) break;
      qSize -= 6;
    } while (true);
    const lineH = Math.round(qSize * 1.22);
    qLines.forEach((l, i) => x.fillText(l, W / 2, 625 + i * lineH));
    const endY = 625 + (qLines.length - 1) * lineH;
    const name = joinNames(names);
    let size = 112;
    do { size -= 6; x.font = `900 ${size}px ${DISPLAY}`; } while (x.measureText(name).width > 740 && size > 40);
    const pillY = Math.max(endY + 50, 760);
    roundRect(x, 150 + 10, pillY + 10, 780, 180, 44, "#0E0B2B");
    roundRect(x, 150, pillY, 780, 180, 44, "#FFD60A", "#0E0B2B", 8);
    x.fillStyle = "#0E0B2B"; x.textBaseline = "middle"; x.fillText(name, W / 2, pillY + 94);
    x.textBaseline = "alphabetic"; x.font = `700 40px ${BODY}`;
    x.fillText("👑  " + votesTxt, W / 2, pillY + 245);
    x.fillStyle = "#FFFFFF"; x.font = `900 46px ${DISPLAY}`; x.fillText(LOGO, W / 2, 1238);
    x.font = `700 30px ${BODY}`; x.fillStyle = "#FFD60A"; x.fillText("La encuesta anónima del grupo", W / 2, 1290);
    return new Promise((resolve) => c.toBlob(resolve, "image/png"));
  }

  function closeOverlay() {
    const el = document.getElementById("qm-overlay");
    if (el) el.remove();
  }

  function showOverlay(url) {
    closeOverlay();
    const el = document.createElement("div");
    el.className = "qm-overlay";
    el.id = "qm-overlay";
    el.innerHTML =
      `<div class="qm-overlay-in"><img alt="Imagen del premio para compartir" src="${url}" />` +
      `<a class="qm-start" download="premio.png" href="${url}">Guardar imagen</a>` +
      '<p class="qm-overlay-note">En el móvil también puedes mantenerla pulsada para guardarla o enviarla.</p>' +
      '<button type="button" class="qm-share" data-a="overlay-close">Cerrar</button></div>';
    document.body.appendChild(el);
  }

  async function shareAward() {
    const g = galaInfo((R.data && R.data.counts) || {});
    if (!g.winners.length) return;
    const names = g.winners.map((w) => w.person.name);
    const blob = await awardImage(g.q, names, `${votesLabel(g.winners[0].n)} de ${g.totalQ}`);
    if (!blob) return;
    try {
      const file = new File([blob], "premio.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: `${g.q.text} ${joinNames(names)} 👑` });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    showOverlay(URL.createObjectURL(blob));
  }

  /* ---------- resumen tipo "wrapped" ---------- */
  function buildSlides(data) {
    const counts = data.counts || {};
    const st = stats(counts);
    const slides = [];
    if (!st.cast) {
      return [{ bg: "ink", kicker: "Resumen", emoji: "🦗", big: "Aún nada", text: "Todavía no hay votos que contar." }];
    }
    slides.push({
      bg: "sun", kicker: "El grupo en números", emoji: "🧮", big: `${data.total} de ${N}`,
      text: `habéis votado. En total han caído ${st.cast} votos sobre vuestras cabezas.`,
    });
    const byVotes = st.rows.slice().sort((a, b) => b.votes - a.votes || a.index - b.index);
    slides.push({
      bg: "pink", kicker: "El más señalado", emoji: "🎯", big: byVotes[0].person.name,
      text: `${votesLabel(byVotes[0].votes)} entre todas las preguntas. Sale en todas las quinielas.`,
    });
    const byWins = st.rows.slice().sort((a, b) => b.wins.length - a.wins.length || b.votes - a.votes || a.index - b.index);
    if (byWins[0].wins.length) {
      slides.push({
        bg: "mint", kicker: "Coleccionista de premios", emoji: "🏆", big: byWins[0].person.name,
        text: `Se lleva ${byWins[0].wins.length} ${byWins[0].wins.length === 1 ? "premio" : "premios"} a casa.`,
      });
    }
    if (st.clearest) {
      slides.push({
        bg: "white", kicker: "La más clara", emoji: st.clearest.q.emoji, big: st.clearest.r[0].person.name,
        text: `${st.clearest.q.text} ${st.clearest.r[0].n} de ${votesLabel(st.clearest.totalQ)}. ${st.clearest.share >= 0.6 ? "Sin discusión." : "Es la que menos dudas dejó."}`,
      });
    }
    if (st.closest) {
      const a = st.closest.r[0], b = st.closest.r[1];
      slides.push({
        bg: "sun", kicker: "La más reñida", emoji: st.closest.q.emoji,
        big: st.closest.margin === 0 ? "Empate" : `${a.n} a ${b.n}`,
        text: `${st.closest.q.text} ${a.person.name} contra ${b.person.name}.`,
      });
    }
    const minVotes = byVotes[byVotes.length - 1].votes;
    const quiet = byVotes.filter((r) => r.votes === minVotes).map((r) => r.person.name);
    if (quiet.length <= 3) {
      slides.push({
        bg: "ink", kicker: "Perfil bajo", emoji: "🥷", big: joinNames(quiet),
        text: `Solo ${votesLabel(minVotes)} en toda la encuesta. Pasar desapercibido también es un talento.`,
      });
    }
    if (S.voted) {
      let hits = 0, played = 0;
      QUESTIONS.forEach((q) => {
        const mine = S.answers[q.id];
        const r = ranking(counts, q.id);
        if (!mine || !r.length) return;
        played += 1;
        if (r.some((e) => e.n === r[0].n && e.person.id === mine)) hits += 1;
      });
      if (played) {
        const ratio = hits / played;
        slides.push({
          bg: "pink", kicker: "Tu puntería", emoji: "🔮", big: `${hits} de ${played}`,
          text:
            "veces votaste al que ganó. " +
            (ratio >= 0.6 ? "Conoces al grupo de sobra." : ratio >= 0.3 ? "Ni tan mal." : "Vas totalmente por libre."),
        });
      }
    }
    slides.push({ bg: "ink", kicker: "Y ahora", emoji: "🥁", big: "Los premios", text: "Uno a uno, con redoble.", cta: true });
    return slides;
  }

  function storyView(data) {
    const slides = buildSlides(data);
    if (R.story >= slides.length) R.story = slides.length - 1;
    const s = slides[R.story];
    const bars = slides.map((_, i) => `<i class="${i < R.story ? "done" : i === R.story ? "on" : ""}"></i>`).join("");
    return (
      `<section class="qm-story qm-story-${s.bg}"><div class="qm-story-bars" aria-hidden="true">${bars}</div>` +
      '<button type="button" class="qm-story-zone l" data-a="story-prev" aria-label="Anterior"></button>' +
      '<button type="button" class="qm-story-zone r" data-a="story-next" aria-label="Siguiente"></button>' +
      `<div class="qm-story-body"><p class="qm-story-kicker">${esc(s.kicker)}</p>` +
      `<p class="qm-story-emoji" aria-hidden="true">${s.emoji}</p><p class="qm-story-big">${esc(s.big)}</p>` +
      `<p class="qm-story-text">${esc(s.text)}</p>` +
      (s.cta ? '<button type="button" class="qm-reveal qm-reveal-sun" data-a="story-gala">Abrir la gala</button>' : "") +
      `</div><p class="qm-story-hint" aria-hidden="true">${R.story + 1}/${slides.length} · toca para pasar</p></section>`
    );
  }

  function scheduleStory() {
    if (storyTimer) window.clearTimeout(storyTimer);
    storyTimer = null;
    if (S.route !== "results" || R.view !== "resumen" || !R.data) return;
    const total = buildSlides(R.data).length;
    if (R.story >= total - 1) return;
    storyTimer = window.setTimeout(() => {
      if (S.route !== "results" || R.view !== "resumen") return;
      R.story += 1; render(); scheduleStory();
    }, 6000);
  }

  /* ---------- todo, palmarés, mensajes ---------- */
  function bars(entries, max) {
    return (
      '<ul class="qm-bars">' +
      entries
        .map(
          (e) =>
            `<li class="qm-bar"><span class="qm-bar-name">${esc(e.person.name)}</span><span class="qm-bar-track"><i style="width:${Math.max(
              8, (e.n / max) * 100,
            )}%;background:${AVATAR_COLORS[e.index % AVATAR_COLORS.length]}"></i></span><span class="qm-bar-n">${e.n}</span></li>`,
        )
        .join("") +
      "</ul>"
    );
  }

  function todoView(counts) {
    return (
      '<div class="qm-stack">' +
      QUESTIONS.map((q) => {
        const r = ranking(counts, q.id);
        const max = r.length ? r[0].n : 0;
        const rest = r.slice(5);
        return (
          `<section class="qm-card qm-qres"><h3><span aria-hidden="true">${q.emoji}</span> ${esc(q.text)}</h3>` +
          (r.length === 0
            ? '<p class="qm-muted">Sin votos todavía.</p>'
            : bars(r.slice(0, 5), max) + (rest.length ? `<details><summary>Ver ${rest.length} más</summary>${bars(rest, max)}</details>` : "")) +
          "</section>"
        );
      }).join("") +
      "</div>"
    );
  }

  function palmaresView(counts) {
    const rows = stats(counts).rows.slice().sort((a, b) => b.wins.length - a.wins.length || b.votes - a.votes || a.index - b.index);
    return (
      '<ol class="qm-stack">' +
      rows
        .map(
          (row, k) =>
            `<li class="qm-card qm-pal${k < 3 && row.wins.length > 0 ? " is-top" : ""}"><div class="qm-pal-head"><span class="qm-medal">${
              k === 0 && row.wins.length ? "👑" : k + 1 + "º"
            }</span>${avatar(row.index)}<span class="qm-place-name">${esc(row.person.name)}</span><span class="qm-place-n">${row.wins.length} ${
              row.wins.length === 1 ? "premio" : "premios"
            } · ${votesLabel(row.votes)}</span></div>` +
            (row.wins.length
              ? '<ul class="qm-titles">' +
                row.wins.map((q) => `<li><span aria-hidden="true">${q.emoji}</span> ${esc(q.text.replace(/^¿|\?$/g, ""))}</li>`).join("") +
                "</ul>"
              : "") +
            "</li>",
        )
        .join("") +
      "</ol>"
    );
  }

  function mensajesView(messages) {
    if (!messages.length) {
      return '<section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">🤐</p><p class="qm-muted">Nadie ha dejado mensaje anónimo.</p></section>';
    }
    return (
      '<div class="qm-stack">' +
      messages
        .map(
          (text, k) =>
            `<section class="qm-card qm-note qm-note-${k % 3}"><p class="qm-msg">“${esc(text)}”</p><p class="qm-muted">Anónimo</p></section>`,
        )
        .join("") +
      "</div>"
    );
  }

  function viewResults() {
    let body;
    if (R.data) {
      const tabs = [["gala", "La gala"], ["resumen", "Resumen"], ["palmares", "Palmarés"], ["todo", "Todo"], ["mensajes", "Mensajes"]];
      const counts = R.data.counts || {};
      body =
        (R.data.open ? "" : '<p class="qm-banner">Vista previa del organizador: el resto todavía no ve esto.</p>') +
        '<div class="qm-tabs" role="tablist" aria-label="Vistas de resultados">' +
        tabs
          .map((t) => `<button type="button" role="tab" class="qm-tab" aria-selected="${R.view === t[0]}" data-a="tab" data-id="${t[0]}">${t[1]}</button>`)
          .join("") +
        "</div>" +
        (R.view === "gala" ? galaView(counts)
          : R.view === "resumen" ? storyView(R.data)
          : R.view === "todo" ? todoView(counts)
          : R.view === "palmares" ? palmaresView(counts)
          : mensajesView(R.data.messages || []));
    } else if (R.closedVotes !== null) {
      body =
        '<section class="qm-card qm-center"><p class="qm-big-emoji qm-shake-slow" aria-hidden="true">🔒</p><h1 class="qm-h2">Aún bajo llave</h1>' +
        `<p>Han votado ${R.closedVotes} de ${N}. Los resultados se destapan cuando haya votado todo el mundo.</p><a class="qm-start" href="#">Ir a votar</a></section>`;
    } else if (R.failed) {
      body =
        '<section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">📡</p><h1 class="qm-h2">No llegan los resultados</h1>' +
        '<p class="qm-muted">Revisa la conexión. Se vuelve a intentar solo.</p></section>';
    } else {
      body = '<section class="qm-card qm-center"><p class="qm-muted">Contando votos…</p></section>';
    }
    return `<main class="qm-shell">${top(R.data ? votesLabel(R.data.total) : "", true)}${body}</main>`;
  }

  /* ---------- organizador ---------- */
  function viewAdmin() {
    const A = S.adm;
    if (A.denied) {
      return '<main class="qm-shell"><section class="qm-card qm-center"><p class="qm-big-emoji" aria-hidden="true">🚫</p><h1 class="qm-h2">Este link de organizador no vale</h1><a class="qm-start" href="#">Ir a la encuesta</a></section></main>';
    }
    const d = A.data;
    const msgs = !d
      ? ""
      : d.messages.length === 0
        ? '<p class="qm-muted">Todavía no hay ninguno.</p>'
        : d.messages
            .map(
              (m) =>
                `<div class="qm-msg-row"><span>${esc(m.text)}</span><button type="button" class="qm-mini" data-a="adm-del" data-id="${esc(m.id)}"${
                  A.busy ? " disabled" : ""
                }>Quitar</button></div>`,
            )
            .join("");
    return (
      '<main class="qm-shell">' + top("Organizador", true) +
      '<section class="qm-card"><h1 class="qm-h2">Panel del organizador</h1>' +
      '<p class="qm-muted">No compartas este link: solo quien lo tiene puede destapar o borrar.</p>' +
      `<div class="qm-meter-row"><span>Han votado</span><strong>${d ? d.votes + "/" + N : "…"}</strong></div>` +
      `<button type="button" class="qm-start" data-a="adm-copy">${A.copied ? "Link copiado" : "Copiar link para el grupo"}</button></section>` +
      `<section class="qm-card"><h2 class="qm-h2">Resultados</h2><p>${
        d && d.resultsOpen ? "Destapados: cualquiera con el link de la encuesta los ve." : "Tapados: solo tú puedes verlos desde aquí."
      }</p><button type="button" class="qm-reveal" data-a="adm-toggle"${A.busy || !d ? " disabled" : ""}>${
        d && d.resultsOpen ? "Volver a tapar" : "Destapar para todos"
      }</button><a class="qm-skip qm-skip-dark" href="#resultados">Ver resultados</a></section>` +
      `<section class="qm-card"><h2 class="qm-h2">Mensajes anónimos</h2>${msgs}</section>` +
      '<section class="qm-card"><h2 class="qm-h2">Empezar de cero</h2>' +
      '<p class="qm-muted">Borra todos los votos y mensajes. No se puede deshacer. Escribe BORRAR para activarlo.</p>' +
      `<input id="qm-reset-confirm" class="qm-input" aria-label="Escribe BORRAR para confirmar" autocomplete="off" value="${esc(A.confirm)}" />` +
      `<button type="button" id="qm-reset-btn" class="qm-mini qm-danger" data-a="adm-reset"${
        A.busy || A.confirm !== "BORRAR" ? " disabled" : ""
      }>Borrar todos los votos</button></section></main>`
    );
  }

  /* ---------- render y datos ---------- */
  function render() {
    let html;
    if (S.route === "results") html = viewResults();
    else if (S.route === "admin") html = viewAdmin();
    else if (S.phase === "round") html = viewRound();
    else if (S.phase === "vote") html = viewVote();
    else if (S.phase === "extra") html = viewExtra();
    else if (S.phase === "done") html = viewDone();
    else html = viewIntro();
    $app.innerHTML = html;
    S.fresh = false;
    R.fresh = "";
  }

  function refreshState() {
    rpc("qem_state").then((d) => {
      S.poll = d;
      if (S.route !== "home") return;
      if (S.phase === "intro") {
        const meter = document.getElementById("qm-meter");
        if (meter) meter.innerHTML = meterInner(); else render();
      } else if (S.phase === "done") render();
    }, () => {});
  }

  function loadResults() {
    const key = store.get("qem:admin");
    rpc("qem_results", { p_key: key || null }).then((body) => {
      if (body && body.ok) {
        const raw = JSON.stringify(body);
        const changed = raw !== R.raw || R.closedVotes !== null || R.failed;
        R.data = body; R.raw = raw; R.closedVotes = null; R.failed = false;
        if (!changed || S.route !== "results") return;
        if (R.busy) { R.pending = true; return; }
        render();
        if (R.view === "resumen") scheduleStory();
      } else if (body && body.code === "closed") {
        const was = R.closedVotes;
        resetGala();
        R.data = null; R.raw = ""; R.closedVotes = body.votes || 0; R.failed = false;
        if (S.route === "results" && was !== R.closedVotes) render();
      } else {
        R.failed = true;
        if (S.route === "results" && !R.data) render();
      }
    }, () => {
      if (!R.failed) { R.failed = true; if (S.route === "results" && !R.data) render(); }
    });
  }

  function adminCall(action, id) {
    const A = S.adm;
    A.busy = true; render();
    rpc("qem_admin", { p_key: A.key, p_action: action, p_id: id || null }).then((body) => {
      A.busy = false;
      if (body && body.ok) { A.data = body; A.denied = false; }
      else if (body && body.code === "forbidden") A.denied = true;
      if (S.route === "admin") render();
    }, () => {
      A.busy = false;
      if (S.route === "admin") render();
    });
  }

  /* ---------- flujo de votación ---------- */
  function clearVoteTimers() {
    if (advanceTimer) window.clearTimeout(advanceTimer);
    if (roundTimer) window.clearTimeout(roundTimer);
    advanceTimer = null; roundTimer = null;
    S.leaving = false;
  }

  function showVote() {
    S.phase = "vote"; S.fresh = true;
    render();
    window.scrollTo(0, 0);
  }

  function leaveRound() {
    if (roundTimer) window.clearTimeout(roundTimer);
    roundTimer = null;
    if (S.route !== "home" || S.phase !== "round") return;
    showVote();
  }

  function showRound(block) {
    clearVoteTimers();
    S.phase = "round"; S.round = { block };
    render();
    window.scrollTo(0, 0);
    sfx.round();
    roundTimer = window.setTimeout(leaveRound, reduced() ? 1000 : 1900);
  }

  function goNext(from) {
    clearVoteTimers();
    if (from >= QUESTIONS.length - 1) {
      S.phase = "extra";
      render();
      window.scrollTo(0, 0);
      return;
    }
    S.idx = from + 1;
    if (QUESTIONS[S.idx].block !== QUESTIONS[from].block) showRound(QUESTIONS[S.idx].block);
    else showVote();
  }

  function startVoting() {
    let firstOpen = -1;
    for (let i = 0; i < QUESTIONS.length; i++) { if (!S.answers[QUESTIONS[i].id]) { firstOpen = i; break; } }
    S.idx = S.voted || firstOpen < 0 ? 0 : firstOpen;
    S.shareMsg = "";
    showRound(QUESTIONS[S.idx].block);
  }

  function pick(id, ev, el) {
    if (S.leaving) return;
    const current = S.idx;
    const q = QUESTIONS[current];
    S.answers[q.id] = id;
    store.set("qem:answers", JSON.stringify(S.answers));
    document.querySelectorAll(".qm-person").forEach((b) => {
      const on = b.getAttribute("data-id") === id;
      b.classList.remove("is-in");
      b.classList.toggle("is-picked", on);
      b.setAttribute("aria-pressed", String(on));
    });
    let x = ev.clientX, y = ev.clientY;
    if (!x && !y) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    burst(x, y, q.emoji);
    sfx.pick();
    vibrate(12);
    S.leaving = true;
    advanceTimer = window.setTimeout(() => {
      const shell = document.querySelector(".qm-shell");
      if (shell) shell.classList.add("is-leaving");
      advanceTimer = window.setTimeout(() => {
        S.leaving = false;
        if (S.route === "home" && S.phase === "vote" && S.idx === current) goNext(current);
      }, reduced() ? 0 : 170);
    }, 240);
  }

  function submitVote() {
    if (S.sending) return;
    S.sending = true; S.error = null; render();
    rpc("qem_vote", { p_token: getToken(), p_answers: S.answers, p_message: S.message }).then((d) => {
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
      sfx.fanfare(); vibrate([20, 40, 60]); fireConfetti();
      refreshState();
    }, () => {
      S.sending = false;
      S.error = "No se ha podido guardar. Revisa la conexión y prueba otra vez.";
      render();
    });
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest ? ev.target.closest("[data-a]") : null;
    if (!el || el.disabled) return;
    const a = el.getAttribute("data-a");
    const id = el.getAttribute("data-id");

    if (a === "sound") {
      audio.on = !audio.on;
      store.set("qem:sound", audio.on ? "1" : "0");
      el.textContent = audio.on ? "🔊" : "🔇";
      el.setAttribute("aria-pressed", String(audio.on));
      el.setAttribute("aria-label", audio.on ? "Quitar el sonido" : "Poner el sonido");
      if (audio.on) sfx.pick();
    } else if (a === "start") startVoting();
    else if (a === "round-go") leaveRound();
    else if (a === "pick") pick(id, ev, el);
    else if (a === "skip") { sfx.skip(); goNext(S.idx); }
    else if (a === "back") {
      clearVoteTimers();
      if (S.idx === 0) { S.phase = "intro"; S.fresh = true; render(); refreshState(); window.scrollTo(0, 0); }
      else { S.idx -= 1; showVote(); }
    } else if (a === "review") { S.idx = 0; showVote(); }
    else if (a === "submit") submitVote();
    else if (a === "share") {
      shareLink((res) => {
        S.shareMsg = res === "copied" ? "Link copiado" : res === "shared" ? "¡Enviado!" : "";
        if (S.route === "home" && S.phase === "done") render();
      });
    } else if (a === "tab") {
      resetGala();
      if (storyTimer) window.clearTimeout(storyTimer);
      R.view = id;
      if (id === "resumen") R.story = 0;
      render();
      if (id === "resumen") scheduleStory();
    } else if (a === "gala-go") runGala();
    else if (a === "gala-next" || a === "gala-skip" || a === "gala-prev") {
      resetGala();
      R.gi = (R.gi + (a === "gala-prev" ? -1 : 1) + QUESTIONS.length) % QUESTIONS.length;
      render();
      window.scrollTo(0, 0);
    } else if (a === "gala-share") shareAward();
    else if (a === "overlay-close") closeOverlay();
    else if (a === "story-next" || a === "story-prev") {
      const total = R.data ? buildSlides(R.data).length : 1;
      const next = R.story + (a === "story-prev" ? -1 : 1);
      if (next < 0 || next > total - 1) return;
      R.story = next; sfx.story(); render(); scheduleStory();
    } else if (a === "story-gala") {
      if (storyTimer) window.clearTimeout(storyTimer);
      resetGala(); R.view = "gala"; R.gi = 0; render(); window.scrollTo(0, 0);
    } else if (a === "adm-toggle") adminCall(S.adm.data && S.adm.data.resultsOpen ? "close" : "open");
    else if (a === "adm-del") adminCall("delete_message", id);
    else if (a === "adm-reset") { if (S.adm.confirm === "BORRAR") { S.adm.confirm = ""; adminCall("reset"); } }
    else if (a === "adm-copy") copyLink((ok) => { S.adm.copied = ok; render(); });
  });

  document.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t.id === "qm-message") {
      S.message = t.value;
      store.set("qem:message", t.value);
    } else if (t.id === "qm-reset-confirm") {
      S.adm.confirm = t.value;
      const btn = document.getElementById("qm-reset-btn");
      if (btn) btn.disabled = S.adm.busy || t.value !== "BORRAR";
    }
  });

  /* ---------- rutas ---------- */
  function route() {
    const hash = window.location.hash || "";
    if (resultsTimer) { window.clearInterval(resultsTimer); resultsTimer = null; }
    if (storyTimer) { window.clearTimeout(storyTimer); storyTimer = null; }
    clearVoteTimers();
    resetGala();
    closeOverlay();
    if (hash.indexOf("#admin/") === 0) {
      S.route = "admin";
      S.adm.key = decodeURIComponent(hash.slice(7));
      S.adm.denied = false;
      store.set("qem:admin", S.adm.key);
      render();
      adminCall("status");
    } else if (hash === "#resultados") {
      S.route = "results";
      R.view = "gala"; R.gi = 0;
      render();
      loadResults();
      resultsTimer = window.setInterval(loadResults, 20000);
    } else {
      S.route = "home";
      if (S.phase !== "vote") S.phase = "intro";
      S.fresh = true;
      render();
      refreshState();
    }
    window.scrollTo(0, 0);
  }

  function init() {
    const saved = store.get("qem:answers");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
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

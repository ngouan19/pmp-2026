/* PMP 2026 — Plateforme de révision (ECO juillet 2026 + PMBOK 8)
   100 % hors ligne : toutes les données sont dans /data/*.js */
(function () {
  "use strict";
  const QB = window.QB || [], CASES = window.CASES || {}, COURS = window.COURS || [],
        FLASH = window.FLASH || [], PROMPTS = window.PROMPTS || [], PLAN = window.PLAN || [],
        ECO = window.ECO, INFO = window.EXAM_INFO, APP = window.APPROCHES;
  const main = document.getElementById("main");
  const KEY = "pmp2026_state_v1";

  /* ---------- État persistant ---------- */
  const S = Object.assign({ lecons: {}, hist: [], erreurs: {}, vues: {}, flash: {}, plan: {}, session: null },
    JSON.parse(localStorage.getItem(KEY) || "{}"));
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  /* ---------- Utilitaires ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = Object.fromEntries(QB.map(q => [q.id, q]));
  const tache = (d, t) => (ECO[d].taches.find(x => x.n === t) || {});
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const fmtT = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + "h" : "") + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0"); };
  const joursRestants = () => Math.ceil((new Date(INFO.dateExamen + "T08:00:00") - new Date()) / 864e5);
  function toast(t) { const el = document.getElementById("toast"); el.textContent = t; el.classList.add("show"); setTimeout(() => el.classList.remove("show"), 2200); }
  function niveau(p) {
    if (p >= 80) return ["Above Target", "lv-at"];
    if (p >= 68) return ["Target", "lv-t"];
    if (p >= 55) return ["Below Target", "lv-bt"];
    return ["Needs Improvement", "lv-ni"];
  }

  /* ---------- Figures (questions graphiques) ---------- */
  function fig(f) {
    if (!f) return "";
    if (f.k === "table") {
      return `<div class="fig"><table class="tbl"><thead><tr>${f.h.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${f.r.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${f.cap ? `<div class="cap">${esc(f.cap)}</div>` : ""}</div>`;
    }
    if (f.k === "line" || f.k === "bar") {
      const W = 560, H = 260, L = 48, R = 16, T = 26, B = 40;
      const all = f.s.flatMap(s => s.v.filter(v => v != null));
      const ymin = f.ymin != null ? f.ymin : Math.min(0, ...all), ymax = f.ymax != null ? f.ymax : Math.max(...all) * 1.08;
      const n = f.x.length, X = i => L + (n === 1 ? 0 : i * (W - L - R) / (n - 1)), Y = v => T + (H - T - B) * (1 - (v - ymin) / (ymax - ymin || 1));
      const cols = ["#2563eb", "#dc2626", "#16a34a", "#9333ea", "#ea580c", "#64748b"];
      let g = "";
      for (let k = 0; k <= 4; k++) { const v = ymin + k * (ymax - ymin) / 4, y = Y(v); g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="grid"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" class="ax">${Math.round(v * 10) / 10}</text>`; }
      f.x.forEach((x, i) => g += `<text x="${X(i)}" y="${H - B + 16}" text-anchor="middle" class="ax">${esc(x)}</text>`);
      let body = "";
      if (f.k === "bar") {
        const bw = (W - L - R) / n / (f.s.length + 1);
        f.s.forEach((s, si) => s.v.forEach((v, i) => { const x = L + i * (W - L - R) / n + bw * (si + 0.5); body += `<rect x="${x}" y="${Y(v)}" width="${bw * 0.9}" height="${Y(ymin) - Y(v)}" fill="${s.c || cols[si]}"/>`; }));
      } else {
        f.s.forEach((s, si) => {
          const pts = s.v.map((v, i) => v == null ? null : `${X(i)},${Y(v)}`).filter(Boolean).join(" ");
          body += `<polyline points="${pts}" fill="none" stroke="${s.c || cols[si]}" stroke-width="2.4" ${s.dash ? 'stroke-dasharray="6 4"' : ""}/>`;
          if (!s.dash) s.v.forEach((v, i) => { if (v != null) body += `<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${s.c || cols[si]}"/>`; });
        });
      }
      const leg = f.s.map((s, si) => `<span><i style="background:${s.c || cols[si]}"></i>${esc(s.n)}</span>`).join("");
      return `<div class="fig"><div class="figt">${esc(f.title || "")}</div><svg viewBox="0 0 ${W} ${H}" class="chart">${g}${body}${f.yl ? `<text x="12" y="16" class="ax">${esc(f.yl)}</text>` : ""}</svg><div class="leg">${leg}</div>${f.cap ? `<div class="cap">${esc(f.cap)}</div>` : ""}</div>`;
    }
    if (f.k === "grid") { // matrice pouvoir / intérêt
      const W = 360, H = 300, P = 40;
      let s = `<rect x="${P}" y="10" width="${W - P - 10}" height="${H - P - 10}" class="gbox"/><line x1="${(W + P - 10) / 2}" x2="${(W + P - 10) / 2}" y1="10" y2="${H - P}" class="grid"/><line x1="${P}" x2="${W - 10}" y1="${(H - P + 10) / 2}" y2="${(H - P + 10) / 2}" class="grid"/>`;
      s += `<text x="${(W + P) / 2}" y="${H - 12}" text-anchor="middle" class="ax">${esc(f.xl || "Intérêt →")}</text><text x="14" y="${(H - P) / 2}" class="ax" transform="rotate(-90 14 ${(H - P) / 2})" text-anchor="middle">${esc(f.yl || "Pouvoir →")}</text>`;
      (f.q || []).forEach((t, i) => { const qx = i % 2 ? (W + P) / 2 + 60 : P + 70, qy = i < 2 ? 30 : (H - P) / 2 + 26; s += `<text x="${qx}" y="${qy}" text-anchor="middle" class="qlab">${esc(t)}</text>`; });
      f.pts.forEach(p => { const x = P + p.x / 10 * (W - P - 10), y = 10 + (1 - p.y / 10) * (H - P - 10); s += `<circle cx="${x}" cy="${y}" r="7" class="pt"/><text x="${x + 10}" y="${y + 4}" class="ptl">${esc(p.n)}</text>`; });
      return `<div class="fig"><div class="figt">${esc(f.title || "")}</div><svg viewBox="0 0 ${W} ${H}" class="chart" style="max-width:420px">${s}</svg></div>`;
    }
    if (f.k === "kanban") {
      return `<div class="fig"><div class="figt">${esc(f.title || "")}</div><div class="kb">${f.cols.map(c => `<div class="kbc"><div class="kbh">${esc(c.n)}${c.wip ? ` <small>WIP ${c.wip}</small>` : ""}</div>${c.cards.map(x => `<div class="kbx">${esc(x)}</div>`).join("")}</div>`).join("")}</div></div>`;
    }
    return "";
  }

  /* ---------- Layout / navigation ---------- */
  const P = {
    home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    cal: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 13h2M14 13h2M8 17h2",
    book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8",
    timer: "M12 9v4l2.5 2M9 2h6M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z",
    target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
    alert: "M12 9v4M12 16.5h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
    cards: "M8 4h11a1 1 0 0 1 1 1v12M5 7h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z",
    spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    trophy: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",
    play: "M7 4v16l13-8z",
    menu: "M4 6h16M4 12h16M4 18h16"
  };
  const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${P[k]}"/></svg>`;
  const NAV = [
    ["t", "Apprendre"], ["dashboard", "Tableau de bord", "home"], ["plan", "Plan de révision", "cal"], ["cours", "Formation complète", "book"],
    ["t", "S'entraîner"], ["examens", "Examens blancs 180 q", "timer"], ["train", "Entraînement ciblé", "target"], ["erreurs", "Carnet d'erreurs", "alert"],
    ["t", "Réviser"], ["flash", "Flashcards", "cards"], ["prompts", "Prompts IA coach", "spark"]
  ];
  function renderNav(cur) {
    document.getElementById("nav").innerHTML = NAV.map(([id, t, i]) => id === "t" ? `<div class="navt">${t}</div>` : `<a href="#/${id}" class="${cur === id ? "on" : ""}">${ico(i)}${t}${id === "erreurs" && Object.keys(S.erreurs).length ? `<b class="pill">${Object.keys(S.erreurs).length}</b>` : ""}</a>`).join("");
    const jr = joursRestants(), done = Math.min(26, Math.max(0, 26 - jr));
    document.getElementById("countdown").innerHTML = `<b>J-${jr}</b><small>avant l'examen · lundi 25 janvier 2027</small><div class="cdbar"><div style="width:${pct(done, 26)}%"></div></div>`;
    document.getElementById("tjr").textContent = `J-${jr}`;
    const nErr = Object.keys(S.erreurs).length;
    document.getElementById("tabbar").innerHTML = TABS.map(([id, t, i]) => `<a href="#/${id}" class="${cur === id ? "on" : ""}">${ico(i)}<span>${t}</span></a>`).join("")
      + `<button id="more" class="${TABS.some(x => x[0] === cur) ? "" : "on"}">${ico("menu")}<span>Plus</span>${nErr ? `<i>${nErr > 99 ? "99+" : nErr}</i>` : ""}</button>`;
    document.getElementById("more").onclick = () => document.body.classList.add("drawer");
    document.body.classList.remove("drawer");
  }
  const TABS = [["dashboard", "Accueil", "home"], ["plan", "Plan", "cal"], ["cours", "Cours", "book"], ["train", "S'entraîner", "target"]];
  document.getElementById("scrim").onclick = document.getElementById("nav").onclick = () => document.body.classList.remove("drawer");
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  let timerH = null;
  function route() {
    clearInterval(timerH);
    const h = location.hash.replace(/^#\/?/, "").split("/");
    const page = h[0] || "dashboard";
    renderNav(page === "lecon" ? "cours" : page === "run" ? (S.session && S.session.mode === "sim" ? "examens" : "train") : page);
    document.body.classList.toggle("running", page === "run");
    window.scrollTo(0, 0);
    ({ dashboard, plan: pagePlan, cours: pageCours, lecon: () => pageLecon(h[1], h[2]), examens: pageExamens, train: pageTrain,
       run: pageRun, resultat: () => pageResultat(+h[1]), erreurs: pageErreurs, flash: pageFlash, prompts: pagePrompts }[page] || dashboard)();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Tableau de bord ---------- */
  function dashboard() {
    const nbL = COURS.reduce((a, m) => a + m.lecons.length, 0), nbOk = Object.keys(S.lecons).length;
    const sims = S.hist.filter(h => h.mode === "sim");
    const last = S.hist[S.hist.length - 1];
    const stats = statsGlobales();
    const today = new Date().toISOString().slice(0, 10);
    const jour = PLAN.find(p => p.date === today) || PLAN.find(p => p.date > today);
    const nextL = (() => { for (const m of COURS) for (const l of m.lecons) if (!S.lecons[m.id + "/" + l.id]) return [m, l]; return null; })();
    const planDone = Object.values(S.plan).filter(Boolean).length, R = 70, C = 2 * Math.PI * R, h = new Date().getHours();
    main.innerHTML = `
      <section class="hero">
        <div><div class="eyebrow">Examen PMP® · ECO juillet 2026 · PMBOK® 8</div>
          <h1>${h < 18 ? "Bonjour" : "Bonsoir"} 👋 Objectif : réussir le 25 janvier</h1>
          <p>${nbOk ? `Tu as terminé <b>${nbOk} leçon${nbOk > 1 ? "s" : ""} sur ${nbL}</b>${stats.n ? ` et répondu à <b>${stats.n} questions</b> (${pct(stats.ok, stats.n)} % de réussite)` : ""}. Continue sur ta lancée.` : "Formation complète, 2 examens blancs de 180 questions au format officiel et un plan jour par jour. Commence par le Module 0."}</p>
          <div class="cta">${nextL ? `<a class="btn lg light" href="#/lecon/${nextL[0].id}/${nextL[1].id}">${ico("play")} ${nbOk ? "Continuer" : "Commencer"} : ${esc(nextL[1].titre.replace(/^[\d.]+\s*/, ""))}</a>` : `<a class="btn lg light" href="#/examens">${ico("trophy")} Lancer un examen blanc</a>`}
            <a class="btn lg glass" href="#/examens">${ico("timer")} Examens blancs</a><a class="btn lg glass" href="#/train">${ico("target")} S'entraîner</a></div></div>
        <div class="ring"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="${R}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="12"/><circle cx="80" cy="80" r="${R}" fill="none" stroke="url(#rg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - planDone / 26)}"/><defs><linearGradient id="rg"><stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs></svg>
          <div class="rc"><div><b>J-${joursRestants()}</b><small>${planDone}/26 jours du plan</small></div></div></div>
      </section>
      <div class="cards4">
        <div class="kpi c1"><div class="ki">${ico("book")}</div><div class="kv">${pct(nbOk, nbL)} %</div><div class="kl">Formation (${nbOk}/${nbL} leçons)</div><div class="bart small"><div style="width:${pct(nbOk, nbL)}%"></div></div></div>
        <div class="kpi c2"><div class="ki">${ico("chart")}</div><div class="kv">${stats.n ? pct(stats.ok, stats.n) + " %" : "—"}</div><div class="kl">Réussite cumulée (${stats.n} réponses)</div></div>
        <div class="kpi c3"><div class="ki">${ico("trophy")}</div><div class="kv">${sims.length ? sims[sims.length - 1].score + " %" : "—"}</div><div class="kl">Dernier examen blanc</div></div>
        <div class="kpi c4"><div class="ki">${ico("alert")}</div><div class="kv">${Object.keys(S.erreurs).length}</div><div class="kl">Questions dans le carnet d'erreurs</div></div>
      </div>
      ${jour ? `<div class="box today"><h3>📌 Programme ${jour.date === today ? "du jour" : "du prochain jour"} — Jour ${jour.j} (${new Date(jour.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })})</h3><p><b>${esc(jour.titre)}</b></p><ul>${jour.taches.map(t => `<li>${t}</li>`).join("")}</ul><a class="btn" href="#/plan">Voir tout le plan</a></div>` : ""}
      <div class="grid2">
        <div class="box"><h3>Maîtrise par domaine ECO</h3>${["P", "PR", "BE"].map(d => { const s = stats.dom[d]; const p = pct(s.ok, s.n); const [lv, c] = niveau(p); return `<div class="bar"><div class="barl">${ECO[d].nom} <small>(${ECO[d].poids} %)</small></div><div class="bart"><div style="width:${p}%;background:${ECO[d].couleur}"></div></div><div class="barv">${s.n ? p + " %" : "—"} ${s.n ? `<span class="lv ${c}">${lv}</span>` : ""}</div></div>`; }).join("")}
        <p class="muted">Niveaux estimés à partir de tes réponses (le PMI ne publie pas les seuils). Vise ≥ 75 % sur les examens blancs.</p></div>
        <div class="box"><h3>Tâches à retravailler</h3>${faiblesses(stats).length ? `<ol>${faiblesses(stats).map(f => `<li><b>${f.d} T${f.t}</b> — ${esc(tache(f.d, f.t).fr)} : ${f.p} % <a href="#/train" onclick="sessionStorage.setItem('trainTask','${f.d}-${f.t}')">s'entraîner</a></li>`).join("")}</ol>` : `<p class="muted">Réponds à des questions pour voir tes points faibles.</p>`}</div>
      </div>
      <div class="box"><h3>Historique des sessions</h3>${S.hist.length ? `<table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Questions</th><th>Score</th><th>People</th><th>Process</th><th>Business</th><th></th></tr></thead><tbody>${S.hist.slice().reverse().slice(0, 12).map((h, i) => `<tr><td>${new Date(h.date).toLocaleString("fr-FR")}</td><td>${esc(h.titre)}</td><td>${h.n}</td><td><b>${h.score} %</b></td>${["P", "PR", "BE"].map(d => `<td>${h.dom[d] != null ? h.dom[d] + " %" : "—"}</td>`).join("")}<td><a href="#/resultat/${S.hist.length - 1 - i}">revoir</a></td></tr>`).join("")}</tbody></table>` : `<p class="muted">Aucune session pour l'instant. Commence par la <a href="#/cours">formation</a> ou un <a href="#/train">entraînement ciblé</a>.</p>`}</div>
      ${S.session ? `<div class="box warn">Une session est en cours : <a class="btn" href="#/run">Reprendre</a> <button class="btn ghost" id="abandon">Abandonner</button></div>` : ""}
      <p class="muted small">Sauvegarde automatique dans ce navigateur. <button class="link" id="export">Exporter ma progression</button> · <button class="link" id="import">Importer</button> · <button class="link" id="reset">Tout réinitialiser</button></p>`;
    const ab = document.getElementById("abandon"); if (ab) ab.onclick = () => { S.session = null; save(); dashboard(); };
    document.getElementById("reset").onclick = () => { if (confirm("Effacer toute la progression ?")) { localStorage.removeItem(KEY); location.reload(); } };
    document.getElementById("export").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = "progression-pmp.json"; a.click(); };
    document.getElementById("import").onclick = () => { const i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = () => i.files[0].text().then(t => { Object.assign(S, JSON.parse(t)); save(); toast("Progression importée"); dashboard(); }); i.click(); };
  }
  function statsGlobales() {
    const st = { n: 0, ok: 0, dom: { P: { n: 0, ok: 0 }, PR: { n: 0, ok: 0 }, BE: { n: 0, ok: 0 } }, task: {} };
    Object.entries(S.vues).forEach(([id, v]) => { const q = byId[id]; if (!q) return; st.n += v.n; st.ok += v.ok; st.dom[q.d].n += v.n; st.dom[q.d].ok += v.ok; const k = q.d + "-" + q.t; st.task[k] = st.task[k] || { n: 0, ok: 0 }; st.task[k].n += v.n; st.task[k].ok += v.ok; });
    return st;
  }
  function faiblesses(st) {
    return Object.entries(st.task).filter(([, v]) => v.n >= 3).map(([k, v]) => { const [d, t] = k.split("-"); return { d, t: +t, p: pct(v.ok, v.n) }; }).sort((a, b) => a.p - b.p).slice(0, 6).filter(x => x.p < 80);
  }

  /* ---------- Plan ---------- */
  function pagePlan() {
    const today = new Date().toISOString().slice(0, 10);
    main.innerHTML = `<h1>Plan de révision intensif — 26 jours</h1>
      <p class="lead">Du 30 décembre 2026 au 24 janvier 2027 · ≈ 2 h 30 à 3 h par jour (plus le week-end). Coche chaque journée terminée.</p>
      <div class="plan">${PLAN.map(p => `<div class="pday ${p.date === today ? "now" : ""} ${S.plan[p.j] ? "done" : ""} ${/EXAMEN BLANC/.test(p.titre) ? "exam" : ""} ${p.j === 26 ? "rest" : ""}">
        <div class="phead"><label class="pchk"><input type="checkbox" data-j="${p.j}" ${S.plan[p.j] ? "checked" : ""}> Jour ${p.j}</label>
        <div class="pdate">${new Date(p.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "short" })}</div></div>
        <h4>${esc(p.titre)}</h4><ul>${p.taches.map(t => `<li>${t}</li>`).join("")}</ul></div>`).join("")}</div>`;
    main.querySelectorAll("input[data-j]").forEach(c => c.onchange = () => { S.plan[c.dataset.j] = c.checked; save(); c.closest(".pday").classList.toggle("done", c.checked); });
  }

  /* ---------- Cours ---------- */
  function pageCours() {
    main.innerHTML = `<h1>Formation complète</h1><p class="lead">Organisée selon les <b>26 tâches officielles de l'ECO 2026</b>, avec les fondamentaux du PMBOK 8, l'agile/hybride, les formules et la stratégie d'examen. Chaque leçon se termine par les « réflexes PMI » à appliquer en question.</p>
      <div class="mods">${COURS.map((m, mi) => { const ok = m.lecons.filter(l => S.lecons[m.id + "/" + l.id]).length; return `<div class="mod" style="--mc:${["#4f46e5", "#0891b2", "#7c3aed", "#0369a1", "#b45309", "#db2777", "#059669", "#6d28d9", "#ea580c"][mi % 9]}"><div class="modh"><span class="mi">${m.icone}</span><div><h3>${esc(m.titre)}</h3><p>${esc(m.resume)}</p></div></div>
        <div class="bart small"><div style="width:${pct(ok, m.lecons.length)}%"></div></div><div class="muted small">${ok}/${m.lecons.length} leçons</div>
        <ol class="ll">${m.lecons.map(l => `<li class="${S.lecons[m.id + "/" + l.id] ? "ok" : ""}"><a href="#/lecon/${m.id}/${l.id}">${esc(l.titre)}</a></li>`).join("")}</ol></div>`; }).join("")}</div>`;
  }
  function pageLecon(mid, lid) {
    const m = COURS.find(x => x.id === mid); if (!m) return pageCours();
    const i = m.lecons.findIndex(l => l.id === lid), l = m.lecons[i]; if (!l) return pageCours();
    const all = COURS.flatMap(mm => mm.lecons.map(ll => [mm.id, ll.id])); const gi = all.findIndex(([a, b]) => a === mid && b === lid);
    const prev = all[gi - 1], next = all[gi + 1], k = mid + "/" + lid;
    const lie = l.quiz ? QB.filter(q => l.quiz.some(t => (q.d + "-" + q.t) === t)) : [];
    main.innerHTML = `<div class="crumb"><a href="#/cours">Formation</a> › ${esc(m.titre)}</div>
      <article class="lesson"><h1>${esc(l.titre)}</h1>${l.html}</article>
      <div class="lnav">${prev ? `<a class="btn ghost" href="#/lecon/${prev[0]}/${prev[1]}">← Précédente</a>` : "<span></span>"}
        <button class="btn ${S.lecons[k] ? "ghost" : ""}" id="done">${S.lecons[k] ? "✓ Leçon terminée" : "Marquer comme terminée"}</button>
        ${lie.length ? `<button class="btn alt" id="quizL">S'entraîner sur ce thème (${Math.min(10, lie.length)} q)</button>` : ""}
        ${next ? `<a class="btn ghost" href="#/lecon/${next[0]}/${next[1]}">Suivante →</a>` : "<span></span>"}</div>`;
    document.getElementById("done").onclick = () => { S.lecons[k] = !S.lecons[k]; if (!S.lecons[k]) delete S.lecons[k]; save(); pageLecon(mid, lid); };
    const qz = document.getElementById("quizL"); if (qz) qz.onclick = () => startSession(shuffle(lie).slice(0, 10).map(q => q.id), "train", "Quiz : " + l.titre);
  }

  /* ---------- Sessions (examens & entraînement) ---------- */
  function prepQ(id) { const q = byId[id]; const r = { id }; if (q.k === "x") r.ord = shuffle(q.items.map((_, i) => i)); else r.ord = q.nofix ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)); return r; }
  function startSession(ids, mode, titre, opts = {}) {
    if (!ids.length) return toast("Aucune question disponible pour ce filtre.");
    S.session = { mode, titre, items: ids.map(prepQ), ans: {}, flag: {}, cur: 0, start: Date.now(), used: 0, limit: opts.limit || 0, sections: opts.sections || [[0, ids.length]], sec: 0, brk: null, checked: {} };
    save(); location.hash = "#/run"; if (location.hash === "#/run") route();
  }
  function buildExam(x) {
    const qs = QB.filter(q => q.x === x);
    const cas = []; Object.keys(CASES).filter(c => c.startsWith(x + "-")).sort().forEach(c => qs.filter(q => q.cs === c).forEach(q => cas.push(q.id)));
    const ind = shuffle(qs.filter(q => !q.cs).map(q => q.id));
    const half = Math.ceil(ind.length / 2);
    const ids = cas.concat(ind);
    return { ids, sections: [[0, cas.length], [cas.length, cas.length + half], [cas.length + half, ids.length]] };
  }
  function pageExamens() {
    const ex = [...new Set(QB.map(q => q.x).filter(Boolean))].sort();
    main.innerHTML = `<h1>Examens blancs — format officiel 2026</h1>
      <div class="box"><h3>Conditions réelles reproduites</h3><ul>
        <li><b>${INFO.questions} questions en ${INFO.minutes} minutes</b> (≈ 80 s par question) — le vrai examen compte 170 questions notées + 10 « pretest » non notées, invisibles pour toi.</li>
        <li>Ordre officiel : <b>section études de cas</b> → pause 1 (10 min) → questions indépendantes partie 1 → pause 2 (10 min) → partie 2.</li>
        <li><b>Une fois la pause commencée, impossible de revenir à la section précédente</b> (comme au centre Pearson VUE).</li>
        <li>Types : choix unique, réponses multiples, association (glisser-déposer / liste déroulante), questions graphiques, études de cas.</li>
        <li>Répartition : People 33 % · Process 41 % · Business Environment 26 % · ≈ 40 % prédictif / 60 % agile-hybride.</li></ul></div>
      <div class="mods">${ex.map(x => { const qs = QB.filter(q => q.x === x); const best = S.hist.filter(h => h.exam === x).map(h => h.score); return `<div class="mod"><div class="modh"><span class="mi">📝</span><div><h3>Examen blanc ${x}</h3><p>${qs.length} questions · ${Object.keys(CASES).filter(c => c.startsWith(x + "-")).length} études de cas · ${["P", "PR", "BE"].map(d => ECO[d].nom + " " + qs.filter(q => q.d === d).length).join(" · ")}</p></div></div>
        <p>${best.length ? `Meilleur score : <b>${Math.max(...best)} %</b> (${best.length} tentative${best.length > 1 ? "s" : ""})` : "Jamais tenté"}</p>
        <button class="btn" data-sim="${x}">Lancer la simulation chronométrée</button> <button class="btn ghost" data-rev="${x}">Mode entraînement (correction immédiate)</button></div>`; }).join("")}</div>
      <div class="box"><h3>Mini-examen chronométré</h3><p>60 questions tirées des deux examens dans les proportions officielles, 80 minutes. Idéal en milieu de révision.</p><button class="btn alt" id="mini">Lancer un mini-examen (60 q / 80 min)</button></div>`;
    main.querySelectorAll("[data-sim]").forEach(b => b.onclick = () => { if (S.session && !confirm("Une session est en cours. La remplacer ?")) return; const e = buildExam(b.dataset.sim); startSession(e.ids, "sim", "Examen blanc " + b.dataset.sim, { limit: INFO.minutes * 60, sections: e.sections }); S.session.exam = b.dataset.sim; save(); });
    main.querySelectorAll("[data-rev]").forEach(b => b.onclick = () => { const e = buildExam(b.dataset.rev); startSession(e.ids, "train", "Examen " + b.dataset.rev + " (entraînement)"); });
    document.getElementById("mini").onclick = () => {
      const pick = (d, n) => shuffle(QB.filter(q => q.d === d && !q.cs)).slice(0, n).map(q => q.id);
      const ids = shuffle([...pick("P", 20), ...pick("PR", 24), ...pick("BE", 16)]);
      startSession(ids, "sim", "Mini-examen 60 q", { limit: 80 * 60, sections: [[0, 30], [30, 60]] });
    };
  }
  function pageTrain() {
    const pre = sessionStorage.getItem("trainTask"); sessionStorage.removeItem("trainTask");
    const opt = d => ECO[d].taches.map(t => `<option value="${d}-${t.n}" ${pre === d + "-" + t.n ? "selected" : ""}>${ECO[d].nom} T${t.n} — ${esc(t.fr)} (${QB.filter(q => q.d === d && q.t === t.n).length})</option>`).join("");
    main.innerHTML = `<h1>Entraînement ciblé</h1><p class="lead">Correction et explication après chaque question. Idéal pour travailler une tâche ECO précise.</p>
      <div class="box form">
        <label>Domaine / tâche<select id="fT"><option value="">Tous les domaines</option>${["P", "PR", "BE"].map(d => `<optgroup label="${ECO[d].nom} (${ECO[d].poids} %)"><option value="${d}">Tout ${ECO[d].nom}</option>${opt(d)}</optgroup>`).join("")}</select></label>
        <label>Approche<select id="fA"><option value="">Toutes</option><option value="P">Prédictif</option><option value="A">Agile</option><option value="H">Hybride</option></select></label>
        <label>Type<select id="fK"><option value="">Tous</option><option value="s">Choix unique</option><option value="m">Réponses multiples</option><option value="x">Association</option><option value="g">Graphique</option><option value="c">Études de cas</option></select></label>
        <label>Filtre<select id="fV"><option value="">Toutes</option><option value="new">Jamais vues</option><option value="ko">Déjà ratées</option></select></label>
        <label>Nombre<select id="fN"><option>10</option><option selected>20</option><option>40</option><option>60</option></select></label>
        <div><span class="muted" id="fCount"></span><br><button class="btn" id="go">Démarrer</button></div>
      </div>`;
    const sel = () => {
      const T = fT.value, A = fA.value, K = fK.value, V = fV.value;
      return QB.filter(q => (!T || (T.includes("-") ? q.d + "-" + q.t === T : q.d === T)) && (!A || q.ap === A)
        && (!K || (K === "g" ? !!(q.fig || (q.cs && CASES[q.cs].fig)) : K === "c" ? !!q.cs : (q.k || "s") === K))
        && (!V || (V === "new" ? !S.vues[q.id] : S.vues[q.id] && S.vues[q.id].ok < S.vues[q.id].n)));
    };
    const [fT, fA, fK, fV, fN] = ["fT", "fA", "fK", "fV", "fN"].map(i => document.getElementById(i));
    const upd = () => document.getElementById("fCount").textContent = sel().length + " questions correspondent";
    [fT, fA, fK, fV].forEach(e => e.onchange = upd); upd();
    document.getElementById("go").onclick = () => startSession(shuffle(sel()).slice(0, +fN.value).map(q => q.id), "train", "Entraînement ciblé");
  }

  /* --- moteur de question --- */
  function correct(q, r, a) {
    if (a == null) return false;
    if (q.k === "m") { const c = [...q.c].sort().join(); return [...a].sort().join() === c; }
    if (q.k === "x") return q.items.every((it, i) => a[i] === i);
    return a === q.c;
  }
  function qHTML(q, r, a, show) {
    const cas = q.cs ? CASES[q.cs] : null;
    let h = "";
    if (cas) h += `<details class="case" open><summary>📂 Étude de cas : ${esc(cas.titre)}</summary><div>${cas.texte}</div>${fig(cas.fig)}</details>`;
    h += `<div class="qmeta"><span class="tag" style="background:${ECO[q.d].couleur}">${ECO[q.d].nom} · T${q.t}</span><span class="tag ghost">${APP[q.ap] || ""}</span>${q.k === "m" ? `<span class="tag ghost">Réponses multiples</span>` : q.k === "x" ? `<span class="tag ghost">Association</span>` : ""}</div>`;
    h += `<div class="qtext">${esc(q.q)}</div>${fig(q.fig)}`;
    if (q.k === "x") {
      const choices = r.ord.map(i => q.items[i][1]);
      h += `<table class="match">${q.items.map((it, i) => `<tr><td>${esc(it[0])}</td><td><select data-m="${i}" ${show ? "disabled" : ""}><option value="">— choisir —</option>${r.ord.map((oi, j) => `<option value="${oi}" ${a && a[i] === oi ? "selected" : ""}>${esc(choices[j])}</option>`).join("")}</select>${show ? (a && a[i] === i ? " ✅" : ` ❌ <span class="good">${esc(it[1])}</span>`) : ""}</td></tr>`).join("")}</table>`;
    } else {
      const multi = q.k === "m";
      h += `<div class="opts">${r.ord.map((oi, j) => { const sel = multi ? (a || []).includes(oi) : a === oi; const isC = multi ? q.c.includes(oi) : q.c === oi;
        return `<label class="opt ${sel ? "sel" : ""} ${show ? (isC ? "good" : sel ? "bad" : "") : ""}"><input type="${multi ? "checkbox" : "radio"}" name="o" value="${oi}" ${sel ? "checked" : ""} ${show ? "disabled" : ""}><span class="lt">${show && isC ? "✓" : show && sel ? "✕" : "ABCDEF"[j]}</span><span class="ot">${esc(q.o[oi])}</span></label>`; }).join("")}</div>`;
    }
    if (show) h += `<div class="exp ${correct(q, r, a) ? "ok" : "ko"}"><b>${correct(q, r, a) ? "✅ Bonne réponse" : "❌ Réponse incorrecte"}</b><p>${esc(q.e)}</p><div class="muted small">Tâche ECO : ${esc(tache(q.d, q.t).fr)} (${esc(tache(q.d, q.t).en)})</div></div>`;
    return h;
  }
  function readAns(q) {
    if (q.k === "x") { const a = {}; let any = false; main.querySelectorAll("select[data-m]").forEach(s => { if (s.value !== "") { a[s.dataset.m] = +s.value; any = true; } }); return any ? a : null; }
    if (q.k === "m") { const v = [...main.querySelectorAll("input[name=o]:checked")].map(i => +i.value); return v.length ? v : null; }
    const v = main.querySelector("input[name=o]:checked"); return v ? +v.value : null;
  }

  function pageRun() {
    const s = S.session; if (!s) { location.hash = "#/dashboard"; return; }
    if (s.brk) return pageBreak();
    const [a0, a1] = s.sections[s.sec]; if (s.cur < a0 || s.cur >= a1) s.cur = a0;
    const r = s.items[s.cur], q = byId[r.id], a = s.ans[r.id];
    const sim = s.mode === "sim", shown = !sim && s.checked[r.id];
    const secLabel = sim && s.sections.length > 1 ? (s.sections.length === 3 ? ["Section 1 — Études de cas", "Section 2 — Questions indépendantes (1/2)", "Section 3 — Questions indépendantes (2/2)"][s.sec] : `Partie ${s.sec + 1}/${s.sections.length}`) : "";
    main.innerHTML = `<div class="runbar"><div><b>${esc(s.titre)}</b> ${secLabel ? `· ${secLabel}` : ""}</div><div>Question ${s.cur + 1}/${s.items.length}</div>${sim ? `<div class="timer" id="tm"></div>` : ""}<button class="btn ghost sm" id="quit">${sim ? "Terminer l'examen" : "Terminer"}</button></div>
      <div class="qprog"><div style="width:${pct(s.cur + 1, s.items.length)}%"></div></div>
      <div class="qwrap">${qHTML(q, r, a, shown)}</div>
      <div class="qctl">
        <button class="btn ghost" id="prev" ${s.cur <= a0 ? "disabled" : ""}>← Précédente</button>
        <label class="flag"><input type="checkbox" id="flg" ${s.flag[r.id] ? "checked" : ""}> 🚩 Marquer pour revoir</label>
        ${!sim && !shown ? `<button class="btn" id="chk">Valider</button>` : ""}
        ${s.cur + 1 < a1 ? `<button class="btn ${sim || shown ? "" : "ghost"}" id="next">Suivante →</button>` : sim && s.sec + 1 < s.sections.length ? `<button class="btn alt" id="endsec">Terminer la section →</button>` : `<button class="btn alt" id="fin">Terminer et voir les résultats</button>`}
      </div>
      ${sim ? `<div class="navgrid">${s.items.slice(a0, a1).map((it, j) => `<button data-go="${a0 + j}" class="${a0 + j === s.cur ? "cur" : ""} ${s.ans[it.id] != null ? "ans" : ""} ${s.flag[it.id] ? "fl" : ""}">${a0 + j + 1}</button>`).join("")}</div>
      <p class="muted small">Gris = répondu · Orange = marqué · Bleu = question actuelle. Répondues dans cette section : ${s.items.slice(a0, a1).filter(it => s.ans[it.id] != null).length}/${a1 - a0}</p>` : ""}`;
    const store = () => { const v = readAns(q); if (v != null) s.ans[r.id] = v; else delete s.ans[r.id]; s.flag[r.id] = document.getElementById("flg").checked; save(); };
    main.querySelectorAll("input[name=o],select[data-m]").forEach(i => i.onchange = () => { store(); main.querySelectorAll(".opt").forEach(o => o.classList.toggle("sel", o.querySelector("input").checked)); if (sim) { const b = main.querySelector(`[data-go="${s.cur}"]`); if (b) b.classList.toggle("ans", s.ans[r.id] != null); } });
    document.getElementById("flg").onchange = store;
    const go = i => { store(); s.cur = i; save(); pageRun(); };
    document.getElementById("prev").onclick = () => go(s.cur - 1);
    const nx = document.getElementById("next"); if (nx) nx.onclick = () => go(s.cur + 1);
    main.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(+b.dataset.go));
    const ck = document.getElementById("chk"); if (ck) ck.onclick = () => { store(); if (s.ans[r.id] == null) return toast("Choisis une réponse"); if (q.k === "m" && s.ans[r.id].length !== q.c.length) return toast(`Sélectionne exactement ${q.c.length} réponses`); s.checked[r.id] = true; save(); pageRun(); };
    const es = document.getElementById("endsec"); if (es) es.onclick = () => { store(); const nr = s.items.slice(a0, a1).filter(it => s.ans[it.id] == null).length; if (!confirm(`${nr ? nr + " question(s) sans réponse. " : ""}Après la pause tu ne pourras plus revenir sur cette section. Continuer ?`)) return; s.sec++; s.cur = s.sections[s.sec][0]; if (s.sections.length === 3) s.brk = { until: Date.now() + 600e3, at: Date.now() }; save(); pageRun(); };
    const fn = document.getElementById("fin"); if (fn) fn.onclick = () => { store(); const nr = s.items.filter(it => s.ans[it.id] == null).length; if (sim && !confirm(`${nr ? nr + " question(s) sans réponse. " : ""}Soumettre l'examen ?`)) return; finish(); };
    document.getElementById("quit").onclick = () => { store(); if (confirm(sim ? "Soumettre l'examen maintenant ? Les questions sans réponse seront comptées fausses." : "Terminer la session et voir le bilan ?")) finish(true); };
    if (sim) { const tick = () => { const left = s.limit - (s.used + (Date.now() - s.start) / 1000); const el = document.getElementById("tm"); if (!el) return clearInterval(timerH); el.textContent = "⏱ " + fmtT(left); el.classList.toggle("low", left < 900); if (left <= 0) { clearInterval(timerH); alert("Temps écoulé !"); finish(true); } }; tick(); timerH = setInterval(tick, 1000); }
  }
  function pageBreak() {
    const s = S.session;
    if (!s.brk.counted) { s.used += (s.brk.at - s.start) / 1000; s.brk.counted = true; save(); }
    main.innerHTML = `<div class="box center"><h1>☕ Pause de 10 minutes</h1><p>Le chronomètre de l'examen est arrêté. Lève-toi, bois de l'eau, respire. Section suivante : ${s.sec === 1 ? "questions indépendantes (1/2)" : "questions indépendantes (2/2)"}.</p><div class="bigtimer" id="bt"></div><button class="btn" id="resume">Reprendre l'examen maintenant</button></div>`;
    const res = () => { clearInterval(timerH); s.brk = null; s.start = Date.now(); save(); pageRun(); };
    document.getElementById("resume").onclick = res;
    const tick = () => { const l = (s.brk.until - Date.now()) / 1000; const el = document.getElementById("bt"); if (!el) return clearInterval(timerH); el.textContent = fmtT(l); if (l <= 0) res(); };
    tick(); timerH = setInterval(tick, 1000);
  }
  function finish(partial) {
    clearInterval(timerH);
    const s = S.session; if (!s) return;
    let items = s.items;
    if (s.mode === "train" && partial) items = items.filter(r => s.ans[r.id] != null);
    const res = { date: Date.now(), titre: s.titre, mode: s.mode, exam: s.exam || null, n: items.length, ok: 0, dom: {}, ap: {}, task: {}, items: [], temps: Math.round(s.used + (Date.now() - s.start) / 1000) };
    const dn = { P: [0, 0], PR: [0, 0], BE: [0, 0] }, an = {};
    items.forEach(r => {
      const q = byId[r.id], a = s.ans[r.id], ok = correct(q, r, a);
      res.items.push({ id: r.id, a: a == null ? null : a, ord: r.ord, ok });
      if (ok) res.ok++; dn[q.d][1]++; if (ok) dn[q.d][0]++;
      an[q.ap] = an[q.ap] || [0, 0]; an[q.ap][1]++; if (ok) an[q.ap][0]++;
      const k = q.d + "-" + q.t; res.task[k] = res.task[k] || [0, 0]; res.task[k][1]++; if (ok) res.task[k][0]++;
      S.vues[r.id] = S.vues[r.id] || { n: 0, ok: 0 }; S.vues[r.id].n++; if (ok) S.vues[r.id].ok++;
      if (ok) { if (S.erreurs[r.id]) { S.erreurs[r.id].streak = (S.erreurs[r.id].streak || 0) + 1; if (S.erreurs[r.id].streak >= 2) delete S.erreurs[r.id]; } }
      else S.erreurs[r.id] = { date: Date.now(), streak: 0 };
    });
    Object.entries(dn).forEach(([d, [o, n]]) => res.dom[d] = n ? pct(o, n) : null);
    Object.entries(an).forEach(([d, [o, n]]) => res.ap[d] = pct(o, n));
    res.score = pct(res.ok, res.n);
    if (!res.n) { S.session = null; save(); location.hash = "#/dashboard"; return; }
    S.hist.push(res); S.session = null; save();
    location.hash = "#/resultat/" + (S.hist.length - 1);
  }
  function pageResultat(i) {
    const h = S.hist[i]; if (!h) return dashboard();
    const [lv, c] = niveau(h.score);
    const weak = Object.entries(h.task).map(([k, [o, n]]) => { const [d, t] = k.split("-"); return { d, t: +t, o, n, p: pct(o, n) }; }).sort((a, b) => a.p - b.p);
    main.innerHTML = `<h1>Résultats — ${esc(h.titre)}</h1>
      <div class="cards4"><div class="kpi"><div class="kv">${h.score} %</div><div class="kl">${h.ok}/${h.n} correctes</div></div>
      <div class="kpi"><div class="kv"><span class="lv ${c}">${lv}</span></div><div class="kl">Niveau global estimé</div></div>
      <div class="kpi"><div class="kv">${fmtT(h.temps)}</div><div class="kl">Temps utilisé (${h.n ? Math.round(h.temps / h.n) : 0} s / q)</div></div>
      <div class="kpi"><div class="kv">${h.score >= 75 ? "✅" : h.score >= 68 ? "🟠" : "🔴"}</div><div class="kl">${h.score >= 75 ? "Prêt(e) — maintiens le rythme" : h.score >= 68 ? "Zone limite — consolide" : "À renforcer avant l'examen"}</div></div></div>
      <div class="grid2"><div class="box"><h3>Par domaine</h3>${["P", "PR", "BE"].filter(d => h.dom[d] != null).map(d => { const [l2, c2] = niveau(h.dom[d]); return `<div class="bar"><div class="barl">${ECO[d].nom}</div><div class="bart"><div style="width:${h.dom[d]}%;background:${ECO[d].couleur}"></div></div><div class="barv">${h.dom[d]} % <span class="lv ${c2}">${l2}</span></div></div>`; }).join("")}
      <h3>Par approche</h3>${Object.entries(h.ap).map(([a, p]) => `<div class="bar"><div class="barl">${APP[a]}</div><div class="bart"><div style="width:${p}%"></div></div><div class="barv">${p} %</div></div>`).join("")}</div>
      <div class="box"><h3>Tâches ECO les plus faibles</h3><table class="tbl"><tbody>${weak.slice(0, 8).map(w => `<tr><td>${ECO[w.d].nom} T${w.t}</td><td>${esc(tache(w.d, w.t).fr)}</td><td><b>${w.p} %</b> (${w.o}/${w.n})</td></tr>`).join("")}</tbody></table>
      <p class="muted small">Seuils indicatifs : ≥ 80 % Above Target · 68–79 % Target · 55–67 % Below Target · &lt; 55 % Needs Improvement. Le PMI ne publie pas la note de passage.</p></div></div>
      <div class="box"><h3>Correction détaillée</h3><label><input type="checkbox" id="onlyKo" checked> Afficher seulement les erreurs</label><div id="rev"></div></div>`;
    const draw = () => { const only = document.getElementById("onlyKo").checked; document.getElementById("rev").innerHTML = h.items.filter(it => !only || !it.ok).map((it, j) => { const q = byId[it.id]; if (!q) return ""; return `<div class="revq"><div class="muted small">Q${h.items.indexOf(it) + 1}</div>${qHTML(q, { ord: it.ord }, it.a, true)}</div>`; }).join("") || "<p>Aucune erreur 🎉</p>"; };
    document.getElementById("onlyKo").onchange = draw; draw();
  }

  /* ---------- Carnet d'erreurs ---------- */
  function pageErreurs() {
    const ids = Object.keys(S.erreurs).filter(id => byId[id]);
    main.innerHTML = `<h1>Carnet d'erreurs</h1><p class="lead">Chaque question ratée arrive ici. Elle en sort quand tu y réponds correctement <b>deux fois de suite</b>. C'est l'outil le plus rentable des 10 derniers jours.</p>
      ${ids.length ? `<button class="btn" id="go">Rejouer mes ${Math.min(ids.length, 40)} erreurs</button>
      <div class="box">${["P", "PR", "BE"].map(d => { const l = ids.filter(id => byId[id].d === d); return `<h3>${ECO[d].nom} (${l.length})</h3><ul>${l.map(id => `<li>${esc(byId[id].q.slice(0, 140))}… <span class="muted small">T${byId[id].t}</span></li>`).join("")}</ul>`; }).join("")}</div>` : `<div class="box">Aucune erreur enregistrée. Lance un <a href="#/train">entraînement</a>.</div>`}`;
    const g = document.getElementById("go"); if (g) g.onclick = () => startSession(shuffle(ids).slice(0, 40), "train", "Carnet d'erreurs");
  }

  /* ---------- Flashcards ---------- */
  let fc = { i: 0, flip: false, cat: "", list: null };
  function pageFlash() {
    const cats = [...new Set(FLASH.map(f => f.cat))];
    if (!fc.list) fc.list = shuffle(FLASH.map((_, i) => i));
    const list = fc.list.filter(i => !fc.cat || FLASH[i].cat === fc.cat);
    if (fc.i >= list.length) fc.i = 0;
    const f = FLASH[list[fc.i]];
    const known = Object.keys(S.flash).length;
    main.innerHTML = `<h1>Flashcards</h1><p class="lead">${FLASH.length} cartes · ${known} maîtrisées. Clique sur la carte pour la retourner (ou touche Espace).</p>
      <div class="form"><label>Catégorie<select id="cat"><option value="">Toutes</option>${cats.map(c => `<option ${c === fc.cat ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label><label><input type="checkbox" id="hideK"> Masquer les cartes maîtrisées</label></div>
      ${f ? `<div class="card3d ${fc.flip ? "flip" : ""}" id="card"><div class="face front"><small>${esc(f.cat)}</small><div>${f.f}</div></div><div class="face back"><div>${f.b}</div></div></div>
      <div class="qctl"><button class="btn ghost" id="p">←</button><span>${fc.i + 1}/${list.length}</span><button class="btn ${S.flash[list[fc.i]] ? "ghost" : "alt"}" id="k">${S.flash[list[fc.i]] ? "✓ Maîtrisée" : "Je la connais"}</button><button class="btn ghost" id="n">→</button></div>` : "<p>Aucune carte.</p>"}`;
    document.getElementById("cat").onchange = e => { fc.cat = e.target.value; fc.i = 0; fc.flip = false; pageFlash(); };
    const hk = document.getElementById("hideK"); hk.checked = !!fc.hide; hk.onchange = () => { fc.hide = hk.checked; fc.list = shuffle(FLASH.map((_, i) => i)).filter(i => !fc.hide || !S.flash[i]); fc.i = 0; pageFlash(); };
    if (!f) return;
    const card = document.getElementById("card"); card.onclick = () => { fc.flip = !fc.flip; card.classList.toggle("flip"); };
    document.getElementById("p").onclick = () => { fc.i = (fc.i - 1 + list.length) % list.length; fc.flip = false; pageFlash(); };
    document.getElementById("n").onclick = () => { fc.i = (fc.i + 1) % list.length; fc.flip = false; pageFlash(); };
    document.getElementById("k").onclick = () => { const id = list[fc.i]; if (S.flash[id]) delete S.flash[id]; else S.flash[id] = 1; save(); fc.i = (fc.i + 1) % list.length; fc.flip = false; pageFlash(); };
  }
  document.addEventListener("keydown", e => {
    if (!location.hash.startsWith("#/flash")) return;
    if (e.code === "Space") { e.preventDefault(); const c = document.getElementById("card"); if (c) c.click(); }
    if (e.code === "ArrowRight") { const b = document.getElementById("n"); if (b) b.click(); }
    if (e.code === "ArrowLeft") { const b = document.getElementById("p"); if (b) b.click(); }
  });

  /* ---------- Prompts IA ---------- */
  function pagePrompts() {
    main.innerHTML = `<h1>Prompts IA — ton coach PMP personnel</h1><p class="lead">À coller dans Claude (ou tout autre assistant). Ils sont calés sur l'ECO 2026 : 26 tâches, 33/41/26 %, études de cas, 60 % agile/hybride.</p>
      ${PROMPTS.map((p, i) => `<div class="box"><h3>${esc(p.titre)}</h3><p>${esc(p.desc)}</p><pre class="prompt" id="pr${i}">${esc(p.texte)}</pre><button class="btn sm" data-cp="${i}">📋 Copier</button></div>`).join("")}`;
    main.querySelectorAll("[data-cp]").forEach(b => b.onclick = () => { navigator.clipboard.writeText(PROMPTS[+b.dataset.cp].texte).then(() => toast("Prompt copié")); });
  }

  route();
})();

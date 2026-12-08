/* SatzFix — UI logic */
(function () {
  const $ = (s) => document.querySelector(s);

  const SKILL_LABELS = {
    "verb-conjugation": "Verb conjugation",
    "articles": "Articles & gender",
    "negation": "Negation",
    "cases": "Akkusativ vs. Dativ",
    "separable-verbs": "Separable verbs",
    "word-order": "Word order",
    "past-tense": "Past tense",
    "modals": "Modal verbs",
    "prepositions": "Prepositions & cases",
    "adjective-endings": "Adjective endings",
    "subordinate-clauses": "Nebensätze",
    "relative-clauses": "Relative clauses",
    "passive": "Passive voice",
    "konjunktiv2": "Konjunktiv II",
    "mixed": "Mixed errors"
  };
  const skillLabel = (id) => SKILL_LABELS[id] || id;

  function normalize(s) {
    return s.trim().replace(/\s+/g, " ").replace(/[.,!?;:]+$/, "").toLowerCase();
  }

  function show(id) {
    document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
    $(id).classList.add("active");
    window.scrollTo(0, 0);
  }

  /* ---------- Screens ---------- */
  function go(name) {
    if (name === "home") renderHome();
    if (name === "modes") renderModes();
    if (name === "progress") renderProgress();
    if (name === "settings") renderSettings();
    show("#screen-" + name);
  }

  function renderProgress() {
    const st = Engine.state;
    const ids = Object.keys(SKILL_LABELS);
    $("#skill-list").innerHTML = ids.map((id) => {
      const m = Math.round(Engine.masteryOf(id));
      const s = st.skills[id];
      const info = s ? s.correct + "/" + s.attempts + " correct" : "not started";
      return '<div class="skill-row"><span>' + skillLabel(id) + "</span><span>" + m + "% · " + info +
        '</span><div class="progress"><div style="width:' + m + '%"></div></div></div>';
    }).join("");
  }

  /* ---------- GitHub sync (optional) ---------- */
  const CFG = "satzfix-gh";
  const cfg = () => { try { return JSON.parse(localStorage.getItem(CFG)) || {}; } catch (e) { return {}; } };
  const smsg = (t) => { $("#set-msg").textContent = t || ""; };
  function renderSettings() {
    const c = cfg();
    $("#go1").value = c.o || ""; $("#go2").value = c.r || "";
    $("#go3").value = c.b || "main"; $("#go4").value = c.t || "";
    smsg("");
  }
  const ghUrl = (c) => "https://api.github.com/repos/" + c.o + "/" + c.r + "/contents/progress.json";
  const ghHead = (c) => ({ Authorization: "Bearer " + c.t, Accept: "application/vnd.github+json" });
  const ready = (c) => c.o && c.r && c.t;
  async function ghPush() {
    const c = cfg(); if (!ready(c)) return smsg("Fill in and save your GitHub settings first.");
    try {
      const g = await fetch(ghUrl(c) + "?ref=" + c.b, { headers: ghHead(c) });
      const sha = g.ok ? (await g.json()).sha : undefined;
      const body = btoa(unescape(encodeURIComponent(JSON.stringify(Engine.state))));
      const r = await fetch(ghUrl(c), { method: "PUT", headers: ghHead(c),
        body: JSON.stringify({ message: "Update SatzFix progress", branch: c.b, content: body, sha: sha }) });
      if (!r.ok) throw new Error((await r.json()).message);
      smsg("Progress saved to GitHub ✓");
    } catch (e) { smsg("Save failed: " + e.message); }
  }
  async function ghPull() {
    const c = cfg(); if (!ready(c)) return smsg("Fill in and save your GitHub settings first.");
    try {
      const g = await fetch(ghUrl(c) + "?ref=" + c.b, { headers: ghHead(c) });
      if (!g.ok) return smsg("Nothing saved on GitHub yet.");
      const txt = decodeURIComponent(escape(atob((await g.json()).content.replace(/\n/g, ""))));
      Engine.importState(JSON.parse(txt));
      smsg("Progress loaded from GitHub ✓");
    } catch (e) { smsg("Load failed: " + e.message); }
  }

  /* ---------- Home ---------- */
  function renderModes() {
    const grid = $("#mode-grid");
    grid.innerHTML = "";
    MODES.forEach((m) => {
      const avg = Math.round(Engine.modeAvg(m));
      const unlocked = Engine.isUnlocked(m.id);
      const has = Engine.hasData(m.id);
      let action;
      if (!has) action = '<span class="tag">🔒 Coming soon</span>';
      else if (unlocked && avg >= 90) action = '<span class="tag done">✓ Mastered</span>';
      else if (unlocked) action = '<button class="" data-mode="' + m.id + '">Practice</button>';
      else action = '<span class="tag">🔒 90% in previous mode</span>';
      const card = document.createElement("div");
      card.className = "mode-card" + (unlocked ? "" : " locked");
      card.innerHTML =
        '<div class="mode-head"><div><span class="mode-num">' + m.id + '</span>' +
        '<span class="mode-name">' + m.name + '</span></div>' + action + '</div>' +
        '<div class="mode-desc">' + m.desc + '</div>' +
        '<div class="progress"><div style="width:' + Math.min(avg, 100) + '%"></div></div>' +
        '<div class="mode-pct">' + (has ? avg + "% mastery" : "Part of the 15-mode roadmap") + '</div>';
      grid.appendChild(card);
    });
  }

  function renderHome() {
    const st = Engine.state;
    const acc = st.attempts ? Math.round((st.correctCount / st.attempts) * 100) : 0;
    $("#stat-attempts").textContent = st.attempts;
    $("#stat-accuracy").textContent = acc + "%";
    $("#stat-sessions").textContent = st.sessions;

    const open = MODES.filter((m) => Engine.isUnlocked(m.id)).length;
    $("#home-modes").textContent = open + " unlocked · 15 total";
  }

  /* ---------- Session ---------- */
  let session = null;

  function startSession(modeId) {
    Engine.bumpSession();
    session = {
      left: 10, total: 10, modeFilter: modeId || null,
      current: null, tries: 0, hintUsed: false, results: [],
      unlockedBefore: MODES.filter((m) => Engine.isUnlocked(m.id)).map((m) => m.id)
    };
    show("#screen-practice");
    next();
  }

  function next() {
    if (session.left <= 0) return renderSummary();
    const ex = Engine.pick(session.modeFilter);
    if (!ex) return renderSummary();
    session.current = ex;
    session.tries = 0;
    session.hintUsed = false;
    const m = Engine.modeById(ex.mode);
    $("#p-mode").textContent = m.id + " · " + m.name;
    $("#p-stars").textContent = "★".repeat(ex.level) + "☆".repeat(3 - ex.level);
    $("#p-progress").textContent = "Exercise " + (session.total - session.left + 1) + " / " + session.total;
    $("#p-skill").textContent = skillLabel(ex.skill);
    const input = $("#answer");
    input.value = ex.flawed;
    input.disabled = false;
    $("#feedback").className = "feedback";
    $("#feedback").innerHTML = "";
    $("#hint-box").classList.add("hide");
    $("#btn-hint").disabled = false;
    $("#btn-check").classList.remove("hide");
    $("#btn-next").classList.add("hide");
    input.focus();
  }

  function onCheck() {
    const ex = session.current;
    const val = normalize($("#answer").value);
    const accepted = [ex.correct].concat(ex.accept || []).map(normalize);
    const fb = $("#feedback");

    if (accepted.includes(val)) {
      const delta = Engine.record(ex.skill, true, session.hintUsed);
      fb.className = "feedback correct";
      fb.innerHTML = "<b>✓ Richtig!</b> " + ex.explanation +
        '<div class="delta">+' + delta + "% mastery in " + skillLabel(ex.skill) + "</div>";
      finishExercise(true);
    } else {
      session.tries++;
      if (session.tries >= 2) {
        const delta = Engine.record(ex.skill, false, session.hintUsed);
        fb.className = "feedback wrong";
        fb.innerHTML = "<b>✗</b> The correct answer is: <b>" + ex.correct + "</b><br>" + ex.explanation +
          '<div class="delta">' + delta + "% mastery</div>";
        finishExercise(false);
      } else {
        fb.className = "feedback wrong";
        fb.innerHTML = "<b>Not quite.</b> Try once more!";
      }
    }
  }

  function finishExercise(ok) {
    session.results.push({ ex: session.current, ok: ok });
    session.left--;
    $("#answer").disabled = true;
    $("#btn-check").classList.add("hide");
    const btn = $("#btn-next");
    btn.classList.remove("hide");
    btn.textContent = session.left > 0 ? "Next ➜" : "See results ➜";
  }

  function onHint() {
    $("#hint-box").classList.remove("hide");
    $("#hint-box").innerHTML = "<b>Hint:</b> " + session.current.hint;
    $("#btn-hint").disabled = true;
    session.hintUsed = true;
  }

  function renderSummary() {
    const okCount = session.results.filter((r) => r.ok).length;
    $("#s-title").textContent =
      okCount >= 8 ? "Ausgezeichnet! 🎉" : okCount >= 5 ? "Gut gemacht! 👍" : "Weiter üben! 💪";
    $("#s-acc").textContent = Math.round((okCount / session.total) * 100) + "%";

    const nowUnlocked = MODES.filter((m) => Engine.isUnlocked(m.id)).map((m) => m.id);
    const news = nowUnlocked.filter((id) => session.unlockedBefore.indexOf(id) === -1);
    $("#s-unlocks").innerHTML = news.length
      ? news.map((id) => {
          const m = Engine.modeById(id);
          return '<div class="unlock">🔓 Mode ' + m.id + " unlocked: <b>" + m.name + "</b>!</div>";
        }).join("")
      : "";

    const bySkill = {};
    session.results.forEach((r) => {
      if (!bySkill[r.ex.skill]) bySkill[r.ex.skill] = { n: 0, ok: 0 };
      bySkill[r.ex.skill].n++;
      if (r.ok) bySkill[r.ex.skill].ok++;
    });
    $("#s-skills").innerHTML = Object.keys(bySkill).map((sk) => {
      const v = bySkill[sk];
      const m = Engine.masteryOf(sk);
      return '<div class="skill-row"><span>' + skillLabel(sk) + "</span><span>" + v.ok + "/" + v.n +
        '</span><div class="progress slim"><div style="width:' + m + '%"></div></div><span>' +
        Math.round(m) + "%</span></div>";
    }).join("");

    show("#screen-summary");
  }

  /* ---------- Wiring ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) go(b.dataset.go);
  });
  $("#btn-quit").addEventListener("click", () => { if (confirm("End this session?")) go("home"); });
  $("#gh-save-cfg").addEventListener("click", () => {
    localStorage.setItem(CFG, JSON.stringify({ o: $("#go1").value.trim(), r: $("#go2").value.trim(),
      b: $("#go3").value.trim() || "main", t: $("#go4").value.trim() }));
    smsg("Settings saved.");
  });
  $("#gh-push").addEventListener("click", ghPush);
  $("#gh-pull").addEventListener("click", ghPull);
  $("#btn-start").addEventListener("click", () => startSession(null));
  $("#mode-grid").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-mode]");
    if (b) startSession(parseInt(b.dataset.mode, 10));
  });
  $("#btn-check").addEventListener("click", onCheck);
  $("#answer").addEventListener("keydown", (e) => { if (e.key === "Enter") onCheck(); });
  $("#btn-hint").addEventListener("click", onHint);
  $("#btn-next").addEventListener("click", next);
  $("#btn-home").addEventListener("click", () => go("home"));
  $("#btn-again").addEventListener("click", () => startSession(session.modeFilter));
  $("#btn-reset").addEventListener("click", () => {
    if (confirm("Reset ALL progress? This cannot be undone.")) { Engine.reset(); smsg("Progress reset."); }
  });

  renderHome();
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();

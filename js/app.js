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

  /* ---------- Home ---------- */
  function renderHome() {
    const st = Engine.state;
    const acc = st.attempts ? Math.round((st.correctCount / st.attempts) * 100) : 0;
    $("#stat-attempts").textContent = st.attempts;
    $("#stat-accuracy").textContent = acc + "%";
    $("#stat-sessions").textContent = st.sessions;

    const grid = $("#mode-grid");
    grid.innerHTML = "";
    MODES.forEach((m) => {
      const avg = Math.round(Engine.modeAvg(m));
      const unlocked = Engine.isUnlocked(m.id);
      const has = Engine.hasData(m.id);
      let action;
      if (!has) action = '<span class="tag soon">🔒 Coming soon</span>';
      else if (unlocked && avg >= 90) action = '<span class="tag done">✓ Mastered</span>';
      else if (unlocked) action = '<button class="btn small" data-mode="' + m.id + '">Practice</button>';
      else action = '<span class="tag locked">🔒 Reach 90% in previous mode</span>';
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
    $("#hint-box").style.display = "none";
    $("#btn-hint").disabled = false;
    $("#btn-check").style.display = "";
    $("#btn-next").style.display = "none";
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
    $("#btn-check").style.display = "none";
    const btn = $("#btn-next");
    btn.style.display = "";
    btn.textContent = session.left > 0 ? "Next ➜" : "See results ➜";
  }

  function onHint() {
    $("#hint-box").style.display = "block";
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
  $("#btn-start").addEventListener("click", () => startSession(null));
  $("#mode-grid").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-mode]");
    if (b) startSession(parseInt(b.dataset.mode, 10));
  });
  $("#btn-check").addEventListener("click", onCheck);
  $("#answer").addEventListener("keydown", (e) => { if (e.key === "Enter") onCheck(); });
  $("#btn-hint").addEventListener("click", onHint);
  $("#btn-next").addEventListener("click", next);
  $("#btn-home").addEventListener("click", () => { renderHome(); show("#screen-home"); });
  $("#btn-again").addEventListener("click", () => startSession(session.modeFilter));
  $("#btn-reset").addEventListener("click", () => {
    if (confirm("Reset ALL progress? This cannot be undone.")) { Engine.reset(); renderHome(); }
  });

  renderHome();
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();

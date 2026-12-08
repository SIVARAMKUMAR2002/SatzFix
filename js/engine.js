/* SatzFix adaptive engine — mastery tracking + exercise selection.
   Mastery per skill: 0-100. Correct: +8 (+12 on a streak of 3+, +4 if hint used).
   Wrong: -10 (-6 if hint used). Mode N unlocks when mode N-1 averages >= 90. */
const Engine = (() => {
  const KEY = "satzfix-v1";
  let state = load();

  function fresh() { return { skills: {}, attempts: 0, correctCount: 0, sessions: 0, recent: [] }; }
  function load() {
    try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); }
    catch (e) { return fresh(); }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  function skill(id) {
    if (!state.skills[id]) state.skills[id] = { mastery: 0, streak: 0, attempts: 0, correct: 0 };
    return state.skills[id];
  }
  function masteryOf(id) { return state.skills[id] ? state.skills[id].mastery : 0; }

  function record(skillId, ok, usedHint) {
    const s = skill(skillId);
    s.attempts++; state.attempts++;
    let delta;
    if (ok) {
      s.correct++; state.correctCount++; s.streak++;
      delta = usedHint ? 4 : (s.streak >= 3 ? 12 : 8);
      s.mastery = Math.min(100, s.mastery + delta);
    } else {
      s.streak = 0;
      delta = -(usedHint ? 6 : 10);
      s.mastery = Math.max(0, s.mastery + delta);
    }
    save();
    return delta;
  }

  function hasData(modeId) { return EXERCISES.some((e) => e.mode === modeId); }
  function modeById(id) { return MODES.find((m) => m.id === id); }
  function modeAvg(mode) {
    return mode.skills.reduce((a, s) => a + masteryOf(s), 0) / mode.skills.length;
  }
  function isUnlocked(id) {
    const mode = modeById(id);
    if (!mode || !hasData(id)) return false;
    if (id === 1) return true;
    const prev = modeById(id - 1);
    return isUnlocked(id - 1) && modeAvg(prev) >= 90;
  }

  /* Difficulty adapts: low mastery -> level 1 exercises, high mastery -> level 3. */
  function levelCap(m) { return m < 45 ? 1 : (m < 80 ? 2 : 3); }

  function pick(modeFilter) {
    const pool = [];
    for (const ex of EXERCISES) {
      if (!isUnlocked(ex.mode)) continue;
      if (modeFilter && ex.mode !== modeFilter) continue;
      if (state.recent.includes(ex.id)) continue;
      const m = masteryOf(ex.skill);
      if (ex.level > levelCap(m)) continue;
      pool.push({ ex: ex, w: (100 - m) + 5 });
    }
    if (!pool.length) {
      for (const ex of EXERCISES) {
        if (!isUnlocked(ex.mode)) continue;
        if (modeFilter && ex.mode !== modeFilter) continue;
        pool.push({ ex: ex, w: 10 });
      }
    }
    if (!pool.length) return null;
    let total = pool.reduce((a, p) => a + p.w, 0);
    let r = Math.random() * total;
    for (const p of pool) { r -= p.w; if (r <= 0) { remember(p.ex.id); return p.ex; } }
    remember(pool[pool.length - 1].ex.id);
    return pool[pool.length - 1].ex;
  }

  function remember(id) {
    state.recent.push(id);
    if (state.recent.length > 12) state.recent.shift();
    save();
  }

  function bumpSession() { state.sessions++; save(); }
  function reset() { state = fresh(); save(); }
  function importState(o) { state = Object.assign(fresh(), o); save(); }

  return {
    record: record, masteryOf: masteryOf, modeAvg: modeAvg, isUnlocked: isUnlocked,
    hasData: hasData, modeById: modeById, pick: pick, bumpSession: bumpSession,
    reset: reset, importState: importState, get state() { return state; }
  };
})();

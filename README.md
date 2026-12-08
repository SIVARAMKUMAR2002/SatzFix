# SatzFix 🇩🇪

Fix the sentence. Master German. An adaptive German grammar trainer — pure HTML/CSS/JS,
no build step, no dependencies, no API keys. **100% free, works offline.**

## How it works

- You get a German sentence with **one hidden mistake**. Edit it and press **Check**.
- Stuck? The **💡 Hint** button tells you the *type* of error (verb conjugation, article/gender, negation…) without giving away the answer.
- An adaptive engine (spaced-repetition style, like Anki) tracks a **mastery score per skill** and feeds you more of what you're weak at.
- **Difficulty rises as you improve:** each mode has 3 exercise levels; harder sentences appear as your mastery grows.
- **Unlocks:** reach 90% mastery in a mode to unlock the next one. 15 modes total, from verb endings up to finding multiple mistakes in long paragraphs.

## Quick start (no installation needed)

1. Create a free GitHub account at https://github.com
2. Create a **new repository** (e.g. `satzfix`), set it to **Public**
3. Upload **all files from this folder** (keep the folder structure: `css/`, `js/`, `icons/`)
4. In the repo: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `root` → Save**
5. Wait ~1 minute, then open `https://<your-username>.github.io/satzfix/`
6. On Android: open the site in Chrome → menu ⋮ → **Add to Home screen** → now it's an app, works offline.

## Updating the app

Just edit files on GitHub (press `.` in your repo for the in-browser editor) and commit — the site updates automatically. No build, no deploy step.

## Roadmap — the 15 modes

| # | Mode | Status |
|---|------|--------|
| 1 | Verb Conjugation | ✅ included (50 exercises) |
| 2 | Articles & Gender | ✅ included (49 exercises) |
| 3 | Negation | ✅ included (47 exercises) |
| 4 | Akkusativ vs. Dativ | 🔜 coming soon |
| 5 | Separable Verbs | 🔜 |
| 6 | Word Order | 🔜 |
| 7 | Past Tense | 🔜 |
| 8 | Modal Verbs | 🔜 |
| 9 | Prepositions & Cases | 🔜 |
| 10 | Adjective Endings | 🔜 |
| 11 | Nebensätze | 🔜 |
| 12 | Relative Clauses | 🔜 |
| 13 | Passive Voice | 🔜 |
| 14 | Konjunktiv II | 🔜 |
| 15 | Final Boss: Paragraphs | 🔜 |

Adding a new mode = add its exercises to `js/data.js` + one entry in the `MODES` list. Everything else (unlocking, difficulty, stats) works automatically.

## Tech notes

- `js/engine.js` — mastery tracking (0–100 per skill), adaptive exercise selection, mode unlocks. Data lives in your browser's `localStorage` — clearing browser data resets progress.
- `js/data.js` — the exercise bank + mode config.
- `js/app.js` — all UI logic.
- `sw.js` — service worker for offline use (installed PWA only).
- No tracking, no server, no accounts. Your progress never leaves your device.

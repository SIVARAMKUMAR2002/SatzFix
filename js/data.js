/* SatzFix exercise database — Modes 1-3 (Modes 4-15 coming soon).
   Each exercise: flawed sentence, correct answer, accepted alternatives,
   hint (what kind of error), explanation, difficulty level 1-3. */
const MODES = [
  {
    "id": 1,
    "name": "Verb Conjugation",
    "desc": "Present-tense verb endings: ich gehe, du gehst, er geht…",
    "skills": [
      "verb-conjugation"
    ]
  },
  {
    "id": 2,
    "name": "Articles & Gender",
    "desc": "der / die / das and ein / eine — every noun has a gender.",
    "skills": [
      "articles"
    ]
  },
  {
    "id": 3,
    "name": "Negation",
    "desc": "nicht vs. kein — and where 'nicht' belongs.",
    "skills": [
      "negation"
    ]
  },
  {
    "id": 4,
    "name": "Akkusativ vs. Dativ",
    "desc": "Direct vs. indirect objects, and pronoun cases.",
    "skills": [
      "cases"
    ]
  },
  {
    "id": 5,
    "name": "Separable Verbs",
    "desc": "aufstehen, mitkommen, anrufen — where does the prefix go?",
    "skills": [
      "separable-verbs"
    ]
  },
  {
    "id": 6,
    "name": "Word Order",
    "desc": "Verb position: V2 in main clauses, verb-last in Nebensätze.",
    "skills": [
      "word-order"
    ]
  },
  {
    "id": 7,
    "name": "Past Tense",
    "desc": "Perfekt vs. Präteritum — what did you do yesterday?",
    "skills": [
      "past-tense"
    ]
  },
  {
    "id": 8,
    "name": "Modal Verbs",
    "desc": "können, müssen, wollen — and where the infinitive goes.",
    "skills": [
      "modals"
    ]
  },
  {
    "id": 9,
    "name": "Prepositions & Cases",
    "desc": "Wechselpräpositionen: in, auf, an, über… + Akkusativ oder Dativ?",
    "skills": [
      "prepositions"
    ]
  },
  {
    "id": 10,
    "name": "Adjective Endings",
    "desc": "der große Hund, ein großer Hund, großer Hund…",
    "skills": [
      "adjective-endings"
    ]
  },
  {
    "id": 11,
    "name": "Nebensätze",
    "desc": "Subordinate clauses — split and build main + Nebensatz.",
    "skills": [
      "subordinate-clauses"
    ]
  },
  {
    "id": 12,
    "name": "Relative Clauses",
    "desc": "der Mann, der… — relative pronouns and their cases.",
    "skills": [
      "relative-clauses"
    ]
  },
  {
    "id": 13,
    "name": "Passive Voice",
    "desc": "Das Haus wird gebaut — werden + Partizip II.",
    "skills": [
      "passive"
    ]
  },
  {
    "id": 14,
    "name": "Konjunktiv II",
    "desc": "wäre, hätte, würde — wishes, advice and hypotheticals.",
    "skills": [
      "konjunktiv2"
    ]
  },
  {
    "id": 15,
    "name": "Final Boss: Paragraphs",
    "desc": "Long texts with multiple hidden mistakes. Find them all.",
    "skills": [
      "mixed"
    ]
  }
];

const EXERCISES = [
  {
    "id": "m1-001",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Er gehen jeden Tag zur Schule.",
    "correct": "Er geht jeden Tag zur Schule.",
    "accept": [],
    "hint": "Look closely at “gehen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“gehen” → “geht”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-002",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Du macht deine Hausaufgaben.",
    "correct": "Du machst deine Hausaufgaben.",
    "accept": [],
    "hint": "Look closely at “macht” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“macht” → “machst”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-003",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Wir spielt Fußball im Park.",
    "correct": "Wir spielen Fußball im Park.",
    "accept": [],
    "hint": "Look closely at “spielt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“spielt” → “spielen”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-004",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Ihr lernst Deutsch jeden Tag.",
    "correct": "Ihr lernt Deutsch jeden Tag.",
    "accept": [],
    "hint": "Look closely at “lernst” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“lernst” → “lernt”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-005",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Meine Eltern kommt um acht Uhr nach Hause.",
    "correct": "Meine Eltern kommen um acht Uhr nach Hause.",
    "accept": [],
    "hint": "Look closely at “kommt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“kommt” → “kommen”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-006",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Das Kind spielen im Garten.",
    "correct": "Das Kind spielt im Garten.",
    "accept": [],
    "hint": "Look closely at “spielen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“spielen” → “spielt”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-007",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Mein Onkel wohnen in Berlin.",
    "correct": "Mein Onkel wohnt in Berlin.",
    "accept": [],
    "hint": "Look closely at “wohnen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“wohnen” → “wohnt”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-008",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Anna und Tom trinkt Kaffee.",
    "correct": "Anna und Tom trinken Kaffee.",
    "accept": [],
    "hint": "Look closely at “trinkt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“trinkt” → “trinken”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-009",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Ich sehen einen Vogel.",
    "correct": "Ich sehe einen Vogel.",
    "accept": [],
    "hint": "Look closely at “sehen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“sehen” → “sehe”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-010",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Du fahren mit dem Bus.",
    "correct": "Du fährst mit dem Bus.",
    "accept": [],
    "hint": "Look closely at “fahren” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“fahren” → “fährst”. Strong verbs change their vowel in the du-form: du fährst."
  },
  {
    "id": "m1-011",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Er esse einen Apfel.",
    "correct": "Er isst einen Apfel.",
    "accept": [],
    "hint": "Look closely at “esse” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“esse” → “isst”. 'Essen' changes e→i in the du/er forms: er isst."
  },
  {
    "id": "m1-012",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Du lesen ein Buch.",
    "correct": "Du liest ein Buch.",
    "accept": [],
    "hint": "Look closely at “lesen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“lesen” → “liest”. Vowel change e→ie: du liest, er liest."
  },
  {
    "id": "m1-013",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Meine Schwester schlafen bis neun Uhr.",
    "correct": "Meine Schwester schläft bis neun Uhr.",
    "accept": [],
    "hint": "Look closely at “schlafen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“schlafen” → “schläft”. Vowel change a→ä in the er-form: sie schläft."
  },
  {
    "id": "m1-014",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Wir nimmt den Zug.",
    "correct": "Wir nehmen den Zug.",
    "accept": [],
    "hint": "Look closely at “nimmt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“nimmt” → “nehmen”. 'Wir' takes the infinitive form: wir nehmen."
  },
  {
    "id": "m1-015",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Ihr sprechen zu schnell.",
    "correct": "Ihr sprecht zu schnell.",
    "accept": [],
    "hint": "Look closely at “sprechen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“sprechen” → “sprecht”. For 'ihr' the verb takes -t: ihr sprecht."
  },
  {
    "id": "m1-016",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 1,
    "flawed": "Er geben mir das Buch.",
    "correct": "Er gibt mir das Buch.",
    "accept": [],
    "hint": "Look closely at “geben” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“geben” → “gibt”. Vowel change e→i: er gibt."
  },
  {
    "id": "m1-017",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Ich bist müde.",
    "correct": "Ich bin müde.",
    "accept": [],
    "hint": "Look closely at “bist” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“bist” → “bin”. 'Sein' is irregular: ich bin, du bist, er ist, wir sind, ihr seid."
  },
  {
    "id": "m1-018",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Du ist nett.",
    "correct": "Du bist nett.",
    "accept": [],
    "hint": "Look closely at “ist” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“ist” → “bist”. 'Sein' is irregular: du bist, not 'du ist'."
  },
  {
    "id": "m1-019",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Wir ist hier.",
    "correct": "Wir sind hier.",
    "accept": [],
    "hint": "Look closely at “ist” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“ist” → “sind”. 'Wir' + 'sein' → wir sind."
  },
  {
    "id": "m1-020",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Er haben Zeit.",
    "correct": "Er hat Zeit.",
    "accept": [],
    "hint": "Look closely at “haben” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“haben” → “hat”. 'Er' + 'haben' → er hat."
  },
  {
    "id": "m1-021",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Ihr haben Glück.",
    "correct": "Ihr habt Glück.",
    "accept": [],
    "hint": "Look closely at “haben” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“haben” → “habt”. For 'ihr' the verb takes -t: ihr habt."
  },
  {
    "id": "m1-022",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Meine Geschwister hat Hunger.",
    "correct": "Meine Geschwister haben Hunger.",
    "accept": [],
    "hint": "Look closely at “hat” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“hat” → “haben”. 'Meine Geschwister' is plural — plural takes -en: sie haben."
  },
  {
    "id": "m1-023",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Es regnen heute.",
    "correct": "Es regnet heute.",
    "accept": [],
    "hint": "Look closely at “regnen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“regnen” → “regnet”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-024",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Der Lehrer erklären die Regel.",
    "correct": "Der Lehrer erklärt die Regel.",
    "accept": [],
    "hint": "Look closely at “erklären” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“erklären” → “erklärt”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-025",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Die Schüler schreibt einen Test.",
    "correct": "Die Schüler schreiben einen Test.",
    "accept": [],
    "hint": "Look closely at “schreibt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“schreibt” → “schreiben”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-026",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Mein Bruder arbeiten in München.",
    "correct": "Mein Bruder arbeitet in München.",
    "accept": [],
    "hint": "Look closely at “arbeiten” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“arbeiten” → “arbeitet”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-027",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Die Katze schlafen auf dem Sofa.",
    "correct": "Die Katze schläft auf dem Sofa.",
    "accept": [],
    "hint": "Look closely at “schlafen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“schlafen” → “schläft”. Vowel change a→ä in the er-form: die Katze schläft."
  },
  {
    "id": "m1-028",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Du sehen den Fehler.",
    "correct": "Du siehst den Fehler.",
    "accept": [],
    "hint": "Look closely at “sehen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“sehen” → “siehst”. Vowel change e→ie in the du-form: du siehst."
  },
  {
    "id": "m1-029",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Wir wird Arzt.",
    "correct": "Wir werden Arzt.",
    "accept": [],
    "hint": "Look closely at “wird” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“wird” → “werden”. 'Wir' takes the infinitive form: wir werden."
  },
  {
    "id": "m1-030",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Er werden müde.",
    "correct": "Er wird müde.",
    "accept": [],
    "hint": "Look closely at “werden” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“werden” → “wird”. 'Er' takes -t: er wird."
  },
  {
    "id": "m1-031",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Ich hilfst dir.",
    "correct": "Ich helfe dir.",
    "accept": [],
    "hint": "Look closely at “hilfst” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“hilfst” → “helfe”. The vowel change e→i happens only in du/er: ich helfe, du hilfst, er hilft."
  },
  {
    "id": "m1-032",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 2,
    "flawed": "Der Mann tragen einen Hut.",
    "correct": "Der Mann trägt einen Hut.",
    "accept": [],
    "hint": "Look closely at “tragen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“tragen” → “trägt”. Vowel change a→ä in the er-form: er trägt."
  },
  {
    "id": "m1-033",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Ihr waschen das Auto.",
    "correct": "Ihr wascht das Auto.",
    "accept": [],
    "hint": "Look closely at “waschen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“waschen” → “wascht”. For 'ihr' the verb takes -t: ihr wascht."
  },
  {
    "id": "m1-034",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Meine Mutter fahren nach Wien.",
    "correct": "Meine Mutter fährt nach Wien.",
    "accept": [],
    "hint": "Look closely at “fahren” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“fahren” → “fährt”. Vowel change a→ä in the er/sie form: sie fährt."
  },
  {
    "id": "m1-035",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Wir esst um sieben Uhr.",
    "correct": "Wir essen um sieben Uhr.",
    "accept": [],
    "hint": "Look closely at “esst” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“esst” → “essen”. 'Wir' takes the infinitive form: wir essen."
  },
  {
    "id": "m1-036",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Du fangen den Ball.",
    "correct": "Du fängst den Ball.",
    "accept": [],
    "hint": "Look closely at “fangen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“fangen” → “fängst”. Vowel change a→ä in the du-form: du fängst."
  },
  {
    "id": "m1-037",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Er laufen schnell.",
    "correct": "Er läuft schnell.",
    "accept": [],
    "hint": "Look closely at “laufen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“laufen” → “läuft”. Vowel change au→äu in the er-form: er läuft."
  },
  {
    "id": "m1-038",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Die Kinder singt ein Lied.",
    "correct": "Die Kinder singen ein Lied.",
    "accept": [],
    "hint": "Look closely at “singt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“singt” → “singen”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-039",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Ich findet den Schlüssel nicht.",
    "correct": "Ich finde den Schlüssel nicht.",
    "accept": [],
    "hint": "Look closely at “findet” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“findet” → “finde”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-040",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Mein Vater studieren Medizin.",
    "correct": "Mein Vater studiert Medizin.",
    "accept": [],
    "hint": "Look closely at “studieren” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“studieren” → “studiert”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-041",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Du wissen die Antwort.",
    "correct": "Du weißt die Antwort.",
    "accept": [],
    "hint": "Look closely at “wissen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“wissen” → “weißt”. 'Wissen' is irregular: ich weiß, du weißt, er weiß."
  },
  {
    "id": "m1-042",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Wir kennt diesen Film.",
    "correct": "Wir kennen diesen Film.",
    "accept": [],
    "hint": "Look closely at “kennt” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“kennt” → “kennen”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-043",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Der Zug kommen um neun Uhr.",
    "correct": "Der Zug kommt um neun Uhr.",
    "accept": [],
    "hint": "Look closely at “kommen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“kommen” → “kommt”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-044",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Ihr schreiben einen Brief.",
    "correct": "Ihr schreibt einen Brief.",
    "accept": [],
    "hint": "Look closely at “schreiben” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“schreiben” → “schreibt”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-045",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Er öffnen die Tür.",
    "correct": "Er öffnet die Tür.",
    "accept": [],
    "hint": "Look closely at “öffnen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“öffnen” → “öffnet”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-046",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Du antwortet dem Lehrer.",
    "correct": "Du antwortest dem Lehrer.",
    "accept": [],
    "hint": "Look closely at “antwortet” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“antwortet” → “antwortest”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-047",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Die Frau kaufen Brot.",
    "correct": "Die Frau kauft Brot.",
    "accept": [],
    "hint": "Look closely at “kaufen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“kaufen” → “kauft”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-048",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Wir zeichnet ein Bild.",
    "correct": "Wir zeichnen ein Bild.",
    "accept": [],
    "hint": "Look closely at “zeichnet” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“zeichnet” → “zeichnen”. The verb takes the ending that matches its subject: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t."
  },
  {
    "id": "m1-049",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Das Wetter werden besser.",
    "correct": "Das Wetter wird besser.",
    "accept": [],
    "hint": "Look closely at “werden” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“werden” → “wird”. 'Das Wetter' is singular — think of it as 'es': es wird."
  },
  {
    "id": "m1-050",
    "mode": 1,
    "skill": "verb-conjugation",
    "level": 3,
    "flawed": "Meine Mutter helfen mir.",
    "correct": "Meine Mutter hilft mir.",
    "accept": [],
    "hint": "Look closely at “helfen” — the verb ending must match its subject (ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t).",
    "explanation": "“helfen” → “hilft”. Vowel change e→i in the er-form: sie hilft."
  },
  {
    "id": "m2-001",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Der Mädchen spielt im Garten.",
    "correct": "Das Mädchen spielt im Garten.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. 'Mädchen' is neuter — diminutives ending in -chen/-lein are always 'das', even for girls."
  },
  {
    "id": "m2-002",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Die Mann liest eine Zeitung.",
    "correct": "Der Mann liest eine Zeitung.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-003",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das Frau trinkt Tee.",
    "correct": "Die Frau trinkt Tee.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-004",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das ist eine Hund.",
    "correct": "Das ist ein Hund.",
    "accept": [],
    "hint": "Look closely at “eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“eine” → “ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-005",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das ist eine Schlüssel.",
    "correct": "Das ist ein Schlüssel.",
    "accept": [],
    "hint": "Look closely at “eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“eine” → “ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-006",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das ist ein Lampe.",
    "correct": "Das ist eine Lampe.",
    "accept": [],
    "hint": "Look closely at “ein” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“ein” → “eine”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-007",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das ist eine Buch.",
    "correct": "Das ist ein Buch.",
    "accept": [],
    "hint": "Look closely at “eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“eine” → “ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-008",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das ist der Auto.",
    "correct": "Das ist ein Auto.",
    "accept": [
      "Das ist das Auto."
    ],
    "hint": "Look closely at “der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“der” → “ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-009",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Der Sonne scheint heute.",
    "correct": "Die Sonne scheint heute.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-010",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das Katze schläft.",
    "correct": "Die Katze schläft.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-011",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Die Haus ist groß.",
    "correct": "Das Haus ist groß.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-012",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das Zug ist pünktlich.",
    "correct": "Der Zug ist pünktlich.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-013",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Die Wetter ist schön.",
    "correct": "Das Wetter ist schön.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-014",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Der Blume duftet schön.",
    "correct": "Die Blume duftet schön.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-015",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Das Vater arbeitet viel.",
    "correct": "Der Vater arbeitet viel.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-016",
    "mode": 2,
    "skill": "articles",
    "level": 1,
    "flawed": "Der Mutter kocht Suppe.",
    "correct": "Die Mutter kocht Suppe.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-017",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das Bruder wohnt hier.",
    "correct": "Der Bruder wohnt hier.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-018",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das Schwester ist älter.",
    "correct": "Die Schwester ist älter.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-019",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Der Kind spielt.",
    "correct": "Das Kind spielt.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-020",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das Kinder lernen Deutsch.",
    "correct": "Die Kinder lernen Deutsch.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. 'Kinder' is plural — plural article is always 'die'."
  },
  {
    "id": "m2-021",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Mein Mutter ist Lehrerin.",
    "correct": "Meine Mutter ist Lehrerin.",
    "accept": [],
    "hint": "Look closely at “Mein” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Mein” → “Meine”. Possessives behave like 'ein': 'die Mutter' → 'meine Mutter'."
  },
  {
    "id": "m2-022",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Meine Vater ist Lehrer.",
    "correct": "Mein Vater ist Lehrer.",
    "accept": [],
    "hint": "Look closely at “Meine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Meine” → “Mein”. Possessives behave like 'ein': 'der Vater' → 'mein Vater'."
  },
  {
    "id": "m2-023",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Dein Schwester wohnt in Köln.",
    "correct": "Deine Schwester wohnt in Köln.",
    "accept": [],
    "hint": "Look closely at “Dein” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Dein” → “Deine”. Possessives agree with the noun's gender: 'die Schwester' → 'deine Schwester'."
  },
  {
    "id": "m2-024",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das ist meine Buch.",
    "correct": "Das ist mein Buch.",
    "accept": [],
    "hint": "Look closely at “meine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“meine” → “mein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-025",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das ist mein Tasche.",
    "correct": "Das ist meine Tasche.",
    "accept": [],
    "hint": "Look closely at “mein” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“mein” → “meine”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-026",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das ist deine Handy.",
    "correct": "Das ist dein Handy.",
    "accept": [],
    "hint": "Look closely at “deine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“deine” → “dein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-027",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Eine Apfel liegt auf dem Tisch.",
    "correct": "Ein Apfel liegt auf dem Tisch.",
    "accept": [],
    "hint": "Look closely at “Eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Eine” → “Ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-028",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Ein Schlange ist gefährlich.",
    "correct": "Eine Schlange ist gefährlich.",
    "accept": [],
    "hint": "Look closely at “Ein” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Ein” → “Eine”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-029",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Eine Baum wächst im Garten.",
    "correct": "Ein Baum wächst im Garten.",
    "accept": [],
    "hint": "Look closely at “Eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Eine” → “Ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-030",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Die Apfel schmeckt süß.",
    "correct": "Der Apfel schmeckt süß.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-031",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Das Nacht ist still.",
    "correct": "Die Nacht ist still.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-032",
    "mode": 2,
    "skill": "articles",
    "level": 2,
    "flawed": "Der Jahr hat zwölf Monate.",
    "correct": "Das Jahr hat zwölf Monate.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-033",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Die Monat Januar ist kalt.",
    "correct": "Der Monat Januar ist kalt.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-034",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Der Brot ist frisch.",
    "correct": "Das Brot ist frisch.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-035",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Der Milch ist kalt.",
    "correct": "Die Milch ist kalt.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-036",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Die Wasser ist klar.",
    "correct": "Das Wasser ist klar.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-037",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Die Kaffee ist heiß.",
    "correct": "Der Kaffee ist heiß.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-038",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Der Bett ist weich.",
    "correct": "Das Bett ist weich.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-039",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Das Tür ist offen.",
    "correct": "Die Tür ist offen.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-040",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Die Tisch ist aus Holz.",
    "correct": "Der Tisch ist aus Holz.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-041",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Der Fenster ist geschlossen.",
    "correct": "Das Fenster ist geschlossen.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-042",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Das Lampe ist an.",
    "correct": "Die Lampe ist an.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-043",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Eine Stift liegt auf dem Boden.",
    "correct": "Ein Stift liegt auf dem Boden.",
    "accept": [],
    "hint": "Look closely at “Eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Eine” → “Ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-044",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Die Telefon klingelt.",
    "correct": "Das Telefon klingelt.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-045",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Das Computer ist neu.",
    "correct": "Der Computer ist neu.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-046",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Das Straße ist lang.",
    "correct": "Die Straße ist lang.",
    "accept": [],
    "hint": "Look closely at “Das” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Das” → “Die”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-047",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Der Essen schmeckt gut.",
    "correct": "Das Essen schmeckt gut.",
    "accept": [],
    "hint": "Look closely at “Der” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Der” → “Das”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-048",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Die Film ist spannend.",
    "correct": "Der Film ist spannend.",
    "accept": [],
    "hint": "Look closely at “Die” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“Die” → “Der”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m2-049",
    "mode": 2,
    "skill": "articles",
    "level": 3,
    "flawed": "Es gibt eine Problem.",
    "correct": "Es gibt ein Problem.",
    "accept": [],
    "hint": "Look closely at “eine” — the article must match the noun's gender (der/die/das, ein/eine/ein).",
    "explanation": "“eine” → “ein”. Every German noun has a gender — the article must match it: der/die/das, ein/eine/ein."
  },
  {
    "id": "m3-001",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Ich habe nicht Zeit.",
    "correct": "Ich habe keine Zeit.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-002",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Ich habe kein Auto nicht.",
    "correct": "Ich habe kein Auto.",
    "accept": [],
    "hint": "One negation is enough — German does not use two negatives here.",
    "explanation": "“kein Auto nicht” → “kein Auto”. Standard German negates once: 'Ich habe kein Auto.'"
  },
  {
    "id": "m3-003",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Das ist nicht ein Problem.",
    "correct": "Das ist kein Problem.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-004",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Er nicht kommt heute.",
    "correct": "Er kommt heute nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "The finite verb must be in position 2 — 'nicht' cannot come before it in a main clause."
  },
  {
    "id": "m3-005",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Ich verstehe nicht die Frage.",
    "correct": "Ich verstehe die Frage nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“verstehe nicht die Frage” → “verstehe die Frage nicht”. 'Nicht' negating a definite object usually comes at the end of the sentence."
  },
  {
    "id": "m3-006",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Sie raucht mehr nicht.",
    "correct": "Sie raucht nicht mehr.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“mehr nicht” → “nicht mehr”. The fixed order is 'nicht mehr' (not anymore)."
  },
  {
    "id": "m3-007",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Wir haben nicht Angst.",
    "correct": "Wir haben keine Angst.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-008",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Das ist nicht eine gute Idee.",
    "correct": "Das ist keine gute Idee.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-009",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Ich trinke nicht Wasser.",
    "correct": "Ich trinke kein Wasser.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “kein”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-010",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Es gibt nicht eine Lösung.",
    "correct": "Es gibt keine Lösung.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-011",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Er hat nicht Geschwister.",
    "correct": "Er hat keine Geschwister.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-012",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Ich weiß nicht nichts davon.",
    "correct": "Ich weiß nichts davon.",
    "accept": [],
    "hint": "Double negative — 'nichts' already contains the negation.",
    "explanation": "“nicht nichts” → “nichts”. 'Nichts' is already negative — adding 'nicht' is wrong."
  },
  {
    "id": "m3-013",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Sie ist kein müde.",
    "correct": "Sie ist nicht müde.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein” → “nicht”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-014",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Das ist kein wichtig.",
    "correct": "Das ist nicht wichtig.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein” → “nicht”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-015",
    "mode": 3,
    "skill": "negation",
    "level": 1,
    "flawed": "Ich kann schwimmen nicht.",
    "correct": "Ich kann nicht schwimmen.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“schwimmen nicht” → “nicht schwimmen”. With a modal verb, 'nicht' comes before the infinitive it negates."
  },
  {
    "id": "m3-016",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Ich mag Kaffee kein.",
    "correct": "Ich mag Kaffee nicht.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein” → “nicht”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-017",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Wir nicht arbeiten heute.",
    "correct": "Wir arbeiten heute nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "The finite verb must be in position 2 — the sentence starts with the verb, then the subject."
  },
  {
    "id": "m3-018",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Du sprichst laut nicht.",
    "correct": "Du sprichst nicht laut.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“laut nicht” → “nicht laut”. 'Nicht' comes before the adverb it negates."
  },
  {
    "id": "m3-019",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Ich habe nicht Geld.",
    "correct": "Ich habe kein Geld.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “kein”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-020",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Das ist kein mein Auto.",
    "correct": "Das ist nicht mein Auto.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein mein Auto” → “nicht mein Auto”. Possessives ('mein', 'dein'...) are negated with 'nicht', not 'kein'."
  },
  {
    "id": "m3-021",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Sie hat nicht Zeit heute.",
    "correct": "Sie hat heute keine Zeit.",
    "accept": [
      "Sie hat keine Zeit heute."
    ],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht Zeit” → “keine Zeit”. Negate the noun with 'kein' — 'keine Zeit'."
  },
  {
    "id": "m3-022",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Es nicht regnet.",
    "correct": "Es regnet nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-023",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Ich nicht rauche.",
    "correct": "Ich rauche nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-024",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Du hast nicht Ahnung.",
    "correct": "Du hast keine Ahnung.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-025",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Er kommt aus Deutschland nicht.",
    "correct": "Er kommt nicht aus Deutschland.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“aus Deutschland nicht” → “nicht aus Deutschland”. 'Nicht' comes directly before the part it negates."
  },
  {
    "id": "m3-026",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Ich brauche nicht das.",
    "correct": "Ich brauche das nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-027",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Das nicht stimmt.",
    "correct": "Das stimmt nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-028",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Ich brauche nicht Hilfe.",
    "correct": "Ich brauche keine Hilfe.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-029",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Er hat nicht Glück.",
    "correct": "Er hat kein Glück.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “kein”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-030",
    "mode": 3,
    "skill": "negation",
    "level": 2,
    "flawed": "Sie ist kein zu Hause.",
    "correct": "Sie ist nicht zu Hause.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein” → “nicht”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-031",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Du verstehst nicht etwas.",
    "correct": "Du verstehst nichts.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht etwas” → “nichts”. Use 'nichts' (nothing) instead of 'nicht etwas'."
  },
  {
    "id": "m3-032",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Nicht Mensch weiß das.",
    "correct": "Kein Mensch weiß das.",
    "accept": [],
    "hint": "Look closely at “Nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“Nicht” → “Kein”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-033",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Ich esse nicht Fleisch.",
    "correct": "Ich esse kein Fleisch.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “kein”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-034",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Sie hat nicht Lust.",
    "correct": "Sie hat keine Lust.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-035",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Es gibt nicht eine Bäckerei hier.",
    "correct": "Es gibt keine Bäckerei hier.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-036",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Ich habe nicht Fragen.",
    "correct": "Ich habe keine Fragen.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-037",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Du machst nicht Fehler.",
    "correct": "Du machst keine Fehler.",
    "accept": [],
    "hint": "Look closely at “nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“nicht” → “keine”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-038",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Er nicht antwortet.",
    "correct": "Er antwortet nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-039",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Wir sehen nicht uns.",
    "correct": "Wir sehen uns nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“sehen nicht uns” → “sehen uns nicht”. Pronoun objects come before sentence-final 'nicht'."
  },
  {
    "id": "m3-040",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Sie will gehen nicht.",
    "correct": "Sie will nicht gehen.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-041",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Das ist kein schlecht.",
    "correct": "Das ist nicht schlecht.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein” → “nicht”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-042",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Ich arbeite schnell nicht.",
    "correct": "Ich arbeite nicht schnell.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-043",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Er versteht nicht das.",
    "correct": "Er versteht das nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-044",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Nicht Problem!",
    "correct": "Kein Problem!",
    "accept": [],
    "hint": "Look closely at “Nicht” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“Nicht” → “Kein”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-045",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Das kann kein wahr sein.",
    "correct": "Das kann nicht wahr sein.",
    "accept": [],
    "hint": "Look closely at “kein” — check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "“kein” → “nicht”. Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-046",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Ich schlafe gut nicht.",
    "correct": "Ich schlafe nicht gut.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  },
  {
    "id": "m3-047",
    "mode": 3,
    "skill": "negation",
    "level": 3,
    "flawed": "Mein Bruder nicht kommt morgen.",
    "correct": "Mein Bruder kommt morgen nicht.",
    "accept": [],
    "hint": "This is a negation issue: check the negation: 'kein' negates nouns, 'nicht' negates verbs/adjectives — and comes before the negated word.",
    "explanation": "Use 'kein' to negate a noun, 'nicht' for verbs, adjectives and adverbs. 'Nicht' sits before the word it negates."
  }
];

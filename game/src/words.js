// The Word Clinic — the clinic's dictionary and its six patients.
//
// The dictionary is the whole word list the ward knows: every word below was
// checked by hand, one deletion at a time. A word is in here only if it is a
// common English word AND every word it can shrink to is also in here (or it
// is a terminal word, which ends the round as "stabilised"). No word in the
// list dead-ends unfairly: from any word of 2+ letters there is always at
// least one valid removal, or the word is marked terminal on purpose.
//
// Patients: six words that arrive too long. Each has an owner (the witness),
// a complaint, and a discharge line for when it shrinks to a single letter.

export const WORDS = [
  // Patient 1 — PLANTS (25)
  "A", "AN", "ANT", "ANTS", "AS", "AT", "LA", "LAN", "LAS", "LAT", "LATS",
  "PA", "PAN", "PANS", "PANT", "PANTS", "PAS", "PAT", "PATS", "PLAN",
  "PLANS", "PLANT", "PLANTS", "PLAT", "PLATS",
  // Patient 2 — STREAM (14 new)
  "AM", "E", "M", "SEA", "SEAM", "STEAM", "STEM", "STREAM", "T", "TA",
  "TAM", "TE", "TEA", "TEAM",
  // Patient 3 — CLOUDS (12 new)
  "CLOD", "CLODS", "CLOUD", "CLOUDS", "COD", "CODS", "COS", "LOUD", "O",
  "OS", "OUD", "S",
  // Patient 4 — BRIDGE (13 new)
  "B", "BI", "BID", "BIDE", "BRIDE", "BRIDGE", "BRIE", "D", "I", "ID",
  "RID", "RIDE", "RIDGE",
  // Patient 5 — CASTLE (7 new)
  "ATE", "CASE", "CAST", "CASTE", "CASTLE", "CAT", "CATE",
  // Patient 6 — SPRINT (13 new)
  "IN", "IT", "N", "PI", "PIN", "PINT", "PIT", "PRINT", "SI", "SIT",
  "SPIT", "SPRINT", "SPRIT",
];

export const WORD_SET = new Set(WORDS);

// Words whose only honest fate is to stop here: no deletion of theirs is a
// word in this dictionary. Reaching one ends the round as "stabilised"
// (partial credit) instead of a discharge.
export const TERMINAL = new Set(["BRIE", "CASE", "COD", "OUD", "SEA", "STEM"]);

export const PATIENTS = [
  {
    word: "PLANTS",
    owner: "Mr. Plante",
    complaint: "admitted with acute verbosity — six letters where one would do.",
    discharge: "Discharged: A — the smallest word in English. He never needed the other five letters.",
  },
  {
    word: "STREAM",
    owner: "Ms. Stream",
    complaint: "came in overflowing — six letters and rising.",
    discharge: "Discharged: a single letter, still flowing. Nurse Vera: 'She was mostly water anyway.'",
  },
  {
    word: "CLOUDS",
    owner: "Mr. Clouds",
    complaint: "heavy with rain and six letters of gloom.",
    discharge: "Discharged: one letter, clear skies. The rain was just the extra letters leaving.",
  },
  {
    word: "BRIDGE",
    owner: "Ms. Bridge",
    complaint: "spanning too far — six letters across a one-letter gap.",
    discharge: "Discharged: a single letter, still holding both banks. The span was never the point.",
  },
  {
    word: "CASTLE",
    owner: "Mr. Castle",
    complaint: "fortified with extra stone — six letters behind thick walls.",
    discharge: "Discharged: one letter, no walls left. Turns out the castle was mostly moat.",
  },
  {
    word: "SPRINT",
    owner: "Ms. Sprint",
    complaint: "running out of breath — six letters at full speed.",
    discharge: "Discharged: one letter, still first past the post. Speed was never about length.",
  },
];

export const NURSE = "Nurse Vera";

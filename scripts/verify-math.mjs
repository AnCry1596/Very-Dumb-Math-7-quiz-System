import katex from "katex";
import { QUESTIONS_PART_1 } from "./data/questions-part1.mjs";
import { QUESTIONS_PART_2 } from "./data/questions-part2.mjs";
import { QUESTIONS_VIETJACK_CK1 } from "./data/questions-vietjack-ck1.mjs";
import { QUESTIONS_DE_ON_TAP_01_05 } from "./data/questions-de-on-tap-01-05.mjs";
import { QUESTIONS_DE_ON_TAP_06_10 } from "./data/questions-de-on-tap-06-10.mjs";
import { THEORY_NOTES } from "./data/theory.mjs";

const all = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_VIETJACK_CK1,
  ...QUESTIONS_DE_ON_TAP_01_05,
  ...QUESTIONS_DE_ON_TAP_06_10
];
const errors = [];

const TOPICS = ["quick_solve", "find_x", "percent", "rounding", "triangle", "advanced"];

function checkKatexInText(text, label) {
  const regex = /\$([^$]+)\$/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    try {
      katex.renderToString(match[1], { throwOnError: true, strict: false });
    } catch (e) {
      errors.push(`${label}: invalid KaTeX "$${match[1]}$" -> ${e.message}`);
    }
  }
}

// 1. Check structural integrity and KaTeX validity of all 96 questions
const counts = {};
for (const t of TOPICS) counts[t] = { mcq: 0, fill: 0 };

all.forEach((q, idx) => {
  const tag = `Q#${idx + 1} (${q.topic}/${q.type})`;
  if (!TOPICS.includes(q.topic)) errors.push(`${tag}: invalid topic`);
  if (!["mcq", "fill"].includes(q.type)) errors.push(`${tag}: invalid type`);
  counts[q.topic][q.type]++;

  if (!q.prompt || q.prompt.length < 10) errors.push(`${tag}: prompt too short`);
  if (!q.explanation || q.explanation.length < 10) errors.push(`${tag}: explanation too short`);
  if (!q.source) errors.push(`${tag}: missing source`);

  checkKatexInText(q.prompt, `${tag} prompt`);
  checkKatexInText(q.explanation, `${tag} explanation`);

  if (q.type === "mcq") {
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`${tag}: must have 4 options`);
    } else {
      const unique = new Set(q.options.map((o) => o.trim()));
      if (unique.size !== 4) errors.push(`${tag}: duplicate options`);
      q.options.forEach((o, i) => checkKatexInText(o, `${tag} opt[${i}]`));
    }
    if (typeof q.correct_option !== "number" || q.correct_option < 0 || q.correct_option > 3) {
      errors.push(`${tag}: invalid correct_option`);
    }
  } else {
    if (!Array.isArray(q.correct_answers) || q.correct_answers.length === 0) {
      errors.push(`${tag}: missing correct_answers`);
    }
  }
});

// 2. Check theory notes KaTeX & topic coverage
if (THEORY_NOTES.length !== 6) errors.push(`Expected 6 theory notes, got ${THEORY_NOTES.length}`);
for (const note of THEORY_NOTES) {
  checkKatexInText(note.summary, `Theory(${note.topic}) summary`);
  checkKatexInText(note.example_problem, `Theory(${note.topic}) example_problem`);
  checkKatexInText(note.example_solution, `Theory(${note.topic}) example_solution`);
  checkKatexInText(note.tips, `Theory(${note.topic}) tips`);
  for (const f of note.formulas) {
    checkKatexInText(f.formula, `Theory(${note.topic}) formula ${f.label}`);
    checkKatexInText(f.note, `Theory(${note.topic}) note ${f.label}`);
  }
}

// 3. Programmatic arithmetic spot checks on key calculations
const checks = [
  ["Q1 quick_solve", -3 / 5 + 7 / 15 - 2 / 5 + 8 / 15, 0],
  ["Q2 quick_solve", (5 / 9) * (-3 / 11) + (5 / 9) * (-8 / 11) + 23 / 9, 2],
  ["Q3 quick_solve", (2 ** 7 * 9 ** 3) / (6 ** 5 * 8 ** 2), 3 / 16],
  ["Q5 quick_solve", (-0.5) ** 2 + Math.sqrt(25) - Math.abs(-3.25) + 1, 3],
  ["Q6 quick_solve", 12.7 * -5.4 + 12.7 * -4.6 + 140, 13],
  ["Q7 quick_solve", (4 ** 5 * 9 ** 4 - 2 * 6 ** 9) / (2 ** 10 * 3 ** 8 + 6 ** 8 * 20), -1 / 3],
  ["Q10 quick_solve", (15 ** 3 + 5 * 15 ** 2 - 5 ** 3) / (18 ** 3 + 6 * 18 ** 2 - 6 ** 3), 125 / 216],
  ["Fill2 quick_solve", (8 ** 3 * 9 ** 3) / (6 ** 4 * 4 ** 2), 18],
  ["Fill3 quick_solve", 3.75 * -7.2 + 3.75 * -2.8 + 45, 7.5],
  ["Fill4 quick_solve", Math.sqrt(81) - (-0.5) ** 3 * 8 + 3.5 - 1, 12.5],
  ["Percent5 double discount", 8000000 * 0.9 * 0.95, 6840000],
  ["PercentFill1", 280000 * 0.85, 238000],
  ["PercentFill2", 490000 / 0.7, 700000],
  ["PercentFill3", 80000000 * 0.055, 4400000],
  ["PercentFill4", 660000 / 1.1, 600000],
  ["Adv4 dãy tỉ số", 4 * 2 ** 2 - 9 * 2 ** 2 + 2 * (5 * 2) ** 2, 180],
  ["Adv10 sum 2^k", Array.from({ length: 11 }, (_, i) => 2 ** i).reduce((a, b) => a + b, 0), 2047],
  ["AdvFill2", 2 * 11 + 3 * 17 - 23, 50],
  ["AdvFill3 telescoping", Array.from({ length: 18 }, (_, i) => 1 / ((i + 2) * (i + 3))).reduce((a, b) => a + b, 0), 9 / 20],
  ["VJ1 B1a", (3 / 2) ** 2 * (8 / 9) - (5 / 7) / (10 / 21), 1 / 2],
  ["VJ1 B1b", Math.sqrt(9 / 16) * (5 / 7) + (3 / 4) * (9 / 7) - (1 / 2) ** 2 * 3, 3 / 4],
  ["VJ1 C18 saving", (5.6 / 0.35) * 0.15, 2.4],
  ["VJ1 B3 sum 2026", 337 * (7 + 1 + 4 + 2 + 8 + 5) + (7 + 1 + 4 + 2), 9113],
  ["VJ2 B1a", (Math.sqrt(64) / 5) / (4 / 3) + (7 / 5) / (4 / 3), 9 / 4],
  ["VJ2 B1b", 3 / 4 - 9 * (-1 / 3 + 7 / 6) ** 2, -11 / 2],
  ["VJ2 B1c", Math.sqrt(4 / 9) * 1.5 - (2 / 5) / (0.5 - 0.25), -3 / 5],
  ["VJ2 B5 bounce", 16 + 16 * (2 - 1 / 256), 767 / 16],
  ["VJ3 B1a", ((-5) ** 3 * 2 ** 3) / (10 ** 2 * 5), -2],
  ["VJ3 B1b", 7 * (1 / 3) ** 2 + (1 / 9) * Math.sqrt(81) - 1, 7 / 9],
  ["VJ3 B1c", (-1 / 2) ** 3 - (5 / 13) * (13 / 7) + Math.sqrt(9 / 64) + 19 / 7, 9 / 4],
  ["VJ3 B3c extra students", (160 * (144 / 360)) / 0.32 - 160, 40],
  ["DOT01 B1b", (1 / 2) ** 2 + (3 / 4) / (3 / 2) - 1, -1 / 4],
  ["DOT01 B5", (2 * 85000 + 60000) * 0.85, 195500],
  ["DOT02 B1b", 2 / 3 - (1 / 3) * (-3 / 2) ** 2, -1 / 12],
  ["DOT02 B5", ((42 * 2.5) / 35 - 2.5) * 60, 30],
  ["DOT03 B1b", (-2 / 3) ** 3 * (9 / 4) + 1 / 3, -1 / 3],
  ["DOT03 B5", 12.5 * (12.5 * 4 / 5) * (3 / 4), 93.75],
  ["DOT04 B1d", (3 / 8) * (19 + 1 / 3 - (33 + 1 / 3)), -21 / 4],
  ["DOT04 B5", 50 * 1.06 * (3 / 5), 31.8],
  ["DOT05 B1b", 1 / 2 - (3 / 4 - (1 / 2) ** 3) * 2, -3 / 4],
  ["DOT05 B5", (2 * 1.5 * 1.2 * (3 / 4)) / 0.45, 6],
  ["DOT06 B1b", (2 / 5) ** 2 * (25 / 8) - (1 / 2) / (-1 / 4), 5 / 2],
  ["DOT06 B5", 90 * 32000 + 30 * 32000 * 0.8 - 120 * 25000, 648000],
  ["DOT07 B1b", (-1 / 2) ** 3 * 16 + 5 / 6 - 1 / 3, -3 / 2],
  ["DOT07 B5", 40 - 15 - 25 * 0.6, 10],
  ["DOT08 B1b", (2 ** 10 / 2 ** 7) * (1 / 4) ** 2 - 3 / 8, 1 / 8],
  ["DOT08 B5", (120 / 60 + 60 / 50 - 3) * 60, 12],
  ["DOT09 B1d", (19 / 25) * (8 / 3 - 2 / 3) + (6 / 25) * 2, 2],
  ["DOT09 B5", 250000 * 0.9 * 0.9, 202500],
  ["DOT10 B1b", (1 - 1 / 4) ** 2 / (9 / 8) + 1 / 2, 1],
  ["DOT10 B5", 400000 * 0.65 * 0.75, 195000]
];

for (const [name, actual, expected] of checks) {
  if (Math.abs(actual - expected) > 1e-9) {
    errors.push(`Arithmetic mismatch in ${name}: got ${actual}, expected ${expected}`);
  }
}

console.log("Question counts by topic:", counts);
console.log(`Total questions: ${all.length} (MCQ: ${all.filter((q) => q.type === "mcq").length}, Fill: ${all.filter((q) => q.type === "fill").length})`);

if (errors.length > 0) {
  console.error("VERIFICATION FAILED:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}

console.log(`ALL ${all.length} QUESTIONS & ${THEORY_NOTES.length} THEORY MODULES VERIFIED SUCCESSFULLY (0 KaTeX errors, 0 arithmetic mismatches).`);

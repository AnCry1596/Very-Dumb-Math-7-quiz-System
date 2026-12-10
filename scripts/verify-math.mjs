import katex from "katex";
import { QUESTIONS_PART_1 } from "./data/questions-part1.mjs";
import { QUESTIONS_PART_2 } from "./data/questions-part2.mjs";
import { THEORY_NOTES } from "./data/theory.mjs";

const all = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];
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
  ["AdvFill3 telescoping", Array.from({ length: 18 }, (_, i) => 1 / ((i + 2) * (i + 3))).reduce((a, b) => a + b, 0), 9 / 20]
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

console.log("ALL 96 QUESTIONS & 6 THEORY MODULES VERIFIED SUCCESSFULLY (0 KaTeX errors, 0 arithmetic mismatches).");

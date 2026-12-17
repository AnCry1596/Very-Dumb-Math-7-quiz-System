import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { QUESTIONS_PART_1 } from "./data/questions-part1.mjs";
import { QUESTIONS_PART_2 } from "./data/questions-part2.mjs";
import { QUESTIONS_VIETJACK_CK1 } from "./data/questions-vietjack-ck1.mjs";
import { QUESTIONS_DE_ON_TAP_01_05 } from "./data/questions-de-on-tap-01-05.mjs";
import { QUESTIONS_DE_ON_TAP_06_10 } from "./data/questions-de-on-tap-06-10.mjs";
import { QUESTIONS_MATHX_10DE } from "./data/questions-mathx-10de.mjs";
import { QUESTIONS_KNTT_PDFS } from "./data/questions-kntt-de11-and-bo10.mjs";
import { THEORY_NOTES } from "./data/theory.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

// Deterministic option rotation so stored MCQ correct answers distribute evenly across A/B/C/D
function distributeOptions(questions, offset = 0) {
  return questions.map((q, idx) => {
    if (q.type !== "mcq" || !Array.isArray(q.options)) return q;
    const shift = ((idx + offset) * 3 + 1) % 4;
    const rotated = q.options.map((_, i) => q.options[(i - shift + 4) % 4]);
    const newCorrect = (q.correct_option + shift) % 4;
    return {
      ...q,
      options: rotated,
      correct_option: newCorrect
    };
  });
}

function sqlStr(val) {
  if (val === null || val === undefined) return "NULL";
  return `'${String(val).replace(/'/g, "''")}'`;
}

function buildInsertStatement(q) {
  return (
    `INSERT INTO questions (type, topic, difficulty, source, year, prompt, diagram_svg, options_json, correct_option, correct_answers_json, answer_unit, explanation, active) VALUES (` +
    `${sqlStr(q.type)}, ${sqlStr(q.topic)}, ${sqlStr(q.difficulty)}, ${sqlStr(q.source)}, ${sqlStr(q.year)}, ` +
    `${sqlStr(q.prompt)}, ${sqlStr(q.diagram_svg ?? null)}, ` +
    `${q.options ? sqlStr(JSON.stringify(q.options)) : "NULL"}, ` +
    `${q.correct_option !== undefined && q.correct_option !== null ? q.correct_option : "NULL"}, ` +
    `${q.correct_answers ? sqlStr(JSON.stringify(q.correct_answers)) : "NULL"}, ` +
    `${sqlStr(q.answer_unit ?? "")}, ${sqlStr(q.explanation)}, 1);`
  );
}

const baseQuestions = distributeOptions([...QUESTIONS_PART_1, ...QUESTIONS_PART_2]);

const sqlLines = [
  "-- Seed verified Vietnam Grade 7 Math (2024-2027) questions and theory notes",
  "DELETE FROM questions;",
  "DELETE FROM theory_notes;"
];

for (const q of baseQuestions) {
  sqlLines.push(buildInsertStatement(q));
}

for (const t of THEORY_NOTES) {
  sqlLines.push(
    `INSERT INTO theory_notes (topic, title, summary, formulas_json, example_problem, example_solution, tips, sort_order) VALUES (` +
      `${sqlStr(t.topic)}, ${sqlStr(t.title)}, ${sqlStr(t.summary)}, ${sqlStr(JSON.stringify(t.formulas))}, ` +
      `${sqlStr(t.example_problem)}, ${sqlStr(t.example_solution)}, ${sqlStr(t.tips)}, ${t.sort_order});`
  );
}

const sqlPath = path.join(rootDir, "migrations", "0002_seed.sql");
fs.writeFileSync(sqlPath, sqlLines.join("\n") + "\n", "utf8");

// Additive migration for the 3 VietJack CK1 Grade 7 source PDFs (non-destructive!)
const vietjackQuestions = distributeOptions(QUESTIONS_VIETJACK_CK1, 2);
const mig3Lines = [
  "-- Additive seed: 45 verified questions from Đề thi Cuối kì 1 Toán 7 (Đề số 1, 2, 3 - VietJack)"
];
for (const q of vietjackQuestions) {
  mig3Lines.push(buildInsertStatement(q));
}
const mig3Path = path.join(rootDir, "migrations", "0003_vietjack_ck1_sources.sql");
fs.writeFileSync(mig3Path, mig3Lines.join("\n") + "\n", "utf8");

// Additive migration for De_on_tap_So_01..10.docx (2026-2027) (non-destructive!)
const deOnTapQuestions = distributeOptions(
  [...QUESTIONS_DE_ON_TAP_01_05, ...QUESTIONS_DE_ON_TAP_06_10],
  3
);
const mig4Lines = [
  "-- Additive seed: verified questions from De_on_tap_So_01.docx .. De_on_tap_So_10.docx (2026-2027)"
];
for (const q of deOnTapQuestions) {
  mig4Lines.push(buildInsertStatement(q));
}
const mig4Path = path.join(rootDir, "migrations", "0004_de_on_tap_01_10.sql");
fs.writeFileSync(mig4Path, mig4Lines.join("\n") + "\n", "utf8");

// Additive migration for MathX 10 Đề + Đề 11 KNTT + Bộ 10 Đề KNTT PDFs (non-destructive!)
const pdfSourceQuestions = distributeOptions(
  [...QUESTIONS_MATHX_10DE, ...QUESTIONS_KNTT_PDFS],
  1
);
const mig5Lines = [
  "-- Additive seed: verified questions from 10 Đề thi HK1 Toán 7 (MathX), Đề 11 KNTT, and Bộ 10 Đề HK1 Toán 7 KNTT"
];
for (const q of pdfSourceQuestions) {
  mig5Lines.push(buildInsertStatement(q));
}
const mig5Path = path.join(rootDir, "migrations", "0005_pdf_sources_kntt_mathx.sql");
fs.writeFileSync(mig5Path, mig5Lines.join("\n") + "\n", "utf8");

console.log(
  `Generated ${sqlPath} (${baseQuestions.length} base), ${mig3Path} (${vietjackQuestions.length} VietJack), ${mig4Path} (${deOnTapQuestions.length} De_on_tap_01..10), and ${mig5Path} (${pdfSourceQuestions.length} MathX+KNTT PDFs).`
);

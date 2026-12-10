import type {
  AttemptResult,
  AttemptSummary,
  DifficultyLevel,
  FormulaItem,
  GradedQuestionResult,
  PoolStats,
  QuestionRecord,
  QuestionType,
  TheoryNote,
  TopicKey,
  TopicScoreBreakdown
} from "../shared/types";
import { TOPICS } from "../shared/topics";

interface QuestionRow {
  id: number;
  type: QuestionType;
  topic: TopicKey;
  difficulty: DifficultyLevel;
  source: string;
  year: string;
  prompt: string;
  diagram_svg: string | null;
  options_json: string | null;
  correct_option: number | null;
  correct_answers_json: string | null;
  answer_unit: string | null;
  explanation: string;
  active: number;
  created_at: string;
  updated_at: string;
}

interface TheoryRow {
  id: number;
  topic: TopicKey;
  title: string;
  summary: string;
  formulas_json: string;
  example_problem: string;
  example_solution: string;
  tips: string;
  sort_order: number;
  updated_at: string;
}

interface AttemptRow {
  id: string;
  student_name: string;
  started_at: string;
  submitted_at: string;
  duration_seconds: number;
  total_questions: number;
  score_total: number;
  score_mcq: number;
  mcq_total: number;
  score_fill: number;
  fill_total: number;
  score_ten: number;
  breakdown_json: string;
  answers_json: string;
}

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function mapQuestionRow(row: QuestionRow): QuestionRecord {
  return {
    id: row.id,
    type: row.type,
    topic: row.topic,
    difficulty: row.difficulty,
    source: row.source,
    year: row.year,
    prompt: row.prompt,
    diagram_svg: row.diagram_svg,
    options: row.options_json ? safeParseJson<string[] | null>(row.options_json, null) : null,
    correct_option: row.correct_option,
    correct_answers: row.correct_answers_json
      ? safeParseJson<string[] | null>(row.correct_answers_json, null)
      : null,
    answer_unit: row.answer_unit ?? "",
    explanation: row.explanation,
    active: row.active === 1,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

export function mapTheoryRow(row: TheoryRow): TheoryNote {
  return {
    id: row.id,
    topic: row.topic,
    title: row.title,
    summary: row.summary,
    formulas: safeParseJson<FormulaItem[]>(row.formulas_json, []),
    example_problem: row.example_problem,
    example_solution: row.example_solution,
    tips: row.tips,
    sort_order: row.sort_order,
    updated_at: row.updated_at
  };
}

export function mapAttemptSummary(row: AttemptRow): AttemptSummary {
  return {
    id: row.id,
    student_name: row.student_name,
    started_at: row.started_at,
    submitted_at: row.submitted_at,
    duration_seconds: row.duration_seconds,
    total_questions: row.total_questions,
    score_total: row.score_total,
    score_mcq: row.score_mcq,
    mcq_total: row.mcq_total,
    score_fill: row.score_fill,
    fill_total: row.fill_total,
    score_ten: row.score_ten,
    breakdown: safeParseJson<TopicScoreBreakdown[]>(row.breakdown_json, [])
  };
}

export function mapAttemptDetail(row: AttemptRow): AttemptResult {
  return {
    ...mapAttemptSummary(row),
    results: safeParseJson<GradedQuestionResult[]>(row.answers_json, [])
  };
}

export async function getActiveQuestions(db: D1Database): Promise<QuestionRecord[]> {
  const { results } = await db
    .prepare("SELECT * FROM questions WHERE active = 1 ORDER BY id ASC")
    .all<QuestionRow>();
  return results.map(mapQuestionRow);
}

export async function getPoolStats(db: D1Database): Promise<PoolStats> {
  const { results } = await db
    .prepare(
      "SELECT topic, type, COUNT(*) as cnt FROM questions WHERE active = 1 GROUP BY topic, type"
    )
    .all<{ topic: TopicKey; type: QuestionType; cnt: number }>();

  const byTopic = {} as PoolStats["by_topic"];
  for (const t of TOPICS) {
    byTopic[t.key] = { mcq: 0, fill: 0, total: 0 };
  }

  let mcqActive = 0;
  let fillActive = 0;

  for (const row of results) {
    const bucket = byTopic[row.topic];
    if (!bucket) continue;
    if (row.type === "mcq") {
      bucket.mcq = row.cnt;
      mcqActive += row.cnt;
    } else {
      bucket.fill = row.cnt;
      fillActive += row.cnt;
    }
    bucket.total = bucket.mcq + bucket.fill;
  }

  return {
    total_active: mcqActive + fillActive,
    mcq_active: mcqActive,
    fill_active: fillActive,
    by_topic: byTopic
  };
}

export async function getAllTheoryNotes(db: D1Database): Promise<TheoryNote[]> {
  const { results } = await db
    .prepare("SELECT * FROM theory_notes ORDER BY sort_order ASC, id ASC")
    .all<TheoryRow>();
  return results.map(mapTheoryRow);
}

export async function getQuestionsByIds(
  db: D1Database,
  ids: number[]
): Promise<Map<number, QuestionRecord>> {
  const map = new Map<number, QuestionRecord>();
  if (ids.length === 0) return map;
  const placeholders = ids.map(() => "?").join(", ");
  const { results } = await db
    .prepare(`SELECT * FROM questions WHERE id IN (${placeholders})`)
    .bind(...ids)
    .all<QuestionRow>();
  for (const row of results) {
    map.set(row.id, mapQuestionRow(row));
  }
  return map;
}

export async function getSetting(db: D1Database, key: string): Promise<string | null> {
  const row = await db
    .prepare("SELECT value FROM settings WHERE key = ?")
    .bind(key)
    .first<{ value: string }>();
  return row ? row.value : null;
}

export async function setSetting(db: D1Database, key: string, value: string): Promise<void> {
  await db
    .prepare(
      "INSERT INTO settings (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
    )
    .bind(key, value)
    .run();
}

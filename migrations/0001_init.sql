-- Math7 Vietnam Grade 7 Exercise App Schema

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL CHECK (type IN ('mcq', 'fill')),
  topic TEXT NOT NULL CHECK (topic IN ('quick_solve', 'find_x', 'percent', 'rounding', 'triangle', 'advanced')),
  difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('basic', 'medium', 'advanced')),
  source TEXT NOT NULL DEFAULT 'Đề luyện Toán 7 (2024-2027)',
  year TEXT NOT NULL DEFAULT '2025-2026',
  prompt TEXT NOT NULL,
  diagram_svg TEXT,
  options_json TEXT,
  correct_option INTEGER,
  correct_answers_json TEXT,
  answer_unit TEXT DEFAULT '',
  explanation TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_questions_type_active ON questions(type, active);
CREATE INDEX IF NOT EXISTS idx_questions_topic_active ON questions(topic, active);

CREATE TABLE IF NOT EXISTS theory_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic TEXT NOT NULL UNIQUE CHECK (topic IN ('quick_solve', 'find_x', 'percent', 'rounding', 'triangle', 'advanced')),
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  formulas_json TEXT NOT NULL,
  example_problem TEXT NOT NULL,
  example_solution TEXT NOT NULL,
  tips TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  started_at TEXT NOT NULL,
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  total_questions INTEGER NOT NULL DEFAULT 30,
  score_total INTEGER NOT NULL DEFAULT 0,
  score_mcq INTEGER NOT NULL DEFAULT 0,
  mcq_total INTEGER NOT NULL DEFAULT 25,
  score_fill INTEGER NOT NULL DEFAULT 0,
  fill_total INTEGER NOT NULL DEFAULT 5,
  score_ten REAL NOT NULL DEFAULT 0,
  breakdown_json TEXT NOT NULL,
  answers_json TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_attempts_submitted ON attempts(submitted_at DESC);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

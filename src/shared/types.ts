export type TopicKey =
  | "quick_solve"
  | "find_x"
  | "percent"
  | "rounding"
  | "triangle"
  | "advanced";

export type QuestionType = "mcq" | "fill";
export type DifficultyLevel = "basic" | "medium" | "advanced";

export interface TopicMeta {
  key: TopicKey;
  label: string;
  shortLabel: string;
  englishHint: string;
  description: string;
  tintVar: string;
}

export interface QuestionRecord {
  id: number;
  type: QuestionType;
  topic: TopicKey;
  difficulty: DifficultyLevel;
  source: string;
  year: string;
  prompt: string;
  diagram_svg: string | null;
  options: string[] | null;
  correct_option: number | null;
  correct_answers: string[] | null;
  answer_unit: string;
  explanation: string;
  active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface QuizQuestionPublic {
  id: number;
  order: number;
  type: QuestionType;
  topic: TopicKey;
  difficulty: DifficultyLevel;
  source: string;
  year: string;
  prompt: string;
  diagram_svg: string | null;
  options?: string[];
  option_map?: number[];
  answer_unit?: string;
}

export interface PublicExamSettings {
  allow_theory_during_quiz: boolean;
}

export interface QuizSessionPayload {
  quiz_token: string;
  student_name: string;
  started_at: string;
  time_limit_seconds: number;
  allow_theory_during_quiz: boolean;
  mcq_count: number;
  fill_count: number;
  questions: QuizQuestionPublic[];
}

export interface FormulaItem {
  label: string;
  formula: string;
  note: string;
}

export interface TheoryNote {
  id: number;
  topic: TopicKey;
  title: string;
  summary: string;
  formulas: FormulaItem[];
  example_problem: string;
  example_solution: string;
  tips: string;
  sort_order: number;
  updated_at?: string;
}

export interface SubmitAnswerInput {
  question_id: number;
  type: QuestionType;
  selected_option?: number | null;
  option_map?: number[];
  fill_answer?: string;
}

export interface GradedQuestionResult {
  question_id: number;
  order: number;
  type: QuestionType;
  topic: TopicKey;
  difficulty: DifficultyLevel;
  source: string;
  year: string;
  prompt: string;
  diagram_svg: string | null;
  options: string[] | null;
  correct_option: number | null;
  selected_option: number | null;
  correct_answers: string[] | null;
  student_fill: string | null;
  answer_unit: string;
  is_correct: boolean;
  explanation: string;
}

export interface TopicScoreBreakdown {
  topic: TopicKey;
  correct: number;
  total: number;
}

export interface AttemptResult {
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
  breakdown: TopicScoreBreakdown[];
  results: GradedQuestionResult[];
}

export interface AttemptSummary {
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
  breakdown: TopicScoreBreakdown[];
}

export interface PoolStats {
  total_active: number;
  mcq_active: number;
  fill_active: number;
  by_topic: Record<TopicKey, { mcq: number; fill: number; total: number }>;
}

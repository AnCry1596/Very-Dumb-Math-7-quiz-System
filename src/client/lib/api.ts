import type {
  AttemptResult,
  AttemptSummary,
  DifficultyLevel,
  FormulaItem,
  PoolStats,
  PublicExamSettings,
  QuestionRecord,
  QuestionType,
  QuizSessionPayload,
  SubmitAnswerInput,
  TheoryNote,
  TopicKey
} from "../../shared/types";

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "same-origin",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    }
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Yêu cầu thất bại (${res.status})`);
  }
  return data;
}

export const api = {
  getPoolStats: () => apiFetch<PoolStats>("/api/pool/stats"),

  getPublicSettings: () => apiFetch<PublicExamSettings>("/api/settings/public"),

  getTheory: () => apiFetch<{ notes: TheoryNote[] }>("/api/theory"),

  generateQuiz: (studentName: string, disableTheory = false) =>
    apiFetch<QuizSessionPayload>("/api/quiz/generate", {
      method: "POST",
      body: JSON.stringify({ student_name: studentName, disable_theory: disableTheory })
    }),

  submitQuiz: (payload: {
    student_name: string;
    started_at: string;
    duration_seconds: number;
    answers: SubmitAnswerInput[];
  }) =>
    apiFetch<AttemptResult>("/api/quiz/submit", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  getRecentAttempts: (studentName?: string) => {
    const qs = studentName ? `?name=${encodeURIComponent(studentName)}` : "";
    return apiFetch<{ attempts: AttemptSummary[] }>(`/api/attempts/recent${qs}`);
  },

  getAttemptById: (id: string) =>
    apiFetch<AttemptResult>(`/api/attempts/${encodeURIComponent(id)}`),

  // Admin endpoints
  adminMe: () => apiFetch<{ authenticated: boolean }>("/api/admin/me"),

  adminLogin: (passcode: string) =>
    apiFetch<{ authenticated: boolean }>("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ passcode })
    }),

  adminLogout: () =>
    apiFetch<{ authenticated: boolean }>("/api/admin/logout", {
      method: "POST"
    }),

  adminChangePasscode: (newPasscode: string) =>
    apiFetch<{ ok: boolean }>("/api/admin/passcode", {
      method: "POST",
      body: JSON.stringify({ new_passcode: newPasscode })
    }),

  adminUpdateSettings: (payload: PublicExamSettings) =>
    apiFetch<PublicExamSettings>("/api/admin/settings", {
      method: "PUT",
      body: JSON.stringify(payload)
    }),

  adminListQuestions: (filters: {
    topic?: string;
    type?: string;
    difficulty?: string;
    active?: string;
    q?: string;
  }) => {
    const params = new URLSearchParams();
    if (filters.topic && filters.topic !== "all") params.set("topic", filters.topic);
    if (filters.type && filters.type !== "all") params.set("type", filters.type);
    if (filters.difficulty && filters.difficulty !== "all") params.set("difficulty", filters.difficulty);
    if (filters.active && filters.active !== "all") params.set("active", filters.active);
    if (filters.q) params.set("q", filters.q);
    const qs = params.toString();
    return apiFetch<{ questions: QuestionRecord[] }>(
      `/api/admin/questions${qs ? `?${qs}` : ""}`
    );
  },

  adminCreateQuestion: (payload: {
    type: QuestionType;
    topic: TopicKey;
    difficulty: DifficultyLevel;
    source: string;
    year: string;
    prompt: string;
    diagram_svg?: string | null;
    options?: string[] | null;
    correct_option?: number | null;
    correct_answers?: string[] | null;
    answer_unit?: string;
    explanation: string;
    active?: boolean;
  }) =>
    apiFetch<{ question: QuestionRecord }>("/api/admin/questions", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  adminUpdateQuestion: (
    id: number,
    payload: {
      type: QuestionType;
      topic: TopicKey;
      difficulty: DifficultyLevel;
      source: string;
      year: string;
      prompt: string;
      diagram_svg?: string | null;
      options?: string[] | null;
      correct_option?: number | null;
      correct_answers?: string[] | null;
      answer_unit?: string;
      explanation: string;
      active: boolean;
    }
  ) =>
    apiFetch<{ question: QuestionRecord }>(`/api/admin/questions/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    }),

  adminToggleQuestion: (id: number) =>
    apiFetch<{ question: QuestionRecord }>(`/api/admin/questions/${id}/toggle`, {
      method: "PATCH"
    }),

  adminDeleteQuestion: (id: number) =>
    apiFetch<{ deleted: number }>(`/api/admin/questions/${id}`, {
      method: "DELETE"
    }),

  adminUpdateTheory: (
    topic: TopicKey,
    payload: {
      title: string;
      summary: string;
      formulas: FormulaItem[];
      example_problem: string;
      example_solution: string;
      tips: string;
    }
  ) =>
    apiFetch<{ note: TheoryNote }>(`/api/admin/theory/${topic}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    }),

  adminListAttempts: () =>
    apiFetch<{ attempts: AttemptSummary[] }>("/api/admin/attempts"),

  adminDeleteAttempt: (id: string) =>
    apiFetch<{ deleted: string }>(`/api/admin/attempts/${encodeURIComponent(id)}`, {
      method: "DELETE"
    })
};

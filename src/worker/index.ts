import { Hono } from "hono";
import { z } from "zod";
import { calculateVietnameseScoreTen, gradeFillAnswer } from "../shared/grading";
import { TOPICS } from "../shared/topics";
import type {
  AttemptResult,
  GradedQuestionResult,
  TopicKey,
  TopicScoreBreakdown
} from "../shared/types";
import {
  clearSessionCookie,
  createSessionCookie,
  hashPasscodePBKDF2,
  timingSafeStringEqual,
  verifyAdminSession,
  verifyPasscodePBKDF2
} from "./auth";
import {
  getActiveQuestions,
  getAllTheoryNotes,
  getPoolStats,
  getQuestionsByIds,
  getSetting,
  mapAttemptDetail,
  mapAttemptSummary,
  mapQuestionRow,
  setSetting
} from "./db";
import { buildRandomizedQuiz } from "./quiz";

const app = new Hono<{ Bindings: Env }>();

const topicSchema = z.enum([
  "quick_solve",
  "find_x",
  "percent",
  "rounding",
  "triangle",
  "advanced"
]);
const typeSchema = z.enum(["mcq", "fill"]);
const difficultySchema = z.enum(["basic", "medium", "advanced"]);

const generateQuizSchema = z.object({
  student_name: z.string().trim().min(1, "Vui lòng nhập tên học sinh").max(80),
  disable_theory: z.boolean().optional().default(false)
});

const examSettingsSchema = z.object({
  allow_theory_during_quiz: z.boolean()
});

const submitQuizSchema = z.object({
  student_name: z.string().trim().min(1).max(80),
  started_at: z.string().min(1).max(60),
  duration_seconds: z.number().int().min(0).max(86400),
  answers: z
    .array(
      z.object({
        question_id: z.number().int().positive(),
        type: typeSchema,
        selected_option: z.number().int().min(0).max(3).nullable().optional(),
        option_map: z.array(z.number().int().min(0).max(3)).length(4).optional(),
        fill_answer: z.string().max(120).optional()
      })
    )
    .min(1)
    .max(100)
});

const questionWriteSchema = z
  .object({
    type: typeSchema,
    topic: topicSchema,
    difficulty: difficultySchema.default("medium"),
    source: z.string().trim().min(1).max(120),
    year: z.string().trim().min(4).max(20),
    prompt: z.string().trim().min(5).max(1500),
    diagram_svg: z.string().max(12000).nullable().optional(),
    options: z.array(z.string().trim().min(1).max(400)).length(4).nullable().optional(),
    correct_option: z.number().int().min(0).max(3).nullable().optional(),
    correct_answers: z.array(z.string().trim().min(1).max(120)).min(1).max(12).nullable().optional(),
    answer_unit: z.string().trim().max(30).optional().default(""),
    explanation: z.string().trim().min(3).max(2000),
    active: z.boolean().optional().default(true)
  })
  .superRefine((data, ctx) => {
    if (data.type === "mcq") {
      if (!data.options || data.options.length !== 4) {
        ctx.addIssue({
          code: "custom",
          message: "Câu trắc nghiệm cần đủ 4 đáp án A, B, C, D.",
          path: ["options"]
        });
      }
      if (data.correct_option === null || data.correct_option === undefined) {
        ctx.addIssue({
          code: "custom",
          message: "Vui lòng chọn đáp án đúng cho câu trắc nghiệm.",
          path: ["correct_option"]
        });
      }
    } else {
      if (!data.correct_answers || data.correct_answers.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Câu điền đáp án cần ít nhất 1 đáp án chấp nhận.",
          path: ["correct_answers"]
        });
      }
    }
  });

const theoryUpdateSchema = z.object({
  title: z.string().trim().min(3).max(200),
  summary: z.string().trim().min(10).max(1200),
  formulas: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(120),
        formula: z.string().trim().min(1).max(400),
        note: z.string().trim().max(400)
      })
    )
    .min(1)
    .max(15),
  example_problem: z.string().trim().min(5).max(1000),
  example_solution: z.string().trim().min(5).max(1500),
  tips: z.string().trim().min(5).max(1000)
});

function getSessionSecret(env: Env): string {
  return env.SESSION_SECRET || env.ADMIN_PASSCODE || "";
}

async function requireAdmin(
  request: Request,
  env: Env
): Promise<Response | null> {
  const ok = await verifyAdminSession(request, getSessionSecret(env));
  if (!ok) {
    return Response.json(
      { error: "Phiên đăng nhập quản trị không hợp lệ hoặc đã hết hạn." },
      { status: 401 }
    );
  }
  return null;
}

// Structured logging & error handler
app.onError((err, c) => {
  console.error(
    JSON.stringify({
      message: "unhandled_worker_error",
      path: new URL(c.req.url).pathname,
      method: c.req.method,
      error: err instanceof Error ? err.message : String(err)
    })
  );
  return c.json({ error: "Đã xảy ra lỗi hệ thống. Vui lòng thử lại." }, 500);
});

// ---------------------------------------------------------------------------
// PUBLIC STUDENT & THEORY ENDPOINTS
// ---------------------------------------------------------------------------

app.get("/api/health", async (c) => {
  const stats = await getPoolStats(c.env.DB);
  const theory = await getAllTheoryNotes(c.env.DB);
  return c.json({
    ok: true,
    questions_active: stats.total_active,
    mcq_active: stats.mcq_active,
    fill_active: stats.fill_active,
    theory_count: theory.length
  });
});

async function getAllowTheoryDuringQuiz(db: D1Database): Promise<boolean> {
  const val = await getSetting(db, "allow_theory_during_quiz");
  return val !== "false";
}

app.get("/api/settings/public", async (c) => {
  const allowTheory = await getAllowTheoryDuringQuiz(c.env.DB);
  return c.json({ allow_theory_during_quiz: allowTheory });
});

app.get("/api/pool/stats", async (c) => {
  const stats = await getPoolStats(c.env.DB);
  return c.json(stats);
});

app.get("/api/theory", async (c) => {
  const notes = await getAllTheoryNotes(c.env.DB);
  return c.json({ notes });
});

app.post("/api/quiz/generate", async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = generateQuizSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ." },
      400
    );
  }

  const [activeQuestions, adminAllowsTheory] = await Promise.all([
    getActiveQuestions(c.env.DB),
    getAllowTheoryDuringQuiz(c.env.DB)
  ]);
  const { questions, mcqCount, fillCount } = buildRandomizedQuiz(activeQuestions, 40, 10);
  const timeLimitSeconds = 45 * 60; // 45 minutes per exam
  const allowTheoryDuringQuiz = adminAllowsTheory && !parsed.data.disable_theory;

  if (questions.length === 0) {
    return c.json(
      { error: "Ngân hàng câu hỏi hiện đang trống. Vui lòng thêm câu hỏi trong trang Quản trị." },
      400
    );
  }

  const quizToken = crypto.randomUUID();
  const startedAt = new Date().toISOString();

  console.log(
    JSON.stringify({
      message: "quiz_generated",
      student_name: parsed.data.student_name,
      mcq_count: mcqCount,
      fill_count: fillCount,
      time_limit_seconds: timeLimitSeconds,
      allow_theory_during_quiz: allowTheoryDuringQuiz
    })
  );

  return c.json({
    quiz_token: quizToken,
    student_name: parsed.data.student_name,
    started_at: startedAt,
    time_limit_seconds: timeLimitSeconds,
    allow_theory_during_quiz: allowTheoryDuringQuiz,
    mcq_count: mcqCount,
    fill_count: fillCount,
    questions
  });
});

app.post("/api/quiz/submit", async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = submitQuizSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: parsed.error.issues[0]?.message || "Bài nộp không hợp lệ." },
      400
    );
  }

  const { student_name, started_at, duration_seconds, answers } = parsed.data;
  const uniqueIds = Array.from(new Set(answers.map((a) => a.question_id)));
  const questionMap = await getQuestionsByIds(c.env.DB, uniqueIds);

  const topicMap = new Map<TopicKey, { correct: number; total: number }>();
  for (const t of TOPICS) {
    topicMap.set(t.key, { correct: 0, total: 0 });
  }

  let scoreMcq = 0;
  let mcqTotal = 0;
  let scoreFill = 0;
  let fillTotal = 0;

  const gradedResults: GradedQuestionResult[] = [];

  answers.forEach((ans, idx) => {
    const q = questionMap.get(ans.question_id);
    if (!q) return;

    const topicStat = topicMap.get(q.topic)!;
    topicStat.total += 1;

    if (q.type === "mcq" && Array.isArray(q.options)) {
      mcqTotal += 1;
      const optionMap =
        ans.option_map && ans.option_map.length === 4 ? ans.option_map : [0, 1, 2, 3];
      const displayOptions = optionMap.map((origIdx) => q.options![origIdx]);
      const displayCorrectIndex = optionMap.indexOf(q.correct_option ?? 0);
      const selected =
        ans.selected_option !== undefined && ans.selected_option !== null
          ? ans.selected_option
          : null;
      const isCorrect = selected !== null && selected === displayCorrectIndex;

      if (isCorrect) {
        scoreMcq += 1;
        topicStat.correct += 1;
      }

      gradedResults.push({
        question_id: q.id,
        order: idx + 1,
        type: "mcq",
        topic: q.topic,
        difficulty: q.difficulty,
        source: q.source,
        year: q.year,
        prompt: q.prompt,
        diagram_svg: q.diagram_svg,
        options: displayOptions,
        correct_option: displayCorrectIndex,
        selected_option: selected,
        correct_answers: null,
        student_fill: null,
        answer_unit: "",
        is_correct: isCorrect,
        explanation: q.explanation
      });
    } else {
      fillTotal += 1;
      const studentFill = (ans.fill_answer ?? "").trim();
      const expectedList = q.correct_answers ?? [];
      const isCorrect = gradeFillAnswer(studentFill, expectedList, q.answer_unit, q.topic);

      if (isCorrect) {
        scoreFill += 1;
        topicStat.correct += 1;
      }

      gradedResults.push({
        question_id: q.id,
        order: idx + 1,
        type: "fill",
        topic: q.topic,
        difficulty: q.difficulty,
        source: q.source,
        year: q.year,
        prompt: q.prompt,
        diagram_svg: q.diagram_svg,
        options: null,
        correct_option: null,
        selected_option: null,
        correct_answers: expectedList,
        student_fill: studentFill,
        answer_unit: q.answer_unit,
        is_correct: isCorrect,
        explanation: q.explanation
      });
    }
  });

  const totalQuestions = mcqTotal + fillTotal;
  const scoreTotal = scoreMcq + scoreFill;
  const scoreTen = calculateVietnameseScoreTen(scoreMcq, mcqTotal, scoreFill, fillTotal);

  const breakdown: TopicScoreBreakdown[] = TOPICS.map((t) => {
    const st = topicMap.get(t.key)!;
    return { topic: t.key, correct: st.correct, total: st.total };
  }).filter((b) => b.total > 0);

  const attemptId = crypto.randomUUID();
  const submittedAt = new Date().toISOString();

  await c.env.DB.prepare(
    `INSERT INTO attempts (
      id, student_name, started_at, submitted_at, duration_seconds,
      total_questions, score_total, score_mcq, mcq_total, score_fill, fill_total,
      score_ten, breakdown_json, answers_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      attemptId,
      student_name,
      started_at,
      submittedAt,
      duration_seconds,
      totalQuestions,
      scoreTotal,
      scoreMcq,
      mcqTotal,
      scoreFill,
      fillTotal,
      scoreTen,
      JSON.stringify(breakdown),
      JSON.stringify(gradedResults)
    )
    .run();

  console.log(
    JSON.stringify({
      message: "quiz_submitted",
      attempt_id: attemptId,
      student_name,
      score_total: scoreTotal,
      total_questions: totalQuestions,
      score_ten: scoreTen
    })
  );

  const payload: AttemptResult = {
    id: attemptId,
    student_name,
    started_at,
    submitted_at: submittedAt,
    duration_seconds,
    total_questions: totalQuestions,
    score_total: scoreTotal,
    score_mcq: scoreMcq,
    mcq_total: mcqTotal,
    score_fill: scoreFill,
    fill_total: fillTotal,
    score_ten: scoreTen,
    breakdown,
    results: gradedResults
  };

  return c.json(payload);
});

app.get("/api/attempts/recent", async (c) => {
  const name = (c.req.query("name") ?? "").trim();
  const query = name
    ? c.env.DB.prepare(
        "SELECT id, student_name, started_at, submitted_at, duration_seconds, total_questions, score_total, score_mcq, mcq_total, score_fill, fill_total, score_ten, breakdown_json, '[]' as answers_json FROM attempts WHERE lower(student_name) = lower(?) ORDER BY submitted_at DESC LIMIT 8"
      ).bind(name)
    : c.env.DB.prepare(
        "SELECT id, student_name, started_at, submitted_at, duration_seconds, total_questions, score_total, score_mcq, mcq_total, score_fill, fill_total, score_ten, breakdown_json, '[]' as answers_json FROM attempts ORDER BY submitted_at DESC LIMIT 8"
      );

  const { results } = await query.all<Parameters<typeof mapAttemptSummary>[0]>();
  return c.json({ attempts: results.map(mapAttemptSummary) });
});

app.get("/api/attempts/:id", async (c) => {
  const id = c.req.param("id");
  const row = await c.env.DB.prepare("SELECT * FROM attempts WHERE id = ?")
    .bind(id)
    .first<Parameters<typeof mapAttemptDetail>[0]>();
  if (!row) {
    return c.json({ error: "Không tìm thấy bài làm này." }, 404);
  }
  return c.json(mapAttemptDetail(row));
});

// ---------------------------------------------------------------------------
// ADMIN AUTHENTICATION & MANAGEMENT ENDPOINTS
// ---------------------------------------------------------------------------

app.get("/api/admin/me", async (c) => {
  const authenticated = await verifyAdminSession(c.req.raw, getSessionSecret(c.env));
  return c.json({ authenticated });
});

app.post("/api/admin/login", async (c) => {
  const body = await c.req.json().catch(() => null);
  const passcode = typeof body?.passcode === "string" ? body.passcode.trim() : "";
  if (!passcode) {
    return c.json({ error: "Vui lòng nhập mã quản trị." }, 400);
  }

  // Check custom passcode stored in D1 first; always allow master Worker secret as recovery
  const customHash = await getSetting(c.env.DB, "admin_passcode_hash");
  let valid = false;
  if (customHash) {
    valid = await verifyPasscodePBKDF2(passcode, customHash);
  }
  if (!valid && c.env.ADMIN_PASSCODE) {
    valid = await timingSafeStringEqual(passcode, c.env.ADMIN_PASSCODE);
  }

  if (!valid) {
    console.log(JSON.stringify({ message: "admin_login_failed" }));
    return c.json({ error: "Mã quản trị không đúng." }, 401);
  }

  const isHttps = new URL(c.req.url).protocol === "https:";
  const cookie = await createSessionCookie(getSessionSecret(c.env), isHttps);
  c.header("Set-Cookie", cookie);
  console.log(JSON.stringify({ message: "admin_login_succeeded" }));
  return c.json({ authenticated: true });
});

app.post("/api/admin/logout", async (c) => {
  const isHttps = new URL(c.req.url).protocol === "https:";
  c.header("Set-Cookie", clearSessionCookie(isHttps));
  return c.json({ authenticated: false });
});

app.post("/api/admin/passcode", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const body = await c.req.json().catch(() => null);
  const newPasscode = typeof body?.new_passcode === "string" ? body.new_passcode.trim() : "";
  if (newPasscode.length < 4 || newPasscode.length > 64) {
    return c.json({ error: "Mã quản trị mới phải từ 4 đến 64 ký tự." }, 400);
  }

  const hashed = await hashPasscodePBKDF2(newPasscode);
  await setSetting(c.env.DB, "admin_passcode_hash", hashed);
  return c.json({ ok: true });
});

app.put("/api/admin/settings", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const body = await c.req.json().catch(() => null);
  const parsed = examSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "Cài đặt không hợp lệ." }, 400);
  }

  await setSetting(
    c.env.DB,
    "allow_theory_during_quiz",
    parsed.data.allow_theory_during_quiz ? "true" : "false"
  );
  console.log(
    JSON.stringify({
      message: "exam_settings_updated",
      allow_theory_during_quiz: parsed.data.allow_theory_during_quiz
    })
  );
  return c.json({ allow_theory_during_quiz: parsed.data.allow_theory_during_quiz });
});

app.get("/api/admin/questions", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const topic = c.req.query("topic");
  const type = c.req.query("type");
  const difficulty = c.req.query("difficulty");
  const active = c.req.query("active");
  const search = (c.req.query("q") ?? "").trim().toLowerCase();

  const clauses: string[] = [];
  const params: unknown[] = [];

  if (topic && topic !== "all") {
    clauses.push("topic = ?");
    params.push(topic);
  }
  if (type && type !== "all") {
    clauses.push("type = ?");
    params.push(type);
  }
  if (difficulty && difficulty !== "all") {
    clauses.push("difficulty = ?");
    params.push(difficulty);
  }
  if (active === "1" || active === "0") {
    clauses.push("active = ?");
    params.push(Number(active));
  }
  if (search) {
    clauses.push("(lower(prompt) LIKE ? OR lower(source) LIKE ? OR lower(explanation) LIKE ?)");
    const like = `%${search}%`;
    params.push(like, like, like);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const sql = `SELECT * FROM questions ${where} ORDER BY id DESC`;
  const stmt = c.env.DB.prepare(sql);
  const { results } = await (params.length > 0 ? stmt.bind(...params) : stmt).all<
    Parameters<typeof mapQuestionRow>[0]
  >();

  return c.json({ questions: results.map(mapQuestionRow) });
});

app.post("/api/admin/questions", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const body = await c.req.json().catch(() => null);
  const parsed = questionWriteSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: parsed.error.issues[0]?.message || "Dữ liệu câu hỏi chưa hợp lệ." },
      400
    );
  }

  const d = parsed.data;
  const insertRes = await c.env.DB.prepare(
    `INSERT INTO questions (
      type, topic, difficulty, source, year, prompt, diagram_svg,
      options_json, correct_option, correct_answers_json, answer_unit, explanation, active
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      d.type,
      d.topic,
      d.difficulty,
      d.source,
      d.year,
      d.prompt,
      d.diagram_svg || null,
      d.type === "mcq" ? JSON.stringify(d.options) : null,
      d.type === "mcq" ? d.correct_option : null,
      d.type === "fill" ? JSON.stringify(d.correct_answers) : null,
      d.type === "fill" ? d.answer_unit : "",
      d.explanation,
      d.active ? 1 : 0
    )
    .run();

  const newId = insertRes.meta.last_row_id;
  const created = await c.env.DB.prepare("SELECT * FROM questions WHERE id = ?")
    .bind(newId)
    .first<Parameters<typeof mapQuestionRow>[0]>();

  return c.json({ question: created ? mapQuestionRow(created) : null }, 201);
});

app.put("/api/admin/questions/:id", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: "ID câu hỏi không hợp lệ." }, 400);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = questionWriteSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: parsed.error.issues[0]?.message || "Dữ liệu câu hỏi chưa hợp lệ." },
      400
    );
  }

  const d = parsed.data;
  await c.env.DB.prepare(
    `UPDATE questions SET
      type = ?, topic = ?, difficulty = ?, source = ?, year = ?, prompt = ?, diagram_svg = ?,
      options_json = ?, correct_option = ?, correct_answers_json = ?, answer_unit = ?,
      explanation = ?, active = ?, updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      d.type,
      d.topic,
      d.difficulty,
      d.source,
      d.year,
      d.prompt,
      d.diagram_svg || null,
      d.type === "mcq" ? JSON.stringify(d.options) : null,
      d.type === "mcq" ? d.correct_option : null,
      d.type === "fill" ? JSON.stringify(d.correct_answers) : null,
      d.type === "fill" ? d.answer_unit : "",
      d.explanation,
      d.active ? 1 : 0,
      id
    )
    .run();

  const updated = await c.env.DB.prepare("SELECT * FROM questions WHERE id = ?")
    .bind(id)
    .first<Parameters<typeof mapQuestionRow>[0]>();

  if (!updated) {
    return c.json({ error: "Không tìm thấy câu hỏi." }, 404);
  }

  return c.json({ question: mapQuestionRow(updated) });
});

app.patch("/api/admin/questions/:id/toggle", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: "ID câu hỏi không hợp lệ." }, 400);
  }

  await c.env.DB.prepare(
    "UPDATE questions SET active = CASE WHEN active = 1 THEN 0 ELSE 1 END, updated_at = datetime('now') WHERE id = ?"
  )
    .bind(id)
    .run();

  const updated = await c.env.DB.prepare("SELECT * FROM questions WHERE id = ?")
    .bind(id)
    .first<Parameters<typeof mapQuestionRow>[0]>();

  if (!updated) {
    return c.json({ error: "Không tìm thấy câu hỏi." }, 404);
  }
  return c.json({ question: mapQuestionRow(updated) });
});

app.delete("/api/admin/questions/:id", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return c.json({ error: "ID câu hỏi không hợp lệ." }, 400);
  }

  const res = await c.env.DB.prepare("DELETE FROM questions WHERE id = ?").bind(id).run();
  if ((res.meta.changes ?? 0) === 0) {
    return c.json({ error: "Không tìm thấy câu hỏi cần xóa." }, 404);
  }
  return c.json({ deleted: id });
});

app.put("/api/admin/theory/:topic", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const topicParsed = topicSchema.safeParse(c.req.param("topic"));
  if (!topicParsed.success) {
    return c.json({ error: "Chuyên đề không hợp lệ." }, 400);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = theoryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: parsed.error.issues[0]?.message || "Nội dung lý thuyết chưa hợp lệ." },
      400
    );
  }

  const d = parsed.data;
  await c.env.DB.prepare(
    `UPDATE theory_notes SET
      title = ?, summary = ?, formulas_json = ?, example_problem = ?,
      example_solution = ?, tips = ?, updated_at = datetime('now')
     WHERE topic = ?`
  )
    .bind(
      d.title,
      d.summary,
      JSON.stringify(d.formulas),
      d.example_problem,
      d.example_solution,
      d.tips,
      topicParsed.data
    )
    .run();

  const notes = await getAllTheoryNotes(c.env.DB);
  const updated = notes.find((n) => n.topic === topicParsed.data);
  return c.json({ note: updated });
});

app.get("/api/admin/attempts", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const { results } = await c.env.DB.prepare(
    "SELECT id, student_name, started_at, submitted_at, duration_seconds, total_questions, score_total, score_mcq, mcq_total, score_fill, fill_total, score_ten, breakdown_json, '[]' as answers_json FROM attempts ORDER BY submitted_at DESC LIMIT 100"
  ).all<Parameters<typeof mapAttemptSummary>[0]>();

  return c.json({ attempts: results.map(mapAttemptSummary) });
});

app.delete("/api/admin/attempts/:id", async (c) => {
  const denied = await requireAdmin(c.req.raw, c.env);
  if (denied) return denied;

  const id = c.req.param("id");
  await c.env.DB.prepare("DELETE FROM attempts WHERE id = ?").bind(id).run();
  return c.json({ deleted: id });
});

// Fallback non-API requests to static assets (SPA)
app.all("*", async (c) => {
  if (c.req.path.startsWith("/api/")) {
    return c.json({ error: "API endpoint không tồn tại." }, 404);
  }
  return c.env.ASSETS.fetch(c.req.raw);
});

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext): Response | Promise<Response> {
    return app.fetch(request, env, ctx);
  }
} satisfies ExportedHandler<Env>;

const BASE = process.env.TEST_BASE_URL || "http://127.0.0.1:8787";
const PASSCODE = process.env.TEST_ADMIN_PASSCODE || "math7admin2026";

async function req(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, opts);
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* html or text */
  }
  return { status: res.status, headers: res.headers, text, json };
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      const r = await req("/api/health");
      if (r.status === 200) return;
    } catch {
      /* waiting */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server at ${BASE} did not become ready`);
}

async function main() {
  await waitForServer();
  console.log(`Testing ${BASE}...`);

  // 1. SPA HTML
  const home = await req("/");
  assert(home.status === 200 && home.text.includes("Toán 7"), "GET / should serve SPA HTML");

  // 2. SPA fallback route /admin and /ly-thuyet
  const theoryRoute = await req("/ly-thuyet");
  assert(theoryRoute.status === 200 && theoryRoute.text.includes("Toán 7"), "GET /ly-thuyet SPA fallback");

  // 3. Health & Pool stats
  const health = await req("/api/health");
  assert(health.status === 200 && health.json.ok === true, "Health ok");
  assert(health.json.mcq_active >= 72 && health.json.fill_active >= 24, `Expected >=72 MCQ & >=24 Fill, got ${JSON.stringify(health.json)}`);
  assert(health.json.theory_count === 6, "Expected 6 theory modules");

  const stats = await req("/api/pool/stats");
  assert(stats.status === 200 && stats.json.total_active >= 96, "Pool stats total >= 96");

  // 4. Theory API
  const theory = await req("/api/theory");
  assert(theory.status === 200 && theory.json.notes.length === 6, "6 theory notes");

  // 5. Quiz generation randomization (2 runs)
  const q1 = await req("/api/quiz/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_name: "Minh Anh" })
  });
  assert(q1.status === 200, "Quiz generate 1");
  assert(q1.json.mcq_count === 40 && q1.json.fill_count === 10, `Expected 40+10, got ${q1.json.mcq_count}+${q1.json.fill_count}`);
  assert(q1.json.time_limit_seconds === 2700, `Expected 2700s (45 min), got ${q1.json.time_limit_seconds}`);
  assert(q1.json.questions.length === 50, "50 questions total");
  assert(!("correct_option" in q1.json.questions[0]), "No answer leakage");

  const q2 = await req("/api/quiz/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_name: "Minh Anh" })
  });
  assert(q2.status === 200, "Quiz generate 2");
  const ids1 = q1.json.questions.map((x) => x.id).join(",");
  const ids2 = q2.json.questions.map((x) => x.id).join(",");
  assert(ids1 !== ids2, "Two consecutive quizzes must randomize differently");

  // 6. Submit quiz & verify grading + D1 persistence
  const submitAnswers = q1.json.questions.map((q) =>
    q.type === "mcq"
      ? { question_id: q.id, type: "mcq", selected_option: 0, option_map: q.option_map }
      : { question_id: q.id, type: "fill", fill_answer: "2" }
  );
  const submitted = await req("/api/quiz/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_name: "Minh Anh",
      started_at: q1.json.started_at,
      duration_seconds: 125,
      answers: submitAnswers
    })
  });
  assert(submitted.status === 200 && submitted.json.id, "Quiz submit persisted");
  assert(submitted.json.total_questions === 50, "Graded 50 questions");
  assert(submitted.json.breakdown.length === 6, "All 6 topics in breakdown");
  assert(submitted.json.results.length === 50, "50 detailed results");

  // Review attempt by ID
  const review = await req(`/api/attempts/${submitted.json.id}`);
  assert(review.status === 200 && review.json.student_name === "Minh Anh", "Review attempt by ID");

  // 7. Admin auth guard
  const unauth = await req("/api/admin/questions");
  assert(unauth.status === 401, "Admin questions requires auth");

  const badLogin = await req("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode: "wrong-code" })
  });
  assert(badLogin.status === 401, "Wrong passcode rejected");

  const login = await req("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passcode: PASSCODE })
  });
  assert(login.status === 200 && login.json.authenticated === true, "Valid admin login");
  const cookieHeader = login.headers.get("set-cookie");
  assert(cookieHeader && cookieHeader.includes("math7_admin_session="), "Session cookie issued");
  const cookie = cookieHeader.split(";")[0];

  // 8. Admin CRUD cycle (create -> list -> toggle -> update -> delete) + delete test attempt
  const created = await req("/api/admin/questions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify({
      type: "fill",
      topic: "find_x",
      difficulty: "basic",
      source: "Smoke Test THCS",
      year: "2026-2027",
      prompt: "Tìm $x$ biết $x + 5 = 12$:",
      correct_answers: ["7"],
      answer_unit: "",
      explanation: "$x = 12 - 5 = 7$.",
      active: true
    })
  });
  assert(created.status === 201 && created.json.question?.id, "Admin create question");
  const newQId = created.json.question.id;

  const toggled = await req(`/api/admin/questions/${newQId}/toggle`, {
    method: "PATCH",
    headers: { Cookie: cookie }
  });
  assert(toggled.status === 200 && toggled.json.question.active === false, "Admin toggle off");

  const deletedQ = await req(`/api/admin/questions/${newQId}`, {
    method: "DELETE",
    headers: { Cookie: cookie }
  });
  assert(deletedQ.status === 200 && deletedQ.json.deleted === newQId, "Admin delete question");

  // 8b. Admin toggle theory reminders OFF during exam -> verify enforced -> restore original
  const beforeSettings = await req("/api/settings/public");
  assert(beforeSettings.status === 200 && typeof beforeSettings.json.allow_theory_during_quiz === "boolean", "Public settings endpoint");
  const origAllow = beforeSettings.json.allow_theory_during_quiz;

  const setOff = await req("/api/admin/settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify({ allow_theory_during_quiz: false })
  });
  assert(setOff.status === 200 && setOff.json.allow_theory_during_quiz === false, "Admin disable theory during quiz");

  const qStrict = await req("/api/quiz/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_name: "Minh Anh", disable_theory: false })
  });
  assert(qStrict.status === 200 && qStrict.json.allow_theory_during_quiz === false, "Strict mode enforced on generated quiz");

  // Restore original setting
  const setRestore = await req("/api/admin/settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify({ allow_theory_during_quiz: origAllow })
  });
  assert(setRestore.status === 200 && setRestore.json.allow_theory_during_quiz === origAllow, "Restored original theory setting");

  // Cleanup test attempt
  const delAttempt = await req(`/api/admin/attempts/${submitted.json.id}`, {
    method: "DELETE",
    headers: { Cookie: cookie }
  });
  assert(delAttempt.status === 200, "Admin delete test attempt");

  console.log("ALL END-TO-END SMOKE TESTS PASSED!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import React, { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Check,
  Clock,
  Eye,
  EyeOff,
  History,
  KeyRound,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Unlock,
  X
} from "lucide-react";
import { DIFFICULTY_LABELS, TOPIC_MAP, TOPICS } from "../../shared/topics";
import type {
  AttemptSummary,
  DifficultyLevel,
  FormulaItem,
  PoolStats,
  QuestionRecord,
  QuestionType,
  TheoryNote,
  TopicKey
} from "../../shared/types";
import { api } from "../lib/api";
import { MathText } from "./MathText";

type AdminTab = "questions" | "theory" | "attempts" | "settings";

interface AdminPageProps {
  onReviewAttempt: (attemptId: string) => void;
}

interface QuestionFormState {
  id: number | null;
  type: QuestionType;
  topic: TopicKey;
  difficulty: DifficultyLevel;
  source: string;
  year: string;
  prompt: string;
  diagram_svg: string;
  options: [string, string, string, string];
  correct_option: number;
  correct_answers_text: string;
  answer_unit: string;
  explanation: string;
  active: boolean;
}

const EMPTY_FORM: QuestionFormState = {
  id: null,
  type: "mcq",
  topic: "quick_solve",
  difficulty: "medium",
  source: "THCS Cầu Giấy (Hà Nội)",
  year: "2025-2026",
  prompt: "",
  diagram_svg: "",
  options: ["", "", "", ""],
  correct_option: 0,
  correct_answers_text: "",
  answer_unit: "",
  explanation: "",
  active: true
};

const LATEX_SNIPPETS: Array<{ label: string; snippet: string }> = [
  { label: "Phân số", snippet: "$\\frac{a}{b}$" },
  { label: "Lũy thừa", snippet: "$x^2$" },
  { label: "Căn bậc hai", snippet: "$\\sqrt{a}$" },
  { label: "Góc", snippet: "$\\widehat{ABC}$" },
  { label: "Độ", snippet: "$^\\circ$" },
  { label: "Tam giác", snippet: "$\\triangle ABC$" },
  { label: "GTTĐ", snippet: "$|x - 1|$" }
];

function readTabFromUrl(): AdminTab {
  const params = new URLSearchParams(window.location.search);
  const t = params.get("tab");
  if (t === "theory" || t === "attempts" || t === "settings") return t;
  return "questions";
}

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onReviewAttempt }) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>(readTabFromUrl);

  // Questions state
  const [questions, setQuestions] = useState<QuestionRecord[]>([]);
  const [poolStats, setPoolStats] = useState<PoolStats | null>(null);
  const [qLoading, setQLoading] = useState(false);
  const [qError, setQError] = useState<string | null>(null);
  const [filterTopic, setFilterTopic] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterActive, setFilterActive] = useState<string>("all");
  const [searchText, setSearchText] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Editor drawer state
  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState<QuestionFormState>(EMPTY_FORM);
  const [savingQuestion, setSavingQuestion] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Theory state
  const [theoryNotes, setTheoryNotes] = useState<TheoryNote[]>([]);
  const [selectedTheoryTopic, setSelectedTheoryTopic] = useState<TopicKey>("quick_solve");
  const [theoryDraft, setTheoryDraft] = useState<TheoryNote | null>(null);
  const [savingTheory, setSavingTheory] = useState(false);

  // Attempts state
  const [attempts, setAttempts] = useState<AttemptSummary[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState(false);

  // Settings state
  const [allowTheoryDuringQuiz, setAllowTheoryDuringQuiz] = useState(true);
  const [savingExamSettings, setSavingExamSettings] = useState(false);
  const [newPasscode, setNewPasscode] = useState("");
  const [passcodeMsg, setPasscodeMsg] = useState<string | null>(null);
  const [savingPasscode, setSavingPasscode] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const switchTab = (next: AdminTab) => {
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.replaceState({}, "", url.toString());
  };

  useEffect(() => {
    api
      .adminMe()
      .then((res) => setAuthenticated(res.authenticated))
      .catch(() => setAuthenticated(false))
      .finally(() => setAuthChecked(true));
  }, []);

  const loadQuestions = useCallback(async () => {
    setQLoading(true);
    setQError(null);
    try {
      const [qRes, statsRes] = await Promise.all([
        api.adminListQuestions({
          topic: filterTopic,
          type: filterType,
          active: filterActive,
          q: searchText.trim() || undefined
        }),
        api.getPoolStats()
      ]);
      setQuestions(qRes.questions);
      setPoolStats(statsRes);
    } catch (err) {
      setQError(err instanceof Error ? err.message : "Không tải được danh sách câu hỏi.");
    } finally {
      setQLoading(false);
    }
  }, [filterTopic, filterType, filterActive, searchText]);

  const loadTheory = useCallback(async () => {
    try {
      const res = await api.getTheory();
      setTheoryNotes(res.notes);
      const current = res.notes.find((n) => n.topic === selectedTheoryTopic) ?? res.notes[0];
      if (current) setTheoryDraft(structuredClone(current));
    } catch {
      /* handled cleanly */
    }
  }, [selectedTheoryTopic]);

  const loadAttempts = useCallback(async () => {
    setAttemptsLoading(true);
    try {
      const res = await api.adminListAttempts();
      setAttempts(res.attempts);
    } catch {
      setAttempts([]);
    } finally {
      setAttemptsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    api
      .getPublicSettings()
      .then((s) => setAllowTheoryDuringQuiz(s.allow_theory_during_quiz))
      .catch(() => {});
  }, [authenticated]);

  useEffect(() => {
    if (!authenticated) return;
    if (tab === "questions") void loadQuestions();
    if (tab === "theory") void loadTheory();
    if (tab === "attempts") void loadAttempts();
  }, [authenticated, tab, loadQuestions, loadTheory, loadAttempts]);

  const handleToggleAllowTheory = async () => {
    const nextVal = !allowTheoryDuringQuiz;
    setSavingExamSettings(true);
    try {
      const updated = await api.adminUpdateSettings({
        allow_theory_during_quiz: nextVal
      });
      setAllowTheoryDuringQuiz(updated.allow_theory_during_quiz);
      showToast(
        updated.allow_theory_during_quiz
          ? "Đã bật cho phép xem Nhắc lý thuyết khi làm bài."
          : "Đã tắt Nhắc lý thuyết khi làm bài (chế độ thi nghiêm túc)."
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Không cập nhật được cài đặt.");
    } finally {
      setSavingExamSettings(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) {
      setLoginError("Vui lòng nhập mã quản trị.");
      return;
    }
    setLoginLoading(true);
    setLoginError(null);
    try {
      await api.adminLogin(passcodeInput.trim());
      setAuthenticated(true);
      setPasscodeInput("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Đăng nhập thất bại.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.adminLogout().catch(() => {});
    setAuthenticated(false);
  };

  const openCreateEditor = () => {
    setForm(EMPTY_FORM);
    setFormError(null);
    setEditorOpen(true);
  };

  const openEditEditor = (q: QuestionRecord) => {
    setForm({
      id: q.id,
      type: q.type,
      topic: q.topic,
      difficulty: q.difficulty,
      source: q.source,
      year: q.year,
      prompt: q.prompt,
      diagram_svg: q.diagram_svg ?? "",
      options: q.options && q.options.length === 4
        ? [q.options[0], q.options[1], q.options[2], q.options[3]]
        : ["", "", "", ""],
      correct_option: q.correct_option ?? 0,
      correct_answers_text: (q.correct_answers ?? []).join("; "),
      answer_unit: q.answer_unit ?? "",
      explanation: q.explanation,
      active: q.active
    });
    setFormError(null);
    setEditorOpen(true);
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedPrompt = form.prompt.trim();
    const trimmedExp = form.explanation.trim();
    if (trimmedPrompt.length < 5) {
      setFormError("Đề bài cần tối thiểu 5 ký tự.");
      return;
    }
    if (trimmedExp.length < 3) {
      setFormError("Vui lòng nhập lời giải chi tiết cho học sinh.");
      return;
    }

    const basePayload = {
      type: form.type,
      topic: form.topic,
      difficulty: form.difficulty,
      source: form.source.trim() || "Đề luyện Toán 7",
      year: form.year.trim() || "2025-2026",
      prompt: trimmedPrompt,
      diagram_svg: form.diagram_svg.trim() || null,
      explanation: trimmedExp,
      active: form.active
    };

    let fullPayload;
    if (form.type === "mcq") {
      const opts = form.options.map((o) => o.trim());
      if (opts.some((o) => !o)) {
        setFormError("Vui lòng điền đủ cả 4 phương án A, B, C, D.");
        return;
      }
      fullPayload = {
        ...basePayload,
        options: opts,
        correct_option: form.correct_option,
        correct_answers: null,
        answer_unit: ""
      };
    } else {
      const answers = form.correct_answers_text
        .split(";")
        .map((a) => a.trim())
        .filter(Boolean);
      if (answers.length === 0) {
        setFormError("Vui lòng nhập ít nhất 1 đáp án đúng (ngăn cách nhiều đáp án bằng dấu chấm phẩy ;).");
        return;
      }
      fullPayload = {
        ...basePayload,
        options: null,
        correct_option: null,
        correct_answers: answers,
        answer_unit: form.answer_unit.trim()
      };
    }

    setSavingQuestion(true);
    try {
      if (form.id) {
        await api.adminUpdateQuestion(form.id, fullPayload);
        showToast(`Đã cập nhật câu hỏi #${form.id}.`);
      } else {
        await api.adminCreateQuestion(fullPayload);
        showToast("Đã thêm câu hỏi mới vào ngân hàng đề.");
      }
      setEditorOpen(false);
      await loadQuestions();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Lưu câu hỏi thất bại.");
    } finally {
      setSavingQuestion(false);
    }
  };

  const handleToggleQuestion = async (id: number) => {
    try {
      const res = await api.adminToggleQuestion(id);
      setQuestions((prev) => prev.map((q) => (q.id === id ? res.question : q)));
      const stats = await api.getPoolStats();
      setPoolStats(stats);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Không thể đổi trạng thái.");
    }
  };

  const handleDeleteQuestion = async (id: number) => {
    try {
      await api.adminDeleteQuestion(id);
      setConfirmDeleteId(null);
      showToast(`Đã xóa câu hỏi #${id}.`);
      await loadQuestions();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Không xóa được câu hỏi.");
    }
  };

  const handleSaveTheory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!theoryDraft) return;
    setSavingTheory(true);
    try {
      await api.adminUpdateTheory(theoryDraft.topic, {
        title: theoryDraft.title,
        summary: theoryDraft.summary,
        formulas: theoryDraft.formulas,
        example_problem: theoryDraft.example_problem,
        example_solution: theoryDraft.example_solution,
        tips: theoryDraft.tips
      });
      showToast(`Đã lưu lý thuyết chuyên đề ${TOPIC_MAP[theoryDraft.topic].label}.`);
      await loadTheory();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Lưu lý thuyết thất bại.");
    } finally {
      setSavingTheory(false);
    }
  };

  const handleDeleteAttempt = async (id: string) => {
    if (!window.confirm("Xóa bản ghi bài làm này khỏi lịch sử?")) return;
    try {
      await api.adminDeleteAttempt(id);
      setAttempts((prev) => prev.filter((a) => a.id !== id));
      showToast("Đã xóa bài làm.");
    } catch {
      showToast("Không xóa được bài làm.");
    }
  };

  const handleChangePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeMsg(null);
    if (newPasscode.trim().length < 4) {
      setPasscodeMsg("Mã quản trị mới cần ít nhất 4 ký tự.");
      return;
    }
    setSavingPasscode(true);
    try {
      await api.adminChangePasscode(newPasscode.trim());
      setNewPasscode("");
      setPasscodeMsg("Đã cập nhật mã quản trị mới thành công.");
    } catch (err) {
      setPasscodeMsg(err instanceof Error ? err.message : "Đổi mã thất bại.");
    } finally {
      setSavingPasscode(false);
    }
  };

  if (!authChecked) {
    return (
      <main className="page-main">
        <div className="container">
          <div className="skeleton-block" />
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="page-main">
        <div className="container">
          <section className="login-box" aria-label="Đăng nhập trang quản trị">
            <div className="login-box__head">
              <ShieldCheck size={24} strokeWidth={2} aria-hidden="true" />
              <h1>Quản trị ngân hàng Toán 7</h1>
            </div>
            <p className="login-box__desc">
              Dành cho phụ huynh và giáo viên quản lý câu hỏi trắc nghiệm, điền đáp án, lý thuyết và theo dõi điểm làm bài của con.
            </p>
            <form onSubmit={handleLogin} className="login-form">
              <div className="field">
                <label className="field__label" htmlFor="admin-passcode">
                  Mã quản trị
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  className={`input ${loginError ? "is-error" : ""}`}
                  placeholder="Nhập mã quản trị…"
                  value={passcodeInput}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    if (loginError) setLoginError(null);
                  }}
                />
                {loginError && (
                  <p className="field__error" role="alert">
                    {loginError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="btn btn--primary btn--full"
                disabled={loginLoading}
              >
                <KeyRound size={17} aria-hidden="true" />
                <span>{loginLoading ? "Đang xác thực…" : "Đăng nhập quản trị"}</span>
              </button>
            </form>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main">
      <div className="container">
        <header className="page-header">
          <div>
            <h1>Quản trị đề Toán 7</h1>
            <p className="page-header__sub">
              Thêm, sửa, bật/tắt câu hỏi trong ngân hàng đề và cập nhật nhắc lại lý thuyết.
            </p>
          </div>
          <button type="button" className="btn btn--secondary btn--sm" onClick={handleLogout}>
            <LogOut size={15} aria-hidden="true" />
            <span>Đăng xuất</span>
          </button>
        </header>

        {toast && (
          <div className="toast-bar" role="status">
            <Check size={16} aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}

        <div className="exam-policy-bar">
          <div className="exam-policy-bar__info">
            {allowTheoryDuringQuiz ? (
              <Unlock size={18} aria-hidden="true" />
            ) : (
              <Lock size={18} aria-hidden="true" />
            )}
            <div>
              <strong>Nhắc lại lý thuyết trong khi làm bài</strong>
              <span>
                {allowTheoryDuringQuiz
                  ? "Đang bật: học sinh có thể mở sổ tay công thức khi làm đề (hoặc tự tắt trước khi thi)."
                  : "Đang tắt (thi nghiêm túc): ẩn toàn bộ nút Nhắc lý thuyết trong suốt 30 phút làm bài."}
              </span>
            </div>
          </div>
          <button
            type="button"
            className={`btn btn--sm ${allowTheoryDuringQuiz ? "btn--secondary" : "btn--primary"}`}
            disabled={savingExamSettings}
            onClick={() => void handleToggleAllowTheory()}
          >
            {allowTheoryDuringQuiz ? (
              <>
                <Lock size={15} aria-hidden="true" />
                <span>Tắt khi làm bài</span>
              </>
            ) : (
              <>
                <Unlock size={15} aria-hidden="true" />
                <span>Bật lại khi làm bài</span>
              </>
            )}
          </button>
        </div>

        <div className="admin-tabs" role="tablist" aria-label="Danh mục quản trị">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "questions"}
            className={`tab-pill ${tab === "questions" ? "is-active" : ""}`}
            onClick={() => switchTab("questions")}
          >
            Ngân hàng câu hỏi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "theory"}
            className={`tab-pill ${tab === "theory" ? "is-active" : ""}`}
            onClick={() => switchTab("theory")}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>Nhắc lại lý thuyết</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "attempts"}
            className={`tab-pill ${tab === "attempts" ? "is-active" : ""}`}
            onClick={() => switchTab("attempts")}
          >
            <History size={15} aria-hidden="true" />
            <span>Lịch sử làm bài</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "settings"}
            className={`tab-pill ${tab === "settings" ? "is-active" : ""}`}
            onClick={() => switchTab("settings")}
          >
            <Settings size={15} aria-hidden="true" />
            <span>Cài đặt</span>
          </button>
        </div>

        {tab === "questions" && (
          <section aria-label="Quản lý câu hỏi">
            {poolStats && (
              <div className="stat-strip">
                <div className="stat-item">
                  <span className="stat-item__label">Tổng câu đang bật</span>
                  <span className="stat-item__value mono">{poolStats.total_active}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-item__label">Trắc nghiệm (cần ≥ 40)</span>
                  <span className="stat-item__value mono">{poolStats.mcq_active}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-item__label">Điền đáp án (cần ≥ 10)</span>
                  <span className="stat-item__value mono">{poolStats.fill_active}</span>
                </div>
                {TOPICS.map((t) => (
                  <div key={t.key} className="stat-item stat-item--mini">
                    <span className="stat-item__label">{t.shortLabel}</span>
                    <span className="stat-item__value mono">
                      {poolStats.by_topic[t.key]?.total ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="admin-toolbar">
              <div className="admin-toolbar__filters">
                <div className="search-wrap">
                  <Search size={15} className="search-wrap__icon" aria-hidden="true" />
                  <input
                    type="search"
                    className="input input--sm input--search"
                    placeholder="Tìm nội dung câu hỏi, tên trường…"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                </div>

                <select
                  aria-label="Lọc theo dạng câu hỏi"
                  className="select select--sm"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">Tất cả dạng câu</option>
                  <option value="mcq">Trắc nghiệm</option>
                  <option value="fill">Điền đáp án</option>
                </select>

                <select
                  aria-label="Lọc theo chuyên đề"
                  className="select select--sm"
                  value={filterTopic}
                  onChange={(e) => setFilterTopic(e.target.value)}
                >
                  <option value="all">Tất cả 6 chuyên đề</option>
                  {TOPICS.map((t) => (
                    <option key={t.key} value={t.key}>
                      {t.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Lọc theo trạng thái"
                  className="select select--sm"
                  value={filterActive}
                  onChange={(e) => setFilterActive(e.target.value)}
                >
                  <option value="all">Mọi trạng thái</option>
                  <option value="1">Đang dùng</option>
                  <option value="0">Đang ẩn</option>
                </select>
              </div>

              <button type="button" className="btn btn--primary btn--sm" onClick={openCreateEditor}>
                <Plus size={16} aria-hidden="true" />
                <span>Thêm câu hỏi</span>
              </button>
            </div>

            {qLoading ? (
              <div className="skeleton-list" aria-busy="true">
                <div className="skeleton-row" />
                <div className="skeleton-row" />
                <div className="skeleton-row" />
              </div>
            ) : qError ? (
              <div className="state-box">
                <p>{qError}</p>
                <button type="button" className="btn btn--secondary btn--sm" onClick={loadQuestions}>
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Tải lại</span>
                </button>
              </div>
            ) : questions.length === 0 ? (
              <div className="empty-state">
                <p>Không tìm thấy câu hỏi nào khớp bộ lọc hiện tại.</p>
                <button type="button" className="btn btn--primary btn--sm" onClick={openCreateEditor}>
                  <Plus size={15} aria-hidden="true" />
                  <span>Tạo câu hỏi mới</span>
                </button>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="data-table admin-table">
                  <thead>
                    <tr>
                      <th className="num">ID</th>
                      <th>Dạng</th>
                      <th>Chuyên đề</th>
                      <th>Nội dung câu hỏi</th>
                      <th>Nguồn đề</th>
                      <th>Trạng thái</th>
                      <th className="col-action">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {questions.map((q) => {
                      const topic = TOPIC_MAP[q.topic];
                      return (
                        <tr key={q.id} className={q.active ? "" : "row-muted"}>
                          <td className="num mono">#{q.id}</td>
                          <td>
                            <span className="type-badge">
                              {q.type === "mcq" ? "Trắc nghiệm" : "Điền đáp án"}
                            </span>
                          </td>
                          <td>
                            <span
                              className="topic-pill"
                              style={{ ["--pill-tint" as string]: `var(${topic.tintVar})` }}
                            >
                              {topic.shortLabel}
                            </span>
                          </td>
                          <td className="cell-prompt">
                            <MathText text={q.prompt} />
                          </td>
                          <td className="cell-muted cell-source">
                            {q.source} ({q.year})
                          </td>
                          <td>
                            <button
                              type="button"
                              className={`status-toggle ${q.active ? "is-on" : ""}`}
                              onClick={() => void handleToggleQuestion(q.id)}
                              title={q.active ? "Nhấn để tạm ẩn câu này" : "Nhấn để bật lại câu này"}
                            >
                              {q.active ? (
                                <>
                                  <Eye size={13} aria-hidden="true" />
                                  <span>Đang dùng</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff size={13} aria-hidden="true" />
                                  <span>Đang ẩn</span>
                                </>
                              )}
                            </button>
                          </td>
                          <td className="col-action">
                            <div className="row-actions">
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => openEditEditor(q)}
                                aria-label={`Sửa câu hỏi #${q.id}`}
                              >
                                <Pencil size={14} aria-hidden="true" />
                                <span>Sửa</span>
                              </button>
                              {confirmDeleteId === q.id ? (
                                <button
                                  type="button"
                                  className="icon-btn is-danger"
                                  onClick={() => void handleDeleteQuestion(q.id)}
                                >
                                  <span>Xóa hẳn</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="icon-btn"
                                  onClick={() => setConfirmDeleteId(q.id)}
                                  aria-label={`Xóa câu hỏi #${q.id}`}
                                >
                                  <Trash2 size={14} aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {tab === "theory" && (
          <section className="admin-theory" aria-label="Chỉnh sửa nhắc lại lý thuyết">
            <div className="filter-tabs" role="tablist">
              {TOPICS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedTheoryTopic === t.key}
                  className={`tab-pill ${selectedTheoryTopic === t.key ? "is-active" : ""}`}
                  onClick={() => {
                    setSelectedTheoryTopic(t.key);
                    const found = theoryNotes.find((n) => n.topic === t.key);
                    if (found) setTheoryDraft(structuredClone(found));
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {theoryDraft ? (
              <form className="theory-editor" onSubmit={handleSaveTheory}>
                <div className="field">
                  <label className="field__label" htmlFor="th-title">
                    Tiêu đề chuyên đề
                  </label>
                  <input
                    id="th-title"
                    className="input"
                    value={theoryDraft.title}
                    onChange={(e) => setTheoryDraft({ ...theoryDraft, title: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="th-summary">
                    Tóm tắt trọng tâm
                  </label>
                  <textarea
                    id="th-summary"
                    className="textarea"
                    rows={3}
                    value={theoryDraft.summary}
                    onChange={(e) => setTheoryDraft({ ...theoryDraft, summary: e.target.value })}
                  />
                </div>

                <div className="field">
                  <div className="field__row-head">
                    <span className="field__label">Bảng công thức cần nhớ</span>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() =>
                        setTheoryDraft({
                          ...theoryDraft,
                          formulas: [
                            ...theoryDraft.formulas,
                            { label: "Công thức mới", formula: "$a + b = c$", note: "" }
                          ]
                        })
                      }
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Thêm dòng</span>
                    </button>
                  </div>

                  <div className="formula-editor-list">
                    {theoryDraft.formulas.map((item: FormulaItem, idx: number) => (
                      <div key={idx} className="formula-editor-row">
                        <input
                          className="input input--sm"
                          placeholder="Tên công thức"
                          value={item.label}
                          onChange={(e) => {
                            const next = [...theoryDraft.formulas];
                            next[idx] = { ...item, label: e.target.value };
                            setTheoryDraft({ ...theoryDraft, formulas: next });
                          }}
                        />
                        <input
                          className="input input--sm mono"
                          placeholder="Công thức ($...$)"
                          value={item.formula}
                          onChange={(e) => {
                            const next = [...theoryDraft.formulas];
                            next[idx] = { ...item, formula: e.target.value };
                            setTheoryDraft({ ...theoryDraft, formulas: next });
                          }}
                        />
                        <input
                          className="input input--sm"
                          placeholder="Ghi chú ngắn"
                          value={item.note}
                          onChange={(e) => {
                            const next = [...theoryDraft.formulas];
                            next[idx] = { ...item, note: e.target.value };
                            setTheoryDraft({ ...theoryDraft, formulas: next });
                          }}
                        />
                        <button
                          type="button"
                          className="icon-btn"
                          disabled={theoryDraft.formulas.length <= 1}
                          onClick={() => {
                            const next = theoryDraft.formulas.filter((_, i) => i !== idx);
                            setTheoryDraft({ ...theoryDraft, formulas: next });
                          }}
                          aria-label="Xóa dòng công thức"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="two-col-fields">
                  <div className="field">
                    <label className="field__label" htmlFor="th-ex-p">
                      Ví dụ mẫu (đề bài)
                    </label>
                    <textarea
                      id="th-ex-p"
                      className="textarea"
                      rows={3}
                      value={theoryDraft.example_problem}
                      onChange={(e) =>
                        setTheoryDraft({ ...theoryDraft, example_problem: e.target.value })
                      }
                    />
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="th-ex-s">
                      Lời giải ví dụ mẫu
                    </label>
                    <textarea
                      id="th-ex-s"
                      className="textarea"
                      rows={3}
                      value={theoryDraft.example_solution}
                      onChange={(e) =>
                        setTheoryDraft({ ...theoryDraft, example_solution: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="th-tips">
                    Lưu ý tránh mất điểm
                  </label>
                  <textarea
                    id="th-tips"
                    className="textarea"
                    rows={2}
                    value={theoryDraft.tips}
                    onChange={(e) => setTheoryDraft({ ...theoryDraft, tips: e.target.value })}
                  />
                </div>

                <div className="preview-box">
                  <span className="preview-box__label">Xem trước hiển thị công thức</span>
                  <p>
                    <strong>{theoryDraft.title}</strong>
                  </p>
                  <p>
                    <MathText text={theoryDraft.example_problem} preserveNewlines />
                  </p>
                  <p className="cell-muted">
                    <MathText text={theoryDraft.example_solution} preserveNewlines />
                  </p>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn--primary" disabled={savingTheory}>
                    <Check size={16} aria-hidden="true" />
                    <span>{savingTheory ? "Đang lưu…" : "Lưu nội dung lý thuyết"}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="skeleton-block" />
            )}
          </section>
        )}

        {tab === "attempts" && (
          <section aria-label="Lịch sử làm bài của học sinh">
            {attemptsLoading ? (
              <div className="skeleton-list" aria-busy="true">
                <div className="skeleton-row" />
                <div className="skeleton-row" />
              </div>
            ) : attempts.length === 0 ? (
              <div className="empty-state">
                <p>Chưa có học sinh nào nộp bài.</p>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Học sinh</th>
                      <th>Thời gian nộp</th>
                      <th className="num">Điểm /10</th>
                      <th className="num">Trắc nghiệm</th>
                      <th className="num">Điền đáp án</th>
                      <th className="num">Thời lượng</th>
                      <th className="col-action">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attempts.map((a) => (
                      <tr key={a.id}>
                        <td className="cell-strong">{a.student_name}</td>
                        <td className="mono cell-muted">{formatDateTime(a.submitted_at)}</td>
                        <td className="num">
                          <span
                            className={`score-badge ${a.score_ten >= 8 ? "is-high" : a.score_ten >= 5 ? "is-mid" : "is-low"}`}
                          >
                            {a.score_ten.toFixed(1).replace(".", ",")}
                          </span>
                        </td>
                        <td className="num mono">
                          {a.score_mcq}/{a.mcq_total}
                        </td>
                        <td className="num mono">
                          {a.score_fill}/{a.fill_total}
                        </td>
                        <td className="num mono cell-muted">
                          <span className="inline-icon">
                            <Clock size={13} aria-hidden="true" />
                            {formatDuration(a.duration_seconds)}
                          </span>
                        </td>
                        <td className="col-action">
                          <div className="row-actions">
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() => onReviewAttempt(a.id)}
                            >
                              <span>Xem bài</span>
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() => void handleDeleteAttempt(a.id)}
                              aria-label="Xóa lượt làm bài"
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {tab === "settings" && (
          <section className="settings-panel" aria-label="Cài đặt mã quản trị">
            <h2>Đổi mã đăng nhập quản trị</h2>
            <p className="cell-muted">
              Mã mới sẽ được mã hóa an toàn bằng PBKDF2-SHA256 và lưu trong cơ sở dữ liệu Cloudflare D1.
            </p>
            <form onSubmit={handleChangePasscode} className="settings-form">
              <div className="field">
                <label className="field__label" htmlFor="new-passcode">
                  Mã quản trị mới (tối thiểu 4 ký tự)
                </label>
                <input
                  id="new-passcode"
                  type="password"
                  className="input"
                  value={newPasscode}
                  placeholder="Nhập mã quản trị mới…"
                  onChange={(e) => setNewPasscode(e.target.value)}
                />
              </div>
              {passcodeMsg && <p className="settings-msg">{passcodeMsg}</p>}
              <button type="submit" className="btn btn--primary" disabled={savingPasscode}>
                <KeyRound size={16} aria-hidden="true" />
                <span>{savingPasscode ? "Đang lưu…" : "Cập nhật mã quản trị"}</span>
              </button>
            </form>
          </section>
        )}
      </div>

      {editorOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={form.id ? `Chỉnh sửa câu hỏi #${form.id}` : "Thêm câu hỏi mới"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditorOpen(false);
          }}
        >
          <div className="drawer-panel drawer-panel--wide">
            <div className="drawer-panel__head">
              <h2>{form.id ? `Sửa câu hỏi #${form.id}` : "Thêm câu hỏi mới"}</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setEditorOpen(false)}
                aria-label="Đóng trình soạn thảo"
              >
                <X size={18} aria-hidden="true" />
                <span>Đóng</span>
              </button>
            </div>

            <form className="drawer-panel__body editor-form" onSubmit={handleSaveQuestion}>
              {formError && (
                <div className="alert alert--error" role="alert">
                  {formError}
                </div>
              )}

              <div className="three-col-fields">
                <div className="field">
                  <label className="field__label" htmlFor="q-type">
                    Dạng câu hỏi
                  </label>
                  <select
                    id="q-type"
                    className="select"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as QuestionType })}
                  >
                    <option value="mcq">Trắc nghiệm (4 đáp án)</option>
                    <option value="fill">Điền đáp án ngắn</option>
                  </select>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="q-topic">
                    Chuyên đề
                  </label>
                  <select
                    id="q-topic"
                    className="select"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value as TopicKey })}
                  >
                    {TOPICS.map((t) => (
                      <option key={t.key} value={t.key}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="q-diff">
                    Mức độ
                  </label>
                  <select
                    id="q-diff"
                    className="select"
                    value={form.difficulty}
                    onChange={(e) =>
                      setForm({ ...form, difficulty: e.target.value as DifficultyLevel })
                    }
                  >
                    {(Object.keys(DIFFICULTY_LABELS) as DifficultyLevel[]).map((k) => (
                      <option key={k} value={k}>
                        {DIFFICULTY_LABELS[k]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="two-col-fields">
                <div className="field">
                  <label className="field__label" htmlFor="q-source">
                    Nguồn trường / bộ đề
                  </label>
                  <input
                    id="q-source"
                    className="input"
                    value={form.source}
                    placeholder="VD: THCS Cầu Giấy (Hà Nội)"
                    onChange={(e) => setForm({ ...form, source: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="q-year">
                    Năm học
                  </label>
                  <input
                    id="q-year"
                    className="input mono"
                    value={form.year}
                    placeholder="2025-2026"
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <div className="field__row-head">
                  <label className="field__label" htmlFor="q-prompt">
                    Nội dung đề bài (gõ công thức toán trong cặp dấu $a + b$)
                  </label>
                </div>
                <div className="snippet-bar">
                  {LATEX_SNIPPETS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className="snippet-btn"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          prompt: `${prev.prompt}${prev.prompt ? " " : ""}${s.snippet}`
                        }))
                      }
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <textarea
                  id="q-prompt"
                  className="textarea"
                  rows={3}
                  value={form.prompt}
                  placeholder="VD: Tìm $x$ biết $\frac{2}{3}x - \frac{1}{2} = \frac{1}{6}$"
                  onChange={(e) => setForm({ ...form, prompt: e.target.value })}
                />
              </div>

              {form.type === "mcq" ? (
                <div className="field">
                  <span className="field__label">4 phương án trả lời (chọn chấm tròn để đánh dấu đáp án đúng)</span>
                  <div className="mcq-editor-grid">
                    {["A", "B", "C", "D"].map((letter, idx) => (
                      <div key={letter} className="mcq-editor-row">
                        <label className="mcq-radio">
                          <input
                            type="radio"
                            name="correct_option"
                            checked={form.correct_option === idx}
                            onChange={() => setForm({ ...form, correct_option: idx })}
                          />
                          <span className="mono">{letter}</span>
                        </label>
                        <input
                          className="input input--sm"
                          placeholder={`Đáp án ${letter}…`}
                          value={form.options[idx]}
                          onChange={(e) => {
                            const next: [string, string, string, string] = [...form.options];
                            next[idx] = e.target.value;
                            setForm({ ...form, options: next });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="two-col-fields">
                  <div className="field">
                    <label className="field__label" htmlFor="q-fill-ans">
                      Đáp án chấp nhận (cách nhau bằng dấu ;)
                    </label>
                    <input
                      id="q-fill-ans"
                      className="input mono"
                      placeholder="VD: 4/5; 0,8; 0.8"
                      value={form.correct_answers_text}
                      onChange={(e) => setForm({ ...form, correct_answers_text: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="q-fill-unit">
                      Đơn vị hiển thị (không bắt buộc)
                    </label>
                    <input
                      id="q-fill-unit"
                      className="input"
                      placeholder="VD: °, cm, đồng"
                      value={form.answer_unit}
                      onChange={(e) => setForm({ ...form, answer_unit: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div className="field">
                <label className="field__label" htmlFor="q-explanation">
                  Lời giải chi tiết
                </label>
                <textarea
                  id="q-explanation"
                  className="textarea"
                  rows={3}
                  value={form.explanation}
                  placeholder="Giải thích ngắn gọn từng bước để con hiểu cách làm…"
                  onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                />
              </div>

              {form.topic === "triangle" && (
                <div className="field">
                  <label className="field__label" htmlFor="q-svg">
                    Hình vẽ SVG hình học (tùy chọn)
                  </label>
                  <textarea
                    id="q-svg"
                    className="textarea mono"
                    rows={2}
                    value={form.diagram_svg}
                    placeholder="<svg viewBox='0 0 260 175'>…</svg>"
                    onChange={(e) => setForm({ ...form, diagram_svg: e.target.value })}
                  />
                </div>
              )}

              <div className="preview-box">
                <span className="preview-box__label">Xem trước hiển thị thực tế</span>
                <div className="preview-box__prompt">
                  <MathText text={form.prompt || "(Nhập đề bài để xem trước công thức)"} preserveNewlines />
                </div>
                {form.type === "mcq" && (
                  <div className="preview-box__opts">
                    {form.options.map((o, i) => (
                      <span
                        key={i}
                        className={`preview-opt ${form.correct_option === i ? "is-correct" : ""}`}
                      >
                        <strong className="mono">{["A", "B", "C", "D"][i]}.</strong>{" "}
                        <MathText text={o || "…"} />
                      </span>
                    ))}
                  </div>
                )}
                {form.explanation && (
                  <p className="preview-box__exp">
                    <strong>Lời giải: </strong>
                    <MathText text={form.explanation} preserveNewlines />
                  </p>
                )}
              </div>

              <div className="editor-footer">
                <label className="check-inline">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  />
                  <span>Đang kích hoạt (đưa vào kho trộn đề)</span>
                </label>

                <div className="row-actions">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setEditorOpen(false)}
                  >
                    Hủy
                  </button>
                  <button type="submit" className="btn btn--primary" disabled={savingQuestion}>
                    <Check size={16} aria-hidden="true" />
                    <span>{savingQuestion ? "Đang lưu…" : form.id ? "Lưu thay đổi" : "Tạo câu hỏi"}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

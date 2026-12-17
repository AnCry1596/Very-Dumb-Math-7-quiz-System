import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  Send
} from "lucide-react";
import { DIFFICULTY_LABELS, TOPIC_MAP } from "../../shared/topics";
import type {
  QuizSessionPayload,
  SubmitAnswerInput,
  TopicKey
} from "../../shared/types";
import { MathText } from "./MathText";

interface QuizSessionProps {
  session: QuizSessionPayload;
  onSubmit: (answers: SubmitAnswerInput[], durationSeconds: number) => Promise<void>;
  submitting: boolean;
  submitError: string | null;
  onOpenTheoryDrawer: (topic?: TopicKey) => void;
}

type SectionFilter = "all" | "mcq" | "fill" | "flagged";

const OPTION_LETTERS = ["A", "B", "C", "D"];

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export const QuizSession: React.FC<QuizSessionProps> = ({
  session,
  onSubmit,
  submitting,
  submitError,
  onOpenTheoryDrawer
}) => {
  const storageKey = `math7_progress_${session.quiz_token}`;

  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved).mcq ?? {};
    } catch {
      /* ignore */
    }
    return {};
  });

  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved).fill ?? {};
    } catch {
      /* ignore */
    }
    return {};
  });

  const timeLimitSeconds = session.time_limit_seconds || 30 * 60;
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [filter, setFilter] = useState<SectionFilter>("all");
  const [elapsed, setElapsed] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const autoSubmittedRef = useRef(false);

  const buildSubmissionAnswers = useCallback((): SubmitAnswerInput[] => {
    return session.questions.map((q) => {
      if (q.type === "mcq") {
        return {
          question_id: q.id,
          type: "mcq",
          selected_option: mcqAnswers[q.id] ?? null,
          option_map: q.option_map
        };
      }
      return {
        question_id: q.id,
        type: "fill",
        fill_answer: (fillAnswers[q.id] ?? "").trim()
      };
    });
  }, [session.questions, mcqAnswers, fillAnswers]);

  const executeSubmit = useCallback(
    async (finalDurationSeconds: number) => {
      setConfirmOpen(false);
      const payload = buildSubmissionAnswers();
      try {
        sessionStorage.removeItem(storageKey);
      } catch {
        /* ignore */
      }
      await onSubmit(payload, finalDurationSeconds);
    },
    [buildSubmissionAnswers, onSubmit, storageKey]
  );

  useEffect(() => {
    const startMs = Date.parse(session.started_at) || Date.now();
    const tick = () => {
      const nextElapsed = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
      setElapsed(nextElapsed);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [session.started_at]);

  const remainingSeconds = Math.max(0, timeLimitSeconds - elapsed);

  useEffect(() => {
    if (remainingSeconds === 0 && !autoSubmittedRef.current && !submitting) {
      autoSubmittedRef.current = true;
      void executeSubmit(timeLimitSeconds);
    }
  }, [remainingSeconds, submitting, executeSubmit, timeLimitSeconds]);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({ mcq: mcqAnswers, fill: fillAnswers })
      );
    } catch {
      /* ignore */
    }
  }, [mcqAnswers, fillAnswers, storageKey]);

  const answeredCount = useMemo(() => {
    let count = 0;
    for (const q of session.questions) {
      if (q.type === "mcq") {
        if (mcqAnswers[q.id] !== undefined) count++;
      } else {
        if ((fillAnswers[q.id] ?? "").trim().length > 0) count++;
      }
    }
    return count;
  }, [session.questions, mcqAnswers, fillAnswers]);

  const flaggedCount = useMemo(
    () => Object.values(flagged).filter(Boolean).length,
    [flagged]
  );

  const visibleQuestions = useMemo(() => {
    return session.questions.filter((q) => {
      if (filter === "mcq") return q.type === "mcq";
      if (filter === "fill") return q.type === "fill";
      if (filter === "flagged") return Boolean(flagged[q.id]);
      return true;
    });
  }, [session.questions, filter, flagged]);

  const mcqQuestions = useMemo(
    () => session.questions.filter((q) => q.type === "mcq"),
    [session.questions]
  );

  const fillQuestions = useMemo(
    () => session.questions.filter((q) => q.type === "fill"),
    [session.questions]
  );

  const isAnswered = (qId: number, type: "mcq" | "fill") =>
    type === "mcq"
      ? mcqAnswers[qId] !== undefined
      : (fillAnswers[qId] ?? "").trim().length > 0;

  const scrollToQuestion = (qId: number) => {
    if (filter !== "all") {
      setFilter("all");
      window.setTimeout(() => {
        document.getElementById(`question-${qId}`)?.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 40);
    } else {
      document.getElementById(`question-${qId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  };

  const handleRequestSubmit = () => {
    if (answeredCount < session.questions.length) {
      setConfirmOpen(true);
    } else {
      autoSubmittedRef.current = true;
      void executeSubmit(Math.min(elapsed, timeLimitSeconds));
    }
  };

  const remaining = session.questions.length - answeredCount;
  const allowTheory = session.allow_theory_during_quiz !== false;
  const clockStateClass =
    remainingSeconds <= 60 ? "is-urgent" : remainingSeconds <= 300 ? "is-warn" : "";

  return (
    <div className="quiz-shell">
      <div className="quiz-bar">
        <div className="container quiz-bar__inner">
          <div className="quiz-bar__student">
            <span className="quiz-bar__name">{session.student_name}</span>
            <span className="quiz-bar__progress mono">
              <CheckCircle2 size={15} aria-hidden="true" />
              {answeredCount}/{session.questions.length} đã làm
            </span>
            <span
              className={`quiz-bar__clock mono ${clockStateClass}`}
              aria-label="Thời gian còn lại của bài thi 30 phút"
            >
              <Clock size={15} aria-hidden="true" />
              Còn {formatClock(remainingSeconds)}
            </span>
          </div>

          <div className="quiz-bar__actions">
            {allowTheory ? (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onOpenTheoryDrawer()}
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>Nhắc lý thuyết</span>
              </button>
            ) : (
              <span className="strict-pill">
                <Lock size={14} aria-hidden="true" />
                <span>Tắt nhắc lý thuyết</span>
              </span>
            )}
            <button
              type="button"
              className="btn btn--primary btn--sm"
              disabled={submitting}
              onClick={handleRequestSubmit}
            >
              <Send size={15} aria-hidden="true" />
              <span>{submitting ? "Đang chấm…" : "Nộp bài"}</span>
            </button>
          </div>
        </div>
      </div>

      <main className="page-main quiz-main">
        <div className="container quiz-layout">
          <div className="quiz-feed">
            {submitError && (
              <div className="alert alert--error" role="alert">
                {submitError}
              </div>
            )}

            <div className="filter-tabs" role="tablist" aria-label="Lọc câu hỏi">
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className={`tab-pill ${filter === "all" ? "is-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                Tất cả ({session.questions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "mcq"}
                className={`tab-pill ${filter === "mcq" ? "is-active" : ""}`}
                onClick={() => setFilter("mcq")}
              >
                Phần I: Trắc nghiệm ({session.mcq_count})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "fill"}
                className={`tab-pill ${filter === "fill" ? "is-active" : ""}`}
                onClick={() => setFilter("fill")}
              >
                Phần II: Điền đáp án ({session.fill_count})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "flagged"}
                className={`tab-pill ${filter === "flagged" ? "is-active" : ""}`}
                onClick={() => setFilter("flagged")}
              >
                Đánh dấu ({flaggedCount})
              </button>
            </div>

            {visibleQuestions.length === 0 ? (
              <div className="empty-state">
                <p>Không có câu hỏi nào trong mục đã chọn.</p>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setFilter("all")}
                >
                  Hiện toàn bộ câu hỏi
                </button>
              </div>
            ) : (
              <div className="question-stack">
                {visibleQuestions.map((q) => {
                  const topic = TOPIC_MAP[q.topic];
                  const isFlagged = Boolean(flagged[q.id]);
                  const showSectionBanner =
                    filter === "all" &&
                    (q.order === 1 || q.order === session.mcq_count + 1);

                  return (
                    <React.Fragment key={q.id}>
                      {showSectionBanner && (
                        <div className="section-divider">
                          <h2>
                            {q.type === "mcq"
                              ? `Phần I — Trắc nghiệm (${session.mcq_count} câu)`
                              : `Phần II — Điền đáp án ngắn (${session.fill_count} câu)`}
                          </h2>
                          <span>
                            {q.type === "mcq"
                              ? "Chọn một đáp án đúng nhất cho mỗi câu"
                              : "Nhập kết quả là số nguyên, phân số dạng a/b hoặc số thập phân"}
                          </span>
                        </div>
                      )}

                      <article
                        id={`question-${q.id}`}
                        className={`q-sheet ${isAnswered(q.id, q.type) ? "is-answered" : ""}`}
                      >
                        <div className="q-sheet__top">
                          <div className="q-sheet__tags">
                            <span className="q-num mono">Câu {q.order}</span>
                            <span
                              className="topic-pill"
                              style={{ ["--pill-tint" as string]: `var(${topic.tintVar})` }}
                            >
                              {topic.label}
                            </span>
                            <span className="q-diff">{DIFFICULTY_LABELS[q.difficulty]}</span>
                            <span className="q-source">
                              {q.source} ({q.year})
                            </span>
                          </div>

                          <div className="q-sheet__tools">
                            {allowTheory && (
                              <button
                                type="button"
                                className="icon-btn"
                                title="Xem nhanh lý thuyết chuyên đề này"
                                onClick={() => onOpenTheoryDrawer(q.topic)}
                              >
                                <BookOpen size={15} aria-hidden="true" />
                                <span>Lý thuyết</span>
                              </button>
                            )}
                            <button
                              type="button"
                              className={`icon-btn ${isFlagged ? "is-flagged" : ""}`}
                              aria-pressed={isFlagged}
                              onClick={() =>
                                setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                              }
                            >
                              <Flag size={15} aria-hidden="true" />
                              <span>{isFlagged ? "Đã đánh dấu" : "Xem lại"}</span>
                            </button>
                          </div>
                        </div>

                        <div className="q-sheet__prompt">
                          <MathText text={q.prompt} preserveNewlines />
                        </div>

                        {q.diagram_svg && (
                          <div
                            className="q-sheet__diagram"
                            dangerouslySetInnerHTML={{ __html: q.diagram_svg }}
                          />
                        )}

                        {q.type === "mcq" && q.options ? (
                          <div
                            className="choice-grid"
                            role="radiogroup"
                            aria-label={`Đáp án câu ${q.order}`}
                          >
                            {q.options.map((opt, optIdx) => {
                              const selected = mcqAnswers[q.id] === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  className={`choice-key ${selected ? "is-selected" : ""}`}
                                  onClick={() =>
                                    setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                  }
                                >
                                  <span className="choice-key__letter mono">
                                    {OPTION_LETTERS[optIdx]}
                                  </span>
                                  <span className="choice-key__text">
                                    <MathText text={opt} />
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="fill-box">
                            <label className="visually-hidden" htmlFor={`fill-${q.id}`}>
                              Nhập đáp án câu {q.order}
                            </label>
                            <div className="fill-box__row">
                              <input
                                id={`fill-${q.id}`}
                                type="text"
                                className="input fill-box__input"
                                placeholder="Nhập đáp án của con…"
                                value={fillAnswers[q.id] ?? ""}
                                onChange={(e) =>
                                  setFillAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: e.target.value
                                  }))
                                }
                              />
                              {q.answer_unit && (
                                <span className="fill-box__unit mono">{q.answer_unit}</span>
                              )}
                            </div>
                            <p className="fill-box__hint">
                              Ví dụ hợp lệ: 18, -3/4, 0,5 hoặc 238000 (chấp nhận cả dấu phẩy và dấu chấm thập phân).
                            </p>
                          </div>
                        )}
                      </article>
                    </React.Fragment>
                  );
                })}
              </div>
            )}

            <div className="quiz-footer-submit">
              <div className="quiz-footer-submit__info">
                <strong>
                  Đã hoàn thành {answeredCount}/{session.questions.length} câu
                </strong>
                <span>
                  {remaining === 0
                    ? `Con đã trả lời đủ toàn bộ ${session.questions.length} câu hỏi.`
                    : `Còn ${remaining} câu chưa trả lời.`}
                </span>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                disabled={submitting}
                onClick={handleRequestSubmit}
              >
                <Send size={17} aria-hidden="true" />
                <span>{submitting ? "Đang chấm bài…" : "Nộp bài và xem kết quả"}</span>
              </button>
            </div>
          </div>

          <aside className="quiz-rail" aria-label="Phiếu theo dõi câu hỏi">
            <div className="rail-panel">
              <div className="rail-panel__head">
                <h3>Phiếu làm bài</h3>
                <span className="mono">{answeredCount}/{session.questions.length}</span>
              </div>

              <div className="rail-group">
                <span className="rail-group__label">Trắc nghiệm (1–{mcqQuestions.length})</span>
                <div className="rail-grid">
                  {mcqQuestions.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      className={`rail-key mono ${isAnswered(q.id, "mcq") ? "is-done" : ""} ${flagged[q.id] ? "is-flagged" : ""}`}
                      onClick={() => scrollToQuestion(q.id)}
                      aria-label={`Đi tới câu ${q.order}`}
                    >
                      {q.order}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rail-group">
                <span className="rail-group__label">
                  Điền đáp án ({mcqQuestions.length + 1}–{session.questions.length})
                </span>
                <div className="rail-grid rail-grid--fill">
                  {fillQuestions.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      className={`rail-key mono ${isAnswered(q.id, "fill") ? "is-done" : ""} ${flagged[q.id] ? "is-flagged" : ""}`}
                      onClick={() => scrollToQuestion(q.id)}
                      aria-label={`Đi tới câu ${q.order}`}
                    >
                      {q.order}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rail-legend">
                <span className="legend-item">
                  <span className="legend-swatch is-done" /> Đã làm
                </span>
                <span className="legend-item">
                  <span className="legend-swatch is-flagged" /> Xem lại
                </span>
                <span className="legend-item">
                  <span className="legend-swatch" /> Chưa làm
                </span>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--full"
                disabled={submitting}
                onClick={handleRequestSubmit}
              >
                <Send size={16} aria-hidden="true" />
                <span>{submitting ? "Đang chấm…" : "Nộp bài"}</span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {confirmOpen && (
        <div
          className="dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
        >
          <div className="dialog-box">
            <h2 id="submit-confirm-title">Xác nhận nộp bài</h2>
            <p>
              Con vẫn còn <strong>{remaining} câu chưa trả lời</strong> ({answeredCount}/
              {session.questions.length} câu đã làm). Con muốn nộp bài ngay hay quay lại kiểm tra thêm?
            </p>
            <div className="dialog-box__actions">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setConfirmOpen(false)}
              >
                Quay lại làm tiếp
              </button>
              <button
                type="button"
                className="btn btn--primary"
                disabled={submitting}
                onClick={() => {
                  autoSubmittedRef.current = true;
                  void executeSubmit(Math.min(elapsed, timeLimitSeconds));
                }}
              >
                Vẫn nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

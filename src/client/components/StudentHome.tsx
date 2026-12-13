import React, { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Clock, History, Lock, RefreshCw, Shuffle } from "lucide-react";
import { TOPICS } from "../../shared/topics";
import type { AttemptSummary, PoolStats } from "../../shared/types";
import { api } from "../lib/api";

interface StudentHomeProps {
  studentName: string;
  onStudentNameChange: (name: string) => void;
  onStartQuiz: (name: string, disableTheory: boolean) => Promise<void>;
  starting: boolean;
  startError: string | null;
  onOpenTheory: () => void;
  onReviewAttempt: (attemptId: string) => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatDateTime(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(d);
  } catch {
    return iso;
  }
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  studentName,
  onStudentNameChange,
  onStartQuiz,
  starting,
  startError,
  onOpenTheory,
  onReviewAttempt
}) => {
  const [stats, setStats] = useState<PoolStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [attempts, setAttempts] = useState<AttemptSummary[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState(true);
  const [nameError, setNameError] = useState<string | null>(null);
  const [adminAllowsTheory, setAdminAllowsTheory] = useState(true);
  const [disableTheoryForRun, setDisableTheoryForRun] = useState(false);

  const loadStats = async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const data = await api.getPoolStats();
      setStats(data);
    } catch (err) {
      setStatsError(err instanceof Error ? err.message : "Không tải được dữ liệu ngân hàng đề.");
    } finally {
      setStatsLoading(false);
    }
  };

  const loadAttempts = async () => {
    setAttemptsLoading(true);
    try {
      const data = await api.getRecentAttempts();
      setAttempts(data.attempts);
    } catch {
      setAttempts([]);
    } finally {
      setAttemptsLoading(false);
    }
  };

  useEffect(() => {
    void loadStats();
    void loadAttempts();
    api
      .getPublicSettings()
      .then((s) => setAdminAllowsTheory(s.allow_theory_during_quiz))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = studentName.trim();
    if (!cleaned) {
      setNameError("Con hãy nhập họ và tên trước khi bắt đầu làm đề nhé.");
      return;
    }
    setNameError(null);
    await onStartQuiz(cleaned, !adminAllowsTheory || disableTheoryForRun);
  };

  return (
    <main className="page-main">
      <div className="container">
        <section className="desk-grid" aria-label="Bắt đầu luyện đề Toán 7">
          <div className="desk-intro">
            <h1 className="desk-title">Luyện đề Toán 7 mỗi ngày</h1>
            <p className="desk-lead">
              Mỗi lượt thi trộn ngẫu nhiên 40 câu trắc nghiệm và 10 câu điền đáp án (50 câu trong 45 phút) từ ngân hàng đề trường THCS Việt Nam (2024–2027), kèm nhắc lại lý thuyết và lời giải chi tiết.
            </p>

            <form className="start-tray" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="student-name-input">
                  Họ và tên học sinh
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  className={`input ${nameError ? "is-error" : ""}`}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  value={studentName}
                  maxLength={80}
                  autoComplete="name"
                  onChange={(e) => {
                    onStudentNameChange(e.target.value);
                    if (nameError) setNameError(null);
                  }}
                />
                {nameError && (
                  <p className="field__error" role="alert">
                    {nameError}
                  </p>
                )}
              </div>

              {startError && (
                <div className="alert alert--error" role="alert">
                  {startError}
                </div>
              )}

              {adminAllowsTheory ? (
                <label className="check-inline exam-mode-option">
                  <input
                    type="checkbox"
                    checked={disableTheoryForRun}
                    onChange={(e) => setDisableTheoryForRun(e.target.checked)}
                  />
                  <span>Tắt nhắc lại lý thuyết trong khi làm bài (chế độ thi thử)</span>
                </label>
              ) : (
                <div className="exam-mode-notice">
                  <Lock size={15} aria-hidden="true" />
                  <span>
                    Chế độ thi nghiêm túc đang bật: nhắc lại lý thuyết được tắt trong suốt bài làm (vẫn xem lại được sau khi nộp bài).
                  </span>
                </div>
              )}

              <div className="start-tray__actions">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={starting}
                >
                  <Shuffle size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{starting ? "Đang trộn đề ngẫu nhiên…" : "Bắt đầu làm đề mới"}</span>
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={onOpenTheory}
                >
                  <BookOpen size={18} strokeWidth={2} aria-hidden="true" />
                  <span>Xem nhắc lại lý thuyết</span>
                </button>
              </div>

              <div className="start-tray__meta">
                <span className="meta-chip">
                  <span className="mono">40</span> câu trắc nghiệm
                </span>
                <span className="meta-chip">
                  <span className="mono">10</span> câu điền đáp án
                </span>
                <span className="meta-chip">
                  Thời gian <span className="mono">45</span> phút
                </span>
                <span className="meta-chip">
                  <span className="mono">0,2</span> điểm/câu (thang <span className="mono">10,0</span>)
                </span>
              </div>
            </form>
          </div>

          <aside className="pool-panel" aria-label="Cấu trúc ngân hàng câu hỏi">
            <div className="pool-panel__head">
              <h2>Ngân hàng 6 chuyên đề</h2>
              {stats && (
                <span className="mono pool-panel__count">
                  {stats.total_active} câu đang dùng
                </span>
              )}
            </div>

            {statsLoading ? (
              <div className="skeleton-list" aria-busy="true">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="skeleton-row" />
                ))}
              </div>
            ) : statsError ? (
              <div className="state-box">
                <p>{statsError}</p>
                <button type="button" className="btn btn--secondary btn--sm" onClick={loadStats}>
                  <RefreshCw size={15} aria-hidden="true" />
                  <span>Tải lại</span>
                </button>
              </div>
            ) : stats ? (
              <div className="table-wrap">
                <table className="data-table data-table--compact">
                  <thead>
                    <tr>
                      <th>Chuyên đề</th>
                      <th className="num">Trắc nghiệm</th>
                      <th className="num">Điền đáp án</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOPICS.map((t) => {
                      const row = stats.by_topic[t.key] ?? { mcq: 0, fill: 0, total: 0 };
                      return (
                        <tr key={t.key}>
                          <td>
                            <span
                              className="topic-pill"
                              style={{ ["--pill-tint" as string]: `var(${t.tintVar})` }}
                            >
                              {t.label}
                            </span>
                          </td>
                          <td className="num mono">{row.mcq}</td>
                          <td className="num mono">{row.fill}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th>Tổng kho câu hỏi</th>
                      <th className="num mono">{stats.mcq_active}</th>
                      <th className="num mono">{stats.fill_active}</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : null}
          </aside>
        </section>

        <section className="history-section" aria-label="Lịch sử làm bài gần đây">
          <div className="section-head">
            <div className="section-head__title">
              <History size={18} strokeWidth={2} aria-hidden="true" />
              <h2>Bài làm gần đây</h2>
            </div>
            {attempts.length > 0 && (
              <span className="section-head__sub">Nhấn vào từng lượt để xem lại lời giải chi tiết</span>
            )}
          </div>

          {attemptsLoading ? (
            <div className="skeleton-list" aria-busy="true">
              <div className="skeleton-row" />
              <div className="skeleton-row" />
            </div>
          ) : attempts.length === 0 ? (
            <div className="empty-state">
              <p>Chưa có bài làm nào được lưu. Hãy nhập tên ở trên và hoàn thành đề đầu tiên nhé.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Học sinh</th>
                    <th>Thời gian nộp</th>
                    <th className="num">Điểm /10</th>
                    <th className="num">Số câu đúng</th>
                    <th className="num">Thời lượng</th>
                    <th className="col-action">Chi tiết</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((a) => (
                    <tr key={a.id}>
                      <td className="cell-strong">{a.student_name}</td>
                      <td className="mono cell-muted">{formatDateTime(a.submitted_at)}</td>
                      <td className="num">
                        <span className={`score-badge ${a.score_ten >= 8 ? "is-high" : a.score_ten >= 5 ? "is-mid" : "is-low"}`}>
                          {a.score_ten.toFixed(1).replace(".", ",")}
                        </span>
                      </td>
                      <td className="num mono">
                        {a.score_total}/{a.total_questions}
                      </td>
                      <td className="num mono cell-muted">
                        <span className="inline-icon">
                          <Clock size={14} aria-hidden="true" />
                          {formatDuration(a.duration_seconds)}
                        </span>
                      </td>
                      <td className="col-action">
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => onReviewAttempt(a.id)}
                        >
                          <span>Xem lại</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

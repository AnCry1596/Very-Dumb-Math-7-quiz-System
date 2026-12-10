import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Clock,
  Home,
  Shuffle,
  X
} from "lucide-react";
import { TOPIC_MAP } from "../../shared/topics";
import type { AttemptResult, TopicKey } from "../../shared/types";
import { MathText } from "./MathText";

interface QuizResultProps {
  result: AttemptResult;
  onStartNewQuiz: () => void;
  onBackHome: () => void;
  onOpenTheoryDrawer: (topic?: TopicKey) => void;
  starting: boolean;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} phút ${String(s).padStart(2, "0")} giây`;
}

function getFeedbackMessage(scoreTen: number): string {
  if (scoreTen >= 9) return "Xuất sắc! Con nắm rất chắc kiến thức Toán 7 cả cơ bản lẫn nâng cao.";
  if (scoreTen >= 7.5) return "Rất tốt! Con hãy xem kỹ lại vài câu sai bên dưới để bứt lên điểm 9–10 nhé.";
  if (scoreTen >= 5.5) return "Khá ổn rồi! Hãy ôn lại phần lý thuyết của những chuyên đề còn yếu rồi thử đề mới.";
  return "Cố lên con nhé! Hãy đọc kỹ lời giải từng câu và mở mục Nhắc lý thuyết để củng cố trước khi làm lại.";
}

export const QuizResult: React.FC<QuizResultProps> = ({
  result,
  onStartNewQuiz,
  onBackHome,
  onOpenTheoryDrawer,
  starting
}) => {
  const [filter, setFilter] = useState<"all" | "wrong" | "correct">("all");

  const wrongCount = useMemo(
    () => result.results.filter((r) => !r.is_correct).length,
    [result.results]
  );

  const filtered = useMemo(() => {
    if (filter === "wrong") return result.results.filter((r) => !r.is_correct);
    if (filter === "correct") return result.results.filter((r) => r.is_correct);
    return result.results;
  }, [result.results, filter]);

  return (
    <main className="page-main">
      <div className="container">
        <section className="result-banner" aria-label="Tổng kết điểm bài làm">
          <div className="result-banner__main">
            <h1>Kết quả bài làm của {result.student_name}</h1>
            <p className="result-banner__msg">{getFeedbackMessage(result.score_ten)}</p>

            <div className="result-banner__actions">
              <button
                type="button"
                className="btn btn--primary"
                disabled={starting}
                onClick={onStartNewQuiz}
              >
                <Shuffle size={17} aria-hidden="true" />
                <span>{starting ? "Đang tạo đề mới…" : "Làm đề ngẫu nhiên khác"}</span>
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={onBackHome}
              >
                <Home size={17} aria-hidden="true" />
                <span>Về trang chủ</span>
              </button>
            </div>
          </div>

          <div className="result-stamp">
            <div className="result-stamp__score mono">
              {result.score_ten.toFixed(1).replace(".", ",")}
              <span className="result-stamp__max">/10</span>
            </div>
            <dl className="result-stamp__stats">
              <div>
                <dt>Tổng câu đúng</dt>
                <dd className="mono">
                  {result.score_total}/{result.total_questions}
                </dd>
              </div>
              <div>
                <dt>Trắc nghiệm</dt>
                <dd className="mono">
                  {result.score_mcq}/{result.mcq_total}
                </dd>
              </div>
              <div>
                <dt>Điền đáp án</dt>
                <dd className="mono">
                  {result.score_fill}/{result.fill_total}
                </dd>
              </div>
              <div>
                <dt>Thời gian</dt>
                <dd className="mono inline-icon">
                  <Clock size={13} aria-hidden="true" />
                  {formatDuration(result.duration_seconds)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="breakdown-section" aria-label="Phân tích theo chuyên đề">
          <h2>Kết quả theo từng chuyên đề</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Chuyên đề</th>
                  <th className="num">Đúng / Tổng</th>
                  <th>Mức độ thành thạo</th>
                  <th className="col-action">Ôn tập</th>
                </tr>
              </thead>
              <tbody>
                {result.breakdown.map((b) => {
                  const meta = TOPIC_MAP[b.topic];
                  const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
                  return (
                    <tr key={b.topic}>
                      <td>
                        <span
                          className="topic-pill"
                          style={{ ["--pill-tint" as string]: `var(${meta.tintVar})` }}
                        >
                          {meta.label}
                        </span>
                      </td>
                      <td className="num mono">
                        {b.correct}/{b.total}
                      </td>
                      <td>
                        <div className="meter-cell">
                          <div className="meter" aria-hidden="true">
                            <div
                              className="meter__fill"
                              style={{ transform: `scaleX(${pct / 100})` }}
                            />
                          </div>
                          <span className="mono">{pct}%</span>
                        </div>
                      </td>
                      <td className="col-action">
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => onOpenTheoryDrawer(b.topic)}
                        >
                          <BookOpen size={14} aria-hidden="true" />
                          <span>Ôn lý thuyết</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="review-section" aria-label="Chi tiết từng câu và lời giải">
          <div className="review-head">
            <h2>Đáp án và lời giải chi tiết</h2>
            <div className="filter-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className={`tab-pill ${filter === "all" ? "is-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                Tất cả ({result.results.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "wrong"}
                className={`tab-pill ${filter === "wrong" ? "is-active" : ""}`}
                onClick={() => setFilter("wrong")}
              >
                Câu sai ({wrongCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "correct"}
                className={`tab-pill ${filter === "correct" ? "is-active" : ""}`}
                onClick={() => setFilter("correct")}
              >
                Câu đúng ({result.score_total})
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>
                {filter === "wrong"
                  ? "Tuyệt vời! Con không làm sai câu nào."
                  : "Chưa có câu nào trong nhóm này."}
              </p>
            </div>
          ) : (
            <div className="question-stack">
              {filtered.map((item) => {
                const topic = TOPIC_MAP[item.topic];
                return (
                  <article
                    key={item.question_id}
                    className={`q-sheet q-sheet--review ${item.is_correct ? "is-correct" : "is-wrong"}`}
                  >
                    <div className="q-sheet__top">
                      <div className="q-sheet__tags">
                        <span className="q-num mono">Câu {item.order}</span>
                        <span
                          className="topic-pill"
                          style={{ ["--pill-tint" as string]: `var(${topic.tintVar})` }}
                        >
                          {topic.label}
                        </span>
                        <span className="q-source">
                          {item.source} ({item.year})
                        </span>
                      </div>

                      <span className={`verdict ${item.is_correct ? "is-correct" : "is-wrong"}`}>
                        {item.is_correct ? (
                          <>
                            <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                            <span>Chính xác</span>
                          </>
                        ) : (
                          <>
                            <X size={14} strokeWidth={2.5} aria-hidden="true" />
                            <span>Chưa đúng</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="q-sheet__prompt">
                      <MathText text={item.prompt} preserveNewlines />
                    </div>

                    {item.diagram_svg && (
                      <div
                        className="q-sheet__diagram"
                        dangerouslySetInnerHTML={{ __html: item.diagram_svg }}
                      />
                    )}

                    {item.type === "mcq" && item.options ? (
                      <div className="choice-grid choice-grid--review">
                        {item.options.map((opt, idx) => {
                          const isCorrectOpt = idx === item.correct_option;
                          const isStudentPick = idx === item.selected_option;
                          let stateCls = "";
                          if (isCorrectOpt) stateCls = "is-correct-opt";
                          else if (isStudentPick && !isCorrectOpt) stateCls = "is-wrong-opt";

                          return (
                            <div key={idx} className={`choice-key choice-key--static ${stateCls}`}>
                              <span className="choice-key__letter mono">{OPTION_LETTERS[idx]}</span>
                              <span className="choice-key__text">
                                <MathText text={opt} />
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="fill-review">
                        <div className="fill-review__item">
                          <span className="fill-review__label">Con đã điền</span>
                          <span className={`mono fill-review__val ${item.is_correct ? "is-ok" : "is-bad"}`}>
                            {item.student_fill ? `${item.student_fill} ${item.answer_unit}`.trim() : "(Bỏ trống)"}
                          </span>
                        </div>
                        <div className="fill-review__item">
                          <span className="fill-review__label">Đáp án đúng</span>
                          <span className="mono fill-review__val is-ok">
                            {(item.correct_answers?.[0] ?? "") +
                              (item.answer_unit ? ` ${item.answer_unit}` : "")}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="explanation-box">
                      <span className="explanation-box__title">Lời giải chi tiết</span>
                      <p>
                        <MathText text={item.explanation} preserveNewlines />
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

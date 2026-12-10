import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, Lightbulb, RefreshCw, Search } from "lucide-react";
import { TOPIC_MAP, TOPICS } from "../../shared/topics";
import type { TheoryNote, TopicKey } from "../../shared/types";
import { api } from "../lib/api";
import { MathText } from "./MathText";

interface TheoryPageProps {
  initialTopic?: TopicKey | "all";
  onBackToPractice: () => void;
}

export const TheoryPage: React.FC<TheoryPageProps> = ({
  initialTopic = "all",
  onBackToPractice
}) => {
  const [notes, setNotes] = useState<TheoryNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<TopicKey | "all">(initialTopic);
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getTheory();
      setNotes(data.notes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không tải được sổ tay lý thuyết.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((n) => {
      if (activeTopic !== "all" && n.topic !== activeTopic) return false;
      if (!q) return true;
      const hay = `${n.title} ${n.summary} ${n.tips} ${n.example_problem} ${n.formulas
        .map((f) => `${f.label} ${f.note}`)
        .join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [notes, activeTopic, search]);

  return (
    <main className="page-main">
      <div className="container">
        <header className="page-header">
          <div>
            <h1>Nhắc lại lý thuyết Toán 7</h1>
            <p className="page-header__sub">
              Tóm tắt công thức trọng tâm, ví dụ mẫu và lưu ý tránh mất điểm cho cả 6 chuyên đề chương trình GDPT 2018.
            </p>
          </div>
          <button type="button" className="btn btn--primary" onClick={onBackToPractice}>
            <BookOpen size={17} aria-hidden="true" />
            <span>Quay lại làm đề</span>
          </button>
        </header>

        <div className="theory-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Chọn chuyên đề lý thuyết">
            <button
              type="button"
              role="tab"
              aria-selected={activeTopic === "all"}
              className={`tab-pill ${activeTopic === "all" ? "is-active" : ""}`}
              onClick={() => setActiveTopic("all")}
            >
              Tất cả 6 chuyên đề
            </button>
            {TOPICS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={activeTopic === t.key}
                className={`tab-pill ${activeTopic === t.key ? "is-active" : ""}`}
                onClick={() => setActiveTopic(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="search-wrap">
            <Search size={16} aria-hidden="true" className="search-wrap__icon" />
            <input
              type="search"
              className="input input--search"
              placeholder="Tìm công thức, quy tắc…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="skeleton-list" aria-busy="true">
            <div className="skeleton-block" />
            <div className="skeleton-block" />
          </div>
        ) : error ? (
          <div className="state-box">
            <p>{error}</p>
            <button type="button" className="btn btn--secondary" onClick={load}>
              <RefreshCw size={15} aria-hidden="true" />
              <span>Thử tải lại</span>
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p>Không tìm thấy nội dung lý thuyết phù hợp với từ khóa "{search}".</p>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                setSearch("");
                setActiveTopic("all");
              }}
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          <div className="theory-stack">
            {filtered.map((note) => {
              const meta = TOPIC_MAP[note.topic];
              return (
                <article key={note.topic} className="theory-sheet">
                  <div className="theory-sheet__head">
                    <span
                      className="topic-pill"
                      style={{ ["--pill-tint" as string]: `var(${meta.tintVar})` }}
                    >
                      {meta.label}
                    </span>
                    <h2>{note.title}</h2>
                    <p className="theory-sheet__summary">
                      <MathText text={note.summary} />
                    </p>
                  </div>

                  <div className="table-wrap">
                    <table className="data-table formula-table">
                      <thead>
                        <tr>
                          <th>Quy tắc / Công thức</th>
                          <th>Biểu thức</th>
                          <th>Ghi chú nhanh</th>
                        </tr>
                      </thead>
                      <tbody>
                        {note.formulas.map((f, idx) => (
                          <tr key={idx}>
                            <td className="cell-strong">{f.label}</td>
                            <td className="formula-cell">
                              <MathText text={f.formula} />
                            </td>
                            <td className="cell-muted">
                              <MathText text={f.note} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="theory-example">
                    <div className="theory-example__col">
                      <h3>Ví dụ mẫu</h3>
                      <p>
                        <MathText text={note.example_problem} preserveNewlines />
                      </p>
                    </div>
                    <div className="theory-example__col">
                      <h3>Cách giải nhanh</h3>
                      <p>
                        <MathText text={note.example_solution} preserveNewlines />
                      </p>
                    </div>
                  </div>

                  <div className="theory-tip">
                    <Lightbulb size={18} strokeWidth={2} aria-hidden="true" />
                    <p>
                      <strong>Lưu ý tránh mất điểm: </strong>
                      <MathText text={note.tips} />
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

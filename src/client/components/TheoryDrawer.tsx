import React, { useEffect, useState } from "react";
import { Lightbulb, X } from "lucide-react";
import { TOPIC_MAP, TOPICS } from "../../shared/topics";
import type { TheoryNote, TopicKey } from "../../shared/types";
import { api } from "../lib/api";
import { MathText } from "./MathText";

interface TheoryDrawerProps {
  open: boolean;
  initialTopic?: TopicKey;
  onClose: () => void;
}

export const TheoryDrawer: React.FC<TheoryDrawerProps> = ({
  open,
  initialTopic,
  onClose
}) => {
  const [notes, setNotes] = useState<TheoryNote[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<TopicKey>(initialTopic ?? "quick_solve");

  useEffect(() => {
    if (initialTopic) setSelectedTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (!open || notes.length > 0) return;
    setLoading(true);
    api
      .getTheory()
      .then((d) => setNotes(d.notes))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [open, notes.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeNote = notes.find((n) => n.topic === selectedTopic) ?? notes[0];

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Sổ tay nhắc lại lý thuyết Toán 7"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-panel__head">
          <h2>Nhắc lại lý thuyết nhanh</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Đóng sổ tay lý thuyết"
          >
            <X size={18} aria-hidden="true" />
            <span>Đóng</span>
          </button>
        </div>

        <div className="drawer-tabs" role="tablist">
          {TOPICS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={selectedTopic === t.key}
              className={`tab-pill ${selectedTopic === t.key ? "is-active" : ""}`}
              onClick={() => setSelectedTopic(t.key)}
            >
              {t.shortLabel}
            </button>
          ))}
        </div>

        <div className="drawer-panel__body">
          {loading ? (
            <div className="skeleton-list" aria-busy="true">
              <div className="skeleton-row" />
              <div className="skeleton-block" />
            </div>
          ) : activeNote ? (
            <div className="drawer-theory">
              <span
                className="topic-pill"
                style={{
                  ["--pill-tint" as string]: `var(${TOPIC_MAP[activeNote.topic].tintVar})`
                }}
              >
                {TOPIC_MAP[activeNote.topic].label}
              </span>
              <h3>{activeNote.title}</h3>
              <p className="drawer-theory__summary">
                <MathText text={activeNote.summary} />
              </p>

              <div className="drawer-formulas">
                {activeNote.formulas.map((f, idx) => (
                  <div key={idx} className="drawer-formula-row">
                    <strong>{f.label}</strong>
                    <div className="drawer-formula-math">
                      <MathText text={f.formula} />
                    </div>
                    <span>
                      <MathText text={f.note} />
                    </span>
                  </div>
                ))}
              </div>

              <div className="drawer-example">
                <strong>Ví dụ mẫu:</strong>
                <p>
                  <MathText text={activeNote.example_problem} preserveNewlines />
                </p>
                <p className="drawer-example__sol">
                  <MathText text={activeNote.example_solution} preserveNewlines />
                </p>
              </div>

              <div className="theory-tip">
                <Lightbulb size={16} aria-hidden="true" />
                <p>
                  <MathText text={activeNote.tips} />
                </p>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>Chưa có dữ liệu lý thuyết.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import { describe, expect, it } from "vitest";
import {
  calculateVietnameseScoreTen,
  gradeFillAnswer
} from "../src/shared/grading";
import { buildRandomizedQuiz } from "../src/worker/quiz";
import type { QuestionRecord, TopicKey } from "../src/shared/types";

describe("gradeFillAnswer", () => {
  it("handles Vietnamese comma decimals, dot decimals, and fractions interchangeably", () => {
    expect(gradeFillAnswer("4/5", ["4/5", "0,8"], "", "find_x")).toBe(true);
    expect(gradeFillAnswer("0,8", ["4/5"], "", "find_x")).toBe(true);
    expect(gradeFillAnswer("0.8", ["4/5"], "", "find_x")).toBe(true);
    expect(gradeFillAnswer("x = 4/5", ["4/5"], "", "find_x")).toBe(true);
    expect(gradeFillAnswer("x = -0,75", ["-3/4"], "", "find_x")).toBe(true);
    expect(gradeFillAnswer("0,81", ["4/5"], "", "find_x")).toBe(false);
  });

  it("handles Vietnamese currency formatting and units cleanly", () => {
    expect(gradeFillAnswer("238000", ["238000", "238.000"], "đồng", "percent")).toBe(true);
    expect(gradeFillAnswer("238.000 đồng", ["238000"], "đồng", "percent")).toBe(true);
    expect(gradeFillAnswer("238 000 VNĐ", ["238000"], "đồng", "percent")).toBe(true);
    expect(gradeFillAnswer("70°", ["70"], "°", "triangle")).toBe(true);
    expect(gradeFillAnswer("70 độ", ["70"], "°", "triangle")).toBe(true);
    expect(gradeFillAnswer("13,5 cm", ["13,5"], "cm", "triangle")).toBe(true);
  });

  it("enforces exact rounding precision for rounding topic", () => {
    expect(gradeFillAnswer("18,67", ["18,67", "18.67"], "", "rounding")).toBe(true);
    expect(gradeFillAnswer("18.67", ["18,67", "18.67"], "", "rounding")).toBe(true);
    expect(gradeFillAnswer("18,670", ["18,67", "18.67"], "", "rounding")).toBe(false);
    expect(gradeFillAnswer("27.000", ["27000", "27.000"], "", "rounding")).toBe(true);
  });
});

describe("calculateVietnameseScoreTen", () => {
  it("computes exact 10-point score for 40 MCQ + 10 Fill (50 questions)", () => {
    expect(calculateVietnameseScoreTen(40, 40, 10, 10)).toBe(10);
    expect(calculateVietnameseScoreTen(36, 40, 9, 10)).toBe(9);
    expect(calculateVietnameseScoreTen(0, 40, 0, 10)).toBe(0);
    expect(calculateVietnameseScoreTen(35, 40, 8, 10)).toBe(8.6);
  });

  it("preserves legacy 25 MCQ + 5 Fill scoring", () => {
    expect(calculateVietnameseScoreTen(25, 25, 5, 5)).toBe(10);
    expect(calculateVietnameseScoreTen(20, 25, 4, 5)).toBe(8);
    expect(calculateVietnameseScoreTen(22, 25, 5, 5)).toBe(9.1);
  });
});

describe("buildRandomizedQuiz", () => {
  it("generates exactly 40 MCQ + 10 Fill (50 total) stratified across all 6 topics with shuffled options", () => {
    const topics: TopicKey[] = [
      "quick_solve",
      "find_x",
      "percent",
      "rounding",
      "triangle",
      "advanced"
    ];
    const pool: QuestionRecord[] = [];
    let id = 1;
    for (const topic of topics) {
      for (let i = 0; i < 12; i++) {
        pool.push({
          id: id++,
          type: "mcq",
          topic,
          difficulty: "medium",
          source: "Test",
          year: "2026-2027",
          prompt: `MCQ ${topic} ${i}`,
          diagram_svg: null,
          options: ["A", "B", "C", "D"],
          correct_option: 0,
          correct_answers: null,
          answer_unit: "",
          explanation: "Exp",
          active: true
        });
      }
      for (let i = 0; i < 4; i++) {
        pool.push({
          id: id++,
          type: "fill",
          topic,
          difficulty: "medium",
          source: "Test",
          year: "2026-2027",
          prompt: `Fill ${topic} ${i}`,
          diagram_svg: null,
          options: null,
          correct_option: null,
          correct_answers: ["1"],
          answer_unit: "",
          explanation: "Exp",
          active: true
        });
      }
    }

    const quiz = buildRandomizedQuiz(pool, 40, 10);
    expect(quiz.mcqCount).toBe(40);
    expect(quiz.fillCount).toBe(10);
    expect(quiz.questions.length).toBe(50);

    const mcqTopics = new Set(quiz.questions.filter((q) => q.type === "mcq").map((q) => q.topic));
    expect(mcqTopics.size).toBe(6);

    const fillTopics = new Set(quiz.questions.filter((q) => q.type === "fill").map((q) => q.topic));
    expect(fillTopics.size).toBe(6);

    // Ensure no answer leakage in public payload
    for (const q of quiz.questions) {
      expect("correct_option" in q).toBe(false);
      expect("correct_answers" in q).toBe(false);
      expect("explanation" in q).toBe(false);
    }
  });
});

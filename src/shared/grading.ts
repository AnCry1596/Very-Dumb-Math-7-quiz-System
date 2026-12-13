import type { TopicKey } from "./types";

/**
 * Normalizes a Vietnamese Grade 7 math fill-in-the-blank input for fair grading.
 * Supports:
 * - Optional variable prefix: "x = 5", "A = -3/4", "x=2"
 * - Unicode minus (−, –, —) -> "-"
 * - Trailing units: "°", "độ", "%", "cm", "m", "mm", "dm", "đồng", "vnđ", "vnd", "đ", "người", "học sinh", "cái"
 * - Vietnamese comma decimals ("-0,75") vs dot decimals ("-0.75")
 * - Vietnamese thousands separators ("240.000", "240 000") when matching integer answers >= 1000
 * - Equivalent rational fractions ("-3/4" === "-0.75") for non-rounding topics
 */
export function normalizeRawAnswer(raw: string, unit = ""): string {
  let s = (raw ?? "").trim();
  if (!s) return "";

  // Normalize unicode dashes/minus and multiplication/division symbols
  s = s.replace(/[−–—]/g, "-");
  s = s.replace(/\s+/g, " ");

  // Strip common variable prefix like "x = ", "y=", "A = "
  s = s.replace(/^[a-zA-Z]\s*=\s*/i, "");

  // Strip explicit answer unit if appended by student
  if (unit) {
    const escapedUnit = unit.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    s = s.replace(new RegExp(`\\s*${escapedUnit}$`, "i"), "");
  }

  // Strip common Vietnamese math units at the end
  s = s.replace(
    /\s*(độ|°|%|cm²|cm2|cm|dm|mm|km|m²|m2|m|triệu đồng|nghìn đồng|đồng|vnđ|vnd|đ|học sinh|hs|bạn|người|quyển|chiếc|cái|giờ|phút|ngày|năm)$/i,
    ""
  );

  // Trim surrounding parentheses if single number/fraction wrapped in ()
  s = s.trim();
  if (s.startsWith("(") && s.endsWith(")")) {
    const inner = s.slice(1, -1).trim();
    if (!inner.includes("(") && !inner.includes(")")) {
      s = inner;
    }
  }

  // Collapse spaces around signs and slashes: "- 3 / 4" -> "-3/4"
  s = s.replace(/\s*\/\s*/g, "/");
  s = s.replace(/^-\s+/, "-");
  s = s.replace(/^\+\s*/, "");

  return s.trim();
}

function parseNumericValue(s: string, treatDotThousands: boolean): number | null {
  if (!s) return null;
  let cleaned = s.replace(/\s+/g, "");

  // Handle Vietnamese thousands separators like 240.000 or 12.500.000
  if (treatDotThousands && /^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) {
    cleaned = cleaned.replace(/\./g, "");
  } else if (treatDotThousands && /^-?\d{1,3}(,\d{3})+$/.test(cleaned)) {
    // Handle English thousands separators like 240,000 when expected answer is an integer >= 1000
    cleaned = cleaned.replace(/,/g, "");
  }

  // Handle fraction a/b
  const fracMatch = /^(-?\d+)\/(-?\d+)$/.exec(cleaned);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (den === 0 || !Number.isFinite(num) || !Number.isFinite(den)) return null;
    return num / den;
  }

  // Replace single Vietnamese comma decimal with dot
  if (/^-?\d+,\d+$/.test(cleaned)) {
    cleaned = cleaned.replace(",", ".");
  }

  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}

function canonicalString(s: string, treatDotThousands: boolean): string {
  let cleaned = s.replace(/\s+/g, "").toLowerCase();
  if (treatDotThousands && /^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) {
    cleaned = cleaned.replace(/\./g, "");
  } else if (treatDotThousands && /^-?\d{1,3}(,\d{3})+$/.test(cleaned)) {
    cleaned = cleaned.replace(/,/g, "");
  } else {
    cleaned = cleaned.replace(/,/g, ".");
  }
  return cleaned;
}

export function gradeFillAnswer(
  studentInput: string | null | undefined,
  correctAnswers: string[],
  unit = "",
  topic?: TopicKey
): boolean {
  const normStudent = normalizeRawAnswer(studentInput ?? "", unit);
  if (!normStudent) return false;

  const expectedNormalized = correctAnswers
    .map((a) => normalizeRawAnswer(a, unit))
    .filter(Boolean);

  if (expectedNormalized.length === 0) return false;

  // Detect if expected answer represents an integer >= 1000 (e.g. 240000 VND or rounded 12500)
  const expectedLargeInt = expectedNormalized.some((ans) => {
    const stripped = ans.replace(/[\s.]/g, "");
    return /^-?\d{4,}$/.test(stripped);
  });

  const studentCanon = canonicalString(normStudent, expectedLargeInt);

  // 1. Direct canonical match (always required for rounding precision, also fast path for all)
  for (const exp of expectedNormalized) {
    const expCanon = canonicalString(exp, expectedLargeInt);
    if (studentCanon === expCanon) return true;
  }

  // For rounding questions, exact digit precision matters (e.g. "12,35" !== "12,350" or "12,349")
  // so we only accept exact canonical matches (with comma/dot and thousands separators normalized).
  if (topic === "rounding") {
    return false;
  }

  // 2. Multi-value answers like "2; -3" or "-3; 2" (order-insensitive)
  if (normStudent.includes(";") || expectedNormalized.some((e) => e.includes(";"))) {
    const splitSort = (str: string) =>
      str
        .split(/[;]|hoặc|và/i)
        .map((p) => canonicalString(normalizeRawAnswer(p, unit), expectedLargeInt))
        .filter(Boolean)
        .sort()
        .join("|");
    const studentParts = splitSort(normStudent);
    for (const exp of expectedNormalized) {
      if (exp.includes(";") || /hoặc|và/i.test(exp)) {
        if (studentParts && studentParts === splitSort(exp)) return true;
      }
    }
  }

  // 3. Mathematical numeric equivalence (e.g., -3/4 == -0.75 == -0,75)
  const studentVal = parseNumericValue(normStudent, expectedLargeInt);
  if (studentVal !== null) {
    for (const exp of expectedNormalized) {
      const expVal = parseNumericValue(exp, expectedLargeInt);
      if (expVal !== null && Math.abs(studentVal - expVal) <= 1e-9) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Calculates score on Vietnam's standard 10-point school scale.
 * - With 50 questions (40 MCQ + 10 Fill): 0.2 pts each -> 8.0 + 2.0 = 10.0!
 * - Legacy 25 MCQ + 5 Fill: 0.3 pts MCQ + 0.5 pts Fill -> 7.5 + 2.5 = 10.0!
 * - General fallback scales evenly to 10.0.
 */
export function calculateVietnameseScoreTen(
  scoreMcq: number,
  mcqTotal: number,
  scoreFill: number,
  fillTotal: number
): number {
  if (mcqTotal === 40 && fillTotal === 10) {
    const raw = (scoreMcq + scoreFill) * 0.2;
    return Math.round(raw * 100) / 100;
  }
  if (mcqTotal === 25 && fillTotal === 5) {
    const raw = scoreMcq * 0.3 + scoreFill * 0.5;
    return Math.round(raw * 100) / 100;
  }
  const total = mcqTotal + fillTotal;
  if (total === 0) return 0;
  return Math.round(((scoreMcq + scoreFill) / total) * 1000) / 100;
}

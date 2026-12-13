import type {
  QuestionRecord,
  QuizQuestionPublic,
  TopicKey
} from "../shared/types";
import { TOPICS } from "../shared/topics";

/**
 * Cryptographically strong unbiased random integer in [0, max).
 */
function secureRandomInt(max: number): number {
  if (max <= 1) return 0;
  const arr = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let value: number;
  do {
    crypto.getRandomValues(arr);
    value = arr[0];
  } while (value >= limit);
  return value % max;
}

export function secureShuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Stratified random sampling across all 6 Grade 7 topics:
 * - Guarantees balanced representation of Quick Solve, Find X, Percent, Rounding, Triangle, Advanced
 * - Fills any shortfall smoothly from remaining active questions if the admin modifies the pool
 */
function sampleStratified(
  pool: QuestionRecord[],
  targetCount: number
): QuestionRecord[] {
  if (pool.length <= targetCount) {
    return secureShuffle(pool);
  }

  const byTopic = new Map<TopicKey, QuestionRecord[]>();
  for (const t of TOPICS) {
    byTopic.set(t.key, []);
  }
  for (const q of pool) {
    const bucket = byTopic.get(q.topic);
    if (bucket) bucket.push(q);
  }

  const topicOrder = secureShuffle(TOPICS.map((t) => t.key));
  for (const key of topicOrder) {
    byTopic.set(key, secureShuffle(byTopic.get(key) ?? []));
  }

  const chosen: QuestionRecord[] = [];
  const chosenIds = new Set<number>();

  // Round-robin across shuffled topics so every topic is represented evenly
  let madeProgress = true;
  while (chosen.length < targetCount && madeProgress) {
    madeProgress = false;
    for (const key of topicOrder) {
      if (chosen.length >= targetCount) break;
      const bucket = byTopic.get(key);
      if (bucket && bucket.length > 0) {
        const picked = bucket.pop()!;
        if (!chosenIds.has(picked.id)) {
          chosen.push(picked);
          chosenIds.add(picked.id);
          madeProgress = true;
        }
      }
    }
  }

  return secureShuffle(chosen);
}

export function buildRandomizedQuiz(
  activeQuestions: QuestionRecord[],
  mcqTarget = 40,
  fillTarget = 10
): { questions: QuizQuestionPublic[]; mcqCount: number; fillCount: number } {
  const mcqPool = activeQuestions.filter((q) => q.type === "mcq" && Array.isArray(q.options) && q.options.length === 4);
  const fillPool = activeQuestions.filter((q) => q.type === "fill" && Array.isArray(q.correct_answers) && q.correct_answers.length > 0);

  const selectedMcq = sampleStratified(mcqPool, mcqTarget);
  const selectedFill = sampleStratified(fillPool, fillTarget);

  const publicMcq: QuizQuestionPublic[] = selectedMcq.map((q, idx) => {
    const optionMap = secureShuffle([0, 1, 2, 3]);
    const shuffledOptions = optionMap.map((origIdx) => q.options![origIdx]);
    return {
      id: q.id,
      order: idx + 1,
      type: "mcq",
      topic: q.topic,
      difficulty: q.difficulty,
      source: q.source,
      year: q.year,
      prompt: q.prompt,
      diagram_svg: q.diagram_svg,
      options: shuffledOptions,
      option_map: optionMap
    };
  });

  const publicFill: QuizQuestionPublic[] = selectedFill.map((q, idx) => ({
    id: q.id,
    order: publicMcq.length + idx + 1,
    type: "fill",
    topic: q.topic,
    difficulty: q.difficulty,
    source: q.source,
    year: q.year,
    prompt: q.prompt,
    diagram_svg: q.diagram_svg,
    answer_unit: q.answer_unit || ""
  }));

  return {
    questions: [...publicMcq, ...publicFill],
    mcqCount: publicMcq.length,
    fillCount: publicFill.length
  };
}

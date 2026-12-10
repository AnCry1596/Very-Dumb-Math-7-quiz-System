import katex from "katex";

interface TextSegment {
  kind: "text" | "inline-math" | "block-math";
  content: string;
}

/**
 * Splits mixed Vietnamese text and LaTeX math ($...$ or $$...$$) safely.
 */
export function parseMathSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  if (!input) return segments;

  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        kind: "text",
        content: input.slice(lastIndex, match.index)
      });
    }
    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$")) {
      segments.push({
        kind: "block-math",
        content: token.slice(2, -2).trim()
      });
    } else {
      segments.push({
        kind: "inline-math",
        content: token.slice(1, -1).trim()
      });
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({
      kind: "text",
      content: input.slice(lastIndex)
    });
  }

  return segments;
}

export function renderKatexSafe(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false
    });
  } catch {
    return tex;
  }
}

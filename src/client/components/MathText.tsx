import React from "react";
import { parseMathSegments, renderKatexSafe } from "../lib/math";

interface MathTextProps {
  text: string;
  className?: string;
  preserveNewlines?: boolean;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className,
  preserveNewlines = false
}) => {
  const lines = preserveNewlines ? text.split("\n") : [text];

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const segments = parseMathSegments(line);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {segments.map((seg, i) => {
              if (seg.kind === "text") {
                return <React.Fragment key={i}>{seg.content}</React.Fragment>;
              }
              const html = renderKatexSafe(seg.content, seg.kind === "block-math");
              if (seg.kind === "block-math") {
                return (
                  <span
                    key={i}
                    className="math-block"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return (
                <span
                  key={i}
                  className="math-inline"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};

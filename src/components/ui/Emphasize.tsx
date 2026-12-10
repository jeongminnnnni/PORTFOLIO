import { Fragment } from "react";

/**
 * Figures worth a glance: a number or range with a unit (51개, 12~14시간, 2.2만 통), or a decimal (4.09).
 * Bare single digits (4학년, 1대1), per-unit rates (1편당) and codes (P0, M1) are left alone.
 */
const FIGURE =
  /(?<![A-Za-z\d.~])\d[\d,]*(?:\.\d+)?(?:~\d[\d,]*(?:\.\d+)?)?(?:\s?(?:%|개|편|건|시간|분|초|명|배|회|팀|통|만(?:\s?통)?|년))(?!당)|(?<![A-Za-z\d.])\d+\.\d+(?![\d.])/g;

/** Renders text with its figures slightly larger and bolder, so a skim catches the results. */
export function Emphasize({ text }: { text: string }) {
  const parts: (string | { figure: string })[] = [];
  let last = 0;
  for (const m of text.matchAll(FIGURE)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push({ figure: m[0] });
    last = at + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <strong key={i} className="text-[1.15em] font-extrabold tracking-tight text-ink">
            {part.figure}
          </strong>
        ),
      )}
    </>
  );
}

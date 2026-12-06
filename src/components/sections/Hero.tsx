"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { HeroPiece } from "@/content/portfolio";
import { useMode, useModeCopy } from "@/components/mode/ModeProvider";

const ease = [0.16, 1, 0.3, 1] as const;

/** Delay before the first boxed word rolls up, and the gap between boxes. */
const BOX_START = 0.3;
const BOX_STAGGER = 0.45;

/** Hero copy with each boxed piece numbered in reading order. */
function numberBoxes(lines: HeroPiece[][]) {
  let n = 0;
  return lines.map((line) => line.map((piece) => ({ ...piece, boxIndex: piece.box ? n++ : -1 })));
}

/**
 * Every piece sits in the same inline box (padding, leading, alignment) so boxed
 * and plain lines end up the same height; only the boxed ones get a fill.
 */
const PIECE = "inline-flex py-[0.04em] leading-[1.15] align-bottom";

function BoxWord({ index, children }: { index: number; children: string }) {
  const reduce = useReducedMotion();

  return (
    <span className={`${PIECE} mx-[0.06em] overflow-hidden rounded-[0.18em] bg-accent px-[0.22em]`}>
      <motion.span
        initial={reduce ? false : { y: "112%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, ease, delay: BOX_START + index * BOX_STAGGER }}
        className="inline-block text-canvas"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { mode } = useMode();
  const lines = numberBoxes(useModeCopy().heroLines);

  return (
    <section
      id="top"
      className="flex min-h-[100svh] flex-col items-center justify-center px-5 pb-12 pt-24 text-center"
    >
      <h1 key={mode} className="text-display text-accent">
        {lines.map((line, li) => (
          <span key={li} className="block leading-[1.45]">
            {line.map((piece, pi) =>
              piece.boxIndex < 0 ? (
                <span key={pi} className={`${PIECE} whitespace-pre`}>
                  {piece.text}
                </span>
              ) : (
                <BoxWord key={pi} index={piece.boxIndex}>
                  {piece.text}
                </BoxWord>
              ),
            )}
          </span>
        ))}
      </h1>
    </section>
  );
}

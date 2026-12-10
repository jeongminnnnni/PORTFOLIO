"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Metric } from "@/content/portfolio";

const cols: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2",
};

/** "47 → 97%" → before 47 / after 97%. Without an arrow the whole value is the headline. */
function splitValue(value: string): { before?: string; after: string } {
  const [before, after] = value.split("→").map((s) => s.trim());
  return after ? { before, after } : { after: value };
}

/** Headline numbers as tiles. Before → after pairs show the before value small and muted. */
export function Metrics({ metrics }: { metrics: Metric[] }) {
  const reduce = useReducedMotion();

  return (
    <ul className={`grid gap-2.5 ${cols[Math.min(metrics.length, 4)]}`}>
      {metrics.map((m, i) => {
        const { before, after } = splitValue(m.value);
        return (
          <motion.li
            key={m.label}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            className="flex flex-col justify-between rounded-xl bg-accent-subtle/70 px-4 py-4"
          >
            <p className="flex flex-wrap items-baseline gap-x-1.5 font-extrabold tracking-tight tabular-nums">
              {before ? (
                <>
                  <span className="text-sm text-ink-muted md:text-base">{before}</span>
                  <span aria-label="에서" className="text-sm text-accent/60">→</span>
                </>
              ) : null}
              <span className="text-xl text-accent md:text-2xl">{after}</span>
            </p>
            <p className="mt-1.5 text-xs font-semibold leading-snug text-ink-secondary">{m.label}</p>
          </motion.li>
        );
      })}
    </ul>
  );
}

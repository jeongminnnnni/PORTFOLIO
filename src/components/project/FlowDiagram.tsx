"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Diagram, FlowStep } from "@/content/portfolio";

/** Horizontal gap between steps on md+, in rem. RowConnector math depends on it. */
const ARROW_REM = 1.75;

const box: Record<Exclude<FlowStep["tone"], "data">, string> = {
  base: "bg-surface text-ink shadow-card",
  gray: "bg-line-subtle text-ink",
  blue: "bg-accent-subtle text-ink",
  green: "bg-emerald-50 text-ink",
  // the one emphasized step: a faint accent glow instead of a double border
  outline: "bg-surface text-accent-hover shadow-[0_1px_2px_rgb(0_102_255/0.08),0_6px_18px_-6px_rgb(0_102_255/0.35)]",
  dark: "bg-zinc-800 text-white",
};

function Cylinder({ label }: { label: string }) {
  return (
    <div className="relative pt-2.5">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-5 rounded-[50%] border border-ink/35 bg-surface"
      />
      <div className="rounded-[50%/0.65rem] border border-ink/35 bg-line-subtle px-3 pb-3 pt-4 text-center text-[12px] font-semibold leading-snug text-ink">
        {label}
      </div>
    </div>
  );
}

function Step({ step }: { step: FlowStep }) {
  if (step.tone === "data") {
    const cylinders = step.items?.length ? step.items : [step.title];
    return (
      <div className="flex h-full flex-col justify-center gap-1.5">
        {step.items?.length ? (
          <p className="text-[11px] font-bold text-ink-secondary">[{step.title}]</p>
        ) : null}
        {cylinders.map((label) => (
          <Cylinder key={label} label={label} />
        ))}
      </div>
    );
  }

  const dark = step.tone === "dark";
  return (
    <div
      className={`flex h-full flex-col justify-center rounded-lg px-3 py-3 text-center ${box[step.tone]}`}
    >
      <p className="text-[13px] font-bold leading-snug">{step.title}</p>
      {step.note ? (
        <p className={`mt-1 text-[11.5px] leading-snug ${dark ? "text-zinc-300" : "text-ink-secondary"}`}>
          {step.note}
        </p>
      ) : null}
      {step.items?.length ? (
        <ul className="mt-2 flex flex-col gap-1.5">
          {step.items.map((item) => (
            <li
              key={item}
              className={`rounded px-2 py-1.5 text-[11.5px] font-semibold leading-snug ${
                dark ? "bg-white/10 text-white" : "bg-surface text-ink-secondary shadow-[0_1px_2px_rgb(9_9_11/0.06)]"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** → between steps on md+, ↓ when stacked on mobile. */
function Arrow() {
  return (
    <div aria-hidden className="flex shrink-0 items-center justify-center py-1 md:w-7 md:py-0">
      <svg viewBox="0 0 12 12" className="h-3 w-3 rotate-90 fill-ink/70 md:rotate-0">
        <path d="M2 1l8 5-8 5z" />
      </svg>
    </div>
  );
}

/** Center of a step in a row of n equal steps, measured from the row's edge. */
function stepCenter(n: number) {
  return `calc((100% - ${(n - 1) * ARROW_REM}rem) / ${2 * n})`;
}

/** Elbow from the last step of one row down to the first step of the next (md+). */
function RowConnector({ upper, lower }: { upper: number; lower: number }) {
  return (
    <>
      <div aria-hidden className="relative hidden h-10 md:block">
        <span className="absolute top-0 h-1/2 w-px bg-ink/50" style={{ right: stepCenter(upper) }} />
        <span
          className="absolute top-1/2 h-px bg-ink/50"
          style={{ right: stepCenter(upper), left: stepCenter(lower) }}
        />
        <span className="absolute bottom-1.5 top-1/2 w-px bg-ink/50" style={{ left: stepCenter(lower) }} />
        <svg
          viewBox="0 0 12 12"
          className="absolute bottom-0 h-2.5 w-2.5 -translate-x-1/2 rotate-90 fill-ink/70"
          style={{ left: stepCenter(lower) }}
        >
          <path d="M2 1l8 5-8 5z" />
        </svg>
      </div>
      <div className="md:hidden">
        <Arrow />
      </div>
    </>
  );
}

/** Architecture / process diagram drawn from data, in the style of the consulting reports. */
export function FlowDiagram({ diagram }: { diagram: Diagram }) {
  const reduce = useReducedMotion();
  let order = 0;

  return (
    <figure className="rounded-2xl bg-surface p-4 shadow-card md:p-6">
      <figcaption className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-label text-accent">Architecture</span>
        <span className="text-[15px] font-bold text-ink">{diagram.title}</span>
      </figcaption>

      {diagram.rows.map((row, r) => (
        <Fragment key={r}>
          {r > 0 ? <RowConnector upper={diagram.rows[r - 1].length} lower={row.length} /> : null}
          <div className="flex flex-col md:flex-row md:items-stretch">
            {row.map((step, i) => {
              const delay = order++ * 0.07;
              return (
                <Fragment key={step.title}>
                  {i > 0 ? <Arrow /> : null}
                  <motion.div
                    className="min-w-0 md:flex-1"
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                    transition={{ duration: 0.45, ease: "easeOut", delay }}
                  >
                    <Step step={step} />
                  </motion.div>
                </Fragment>
              );
            })}
          </div>
        </Fragment>
      ))}

      {diagram.footnote ? (
        <p className="mt-5 border-t border-line-subtle pt-4 text-[13px] leading-relaxed text-ink-secondary">
          {diagram.footnote}
        </p>
      ) : null}
    </figure>
  );
}

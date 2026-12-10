import type { ReactNode } from "react";

type PillProps = {
  children: ReactNode;
  tone?: "default" | "accent";
};

export function Pill({ children, tone = "default" }: PillProps) {
  const toneClass =
    tone === "accent"
      ? "bg-accent-subtle text-accent-hover"
      : "bg-line-subtle text-ink";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-xs font-semibold ${toneClass}`}
    >
      {children}
    </span>
  );
}

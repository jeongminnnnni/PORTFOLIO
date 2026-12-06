"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { defaultMode, getProject, modeCopy, shortTitle, categories, type Mode } from "@/content/portfolio";
import { useMode } from "@/components/mode/ModeProvider";

const MODES = Object.keys(modeCopy) as Mode[];

function heroText(mode: Mode) {
  return modeCopy[mode].heroLines.map((line) => line.map((p) => p.text).join("")).join(" ");
}

function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <code className="min-w-0 flex-1 truncate rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-xs text-ink-secondary">
        {url}
      </code>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="shrink-0 rounded-lg border border-line px-3 py-2 text-xs font-bold text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent"
      >
        {copied ? "복사됨" : "복사"}
      </button>
    </div>
  );
}

export default function AdminPage() {
  const { mode, setMode } = useMode();
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOrigin(window.location.origin);
  }, []);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-16 md:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink-muted transition-colors duration-200 hover:text-accent"
      >
        <span aria-hidden>←</span> 메인으로
      </Link>

      <h1 className="mt-10 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">문구 모드</h1>
      <p className="text-body mt-3 text-ink-secondary">
        모드를 고르면 이 브라우저에서 사이트 전체가 그 모드로 보입니다. 지원처에는 아래 모드별 링크를 보내세요.
        링크 없이 들어온 방문자는 기본 모드({modeCopy[defaultMode].label})로 봅니다.
      </p>

      <div role="radiogroup" aria-label="모드 선택" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MODES.map((m) => {
          const active = m === mode;
          const copy = modeCopy[m];
          return (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setMode(m)}
              className={`flex flex-col rounded-2xl border p-6 text-left transition-colors duration-200 ${
                active ? "border-accent bg-surface" : "border-line hover:border-accent/40"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="text-h2 text-ink">{copy.label}</span>
                {active ? <span className="font-mono text-xs font-semibold text-accent">현재 모드</span> : null}
              </span>
              <span className="mt-1 text-sm text-ink-muted">{copy.description}</span>
            </button>
          );
        })}
      </div>

      <section className="mt-12">
        <h2 className="text-label text-ink-muted">모드별 공유 링크</h2>
        <div className="mt-4 flex flex-col gap-3">
          {MODES.map((m) => (
            <div key={m} className="grid grid-cols-[3rem_1fr] items-center gap-3">
              <span className="text-sm font-bold text-ink">{modeCopy[m].label}</span>
              <CopyLink url={`${origin}/?mode=${m}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-label text-ink-muted">모드별로 바뀌는 문구</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-ink-muted">
                <th className="w-28 py-3 pr-4 font-semibold">항목</th>
                {MODES.map((m) => (
                  <th key={m} className="py-3 pr-4 font-semibold">{modeCopy[m].label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="align-top text-ink-secondary">
              <tr className="border-b border-line/60">
                <th className="py-3 pr-4 font-semibold text-ink">히어로</th>
                {MODES.map((m) => <td key={m} className="py-3 pr-4">{heroText(m)}</td>)}
              </tr>
              <tr className="border-b border-line/60">
                <th className="py-3 pr-4 font-semibold text-ink">About 한 줄</th>
                {MODES.map((m) => <td key={m} className="py-3 pr-4">{modeCopy[m].aboutLead}</td>)}
              </tr>
              <tr className="border-b border-line/60">
                <th className="py-3 pr-4 font-semibold text-ink">메인 프로젝트</th>
                {MODES.map((m) => (
                  <td key={m} className="py-3 pr-4">
                    {modeCopy[m].mainProjectIds.map((id) => shortTitle(getProject(id))).join(" / ")}
                  </td>
                ))}
              </tr>
              <tr>
                <th className="py-3 pr-4 font-semibold text-ink">카테고리 순서</th>
                {MODES.map((m) => (
                  <td key={m} className="py-3 pr-4">
                    {modeCopy[m].categoryOrder
                      .map((id) => categories.find((c) => c.id === id)?.name)
                      .join(" → ")}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink-muted">문구는 src/content/portfolio.ts 의 modeCopy 에서 고칩니다.</p>
      </section>
    </main>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { Media } from "@/content/portfolio";

/** Muted loop that plays only while on screen. With reduced motion it waits for the play button. */
function AutoVideo({ media }: { media: Media }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      src={media.src}
      poster={media.poster}
      width={media.width}
      height={media.height}
      muted
      loop
      playsInline
      preload="none"
      controls={!!reduce}
      aria-label={media.caption}
      className="block h-auto w-full"
    />
  );
}

function Visual({ media }: { media: Media }) {
  if (media.kind === "video") return <AutoVideo media={media} />;
  return (
    <a href={media.src} target="_blank" rel="noreferrer" className="block" title="원본 크기로 보기">
      <Image
        src={media.src}
        alt={media.caption}
        width={media.width}
        height={media.height}
        sizes="(min-width: 1024px) 768px, 100vw"
        className="block h-auto w-full"
      />
    </a>
  );
}

function Framed({ media }: { media: Media }) {
  if (media.frame === "browser") {
    return (
      <div className="overflow-hidden rounded-xl bg-surface shadow-card">
        <div aria-hidden className="flex h-7 items-center gap-1.5 bg-line-subtle px-3">
          <span className="h-2 w-2 rounded-full bg-zinc-300" />
          <span className="h-2 w-2 rounded-full bg-zinc-300" />
          <span className="h-2 w-2 rounded-full bg-zinc-300" />
        </div>
        <Visual media={media} />
      </div>
    );
  }

  if (media.frame === "phone") {
    return (
      <div className="flex justify-center rounded-2xl bg-gradient-to-b from-accent-subtle to-line-subtle px-4 py-8 md:py-10">
        <div className="w-[220px] rounded-[2.25rem] bg-ink p-[7px] shadow-[0_12px_28px_-14px_rgb(9_9_11/0.35)] md:w-[250px]">
          <div className="overflow-hidden rounded-[1.8rem] bg-surface">
            <Visual media={media} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-surface p-3 shadow-card md:p-4">
      <Visual media={media} />
    </div>
  );
}

function PhoneScreen({ media }: { media: Media }) {
  return (
    <div className="rounded-[2rem] bg-ink p-[6px] shadow-[0_12px_28px_-14px_rgb(9_9_11/0.35)]">
      <div className="overflow-hidden rounded-[1.65rem] bg-surface">
        <Visual media={media} />
      </div>
    </div>
  );
}

/**
 * Several phone screens side by side on one panel, as a step-by-step flow.
 * Swipes horizontally on narrow screens.
 */
export function PhoneGallery({ items }: { items: { media: Media; index: number }[] }) {
  return (
    <figure className="rounded-2xl bg-gradient-to-b from-accent-subtle to-line-subtle py-8 md:py-10">
      <ol className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:justify-center md:gap-6 md:overflow-visible md:px-8">
        {items.map(({ media, index }, i) => (
          <li key={media.src} className="w-[200px] shrink-0 snap-center md:w-auto md:max-w-[210px] md:flex-1">
            {media.label ? (
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold text-accent">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] text-white">
                  {i + 1}
                </span>
                {media.label}
              </p>
            ) : null}
            <PhoneScreen media={media} />
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-secondary">
              <span className="mr-1.5 font-mono text-[10.5px] font-semibold text-accent">
                {media.kind === "video" ? "DEMO" : "FIG"}&nbsp;{String(index).padStart(2, "0")}
              </span>
              {media.caption}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function ProjectMedia({ media, index }: { media: Media; index: number }) {
  return (
    <figure>
      <Framed media={media} />
      <figcaption className="mt-3 flex gap-2.5 text-[13px] leading-relaxed text-ink-muted">
        <span className="shrink-0 pt-px font-mono text-[11px] font-semibold text-accent">
          {media.kind === "video" ? "DEMO" : "FIG"}&nbsp;{String(index).padStart(2, "0")}
        </span>
        <span>{media.caption}</span>
      </figcaption>
    </figure>
  );
}

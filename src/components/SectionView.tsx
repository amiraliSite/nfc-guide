"use client";

import { useEffect, useRef } from "react";
import type { Section } from "@/data/content";
import { asset, BASE } from "@/lib/base";

export default function SectionView({
  section,
  index,
  total,
  onPrev,
  onNext,
}: {
  section: Section;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
  }, [index]);

  return (
    <div ref={topRef} className="fade-up key-section mx-auto w-full max-w-3xl scroll-mt-24">
      {/* Header */}
      <div className="relative mb-6">
        <span
          className="pointer-events-none absolute -top-10 right-0 select-none text-[7rem] font-extrabold leading-none opacity-[0.07]"
          aria-hidden
        >
          {section.num}
        </span>
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-gradient-to-l from-cyan-500/20 to-violet-500/20 px-3 py-1 text-sm font-extrabold text-cyan-300 ring-1 ring-cyan-400/30">
            بخش {section.num}
          </span>
          <span className="text-xs font-bold text-[var(--muted)]">
            صفحهٔ {index + 1} از {total}
          </span>
        </div>
        <h2 className="mt-4 text-3xl font-extrabold leading-snug sm:text-4xl">
          {section.title}
        </h2>
        <p className="lead-line mt-4 pr-4 text-[15px] font-medium leading-8 text-[#b7c8e6]">
          {section.lead}
        </p>
      </div>

      {/* Image */}
      <div className="img-glow mb-7 overflow-hidden rounded-2xl border border-[var(--line)] shadow-2xl shadow-black/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(`/img/${section.img}.webp`)}
          alt={section.title}
          width={1344}
          height={768}
          className="h-auto w-full"
          loading="eager"
        />
      </div>

      {/* Stats */}
      <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {section.stats.map((s) => (
          <div
            key={s.l}
            className="glass rounded-2xl px-4 py-4 text-center transition-transform hover:-translate-y-1"
          >
            <div className="text-2xl font-extrabold">
              <span className="grad-text">{s.v}</span>
              {s.u && (
                <span className="mr-1 text-xs font-bold text-[var(--muted)]">{s.u}</span>
              )}
            </div>
            <div className="mt-1 text-xs font-bold text-[var(--muted)]">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Paragraphs */}
      <div className="space-y-5">
        {section.paras.map((p, i) => (
          <p key={i} className="text-justify text-[15.5px] leading-9 text-[#dbe6f9]">
            {p}
          </p>
        ))}
      </div>

      {/* Bullets */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {section.bullets.map((b) => (
          <div
            key={b}
            className="glass flex items-start gap-3 rounded-xl px-4 py-3.5 transition-colors hover:border-cyan-400/40"
          >
            <svg
              className="mt-1 shrink-0"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="12" cy="12" r="10" stroke="url(#bg1)" strokeWidth="2" />
              <path d="M8 12.5l2.5 2.5L16 9.5" stroke="url(#bg1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="bg1" x1="0" y1="0" x2="24" y2="24">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-[13.5px] leading-7 text-[#cfdcf4]">{b}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      {section.table && (
        <div className="mt-8">
          <h3 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-cyan-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
              <path d="M3 9.5h18M9.5 9.5V20" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            {section.table.caption}
          </h3>
          <div className="overflow-x-auto rounded-2xl">
            <table className="nfc-table">
              <thead>
                <tr>
                  {section.table.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((c, j) => (
                      <td key={j} className={j === 0 ? "font-bold text-cyan-200" : ""}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tip */}
      {section.tip && (
        <div className="mt-7 rounded-2xl border border-amber-400/25 bg-amber-400/[0.07] px-5 py-4">
          <div className="flex items-start gap-3">
            <svg className="mt-1 shrink-0 text-amber-300" width="19" height="19" viewBox="0 0 24 24" fill="none">
              <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1 1.3 1 2.1h5c0-.8.3-1.6 1-2.1A6 6 0 0 0 12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-[13.5px] leading-8 text-amber-100/90">{section.tip}</p>
          </div>
        </div>
      )}

      {/* Prev / Next */}
      <div className="mt-10 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-6">
        <button
          onClick={onPrev}
          className="btn-ghost flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          بخش قبلی
        </button>
        <span className="text-xs font-bold text-[var(--muted)]">
          {index + 1} / {total}
        </span>
        <button
          onClick={onNext}
          className="btn-grad flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
        >
          بخش بعدی
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="h-4" />
    </div>
  );
}

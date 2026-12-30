"use client";

import { useEffect, useMemo, useState } from "react";
import { sections, AUTHOR, AUTHOR_EN, PDF_FILE, PPTX_FILE } from "@/data/content";
import { asset, PROGRESS_KEY } from "@/lib/base";
import Hero from "./Hero";
import SectionView from "./SectionView";

function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 9.5a7 7 0 0 1 0 5" stroke="url(#lgl)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.5 7a10.5 10.5 0 0 1 0 10" stroke="url(#lgl)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 4.5a14 14 0 0 1 0 15" stroke="url(#lgl)" strokeWidth="1.8" strokeLinecap="round" />
      <defs>
        <linearGradient id="lgl" x1="0" y1="0" x2="24" y2="24">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Shell({ onLogout }: { onLogout: () => void }) {
  const [view, setView] = useState<number>(-1); // -1 = hero, 0..19 = sections
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [visited, setVisited] = useState<Set<number>>(new Set());

  // restore progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) setVisited(new Set(JSON.parse(raw) as number[]));
    } catch {
      /* ignore */
    }
  }, []);

  const markVisited = (i: number) => {
    setVisited((prev) => {
      if (prev.has(i)) return prev;
      const next = new Set(prev).add(i);
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const go = (i: number) => {
    const clamped = Math.max(-1, Math.min(sections.length - 1, i));
    setView(clamped);
    if (clamped >= 0) markVisited(clamped);
    setSidebarOpen(false);
  };

  // keyboard navigation (RTL: left arrow = next)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowLeft") go(view + 1);
      else if (e.key === "ArrowRight") go(view - 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [view]);

  const progressPct = useMemo(
    () => Math.round((visited.size / sections.length) * 100),
    [visited]
  );

  const current = view >= 0 ? sections[view] : null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            className="btn-ghost grid h-10 w-10 shrink-0 place-items-center rounded-xl lg:hidden"
            onClick={() => setSidebarOpen((s) => !s)}
            aria-label="فهرست"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <button
            onClick={() => go(-1)}
            className="flex items-center gap-2.5 text-right"
            aria-label="صفحهٔ اصلی"
          >
            <Logo />
            <span className="hidden text-sm font-extrabold sm:block">
              دانشنامهٔ <span className="grad-text">NFC</span>
            </span>
          </button>

          <div className="flex-1" />

          <a
            href={asset(PDF_FILE)}
            download
            className="btn-ghost hidden items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold sm:flex"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M6 9V3h12v6M6 18H4.5A1.5 1.5 0 0 1 3 16.5V12a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 12v4.5a1.5 1.5 0 0 1-1.5 1.5H18M6 14h12v7H6z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            PDF
          </a>
          <a
            href={asset(PPTX_FILE)}
            download
            className="btn-ghost hidden items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold sm:flex"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <rect x="2.5" y="3.5" width="19" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path d="M2.5 8h19M7 12h7M7 15h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            پاورپوینت
          </a>

          <div className="hidden items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[rgba(16,30,58,0.4)] px-3 py-2 md:flex">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-[10px] font-extrabold text-[#04101f]">
              ام
            </div>
            <div className="leading-tight">
              <span className="block text-[9px] font-bold text-[var(--muted)]">سازنده</span>
              <span className="text-xs font-extrabold">{AUTHOR}</span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="btn-ghost grid h-10 w-10 shrink-0 place-items-center rounded-xl"
            aria-label="خروج"
            title="خروج از حساب"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h11M10 8l4 4-4 4M3 8V4h0M3 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        {/* progress */}
        <div className="h-[3px] w-full bg-[rgba(10,20,40,0.6)]">
          <div
            className="h-full bg-gradient-to-l from-cyan-400 to-violet-500 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen
              ? "fixed inset-y-0 right-0 z-50 block w-72 overflow-y-auto pt-20"
              : "hidden"
          } glass fixed rounded-none border-y-0 border-l-0 lg:sticky lg:top-24 lg:z-0 lg:block lg:h-[calc(100vh-7.5rem)] lg:w-72 lg:shrink-0 lg:overflow-y-auto lg:rounded-2xl lg:border xl:w-80`}
        >
          <div className="p-4">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-extrabold text-[var(--muted)]">
                فهرست فصل‌ها
              </span>
              <span className="rounded-md bg-cyan-400/10 px-2 py-0.5 text-[10px] font-extrabold text-cyan-300">
                {progressPct}٪ مطالعه‌شده
              </span>
            </div>
            <nav className="space-y-1">
              <button
                onClick={() => go(-1)}
                className={`nav-item flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-right ${
                  view === -1 ? "active" : ""
                }`}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-300">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M3 11.5l9-8 9 8M5.5 10v9.5h13V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[13px] font-extrabold">صفحهٔ آغازین</span>
              </button>
              {sections.map((s, i) => {
                const isCurrent = view === i;
                const isRead = visited.has(i);
                return (
                  <button
                    key={s.id}
                    onClick={() => go(i)}
                    className={`nav-item flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-right ${
                      isCurrent ? "active" : ""
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold ${
                        isRead
                          ? "bg-gradient-to-br from-cyan-500/25 to-violet-500/25 text-cyan-200 ring-1 ring-cyan-400/30"
                          : "bg-[rgba(16,30,58,0.5)] text-[var(--muted)]"
                      }`}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`flex-1 text-[12.5px] leading-5 ${
                        isCurrent
                          ? "font-extrabold text-cyan-200"
                          : "font-bold text-[#c3d2ee]"
                      }`}
                    >
                      {s.title}
                    </span>
                    {isRead && (
                      <svg className="shrink-0 text-cyan-400" width="13" height="13" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Content */}
        <main className="min-w-0 flex-1">
          {view === -1 ? (
            <Hero onStart={() => go(0)} onGo={go} />
          ) : (
            <SectionView
              key={sections[view].id}
              section={sections[view]}
              index={view}
              total={sections.length}
              onPrev={() => go(view === 0 ? -1 : view - 1)}
              onNext={() => go(Math.min(view + 1, sections.length - 1))}
            />
          )}

          {/* Footer */}
          <footer className="mt-14 border-t border-[var(--line)] pt-6 pb-4 text-center">
            <p className="text-xs font-bold text-[var(--muted)]">
              دانشنامهٔ فناوری NFC — سازنده: <span className="text-[var(--text)]">{AUTHOR}</span>
              <span dir="ltr" className="mx-1.5">({AUTHOR_EN})</span>
            </p>
            <p className="mt-1.5 text-[11px] text-[#5c729a]">
              نسخهٔ ۱۴۰۵ · ارائهٔ پروژهٔ درسی · ساخته‌شده با Next.js
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

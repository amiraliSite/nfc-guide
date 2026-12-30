"use client";

import { sections, AUTHOR, AUTHOR_EN, PDF_FILE, PPTX_FILE } from "@/data/content";
import { asset } from "@/lib/base";

export default function Hero({
  onStart,
  onGo,
}: {
  onStart: () => void;
  onGo: (i: number) => void;
}) {
  return (
    <div className="fade-up mx-auto w-full max-w-5xl">
      {/* Title block */}
      <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] p-8 sm:p-12">
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              ارائهٔ پروژه — نسخهٔ ۱۴۰۵
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.35] sm:text-5xl sm:leading-[1.3]">
              سفر به دنیای
              <br />
              <span className="grad-text">فناوری NFC</span>
            </h1>

            {/* NFC abbreviation */}
            <div className="mt-4 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl border border-violet-400/30 bg-violet-400/10 px-4 py-2">
              <span className="text-[11px] font-extrabold text-violet-300">مخفف NFC:</span>
              <span dir="ltr" className="text-sm font-extrabold tracking-wide text-[#e6ecf9]">
                Near Field Communication
              </span>
              <span className="text-xs font-bold text-[var(--muted)]">— ارتباط میدان نزدیک</span>
            </div>

            <p className="mt-5 max-w-xl text-[15px] leading-9 text-[#b9c9e8]">
              بیست فصل جامع و تصویری دربارهٔ ارتباط میدان نزدیک؛ از فیزیک القای
              الکترومغناطیسی و استانداردهای بین‌المللی تا پرداخت بی‌تماس، امنیت،
              حمل‌ونقل هوشمند و افق‌های آینده — همه‌چیز آمادهٔ ارائه.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={onStart}
                className="btn-grad flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm"
              >
                شروع مطالعه
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <a
                href={asset(PDF_FILE)}
                download
                className="btn-ghost flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9V3h12v6M6 18H4.5A1.5 1.5 0 0 1 3 16.5V12a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 12v4.5a1.5 1.5 0 0 1-1.5 1.5H18M6 14h12v7H6z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                دانلود PDF
              </a>
              <a
                href={asset(PPTX_FILE)}
                download
                className="btn-ghost flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2.5" y="3.5" width="19" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M2.5 8h19M7 12h7M7 15h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                دانلود پاورپوینت
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-sm font-extrabold text-[#04101f]">
                ام
              </div>
              <div>
                <div className="text-sm font-extrabold">
                  سازنده: <span className="grad-text">{AUTHOR}</span>
                </div>
                <div dir="ltr" className="text-right text-[11px] font-bold text-[var(--muted)]">
                  {AUTHOR_EN} — Developer
                </div>
              </div>
            </div>
          </div>

          <div className="floaty relative hidden lg:block">
            <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-gradient-to-br from-cyan-500/25 to-violet-600/25 blur-2xl" />
            <div className="img-glow overflow-hidden rounded-3xl border border-[var(--line)] shadow-2xl shadow-black/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/img/00-hero.webp")}
                alt="پرداخت بی‌تماس با فناوری NFC"
                width={1344}
                height={768}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { v: "۲۰", l: "فصل تخصصی" },
          { v: "۲۰+", l: "تصویر اختصاصی" },
          { v: "۱۳٫۵۶", l: "مگاهرتز فرکانس" },
          { v: "۲۰+", l: "صفحه PDF و PPT" },
        ].map((s) => (
          <div key={s.l} className="glass rounded-2xl px-4 py-5 text-center">
            <div className="text-2xl font-extrabold grad-text">{s.v}</div>
            <div className="mt-1 text-[11px] font-bold text-[var(--muted)]">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Sections grid */}
      <h3 className="mt-10 mb-4 text-lg font-extrabold">
        فهرست فصل‌ها
        <span className="mr-2 text-xs font-bold text-[var(--muted)]">
          روی هر فصل بزنید تا مطالعه کنید
        </span>
      </h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((s, i) => (
          <button
            key={s.id}
            onClick={() => onGo(i)}
            className="glass group flex items-center gap-4 rounded-2xl px-4 py-4 text-right transition-all hover:-translate-y-1 hover:border-cyan-400/40"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-base font-extrabold text-cyan-300 ring-1 ring-cyan-400/20">
              {s.num}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-extrabold leading-6 text-[var(--text)]">
                {s.title}
              </span>
              <span className="mt-1 block text-[11px] font-medium leading-5 text-[var(--muted)]">
                {s.lead}
              </span>
            </span>
            <svg
              className="shrink-0 text-[var(--muted)] transition-transform group-hover:-translate-x-1 group-hover:text-cyan-300"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

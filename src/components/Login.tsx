"use client";

import { useState } from "react";
import { sha256, USER_HASHES, PASS_HASH } from "@/lib/base";
import { AUTHOR } from "@/data/content";

function NfcRings() {
  return (
    <div className="relative mx-auto h-28 w-28">
      <span className="ring-pulse absolute inset-0 rounded-full border-2 border-cyan-400/60" />
      <span
        className="ring-pulse absolute inset-0 rounded-full border-2 border-violet-400/50"
        style={{ animationDelay: "0.9s" }}
      />
      <span
        className="ring-pulse absolute inset-0 rounded-full border-2 border-indigo-400/40"
        style={{ animationDelay: "1.8s" }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 9.5a7 7 0 0 1 0 5"
            stroke="url(#lg1)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M8.5 7a10.5 10.5 0 0 1 0 10"
            stroke="url(#lg1)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 4.5a14 14 0 0 1 0 15"
            stroke="url(#lg1)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="lg1" x1="0" y1="0" x2="24" y2="24">
              <stop stopColor="#22d3ee" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function Login({ onSuccess }: { onSuccess: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [busy, setBusy] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [cooldown, setCooldown] = useState(0);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || cooldown > 0) return;
    setBusy(true);
    setError("");
    try {
      const uh = await sha256(user.trim().toLowerCase());
      const ph = await sha256(pass);
      if (USER_HASHES.includes(uh) && ph === PASS_HASH) {
        localStorage.setItem("nfc_auth_v1", "1");
        onSuccess();
        return;
      }
      const n = attempts + 1;
      setAttempts(n);
      setError("نام کاربری یا رمز عبور نادرست است");
      setShake(true);
      setTimeout(() => setShake(false), 550);
      if (n >= 5) {
        setCooldown(30);
        const t = setInterval(() => {
          setCooldown((c) => {
            if (c <= 1) {
              clearInterval(t);
              setAttempts(0);
              return 0;
            }
            return c - 1;
          });
        }, 1000);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

      <div
        className={`glass fade-up relative z-10 w-full max-w-md rounded-3xl p-8 shadow-2xl shadow-black/40 ${
          shake ? "shake" : ""
        }`}
      >
        <NfcRings />
        <h1 className="mt-6 text-center text-3xl font-extrabold">
          <span className="grad-text">دانشنامهٔ فناوری NFC</span>
        </h1>
        <p className="mt-3 text-center text-sm leading-7 text-[var(--muted)]">
          ناحیهٔ اختصاصی ارائهٔ پروژه
          <br />
          <span className="font-bold text-[var(--text)]">سازنده: {AUTHOR}</span>
        </p>

        <form onSubmit={submit} className="mt-8 space-y-4" dir="rtl">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[var(--muted)]">
              نام کاربری
            </label>
            <input
              className="field"
              type="text"
              autoComplete="username"
              placeholder="نام کاربری شما"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              dir="ltr"
              style={{ textAlign: "right" }}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[var(--muted)]">
              رمز عبور
            </label>
            <div className="relative">
              <input
                className="field pl-12"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                dir="ltr"
                style={{ textAlign: "right" }}
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-cyan-300"
                aria-label="نمایش رمز"
              >
                {showPass ? (
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                    <path d="M3 3l18 18M10.5 10.7a2.5 2.5 0 0 0 3.4 3.4M7.4 7.5C5.2 8.8 3.7 10.8 3 12c1.3 2.6 4.6 6 9 6 1.7 0 3.2-.5 4.5-1.2m2.6-2.2c.9-1 1.5-2 1.9-2.6-1.3-2.6-4.6-6-9-6-.6 0-1.1.1-1.6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                    <path d="M3 12c1.3-2.6 4.6-6 9-6s7.7 3.4 9 6c-1.3 2.6-4.6 6-9 6s-7.7-3.4-9-6z" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-center text-sm font-bold text-red-300">
              {error}
              {cooldown > 0 && ` — ${cooldown} ثانیه صبر کنید`}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || cooldown > 0}
            className="btn-grad w-full rounded-xl py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "در حال بررسی..." : "ورود به دانشنامه"}
          </button>
        </form>

        <p className="mt-6 text-center text-[11px] leading-5 text-[#5c729a]">
          این ناحیه برای ارائهٔ پروژه شخصی محافظت شده است
          <br />
          دسترسی تنها برای دارندهٔ حساب تعریف‌شده امکان‌پذیر است
        </p>
      </div>
    </div>
  );
}

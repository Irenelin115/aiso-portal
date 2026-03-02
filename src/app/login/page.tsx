"use client";

import { useState, useRef, useEffect, KeyboardEvent, ClipboardEvent } from "react";
import Link from "next/link";

// ─── Types ─────────────────────────────────────────────────────────────────────

type Tab = "login" | "register";
type Step = "form" | "verify" | "success";

// ─── OTP Input ─────────────────────────────────────────────────────────────────

function OtpInput({
  value,
  onChange,
  email,
  onResend,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  email: string;
  onResend: () => void;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  function handleInput(i: number, char: string) {
    if (!/^\d$/.test(char)) return;
    const next = [...value];
    next[i] = char;
    onChange(next);
    if (i < 5) refs.current[i + 1]?.focus();
  }

  function handleKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      const next = [...value];
      if (next[i]) {
        next[i] = "";
        onChange(next);
      } else if (i > 0) {
        refs.current[i - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && i > 0) {
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < 5) {
      refs.current[i + 1]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6).split("");
    const next = ["", "", "", "", "", ""];
    digits.forEach((d, i) => { next[i] = d; });
    onChange(next);
    const focusIdx = Math.min(digits.length, 5);
    refs.current[focusIdx]?.focus();
  }

  function handleResend() {
    onResend();
    setResendCooldown(60);
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* OTP boxes */}
      <div className="flex gap-3">
        {value.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInput(i, e.target.value.slice(-1))}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={`w-14 h-14 text-center text-[22px] font-bold rounded-2xl border-2 outline-none transition
              ${digit
                ? "border-[#2356D8] text-[#2356D8] bg-blue-50"
                : "border-gray-200 text-gray-900 bg-white"
              }
              focus:border-[#2356D8] focus:bg-blue-50`}
          />
        ))}
      </div>

      {/* Resend */}
      <button
        type="button"
        onClick={handleResend}
        disabled={resendCooldown > 0}
        className="text-gray-500 text-[15px] hover:text-[#2356D8] transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {resendCooldown > 0 ? `Resend Code (${resendCooldown}s)` : "Resend Code"}
      </button>
    </div>
  );
}

// ─── Eye Icon ──────────────────────────────────────────────────────────────────

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M1 10C1 10 4 4 10 4C16 4 19 10 19 10C19 10 16 16 10 16C4 16 1 10 1 10Z" stroke="#9CA3AF" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="3" stroke="#9CA3AF" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M3 3L17 17M8.5 8.6C8.2 8.9 8 9.4 8 10C8 11.1 8.9 12 10 12C10.6 12 11.1 11.8 11.4 11.5M6.3 6.4C4.2 7.5 2.5 9.5 2 10C2 10 5 16 10 16C11.8 16 13.4 15.3 14.7 14.3M9.1 4.1C9.4 4 9.7 4 10 4C15 4 18 10 18 10C17.8 10.5 17.3 11.4 16.6 12.3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function LoginPage() {
  const [tab, setTab] = useState<Tab>("login");
  const [step, setStep] = useState<Step>("form");

  // login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginError, setLoginError] = useState("");

  // register form
  const [regCompany, setRegCompany] = useState("");
  const [regTaxId, setRegTaxId] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [showRegPw, setShowRegPw] = useState(false);
  const [showRegCf, setShowRegCf] = useState(false);
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  // OTP
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const activeEmail = tab === "login" ? loginEmail : regEmail;

  // ── Handlers ──

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    if (!loginEmail || !loginPassword) {
      setLoginError("請填寫 Email 和密碼");
      return;
    }
    // TODO: real API call
    setStep("success");
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!regCompany.trim()) errs.company = "必填";
    if (!regTaxId.trim()) errs.taxId = "必填";
    if (!regEmail.trim()) errs.email = "必填";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail)) errs.email = "Email 格式不正確";
    if (!regPassword) errs.password = "必填";
    else if (regPassword.length < 8) errs.password = "至少 8 個字元";
    if (!regConfirm) errs.confirm = "必填";
    else if (regConfirm !== regPassword) errs.confirm = "密碼不一致";
    setRegErrors(errs);
    if (Object.keys(errs).length > 0) return;
    // TODO: real API call — send OTP
    setStep("verify");
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setOtpError("");
    const code = otp.join("");
    if (code.length < 6) {
      setOtpError("請輸入完整的 6 位驗證碼");
      return;
    }
    // TODO: real API call — verify OTP
    // Mock: any 6-digit code passes
    setStep("success");
  }

  function handleResend() {
    // TODO: real API call — resend OTP
    console.log("Resend OTP to", activeEmail);
  }

  // ── Input classes ──
  const inputWrap = "relative";
  const inputCls =
    "w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-gray-900 text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-[#2356D8] focus:ring-2 focus:ring-blue-100 transition";

  // ── Render ──

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: "linear-gradient(160deg, #1a2f8f 0%, #2356D8 50%, #3b5fe8 100%)" }}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-[480px] overflow-hidden">

        {/* ─── Success ──────────────────────────────────── */}
        {step === "success" && (
          <div className="flex flex-col items-center text-center px-10 py-14">
            <div className="w-16 h-16 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center mb-6">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M6 14L11 19L22 9" stroke="#2356D8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="text-[#2356D8] text-[28px] font-black mb-2">
              {tab === "register" ? "帳號建立成功！" : "登入成功！"}
            </h2>
            <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
              {tab === "register"
                ? "歡迎加入 AISO Enterprise。您的企業帳號已通過驗證，現在可以追蹤報價紀錄與方案進度。"
                : "歡迎回來。您已成功登入企業帳號。"}
            </p>
            <Link
              href="/"
              className="w-full bg-[#2356D8] text-white py-4 rounded-2xl text-[16px] font-bold text-center hover:bg-[#1d4abf] transition"
            >
              前往首頁
            </Link>
            <Link
              href="/hardware"
              className="mt-3 w-full border border-gray-200 text-gray-600 py-4 rounded-2xl text-[16px] font-medium text-center hover:bg-gray-50 transition"
            >
              瀏覽硬體方案
            </Link>
          </div>
        )}

        {/* ─── OTP Verify ───────────────────────────────── */}
        {step === "verify" && (
          <form onSubmit={handleVerify} className="px-10 py-12">
            {/* Logo */}
            <h1 className="text-[#2356D8] text-[28px] font-black text-center mb-2">
              AISO Enterprise
            </h1>
            <h2 className="text-gray-800 text-[20px] font-bold text-center mb-8">
              Email Verification
            </h2>

            <p className="text-gray-500 text-[15px] text-center leading-relaxed mb-8">
              We have sent a verification code to
              <br />
              <span className="text-gray-700 font-semibold">{activeEmail}</span>
            </p>

            <OtpInput
              value={otp}
              onChange={setOtp}
              email={activeEmail}
              onResend={handleResend}
            />

            {otpError && (
              <p className="text-red-500 text-[13px] text-center mt-4">{otpError}</p>
            )}

            <button
              type="submit"
              className="mt-8 w-full bg-[#2356D8] text-white py-4 rounded-2xl text-[17px] font-bold hover:bg-[#1d4abf] transition"
            >
              Verify Email
            </button>

            <button
              type="button"
              onClick={() => { setStep("form"); setOtp(["", "", "", "", "", ""]); }}
              className="mt-4 w-full text-gray-400 text-[14px] hover:text-gray-600 transition text-center"
            >
              ← 返回修改 Email
            </button>
          </form>
        )}

        {/* ─── Login / Register Form ────────────────────── */}
        {step === "form" && (
          <div className="px-10 py-10">
            {/* Logo */}
            <h1 className="text-[#2356D8] text-[26px] font-black text-center mb-6">
              AISO Enterprise
            </h1>

            {/* Tabs */}
            <div className="flex mb-8">
              {(["login", "register"] as Tab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => { setTab(t); setLoginError(""); setRegErrors({}); }}
                  className={`flex-1 pb-3 text-[16px] font-semibold border-b-2 transition ${
                    tab === t
                      ? "text-[#2356D8] border-[#2356D8]"
                      : "text-gray-400 border-gray-200 hover:text-gray-600"
                  }`}
                >
                  {t === "login" ? "Log in" : "Register"}
                </button>
              ))}
            </div>

            {/* ── Login Form ── */}
            {tab === "login" && (
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <div className={inputWrap}>
                  <input
                    type="email"
                    className={inputCls}
                    placeholder="Company Email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>

                <div className={`${inputWrap} relative`}>
                  <input
                    type={showLoginPw ? "text" : "password"}
                    className={`${inputCls} pr-12`}
                    placeholder="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPw((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <EyeIcon open={showLoginPw} />
                  </button>
                </div>

                <div className="flex justify-end">
                  <Link href="#" className="text-[13px] text-[#2356D8] hover:underline">
                    Forgot password?
                  </Link>
                </div>

                {loginError && (
                  <p className="text-red-500 text-[13px] text-center">{loginError}</p>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full bg-[#2356D8] text-white py-4 rounded-2xl text-[16px] font-bold hover:bg-[#1d4abf] transition shadow-md"
                >
                  Log in
                </button>

                <p className="text-gray-400 text-[13px] text-center mt-2">
                  Enterprise Access Only
                </p>
              </form>
            )}

            {/* ── Register Form ── */}
            {tab === "register" && (
              <form onSubmit={handleRegister} className="flex flex-col gap-4">
                <div>
                  <input
                    className={`${inputCls} ${regErrors.company ? "border-red-300" : ""}`}
                    placeholder="Company Name"
                    value={regCompany}
                    onChange={(e) => { setRegCompany(e.target.value); setRegErrors((p) => ({ ...p, company: "" })); }}
                  />
                  {regErrors.company && <p className="text-red-500 text-[12px] mt-1 pl-1">{regErrors.company}</p>}
                </div>

                <div>
                  <input
                    className={`${inputCls} ${regErrors.taxId ? "border-red-300" : ""}`}
                    placeholder="Tax ID / Registration Number"
                    value={regTaxId}
                    onChange={(e) => { setRegTaxId(e.target.value); setRegErrors((p) => ({ ...p, taxId: "" })); }}
                  />
                  {regErrors.taxId && <p className="text-red-500 text-[12px] mt-1 pl-1">{regErrors.taxId}</p>}
                </div>

                <div>
                  <input
                    type="email"
                    className={`${inputCls} ${regErrors.email ? "border-red-300" : ""}`}
                    placeholder="Company Email"
                    value={regEmail}
                    onChange={(e) => { setRegEmail(e.target.value); setRegErrors((p) => ({ ...p, email: "" })); }}
                    autoComplete="email"
                  />
                  {regErrors.email && <p className="text-red-500 text-[12px] mt-1 pl-1">{regErrors.email}</p>}
                </div>

                <div className="relative">
                  <input
                    type={showRegPw ? "text" : "password"}
                    className={`${inputCls} pr-12 ${regErrors.password ? "border-red-300" : ""}`}
                    placeholder="Password"
                    value={regPassword}
                    onChange={(e) => { setRegPassword(e.target.value); setRegErrors((p) => ({ ...p, password: "" })); }}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPw((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    <EyeIcon open={showRegPw} />
                  </button>
                  {regErrors.password && <p className="text-red-500 text-[12px] mt-1 pl-1">{regErrors.password}</p>}
                </div>

                <div className="relative">
                  <input
                    type={showRegCf ? "text" : "password"}
                    className={`${inputCls} pr-12 ${regErrors.confirm ? "border-red-300" : ""}`}
                    placeholder="Confirm Password"
                    value={regConfirm}
                    onChange={(e) => { setRegConfirm(e.target.value); setRegErrors((p) => ({ ...p, confirm: "" })); }}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegCf((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    <EyeIcon open={showRegCf} />
                  </button>
                  {regErrors.confirm && <p className="text-red-500 text-[12px] mt-1 pl-1">{regErrors.confirm}</p>}
                </div>

                {/* Password strength hint */}
                {regPassword && (
                  <div className="flex gap-1 px-1">
                    {[1, 2, 3, 4].map((level) => {
                      const strength =
                        (regPassword.length >= 8 ? 1 : 0) +
                        (/[A-Z]/.test(regPassword) ? 1 : 0) +
                        (/[0-9]/.test(regPassword) ? 1 : 0) +
                        (/[^A-Za-z0-9]/.test(regPassword) ? 1 : 0);
                      const active = level <= strength;
                      const color = strength <= 1 ? "bg-red-400" : strength <= 2 ? "bg-yellow-400" : strength <= 3 ? "bg-blue-400" : "bg-green-400";
                      return (
                        <div key={level} className={`h-1 flex-1 rounded-full transition ${active ? color : "bg-gray-200"}`} />
                      );
                    })}
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full bg-[#2356D8] text-white py-4 rounded-2xl text-[16px] font-bold hover:bg-[#1d4abf] transition shadow-md"
                >
                  Create Account
                </button>

                <p className="text-gray-400 text-[13px] text-center">
                  Enterprise Access Only
                </p>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

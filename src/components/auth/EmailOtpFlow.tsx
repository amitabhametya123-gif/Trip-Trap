"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  KeyRound,
} from "lucide-react";
import type { AuthUser } from "./LoginModal";

interface EmailOtpFlowProps {
  onVerified?: (user: AuthUser) => void;
  compact?: boolean;
}

export default function EmailOtpFlow({
  onVerified,
  compact = false,
}: EmailOtpFlowProps) {
  const [step, setStep] = useState<"email" | "otp" | "verified">("email");
  const [email, setEmail] = useState("");
  const [sentToEmail, setSentToEmail] = useState("");
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [devPreviewOtp, setDevPreviewOtp] = useState<string | null>(null);
  const [verifiedUser, setVerifiedUser] = useState<AuthUser | null>(null);

  // Timers
  const [expirySeconds, setExpirySeconds] = useState(0);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (expirySeconds <= 0) return;
    const timer = setInterval(() => {
      setExpirySeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [expirySeconds]);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const requestOtp = async (targetEmail: string) => {
    setLoading(true);
    setError("");
    setStatusMessage("");
    setDevPreviewOtp(null);

    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        if (data.retryAfterSeconds) {
          setCooldownSeconds(data.retryAfterSeconds);
        }
        setError(data.error || "Failed to send verification code.");
        setLoading(false);
        return;
      }

      setSentToEmail(targetEmail);
      setEmail("");
      setDigits(["", "", "", "", "", ""]);
      setExpirySeconds(data.expiresInSeconds || 300);
      setCooldownSeconds(data.cooldownSeconds || 30);
      setStatusMessage(data.message || "6-digit OTP sent to your email.");
      setDevPreviewOtp(data.devPreviewOtp || null);
      setStep("otp");
      setLoading(false);

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 60);
    } catch {
      setError("Network error while requesting OTP. Please try again.");
      setLoading(false);
    }
  };

  const handleSendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }
    requestOtp(cleanEmail);
  };

  const handleDigitChange = (index: number, value: string) => {
    const numeric = value.replace(/\D/g, "");
    if (!numeric) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      setError("");
      return;
    }

    // Handle multi-digit paste inside a single box
    if (numeric.length > 1) {
      const pasted = numeric.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      pasted.forEach((d, i) => {
        next[i] = d;
      });
      setDigits(next);
      setError("");
      const focusIdx = Math.min(pasted.length, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = numeric;
    setDigits(next);
    setError("");

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pastedText = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pastedText) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    pastedText.split("").forEach((d, i) => {
      next[i] = d;
    });
    setDigits(next);
    setError("");
    inputRefs.current[Math.min(pastedText.length, 5)]?.focus();
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = digits.join("");
    if (otpCode.length !== 6) {
      setError("Please enter all 6 digits of the verification code.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: sentToEmail,
          otp: otpCode,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success || !data.user) {
        setError(data.error || "Invalid or expired OTP.");
        setLoading(false);
        return;
      }

      setVerifiedUser(data.user);
      setDigits(["", "", "", "", "", ""]);
      setDevPreviewOtp(null);
      setStep("verified");
      setLoading(false);

      if (onVerified) {
        setTimeout(() => {
          onVerified(data.user);
        }, 900);
      }
    } catch {
      setError("Network error while verifying OTP. Please try again.");
      setLoading(false);
    }
  };

  if (step === "verified" && verifiedUser) {
    return (
      <div className="py-6 text-center space-y-3 animate-in zoom-in-95 duration-200">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-sm">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-black text-slate-900">
          Email Verified!
        </h3>
        <p className="text-xs text-slate-600 font-medium">
          Signed in as <span className="font-bold text-slate-900">{verifiedUser.name}</span> ({verifiedUser.email})
        </p>
        {!onVerified && (
          <div className="pt-2 flex items-center justify-center gap-3">
            <a
              href="/"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold shadow-md"
            >
              Go to Travel Home
            </a>
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setVerifiedUser(null);
                setSentToEmail("");
                setError("");
                setStatusMessage("");
              }}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Verify Another Email
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {step === "email" ? (
        <form onSubmit={handleSendSubmit} autoComplete="off" className="space-y-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-sky-50 border border-sky-100 text-[11px] text-sky-800 font-semibold">
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
              <span>6-Digit Email OTP</span>
            </span>
            <span className="flex items-center space-x-1 text-slate-600">
              <Clock className="w-3 h-3 text-amber-500" />
              <span>5-min expiry • Rate-limited</span>
            </span>
          </div>

          <div>
            <label
              htmlFor="otp-email-input"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                id="otp-email-input"
                type="email"
                autoComplete="off"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="you@example.com"
                className="w-full py-2.5 pl-10 pr-3.5 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl text-sm text-slate-900 outline-none transition-all"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start space-x-2 text-xs font-bold rounded-xl px-3.5 py-2.5 border text-rose-700 bg-rose-50 border-rose-200"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || cooldownSeconds > 0}
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all text-sm disabled:opacity-60"
          >
            <span>
              {loading
                ? "Sending 6-Digit OTP..."
                : cooldownSeconds > 0
                ? `Wait ${cooldownSeconds}s to Resend`
                : "Send 6-Digit OTP"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifySubmit} autoComplete="off" className="space-y-3.5">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Code Sent To
              </span>
              <span className="text-xs font-bold text-slate-900 truncate block">
                {sentToEmail}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setError("");
                setDevPreviewOtp(null);
              }}
              className="text-[11px] font-bold text-sky-600 hover:text-sky-700 whitespace-nowrap"
            >
              Change Email
            </button>
          </div>

          {statusMessage && (
            <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
              {statusMessage}
            </p>
          )}

          {devPreviewOtp && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-2">
              <div>
                <span className="font-bold block">Local Dev Preview Code:</span>
                <span className="text-[11px] text-amber-700">
                  Add Gmail <code>SMTP_USER</code>/<code>SMTP_APP_PASSWORD</code> or <code>RESEND_API_KEY</code> in <code>.env</code> for live emails
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 font-mono text-sm font-black tracking-widest text-amber-900">
                {devPreviewOtp}
              </span>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700 flex items-center space-x-1">
                <KeyRound className="w-3.5 h-3.5 text-sky-600" />
                <span>Enter 6-Digit OTP</span>
              </label>
              <span
                className={`text-[11px] font-mono font-bold ${
                  expirySeconds > 60 ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {expirySeconds > 0
                  ? `Expires in ${formatTime(expirySeconds)}`
                  : "Expired"}
              </span>
            </div>

            <div className="grid grid-cols-6 gap-2" onPaste={handlePaste}>
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  aria-label={`OTP digit ${idx + 1}`}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                  className="w-full h-12 text-center text-lg font-mono font-black bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl text-slate-900 outline-none transition-all shadow-inner"
                />
              ))}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start space-x-2 text-xs font-bold rounded-xl px-3.5 py-2.5 border text-rose-700 bg-rose-50 border-rose-200"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || digits.join("").length !== 6 || expirySeconds === 0}
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-md shadow-emerald-500/20 transition-all text-sm disabled:opacity-60"
          >
            <span>{loading ? "Verifying OTP..." : "Verify & Continue"}</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center pt-1">
            <button
              type="button"
              disabled={loading || cooldownSeconds > 0}
              onClick={() => requestOtp(sentToEmail)}
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 disabled:text-slate-400"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>
                {cooldownSeconds > 0
                  ? `Resend OTP in ${cooldownSeconds}s`
                  : "Resend 6-Digit OTP"}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}


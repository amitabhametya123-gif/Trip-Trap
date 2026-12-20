"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  Compass,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Train,
  Plane,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";
import EmailOtpFlow from "./EmailOtpFlow";

export interface AuthUser {
  id: string;
  name: string;
  email?: string | null;
  avatarUrl: string;
  upiId?: string | null;
}

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

export default function LoginModal({
  isOpen,
  onClose,
  onSuccess,
}: LoginModalProps) {
  const [mode, setMode] = useState<"login" | "otp" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [rememberAccount, setRememberAccount] = useState(true);

  // CAPTCHA state for account creation
  const [captchaSvgUrl, setCaptchaSvgUrl] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isWarning, setIsWarning] = useState(false);
  const [welcomeSuccess, setWelcomeSuccess] = useState<AuthUser | null>(null);

  const fetchCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    try {
      const res = await fetch("/api/auth/captcha", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setCaptchaSvgUrl(data.svgDataUrl);
        setCaptchaToken(data.captchaToken);
        setCaptchaAnswer("");
      }
    } catch {
      // ignore fetch error
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  // Refresh CAPTCHA when entering signup mode
  useEffect(() => {
    if (!isOpen) return;
    try {
      localStorage.removeItem("triptrap_remembered_email");
    } catch {
      // ignore storage errors
    }
    if (mode === "signup" && !captchaToken) {
      fetchCaptcha();
    }
  }, [isOpen, mode, captchaToken, fetchCaptcha]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const submitAuth = async (payload: Record<string, unknown>) => {
    setLoading(true);
    setError("");
    setIsWarning(false);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success || !data.user) {
        setError(data.error || "Unable to sign in. Please try again.");
        setIsWarning(data.code === "WRONG_PASSWORD");
        if (data.code === "INVALID_CAPTCHA" || mode === "signup") {
          fetchCaptcha();
        }
        setLoading(false);
        return;
      }

      setName("");
      setEmail("");
      setPassword("");
      setCaptchaAnswer("");
      setShowPassword(false);

      setWelcomeSuccess(data.user);
      setTimeout(() => {
        onSuccess(data.user);
        setWelcomeSuccess(null);
        setLoading(false);
      }, 900);
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (mode === "signup") {
      if (!name.trim()) {
        setError("Please enter your full name to create your account.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
      }
      if (!captchaAnswer.trim()) {
        setError("Please enter the CAPTCHA characters shown below.");
        return;
      }
      submitAuth({
        mode: "signup",
        name: name.trim(),
        email: cleanEmail,
        password,
        captchaToken,
        captchaAnswer: captchaAnswer.trim(),
      });
    } else {
      submitAuth({
        mode: "login",
        email: cleanEmail,
        password,
      });
    }
  };

  const handleModeSwitch = (nextMode: "login" | "otp" | "signup") => {
    setMode(nextMode);
    setError("");
    setIsWarning(false);
    if (nextMode === "signup") {
      fetchCaptcha();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-white rounded-3xl border border-slate-200 shadow-2xl text-slate-900 animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login popup"
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 flex items-center justify-center shadow-md transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Travel Visual Header */}
        <div className="relative h-32 w-full overflow-hidden flex-shrink-0">
          <Image
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop"
            alt="TripTrap Travel"
            fill
            className="object-cover"
            sizes="450px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />

          <div className="absolute bottom-3.5 left-6 right-6 flex items-center justify-between text-white">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center shadow-lg">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2
                  id="login-modal-title"
                  className="text-lg font-black tracking-tight leading-tight"
                >
                  Welcome to TripTrap
                </h2>
                <p className="text-[11px] text-slate-200 font-medium">
                  Sign in or create an account with CAPTCHA security
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {welcomeSuccess ? (
            <div className="py-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900">
                Welcome aboard, {welcomeSuccess.name}!
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Your account is verified and synced across flights, IRCTC trains & squad splits.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Mode Toggle */}
              <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => handleModeSwitch("login")}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                    mode === "login"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch("otp")}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                    mode === "otp"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Email OTP
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch("signup")}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                    mode === "signup"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {mode === "otp" ? (
                <EmailOtpFlow
                  compact
                  onVerified={(user) => {
                    onSuccess(user);
                  }}
                />
              ) : (
                <>
                  {/* Perks strip */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-sky-50 border border-sky-100 text-[11px] text-sky-800 font-semibold">
                <span className="flex items-center space-x-1">
                  <Train className="w-3.5 h-3.5 text-orange-600" />
                  <span>IRCTC Sync</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Plane className="w-3.5 h-3.5 text-sky-600" />
                  <span>Zero Conv. Fee</span>
                </span>
                <span className="flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Password Protected</span>
                </span>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3">
                {mode === "signup" && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        autoComplete="off"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setError("");
                          setIsWarning(false);
                        }}
                        placeholder="e.g. Amitabha Sharma"
                        className="w-full py-2.5 pl-10 pr-3.5 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl text-sm text-slate-900 outline-none transition-all"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      autoComplete="off"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                        setIsWarning(false);
                      }}
                      placeholder="you@example.com"
                      className="w-full py-2.5 pl-10 pr-3.5 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl text-sm text-slate-900 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        mode === "signup" ? "new-password" : "current-password"
                      }
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                        setIsWarning(false);
                      }}
                      placeholder={
                        mode === "signup"
                          ? "Create password (min 6 characters)"
                          : "Enter your password"
                      }
                      className={`w-full py-2.5 pl-10 pr-10 bg-slate-50 border focus:bg-white rounded-xl text-sm text-slate-900 outline-none transition-all ${
                        isWarning
                          ? "border-rose-400 focus:border-rose-500 bg-rose-50/40"
                          : "border-slate-200 focus:border-sky-500"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 p-0.5"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* CAPTCHA Challenge in Account Creation */}
                {mode === "signup" && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        Security CAPTCHA Verification
                      </span>
                      <button
                        type="button"
                        onClick={fetchCaptcha}
                        disabled={captchaLoading}
                        className="inline-flex items-center space-x-1 text-[11px] font-bold text-sky-600 hover:text-sky-700"
                      >
                        <RefreshCw
                          className={`w-3 h-3 ${
                            captchaLoading ? "animate-spin" : ""
                          }`}
                        />
                        <span>New Code</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-[180px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center flex-shrink-0">
                        {captchaSvgUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={captchaSvgUrl}
                            alt="Security CAPTCHA"
                            className="w-full h-full object-contain select-none"
                          />
                        ) : (
                          <span className="text-xs text-slate-400">Loading...</span>
                        )}
                      </div>

                      <input
                        type="text"
                        maxLength={6}
                        value={captchaAnswer}
                        onChange={(e) => {
                          setCaptchaAnswer(e.target.value.toUpperCase());
                          setError("");
                        }}
                        placeholder="Enter code"
                        className="w-full py-3 px-3 bg-white border border-slate-200 focus:border-sky-500 rounded-xl text-sm font-mono font-black tracking-widest uppercase text-slate-900 outline-none text-center"
                      />
                    </div>
                  </div>
                )}

                {/* Remember credentials checkbox */}
                <label className="flex items-center space-x-2 text-xs text-slate-600 font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberAccount}
                    onChange={(e) => setRememberAccount(e.target.checked)}
                    className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  <span>Keep me signed in on this device</span>
                </label>

                {/* Error / Wrong Password Warning */}
                {error && (
                  <div
                    role="alert"
                    className={`flex items-start space-x-2 text-xs font-bold rounded-xl px-3.5 py-2.5 border ${
                      isWarning
                        ? "text-rose-700 bg-rose-50 border-rose-300"
                        : "text-amber-800 bg-amber-50 border-amber-200"
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all text-sm disabled:opacity-60"
                >
                  <span>
                    {loading
                      ? mode === "signup"
                        ? "Creating Account..."
                        : "Verifying Password..."
                      : mode === "login"
                      ? "Sign In & Continue"
                      : "Create Account & Verify"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
                </>
              )}

              {/* Quick Demo Login */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-center space-x-1 text-[11px] text-slate-400 font-semibold">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  <span>Instant 1-Click Traveller Sign-In</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      submitAuth({
                        mode: "login",
                        email: "amitabha@triptrap.dev",
                        demo: true,
                      })
                    }
                    className="py-2 px-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-xs font-bold text-slate-700 hover:text-sky-700 transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-sky-500 text-white text-[10px] flex items-center justify-center font-black">
                      AM
                    </span>
                    <span>Amitabha</span>
                  </button>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      submitAuth({
                        mode: "login",
                        email: "priya@triptrap.dev",
                        demo: true,
                      })
                    }
                    className="py-2 px-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-xs font-bold text-slate-700 hover:text-indigo-700 transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] flex items-center justify-center font-black">
                      PR
                    </span>
                    <span>Priya</span>
                  </button>
                </div>
              </div>

              {/* Guest skip */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Skip for now & browse as Guest
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

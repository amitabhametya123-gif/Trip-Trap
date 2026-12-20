"use client";

import Link from "next/link";
import { ArrowLeft, MailCheck, ShieldCheck } from "lucide-react";
import EmailOtpFlow from "@/components/auth/EmailOtpFlow";
import type { AuthUser } from "@/components/auth/LoginModal";

export default function VerifyEmailPage() {
  const handleVerified = (user: AuthUser) => {
    try {
      localStorage.setItem("triptrap_user", JSON.stringify(user));
    } catch {
      // ignore storage errors
    }
    window.location.href = "/";
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
            <ShieldCheck className="w-3 h-3" />
            <span>Resend OTP Auth</span>
          </span>
        </div>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white mx-auto flex items-center justify-center shadow-md shadow-sky-500/20">
            <MailCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Email OTP Verification
          </h1>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Enter your email address to receive a secure 6-digit verification code valid for 5 minutes.
          </p>
        </div>

        <EmailOtpFlow onVerified={handleVerified} />
      </div>
    </div>
  );
}


import crypto from "crypto";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";

export const OTP_EXPIRY_MINUTES = 5;
export const OTP_COOLDOWN_SECONDS = 30;
export const MAX_SENDS_PER_15_MIN = 5;
export const MAX_IP_SENDS_PER_15_MIN = 10;
export const MAX_VERIFY_ATTEMPTS = 5;

const OTP_SECRET =
  process.env.OTP_SECRET ||
  process.env.AUTH_SECRET ||
  "triptrap-otp-hmac-secret-2026";

const ipBuckets = new Map<string, number[]>();

export function generateSixDigitOtp(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export function hashOtp(email: string, otp: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const digest = crypto
    .createHmac("sha256", OTP_SECRET)
    .update(`${salt}:${email.toLowerCase()}:${otp}`)
    .digest("hex");
  return `${salt}:${digest}`;
}

export function verifyOtpHash(
  email: string,
  otp: string,
  storedHash: string
): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  const actualHex = crypto
    .createHmac("sha256", OTP_SECRET)
    .update(`${salt}:${email.toLowerCase()}:${otp}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expectedHex, "hex");
  const actualBuf = Buffer.from(actualHex, "hex");
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "127.0.0.1";
}

export async function checkOtpSendRateLimit(
  email: string,
  ipAddress: string
): Promise<{ allowed: boolean; retryAfterSeconds?: number; reason?: string }> {
  const now = Date.now();
  const fifteenMinAgo = new Date(now - 15 * 60 * 1000);

  // 1. Per-IP sliding window check
  const ipTimestamps = (ipBuckets.get(ipAddress) || []).filter(
    (ts) => ts > now - 15 * 60 * 1000
  );
  if (ipTimestamps.length >= MAX_IP_SENDS_PER_15_MIN) {
    const oldest = ipTimestamps[0];
    const retryAfter = Math.max(
      1,
      Math.ceil((oldest + 15 * 60 * 1000 - now) / 1000)
    );
    return {
      allowed: false,
      retryAfterSeconds: retryAfter,
      reason: `Too many OTP requests from your network. Please wait ${retryAfter}s and try again.`,
    };
  }

  // 2. Per-email DB rate limit check (survives server restarts)
  const recentEmailOtps = await prisma.emailOtp.findMany({
    where: {
      email,
      createdAt: { gte: fifteenMinAgo },
    },
    orderBy: { createdAt: "desc" },
  });

  if (recentEmailOtps.length > 0) {
    const latest = recentEmailOtps[0];
    const elapsedSeconds = Math.floor(
      (now - latest.createdAt.getTime()) / 1000
    );
    if (elapsedSeconds < OTP_COOLDOWN_SECONDS) {
      const retryAfter = OTP_COOLDOWN_SECONDS - elapsedSeconds;
      return {
        allowed: false,
        retryAfterSeconds: retryAfter,
        reason: `Please wait ${retryAfter}s before requesting another OTP.`,
      };
    }
  }

  if (recentEmailOtps.length >= MAX_SENDS_PER_15_MIN) {
    const oldestInWindow = recentEmailOtps[recentEmailOtps.length - 1];
    const retryAfter = Math.max(
      1,
      Math.ceil(
        (oldestInWindow.createdAt.getTime() + 15 * 60 * 1000 - now) / 1000
      )
    );
    return {
      allowed: false,
      retryAfterSeconds: retryAfter,
      reason: `Rate limit reached (${MAX_SENDS_PER_15_MIN} OTPs per 15 mins). Please try again in ${Math.ceil(
        retryAfter / 60
      )} min.`,
    };
  }

  ipTimestamps.push(now);
  ipBuckets.set(ipAddress, ipTimestamps);
  return { allowed: true };
}

export function isSmtpConfigured(): boolean {
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_APP_PASSWORD || "").trim();
  return Boolean(
    user &&
      pass &&
      user !== "your-gmail@gmail.com" &&
      pass !== "your-16-char-app-password"
  );
}

export function isResendConfigured(): boolean {
  const key = (process.env.RESEND_API_KEY || "").trim();
  return Boolean(key && key !== "re_your_api_key_here" && key.startsWith("re_"));
}

function buildOtpEmailHtml(otp: string): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #0f172a;">TripTrap Verification</h1>
        <p style="margin: 6px 0 0; font-size: 13px; color: #64748b;">Your one-time verification code</p>
      </div>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 20px;">
        <span style="font-family: monospace; font-size: 32px; font-weight: 900; letter-spacing: 8px; color: #0284c7;">${otp}</span>
      </div>
      <p style="font-size: 13px; color: #475569; line-height: 1.5; margin: 0 0 12px;">
        Enter this 6-digit code in TripTrap to verify your email address. This code expires in <strong>${OTP_EXPIRY_MINUTES} minutes</strong>.
      </p>
      <p style="font-size: 11px; color: #94a3b8; margin: 0;">
        If you did not request this code, you can safely ignore this email.
      </p>
    </div>
  `;
}

export async function sendOtpEmail(
  toEmail: string,
  otp: string
): Promise<{
  delivered: boolean;
  provider: "smtp" | "resend" | "dev-preview";
  messageId?: string;
  devPreviewOtp?: string;
  error?: string;
}> {
  const subject = `${otp} is your TripTrap verification code`;
  const html = buildOtpEmailHtml(otp);

  // 1. Prefer Gmail / SMTP when configured
  if (isSmtpConfigured()) {
    const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
    const port = Number(process.env.SMTP_PORT || 465);
    const user = (process.env.SMTP_USER || "").trim();
    const pass = (process.env.SMTP_APP_PASSWORD || "").trim();

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });

      const info = await transporter.sendMail({
        from: `TripTrap <${user}>`,
        to: toEmail,
        subject,
        html,
      });

      return {
        delivered: true,
        provider: "smtp",
        messageId: info.messageId,
      };
    } catch (err: any) {
      return {
        delivered: false,
        provider: "smtp",
        error: err?.message || "Failed to send OTP email via Gmail SMTP.",
      };
    }
  }

  // 2. Fallback to Resend API when configured
  if (isResendConfigured()) {
    const apiKey = (process.env.RESEND_API_KEY || "").trim();
    const fromEmail =
      (process.env.OTP_FROM_EMAIL || "").trim() ||
      "TripTrap <onboarding@resend.dev>";

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject,
          html,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        return {
          delivered: false,
          provider: "resend",
          error: data?.message || "Failed to send verification email via Resend.",
        };
      }

      return {
        delivered: true,
        provider: "resend",
        messageId: data?.id,
      };
    } catch (err: any) {
      return {
        delivered: false,
        provider: "resend",
        error: err?.message || "Network error contacting Resend API.",
      };
    }
  }

  // 3. Local dev preview fallback when neither SMTP nor Resend key is set
  if (process.env.NODE_ENV === "production") {
    return {
      delivered: false,
      provider: "smtp",
      error:
        "Email provider not configured. Set SMTP_USER/SMTP_APP_PASSWORD or RESEND_API_KEY.",
    };
  }

  console.info(
    `[TripTrap OTP Dev Preview] Email: ${toEmail} | 6-Digit Code: ${otp} (expires in ${OTP_EXPIRY_MINUTES} mins)`
  );
  return {
    delivered: true,
    provider: "dev-preview",
    devPreviewOtp: otp,
  };
}


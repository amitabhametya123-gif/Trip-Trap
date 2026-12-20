import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  OTP_COOLDOWN_SECONDS,
  OTP_EXPIRY_MINUTES,
  checkOtpSendRateLimit,
  generateSixDigitOtp,
  getClientIp,
  hashOtp,
  sendOtpEmail,
} from "@/lib/otp-service";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cleanEmail = (body?.email || "").trim().toLowerCase();

    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const ipAddress = getClientIp(request);
    const rateCheck = await checkOtpSendRateLimit(cleanEmail, ipAddress);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMITED",
          retryAfterSeconds: rateCheck.retryAfterSeconds ?? OTP_COOLDOWN_SECONDS,
          error: rateCheck.reason || "Too many OTP requests. Please wait.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              rateCheck.retryAfterSeconds ?? OTP_COOLDOWN_SECONDS
            ),
          },
        }
      );
    }

    // Invalidate older active OTPs for this email
    await prisma.emailOtp.updateMany({
      where: { email: cleanEmail, consumed: false },
      data: { consumed: true },
    });

    const otp = generateSixDigitOtp();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    const record = await prisma.emailOtp.create({
      data: {
        email: cleanEmail,
        otpHash: hashOtp(cleanEmail, otp),
        expiresAt,
        ipAddress,
      },
    });

    const delivery = await sendOtpEmail(cleanEmail, otp);
    if (!delivery.delivered) {
      await prisma.emailOtp.delete({ where: { id: record.id } }).catch(() => {});
      return NextResponse.json(
        {
          success: false,
          error: delivery.error || "Failed to send OTP email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        delivery.provider === "dev-preview"
          ? `6-digit OTP generated for ${cleanEmail} (local dev preview).`
          : `A 6-digit verification code has been sent to ${cleanEmail}.`,
      expiresInSeconds: OTP_EXPIRY_MINUTES * 60,
      cooldownSeconds: OTP_COOLDOWN_SECONDS,
      provider: delivery.provider,
      ...(delivery.devPreviewOtp
        ? { devPreviewOtp: delivery.devPreviewOtp }
        : {}),
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to generate OTP." },
      { status: 500 }
    );
  }
}


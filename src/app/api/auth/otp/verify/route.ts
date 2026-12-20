import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { MAX_VERIFY_ATTEMPTS, verifyOtpHash } from "@/lib/otp-service";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_REGEX = /^\d{6}$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cleanEmail = (body?.email || "").trim().toLowerCase();
    const cleanOtp = (body?.otp || "").trim();

    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!OTP_REGEX.test(cleanOtp)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid 6-digit numeric OTP." },
        { status: 400 }
      );
    }

    const record = await prisma.emailOtp.findFirst({
      where: {
        email: cleanEmail,
        consumed: false,
      },
      orderBy: { createdAt: "desc" },
    });

    if (!record) {
      return NextResponse.json(
        {
          success: false,
          error:
            "No active verification code found. Please request a new 6-digit OTP.",
        },
        { status: 400 }
      );
    }

    if (record.expiresAt.getTime() < Date.now()) {
      await prisma.emailOtp.update({
        where: { id: record.id },
        data: { consumed: true },
      });
      return NextResponse.json(
        {
          success: false,
          code: "OTP_EXPIRED",
          error:
            "This 6-digit OTP has expired (5-minute limit). Please request a new code.",
        },
        { status: 400 }
      );
    }

    if (record.attempts >= MAX_VERIFY_ATTEMPTS) {
      await prisma.emailOtp.update({
        where: { id: record.id },
        data: { consumed: true },
      });
      return NextResponse.json(
        {
          success: false,
          code: "TOO_MANY_ATTEMPTS",
          error:
            "Too many incorrect attempts. Please request a new 6-digit OTP.",
        },
        { status: 429 }
      );
    }

    const isMatch = verifyOtpHash(cleanEmail, cleanOtp, record.otpHash);
    if (!isMatch) {
      const nextAttempts = record.attempts + 1;
      const exhausted = nextAttempts >= MAX_VERIFY_ATTEMPTS;
      await prisma.emailOtp.update({
        where: { id: record.id },
        data: {
          attempts: nextAttempts,
          consumed: exhausted,
        },
      });

      const remaining = Math.max(0, MAX_VERIFY_ATTEMPTS - nextAttempts);
      return NextResponse.json(
        {
          success: false,
          code: exhausted ? "TOO_MANY_ATTEMPTS" : "INVALID_OTP",
          error: exhausted
            ? "Too many incorrect attempts. Please request a new 6-digit OTP."
            : `Incorrect OTP code. ${remaining} attempt${
                remaining === 1 ? "" : "s"
              } remaining.`,
        },
        { status: exhausted ? 429 : 401 }
      );
    }

    // Mark OTP as consumed (single-use)
    await prisma.emailOtp.update({
      where: { id: record.id },
      data: { consumed: true },
    });

    // Find or create verified user record
    let user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      const rawName = cleanEmail.split("@")[0].replace(/[^a-zA-Z0-9]/g, " ").trim() || "Traveller";
      const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      user = await prisma.user.create({
        data: {
          email: cleanEmail,
          name: displayName,
          avatarUrl: displayName.slice(0, 2).toUpperCase(),
          upiId: `${displayName.toLowerCase().replace(/[^a-z0-9]/g, "")}@okaxis`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      verified: true,
      message: "Email verified successfully!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl || user.name.slice(0, 2).toUpperCase(),
        upiId: user.upiId,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to verify OTP." },
      { status: 500 }
    );
  }
}


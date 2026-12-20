import { NextResponse } from "next/server";
import { createCaptchaChallenge } from "@/lib/auth-utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const challenge = createCaptchaChallenge();
  return NextResponse.json({
    success: true,
    svgDataUrl: challenge.svgDataUrl,
    captchaToken: challenge.captchaToken,
  });
}


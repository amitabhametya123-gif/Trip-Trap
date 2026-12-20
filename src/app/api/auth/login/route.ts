import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  hashPassword,
  verifyPassword,
  verifyCaptchaToken,
} from "@/lib/auth-utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEMO_EMAILS = new Set(["amitabha@triptrap.dev", "priya@triptrap.dev"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      email,
      password,
      name,
      mode = "login",
      captchaToken,
      captchaAnswer,
      demo,
    } = body as {
      email?: string;
      password?: string;
      name?: string;
      mode?: "login" | "signup";
      captchaToken?: string;
      captchaAnswer?: string;
      demo?: boolean;
    };

    const cleanEmail = (email || "").trim().toLowerCase();

    // Handle 1-click demo sign-in for seeded demo travellers
    if (demo && DEMO_EMAILS.has(cleanEmail)) {
      const demoUser = await prisma.user.findUnique({
        where: { email: cleanEmail },
      });
      if (demoUser) {
        return NextResponse.json({
          success: true,
          user: {
            id: demoUser.id,
            name: demoUser.name,
            email: demoUser.email,
            avatarUrl:
              demoUser.avatarUrl || demoUser.name.slice(0, 2).toUpperCase(),
            upiId: demoUser.upiId,
          },
        });
      }
    }

    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (mode === "signup") {
      const cleanName = (name || "").trim();
      if (!cleanName) {
        return NextResponse.json(
          { success: false, error: "Please enter your full name." },
          { status: 400 }
        );
      }

      if (!password || password.length < 6) {
        return NextResponse.json(
          {
            success: false,
            error: "Password must be at least 6 characters long.",
          },
          { status: 400 }
        );
      }

      if (!captchaToken || !captchaAnswer) {
        return NextResponse.json(
          { success: false, error: "Please complete the CAPTCHA verification." },
          { status: 400 }
        );
      }

      const isCaptchaValid = verifyCaptchaToken(captchaToken, captchaAnswer);
      if (!isCaptchaValid) {
        return NextResponse.json(
          {
            success: false,
            code: "INVALID_CAPTCHA",
            error: "Incorrect CAPTCHA code. Please try again.",
          },
          { status: 400 }
        );
      }

      const existingUser = await prisma.user.findUnique({
        where: { email: cleanEmail },
      });
      if (existingUser) {
        return NextResponse.json(
          {
            success: false,
            error:
              "An account with this email already exists. Please switch to Sign In.",
          },
          { status: 409 }
        );
      }

      const formattedName =
        cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
      const user = await prisma.user.create({
        data: {
          email: cleanEmail,
          name: formattedName,
          passwordHash: hashPassword(password),
          avatarUrl: formattedName.slice(0, 2).toUpperCase(),
          upiId: `${formattedName.toLowerCase().replace(/[^a-z0-9]/g, "")}@okaxis`,
        },
      });

      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          avatarUrl: user.avatarUrl || user.name.slice(0, 2).toUpperCase(),
          upiId: user.upiId,
        },
      });
    }

    // Sign In flow: verify email & remembered password
    if (!password) {
      return NextResponse.json(
        { success: false, error: "Please enter your password." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error:
            "No account found with this email address. Please create an account first.",
        },
        { status: 404 }
      );
    }

    if (!user.passwordHash) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This demo account has no password set. Use Instant Demo Sign-In below or create a new account.",
        },
        { status: 401 }
      );
    }

    const passwordMatches = verifyPassword(password, user.passwordHash);
    if (!passwordMatches) {
      return NextResponse.json(
        {
          success: false,
          code: "WRONG_PASSWORD",
          error: "Password is wrong. Please enter correct password.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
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
      { success: false, error: error?.message || "Failed to authenticate" },
      { status: 500 }
    );
  }
}

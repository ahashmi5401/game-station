import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/mongoose";
import User from "@/lib/models/User";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: "Email address is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    // Privacy-preserving response if user doesn't exist
    if (!user) {
      return NextResponse.json(
        {
          message:
            "If an account exists with this email, a verification link has been sent.",
        },
        { status: 200 }
      );
    }

    if (user.emailVerified) {
      return NextResponse.json(
        { error: "This email is already verified. Please sign in." },
        { status: 400 }
      );
    }

    // Enforce 1 minute rate limit
    if (user.lastVerificationSentAt) {
      const timeSinceLastSent =
        Date.now() - new Date(user.lastVerificationSentAt).getTime();
      if (timeSinceLastSent < 60 * 1000) {
        const remainingSeconds = Math.ceil((60 * 1000 - timeSinceLastSent) / 1000);
        return NextResponse.json(
          {
            error: `Please wait ${remainingSeconds} second(s) before requesting another verification email.`,
          },
          { status: 429 }
        );
      }
    }

    // Generate new verification token & expiry
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const tokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    user.verificationToken = hashedToken;
    user.verificationTokenExpires = tokenExpires;
    user.lastVerificationSentAt = new Date();
    await user.save();

    // Resend verification email via Resend
    await sendVerificationEmail({
      email: user.email,
      name: user.name,
      token: rawToken,
    });

    return NextResponse.json(
      { message: "Verification email sent! Please check your inbox." },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[RESEND_VERIFICATION_ERROR]", error);
    let message = "Internal server error";
    let status = 500;

    if (error instanceof Error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (
        code === "ECONNREFUSED" ||
        code === "ENOTFOUND" ||
        code === "ETIMEDOUT" ||
        error.message.includes("querySrv") ||
        error.message.includes("connect")
      ) {
        message =
          "Unable to reach the server right now. Please try again in a moment.";
        status = 503;
      }
    }

    return NextResponse.json({ error: message }, { status });
  }
}

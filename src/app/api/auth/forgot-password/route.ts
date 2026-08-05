import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/mongoose";
import User from "@/lib/models/User";
import { sendPasswordResetEmail } from "@/lib/email";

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

    // Always return the same generic message — prevent email enumeration
    const genericMessage =
      "If an account exists for this email, we've sent a password reset link.";

    if (!user) {
      return NextResponse.json({ message: genericMessage }, { status: 200 });
    }

    // Enforce 1 minute rate limit per email
    if (user.lastResetPasswordSentAt) {
      const timeSinceLastSent =
        Date.now() - new Date(user.lastResetPasswordSentAt).getTime();
      if (timeSinceLastSent < 60 * 1000) {
        const remainingSeconds = Math.ceil(
          (60 * 1000 - timeSinceLastSent) / 1000
        );
        return NextResponse.json(
          {
            error: `Please wait ${remainingSeconds} second(s) before requesting another reset email.`,
          },
          { status: 429 }
        );
      }
    }

    // Generate secure token, hash before storing (same pattern as email verification)
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const tokenExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    user.resetPasswordToken = hashedToken;
    user.resetPasswordTokenExpires = tokenExpires;
    user.lastResetPasswordSentAt = new Date();
    await user.save();

    // Send password reset email via Resend
    await sendPasswordResetEmail({
      email: user.email,
      name: user.name,
      token: rawToken,
    });

    return NextResponse.json({ message: genericMessage }, { status: 200 });
  } catch (error: unknown) {
    console.error("[FORGOT_PASSWORD_ERROR]", error);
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

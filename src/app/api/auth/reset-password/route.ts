import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongoose";
import User from "@/lib/models/User";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { token, email, newPassword } = body;

    if (!token || !email || !newPassword) {
      return NextResponse.json(
        { error: "Token, email, and new password are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select(
      "+resetPasswordToken +password"
    );

    if (!user) {
      return NextResponse.json(
        {
          error:
            "This reset link is invalid or has expired. Please request a new one.",
        },
        { status: 400 }
      );
    }

    // Hash incoming token and compare
    const hashedIncomingToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    if (
      !user.resetPasswordToken ||
      user.resetPasswordToken !== hashedIncomingToken
    ) {
      return NextResponse.json(
        {
          error:
            "This reset link is invalid or has expired. Please request a new one.",
        },
        { status: 400 }
      );
    }

    if (
      !user.resetPasswordTokenExpires ||
      new Date(user.resetPasswordTokenExpires) < new Date()
    ) {
      return NextResponse.json(
        {
          error:
            "This reset link has expired. Please request a new one.",
        },
        { status: 400 }
      );
    }

    // Hash new password and update (bypass pre-save hook since we select +password)
    user.password = await bcrypt.hash(newPassword, 12);

    // Clear reset token fields so the link can't be reused
    user.resetPasswordToken = null;
    user.resetPasswordTokenExpires = null;
    user.lastResetPasswordSentAt = null;

    // Use save with validateBeforeSave to skip re-hashing in pre-save hook
    // The pre-save hook checks isModified('password') so it will trigger,
    // but we already hashed above — we need to mark it as NOT modified
    // Instead, let's use updateOne to avoid the pre-save hook entirely
    await User.updateOne(
      { _id: user._id },
      {
        $set: { password: user.password },
        $unset: {
          resetPasswordToken: 1,
          resetPasswordTokenExpires: 1,
          lastResetPasswordSentAt: 1,
        },
      }
    );

    return NextResponse.json(
      {
        message:
          "Your password has been reset successfully. Please sign in with your new password.",
        success: true,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[RESET_PASSWORD_ERROR]", error);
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

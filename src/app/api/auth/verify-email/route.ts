import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/mongoose";
import User from "@/lib/models/User";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    if (!token || !email) {
      return NextResponse.json(
        { error: "Token and email parameters are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select(
      "+verificationToken"
    );

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this email address" },
        { status: 404 }
      );
    }

    if (user.emailVerified) {
      return NextResponse.json(
        { message: "Your email is already verified. You may sign in." },
        { status: 200 }
      );
    }

    const hashedIncomingToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    if (
      !user.verificationToken ||
      user.verificationToken !== hashedIncomingToken
    ) {
      return NextResponse.json(
        { error: "Invalid verification token" },
        { status: 400 }
      );
    }

    if (
      !user.verificationTokenExpires ||
      new Date(user.verificationTokenExpires) < new Date()
    ) {
      return NextResponse.json(
        { error: "Verification token has expired" },
        { status: 400 }
      );
    }

    // Set emailVerified and clear token fields
    user.emailVerified = new Date();
    user.verificationToken = null;
    user.verificationTokenExpires = null;
    await user.save();

    return NextResponse.json(
      {
        message: "Email verified successfully! You can now sign in.",
        success: true,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[VERIFY_EMAIL_ERROR]", error);

    let message = "Internal server error";
    let status = 500;

    if (error instanceof Error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (
        code === "ECONNREFUSED" ||
        code === "ENOTFOUND" ||
        code === "ETIMEDOUT" ||
        error.message.includes("querySrv") ||
        error.message.includes("ECONNREFUSED") ||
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

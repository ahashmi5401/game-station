import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/mongoose";
import User from "@/lib/models/User";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Generate secure random verification token
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const tokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "customer",
      emailVerified: null,
      verificationToken: hashedToken,
      verificationTokenExpires: tokenExpires,
      lastVerificationSentAt: new Date(),
    });

    // Send verification email via Resend
    try {
      await sendVerificationEmail({
        email: user.email,
        name: user.name,
        token: rawToken,
      });
    } catch (emailError) {
      console.error("[REGISTER_EMAIL_SEND_ERROR]", emailError);
      // We still return 201 so user exists, but prompt them they can resend verification
    }

    return NextResponse.json(
      {
        message:
          "Account created successfully. Check your email to verify your account before signing in.",
        requiresVerification: true,
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("[REGISTER_ERROR]", error);

    // Don't leak internal/infrastructure errors to the client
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
      } else if (
        error.name === "ValidationError" ||
        error.name === "MongoServerError"
      ) {
        message = error.message;
        status = 400;
      }
    }

    return NextResponse.json({ error: message }, { status });
  }
}

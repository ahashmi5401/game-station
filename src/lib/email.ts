import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendVerificationEmailOptions {
  email: string;
  name: string;
  token: string;
}

export async function sendVerificationEmail({
  email,
  name,
  token,
}: SendVerificationEmailOptions) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/verify-email?token=${token}&email=${encodeURIComponent(
    email
  )}`;

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verify your Game Station account</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #0d0d0d;
          color: #e5e5e5;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 560px;
          margin: 40px auto;
          background-color: #141414;
          border: 1px solid #2a2a2a;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.5);
        }
        .header {
          padding: 32px 32px 20px 32px;
          text-align: center;
          border-bottom: 1px solid #222222;
        }
        .logo {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #ffffff;
          text-transform: uppercase;
          font-style: italic;
        }
        .content {
          padding: 32px;
          text-align: left;
        }
        h1 {
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin-top: 0;
          margin-bottom: 16px;
        }
        p {
          font-size: 14px;
          line-height: 1.6;
          color: #a3a3a3;
          margin-bottom: 24px;
        }
        .button-wrapper {
          text-align: center;
          margin: 32px 0;
        }
        .btn {
          display: inline-block;
          background-color: #d9381e;
          color: #ffffff !important;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          text-decoration: none;
          padding: 14px 32px;
          border-radius: 4px;
          transition: background-color 0.2s ease;
        }
        .alt-link {
          font-size: 12px;
          color: #737373;
          word-break: break-all;
          margin-top: 24px;
        }
        .footer {
          padding: 24px 32px;
          background-color: #0a0a0a;
          border-top: 1px solid #222222;
          font-size: 12px;
          color: #525252;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">GAME STATION</div>
        </div>
        <div class="content">
          <h1>Verify Your Email Address</h1>
          <p>Hi ${name || "there"},</p>
          <p>Thank you for creating an account with Game Station. Please click the button below to verify your email address and activate your account.</p>
          <div class="button-wrapper">
            <a href="${verifyUrl}" target="_blank" class="btn">Verify Email Address</a>
          </div>
          <p class="alt-link">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${verifyUrl}" style="color: #d9381e;">${verifyUrl}</a>
          </p>
          <p style="font-size: 12px; color: #666666; margin-top: 24px;">
            This verification link will expire in 24 hours. If you did not create an account with Game Station, please ignore this email.
          </p>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Game Station. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Game Station <onboarding@resend.dev>";

  return resend.emails.send({
    from: fromEmail,
    to: [email],
    subject: "Verify your email — Game Station",
    html,
  });
}

interface SendPasswordResetEmailOptions {
  email: string;
  name: string;
  token: string;
}

export async function sendPasswordResetEmail({
  email,
  name,
  token,
}: SendPasswordResetEmailOptions) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const resetUrl = `${baseUrl}/reset-password?token=${token}&email=${encodeURIComponent(
    email
  )}`;

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset your Game Station password</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #0d0d0d;
          color: #e5e5e5;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 560px;
          margin: 40px auto;
          background-color: #141414;
          border: 1px solid #2a2a2a;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.5);
        }
        .header {
          padding: 32px 32px 20px 32px;
          text-align: center;
          border-bottom: 1px solid #222222;
        }
        .logo {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #ffffff;
          text-transform: uppercase;
          font-style: italic;
        }
        .content {
          padding: 32px;
          text-align: left;
        }
        h1 {
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin-top: 0;
          margin-bottom: 16px;
        }
        p {
          font-size: 14px;
          line-height: 1.6;
          color: #a3a3a3;
          margin-bottom: 24px;
        }
        .button-wrapper {
          text-align: center;
          margin: 32px 0;
        }
        .btn {
          display: inline-block;
          background-color: #d9381e;
          color: #ffffff !important;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          text-decoration: none;
          padding: 14px 32px;
          border-radius: 4px;
          transition: background-color 0.2s ease;
        }
        .alt-link {
          font-size: 12px;
          color: #737373;
          word-break: break-all;
          margin-top: 24px;
        }
        .footer {
          padding: 24px 32px;
          background-color: #0a0a0a;
          border-top: 1px solid #222222;
          font-size: 12px;
          color: #525252;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">GAME STATION</div>
        </div>
        <div class="content">
          <h1>Reset Your Password</h1>
          <p>Hi ${name || "there"},</p>
          <p>We received a request to reset the password for your Game Station account. Click the button below to choose a new password.</p>
          <div class="button-wrapper">
            <a href="${resetUrl}" target="_blank" class="btn">Reset Password</a>
          </div>
          <p class="alt-link">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${resetUrl}" style="color: #d9381e;">${resetUrl}</a>
          </p>
          <p style="font-size: 12px; color: #666666; margin-top: 24px;">
            This reset link will expire in 1 hour. If you did not request a password reset, please ignore this email — your password will remain unchanged.
          </p>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Game Station. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Game Station <onboarding@resend.dev>";

  return resend.emails.send({
    from: fromEmail,
    to: [email],
    subject: "Reset your password — Game Station",
    html,
  });
}

interface SendBackInStockEmailOptions {
  email: string;
  name: string;
  product: {
    name: string;
    slug: string;
    price: number;
    image?: string;
  };
}

export async function sendBackInStockEmail({
  email,
  name,
  product,
}: SendBackInStockEmailOptions) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const productUrl = `${baseUrl}/products/${product.slug}`;
  const formattedPrice = `Rs ${product.price.toLocaleString("en-PK")}`;

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${product.name} is back in stock!</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #0d0d0d;
          color: #e5e5e5;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 560px;
          margin: 40px auto;
          background-color: #141414;
          border: 1px solid #2a2a2a;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.5);
        }
        .header {
          padding: 32px 32px 20px 32px;
          text-align: center;
          border-bottom: 1px solid #222222;
        }
        .logo {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #ffffff;
          text-transform: uppercase;
          font-style: italic;
        }
        .content {
          padding: 32px;
          text-align: left;
        }
        .product-card {
          background-color: #1b263b;
          border: 1px solid #2b2f38;
          border-radius: 6px;
          padding: 20px;
          margin: 24px 0;
          text-align: center;
        }
        .product-img {
          width: 100%;
          max-width: 280px;
          height: auto;
          border-radius: 4px;
          margin-bottom: 16px;
        }
        .product-name {
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
          margin: 8px 0;
          text-transform: uppercase;
        }
        .product-price {
          font-size: 20px;
          font-weight: 700;
          color: #e63946;
          margin-bottom: 16px;
        }
        h1 {
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          margin-top: 0;
          margin-bottom: 16px;
        }
        p {
          font-size: 14px;
          line-height: 1.6;
          color: #a3a3a3;
          margin-bottom: 16px;
        }
        .button-wrapper {
          text-align: center;
          margin: 28px 0 12px 0;
        }
        .btn {
          display: inline-block;
          background-color: #e63946;
          color: #ffffff !important;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          text-decoration: none;
          padding: 14px 32px;
          border-radius: 4px;
        }
        .footer {
          padding: 24px 32px;
          background-color: #0a0a0a;
          border-top: 1px solid #222222;
          font-size: 12px;
          color: #525252;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">GAME STATION</div>
        </div>
        <div class="content">
          <h1>🎮 Item Back in Stock!</h1>
          <p>Hi ${name || "Gamer"},</p>
          <p>Great news! An item from your Game Station wishlist is back in stock and ready to ship.</p>
          
          <div class="product-card">
            ${
              product.image
                ? `<img src="${product.image}" alt="${product.name}" class="product-img" />`
                : ""
            }
            <div class="product-name">${product.name}</div>
            <div class="product-price">${formattedPrice}</div>
            <div class="button-wrapper">
              <a href="${productUrl}" target="_blank" class="btn">View & Order Now</a>
            </div>
          </div>
          
          <p style="font-size: 12px; color: #666666;">
            Stock for popular items sells out quickly. Order now to secure your hardware!
          </p>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Game Station. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Game Station <onboarding@resend.dev>";

  return resend.emails.send({
    from: fromEmail,
    to: [email],
    subject: `🎮 ${product.name} is back in stock! — Game Station`,
    html,
  });
}



import nodemailer from "nodemailer";

export const sendOTPEmail = async (email, otp) => {
  // Create transporter when sending, not when importing the module
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS?.replace(/\s/g, ""),
    },
  });

  await transporter.sendMail({
    from: `"STRIDE" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify Your STRIDE Account",
    html: `
      <div style="font-family: Arial; max-width: 500px; margin: auto; padding: 30px;">
        <h1 style="letter-spacing: 5px;">STRIDE</h1>
        <h2>Verify your email address</h2>
        <p>Thank you for joining STRIDE.</p>
        <p>Use the OTP below to verify your account:</p>
        <h1 style="letter-spacing: 8px;">${otp}</h1>
        <p>This OTP is valid for 5 minutes.</p>
        <p>If you didn't request this, please ignore this email.</p>
      </div>
    `,
  });
};

import nodemailer from "nodemailer";

export async function SendEmail(to, text, subject) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  return transporter.sendMail({
    from: `"Next.js Portfolio" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  });
}

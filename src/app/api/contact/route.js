import { NextResponse } from "next/server";
import { SendEmail } from "@/utility/EmailUtility";

export async function POST(req) {
  try {
    const { message, email } = await req.json();

    if (!message || !email) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    await SendEmail(
      process.env.EMAIL_USER,
      `From: ${email}\n\n${message}`,
      "New Contact Message"
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}

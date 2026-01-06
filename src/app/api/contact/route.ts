import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Check if Resend is configured
    if (!resend) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service is not configured. Please contact the administrator." },
        { status: 500 }
      );
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "BN Group Contact Form <onboarding@resend.dev>", // You'll need to verify your domain with Resend
      to: ["bennjimaadem2@gmail.com"],
      replyTo: email,
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0a0a0a; color: #f4f1eb;">
          <h2 style="color: #fbbf24; margin-bottom: 20px;">New Contact Form Submission</h2>
          <div style="background-color: #1a1a1a; padding: 20px; border-radius: 8px; border: 1px solid #333;">
            <p style="margin: 10px 0;"><strong style="color: #fbbf24;">Name:</strong> <span style="color: #f4f1eb;">${name}</span></p>
            <p style="margin: 10px 0;"><strong style="color: #fbbf24;">Email:</strong> <span style="color: #f4f1eb;">${email}</span></p>
            <p style="margin: 10px 0;"><strong style="color: #fbbf24;">Subject:</strong> <span style="color: #f4f1eb;">${subject}</span></p>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #333;">
              <strong style="color: #fbbf24; display: block; margin-bottom: 10px;">Message:</strong>
              <p style="color: #f4f1eb; white-space: pre-wrap; line-height: 1.6;">${message}</p>
            </div>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Email sent successfully", data },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


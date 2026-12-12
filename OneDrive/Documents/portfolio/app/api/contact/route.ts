import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Please enter a subject (at least 3 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "No automated email delivery service is configured on this deployment yet. Please use the email client button or direct email address to reach out.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error:
            "The email service rejected the request. Please contact Ahmed directly by email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          "Network error while contacting the email service. Please use direct email instead.",
      },
      { status: 502 }
    );
  }
}

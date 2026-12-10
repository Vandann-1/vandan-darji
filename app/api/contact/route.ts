import { NextResponse } from "next/server";

interface ContactPayload {
  enquiryType?: string;
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const enquiryType = body.enquiryType === "v2labs" ? "v2labs" : "personal";
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (subject.length < 3) errors.subject = "Please enter a brief project subject.";
    if (message.length < 10) {
      errors.message =
        "Please share at least 10 characters about your project scope or timeline.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const channelLabel =
      enquiryType === "v2labs"
        ? "V2 Labs Global Studio Inquiry"
        : "Direct Founder Engineering Inquiry";

    // Integration hook: connect your preferred mail provider (e.g., Resend or SMTP) here.
    console.info("[Contact Inquiry]", {
      channelLabel,
      name,
      email,
      subject,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${name}. Your ${channelLabel.toLowerCase()} has been received — I reply within one business day.`,
    });
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }
}

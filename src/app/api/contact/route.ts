import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/app/constants";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
  submittedAfterMs?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipSubmissions.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissions.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipSubmissions.set(ip, timestamps);

  // Prune stale IPs periodically to keep memory bounded
  if (ipSubmissions.size > 500) {
    for (const [key, list] of ipSubmissions.entries()) {
      if (list.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        ipSubmissions.delete(key);
      }
    }
  }

  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          error:
            "Too many messages sent recently. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: bots often fill hidden fields
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Unable to process submission." },
        { status: 400 }
      );
    }

    // Minimum human interaction time check (1.5 seconds)
    if (
      typeof body.submittedAfterMs === "number" &&
      body.submittedAfterMs < 1500
    ) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter your name (between 2 and 100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please enter a message between 10 and 3000 characters." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          error: `Direct email delivery is not configured on the server yet. Please email ${SITE_CONFIG.email} directly.`,
        },
        { status: 503 }
      );
    }

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [SITE_CONFIG.email],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b;">
            <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          error: `Email delivery failed. Please try again or email ${SITE_CONFIG.email} directly.`,
        },
        { status: 502 }
      );
    }

    const resendData = (await resendResponse.json()) as { id?: string };
    if (!resendData?.id) {
      return NextResponse.json(
        {
          error: `Email service did not confirm delivery. Please email ${SITE_CONFIG.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: resendData.id,
      message: "Thank you! Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your inputs and try again." },
      { status: 400 }
    );
  }
}

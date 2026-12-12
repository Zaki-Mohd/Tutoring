import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/siteConfig";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple in-memory rate limiter per IP (resets across serverless cold starts)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Prune expired entries occasionally to prevent unbounded growth
  if (ipRequests.size > 500) {
    for (const [key, entry] of ipRequests.entries()) {
      if (now > entry.resetAt) ipRequests.delete(key);
    }
  }

  const record = ipRequests.get(ip);
  if (!record || now > record.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true;
  }

  record.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface ContactPayload {
  name?: string;
  email?: string;
  grade?: string;
  subject?: string;
  preferredTime?: string;
  timeZone?: string;
  isUnder18?: boolean;
  guardianEmail?: string;
  message?: string;
  website?: string; // honeypot
  formLoadedAt?: number;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          error:
            "Too many requests. Please wait a few minutes or message us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // 1. Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // 2. Basic timing check against instant bot submissions
    if (
      typeof body.formLoadedAt === "number" &&
      body.formLoadedAt > 0 &&
      Date.now() - body.formLoadedAt < 1500
    ) {
      return NextResponse.json(
        { error: "Submission was too fast. Please try again." },
        { status: 400 }
      );
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const grade = (body.grade ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const preferredTime = (body.preferredTime ?? "").trim();
    const timeZone = (body.timeZone ?? "").trim();
    const isUnder18 = Boolean(body.isUnder18);
    const guardianEmail = (body.guardianEmail ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please provide a valid name (2–120 characters)." },
        { status: 400 }
      );
    }
    if (!emailRegex.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (
      !grade ||
      grade.length > 120 ||
      !subject ||
      subject.length > 120 ||
      !preferredTime ||
      preferredTime.length > 160 ||
      !timeZone ||
      timeZone.length > 120
    ) {
      return NextResponse.json(
        { error: "Please complete all required class details." },
        { status: 400 }
      );
    }
    if (
      isUnder18 &&
      (!emailRegex.test(guardianEmail) || guardianEmail.length > 160)
    ) {
      return NextResponse.json(
        {
          error:
            "A valid parent or guardian email is required for students under 18.",
        },
        { status: 400 }
      );
    }
    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please include a message between 10 and 3000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please add RESEND_API_KEY to environment variables.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "Zaki Tutoring <onboarding@resend.dev>";
    const toAddress = process.env.RESEND_TO_EMAIL || siteConfig.brand.email;

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #141517; max-width: 600px;">
        <h2 style="color: #141517; margin-bottom: 12px;">New Tutoring Inquiry — ${escapeHtml(siteConfig.brand.name)}</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Grade / Class:</td><td>${escapeHtml(grade)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Subject:</td><td>${escapeHtml(subject)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Preferred Time:</td><td>${escapeHtml(preferredTime)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Time Zone:</td><td>${escapeHtml(timeZone)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Under 18:</td><td>${isUnder18 ? "Yes" : "No"}</td></tr>
          ${
            isUnder18
              ? `<tr><td style="padding: 6px 0; font-weight: bold;">Parent / Guardian Email:</td><td>${escapeHtml(guardianEmail)}</td></tr>`
              : ""
          }
        </table>
        <div style="padding: 12px 16px; background: #f8f9f7; border: 1px solid #e5e7eb; border-radius: 8px;">
          <p style="margin: 0 0 6px; font-weight: bold;">Message:</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `[Zaki Tutoring] ${subject} — ${name} (${grade})`,
      html: htmlBody,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          error:
            error.message ||
            "Failed to send email. Please try again or use WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateBucket>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateLimitStore.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (bucket.count >= MAX_REQUESTS) {
    return true;
  }
  bucket.count += 1;
  return false;
}

function sanitizeText(value: unknown, maxLen = 1500): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many enquiry submissions from your connection. Please wait 15 minutes or contact us via WhatsApp or phone.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot spam trap
    if (typeof body.websiteUrl === "string" && body.websiteUrl.trim().length > 0) {
      return NextResponse.json(
        { ok: false, message: "Spam filter triggered." },
        { status: 400 }
      );
    }

    const fullName = sanitizeText(body.fullName, 120);
    const companyName = sanitizeText(body.companyName, 160);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const industry = sanitizeText(body.industry, 100);
    const requiredService = sanitizeText(body.requiredService, 180);
    const projectLocation = sanitizeText(body.projectLocation, 160);
    const message = sanitizeText(body.message, 2000);
    const consent = Boolean(body.consent);
    const sourceForm = sanitizeText(body.sourceForm, 30) || "quote";

    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = "Full name is required.";
    if (companyName.length < 2) errors.companyName = "Company name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "A valid business email address is required.";
    }
    if (phone.replace(/[^\d+]/g, "").length < 7) {
      errors.phone = "A valid phone number is required.";
    }
    if (projectLocation.length < 2) {
      errors.projectLocation = "Project location is required.";
    }
    if (message.length < 15) {
      errors.message = "Please enter at least 15 characters describing your requirement.";
    }
    if (!consent) {
      errors.consent = "Contact consent is required.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please correct the validation errors.",
          errors,
        },
        { status: 422 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || "587");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || "infotechval3@gmail.com";
    const fromEmail = process.env.SMTP_FROM_EMAIL || smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass || !fromEmail) {
      return NextResponse.json(
        {
          ok: true,
          emailDelivered: false,
          integrationStatus: "pending_smtp_configuration",
          message:
            "Enquiry validated on server, but SMTP credentials are not configured in this environment.",
        },
        { status: 202 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Techval Website Enquiries" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Techval ${sourceForm.toUpperCase()}] ${requiredService} — ${companyName}`,
      text: [
        "New Technical Enquiry from www.techval.in",
        "----------------------------------------",
        `Full Name: ${fullName}`,
        `Company: ${companyName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Industry: ${industry}`,
        `Required Service: ${requiredService}`,
        `Project Location: ${projectLocation}`,
        `Source Form: ${sourceForm}`,
        "",
        "Requirement / Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json(
      {
        ok: true,
        emailDelivered: true,
        message: "Enquiry transmitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      {
        ok: false,
        emailDelivered: false,
        message:
          "Unable to deliver email via configured mail server. Please use WhatsApp or direct email.",
      },
      { status: 500 }
    );
  }
}

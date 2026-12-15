import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  contactInfo?: unknown;
  serviceType?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidContact(value: string): boolean {
  if (!value) return false;
  if (value.includes("@")) {
    return EMAIL_PATTERN.test(value);
  }
  return value.replace(/[^\d]/g, "").length >= 8;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions so automated bots do not trigger mail sends.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contactInfo =
    typeof body.contactInfo === "string" ? body.contactInfo.trim() : "";
  const serviceType =
    typeof body.serviceType === "string" && body.serviceType.trim()
      ? body.serviceType.trim()
      : "Prosjektforespørsel";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 160) {
    return NextResponse.json({ error: "Invalid name." }, { status: 400 });
  }
  if (!isValidContact(contactInfo) || contactInfo.length > 160) {
    return NextResponse.json(
      { error: "Invalid contact information." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Project outline must be between 10 and 5000 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable.");
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || "DAKIFLIS <noreply@dakiflis.no>";
  const to = process.env.CONTACT_TO_EMAIL?.trim() || "post@dakiflis.no";
  const cleanName = sanitizeHeader(name);
  const cleanService = sanitizeHeader(serviceType);
  const isEmailContact = EMAIL_PATTERN.test(contactInfo);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141414; max-width: 600px; line-height: 1.55;">
      <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #666666; margin: 0 0 12px;">
        Ny prosjektforespørsel — DAKIFLIS
      </p>
      <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 20px;">
        ${escapeHtml(cleanService)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #e5e5e5; color: #666666; width: 140px; vertical-align: top;">Navn / firma</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #e5e5e5; font-weight: 500;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #e5e5e5; color: #666666; vertical-align: top;">Kontakt</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #e5e5e5; font-weight: 500;">${escapeHtml(contactInfo)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #e5e5e5; color: #666666; vertical-align: top;">Prosjekttype</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #e5e5e5;">${escapeHtml(serviceType)}</td>
        </tr>
      </table>
      <p style="color: #666666; font-size: 13px; margin: 0 0 6px;">Prosjektbeskrivelse:</p>
      <div style="background: #f4f4f3; padding: 14px 16px; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  const text = [
    "Ny prosjektforespørsel — DAKIFLIS",
    `Prosjekttype: ${serviceType}`,
    `Navn / firma: ${name}`,
    `Kontakt: ${contactInfo}`,
    "",
    "Prosjektbeskrivelse:",
    message,
  ].join("\n");

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to,
    ...(isEmailContact ? { replyTo: contactInfo } : {}),
    subject: `Forespørsel (${cleanService}) — ${cleanName}`,
    html,
    text,
  });

  if (error) {
    console.error("Resend delivery failed:", error);
    return NextResponse.json(
      { error: "Unable to send enquiry at the moment." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, id: data?.id });
}

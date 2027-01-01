import { NextResponse } from "next/server";

/**
 * Sends contact form messages through Resend. Needs three environment variables:
 *   RESEND_API_KEY      API key
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend
 *   CONTACT_TO_EMAIL    inbox that receives the messages
 * Until they are set the route answers 503, so visitors are never told that a
 * message was sent when it was not.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const { name, email, message } = (body ?? {}) as Record<string, unknown>;

  if (
    !isText(name, 200) ||
    !isText(email, 200) ||
    !isText(message, 5000) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form: email delivery is not configured.");
    return NextResponse.json({ error: "Email is not configured." }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: email,
      subject: `Website message from ${name.replace(/\s+/g, " ")}`,
      text: `${message}\n\n${name}\n${email}`,
    }),
  }).catch(() => null);

  if (!response?.ok) {
    console.error("Contact form: Resend failed.", response?.status);
    return NextResponse.json({ error: "Could not send." }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}

function isText(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim() !== "" && value.length <= max;
}

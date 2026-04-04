import { NextResponse } from "next/server";

const MAX_MESSAGE_LENGTH = 8000;
const PROVIDER_TIMEOUT_MS = 15000;

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

async function fetchWithTimeout(url: string, options: RequestInit, ms: number) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email, message } = body as Record<string, unknown>;
  const nameStr = typeof name === "string" ? name.trim() : "";
  const emailStr = typeof email === "string" ? email.trim() : "";
  const messageStr = typeof message === "string" ? message.trim() : "";

  if (!nameStr || !emailStr || !messageStr) {
    return NextResponse.json({ error: "Please fill in name, email, and message." }, { status: 400 });
  }

  if (!isValidEmail(emailStr)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (messageStr.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters).` },
      { status: 400 },
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const contactTo = process.env.CONTACT_TO_EMAIL;
  const web3AccessKey = process.env.WEB3FORMS_ACCESS_KEY;

  // 1) Resend (full control; needs API key + recipient)
  if (resendKey && contactTo) {
    const from =
      process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

    const escaped = messageStr
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br/>");

    let res: Response;
    try {
      res = await fetchWithTimeout(
        "https://api.resend.com/emails",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from,
            to: [contactTo],
            reply_to: emailStr,
            subject: `Portfolio contact from ${nameStr}`,
            html: `<p><strong>From:</strong> ${nameStr} &lt;${emailStr}&gt;</p><p>${escaped}</p>`,
          }),
        },
        PROVIDER_TIMEOUT_MS,
      );
    } catch {
      return NextResponse.json(
        {
          code: "EMAIL_NOT_CONFIGURED",
          error: "Email provider timed out. Opening your email app instead.",
        },
        { status: 503 },
      );
    }

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Resend error:", res.status, detail);
      return NextResponse.json(
        { error: "Could not send your message. Please try again later or email me directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  // 2) Web3Forms — free tier, one access key; delivers to the inbox you set on web3forms.com
  if (web3AccessKey) {
    let w3res: Response;
    try {
      w3res = await fetchWithTimeout(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: web3AccessKey,
            subject: `Portfolio contact from ${nameStr}`,
            name: nameStr,
            email: emailStr,
            message: messageStr,
          }),
        },
        PROVIDER_TIMEOUT_MS,
      );
    } catch {
      return NextResponse.json(
        {
          code: "EMAIL_NOT_CONFIGURED",
          error: "Email provider timed out. Opening your email app instead.",
        },
        { status: 503 },
      );
    }

    let w3json: { success?: boolean; message?: string } = {};
    try {
      w3json = (await w3res.json()) as typeof w3json;
    } catch {
      w3json = {};
    }

    if (!w3res.ok || w3json.success !== true) {
      console.error("Web3Forms error:", w3res.status, w3json);
      return NextResponse.json(
        { error: "Could not send your message. Please try again later or email me directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  // 3) Last resort: client opens mailto (visitor must press Send in their mail app)
  return NextResponse.json(
    {
      code: "EMAIL_NOT_CONFIGURED",
      error:
        "Server email is not set up. The site will open your email app instead.",
    },
    { status: 503 },
  );
}

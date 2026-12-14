import { NextResponse } from "next/server";

/*
  Contact form handler. Sends the message to the owner by email through Resend's HTTP API.
  Needs three environment variables in Vercel (never in code or chat):
    RESEND_API_KEY      – from resend.com
    CONTACT_TO_EMAIL    – where messages go
    CONTACT_FROM_EMAIL  – a sender on a domain verified in Resend, e.g. "AIKitFinder <hello@yourdomain>"
  Without them it answers 503, and the form says the message could not be sent.
*/

const TOPICS = new Set(["outdated", "suggest", "autoflow", "partnership", "other"]);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** One line only: these go into the email's subject and headers. */
const line = (v: unknown, max: number) => clean(v, max).replace(/[\r\n]+/g, " ");
const MAX_BODY_BYTES = 8192;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "The message is too long." }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }
  // Spam trap filled: pretend it worked.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = line(body.name, 100);
  const email = line(body.email, 200);
  const topic = TOPICS.has(String(body.topic)) ? String(body.topic) : "other";
  const about = line(body.about, 200);
  const message = clean(body.message, 4000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Add your name, a valid email and a message of at least 10 characters." },
      { status: 400 },
    );
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json(
      { error: "The contact form is not set up yet. Please try again later." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[AIKitFinder] ${topic}${about ? `: ${about}` : ""}`,
      text: `From: ${name} <${email}>\nTopic: ${topic}\nAbout: ${about || "-"}\n\n${message}`,
    }),
  });
  if (!res.ok)
    return NextResponse.json(
      { error: "The message could not be sent. Please try again later." },
      { status: 502 },
    );
  return NextResponse.json({ ok: true });
}

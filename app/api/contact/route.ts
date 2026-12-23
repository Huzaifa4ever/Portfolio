import { NextResponse } from "next/server";

/**
 * Contact form delivery.
 *
 * Talks to Resend over plain HTTP rather than pulling in an SDK: it is one
 * POST, and a dependency that exists to wrap one POST is a dependency that
 * has to be kept patched for no reason.
 *
 * With no key configured this answers 501 and the form falls back to opening
 * the visitor's own mail client with everything already filled in. That way
 * the page is never broken, only less convenient, and it works the moment the
 * key is added without touching the component.
 *
 * To turn on real delivery, set in the host's environment:
 *   RESEND_API_KEY   from resend.com
 *   CONTACT_FROM     a sender on a domain verified with Resend, for example
 *                    "Portfolio <hello@yourdomain.com>". Resend's shared
 *                    onboarding@resend.dev works for testing only.
 *   CONTACT_TO       optional, defaults to the address below.
 */

const FALLBACK_TO = "huzaifaabid0156@gmail.com";

const MAX = { name: 100, email: 200, company: 120, message: 4000 } as const;

/**
 * One IP cannot send more than five in fifteen minutes. In memory on purpose:
 * a portfolio runs one small instance, and the alternative is a database that
 * exists solely to slow down a form nobody is attacking yet. It resets on
 * redeploy, which is an acceptable trade for keeping the stack this short.
 */
const WINDOW_MS = 15 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return recent.length > LIMIT;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Honeypot: a real person never fills a field they cannot see.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const company = clean(body.company, MAX.company);
  const message = clean(body.message, MAX.message);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and message are all needed." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "That email address does not look right." },
      { status: 400 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "That is a few too many in a short time. Try again shortly." },
      { status: 429 }
    );
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) {
    // Not an error the visitor caused, and the form knows what to do with it.
    return NextResponse.json({ error: "unconfigured" }, { status: 501 });
  }

  const text = [
    `From:    ${name} <${email}>`,
    company ? `Company: ${company}` : null,
    "",
    message,
  ]
    .filter((l) => l !== null)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO || FALLBACK_TO],
        // So hitting reply in the mail client answers the sender, not the form.
        reply_to: email,
        subject: `Portfolio enquiry from ${name}${company ? ` (${company})` : ""}`,
        text,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[contact] resend rejected:", res.status, detail);
      return NextResponse.json(
        { error: "The message could not be sent just now." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("[contact] send failed:", err);
    return NextResponse.json(
      { error: "The message could not be sent just now." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

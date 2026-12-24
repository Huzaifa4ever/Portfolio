"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { RxLinkedinLogo } from "react-icons/rx";
import { SiGmail, SiWhatsapp } from "react-icons/si";

/**
 * The contact section, at the end of the work.
 *
 * A form rather than only an address, because someone who has just finished
 * looking at the projects is as close to writing as they will ever be, and
 * making them leave the page to open a mail client is where that stops.
 *
 * The direct channels sit beside it rather than under it: a client who wants
 * to pick up the phone should not have to scroll past a form to find the
 * number, and a form is no use to someone who wants an answer in a minute.
 *
 * Underneath them is what happens after someone presses send. An unanswered
 * form is the thing people expect, so saying plainly how fast a reply comes
 * and what the first one contains is worth more here than more adjectives.
 *
 * If the server has no mail credentials it answers 501 and this falls back to
 * opening the visitor's own mail client with every field already filled in.
 * Nothing the visitor typed is ever lost to a configuration they cannot see.
 */

const MAILTO = "huzaifaabid0156@gmail.com";
const MAX_MESSAGE = 4000;

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "handoff" }
  | { kind: "error"; message: string };

const CHANNELS = [
  {
    name: "WhatsApp",
    detail: "+92 307 1616156",
    note: "Minutes",
    href: "https://wa.me/923071616156",
    icon: SiWhatsapp,
    accent: "text-emerald-400",
    glow: "group-hover:border-emerald-400/60 group-hover:bg-emerald-400/[0.06]",
  },
  {
    name: "Email",
    detail: MAILTO,
    note: "Same day",
    href: `mailto:${MAILTO}`,
    icon: SiGmail,
    accent: "text-rose-300",
    glow: "group-hover:border-rose-300/60 group-hover:bg-rose-300/[0.06]",
  },
  {
    name: "LinkedIn",
    detail: "huzaifa-abid-devops-engineer",
    note: "Roles",
    href: "https://www.linkedin.com/in/huzaifa-abid-devops-engineer/",
    icon: RxLinkedinLogo,
    accent: "text-sky-300",
    glow: "group-hover:border-sky-300/60 group-hover:bg-sky-300/[0.06]",
  },
] as const;

/** What actually happens after send. Concrete beats reassuring. */
const STEPS = [
  {
    n: "01",
    title: "I read it myself",
    body: "No assistant, no form queue. It reaches my inbox and my phone.",
  },
  {
    n: "02",
    title: "You get a real answer",
    body: "Usually the same day: what I would do, roughly what it costs, and what I would need from you.",
  },
  {
    n: "03",
    title: "A call or a meeting",
    body: "10 to 15 minutes to walk your architecture. No charge, and no obligation either way.",
  },
] as const;

const FIELD =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[15px] text-white outline-none transition placeholder:text-gray-500 hover:border-white/20 focus:border-violet-400 focus:bg-white/[0.07] focus:ring-2 focus:ring-violet-500/30";

// Was violet-200/60 at 11px, which on this ground was barely there. Solid
// colour, a step larger, and a little less tracking: a field label has to be
// readable at a glance or the form looks like empty boxes.
const LABEL =
  "mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-violet-100";

export const Contact = () => {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [count, setCount] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const busy = status.kind === "sending";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;

    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
      website: String(data.get("website") || ""),
    };

    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus({ kind: "sent" });
        formRef.current?.reset();
        setCount(0);
        return;
      }

      const body = await res.json().catch(() => ({}));

      // No mail credentials on the server. Hand the visitor their own mail
      // client with the message intact rather than telling them it failed.
      if (res.status === 501 || body?.error === "unconfigured") {
        const subject = payload.subject || `Portfolio enquiry from ${payload.name}`;
        const lines = [`Reply to: ${payload.email}`, "", payload.message];
        window.location.href = `mailto:${MAILTO}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(lines.join("\n"))}`;
        setStatus({ kind: "handoff" });
        return;
      }

      setStatus({
        kind: "error",
        message: body?.error || "Something went wrong. Please try again.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Could not reach the server. Check your connection, or use WhatsApp.",
      });
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          {/* Was 10.5px cyan at 70%, which disappeared. It is a pill now, so
              it reads as a status rather than as faint small print. */}
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
              Available for work
            </span>
          </span>

          <h2
            id="contact-heading"
            className="mx-auto mt-6 max-w-2xl text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.4rem]"
          >
            Tell me what you are running.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-400">
            A short note about the stack and the problem is enough to start. I
            reply to everything, usually the same day.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          {/* direct channels, then what happens next */}
          <div className="flex min-w-0 flex-col gap-3">
            {CHANNELS.map(({ name, detail, note, href, icon: Icon, accent, glow }) => (
              <Link
                key={name}
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className={`group flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.02] p-4 transition ${glow}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/12 bg-black/40">
                  <Icon className={`h-[18px] w-[18px] ${accent}`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14.5px] font-semibold text-white">
                    {name}
                  </span>
                  <span className="block truncate text-[13px] text-gray-400">
                    {detail}
                  </span>
                </span>
                <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10.5px] font-medium uppercase tracking-[0.1em] text-gray-300">
                  {note}
                </span>
              </Link>
            ))}

            <ol className="mt-3 flex flex-col gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.02] p-5">
              <li className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                What happens next
              </li>
              {STEPS.map(({ n, title, body }) => (
                <li key={n} className="flex gap-3.5">
                  <span className="mt-0.5 font-mono text-[12px] tabular-nums text-violet-400/80">
                    {n}
                  </span>
                  <span>
                    <span className="block text-[14px] font-medium text-white">
                      {title}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-gray-400">
                      {body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* the form */}
          <div className="contact-panel relative min-w-0 overflow-hidden rounded-2xl p-6 sm:p-8">
            <form ref={formRef} onSubmit={onSubmit} noValidate className="relative">
              {/* Honeypot. Hidden from sight and from assistive tech, and
                  never focusable, so only a bot ever fills it. */}
              <div aria-hidden className="hidden">
                <label htmlFor="website">Leave this empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={LABEL} htmlFor="name">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Jane Cooper"
                    className={FIELD}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    placeholder="jane@company.com"
                    className={FIELD}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className={LABEL} htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  maxLength={160}
                  placeholder="Moving our API to Kubernetes"
                  className={FIELD}
                />
              </div>

              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <label className={LABEL} htmlFor="message">
                    What do you need
                  </label>
                  <span
                    className={`mb-2 font-mono text-[11px] tabular-nums ${
                      count > MAX_MESSAGE - 200
                        ? "text-amber-300"
                        : "text-gray-500"
                    }`}
                  >
                    {count}/{MAX_MESSAGE}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  maxLength={MAX_MESSAGE}
                  onChange={(e) => setCount(e.currentTarget.value.length)}
                  placeholder="We run a Node API on a single VM and it falls over under load. We want it on Kubernetes without doubling the bill."
                  className={`${FIELD} min-h-[140px] resize-y`}
                />
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={busy}
                  className="button-primary w-full rounded-xl py-3 text-[15px] font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-9"
                >
                  {busy ? "Sending..." : "Send message"}
                </button>

                {/* One live region for every outcome, so a screen reader is
                    told what happened without the focus moving. */}
                <p
                  aria-live="polite"
                  className={`text-[13.5px] ${
                    status.kind === "error"
                      ? "text-rose-300"
                      : status.kind === "sent" || status.kind === "handoff"
                        ? "text-emerald-300"
                        : "text-gray-500"
                  }`}
                >
                  {status.kind === "sent" &&
                    "Sent. I will come back to you shortly, usually the same day."}
                  {status.kind === "handoff" &&
                    "Your mail app is opening with this message ready to send."}
                  {status.kind === "error" && status.message}
                  {status.kind === "idle" &&
                    "Your address is used to reply and nothing else."}
                  {status.kind === "sending" && "Sending your message..."}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

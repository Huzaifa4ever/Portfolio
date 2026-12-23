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
 * If the server has no mail credentials it answers 501 and this falls back to
 * opening the visitor's own mail client with every field already filled in.
 * Nothing the visitor typed is ever lost to a configuration they cannot see.
 */

const MAILTO = "huzaifaabid0156@gmail.com";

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
    note: "Fastest reply",
    href: "https://wa.me/923071616156",
    icon: SiWhatsapp,
    accent: "text-emerald-400",
    ring: "group-hover:border-emerald-400/50",
  },
  {
    name: "Email",
    detail: MAILTO,
    note: "For anything with detail",
    href: `mailto:${MAILTO}`,
    icon: SiGmail,
    accent: "text-rose-300",
    ring: "group-hover:border-rose-300/50",
  },
  {
    name: "LinkedIn",
    detail: "huzaifa-abid-devops-engineer",
    note: "Roles and introductions",
    href: "https://www.linkedin.com/in/huzaifa-abid-devops-engineer/",
    icon: RxLinkedinLogo,
    accent: "text-sky-300",
    ring: "group-hover:border-sky-300/50",
  },
] as const;

const FIELD =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-violet-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/25";

const LABEL =
  "mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-violet-200/60";

export const Contact = () => {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  const busy = status.kind === "sending";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;

    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      company: String(data.get("company") || "").trim(),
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
        return;
      }

      const body = await res.json().catch(() => ({}));

      // No mail credentials on the server. Hand the visitor their own mail
      // client with the message intact rather than telling them it failed.
      if (res.status === 501 || body?.error === "unconfigured") {
        const subject = `Portfolio enquiry from ${payload.name}`;
        const lines = [
          payload.company ? `Company: ${payload.company}` : null,
          `Reply to: ${payload.email}`,
          "",
          payload.message,
        ].filter(Boolean) as string[];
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
        <div className="text-center">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-cyan-300/70">
            Available for work
          </p>
          <h2
            id="contact-heading"
            className="mx-auto mt-4 max-w-2xl text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.4rem]"
          >
            Tell me what you are running.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-400">
            A short note about the stack and the problem is enough to start. I
            reply to everything, usually the same day.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          {/* direct channels */}
          <div className="flex flex-col gap-3">
            {CHANNELS.map(({ name, detail, note, href, icon: Icon, accent, ring }) => (
              <Link
                key={name}
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className={`group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:bg-white/[0.04] ${ring}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-black/40">
                  <Icon className={`h-[18px] w-[18px] ${accent}`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium text-white">
                    {name}
                  </span>
                  <span className="block truncate text-[13px] text-gray-400">
                    {detail}
                  </span>
                </span>
                <span className="hidden shrink-0 text-[10.5px] uppercase tracking-[0.12em] text-violet-300/50 sm:block">
                  {note}
                </span>
              </Link>
            ))}

            <div className="mt-1 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-[13px] leading-relaxed text-gray-400">
                Based in Pakistan, working with clients worldwide, onsite or
                remote. Deployments stay private, so ask and I will walk you
                through the architecture directly.
              </p>
            </div>
          </div>

          {/* the form */}
          <div className="contact-panel relative overflow-hidden rounded-2xl p-6 sm:p-8">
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

              <div className="grid gap-4 sm:grid-cols-2">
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

              <div className="mt-4">
                <label className={LABEL} htmlFor="company">
                  Company <span className="normal-case tracking-normal">(optional)</span>
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={120}
                  placeholder="Where you work"
                  className={FIELD}
                />
              </div>

              <div className="mt-4">
                <label className={LABEL} htmlFor="message">
                  What do you need
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={4000}
                  placeholder="We run a Node API on a single VM and it falls over under load. We want it on Kubernetes without doubling the bill."
                  className={`${FIELD} resize-y min-h-[120px]`}
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="button-primary mt-6 w-full rounded-xl py-3 text-[15px] font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
              >
                {busy ? "Sending..." : "Send message"}
              </button>

              {/* One live region for every outcome, so a screen reader is told
                  what happened without the focus moving out from under it. */}
              <p
                aria-live="polite"
                className={`mt-4 text-[13.5px] ${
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
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

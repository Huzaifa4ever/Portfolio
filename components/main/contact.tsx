"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  RxArrowRight,
  RxChatBubble,
  RxChevronRight,
  RxEnvelopeClosed,
  RxFileText,
  RxLinkedinLogo,
  RxLockClosed,
  RxPencil1,
  RxPerson,
} from "react-icons/rx";
import { SiGmail, SiWhatsapp } from "react-icons/si";

import { CV_HREF } from "@/config";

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
 * Under them is what the work covers and what happens after someone presses
 * send. An unanswered form is the thing people expect, so saying plainly how
 * fast a reply comes and what the first one contains earns more here than
 * another adjective would.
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
    tile: "border-emerald-400/25 bg-emerald-400/[0.07]",
    hover:
      "hover:border-emerald-400/45 hover:shadow-[0_0_28px_-12px_rgba(52,211,153,0.6)]",
  },
  {
    name: "Email",
    detail: MAILTO,
    note: "Same day",
    href: `mailto:${MAILTO}`,
    icon: SiGmail,
    accent: "text-rose-300",
    tile: "border-rose-300/25 bg-rose-300/[0.07]",
    hover:
      "hover:border-rose-300/45 hover:shadow-[0_0_28px_-12px_rgba(253,164,175,0.6)]",
  },
  {
    name: "LinkedIn",
    detail: "huzaifa-abid-devops-engineer",
    note: "Roles",
    href: "https://www.linkedin.com/in/huzaifa-abid-devops-engineer/",
    icon: RxLinkedinLogo,
    accent: "text-sky-300",
    tile: "border-sky-300/25 bg-sky-300/[0.07]",
    hover:
      "hover:border-sky-300/45 hover:shadow-[0_0_28px_-12px_rgba(125,211,252,0.6)]",
  },
  {
    name: "CV",
    detail: "One page, PDF",
    note: "Open",
    href: CV_HREF,
    icon: RxFileText,
    accent: "text-violet-300",
    tile: "border-violet-300/25 bg-violet-300/[0.07]",
    hover:
      "hover:border-violet-300/45 hover:shadow-[0_0_28px_-12px_rgba(196,181,253,0.6)]",
  },
] as const;

/** What the work actually is, so a visitor can see themselves in it. */
const SERVICES = [
  "Cloud migration",
  "Cost reduction",
  "Kubernetes & AKS",
  "CI/CD pipelines",
  "Monitoring & alerting",
  "Infrastructure as code",
] as const;

/** What happens after send. Concrete beats reassuring. */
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
  "w-full rounded-xl border border-white/12 bg-white/[0.04] py-3 pl-11 pr-4 text-[15px] text-white outline-none transition placeholder:text-gray-500 hover:border-white/20 focus:border-violet-400 focus:bg-white/[0.07] focus:ring-2 focus:ring-violet-500/30";

const LABEL =
  "mb-2 block text-[12px] font-semibold uppercase tracking-[0.1em] text-violet-100";

const ICON_IN_FIELD =
  "pointer-events-none absolute left-4 top-1/2 h-[15px] w-[15px] -translate-y-1/2 text-violet-300/60";

/** The four right-angle ticks that frame the panel. */
const Brackets = () => (
  <span aria-hidden>
    {(
      [
        "left-3 top-3 border-l border-t",
        "right-3 top-3 border-r border-t",
        "left-3 bottom-3 border-b border-l",
        "right-3 bottom-3 border-b border-r",
      ] as const
    ).map((pos) => (
      <span
        key={pos}
        className={`pointer-events-none absolute h-4 w-4 border-violet-300/35 ${pos}`}
      />
    ))}
  </span>
);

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
        const subject =
          payload.subject || `Portfolio enquiry from ${payload.name}`;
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
          {/* channels, what the work covers, what happens next */}
          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-3">
              {CHANNELS.map(
                ({ name, detail, note, href, icon: Icon, accent, tile, hover }) => (
                  <Link
                    key={name}
                    href={href}
                    {...(href.startsWith("http") || href.endsWith(".pdf")
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.05] to-transparent p-4 transition ${hover}`}
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${tile}`}
                    >
                      <Icon className={`h-[18px] w-[18px] ${accent}`} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14.5px] font-semibold text-white">
                        {name}
                      </span>
                      <span className="block break-words text-[12.5px] leading-snug text-gray-400 sm:text-[13px]">
                        {detail}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span className="hidden rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10.5px] font-medium uppercase tracking-[0.1em] text-gray-300 sm:inline-block">
                        {note}
                      </span>
                      {/* Slides in on hover, so the card reads as a thing you
                          open rather than a thing you look at. */}
                      <RxChevronRight className="h-4 w-4 -translate-x-1 text-violet-300/0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-violet-300/80" />
                    </span>
                  </Link>
                )
              )}
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.02] p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                What I take on
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {SERVICES.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-violet-400/20 bg-violet-500/[0.08] px-2.5 py-1.5 text-[12.5px] text-violet-100"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <ol className="relative rounded-2xl border border-white/[0.09] bg-white/[0.02] p-5">
              <li className="mb-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                What happens next
              </li>
              {STEPS.map(({ n, title, body }, i) => (
                <li key={n} className="relative flex gap-4 pb-5 last:pb-0">
                  {/* The rail joining the numbers, so three items read as a
                      sequence rather than as three unrelated notes. */}
                  {i < STEPS.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute left-[13px] top-7 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-violet-400/45 to-violet-400/5"
                    />
                  )}
                  <span className="relative z-10 grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full border border-violet-400/35 bg-[#0d0820] font-mono text-[10.5px] tabular-nums text-violet-300">
                    {n}
                  </span>
                  <span className="min-w-0">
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
            <Brackets />

            <div className="relative mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                Send a message
              </p>
              <span className="font-mono text-[11px] text-gray-500">
                Replies from {MAILTO.split("@")[1]}
              </span>
            </div>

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
                  <div className="relative">
                    <RxPerson className={ICON_IN_FIELD} />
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
                </div>
                <div>
                  <label className={LABEL} htmlFor="email">
                    Email
                  </label>
                  <div className="relative">
                    <RxEnvelopeClosed className={ICON_IN_FIELD} />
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
              </div>

              <div className="mt-5">
                <label className={LABEL} htmlFor="subject">
                  Subject
                </label>
                <div className="relative">
                  <RxPencil1 className={ICON_IN_FIELD} />
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    maxLength={160}
                    placeholder="Moving our API to Kubernetes"
                    className={FIELD}
                  />
                </div>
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
                <div className="relative">
                  <RxChatBubble className="pointer-events-none absolute left-4 top-[15px] h-[15px] w-[15px] text-violet-300/60" />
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
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={busy}
                  className="button-primary group inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl py-3 text-[15px] font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-9"
                >
                  {busy ? "Sending..." : "Send message"}
                  {!busy && (
                    <RxArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  )}
                </button>

                {/* One live region for every outcome, so a screen reader is
                    told what happened without the focus moving. */}
                <p
                  aria-live="polite"
                  className={`flex items-center gap-2 text-[13.5px] ${
                    status.kind === "error"
                      ? "text-rose-300"
                      : status.kind === "sent" || status.kind === "handoff"
                        ? "text-emerald-300"
                        : "text-gray-500"
                  }`}
                >
                  {status.kind === "idle" && (
                    <RxLockClosed className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {status.kind === "sent" &&
                      "Sent. I will come back to you shortly, usually the same day."}
                    {status.kind === "handoff" &&
                      "Your mail app is opening with this message ready to send."}
                    {status.kind === "error" && status.message}
                    {status.kind === "idle" &&
                      "Your address is used to reply and nothing else."}
                    {status.kind === "sending" && "Sending your message..."}
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

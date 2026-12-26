"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  RxArrowTopRight,
  RxChevronDown,
  RxFileText,
  RxStarFilled,
} from "react-icons/rx";

import {
  CERTIFICATIONS,
  TRACKS,
  type CertGroup,
  type TrackId,
} from "@/constants/certifications";
import { ISSUER_ICON } from "@/lib/skill-icons";

/** The marks shown in the strip at the foot of the section. */
const ISSUER_STRIP = [
  { name: "Microsoft Learn", src: ISSUER_ICON.azure },
  { name: "LinkedIn Learning", src: ISSUER_ICON.linkedin },
  { name: "Udemy", src: ISSUER_ICON.udemy },
  { name: "Anthropic", src: ISSUER_ICON.anthropic },
  { name: "Google", src: ISSUER_ICON.google },
  { name: "Coursera", src: ISSUER_ICON.coursera },
] as const;

/**
 * Certifications, between the stack and the work.
 *
 * The order is the argument: the stack claims a set of tools, this is the
 * third-party evidence for the claim, and the projects that follow are the
 * evidence that the tools were used. Claim, proof, result.
 *
 * Three cards, then three closed rows. It was twenty cards and a filter,
 * which asked a visitor to read twenty things to learn one. A client hiring
 * a DevOps engineer does not want a reading list; they want to know the work
 * is backed, and then to get on. So the three that carry real weight are
 * shown in full, and the rest are summarised a line at a time and open only
 * if someone actually wants them.
 *
 * Every entry still ends at something checkable: the issuer's own verify page
 * where one exists, the certificate itself where it does not.
 */

const GROUP_TINT: Record<CertGroup, string> = {
  Cloud: "border-sky-400/25 bg-sky-400/[0.07] text-sky-200",
  "CI/CD": "border-amber-400/25 bg-amber-400/[0.07] text-amber-200",
  Kubernetes: "border-blue-400/25 bg-blue-400/[0.07] text-blue-200",
  AI: "border-violet-400/25 bg-violet-400/[0.07] text-violet-200",
  Client: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200",
};

const TRACK_RAIL: Record<TrackId, string> = {
  jenkins: "bg-gradient-to-b from-amber-300/70 to-amber-300/0",
  anthropic: "bg-gradient-to-b from-orange-300/70 to-orange-300/0",
  prompting: "bg-gradient-to-b from-sky-300/70 to-sky-300/0",
};

const isExternal = (href: string) => href.startsWith("http");

/** "11 h 47 m" from the minutes each certificate states. */
const duration = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return [h ? `${h} h` : null, m ? `${m} m` : null].filter(Boolean).join(" ");
};

/** The issuer's mark in its tile, or the group's initial where there is none. */
const IssuerMark = ({
  logo,
  fallback,
  tint,
  size = 40,
}: {
  logo?: string;
  fallback: string;
  tint: string;
  size?: number;
}) => (
  <span
    className={`grid shrink-0 place-items-center rounded-xl border ${tint}`}
    style={{ width: size, height: size }}
  >
    {logo ? (
      <Image
        src={logo}
        alt=""
        width={Math.round(size * 0.5)}
        height={Math.round(size * 0.5)}
        className="opacity-90"
      />
    ) : (
      <span className="font-mono text-[11.5px] font-semibold tracking-tight">
        {fallback}
      </span>
    )}
  </span>
);

const ProofLink = ({
  proof,
  subtle = false,
}: {
  proof: { label: string; href: string };
  subtle?: boolean;
}) => (
  <a
    href={proof.href}
    target="_blank"
    rel="noreferrer noopener"
    className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] transition ${
      subtle
        ? "border-transparent text-gray-500 hover:border-violet-400/40 hover:text-violet-200"
        : "border-white/10 bg-white/[0.04] text-gray-300 hover:border-violet-400/50 hover:text-violet-100"
    }`}
  >
    {isExternal(proof.href) ? (
      <RxArrowTopRight className="h-3.5 w-3.5" />
    ) : (
      <RxFileText className="h-3.5 w-3.5" />
    )}
    {proof.label}
  </a>
);

/**
 * Title tints, one per card.
 *
 * All six titles in one colour made the section read as a single block of
 * text; a different hue per card gives each one an edge of its own. Each
 * starts at white so it still reads as a heading, and lands on the colour of
 * whoever issued it - Azure blue, Udemy purple, Anthropic clay, and gold for
 * the one a client signed.
 */
const ACCENT: Record<string, string> = {
  amber: "from-white via-amber-100 to-amber-400",
  sky: "from-white via-sky-100 to-sky-400",
  fuchsia: "from-white via-fuchsia-100 to-fuchsia-400",
  cyan: "from-white via-cyan-100 to-cyan-400",
  orange: "from-white via-orange-100 to-orange-400",
  emerald: "from-white via-emerald-100 to-emerald-400",
};
const tint = (a?: string) =>
  `bg-gradient-to-br bg-clip-text text-transparent ${
    ACCENT[a ?? ""] ?? "from-white via-violet-200 to-violet-400"
  }`;

export const Certifications = () => {
  const [open, setOpen] = useState<TrackId | null>(null);

  const featured = useMemo(() => CERTIFICATIONS.filter((c) => c.featured), []);
  const byTrack = useMemo(() => {
    const m = new Map<TrackId, typeof CERTIFICATIONS>();
    for (const t of TRACKS) {
      m.set(
        t.id,
        CERTIFICATIONS.filter((c) => c.track === t.id) as typeof CERTIFICATIONS
      );
    }
    return m;
  }, []);

  // Hours of instruction, summed from what the certificates state, shown only
  // for tracks where every entry states them - a partial total would read as
  // the whole and understate the track.
  const totals = useMemo(() => {
    const m = new Map<TrackId, string>();
    for (const t of TRACKS) {
      const items = byTrack.get(t.id) ?? [];
      if (items.length && items.every((c) => c.minutes)) {
        const mins = items.reduce((a, c) => a + (c.minutes ?? 0), 0);
        m.set(t.id, duration(mins));
      }
    }
    return m;
  }, [byTrack]);

  const stats = useMemo(() => {
    // Distinct issuing bodies, taking the part before the separator so
    // "Google · Coursera" counts once. The ChatGPT certificate names no
    // issuer at all, only a code, so it is not counted as one.
    const issuers = new Set(
      CERTIFICATIONS.map((c) => c.issuer.split("·")[0].trim()).filter(
        (n) => !n.startsWith("Certificate")
      )
    );

    const years = CERTIFICATIONS.map((c) => c.date.match(/\d{4}/)?.[0])
      .filter(Boolean)
      .map(Number)
      .sort((a, b) => a - b);

    // Only the entries that state their minutes; the rest print none, and
    // guessing at them would make this number fiction.
    const mins = CERTIFICATIONS.reduce((a, c) => a + (c.minutes ?? 0), 0);

    return [
      { value: String(CERTIFICATIONS.length), label: "Credentials" },
      { value: String(issuers.size), label: "Issuers" },
      { value: `${years[0]}-${years[years.length - 1]}`, label: "Earned" },
      { value: duration(mins), label: "Logged" },
    ];
  }, []);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative w-full overflow-x-clip px-6 py-20"
    >
      <span aria-hidden className="cert-glow" />

      <div className="relative mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/[0.08] px-4 py-1.5">
            <RxStarFilled className="h-3 w-3 text-cyan-300" />
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
              Certifications
            </span>
          </span>
          <h2
            id="certifications-heading"
            className="mx-auto mt-4 max-w-2xl text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.4rem]"
          >
            Backed by more than my word.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-gray-400">
            Three that matter most, and {CERTIFICATIONS.length - featured.length}{" "}
            more behind them. Every one opens its certificate or the
            issuer&apos;s own verification page.
          </p>
        </div>

        {/* Four figures, each computed from the entries rather than typed,
            so they cannot drift when one is added. */}
        <dl className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex items-baseline gap-2">
              <dt className="sr-only">{label}</dt>
              <dd className="font-mono text-[15px] font-semibold tabular-nums text-violet-100">
                {value}
              </dd>
              <span
                aria-hidden
                className="text-[11.5px] uppercase tracking-[0.14em] text-gray-500"
              >
                {label}
              </span>
            </div>
          ))}
        </dl>

        {/* The three that carry real weight. */}
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {featured.map((cert) => (
            <li
              key={cert.title}
              className="cert-card cert-grain group relative flex flex-col overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-b from-[#15102b] via-[#0d0920] to-[#0a0718] p-5 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.9)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/55 hover:shadow-[0_0_38px_-14px_rgba(167,139,250,0.8)]"
            >
              <div className="flex items-start justify-between gap-3">
                <IssuerMark
                  logo={cert.logo}
                  fallback={cert.logoText ?? cert.issuer.slice(0, 2).toUpperCase()}
                  tint={GROUP_TINT[cert.group]}
                  size={42}
                />
                <span
                  className={`rounded-md border px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] ${GROUP_TINT[cert.group]}`}
                >
                  {cert.group}
                </span>
              </div>

              <h3
                className={`mt-4 text-[16px] font-semibold leading-snug ${tint(cert.accent)}`}
              >
                {cert.title}
              </h3>
              <p className="mt-1.5 text-[13px] text-gray-400">{cert.issuer}</p>

              {/* What it actually covers. Three or four words beat a
                  paragraph, and it is the part a client scans for. */}
              {cert.topics && (
                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {cert.topics.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[11.5px] text-gray-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {(cert.meta || cert.minutes) && (
                <p className="mt-3 font-mono text-[11.5px] text-gray-500">
                  {[cert.meta, cert.minutes ? duration(cert.minutes) : null]
                    .filter(Boolean)
                    .join("  ·  ")}
                </p>
              )}

              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="font-mono text-[11.5px] tabular-nums text-gray-500">
                  {cert.date}
                </span>
                <ProofLink proof={cert.proof} />
              </div>
            </li>
          ))}
        </ul>

        {/* The rest, a line each until asked for. */}
        <div className="mt-4 flex flex-col gap-3">
          {TRACKS.map((track) => {
            const items = byTrack.get(track.id) ?? [];
            if (items.length === 0) return null;
            const isOpen = open === track.id;
            const panelId = `track-${track.id}`;

            return (
              <div
                key={track.id}
                className="cert-row cert-grain relative overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-b from-[#120d24] to-[#0a0718] shadow-[0_14px_34px_-26px_rgba(0,0,0,0.9)] transition hover:border-violet-400/35"
              >
                <span
                  aria-hidden
                  className={`cert-rail ${TRACK_RAIL[track.id]}`}
                />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : track.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="relative flex w-full items-center gap-4 p-5 pl-6 text-left"
                >
                  <span className="flex shrink-0 -space-x-2">
                    {track.logos.map((l) => (
                      <IssuerMark
                        key={l}
                        logo={l}
                        fallback=""
                        tint="border-white/12 bg-[#120d24]"
                        size={40}
                      />
                    ))}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                        className={`block text-[15px] font-semibold ${tint(track.accent)}`}
                      >
                      {track.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-relaxed text-gray-400">
                      {track.note}
                    </span>
                  </span>

                  <span className="hidden shrink-0 text-right sm:block">
                    <span className="block text-[12.5px] text-gray-300">
                      {items.length} credentials
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-gray-500">
                      {[track.issuer, totals.get(track.id)]
                        .filter(Boolean)
                        .join("  ·  ")}
                    </span>
                  </span>

                  <RxChevronDown
                    className={`h-4 w-4 shrink-0 text-violet-300/70 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <ul
                    id={panelId}
                    className="border-t border-white/[0.07] bg-black/25 px-6 py-2"
                  >
                    {items.map((cert) => (
                      <li
                        key={cert.title}
                        className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-white/[0.04] py-3 last:border-b-0"
                      >
                        <span className="min-w-0 flex-1 basis-full text-[14px] text-gray-200 sm:basis-0">
                          {cert.title}
                          {(cert.meta || cert.minutes) && (
                            <span className="mt-0.5 block font-mono text-[11.5px] text-gray-500">
                              {[
                                cert.meta,
                                cert.minutes ? duration(cert.minutes) : null,
                              ]
                                .filter(Boolean)
                                .join("  ·  ")}
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 font-mono text-[11.5px] tabular-nums text-gray-500">
                          {cert.date}
                        </span>
                        <ProofLink proof={cert.proof} subtle />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
        {/* Who issued them.

            This was a row of 45% marks beside grey names, which on this
            ground amounted to nothing: the recognition a client gets from
            seeing Microsoft and Google is the entire reason the strip is
            here, and it only works if the marks are legible. Each is a lit
            chip now, over its own pool of light, with a rule above to close
            the section rather than let it trail off. */}
        <div className="relative mt-14">
          <span
            aria-hidden
            className="absolute inset-x-0 -top-2 h-px bg-gradient-to-r from-transparent via-violet-400/35 to-transparent"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-2 h-44 w-[min(90%,720px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(124,95,214,0.16),transparent_70%)] blur-2xl"
          />

          <div className="relative flex flex-col items-center gap-6 pt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-200/80">
              Issued by
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {ISSUER_STRIP.map(({ name, src }) => (
                <li key={name}>
                  <span className="group flex items-center gap-2.5 rounded-xl border border-white/[0.11] bg-gradient-to-b from-white/[0.07] to-white/[0.02] py-2.5 pl-2.5 pr-4 transition duration-300 hover:border-violet-400/45 hover:shadow-[0_0_26px_-10px_rgba(167,139,250,0.8)]">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-black/45">
                      <Image
                        src={src}
                        alt=""
                        width={17}
                        height={17}
                        className="opacity-95"
                      />
                    </span>
                    <span className="text-[13px] font-medium text-gray-200">
                      {name}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

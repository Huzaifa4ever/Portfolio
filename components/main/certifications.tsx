"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RxArrowTopRight, RxChevronDown, RxFileText } from "react-icons/rx";

import {
  CERTIFICATIONS,
  TRACKS,
  type CertGroup,
  type TrackId,
} from "@/constants/certifications";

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

const isExternal = (href: string) => href.startsWith("http");

const ProofLink = ({
  proof,
  subtle = false,
}: {
  proof: { label: string; href: string };
  subtle?: boolean;
}) => (
  <Link
    href={proof.href}
    target="_blank"
    rel="noreferrer noopener"
    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] transition ${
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
  </Link>
);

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

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative w-full px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-cyan-300/70">
            Certifications
          </p>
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

        {/* The three that carry real weight. */}
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {featured.map((cert) => (
            <li
              key={cert.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-br from-white/[0.06] to-transparent p-5 transition hover:border-violet-400/50 hover:shadow-[0_0_34px_-14px_rgba(167,139,250,0.75)]"
            >
              <span
                className={`w-fit rounded-md border px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] ${GROUP_TINT[cert.group]}`}
              >
                {cert.group}
              </span>

              <h3 className="mt-4 text-[16px] font-semibold leading-snug text-white">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-[13px] text-gray-400">{cert.issuer}</p>
              {cert.meta && (
                <p className="mt-3 text-[12.5px] leading-relaxed text-gray-500">
                  {cert.meta}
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
                className="overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.02] transition hover:border-violet-400/30"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : track.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-violet-400/25 bg-violet-500/[0.08] font-mono text-[13px] font-semibold tabular-nums text-violet-200">
                    {items.length}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold text-white">
                      {track.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-relaxed text-gray-400">
                      {track.note}
                    </span>
                  </span>

                  <span className="hidden shrink-0 text-right sm:block">
                    <span className="block text-[12px] text-gray-500">
                      {track.issuer}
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
                    className="border-t border-white/[0.07] px-5 py-2"
                  >
                    {items.map((cert) => (
                      <li
                        key={cert.title}
                        className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-white/[0.04] py-3 last:border-b-0"
                      >
                        <span className="min-w-0 flex-1 basis-full text-[14px] text-gray-200 sm:basis-0">
                          {cert.title}
                          {cert.meta && (
                            <span className="mt-0.5 block text-[12px] text-gray-500">
                              {cert.meta}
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
      </div>
    </section>
  );
};

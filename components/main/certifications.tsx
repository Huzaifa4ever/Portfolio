"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RxArrowTopRight, RxCheck, RxFileText } from "react-icons/rx";

import {
  CERTIFICATIONS,
  CERT_GROUPS,
  type CertGroup,
} from "@/constants/certifications";

/**
 * Certifications, between the stack and the work.
 *
 * The order is the argument: the stack claims a set of tools, this is the
 * third-party evidence for the claim, and the projects that follow are the
 * evidence that the tools were actually used. Claim, proof, result.
 *
 * Twenty of them is too many to read as a flat list, so they are filtered by
 * area and the three strongest are pinned above the filter. The client
 * certificate leads because it is the only one awarded for delivered work
 * rather than for completing a course, which makes it worth more than the
 * rest put together.
 *
 * Every card ends in a link to something checkable: the issuer's own verify
 * page where one exists, the certificate itself where it does not. A
 * credential nobody can check is just a sentence.
 */

type Filter = "All" | CertGroup;

const FILTERS: readonly Filter[] = ["All", ...CERT_GROUPS] as const;

/** Issuer initials, for the tile where a brand mark would otherwise go. */
const monogram = (issuer: string) =>
  issuer
    .replace(/·.*$/, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const GROUP_TINT: Record<CertGroup, string> = {
  Cloud: "border-sky-400/25 bg-sky-400/[0.07] text-sky-200",
  "CI/CD": "border-amber-400/25 bg-amber-400/[0.07] text-amber-200",
  Kubernetes: "border-blue-400/25 bg-blue-400/[0.07] text-blue-200",
  AI: "border-violet-400/25 bg-violet-400/[0.07] text-violet-200",
  Client: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200",
};

const isExternal = (href: string) => href.startsWith("http");

const CertCard = ({
  cert,
  featured = false,
}: {
  cert: (typeof CERTIFICATIONS)[number];
  featured?: boolean;
}) => (
  <li
    className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-gradient-to-br from-white/[0.05] to-transparent p-5 transition hover:border-violet-400/40 hover:shadow-[0_0_34px_-14px_rgba(167,139,250,0.75)] ${
      featured ? "border-violet-400/25" : "border-white/[0.09]"
    }`}
  >
    <div className="flex items-start gap-3.5">
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border font-mono text-[12.5px] font-semibold ${GROUP_TINT[cert.group]}`}
      >
        {monogram(cert.issuer)}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold leading-snug text-white">
          {cert.title}
        </h3>
        <p className="mt-1 text-[13px] text-gray-400">{cert.issuer}</p>
      </div>
      <span
        className={`shrink-0 rounded-md border px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] ${GROUP_TINT[cert.group]}`}
      >
        {cert.group}
      </span>
    </div>

    {cert.meta && (
      <p className="mt-3.5 text-[12.5px] leading-relaxed text-gray-500">
        {cert.meta}
      </p>
    )}

    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
      <span className="font-mono text-[11.5px] tabular-nums text-gray-500">
        {cert.date}
      </span>
      <Link
        href={cert.proof.href}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[12px] text-gray-300 transition hover:border-violet-400/50 hover:text-violet-100"
      >
        {isExternal(cert.proof.href) ? (
          <RxArrowTopRight className="h-3.5 w-3.5" />
        ) : (
          <RxFileText className="h-3.5 w-3.5" />
        )}
        {cert.proof.label}
      </Link>
    </div>
  </li>
);

export const Certifications = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const featured = useMemo(() => CERTIFICATIONS.filter((c) => c.featured), []);
  const rest = useMemo(() => CERTIFICATIONS.filter((c) => !c.featured), []);

  const shown = useMemo(
    () => (filter === "All" ? rest : rest.filter((c) => c.group === filter)),
    [filter, rest]
  );

  const counts = useMemo(() => {
    const m = new Map<Filter, number>([["All", rest.length]]);
    for (const g of CERT_GROUPS) {
      m.set(g, rest.filter((c) => c.group === g).length);
    }
    return m;
  }, [rest]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative w-full px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/[0.08] px-3.5 py-1.5">
            <RxCheck className="h-3.5 w-3.5 text-violet-300" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-200">
              {CERTIFICATIONS.length} credentials
            </span>
          </span>

          <h2
            id="certifications-heading"
            className="mx-auto mt-6 max-w-2xl text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.4rem]"
          >
            Certified, and{" "}
            <span className="text-gray-500">checkable.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-400">
            Every one links to the issuer&apos;s own verification page, or to
            the certificate itself. Nothing here is a claim you have to take on
            trust.
          </p>
        </div>

        {/* the three that carry the most weight */}
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {featured.map((cert) => (
            <CertCard key={cert.title} cert={cert} featured />
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => {
            const n = counts.get(f) ?? 0;
            if (n === 0) return null;
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={on}
                className={`rounded-full border px-4 py-2 text-[12.5px] transition ${
                  on
                    ? "border-violet-400/70 bg-violet-500/20 text-violet-50"
                    : "border-white/10 bg-white/[0.02] text-gray-400 hover:border-violet-400/40 hover:text-gray-200"
                }`}
              >
                {f}
                <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-60">
                  {n}
                </span>
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </ul>
      </div>
    </section>
  );
};

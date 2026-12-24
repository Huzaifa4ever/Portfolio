"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState, type PropsWithChildren } from "react";

type ProjectCardProps = {
  images: readonly string[];
  title: string;
  description: string;
  /** Omit for client work that has no public URL. */
  link?: string;
};

const CARD_CLASS =
  "relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] flex-1";

/**
 * Most of this work is deployed privately for clients, so a card usually has
 * nowhere to point. Wrapping it in an anchor anyway would give every project
 * the hover and the pointer of something clickable and then do nothing, which
 * is worse than a panel that never claimed to be a link.
 */
const CardShell = ({ link, children }: PropsWithChildren<{ link?: string }>) =>
  link ? (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className={`${CARD_CLASS} transition hover:border-[#7042f8]`}
    >
      {children}
    </Link>
  ) : (
    <div className={CARD_CLASS}>{children}</div>
  );

/**
 * A project shows a summary card first and its real screens behind it.
 *
 * One screenshot cannot carry a system of several screens, and stacking them
 * all down the page would bury the other projects. A slider keeps the card the
 * same height whatever is in it.
 *
 * Every slide is rendered and the inactive ones faded out, rather than swapping
 * a single `src`, so the browser has the next image decoded before anyone
 * presses the arrow and paging does not flash.
 *
 * Faded rather than `hidden`, which is the part that was wrong: a lazy image
 * inside display:none is never in the viewport, so the browser declines to
 * fetch it and the preloading this is built around never happened - the first
 * press of the arrow showed an empty frame while the image was still being
 * requested. At zero opacity they are laid out, so they load with the card and
 * the swap is instant. Only the first is `priority`; the rest stay lazy, so a
 * card still costs nothing until it is scrolled to.
 */
export const ProjectCard = ({
  images,
  title,
  description,
  link,
}: ProjectCardProps) => {
  const [index, setIndex] = useState(0);
  const count = images.length;

  // Wraps in both directions, so neither arrow is ever a dead control.
  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + count) % count),
    [count],
  );

  return (
    <CardShell link={link}>
      {/* A fixed frame, because the slides are not all one shape: the summary
          cards are 16:10 and the screenshots run to 1.91, so letting each set
          its own height made the whole card grow and shrink as you paged, and
          everything below it jumped with it. The frame holds 16:9 and the
          images sit inside it; any letterboxing lands on the card's own dark
          ground and is invisible. */}
      <div className="relative aspect-[16/9] w-full bg-[#0a0718]">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={
              count > 1 ? `${title}, screen ${i + 1} of ${count}` : title
            }
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            priority={i === 0}
            aria-hidden={i !== index}
            className={`object-contain transition-opacity duration-200 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        ))}

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous screen"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition hover:border-violet-400/70 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden>
                <path
                  d="M15 5l-7 7 7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Next screen"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition hover:border-violet-400/70 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden>
                <path
                  d="M9 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Dots say how far through you are; the count says how much is
                left, which a row of dots alone does not. */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-0.5">
              {/* The dot is the mark; the button around it is the target. At
                  6px square these were effectively untappable on a phone, so
                  each one now carries a 36px grid cell and paints the dot
                  inside it. Nothing looks different. */}
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Go to screen ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className="grid h-9 w-6 place-items-center"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all ${
                      i === index
                        ? "w-5 bg-violet-300"
                        : "w-1.5 bg-white/35"
                    }`}
                  />
                </button>
              ))}
            </div>

            <span className="absolute right-2 top-2 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[10.5px] tabular-nums text-violet-100 backdrop-blur-sm">
              {index + 1}/{count}
            </span>
          </>
        )}
      </div>

      <div className="relative p-4">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-gray-300">{description}</p>
      </div>
    </CardShell>
  );
};

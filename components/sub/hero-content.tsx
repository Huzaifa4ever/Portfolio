"use client";

import { RxArrowRight, RxDownload } from "react-icons/rx";

import { StackOrbit } from "@/components/sub/stack-orbit";
import { CV_HREF } from "@/config";

export const HeroContent = () => {
  return (
    <div
      /* Stacks below lg. Side by side at every width put the orbit through
         the headline on a phone, and px-20 left a 375px screen only 215px of
         text column, which is why the heading broke one word to a line. */
      className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0 px-6 sm:px-10 lg:px-20 mt-32 lg:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <div className="enter-up">
          <span className="id-status">
            <span className="id-dot" aria-hidden="true" />
            Available for work
          </span>
        </div>

        {/* The name carries the display weight - on a portfolio it is the one
            thing that must not be missable - with the role under it as a
            tracked label, the typographic convention for a credential rather
            than a sentence. */}
        <div
          className="enter-left flex flex-col gap-3.5 mt-1"
          style={{ animationDelay: "40ms" }}
        >
          <p className="id-name text-[2.5rem] sm:text-[3.1rem] lg:text-[3.5rem]">
            Huzaifa Abid
          </p>
          <span className="id-role">
            <span className="id-rule" aria-hidden="true" />
            DevOps &amp; Cloud Engineer
          </span>
        </div>

        {/* The real <h1>. It used to be the 13px badge above, which left the
            page announcing itself to search engines in the smallest text on
            it while the actual headline was an unlabelled <span>. */}
        <h1
          style={{ animationDelay: "90ms" }}
          className="enter-left mt-4 text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.12] tracking-tight text-white/90 max-w-[600px]"
        >
          Your app online 24/7 -{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            costing you less
          </span>{" "}
          every month.
        </h1>

        <p
          style={{ animationDelay: "140ms" }}
          className="enter-left text-lg text-gray-400 my-5 max-w-[600px]"
        >
          I get your application onto the cloud properly, cut what you pay to
          run it, and keep it up - so infrastructure stops being something you
          think about.
        </p>

        <div
          className="enter-left flex flex-wrap items-center gap-4"
          style={{ animationDelay: "190ms" }}
        >
          {/* First in the row as well as first in weight. Reading order and
              visual order now agree, and on a phone, where these stack, the
              one that matters is the one under your thumb. */}
          {/* The glow is a sibling, not a child: the face clips its own
              contents now, which is what keeps the hover sheen from sliding
              out and washing across the button next to it. */}
          <span className="relative inline-flex">
            <span className="cta-glow" aria-hidden />
            <a
              href="#contact"
              aria-label="Contact me"
              className="cta-primary group flex h-12 w-[200px] cursor-pointer items-center justify-center gap-2 rounded-lg text-[15px] font-semibold tracking-[0.01em] text-white"
            >
              <span className="cta-gloss" aria-hidden />
              <span>Contact me</span>
              <RxArrowRight
                aria-hidden
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </a>
          </span>
          {/* Secondary. Unchanged but for the height, which only exists so
              the two sit on the same baseline. */}
          <a
            href="#projects"
            className="button-primary flex h-12 w-[200px] cursor-pointer items-center justify-center rounded-lg text-white"
          >
            See my work
          </a>
        </div>

        {/* Deliberately a link and not a third button: anyone after the CV is
            already looking for it, and a third filled rectangle here would
            compete with the one thing on this screen that has to win. */}
        <div className="enter-left mt-1" style={{ animationDelay: "240ms" }}>
          <a
            href={CV_HREF}
            target="_blank"
            rel="noreferrer noopener"
            className="group -my-3 inline-flex items-center gap-2 py-3 text-[14px] text-gray-400 transition-colors hover:text-violet-200"
          >
            <RxDownload
              aria-hidden
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            />
            <span className="underline-offset-4 group-hover:underline">
              Download CV
            </span>
            <span className="text-[12.5px] text-gray-500">One page, PDF</span>
          </a>
        </div>
      </div>

      {/* Capped once it is stacked, so the orbit stays a companion to the
          copy rather than a second full-height screen to scroll past. */}
      <div
        className="enter-right w-full max-w-[380px] lg:max-w-none h-full flex justify-center items-center"
        style={{ animationDelay: "120ms" }}
      >
        <StackOrbit />
      </div>
    </div>
  );
};

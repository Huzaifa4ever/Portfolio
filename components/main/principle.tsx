"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

/**
 * The operating principle, set as a statement band between the hero and the
 * stack.
 *
 * Placed there on purpose: it reads as the reason the stack looks the way it
 * does. Principle first, then the tools that serve it. Set large enough that
 * a visitor who scrolls past everything else still reads this one line, which
 * is the point of putting it on the page at all.
 */
export const Principle = () => {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "-80px" });

  return (
    <section
      ref={ref}
      aria-label="Operating principle"
      className="relative flex w-full justify-center px-6 py-16"
    >
      <motion.figure
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="hud relative w-full max-w-4xl px-8 py-12 text-center sm:px-14"
      >
        <figcaption className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-cyan-300/70">
          Operating principle
        </figcaption>

        <blockquote className="mt-5 text-[1.6rem] font-semibold leading-[1.25] tracking-tight text-white sm:text-[2.1rem] lg:text-[2.5rem]">
          Think about failure{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
            before failure happens
          </span>
          .
        </blockquote>

        <div
          aria-hidden
          className="mx-auto mt-7 h-px w-24 bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
        />
      </motion.figure>
    </section>
  );
};

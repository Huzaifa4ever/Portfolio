"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { StackOrbit } from "@/components/sub/stack-orbit";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      /* Stacks below lg. Side by side at every width put the orbit through
         the headline on a phone, and px-20 left a 375px screen only 215px of
         text column, which is why the heading broke one word to a line. */
      className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0 px-6 sm:px-10 lg:px-20 mt-32 lg:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            DevOps &amp; Cloud Engineer · Available for work
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-6xl text-bold text-white max-w-[600px] w-auto h-auto"
        >
          <span>
            Your app online 24/7 —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              costing you less
            </span>{" "}
            every month.
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 my-5 max-w-[600px]"
        >
          I&apos;m Huzaifa. I get your application onto the cloud properly, cut
          what you pay to run it, and keep it up — so infrastructure stops being
          something you think about.
        </motion.p>

        <motion.a
          variants={slideInFromLeft(1)}
          href="#projects"
          className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px]"
        >
          See my work
        </motion.a>
      </div>

      {/* Capped once it is stacked, so the orbit stays a companion to the
          copy rather than a second full-height screen to scroll past. */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full max-w-[380px] lg:max-w-none h-full flex justify-center items-center"
      >
        <StackOrbit />
      </motion.div>
    </motion.div>
  );
};

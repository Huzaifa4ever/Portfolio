"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  /** What the caption prints when the full name will not fit. */
  short?: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
  short,
  width,
  height,
  index,
}: SkillDataProviderProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const animationDelay = 0.1;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * animationDelay }}
    >
      {/* A plate under each mark, so the logos sit on a surface inside their
          panel rather than floating on the panel's own fill. The marks are
          pre-normalised by ink, so one plate size genuinely suits all of them.
          tabIndex so the name is reachable by keyboard, not just by mouse. */}
      {/* The name is printed, not only in the tooltip. A wall of marks only
          works for someone who already recognises every one of them, which is
          not the person this page has to convince. */}
      <span className="flex w-full flex-col items-center gap-1.5">
        <span
          className="stack-tile grid aspect-square w-full max-w-[50px] place-items-center rounded-xl border border-white/[0.11]"
          tabIndex={0}
        >
          <Image
            src={`/skills/${src}`}
            width={width}
            height={height}
            alt={name}
            className="h-auto w-auto max-h-[28px] max-w-[28px]"
          />
        </span>
        <span className="line-clamp-2 min-h-[1.9rem] w-full break-words text-center text-[9.5px] leading-tight text-gray-400">
          {short ?? name}
        </span>
      </span>
    </motion.div>
  );
};

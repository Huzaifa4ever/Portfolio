"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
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
      <span
        className="stack-tile tip tip-below grid h-[52px] w-[52px] place-items-center rounded-xl border border-white/[0.11]"
        data-tip={name}
        tabIndex={0}
      >
        <Image
          src={`/skills/${src}`}
          width={width}
          height={height}
          alt={name}
          className="h-auto w-auto max-h-[30px] max-w-[30px]"
        />
      </span>
    </motion.div>
  );
};

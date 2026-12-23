"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

type SkillChipProps = {
  name: string;
  index: number;
};

/**
 * A tool set as type instead of a mark.
 *
 * Not every vendor publishes a logo into the open icon sets, and inventing
 * one from a web search puts an approximation of somebody's trademark on a
 * page shown to paying clients. A named chip says the same thing honestly and
 * reads as a deliberate part of the row rather than a gap in it.
 *
 * Sized to the optical weight of the icon tiles beside it so the row keeps
 * its rhythm.
 */
export const SkillChip = ({ name, index }: SkillChipProps) => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: index * 0.1 }}
    >
      <span
        className="tip tip-below grid h-[58px] place-items-center rounded-2xl border border-violet-400/25 bg-[#140f2c]/80 px-5 text-[15px] font-medium tracking-tight text-violet-100 backdrop-blur-sm"
        data-tip={name}
        tabIndex={0}
      >
        {name}
      </span>
    </motion.div>
  );
};

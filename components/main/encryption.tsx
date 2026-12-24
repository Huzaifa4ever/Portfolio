"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { LazyVideo } from "@/components/sub/lazy-video";
import { slideInFromTop } from "@/lib/motion";

/**
 * Performance and security.
 *
 * The layout is two different things on purpose. From md up it is the
 * original composition: a full-height stage with the heading pinned to the
 * top, the padlock floating at the centre and the line pinned to the floor,
 * which only reads as composed when there is room between them.
 *
 * On a phone there is no such room. Holding that arrangement left 316px of
 * empty sky between the padlock and the line - 39% of the section saying
 * nothing - so below md the same three pieces are simply a stacked column
 * with real spacing. The video stays absolute either way, behind both.
 */
export const Encryption = () => {
  return (
    <div className="relative -z-20 flex w-full flex-col items-center justify-center gap-7 py-16 md:h-full md:min-h-screen md:flex-row md:gap-0 md:py-0">
      <motion.div
        variants={slideInFromTop}
        className="px-6 text-center text-[26px] font-medium text-gray-200 sm:text-[32px] md:absolute md:top-0 md:z-[5] md:w-full md:px-0 md:text-[40px]"
      >
        Performance{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          &
        </span>{" "}
        security.
      </motion.div>

      <div className="z-[20] flex h-auto w-auto flex-col items-center justify-center md:absolute md:translate-y-[-50px]">
        <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
          <Image
            src="/lock-top.png"
            alt="Lock top"
            width={50}
            height={50}
            className="translate-y-5 transition-all duration-200 group-hover:translate-y-11"
          />
          <Image
            src="/lock-main.png"
            alt="Lock main"
            width={70}
            height={70}
            className="z-10"
          />
        </div>

        <div className="Welcome-box px-[15px] py-[4px] z-[20] border my-[20px] border-[#7042F88B] opacity-[0.9]">
          <span className="Welcome-text text-[12px]">Encryption</span>
        </div>
      </div>

      <div className="z-[20] px-6 md:absolute md:bottom-[10px] md:px-[5px]">
        <div className="cursive text-center text-[17px] font-medium text-gray-300 sm:text-[20px]">
          Secure your data with end-to-end encryption.
        </div>
      </div>

      <LazyVideo
        src="/videos/encryption-bg.webm"
        className="w-full flex items-start justify-center absolute"
      />
    </div>
  );
};

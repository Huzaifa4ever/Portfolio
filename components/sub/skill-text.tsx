"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";

export const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <div className="enter-up Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]">
        <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <span className="Welcome-text text-[13px]">
          What I build and run with
        </span>
      </div>

      <h2
        className="enter-left text-[30px] text-white font-medium mt-[10px] text-center mb-[15px]"
        style={{ animationDelay: "60ms" }}
      >
        The stack I keep production on.
      </h2>

      <div
        className="enter-right cursive text-[20px] text-gray-200 mb-10 mt-[10px] text-center"
        style={{ animationDelay: "60ms" }}
      >
        Deployed properly, automated, and watched around the clock.
      </div>
    </div>
  );
};

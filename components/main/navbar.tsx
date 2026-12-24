'use client';
import { useState } from "react";
import Link from "next/link";

import { LogoMark } from "@/components/sub/logo-mark";
import { NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name */}
        <Link
          href="#about-me"
          className="flex items-center"
        >
          <LogoMark size={44} className="cursor-pointer select-none" />
          {/* Two-line lockup. The old single line used `md:selffont-bold`,
              which is not a Tailwind class - `self` and `font-bold` had run
              together - so the name had never actually rendered bold. */}
          <div className="hidden md:flex flex-col ml-3 leading-tight">
            <span className="text-[15px] font-semibold tracking-tight text-white">
              Huzaifa Abid
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.18em] text-violet-300/75">
              DevOps &amp; Cloud Engineer
            </span>
          </div>
        </Link>

        {/* Web Navbar */}
        <div className="hidden md:flex w-[500px] h-full flex-row items-center justify-between md:mr-20">
          <div className="flex items-center justify-between w-full h-auto border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.37)] mr-[15px] px-[20px] py-[10px] rounded-full text-gray-200">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="-my-2 cursor-pointer py-2 transition hover:text-[rgb(112,66,248)]"
              >
                {link.title}
              </Link>
            ))}

            {/* The one action on the page, so it is a chip rather than a
                fourth plain link. -my-1 keeps the pill the same height. */}
            <Link
              href="#contact"
              className="-my-1.5 cursor-pointer rounded-full border border-[rgba(112,66,248,0.55)] bg-[rgba(112,66,248,0.18)] px-4 py-1.5 text-violet-100 transition hover:border-[rgba(112,66,248,0.9)] hover:bg-[rgba(112,66,248,0.34)]"
            >
              Contact me
            </Link>
          </div>
        </div>

        {/* Social Icons (Web) */}
        <div className="hidden md:flex flex-row gap-5">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              key={name}
              aria-label={name}
              className="-m-2 p-2"
            >
              <Icon className="h-6 w-6 text-white" />
            </Link>
          ))}
        </div>

        {/* Hamburger Menu */}
        <button
          className="grid h-11 w-11 place-items-center rounded-lg text-4xl text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014] p-5 flex flex-col items-center text-gray-300 md:hidden">
          {/* Links */}
          <div className="flex flex-col items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer px-6 py-2.5 text-center transition hover:text-[rgb(112,66,248)]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <Link
              href="#contact"
              className="cursor-pointer rounded-full border border-[rgba(112,66,248,0.55)] bg-[rgba(112,66,248,0.18)] px-4 py-1.5 text-center text-violet-100 transition hover:bg-[rgba(112,66,248,0.34)]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact me
            </Link>
          </div>

          {/* Social Icons. The anchor was the glyph and nothing else, so the
              target was 24px on the one layout that is always touched. */}
          <div className="mt-6 flex justify-center gap-3">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
                aria-label={name}
                onClick={() => setIsMobileMenuOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-lg"
              >
                <Icon className="h-7 w-7 text-white" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
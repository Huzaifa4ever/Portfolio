import Link from "next/link";

import { LogoMark } from "@/components/sub/logo-mark";
import { FOOTER_DATA, SOCIALS } from "@/constants";

/**
 * The footer, anchored by the name set oversized across the bottom.
 *
 * It deliberately carries no address or number. The contact section sits
 * directly above it with both, plus a form, and repeating them here would be
 * the same information twice within one screen.
 *
 * The wordmark is decorative, so it is aria-hidden: a screen reader already
 * has the name from the identity block above it and does not need it a second
 * time.
 */
export const Footer = () => {
  // Shown as a range from the year the site went up, so it never reads as
  // stale the moment the calendar turns over. The max() keeps the second year
  // ahead of the first today and still correct in any later year.
  const SINCE = 2026;
  const year = Math.max(new Date().getFullYear(), SINCE + 1);
  const copyrightYears = `${SINCE}-${String(year).slice(2)}`;

  return (
    <footer
      className="relative w-full overflow-hidden border-t border-[#201739] bg-[#06040f] text-gray-200"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* identity */}
          <div className="flex max-w-xs flex-col gap-5">
            <div className="flex items-center gap-3">
              <LogoMark size={40} />
              <div className="flex flex-col leading-tight">
                <span className="text-[15px] font-semibold tracking-tight text-white">
                  Huzaifa Abid
                </span>
                <span className="text-[9.5px] uppercase tracking-[0.18em] text-violet-300/75">
                  DevOps &amp; Cloud Engineer
                </span>
              </div>
            </div>


            <div className="flex items-center gap-3">
              {SOCIALS.map(({ name, icon: Icon, link }) => (
                <Link
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={name}
                  className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-300 transition hover:border-violet-400/50 hover:text-violet-200"
                >
                  <Icon />
                </Link>
              ))}
            </div>
          </div>

          {/* link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            {FOOTER_DATA.map((column) => (
              <div key={column.title} className="flex flex-col gap-1">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-violet-100">
                  {column.title}
                </h3>
                {column.data.map(({ name, link }) => {
                  const external = link.startsWith("http");
                  return (
                    <Link
                      key={`${column.title}-${name}`}
                      href={link}
                      {...(external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                      className="flex min-h-[44px] w-fit items-center py-2 text-[14.5px] text-gray-400 transition hover:text-violet-200"
                    >
                      {name}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* The name, oversized. Clamped so it fills the width at any size
            without ever forcing the page to scroll sideways. */}
        <div aria-hidden className="pointer-events-none mt-16 select-none text-center">
          <span className="block font-[family-name:var(--font-display)] font-bold text-[#8b5cf6] leading-[0.85] tracking-[0.18em] [font-size:clamp(2.6rem,13vw,10rem)]">
            HUZAIFA
          </span>
        </div>

      </div>

      {/* Last, and above the content, so the shaft crosses the wordmark
          instead of hiding behind it. The link columns sit top-left, well
          clear of it, so nothing that has to be read is washed out. */}
      <div aria-hidden className="footer-light z-20">
        <span className="footer-beam" />
      </div>

      {/* Above the light rather than below it, which is what makes the glass
          worth having: backdrop-blur frosts whatever is painted behind it, so
          sitting at z-30 means it frosts the glow instead of a flat colour.
          Same treatment as the navbar, so the page is bracketed by the two. */}
      <div className="relative z-30 mx-auto w-full max-w-6xl px-6 pb-8 pt-6">
        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/[0.09] bg-[#03001427] px-6 py-4 shadow-lg shadow-[#2A0E61]/40 backdrop-blur-md sm:flex-row">
          <p className="text-[13px] text-gray-400">
            &copy; {copyrightYears} Huzaifa Abid. All rights reserved.
          </p>
          <p className="text-[12.5px] text-gray-300/85">
            Built and deployed by me.
          </p>
        </div>
      </div>
    </footer>
  );
};

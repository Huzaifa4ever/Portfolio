"use client";

import Image from "next/image";

import { SKILL_ICON } from "@/lib/skill-icons";

/**
 * The hero graphic: the tools I run production on, in orbit.
 *
 * This replaces the template's illustration, which showed React, TypeScript,
 * CSS and Firebase — a frontend stack, and the wrong claim to put next to a
 * DevOps headline. The rings are plain SVG circles and the tiles are absolutely
 * positioned with a rotate/translate/counter-rotate transform, so each one
 * sits on its own ring and still hangs level rather than tipping as it goes
 * round.
 *
 * The rotation is CSS on the ring wrappers only, which the compositor can
 * handle on its own thread; nothing here runs JavaScript per frame. The whole
 * thing stops under `prefers-reduced-motion` (see globals.css).
 */

const RINGS = [
  {
    /** Radius as a percentage of the box. */
    radius: 21,
    duration: "52s",
    direction: "normal",
    tiles: [
      { name: "Docker", src: SKILL_ICON.docker },
      { name: "Kubernetes", src: SKILL_ICON.kubernetes },
      { name: "Linux", src: SKILL_ICON.linux },
    ],
  },
  {
    radius: 32,
    duration: "74s",
    direction: "reverse",
    tiles: [
      { name: "Amazon Web Services", src: SKILL_ICON.aws },
      { name: "Microsoft Azure", src: SKILL_ICON.azure },
      { name: "Terraform", src: SKILL_ICON.terraform },
      { name: "Jenkins", src: SKILL_ICON.jenkins },
      { name: "Ubuntu", src: SKILL_ICON.ubuntu },
    ],
  },
  {
    radius: 44,
    duration: "98s",
    direction: "normal",
    tiles: [
      { name: "Oracle Cloud", src: SKILL_ICON.oracle, wide: true },
      { name: "DigitalOcean", src: SKILL_ICON.digitalocean },
      { name: "GitHub Actions", src: SKILL_ICON.githubactions },
      { name: "Ansible", src: SKILL_ICON.ansible },
      { name: "Prometheus", src: SKILL_ICON.prometheus },
      { name: "Grafana", src: SKILL_ICON.grafana },
      { name: "Cloudflare", src: SKILL_ICON.cloudflare },
    ],
  },
] as const;

export const StackOrbit = () => {
  return (
    <div className="relative aspect-square w-full max-w-[560px] select-none">
      {/* The glow the rings sit in. */}
      <div
        aria-hidden
        className="absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(124,58,237,0.26), rgba(88,28,135,0.1) 55%, transparent 78%)",
        }}
      />

      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
      >
        {RINGS.map((ring) => (
          <circle
            key={ring.radius}
            cx="50"
            cy="50"
            r={ring.radius}
            fill="none"
            stroke="rgba(167,139,250,0.22)"
            strokeWidth="0.15"
          />
        ))}
      </svg>

      {RINGS.map((ring) => (
        <div
          key={ring.radius}
          className="orbit-ring absolute inset-0"
          style={{
            animationDuration: ring.duration,
            animationDirection: ring.direction,
          }}
        >
          {ring.tiles.map((tile, i) => {
            // Percentages on `left`/`top` resolve against the container, which
            // is what we want. A percentage inside `translate()` resolves
            // against the element's own box instead — using it here puts every
            // tile ~12px from the middle in a heap.
            const theta = (i / ring.tiles.length) * 2 * Math.PI;
            const left = 50 + ring.radius * Math.cos(theta);
            const top = 50 + ring.radius * Math.sin(theta);
            return (
              <div
                key={tile.name}
                className="absolute"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Counter-rotates against the ring so the logo stays upright
                    the whole way round instead of tumbling. */}
                {/* Wordmarks get a capsule: the same height as every other
                    plate so the rhythm holds, but wide enough that a 7.6:1
                    mark is legible instead of a smear. Forcing one into a
                    square is what made Oracle unreadable. */}
                <div
                  className={`orbit-tile grid h-[58px] place-items-center rounded-2xl border border-white/10 bg-[#0c0820]/90 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)] backdrop-blur-sm ${
                    "wide" in tile && tile.wide ? "w-[104px] px-3" : "w-[58px]"
                  }`}
                  style={{ animationDuration: ring.duration }}
                >
                  <Image
                    src={`/skills/${tile.src}`}
                    alt={tile.name}
                    width={"wide" in tile && tile.wide ? 88 : 40}
                    height={40}
                    draggable={false}
                    className="h-auto w-auto max-h-[40px]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

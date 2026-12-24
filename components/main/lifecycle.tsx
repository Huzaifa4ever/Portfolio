"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

/**
 * The DevOps lifecycle, drawn as an isometric track.
 *
 * Seven stages sit along a loop and the active one lifts off the surface while
 * the tools that belong to it light up and wire themselves back to the track.
 * It cycles on its own, because the point being made is that the loop never
 * stops - a static diagram of a continuous process argues against itself.
 *
 * The whole scene is one inline SVG rather than positioned divs. Isometric
 * work is all shared projection maths, and in SVG every face, label and
 * connector comes out of the same `iso()` call, so nothing can drift out of
 * alignment the way absolutely positioned boxes do once the font or the
 * viewport changes.
 */

// 2:1 isometric. `a` runs along the track (up and to the right), `b` across it
// (down and to the right), `h` is height off the surface.
const OX = 70;
const OY = 540;
/**
 * Rounded, and not for tidiness.
 *
 * Math.cos and Math.sin are not required to be correctly rounded, so Node and
 * Chrome can disagree in the last bit. Every coordinate here is built from
 * them, so the server was emitting d="M908,59 L918.46225971559566..." while
 * the browser computed d="M908,59 L918.4622597155957...". React reports that
 * as a hydration mismatch and repairs it by throwing the server's markup
 * away. Three decimals is finer than a 1304-unit scene can show and leaves
 * the two engines nothing to disagree about.
 */
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const iso = (a: number, b: number, h = 0): [number, number] => [
  r3(OX + a + b),
  r3(OY + (b - a) / 2 - h),
];
const pt = (a: number, b: number, h = 0) => iso(a, b, h).join(",");

/** Matrix that lays flat text onto the ground/top plane. */
const onGround = (a: number, b: number, h = 0) =>
  `matrix(1,-0.5,1,0.5,${iso(a, b, h).join(",")})`;
/**
 * Matrix that lays text onto the face pointing down-right.
 *
 * The vertical basis is +1, not -1. Height in this projection goes up the
 * screen, so using the height axis directly flips the glyphs: text's own y
 * runs downward. That is what had the stage numbers printing mirrored.
 */
const onFace = (a: number, b: number, h = 0) =>
  `matrix(1,-0.5,0,1,${iso(a, b, h).join(",")})`;

const BOX_B = -10; // boxes sit just left of the track centre line
const BOX_S = 39; // half footprint, sized so "Observe" fits its top face
const BOX_H = 31; // extrusion
const LIFT = 34; // how far the active stage rises

type Stage = {
  id: string;
  label: string;
  a: number;
  tools: string[];
  /** What actually happens here, shown in the readout. */
  note: string;
};

const STAGES: Stage[] = [
  { id: "plan", label: "Plan", a: 70, tools: ["Git", "Linux"], note: "Issues, branches and the change before a line of it exists." },
  { id: "code", label: "Code", a: 202, tools: ["Jenkins", "GitHub Actions"], note: "Review and static analysis, with a merge that cannot skip either." },
  { id: "build", label: "Build", a: 334, tools: ["Maven", "Docker"], note: "One reproducible image per commit, tagged and pushed to the registry." },
  { id: "test", label: "Test", a: 466, tools: ["Trivy", "SonarQube"], note: "Scan the image, gate the merge, fail here rather than in production." },
  {
    id: "deploy",
    label: "Deploy",
    a: 598,
    tools: ["Terraform", "Argo CD"],
    note: "Infrastructure declared, rollout progressive, rollback a single command.",
  },
  { id: "operate", label: "Operate", a: 730, tools: ["Kubernetes", "Helm"], note: "Scale, restart and patch without taking the service down." },
  { id: "observe", label: "Observe", a: 862, tools: ["Prometheus", "Grafana"], note: "Metrics and alerts that say it is healthy, not merely that it is up." },
];

// Two staggered rows below the track. Positioned roughly under the stage that
// owns them so the connectors stay short and readable.
const CHIPS: { name: string; a: number; b: number }[] = [
  { name: "Git", a: 55, b: 145 },
  { name: "Jenkins", a: 185, b: 145 },
  { name: "Maven", a: 320, b: 145 },
  { name: "Trivy", a: 450, b: 145 },
  { name: "Terraform", a: 585, b: 145 },
  { name: "Kubernetes", a: 720, b: 145 },
  { name: "Prometheus", a: 845, b: 145 },
  { name: "Linux", a: 120, b: 228 },
  { name: "GitHub Actions", a: 250, b: 228 },
  { name: "Docker", a: 385, b: 228 },
  { name: "SonarQube", a: 515, b: 228 },
  { name: "Argo CD", a: 650, b: 228 },
  { name: "Helm", a: 785, b: 228 },
  { name: "Grafana", a: 910, b: 228 },
];

const CHIP_A = 58; // half width along a, sized to the longest label
const CHIP_B = 26; // half depth along b

// Between Test and Deploy: the point a change stops being reversible cheaply.
const ZONE_SPLIT = 532;

const TRACK_A0 = 30;
const TRACK_A1 = 900;
const TRACK_R = 62;
/** Branch line, just outside the rail and still on the slab. */
const BUS_B = 54;

/** Closed racetrack outline: two straights joined by semicircular caps. */
function racetrack(a0: number, a1: number, r: number, steps = 20) {
  const p: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / steps;
    p.push([a1 + r * Math.cos(t), r * Math.sin(t)]);
  }
  for (let i = 0; i <= steps; i++) {
    const t = Math.PI / 2 + (Math.PI * i) / steps;
    p.push([a0 + r * Math.cos(t), r * Math.sin(t)]);
  }
  return p;
}

const toPath = (p: [number, number][]) =>
  p.map(([a, b], i) => `${i ? "L" : "M"}${pt(a, b)}`).join(" ") + " Z";

const SURFACE = toPath(racetrack(TRACK_A0, TRACK_A1, TRACK_R));
const LINE = toPath(racetrack(TRACK_A0 + 6, TRACK_A1 - 6, TRACK_R - 26));

/**
 * Framing, for screens the whole scene will not fit on.
 *
 * Every label here is sized in viewBox units, so the scene's width decides
 * how big the type comes out. Fitting all 1304 units onto a 375px phone
 * renders the stage names at about 4px, which is why this used to scroll
 * sideways instead - but a diagram you have to drag is one most people never
 * see the end of.
 *
 * So the viewBox is a window onto the scene rather than the whole of it,
 * sized to hold TARGET_SCALE and travelling to whichever stage is active.
 * The stage already advances on its own and the buttons underneath jump to
 * any of them, so the view follows the content instead of asking for a swipe.
 */
const SCENE_X = 0;
const SCENE_Y = -36;
const SCENE_W = 1304;
const SCENE_H = 690;
/** Window height at MIN_WIN_W; squarer than the scene, which suits a phone. */
const MIN_WIN_H = 430;

/**
 * How big a viewBox unit should come out on screen.
 *
 * Holding this constant is the whole trick: the window widens as the screen
 * does, so type is the same size on a phone as on a laptop and there is no
 * breakpoint for it to jump at. Once the window reaches the scene's own width
 * the clamps below pin it there and the panning stops by itself, so there is
 * no separate desktop branch to keep in step.
 */
const TARGET_SCALE = 0.66;
/** Narrowest window worth framing; below this the scene is a smudge anyway. */
const MIN_WIN_W = 540;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

/** Window height, interpolated so a scene-wide window is the whole scene. */
const windowHeight = (winW: number) =>
  MIN_WIN_H +
  ((winW - MIN_WIN_W) * (SCENE_H - MIN_WIN_H)) / (SCENE_W - MIN_WIN_W);

/**
 * Top-left of the window framing stage `i`.
 *
 * Centred on the stage box together with the two tool chips it owns, not on
 * the box alone - the chips sit well down and to the right of their stage in
 * this projection, and a window centred on the box cuts them off.
 */
const windowFor = (
  i: number,
  winW: number,
  winH: number
): [number, number] => {
  const stage = STAGES[i];
  const pts: [number, number][] = [iso(stage.a, BOX_B)];
  for (const name of stage.tools) {
    const chip = CHIPS.find((c) => c.name === name);
    if (chip) pts.push(iso(chip.a, chip.b));
  }
  const fx = pts.reduce((t, q) => t + q[0], 0) / pts.length;
  const fy = pts.reduce((t, q) => t + q[1], 0) / pts.length;
  return [
    clamp(fx - winW / 2, SCENE_X, SCENE_X + SCENE_W - winW),
    clamp(fy - winH / 2, SCENE_Y, SCENE_Y + SCENE_H - winH),
  ];
};

export const Lifecycle = () => {
  // initialInView, because the cycle must not depend on the observer having
  // fired. If that callback is late or never arrives - a backgrounded tab at
  // load, a restore from bfcache - a false start leaves the diagram frozen on
  // stage one with no way back. Running is the safe default; the observer only
  // ever pauses it.
  const { ref, inView } = useInView({ rootMargin: "-60px", initialInView: true });
  const [active, setActive] = useState(0);

  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // Measured from the element, not from a media query, so the diagram answers
  // to the space it actually has - a split window or a narrow column, not
  // just a narrow device. Starting at the full scene keeps the server and the
  // client's first render identical; the observer sizes it on mount.
  const frameRef = useRef<HTMLDivElement>(null);
  const [winW, setWinW] = useState(SCENE_W);
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    // contentRect, not clientWidth: clientWidth counts the padding that keeps
    // the glow off the screen edge, which would make the window wider than
    // the space the SVG really gets and undershoot the scale by that much.
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (w) setWinW(clamp(w / TARGET_SCALE, MIN_WIN_W, SCENE_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const winH = windowHeight(winW);
  const [winX, winY] = windowFor(active, winW, winH);
  /** At full width the window is the scene, so there is nothing to pan. */
  const panning = winW < SCENE_W;

  // Keyed on `active`, so each stage gets a full dwell however it was reached
  // - an interval left a manual pick with whatever was left of the current
  // tick, which could advance again almost immediately.
  //
  // There is no hover pause any more. Pausing on hover meant that scrolling
  // past with the cursor anywhere over the diagram stopped it, and because the
  // cursor then never moved, it stayed stopped - the stall was the feature
  // working. Clicking a stage selects it and buys a fresh dwell, which covers
  // the same need without a state nobody can see.
  useEffect(() => {
    if (!inView || reduced) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % STAGES.length), 3200);
    return () => clearTimeout(t);
  }, [active, inView, reduced]);

  // Rewind to the first stage each time the section comes into view, so a
  // visitor arriving at it sees the loop from Plan rather than joining it
  // somewhere in the middle. initialInView keeps the timer alive regardless,
  // so this is the only thing the observer is still relied on for.
  const wasInView = useRef(inView);
  useEffect(() => {
    if (inView && !wasInView.current) setActive(0);
    wasInView.current = inView;
  }, [inView]);

  const current = STAGES[active];
  const lit = new Set(current.tools);

  // Painter's order, fixed: furthest up the track first. It used to put the
  // active stage last as well, which re-ordered the DOM on every change and
  // let React move nodes mid-transition - that was the hitch. The stages are
  // 132 apart and 78 wide, so a 34px lift cannot reach the next box anyway
  // and nothing needs to move.
  const order = useMemo(
    () => STAGES.map((_, i) => i).sort((p, q) => STAGES[q].a - STAGES[p].a),
    []
  );

  return (
    <section
      ref={ref}
      id="lifecycle"
      aria-label="The DevOps lifecycle I work across"
      className="relative w-full px-6 py-20"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-cyan-300/70">
          Think about failure before failure happens
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.6rem] lg:text-[3.1rem]">
          The full DevOps lifecycle,{" "}
          <span className="text-gray-500">covered.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-gray-400">
          Version control, automated builds, security scanning, infrastructure
          as code, progressive rollout and the telemetry that proves it is
          healthy - wired into one loop that does not stop at deploy.
        </p>
      </div>

      {/* The diagram is decorative duplication for a screen reader: everything
          in it is spelled out in the list underneath, which is why the SVG is
          hidden and the list is sr-only rather than the other way round. */}
      {/* Always fits the space it is given, whatever that is: the viewBox is
          a window sized to hold TARGET_SCALE, and it travels to the active
          stage until the whole scene fits, at which point it stops being a
          window at all. Full bleed on a phone, less the 8px that keeps the
          glow off the screen edge, because every unit of width here is a
          unit of legibility. */}
      <div
        ref={frameRef}
        className="-mx-6 mt-10 px-2 md:mx-auto md:w-full md:max-w-[1200px] md:px-0"
      >
        <svg
          viewBox={`0 0 ${winW} ${winH}`}
          className="w-full"
          aria-hidden
          focusable="false"
        >
          <defs>
            <filter id="lc-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="9" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="lc-soft" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            <radialGradient id="lc-fadeg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff" stopOpacity="1" />
              <stop offset="55%" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="lc-fade">
              <rect x="0" y="-36" width="1304" height="690" fill="url(#lc-fadeg)" />
            </mask>
            {/* Materials. Flat fills make this read as a set of polygons.
                What separates a diagram from an object is that faces at
                different angles to the light are different colours, and that
                each one falls off across its own span. */}
            <linearGradient id="lc-top" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#f3eeff" />
              <stop offset="100%" stopColor="#d9ccfa" />
            </linearGradient>
            <linearGradient id="lc-top-off" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#221e3b" />
              <stop offset="100%" stopColor="#13101f" />
            </linearGradient>
            <linearGradient id="lc-l-on" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dbcefc" />
              <stop offset="100%" stopColor="#a68fe9" />
            </linearGradient>
            <linearGradient id="lc-l-off" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#15121f" />
              <stop offset="100%" stopColor="#0a0814" />
            </linearGradient>
            <linearGradient id="lc-r-on" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a892ea" />
              <stop offset="100%" stopColor="#6a51c2" />
            </linearGradient>
            <linearGradient id="lc-r-off" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e0b1a" />
              <stop offset="100%" stopColor="#06040d" />
            </linearGradient>
            <linearGradient id="lc-slab" x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#1a1731" />
              <stop offset="55%" stopColor="#141128" />
              <stop offset="100%" stopColor="#0c0a19" />
            </linearGradient>
            <linearGradient id="lc-chip-on" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="lc-chip-off" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.035" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.008" />
            </linearGradient>
            <radialGradient id="lc-amb">
              <stop offset="0%" stopColor="#6d4fd6" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#6d4fd6" stopOpacity="0" />
            </radialGradient>
            {/* Tight blur: a contact shadow, not a glow. */}
            <filter id="lc-cast" x="-90%" y="-90%" width="280%" height="280%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          {/* Slides the scene behind the window. The viewBox above carries
              only the window's size, because a viewBox cannot be transitioned
              and a transform can - so the view glides to the next stage
              rather than cutting to it. The px here are user units, not
              screen pixels. At full width this settles on exactly the offset
              that reproduces the scene's own viewBox. */}
          <g
            style={{
              transform: `translate(${-winX}px, ${-winY}px)`,
              transition:
                reduced || !panning
                  ? undefined
                  : "transform 700ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >

            {/* Ground grid, fading out away from the track. A flat grid at one
                opacity fights the scene for attention; this one only exists to
                give the floor somewhere to be. */}
            <g mask="url(#lc-fade)">
              <g stroke="#6d5bd0" strokeWidth="1" opacity="0.1">
                {Array.from({ length: 11 }, (_, i) => -160 + i * 50).map((b) => (
                  <line
                    key={`gb${b}`}
                    x1={iso(-80, b)[0]}
                    y1={iso(-80, b)[1]}
                    x2={iso(1010, b)[0]}
                    y2={iso(1010, b)[1]}
                  />
                ))}
                {Array.from({ length: 23 }, (_, i) => -80 + i * 50).map((a) => (
                  <line
                    key={`ga${a}`}
                    x1={iso(a, -160)[0]}
                    y1={iso(a, -160)[1]}
                    x2={iso(a, 320)[0]}
                    y2={iso(a, 320)[1]}
                  />
                ))}
              </g>
            </g>

            {/* track slab, with a skirt underneath standing in for its thickness */}
            {/* Light pooled under the whole track, so it sits in something
                rather than floating on a flat field. */}
            <ellipse
              cx={iso(460, 0)[0]}
              cy={iso(460, 0)[1]}
              rx="520"
              ry="180"
              fill="url(#lc-amb)"
            />

            <path d={SURFACE} transform="translate(0,16)" fill="#090714" />
            <path d={SURFACE} fill="url(#lc-slab)" stroke="#2f2548" strokeWidth="1.5" />
            {/* Inset line just within the edge: the detail that stops a large
                flat panel reading as a silhouette. */}
            <path
              d={toPath(racetrack(TRACK_A0 + 3, TRACK_A1 - 3, TRACK_R - 11))}
              fill="none"
              stroke="#241c3c"
              strokeWidth="1"
            />
            {/* Rim along the far edge, where the surface would catch the light. */}
            <path
              d={`M${pt(TRACK_A0, -TRACK_R)} L${pt(TRACK_A1, -TRACK_R)}`}
              stroke="#4b3e73"
              strokeWidth="1.6"
              opacity="0.9"
            />

            {/* Measurement notches down the near edge. Nothing reads them, but a
                surface with a scale on it looks like equipment rather than a
                shape, which is the whole job of this diagram. */}
            <g stroke="#352a52">
              {Array.from(
                { length: Math.floor((TRACK_A1 - TRACK_A0) / 25) + 1 },
                (_, i) => TRACK_A0 + i * 25
              ).map((a, i) => {
                const major = i % 4 === 0;
                return (
                  <line
                    key={`n${a}`}
                    x1={iso(a, TRACK_R)[0]}
                    y1={iso(a, TRACK_R)[1]}
                    x2={iso(a, TRACK_R - (major ? 13 : 7))[0]}
                    y2={iso(a, TRACK_R - (major ? 13 : 7))[1]}
                    strokeWidth={major ? 1.4 : 1}
                    opacity={major ? 0.9 : 0.55}
                  />
                );
              })}
            </g>

            {/* Where development stops being theoretical. */}
            <line
              x1={iso(ZONE_SPLIT, -TRACK_R)[0]}
              y1={iso(ZONE_SPLIT, -TRACK_R)[1]}
              x2={iso(ZONE_SPLIT, TRACK_R)[0]}
              y2={iso(ZONE_SPLIT, TRACK_R)[1]}
              stroke="#4b3c78"
              strokeWidth="1.4"
              strokeDasharray="7 7"
              opacity="0.8"
            />

            {/* the loop: a dim rail with a bright pulse travelling round it */}
            <path d={LINE} fill="none" stroke="#4a3a80" strokeWidth="3" opacity="0.85" />
            <path
              d={LINE}
              fill="none"
              stroke="#a855f7"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#lc-glow)"
              className="lc-pulse"
            />

            {/* Tap points: where each stage draws off the loop. */}
            <g>
              {STAGES.map((st, i) => {
                const on = i === active;
                return (
                  <polygon
                    key={`tap-${st.id}`}
                    points={[
                      pt(st.a - 7, TRACK_R - 26),
                      pt(st.a, TRACK_R - 33),
                      pt(st.a + 7, TRACK_R - 26),
                      pt(st.a, TRACK_R - 19),
                    ].join(" ")}
                    fill={on ? "#e9d5ff" : "#2b2247"}
                    stroke={on ? "#a855f7" : "#4a3a80"}
                    strokeWidth="1.2"
                    style={{ transition: "fill .5s ease, stroke .5s ease" }}
                  />
                );
              })}
            </g>

            {/* Zone labels. The one holding the active stage lights up, so the
                band reads as a place the work has got to rather than as a
                caption. Each is drawn twice: a blurred copy underneath for the
                glow, the sharp one over it, because a filter on text alone
                smears the letterforms instead of haloing them. */}
            {[
              { text: "DEVELOPMENT", a: 205, live: current.a < ZONE_SPLIT },
              { text: "PRODUCTION", a: 700, live: current.a > ZONE_SPLIT },
            ].map((z) => (
              <g key={z.text} style={{ transition: "opacity .5s ease" }}>
                <text
                  transform={onGround(z.a, 92)}
                  textAnchor="middle"
                  filter="url(#lc-glow)"
                  fill={z.live ? "#c4a6ff" : "#2e2749"}
                  opacity={z.live ? 0.75 : 0.3}
                  className="text-[14px] font-semibold [letter-spacing:0.34em]"
                  style={{ transition: "fill .5s ease, opacity .5s ease" }}
                >
                  {z.text}
                </text>
                <text
                  transform={onGround(z.a, 92)}
                  textAnchor="middle"
                  fill={z.live ? "#e3d4ff" : "#4a3f6e"}
                  className="text-[14px] font-semibold [letter-spacing:0.34em]"
                  style={{ transition: "fill .5s ease" }}
                >
                  {z.text}
                </text>
              </g>
            ))}

            {/* connectors from the track down to whatever is lit */}
            <g>
              {CHIPS.filter((c) => lit.has(c.name)).map((c) => {
                // Off the rail, along a shared bus, then out to the chip in its
                // own column, stopping short of it. Every turn is a right angle
                // on the floor, which the projection renders as a proper elbow.
                //
                // Routing every run out at the stage's own `a` drew both of a
                // stage's connectors down the identical line, one exactly on top
                // of the other. Branching at the bus and turning into each
                // chip's column keeps them apart, and the columns are clear of
                // the row in front because the two rows are offset.
                const GAP = 11;
                const endB = c.b - CHIP_B - GAP;
                const d =
                  `M${pt(current.a, TRACK_R - 26)}` +
                  ` L${pt(current.a, BUS_B)}` +
                  ` L${pt(c.a, BUS_B)}` +
                  ` L${pt(c.a, endB)}`;
                const [dx, dy] = iso(c.a, endB);
                return (
                  <g key={`w-${c.name}`} className="lc-wire">
                    {/* A dim rail with lit dashes running down it, so the
                        connection reads as carrying something rather than as a
                        line that happens to touch both ends. */}
                    <path
                      d={d}
                      fill="none"
                      stroke="#5b3f9b"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#e9d5ff"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      className="lc-flow"
                    />
                    <circle cx={dx} cy={dy} r="3.2" fill="#d8b4fe" />
                  </g>
                );
              })}
            </g>

            {/* tool chips */}
            <g>
              {CHIPS.map((c) => {
                const on = lit.has(c.name);
                return (
                  <g key={c.name} className="lc-chip">
                    <polygon
                      points={[
                        pt(c.a - CHIP_A, c.b - CHIP_B),
                        pt(c.a + CHIP_A, c.b - CHIP_B),
                        pt(c.a + CHIP_A, c.b + CHIP_B),
                        pt(c.a - CHIP_A, c.b + CHIP_B),
                      ].join(" ")}
                      fill={on ? "url(#lc-chip-on)" : "url(#lc-chip-off)"}
                      stroke={on ? "#a855f7" : "#241d3a"}
                      strokeWidth={on ? 1.8 : 1.2}
                      style={{ transition: "fill .5s ease, stroke .5s ease" }}
                    />
                    {/* A status light per tool, so an unlit chip still reads as
                        something that can be switched on rather than as a label. */}
                    <circle
                      cx={iso(c.a - CHIP_A + 14, c.b)[0]}
                      cy={iso(c.a - CHIP_A + 14, c.b)[1]}
                      r="2.6"
                      fill={on ? "#e9d5ff" : "#2f2749"}
                      style={{ transition: "fill .5s ease" }}
                    />
                    <text
                      transform={onGround(c.a + 7, c.b)}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={on ? "#f5f0ff" : "#5d5676"}
                      className="text-[13.5px] font-medium"
                      style={{ transition: "fill .5s ease" }}
                    >
                      {c.name}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* stages, drawn far end first so nearer boxes overlap correctly */}
            <g>
              {order.map((i) => {
                const s = STAGES[i];
                const on = i === active;
                const [gx, gy] = iso(s.a, BOX_B);
                return (
                  <g
                    key={s.id}
                    onClick={() => setActive(i)}
                    style={{ cursor: "pointer" }}
                  >
                    {/* pooled light under a raised box */}
                    {on && (
                      <ellipse
                        cx={gx}
                        cy={gy}
                        rx="62"
                        ry="31"
                        fill="#a855f7"
                        opacity="0.4"
                        filter="url(#lc-soft)"
                      />
                    )}
                    {on && (
                      <ellipse
                        cx={gx}
                        cy={gy + 2}
                        rx="50"
                        ry="25"
                        fill="none"
                        stroke="#c4b5fd"
                        strokeWidth="1.2"
                        strokeDasharray="5 6"
                        opacity="0.5"
                        className="lc-ring"
                      />
                    )}

                    {/* Contact shadow. Every box gets one, not just the raised
                        one: without it the others look pasted onto the surface
                        rather than standing on it. */}
                    <ellipse
                      cx={gx + 4}
                      cy={gy + 5}
                      rx={on ? 46 : 38}
                      ry={on ? 23 : 19}
                      fill="#000000"
                      opacity={on ? 0.55 : 0.4}
                      filter="url(#lc-cast)"
                      style={{ transition: "opacity .5s ease" }}
                    />

                    <g
                      style={{
                        transform: `translateY(${on ? -LIFT : 0}px)`,
                        transition: "transform .5s cubic-bezier(.22,1,.36,1)",
                      }}
                    >
                      {/* The float is a separate group because the lift already
                          owns `transform` on the parent and the two would
                          otherwise overwrite each other. */}
                      <g className={on ? "lc-float" : undefined}>
                      {/* face pointing down-left */}
                      <polygon
                        points={[
                          pt(s.a - BOX_S, BOX_B - BOX_S, BOX_H),
                          pt(s.a - BOX_S, BOX_B + BOX_S, BOX_H),
                          pt(s.a - BOX_S, BOX_B + BOX_S, 0),
                          pt(s.a - BOX_S, BOX_B - BOX_S, 0),
                        ].join(" ")}
                        fill={on ? "url(#lc-l-on)" : "url(#lc-l-off)"}
                        stroke={on ? "#cbbdf7" : "#2a2140"}
                        strokeWidth="1.2"
                        style={{ transition: "fill .5s ease, stroke .5s ease" }}
                      />
                      {/* face pointing down-right */}
                      <polygon
                        points={[
                          pt(s.a - BOX_S, BOX_B + BOX_S, BOX_H),
                          pt(s.a + BOX_S, BOX_B + BOX_S, BOX_H),
                          pt(s.a + BOX_S, BOX_B + BOX_S, 0),
                          pt(s.a - BOX_S, BOX_B + BOX_S, 0),
                        ].join(" ")}
                        fill={on ? "url(#lc-r-on)" : "url(#lc-r-off)"}
                        stroke={on ? "#b4a2ef" : "#2a2140"}
                        strokeWidth="1.2"
                        style={{ transition: "fill .5s ease, stroke .5s ease" }}
                      />
                      {/* top */}
                      <polygon
                        points={[
                          pt(s.a - BOX_S, BOX_B - BOX_S, BOX_H),
                          pt(s.a + BOX_S, BOX_B - BOX_S, BOX_H),
                          pt(s.a + BOX_S, BOX_B + BOX_S, BOX_H),
                          pt(s.a - BOX_S, BOX_B + BOX_S, BOX_H),
                        ].join(" ")}
                        fill={on ? "url(#lc-top)" : "url(#lc-top-off)"}
                        stroke={on ? "#ffffff" : "#312749"}
                        strokeWidth="1.2"
                        style={{ transition: "fill .5s ease, stroke .5s ease" }}
                      />

                      <text
                        transform={onGround(s.a, BOX_B, BOX_H)}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={on ? "#140e26" : "#8e86ad"}
                        className="text-[18px] font-bold [letter-spacing:0.01em]"
                        style={{
                          fontFamily: "var(--font-display), sans-serif",
                          transition: "fill .5s ease",
                        }}
                      >
                        {s.label}
                      </text>

                      {/* Highlight along the top-left arris. Without it the top
                          and the left face meet at a seam you cannot see, and the
                          box stops reading as a solid. */}
                      <line
                        x1={iso(s.a - BOX_S, BOX_B - BOX_S, BOX_H)[0]}
                        y1={iso(s.a - BOX_S, BOX_B - BOX_S, BOX_H)[1]}
                        x2={iso(s.a - BOX_S, BOX_B + BOX_S, BOX_H)[0]}
                        y2={iso(s.a - BOX_S, BOX_B + BOX_S, BOX_H)[1]}
                        stroke={on ? "#ffffff" : "#4a3f6b"}
                        strokeWidth="1.4"
                        style={{ transition: "stroke .5s ease" }}
                      />

                      {/* number on the face that catches the light, infinity on
                          the other: the loop mark the reference puts on each */}
                      <text
                        transform={onFace(s.a - BOX_S + 15, BOX_B + BOX_S, BOX_H / 2 - 6)}
                        fill={on ? "#3b2a63" : "#564a7a"}
                        className="text-[13px] font-semibold [font-variant-numeric:tabular-nums]"
                        style={{ transition: "fill .5s ease" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </text>
                      <text
                        transform={onFace(s.a + BOX_S - 15, BOX_B + BOX_S, BOX_H / 2 - 6)}
                        textAnchor="end"
                        fill={on ? "#3b2a63" : "#564a7a"}
                        className="text-[15px]"
                        style={{ transition: "fill .5s ease" }}
                      >
                        &#8734;
                      </text>

                      {/* the little rising ticks the reference puts over the
                          stage that is currently running */}
                      {on && (
                        <g className="lc-ticks" stroke="#c4b5fd" strokeWidth="2">
                          {[-14, 0, 14].map((d, k) => (
                            <line
                              key={d}
                              x1={gx + d}
                              y1={gy - BOX_H - 52 - (k === 1 ? 8 : 0)}
                              x2={gx + d}
                              y2={gy - BOX_H - 38 - (k === 1 ? 8 : 0)}
                              strokeLinecap="round"
                            />
                          ))}
                          </g>
                        )}
                      </g>
                    </g>
                  </g>
                );
              })}
            </g>
          </g>
        </svg>
      </div>

      {/* Stage readout, which also gives touch users the labels without
          needing to read 15px text skewed onto an isometric plane. */}
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-center gap-2">
        {STAGES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`rounded-full border px-4 py-2.5 text-[12.5px] transition ${
              i === active
                ? "border-violet-400/70 bg-violet-500/20 text-violet-50"
                : "border-white/10 bg-white/[0.02] text-gray-500 hover:border-violet-400/40 hover:text-gray-300"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* The readout. The diagram can show which stage is live but not what
          the stage is for, and that is the part worth reading. */}
      <div className="mx-auto mt-7 max-w-3xl px-2">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-[12px] tabular-nums text-violet-400/70">
              {String(active + 1).padStart(2, "0")}/0{STAGES.length}
            </span>
            <span className="text-[17px] font-semibold text-white">
              {current.label}
            </span>
          </div>
          <p
            key={current.id}
            className="lc-note max-w-xl text-[14.5px] leading-relaxed text-gray-400"
          >
            {current.note}
          </p>
          <div className="mt-1 flex flex-wrap justify-center gap-1.5">
            {current.tools.map((t) => (
              <span
                key={t}
                className="rounded-md border border-violet-400/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[11.5px] text-violet-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ul className="sr-only">
        {STAGES.map((s) => (
          <li key={s.id}>
            {s.label}: {s.tools.join(", ")}
          </li>
        ))}
      </ul>
    </section>
  );
};

"use client";

import { useEffect, useMemo, useState } from "react";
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
const iso = (a: number, b: number, h = 0): [number, number] => [
  OX + a + b,
  OY + (b - a) / 2 - h,
];
const pt = (a: number, b: number, h = 0) => iso(a, b, h).join(",");

/** Matrix that lays flat text onto the ground/top plane. */
const onGround = (a: number, b: number, h = 0) =>
  `matrix(1,-0.5,1,0.5,${iso(a, b, h).join(",")})`;
/** Matrix that lays text onto the face pointing down-right. */
const onFace = (a: number, b: number, h = 0) =>
  `matrix(1,-0.5,0,-1,${iso(a, b, h).join(",")})`;

const BOX_B = -10; // boxes sit just left of the track centre line
const BOX_S = 34; // half footprint
const BOX_H = 26; // extrusion
const LIFT = 34; // how far the active stage rises

type Stage = { id: string; label: string; a: number; tools: string[] };

const STAGES: Stage[] = [
  { id: "plan", label: "Plan", a: 70, tools: ["Git", "Linux"] },
  { id: "code", label: "Code", a: 202, tools: ["GitHub Actions", "SonarQube"] },
  { id: "build", label: "Build", a: 334, tools: ["Maven", "Docker"] },
  { id: "test", label: "Test", a: 466, tools: ["Trivy", "SonarQube"] },
  {
    id: "deploy",
    label: "Deploy",
    a: 598,
    tools: ["Terraform", "Argo CD", "Ansible"],
  },
  { id: "operate", label: "Operate", a: 730, tools: ["Kubernetes", "Helm"] },
  { id: "observe", label: "Observe", a: 862, tools: ["Prometheus", "Grafana"] },
];

// Two staggered rows below the track. Positioned roughly under the stage that
// owns them so the connectors stay short and readable.
const CHIPS: { name: string; a: number; b: number }[] = [
  { name: "Git", a: 55, b: 145 },
  { name: "GitHub Actions", a: 185, b: 145 },
  { name: "Maven", a: 320, b: 145 },
  { name: "Trivy", a: 450, b: 145 },
  { name: "Terraform", a: 585, b: 145 },
  { name: "Kubernetes", a: 720, b: 145 },
  { name: "Prometheus", a: 855, b: 145 },
  { name: "Linux", a: 120, b: 228 },
  { name: "SonarQube", a: 250, b: 228 },
  { name: "Docker", a: 385, b: 228 },
  { name: "Argo CD", a: 515, b: 228 },
  { name: "Ansible", a: 650, b: 228 },
  { name: "Helm", a: 785, b: 228 },
  { name: "Grafana", a: 890, b: 228 },
];

const CHIP_A = 56; // half width along a
const CHIP_B = 26; // half depth along b

const TRACK_A0 = 30;
const TRACK_A1 = 900;
const TRACK_R = 62;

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

export const Lifecycle = () => {
  const { ref, inView } = useInView({ rootMargin: "-60px" });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // Only runs while the section is actually on screen: a timer redrawing an
  // SVG nobody is looking at is pure battery cost.
  useEffect(() => {
    if (!inView || held || reduced) return;
    const t = setInterval(() => setActive((i) => (i + 1) % STAGES.length), 2600);
    return () => clearInterval(t);
  }, [inView, held, reduced]);

  const current = STAGES[active];
  const lit = new Set(current.tools);

  // Painter's order: furthest up the track first, and whatever is lifted goes
  // down last so nothing can overlap it.
  const order = useMemo(() => {
    const far = STAGES.map((_, i) => i).sort((p, q) => STAGES[q].a - STAGES[p].a);
    return [...far.filter((i) => i !== active), active];
  }, [active]);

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
      {/* Scrolls sideways rather than shrinking on a phone. The labels are
          sized in viewBox units, so letting the SVG take a 375px width would
          render them at about 4px - legible is worth a swipe. */}
      <div
        className="-mx-6 mt-10 overflow-x-auto px-6 md:mx-auto md:w-full md:max-w-[1200px] md:overflow-visible md:px-0"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
      >
        <svg
          viewBox="20 -34 1250 686"
          className="w-full min-w-[900px] md:min-w-0"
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
            <linearGradient id="lc-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e4dcff" />
            </linearGradient>
          </defs>

          {/* ground grid */}
          <g stroke="#6d5bd0" strokeWidth="1" opacity="0.07">
            {Array.from({ length: 9 }, (_, i) => -120 + i * 60).map((b) => (
              <line
                key={`gb${b}`}
                x1={iso(-60, b)[0]}
                y1={iso(-60, b)[1]}
                x2={iso(1000, b)[0]}
                y2={iso(1000, b)[1]}
              />
            ))}
            {Array.from({ length: 17 }, (_, i) => -60 + i * 68).map((a) => (
              <line
                key={`ga${a}`}
                x1={iso(a, -120)[0]}
                y1={iso(a, -120)[1]}
                x2={iso(a, 300)[0]}
                y2={iso(a, 300)[1]}
              />
            ))}
          </g>

          {/* track slab, with a skirt underneath standing in for its thickness */}
          <path d={SURFACE} transform="translate(0,14)" fill="#0b0918" />
          <path d={SURFACE} fill="#121020" stroke="#2a2140" strokeWidth="1.5" />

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

          {/* zone labels, lying on the surface */}
          <text
            transform={onGround(150, 44)}
            textAnchor="middle"
            className="fill-[#3f3660] text-[15px] font-semibold [letter-spacing:0.3em]"
          >
            DEVELOPMENT
          </text>
          <text
            transform={onGround(700, 44)}
            textAnchor="middle"
            className="fill-[#3f3660] text-[15px] font-semibold [letter-spacing:0.3em]"
          >
            PRODUCTION
          </text>

          {/* connectors from the track down to whatever is lit */}
          <g>
            {CHIPS.filter((c) => lit.has(c.name)).map((c) => {
              // Out across the track, then along it: a right angle on the
              // floor, which the projection turns into the correct elbow.
              const edge = c.a > current.a ? -CHIP_A : CHIP_A;
              const p1 = pt(current.a, TRACK_R - 26);
              const p2 = pt(current.a, c.b);
              const p3 = pt(c.a + edge, c.b);
              const [dx, dy] = iso(c.a + edge, c.b);
              return (
                <g key={`w-${c.name}`} className="lc-wire">
                  <path
                    d={`M${p1} L${p2} L${p3}`}
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    opacity="0.8"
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
                    fill={on ? "rgba(168,85,247,0.16)" : "rgba(255,255,255,0.012)"}
                    stroke={on ? "#a855f7" : "#241d3a"}
                    strokeWidth={on ? 1.8 : 1.2}
                    style={{ transition: "fill .5s ease, stroke .5s ease" }}
                  />
                  <text
                    transform={onGround(c.a, c.b)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={on ? "#f5f0ff" : "#5d5676"}
                    className="text-[15px] font-medium"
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

                  <g
                    style={{
                      transform: `translateY(${on ? -LIFT : 0}px)`,
                      transition: "transform .5s cubic-bezier(.22,1,.36,1)",
                    }}
                  >
                    {/* face pointing down-left */}
                    <polygon
                      points={[
                        pt(s.a - BOX_S, BOX_B - BOX_S, BOX_H),
                        pt(s.a - BOX_S, BOX_B + BOX_S, BOX_H),
                        pt(s.a - BOX_S, BOX_B + BOX_S, 0),
                        pt(s.a - BOX_S, BOX_B - BOX_S, 0),
                      ].join(" ")}
                      fill={on ? "#b9a8ef" : "#0f0d1c"}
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
                      fill={on ? "#8f79e0" : "#0a0814"}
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
                      fill={on ? "url(#lc-top)" : "#15131f"}
                      stroke={on ? "#ffffff" : "#312749"}
                      strokeWidth="1.2"
                      style={{ transition: "fill .5s ease, stroke .5s ease" }}
                    />

                    <text
                      transform={onGround(s.a, BOX_B, BOX_H)}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={on ? "#140e26" : "#8e86ad"}
                      className="text-[19px] font-semibold"
                      style={{ transition: "fill .5s ease" }}
                    >
                      {s.label}
                    </text>

                    <text
                      transform={onFace(s.a, BOX_B + BOX_S, BOX_H / 2 - 6)}
                      textAnchor="middle"
                      fill={on ? "#2a1d4d" : "#4a4166"}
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
              );
            })}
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
            className={`rounded-full border px-3.5 py-1.5 text-[12.5px] transition ${
              i === active
                ? "border-violet-400/70 bg-violet-500/20 text-violet-50"
                : "border-white/10 bg-white/[0.02] text-gray-500 hover:border-violet-400/40 hover:text-gray-300"
            }`}
          >
            {s.label}
          </button>
        ))}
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

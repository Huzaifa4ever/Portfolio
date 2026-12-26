import { LazyVideo } from "@/components/sub/lazy-video";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import {
  CICD_SKILL,
  CLOUD_SKILL,
  CONTAINER_SKILL,
  DATABASE_SKILL,
  EDGE_SKILL,
  IAC_SKILL,
  LANGUAGE_SKILL,
  MONITORING_SKILL,
  OS_SKILL,
  SECURITY_SKILL,
  VCS_SKILL,
} from "@/constants";

/**
 * Eleven groups, in the order the work actually happens: pick where it runs,
 * build and ship it, put it in something, declare it, scan it, watch it, and
 * so on. An unlabelled wall of logos says "I have heard of these"; the labels
 * say what each one is for.
 *
 * A grid, and every panel the same height, so the rows line up.
 *
 * This went through a column flow first, to stop one group wrapping to a
 * second row of tiles and stretching everything beside it. That fixed the
 * dead space and introduced a worse problem: columns pack independently, so
 * no panel started level with the one next to it and the whole section
 * staggered.
 *
 * The cause of both was tiles wrapping. Giving the tile area five fixed
 * columns settles it: the largest group has five tools, so no group ever
 * needs a second row, every panel is the same height, and a plain grid lines
 * up with no dead space. The note is held to two lines for the same reason -
 * one long note would otherwise push its own panel taller than its row.
 *
 * Numbered, because eleven boxes with no order are a pile; numbered they are
 * an index.
 */
/**
 * One hue per group. Written out in full rather than composed from a variable
 * because Tailwind only emits classes it can see in the source, and a name
 * assembled at runtime is a name it never sees.
 *
 * `glow` is handed to CSS as --accent, so the panel's hover shadow, its border
 * and its corner ticks all take the group's colour without eleven more rules.
 */
const ACCENT = {
  sky: { chip: "border-sky-300/30 bg-sky-400/10 text-sky-200", rule: "via-sky-300/50", glow: "rgba(125,211,252,0.75)" },
  amber: { chip: "border-amber-300/30 bg-amber-400/10 text-amber-200", rule: "via-amber-300/50", glow: "rgba(252,211,77,0.75)" },
  blue: { chip: "border-blue-300/30 bg-blue-400/10 text-blue-200", rule: "via-blue-300/50", glow: "rgba(147,197,253,0.75)" },
  violet: { chip: "border-violet-300/30 bg-violet-400/10 text-violet-200", rule: "via-violet-300/50", glow: "rgba(196,181,253,0.75)" },
  rose: { chip: "border-rose-300/30 bg-rose-400/10 text-rose-200", rule: "via-rose-300/50", glow: "rgba(253,164,175,0.75)" },
  orange: { chip: "border-orange-300/30 bg-orange-400/10 text-orange-200", rule: "via-orange-300/50", glow: "rgba(253,186,116,0.75)" },
  emerald: { chip: "border-emerald-300/30 bg-emerald-400/10 text-emerald-200", rule: "via-emerald-300/50", glow: "rgba(110,231,183,0.75)" },
  cyan: { chip: "border-cyan-300/30 bg-cyan-400/10 text-cyan-200", rule: "via-cyan-300/50", glow: "rgba(103,232,249,0.75)" },
  yellow: { chip: "border-yellow-300/30 bg-yellow-400/10 text-yellow-200", rule: "via-yellow-300/50", glow: "rgba(253,224,71,0.75)" },
  indigo: { chip: "border-indigo-300/30 bg-indigo-400/10 text-indigo-200", rule: "via-indigo-300/50", glow: "rgba(165,180,252,0.75)" },
  fuchsia: { chip: "border-fuchsia-300/30 bg-fuchsia-400/10 text-fuchsia-200", rule: "via-fuchsia-300/50", glow: "rgba(240,171,252,0.75)" },
} as const;

const SKILL_GROUPS = [
  { label: "Cloud", note: "Where it runs", skills: CLOUD_SKILL, accent: "sky" },
  { label: "CI/CD", note: "What builds and ships it", skills: CICD_SKILL, accent: "amber" },
  { label: "Containers", note: "What it runs inside", skills: CONTAINER_SKILL, accent: "blue" },
  {
    label: "Infrastructure as code",
    note: "How the estate is declared",
    skills: IAC_SKILL,
    accent: "violet", },
  {
    label: "Security",
    note: "What catches it before release",
    skills: SECURITY_SKILL,
    accent: "rose", },
  {
    label: "Monitoring",
    note: "What watches it in production",
    skills: MONITORING_SKILL,
    accent: "orange", },
  { label: "Databases", note: "Where the data sits", skills: DATABASE_SKILL, accent: "emerald" },
  {
    label: "Languages & frameworks",
    note: "What the automation and the apps are written in",
    skills: LANGUAGE_SKILL,
    accent: "cyan", },
  { label: "Operating systems", note: "What it runs on", skills: OS_SKILL, accent: "yellow" },
  { label: "Edge & CDN", note: "What sits in front of it", skills: EDGE_SKILL, accent: "indigo" },
  {
    label: "Version control",
    note: "Where the source lives",
    skills: VCS_SKILL,
    accent: "fuchsia", },
] as const;

export const Skills = () => {
  return (
    <section
      id="skills"
      className="relative flex w-full flex-col items-center overflow-hidden py-20"
    >
      <SkillText />

      <div className="relative z-10 mt-14 w-full max-w-6xl px-6">
        {/* survey grid, sitting under the panels rather than behind the page */}
        <div
          aria-hidden
          className="console-grid pointer-events-none absolute inset-0 -z-10"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.label}
              style={
                { "--accent": ACCENT[group.accent].glow } as React.CSSProperties
              }
              className={`stack-panel cert-grain flex h-full flex-col rounded-2xl border border-white/[0.1] p-5 backdrop-blur-md backdrop-saturate-150 ${
                idx === SKILL_GROUPS.length - 1 ? "lg:col-span-2" : ""
              }`}
            >
              <span aria-hidden className="panel-edge" />
              <span aria-hidden className="panel-sheen" />

              <div className="relative flex items-center gap-3">
                {/* The index is what turns eleven panels into a numbered
                    instrument rather than eleven unrelated boxes. */}
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border font-mono text-[10.5px] tabular-nums ${ACCENT[group.accent].chip}`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <h3 className="min-w-0 flex-1 font-mono text-[13.5px] font-semibold uppercase tracking-[0.13em] text-violet-50">
                  {group.label}
                </h3>

                <span
                  className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums ${ACCENT[group.accent].chip}`}
                >
                  {group.skills.length}
                </span>
              </div>

              {/* The label names the group; this says what it is for. A reader
                  who does not know Trivy from Terrascan still learns what the
                  group does. */}
              <p className="relative mt-2.5 min-h-[2.1rem] text-[12px] leading-snug text-violet-200/65">
                {group.note}
              </p>

              <div
                className={`relative my-4 h-px bg-gradient-to-r from-transparent to-transparent ${ACCENT[group.accent].rule}`}
                aria-hidden
              />

              <div className="relative mt-auto grid grid-cols-5 gap-2">
                {group.skills.map((skill, i) => (
                  <SkillDataProvider
                    key={skill.skill_name}
                    src={skill.image}
                    name={skill.skill_name}
                    short={"short" in skill ? skill.short : undefined}
                    width={skill.width}
                    height={skill.height}
                    index={i}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* The inner video carries z-[-10], but this wrapper carried no z-index
          and sits last in the section, so it painted over every skill row and
          swallowed their pointer events - which is why the tiles had no hover.
          It is decoration; it has no business in hit-testing. */}
      <div className="w-full h-full absolute pointer-events-none">
        <LazyVideo
          src="/videos/skills-bg.webm"
          className="w-full h-full z-[-10] opacity-[0.18] absolute flex items-center justify-center bg-cover"
        />
      </div>
    </section>
  );
};

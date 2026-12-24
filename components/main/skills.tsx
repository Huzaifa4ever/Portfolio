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
 * Laid out as panels flowing down columns, not as a grid. A grid row is as
 * tall as its tallest cell, so the one group that wrapped to a second row of
 * tiles left a block of dead space beside each of its neighbours, and eleven
 * panels across three columns left an empty twelfth. Flowing them fills both,
 * and every panel ends where its content ends.
 *
 * Numbered, because eleven boxes with no order are a pile; numbered they are
 * an index, and the numbers run down each column the way a column of text
 * does.
 */
const SKILL_GROUPS = [
  { label: "Cloud", note: "Where it runs", skills: CLOUD_SKILL },
  { label: "CI/CD", note: "What builds and ships it", skills: CICD_SKILL },
  { label: "Containers", note: "What it runs inside", skills: CONTAINER_SKILL },
  {
    label: "Infrastructure as code",
    note: "How the estate is declared",
    skills: IAC_SKILL,
  },
  {
    label: "Security",
    note: "What catches it before release",
    skills: SECURITY_SKILL,
  },
  {
    label: "Monitoring",
    note: "What watches it in production",
    skills: MONITORING_SKILL,
  },
  { label: "Databases", note: "Where the data sits", skills: DATABASE_SKILL },
  {
    label: "Languages & frameworks",
    note: "What the automation and the apps are written in",
    skills: LANGUAGE_SKILL,
  },
  { label: "Operating systems", note: "What it runs on", skills: OS_SKILL },
  { label: "Edge & CDN", note: "What sits in front of it", skills: EDGE_SKILL },
  {
    label: "Version control",
    note: "Where the source lives",
    skills: VCS_SKILL,
  },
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

        <div className="columns-1 gap-4 [column-fill:balance] sm:columns-2 lg:columns-3">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.label}
              className="stack-panel cert-grain mb-4 break-inside-avoid rounded-2xl border border-white/[0.1] p-5"
            >
              <span aria-hidden className="panel-edge" />

              <div className="relative flex items-center gap-3">
                {/* The index is what turns eleven panels into a numbered
                    instrument rather than eleven unrelated boxes. */}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-400/[0.07] font-mono text-[10.5px] tabular-nums text-cyan-200">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <h3 className="min-w-0 flex-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.17em] text-violet-50">
                  {group.label}
                </h3>

                <span className="shrink-0 rounded-md border border-violet-400/20 bg-violet-500/[0.1] px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums text-violet-200/90">
                  {group.skills.length}
                </span>
              </div>

              {/* The label names the group; this says what it is for. A reader
                  who does not know Trivy from Terrascan still learns what the
                  group does. */}
              <p className="relative mt-2.5 text-[12px] leading-snug text-violet-200/65">
                {group.note}
              </p>

              <div className="hud-rule relative my-4" aria-hidden />

              <div className="relative flex flex-row flex-wrap items-center gap-2.5">
                {group.skills.map((skill, i) => (
                  <SkillDataProvider
                    key={skill.skill_name}
                    src={skill.image}
                    name={skill.skill_name}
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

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
 * Laid out as a grid of panels rather than nine centred rows stacked down the
 * page. Stacked rows gave every group the same full-width band and the same
 * centred label, so the eye had no edges to hold on to and the whole section
 * read as one long list. Panels give each group a boundary, let three sit
 * side by side, and cut the section's height by roughly two thirds.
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

        <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <div key={group.label} className="hud flex flex-col gap-4 p-6">
              <div className="flex items-start gap-3">
                {/* The index is what turns eleven panels into a numbered
                    instrument rather than eleven unrelated boxes. */}
                <span className="mt-[1px] font-mono text-[11px] tabular-nums text-cyan-300/70">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-violet-50">
                    {group.label}
                  </h3>
                  {/* The label names the group; this says what it is for. A
                      reader who does not know Trivy from Terrascan still
                      learns what the row does. */}
                  <p className="text-[11.5px] leading-snug text-violet-200/55">
                    {group.note}
                  </p>
                </div>

                <span className="ml-auto shrink-0 font-mono text-[10.5px] tabular-nums text-violet-300/40">
                  &times;{group.skills.length}
                </span>
              </div>

              <div className="hud-rule" aria-hidden />

              <div className="flex flex-row flex-wrap items-center gap-2.5">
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
            </div>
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
          className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover"
        />
      </div>
    </section>
  );
};

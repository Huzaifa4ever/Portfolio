import { LazyVideo } from "@/components/sub/lazy-video";
import { SkillChip } from "@/components/sub/skill-chip";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import {
  CICD_SKILL,
  CLOUD_SKILL,
  CONTAINER_SKILL,
  EDGE_SKILL,
  IAC_SKILL,
  MONITORING_SKILL,
  OS_SKILL,
  SECURITY_SKILL,
  VCS_SKILL,
} from "@/constants";

/**
 * The rows are labelled, and in this order, because that is the order the
 * work happens in: pick where it runs, put it in something, automate the way
 * it ships, watch it, then keep the data safe. An unlabelled wall of logos
 * says "I have heard of these"; the labels say what each one is actually for.
 */
const SKILL_GROUPS = [
  { label: "Cloud", skills: CLOUD_SKILL },
  { label: "CI/CD", skills: CICD_SKILL },
  { label: "Containers", skills: CONTAINER_SKILL },
  { label: "Infrastructure as code", skills: IAC_SKILL },
  { label: "Security", skills: SECURITY_SKILL },
  { label: "Monitoring", skills: MONITORING_SKILL },
  { label: "Operating systems", skills: OS_SKILL },
  { label: "Edge & CDN", skills: EDGE_SKILL },
  { label: "Version control", skills: VCS_SKILL },
] as const;

export const Skills = () => {
  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      {SKILL_GROUPS.map((group) => (
        <div
          key={group.label}
          className="flex flex-col items-center gap-3 mt-6 w-full"
        >
          <h3 className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-violet-100">
            <span
              aria-hidden
              className="h-px w-10 bg-gradient-to-r from-transparent to-violet-400/80"
            />
            {group.label}
            <span
              aria-hidden
              className="h-px w-10 bg-gradient-to-l from-transparent to-violet-400/80"
            />
          </h3>

          <div className="flex flex-row justify-center flex-wrap gap-5 items-center">
            {group.skills.map((skill, i) =>
              skill.image ? (
                <SkillDataProvider
                  key={skill.skill_name}
                  src={skill.image}
                  name={skill.skill_name}
                  width={skill.width}
                  height={skill.height}
                  index={i}
                />
              ) : (
                <SkillChip
                  key={skill.skill_name}
                  name={skill.skill_name}
                  index={i}
                />
              )
            )}
          </div>
        </div>
      ))}

      {/* The inner video carries z-[-10], but this wrapper carried no z-index
          and sits last in the section, so it painted over every skill row and
          swallowed their pointer events — which is why the tiles had no hover.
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

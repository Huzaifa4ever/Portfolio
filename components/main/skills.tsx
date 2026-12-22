import { LazyVideo } from "@/components/sub/lazy-video";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import {
  AUTOMATION_SKILL,
  CLOUD_SKILL,
  DATA_SKILL,
  OBSERVABILITY_SKILL,
  PLATFORM_SKILL,
} from "@/constants";

/**
 * The rows are labelled, and in this order, because that is the order the
 * work happens in: pick where it runs, put it in something, automate the way
 * it ships, watch it, then keep the data safe. An unlabelled wall of logos
 * says "I have heard of these"; the labels say what each one is actually for.
 */
const SKILL_GROUPS = [
  { label: "Cloud", skills: CLOUD_SKILL },
  { label: "Platform & runtime", skills: PLATFORM_SKILL },
  { label: "Automation & CI/CD", skills: AUTOMATION_SKILL },
  { label: "Observability", skills: OBSERVABILITY_SKILL },
  { label: "Data", skills: DATA_SKILL },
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
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
            {group.label}
          </h3>

          <div className="flex flex-row justify-center flex-wrap gap-5 items-center">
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

      <div className="w-full h-full absolute">
        <LazyVideo
          src="/videos/skills-bg.webm"
          className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover"
        />
      </div>
    </section>
  );
};

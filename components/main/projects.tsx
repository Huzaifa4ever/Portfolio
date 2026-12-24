import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full px-6 py-20"
    >
      {/* Same header shape as the other sections: a pill that is actually
          legible, the claim, then one line under it. The old one was a 40px
          gradient wordmark with 80px of padding above and below and nothing
          else, which told a visitor nothing. */}
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/[0.1] px-4 py-1.5">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-violet-200">
            Selected work
          </span>
        </span>

        <h2
          id="projects-heading"
          className="mx-auto mt-6 max-w-2xl text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.4rem]"
        >
          Three systems, live and paid for.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-400">
          Built, deployed and handed over. Two run on private client
          infrastructure, so the screenshots are the tour.
        </p>
      </div>

      <div className="mx-auto mt-12 flex h-full w-full max-w-6xl flex-col gap-6 md:flex-row">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.title}
            images={project.images}
            title={project.title}
            description={project.description}
            platform={project.platform}
            tags={project.tags}
            client={project.client}
            position={i}
          />
        ))}
      </div>
    </section>
  );
};

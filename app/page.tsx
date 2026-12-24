import { Certifications } from "@/components/main/certifications";
import { Contact } from "@/components/main/contact";
import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Lifecycle } from "@/components/main/lifecycle";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <Lifecycle />
        <Skills />
        <Certifications />
        <Encryption />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}

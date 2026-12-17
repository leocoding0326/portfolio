import { FeatureCard } from "./projects/FeatureCard";
import { OtherProjects } from "./projects/OtherProjects";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section className="py-18 border-b" id="work">
      <Reveal>
        <h2 className="pb-10 text-3xl font-semibold tracking-tighter sm:text-4xl">
          Built for real use.
        </h2>
        <FeatureCard />
      </Reveal>
      <Reveal>
        <OtherProjects />
      </Reveal>
    </section>
  );
}
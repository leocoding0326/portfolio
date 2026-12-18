import { FeatureCard } from "./projects/FeatureCard";
import { OtherProjects } from "./projects/OtherProjects";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="work">
      <Reveal>
        <h2 className="section-title">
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
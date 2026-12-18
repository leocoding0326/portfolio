import { AboutTags } from "./about/AboutTags";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about">
      <Reveal>
        <div className="grid md:grid-cols-2">
          <h2 className="section-title">From the field to the code.</h2>
          <div>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                I was already learning to code when I saw a problem at my job.
                Getting new customers online at the ISP I work for took too
                many manual steps, so I took on the challenge of fixing it.
              </p>
              <p>
                Along the way I learned TypeScript and Next.js, and worked
                through a messy billing system API that changed while I was
                building on it. The result is Vornix Activate, which has run on
                real customer orders.
              </p>
              <p>
                Now I want to do this full time, on a team that ships software
                people use.
              </p>
            </div>
            <AboutTags />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
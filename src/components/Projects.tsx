import { FeatureCard } from "./projects/FeatureCard";
import { Reveal } from "./Reveal";

export function Projects() {
    return (
        <section>
            <Reveal>
                <div>
                    <h2>Built for real use.</h2>
                </div>
                <FeatureCard/>
            </Reveal>
        </section>
    )
}
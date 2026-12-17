import { FeatureCard } from "./projects/FeatureCard";
import { Reveal } from "./Reveal";

export function Projects() {
    return (
        <section className="py-18" id="work">
            <Reveal>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tighter pb-8">Built for real use.</h2>
                <FeatureCard/>
            </Reveal>
        </section>
    )
}
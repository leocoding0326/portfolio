import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import { caseStudies } from "@/lib/case-studies";

export default function Work() {
    return (
        <>
        <section className="flex flex-col gap-4">
            <p className="font-mono text-sm text-muted-foreground">./work</p>
            <h1 className="page-title">Projects</h1>
            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
                Real tools built for real problems, from a customer-facing app to the
                server it was tested on.
            </p>
        </section>
        <section className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((study, index) => (
                <Reveal key={study.slug} delay={index * 0.1}>
                    <WorkCard {...study} />
                </Reveal>
            ))}
        </section>
        </>
    )
}
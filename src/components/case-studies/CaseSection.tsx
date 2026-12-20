import { Reveal } from "../Reveal";

type CaseSectionProps = {
    children: React.ReactNode
    number: string
    label: string
}


export function CaseSection({children, number, label}: CaseSectionProps){
    return (
    <Reveal>
        <section className="grid gap-3 border-t py-14 md:grid-cols-[240px_1fr] md:gap-12">
                <p className="text-sm font-mono text-muted-foreground mt-2">{number} • {label}</p>
                <div>{children}</div>
        </section>
    </Reveal>
    )
}
import type { Section } from "@/lib/case-studies";
import { SectionHeader } from "./SectionsHeader";
import { SectionCards } from "./SectionCards";

export function Challenges({title, body, items}: Section) {
    return (
    <section>
        <SectionHeader title={title} body={body}/>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
            {items?.map((item) => (
            <SectionCards key={item.label} {...item} />
            ))}
        </div>
    </section>
    )
}
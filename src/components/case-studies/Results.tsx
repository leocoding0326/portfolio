import { ResultsCards } from "./ResultsCards";
import type { Section } from "@/lib/case-studies";
import { SectionHeader } from "./SectionsHeader";


export function Results({title, body, items}: Section) {
    return (
        <div>
            <SectionHeader title={title} body={body}/>
            <div className="mt-8 grid gap-4 md:grid-cols-4">
            {items?.map((item) => (
                <ResultsCards {...item} key={item.text}/>
            ))}
            </div>
        </div>
    )
}
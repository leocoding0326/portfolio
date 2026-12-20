import type { Section } from "@/lib/case-studies";
import { SectionHeader } from "./SectionsHeader";

export function Next({title, body}: Section) {
    return (
        <SectionHeader title={title} body={body}/>
    )
}
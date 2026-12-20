import { DecisionsCard } from "./DecisionsCard";
import type { Section } from "@/lib/case-studies";
import { SectionHeader } from "./SectionsHeader";

export function Decisions({ title, body, items }: Section) {
  return (
    <div>
      <SectionHeader title={title} body={body}/>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items?.map((item) => (
          <DecisionsCard key={item.label} {...item} />
        ))}
      </div>
    </div>
  );
}
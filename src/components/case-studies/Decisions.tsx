import { DecisionsCard } from "./DecisionsCard";
import type { Section } from "@/lib/case-studies";

export function Decisions({ title, body, items }: Section) {
  return (
    <div>
      <h2 className="section-title pb-4!">{title}</h2>
      <div className="case-text">
        {body?.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items?.map((item) => (
          <DecisionsCard key={item.label} {...item} />
        ))}
      </div>
    </div>
  );
}
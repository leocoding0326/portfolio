import type { Section } from "@/lib/case-studies"

export function SectionHeader({title, body}: Section) {
    return (
    <div>
        <h2 className="section-title pb-4!">{title}</h2>
        <div className="case-text">
           {body?.map((text) => (
            <p key={text}>{text}</p>
           ))}
        </div>
    </div>
    )
}
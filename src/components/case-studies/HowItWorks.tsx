import type { Section } from "@/lib/case-studies";

import { HowItWorksCards } from "./HowItWorksCards";
import { SectionHeader } from "./SectionsHeader";

export function HowItWorks({title, body, items}: Section) {
    return (
            <>
                <SectionHeader title={title} body={body}/>
                <div className="grid md:grid-cols-2 gap-4 mt-10">
                    {items?.map((step, index) => (
                        <HowItWorksCards number={index+1} {...step} key={step.label}/>
                    ))}
                </div>
            </>
    )
}
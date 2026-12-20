import type { HowItWorksData } from "@/lib/case-studies";

import { HowItWorksCards } from "./HowItWorksCards";

export function HowItWorks({title, paragraph, steps}: HowItWorksData) {
    return (
        <div>
            <h2 className="section-title pb-4!">{title}</h2>
            <p className="case-text">{paragraph}</p>
            <div className="grid md:grid-cols-2 gap-4 mt-10">
                {steps.map((step, index) => (
                    <HowItWorksCards number={index+1} {...step} key={step.label}/>
                ))}
            </div>
        </div>
    )
}
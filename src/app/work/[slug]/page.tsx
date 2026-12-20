import { CaseStudyHero } from "@/components/case-studies/CaseStudyHero";
import { CardImages } from "@/components/CardImages";
import { caseStudies } from "@/lib/case-studies";
import { notFound } from "next/navigation";
import { CaseSection } from "@/components/case-studies/CaseSection";
import { Problem } from "@/components/case-studies/Problem";
import { HowItWorks } from "@/components/case-studies/HowItWorks";

export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params;
    const study = caseStudies.find((s)=> s.slug === slug);
    if(!study) notFound();

    return (
        <>
            <CaseStudyHero {...study}/>
            <CardImages images={study.images}/>
            <div>
            {study.problemSection && (
            <CaseSection number='01' label="The problem">
                <Problem {...study.problemSection} />
            </CaseSection>
            )}
            {study.howItWorks && (
            <CaseSection number="02" label="How it works">
                <HowItWorks {...study.howItWorks}/>
            </CaseSection>
            )}
            </div>
        </>
    )
}
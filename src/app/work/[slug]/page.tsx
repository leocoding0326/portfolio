import { CaseStudyHero } from "@/components/case-studies/CaseStudyHero";
import { CardImages } from "@/components/CardImages";
import { caseStudies } from "@/lib/case-studies";
import { notFound } from "next/navigation";
import { CaseSection } from "@/components/case-studies/CaseSection";
import { Problem } from "@/components/case-studies/Problem";
import { HowItWorks } from "@/components/case-studies/HowItWorks";
import { Decisions } from "@/components/case-studies/Decisions";
import { Challenges } from "@/components/case-studies/Challenges";
import { Results } from "@/components/case-studies/Results";
import { Next } from "@/components/case-studies/Next";
import { NextCaseStudy } from "@/components/case-studies/NextCaseStudy";

export function generateStaticParams() {
    return caseStudies.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params;
    const study = caseStudies.find((s)=> s.slug === slug);
    const index = caseStudies.findIndex((s) => s.slug === slug);
    const nextStudy = caseStudies[(index + 1) % caseStudies.length];
    if(!study) notFound();

    return (
        <>
            <CaseStudyHero {...study}/>
            <CardImages images={study.images}/>
            <div>
            {study.problem && (
            <CaseSection number='01' label="The problem">
                <Problem {...study.problem} />
            </CaseSection>
            )}
            {study.howItWorks && (
            <CaseSection number="02" label="How it works">
                <HowItWorks {...study.howItWorks}/>
            </CaseSection>
            )}
            {study.decisions && (
            <CaseSection number="03" label="Key Decisions">
                <Decisions {...study.decisions}/>
            </CaseSection>
            )}
            {study.challenges && (
            <CaseSection number="04" label='Challenges'>
                <Challenges {...study.challenges}/>
            </CaseSection>
            )}
            {study.results && (
            <CaseSection number="05" label='Results'>
                <Results {...study.results}/>
            </CaseSection>
            )}
            {study.next && (
            <CaseSection number="06" label="What's next">
                <Next {...study.next}/>
            </CaseSection>
            )}
            {caseStudies.length > 1 && <NextCaseStudy {...nextStudy} />}
            </div>
        </>
    )
}
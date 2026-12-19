import { CaseStudyHero } from "@/components/case-studies/CaseStudyHero";
import { CardImages } from "@/components/CardImages";
import { caseStudies } from "@/lib/case-studies";
import { notFound } from "next/navigation";

export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params;
    const study = caseStudies.find((s)=> s.slug === slug);
    if(!study) notFound();

    return (
        <>
            <CaseStudyHero {...study}/>
            <CardImages images={study.images}/>
        </>
    )
}
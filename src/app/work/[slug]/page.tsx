import { CaseStudyHero } from "@/components/case-studies/CaseStudyHero";
import { TagCard } from "@/components/case-studies/TagCard";
import { caseStudy } from "@/lib/case-studies";
import { notFound } from "next/navigation";

export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params;
    const study = caseStudy.find((s)=> s.slug === slug);
    if(!study) notFound();

    return (
        <>
            <CaseStudyHero {...study}/>
            <TagCard/>
        </>
    )
}
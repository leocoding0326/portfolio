import { StatusBadge } from "@/components/StatusBadge";
import { caseStudy } from "@/lib/case-studies";
import { notFound } from "next/navigation";


export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params;
    const study = caseStudy.find((s)=> s.slug === slug);
    if(!study) notFound();

    return (
        <>
           <StatusBadge status={study?.status} variant='outline'/>
        </>
    )
}
import { StatusBadge } from "@/components/StatusBadge";
import { caseStudy } from "@/lib/case-studies";
import { notFound } from "next/navigation";


export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params;
    const study = caseStudy.find((s)=> s.slug === slug);
    if(!study) notFound();

    return (
        <>
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                <StatusBadge status={study?.status} variant='outline'/>
                <p className="text-muted-foreground font-mono text-xs">Case study</p>
                </div>
                <h1 className="page-title">{`${study.title}: ${study.resume}`}</h1>
            </div>
            
        </>
    )
}
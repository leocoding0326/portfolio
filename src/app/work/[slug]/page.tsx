import { Badge } from "@/components/ui/badge";

export default async function CaseStudyPage({params}: PageProps<'/work/[slug]'>){
    const {slug} = await params

    return (
        <>
            <Badge>•</Badge>
        </>
    )
}
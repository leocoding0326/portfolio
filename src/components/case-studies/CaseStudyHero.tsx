import type { CaseStudy } from "@/lib/case-studies";
import { StatusBadge } from "../StatusBadge";
import { Button } from "../ui/button";
import { TagCard } from "./TagCard";

type HeroProps = Pick<CaseStudy, 'status' | 'title' |  'tagline' | 'intro' | 'demoUrl' | 'tags'>

export function CaseStudyHero({status, title, tagline, intro, demoUrl, tags}:HeroProps) {
    return (
        <section className="flex flex-col gap-8 pt-8">
            <div className="flex items-center gap-2">
                <StatusBadge status={status} variant='outline'/>
                <p className="text-muted-foreground font-mono text-xs">Case study</p>
            </div>
            <h1 className="page-title max-w-4xl xl:text-6xl!">{title}: {tagline}</h1>
            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {intro}
            </p>
            {demoUrl &&
            <Button
                size="lg"
                className="self-start"
                nativeButton={false}
                render={
                    <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    />
                }
                >
                Try the live demo
            </Button>}
            <div className="mt-8">
                <TagCard tags={tags}/>
            </div>
        </section>
    )
}
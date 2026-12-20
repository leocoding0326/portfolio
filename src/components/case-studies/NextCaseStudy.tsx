import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";

export function NextCaseStudy({ slug, title }: Pick<CaseStudy, "slug" | "title">) {
  return (
    <Link
      href={`/work/${slug}`}
      className="group flex items-center justify-between rounded-2xl border bg-card p-6 shadow-md"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-sm text-muted-foreground">Next case study</p>
        <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
      </div>
      <ArrowRight
        size={30}
        className="text-primary transition-transform group-hover:translate-x-2.5"
      />
    </Link>
  );
}
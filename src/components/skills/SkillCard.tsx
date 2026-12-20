import type { Skill } from "@/lib/skills";
import { MoveRight } from "lucide-react";
import Link from "next/link";

export function SkillCard({name, description, usedIn}: Skill ) {
  return (
    <div className="grid w-full overflow-hidden rounded-xl border bg-card shadow-md md:grid-cols-[1fr_300px]">
      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-2 max-w-xl text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="flex flex-col border-t bg-muted p-6 md:border-t-0 md:border-l">
        <p className="font-mono text-xs text-muted-foreground">used in</p>
        <div className="mt-3 flex flex-1 flex-col justify-start gap-3">
          {usedIn.map((item) =>(
            <Link key={item.title} href={`/work/${item.slug}`} className="group flex items-center justify-between font-medium text-lg">
            {item.title}
            <MoveRight size={25} className="text-primary transition-transform group-hover:translate-x-1.5" />
          </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
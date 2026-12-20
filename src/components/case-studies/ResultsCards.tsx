import type { Item } from "@/lib/case-studies"

export function ResultsCards({label, text}: Item) {
    return (
        <div className="border bg-card p-4 rounded-2xl flex flex-col gap-3">
            <p className="text-4xl font-bold text-primary font-mono">{label}</p>
            <p className="text-xs font-mono text-muted-foreground">{text}</p>
        </div>
    )
}
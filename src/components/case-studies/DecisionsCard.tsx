import type { Item } from "@/lib/case-studies"

export function DecisionsCard({tag, label, text}: Item) {
    return (
        <div className="border p-6 rounded-2xl bg-card flex flex-col gap-2 items-start">
            <span className="text-primary text-sm font-mono font-medium">{tag}</span>
            <h3 className="text-lg font-semibold tracking-tight">{label}</h3>
            <p className="text-muted-foreground">{text}</p>
        </div>
    )
}
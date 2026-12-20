type CardProps = {
    number: number
    label: string
    text: string
}


export function HowItWorksCards({number, label, text}: CardProps) {
    return (
        <div className="flex items-start gap-4 rounded-2xl border bg-card p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 font-mono text-sm font-medium text-primary">
               {number < 10 && 0}{number}
            </span>
            <div>
                <h3 className="text-lg font-semibold tracking-tight">{label}</h3>
                <p className="mt-1 text-muted-foreground">
                {text}
                </p>
            </div>
        </div>
    )
}
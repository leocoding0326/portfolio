type Tag = {
    label: string
    text: string
}

const tags = [
    {label: 'based in', text: 'Iowa, open to remote'},
    {label: 'building', text: 'Vornix Active'},
    {label: 'employer', text: 'Fort Dodge Fiber'},
]


export function AboutTags() {
    return (
        <div className="grid sm:grid-cols-3 gap-6 mt-8">
            {tags.map((tag)=> (
                <div className="pt-3 border-t" key={tag.label}>
                    <p className="text-xs text-muted-foreground font-mono">{tag.label}</p>
                    <p className="mt-1 font-semibold">{tag.text}</p>
                </div>
            ))}
            
        </div>
    )
}
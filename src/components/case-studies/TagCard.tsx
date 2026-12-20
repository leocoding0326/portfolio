import type {Item} from '@/lib/case-studies'

export function TagCard({tags}: {tags: Item[]}) {
    return (
        <section className='grid lg:grid-cols-4 gap-4 md:grid-cols-2'>
            {tags.map((tag)=> (
                <div key={tag.label} className="border bg-card rounded-xl shadow-md p-4 flex gap-4 flex-col">
                    <p className="text-sm text-muted-foreground font-mono">{tag.label}</p>
                    <p className="font-semibold">{tag.text}</p>
                </div>
            ))}
        </section>
    )
}
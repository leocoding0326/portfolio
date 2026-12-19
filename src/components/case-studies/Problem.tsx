import type {TextBlock} from '@/lib/case-studies'

export function Problem({title, body} : TextBlock) {
  return (
    <div>
        <h2 className="section-title pb-4!">{title}</h2>
        <div className="text-lg text-muted-foreground space-y-4 max-w-4xl">
           {body.map((text) => (
            <p key={text}>{text}</p>
           ))}
        </div>
    </div>
  );
}
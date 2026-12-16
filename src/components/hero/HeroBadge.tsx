import { Badge } from "../ui/badge";

export function HeroBadge() {

    return (
        <Badge variant="outline" className="text-primary font-mono py-3 flex gap-2">
            <span className="size-2 rounded-full bg-primary" />
            open to dev roles
        </Badge>
    )
}
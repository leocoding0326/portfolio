import { Badge } from "./ui/badge";

type StatusBadgeProps = {
    status: string
    variant: 'outline'
}

export function StatusBadge({status, variant}: StatusBadgeProps) {

    return (
        <Badge variant={variant} className="text-primary font-mono py-3 flex gap-2">
            <span className="size-2 rounded-full bg-primary" />
            {status}
        </Badge>
    )
}
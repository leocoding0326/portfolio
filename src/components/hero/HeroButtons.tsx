import Link from "next/link";
import { Button } from "../ui/button";

export function HeroButtons() {
    return (
        <div className="flex gap-2">
            <Button size="lg" render={<Link href="/#work" />} nativeButton={false}>
            See my work
            </Button>
            <Button variant='outline' size="lg" render={<Link href="/#work" />} nativeButton={false}>
            See my work
            </Button>
        </div>
    )
}
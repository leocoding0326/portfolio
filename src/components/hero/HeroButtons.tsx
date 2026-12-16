import Link from "next/link";
import { Button } from "../ui/button";

export function HeroButtons() {
    return (
        <div className="flex gap-3">
            <Button size="lg" render={<Link href="/#work" />} nativeButton={false}>
            See my work
            </Button>
            <Button variant='outline' size="lg" render={<Link href="/#work" />} nativeButton={false}>
            Get Resume
            </Button>
        </div>
    )
}
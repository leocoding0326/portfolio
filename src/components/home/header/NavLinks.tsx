import Link from "next/link";

type LinkType = {
    label: string,
    href: string
}

const links: LinkType[] = [
    {label:'./work', href:'/#work'},
    {label:'./skills', href:'/#skills'},
    {label:'./contact', href:'/#contact'}
]

export function NavLinks() {
    return (
        <nav className="hidden sm:block">
            <ul className="flex gap-6 font-mono text-sm">
                {links.map((link) => 
                (<li key={link.label}>
                    <Link href={link.href} 
                          className="hover:text-primary transition-colors text-muted-foreground">{link.label}</Link>
                </li>))}
            </ul>
        </nav>
    )
}
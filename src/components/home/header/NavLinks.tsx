type LinkType = {
    label: string,
    href: string
}

const links: LinkType[] = [
    {label:'./work', href:'/#work'},
    {label:'./skills', href:'/#skills'},
    {label: './case-studies', href:'/work'},
    {label:'./contact', href:'/#contact'},
    {label: './about', href:'/#about'}
]

export function NavLinks() {
    return (
        <nav className="hidden sm:block">
            <ul className="flex gap-6 font-mono text-sm">
                {links.map((link) => 
                (<li key={link.label}>
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain <a> so /#hash re-scrolls every click */}
                    <a href={link.href} 
                          className="hover:text-primary transition-colors text-muted-foreground">{link.label}</a>
                </li>))}
            </ul>
        </nav>
    )
}
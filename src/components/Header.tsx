import { DarkSwitch } from "./home/header/DarkSwitch";
import { Logo } from "./home/header/Logo";
import { NavLinks } from "./home/header/NavLinks";


export function Header() {
    return (
        <header className="flex justify-between items-center py-7 flex-wrap gap-2">
            <Logo/>
            <div className="flex gap-4 items-center">
                <NavLinks/>
                <DarkSwitch/>
            </div>
        </header>
    )
}
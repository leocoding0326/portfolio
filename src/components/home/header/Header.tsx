import { DarkSwitch } from "./DarkSwitch";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";


export function Header() {
    return (
        <header>
            <Logo/>
            <NavLinks/>
            <DarkSwitch/>
        </header>
    )
}
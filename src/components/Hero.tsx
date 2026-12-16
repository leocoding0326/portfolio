import { HeroBadge } from "./hero/HeroBadge";
import { HeroButtons } from "./hero/HeroButtons";
import { HeroTitle } from "./hero/HeroTitle";
import { MacContent } from "./hero/MacContent";
import { MacWindow } from "./hero/MacWindow";

export function Hero(){
    return (
        <section className="grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-2">
            <div className="flex flex-col items-start justify-center gap-8">
                <HeroBadge/>
                <HeroTitle/>
                <HeroButtons/>
            </div>
            <MacWindow>
                <MacContent/>
            </MacWindow>
        </section>
    )
}
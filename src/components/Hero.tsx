import { HeroBadge } from "./hero/HeroBadge";
import { HeroButtons } from "./hero/HeroButtons";
import { HeroTitle } from "./hero/HeroTitle";

export function Hero(){
    return (
        <section>
            <div className="flex flex-col items-start justify-center gap-6">
                <HeroBadge/>
                <HeroTitle/>
                <HeroButtons/>
            </div>
        </section>
    )
}
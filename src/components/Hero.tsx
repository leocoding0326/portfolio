import { HeroBadge } from "./hero/HeroBadge";
import { HeroTitle } from "./hero/HeroTitle";

export function Hero(){
    return (
        <section>
            <div className="flex flex-col items-start justify-center gap-4">
                <HeroBadge/>
                <HeroTitle/>
            </div>
        </section>
    )
}
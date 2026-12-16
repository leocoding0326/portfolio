import { Reveal } from "./Reveal";
import { HeroBadge } from "./hero/HeroBadge";
import { HeroButtons } from "./hero/HeroButtons";
import { HeroTitle } from "./hero/HeroTitle";
import { MacContent } from "./hero/MacContent";
import { MacWindow } from "./hero/MacWindow";

export function Hero() {
  return (
    <section className="grid grid-cols-1 items-center gap-12 pt-8 lg:grid-cols-2 border-b pb-20">
      <Reveal>
        <div className="flex flex-col items-start gap-8">
          <HeroBadge />
          <HeroTitle />
          <HeroButtons />
        </div>
      </Reveal>
      <Reveal delay={0.15}>
        <MacWindow>
          <MacContent />
        </MacWindow>
      </Reveal>
    </section>
  );
}
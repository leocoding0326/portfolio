import { Minus, Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skills } from "@/lib/skills";
import { SkillCard } from "./skills/SkillCard";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <h2 className="section-title">What I use, and where.</h2>
        <Tabs defaultValue={skills[0].name}>
          <TabsList className="h-auto! w-full flex-wrap justify-start gap-3 bg-transparent p-0">
            {skills.map((skill) => (
              <TabsTrigger
                key={skill.name}
                value={skill.name}
                className="group h-11 flex-none gap-2 rounded-lg border border-border bg-card px-4 text-base
                data-active:border-primary data-active:bg-primary/5 data-active:text-primary
                dark:data-active:border-primary dark:data-active:bg-primary/10 dark:data-active:text-primary"
              >
                {skill.name}
                <Plus size={16} className="group-data-active:hidden" />
                <Minus size={16} className="hidden group-data-active:block" />
              </TabsTrigger>
            ))}
          </TabsList>
          {skills.map((skill) => (
            <TabsContent key={skill.name} value={skill.name} className="mt-4">
              <SkillCard {...skill} />
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </section>
  );
}
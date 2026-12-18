import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const EMAIL = "leocoding0326@gmail.com";
const GITHUB = "https://github.com/leocoding0326";
const LINKEDIN = "https://www.linkedin.com/in/leonel-gonzalez-504a8837a/";

export function Contact() {
  return (
    <section id="contact">
      <Reveal>
        <div className="flex flex-col items-start gap-8 rounded-2xl border bg-card p-8 shadow-md md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-semibold text-2xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              I&apos;m open to junior and full-stack developer roles. Email is
              the best way to reach me.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              size='lg'
              nativeButton={false}
              render={<a href={`mailto:${EMAIL}`} />}
            >
              Email me
            </Button>
            <Button
              variant="outline"
              size='lg'
              nativeButton={false}
              render={<a href={GITHUB} target="_blank" rel="noopener noreferrer" />}
            >
              GitHub
            </Button>
            <Button
              variant="outline"
              size='lg'
              nativeButton={false}
              render={<a href={LINKEDIN} target="_blank" rel="noopener noreferrer" />}
            >
              LinkedIn
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
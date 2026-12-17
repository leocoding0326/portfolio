import { Button } from "../ui/button";

export function HeroButtons() {
  return (
    <div className="flex gap-3">
      <Button
        size="lg"
        render={<a href="#work" />}
        nativeButton={false}
      >
        See my work
      </Button>
      <Button
        variant="outline"
        size="lg"
        render={
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" />
        }
        nativeButton={false}
      >
        Get resume
      </Button>
    </div>
  );
}
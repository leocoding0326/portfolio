import Link from "next/link";
import { MoveRight } from "lucide-react";

type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string;
};

const projects: Project[] = [
  {
    slug: "ont-dashboard",
    title: "ONT Dashboard",
    description:
      "Where staff manage locations, print QR labels and see new customers for Vornix Activate.",
    stack: "Next.js • Postgres",
  },
  {
    slug: "home-server",
    title: "Home server",
    description:
      "An old computer I rebuilt with Rocky Linux to run my own tools.",
    stack: "Rocky Linux • Docker • Tailscale",
  },
];

export function OtherProjects() {
  return (
    <ul className="mt-8 divide-y">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={`/work/${project.slug}`}
            className="group grid grid-cols-[1fr_24px] items-center gap-6 py-7"
          >
            <div className="grid gap-2 lg:grid-cols-[200px_1fr_240px] lg:items-center lg:gap-8">
              <h3 className="text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline">
                {project.title}
              </h3>
              <p className="text-muted-foreground">{project.description}</p>
              <p className="font-mono text-xs text-muted-foreground">
                {project.stack}
              </p>
            </div>
            <MoveRight
              size={24}
              className="text-primary transition-transform group-hover:translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
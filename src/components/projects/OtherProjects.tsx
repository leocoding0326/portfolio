import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";

type Project = {
  slug: string;
  img: string;
  title: string;
  description: string;
  stack: string;
};

const projects: Project[] = [
  {
    slug: "ont-dashboard",
    img: "/dashboard.png",
    title: "ONT Dashboard",
    description:
      "Where staff manage locations, print QR labels and see new customers for Vornix Activate.",
    stack: "Next.js • Postgres",
  },
  {
    slug: "home-server",
    img: "/home-server.png",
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
            className="group grid gap-5 py-8 sm:grid-cols-[160px_1fr_30px] sm:items-center sm:gap-6"
          >
            <Image
              src={project.img}
              alt=""
              width={640}
              height={400}
              className="aspect-16/10 w-full rounded-lg border object-cover object-top"
            />
            <div className="grid gap-2 lg:grid-cols-[180px_1fr_170px] lg:items-center lg:gap-6">
              <h3 className="text-xl font-semibold tracking-tight group-hover:underline underline-offset-4 transition-all">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {project.stack}
              </p>
            </div>
            <MoveRight
              size={30}
              className="hidden text-primary transition-transform group-hover:translate-x-1 sm:block"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
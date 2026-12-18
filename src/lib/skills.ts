export type UsedIn = {
  title: string;
  slug: string;
};

export type Skill = {
  name: string;
  description: string;
  usedIn: UsedIn[];
};

const activate: UsedIn = { title: "Vornix Activate", slug: "activate" };
const dashboard: UsedIn = { title: "ONT Dashboard", slug: "ont-dashboard" };
const server: UsedIn = { title: "Home server", slug: "home-server" };

export const skills: Skill[] = [
  {
    name: "Next.js",
    description:
      "Vornix Activate runs on the App Router. Its server routes talk to the billing system, so API keys and order details never reach the browser.",
    usedIn: [activate, dashboard],
  },
  {
    name: "TypeScript",
    description:
      "I typed the billing system's requests and responses from real API calls, so a wrong field shows up in my editor instead of in a customer's order.",
    usedIn: [activate, dashboard],
  },
  {
    name: "React",
    description:
      "The sign-up is a multi-step flow made of small components, with custom hooks for each API call and loading states that stop double clicks.",
    usedIn: [activate, dashboard],
  },
  {
    name: "Redux Toolkit",
    description:
      "Holds the customer's sign-up draft across every step, and saves it so a page refresh doesn't make them start over.",
    usedIn: [activate],
  },
  {
    name: "Zod",
    description:
      "Every form and request is checked before it's sent, so the billing system only gets called once the data is complete.",
    usedIn: [activate],
  },
  {
    name: "React Hook Form",
    description:
      "Runs the customer forms together with Zod, showing clear errors as people type.",
    usedIn: [activate],
  },
  {
    name: "Tailwind",
    description:
      "Styles everything I build, including this site, with one set of colors for light and night mode.",
    usedIn: [activate, dashboard],
  },
  {
    name: "shadcn/ui",
    description:
      "The base for the staff dashboard: tables, dialogs and forms I can change instead of building from scratch.",
    usedIn: [dashboard],
  },
  {
    name: "Postgres",
    description:
      "Stores locations, equipment and activation codes. Customers' personal details are left out on purpose.",
    usedIn: [dashboard, server],
  },
  {
    name: "Prisma",
    description:
      "Defines the database tables and gives me typed queries, so a database change shows up as a TypeScript error.",
    usedIn: [dashboard],
  },
  {
    name: "Linux",
    description:
      "I set up and run my own Rocky Linux server, reached from anywhere through a private network, to test deployments and host my tools.",
    usedIn: [server],
  },
  {
    name: "Git",
    description:
      "Every feature gets its own branch and pull request, and the live app deploys from main.",
    usedIn: [activate, dashboard],
  },
];
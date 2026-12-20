export type Item = {
  label: string;
  text: string;
  tag?: string;
};

export type Section = {
  title: string;
  body?: string[];
  items?: Item[];
};

export type ImageType = {
  path: string;
  alt: string;
};

export type CaseStudy = {
  slug: string;
  status: string;
  title: string;
  tagline: string;
  intro: string;
  featured?: boolean;
  demoUrl?: string;
  tags: Item[];
  images: ImageType[];
  problem?: Section;
  howItWorks?: Section;
  decisions?: Section;
  challenges?: Section;
  results?: Section;
  next?: Section;
};

export const caseStudies: CaseStudy[] = [
    {slug: 'activate', 
    status: 'live in beta', 
    title: 'Vornix Activate', 
    tagline:'customers turn on their own internet service.', 
    intro:"A self-install portal for internet providers. Customers scan a code on their equipment, confirm their details and pick a plan. The portal then creates their account and service order in Camvio, the provider's billing platform, and turns on their service, with no technician visit.",
    demoUrl:'https://self-installation-portal.vercel.app/?t=tg_P67-R',
    tags: [
    { label: "Role", text: "Solo: design, front end, back end" },
    { label: "Timeline", text: "Oct–Dec 2026" },
    { label: "Stack", text: "Next.js • TypeScript • Redux • Prisma" },
    { label: "Integrations", text: "Camvio" },
    ],
    images: [
        { path: "/screenshot-1.png", alt: "Vornix Activate start screen showing an address" },
        { path: "/screenshot-2.png", alt: "Vornix Activate profile screen with a sign-up form" },
        { path: "/screenshot-3.png", alt: "Vornix Activate pick your plan screen" },
        { path: "/screenshot-4.png", alt: "Vornix Activate creating an account screen" },
        { path: "/screenshot-5.png", alt: "Vornix Activate service is on screen" },
    ],
    featured: true,
    problem: {
        title: 'Every new customer cost a visit.',
        body: [
            "In apartment buildings, the fiber equipment is already in each unit. Still, every new customer needed a technician to turn it on: 30 to 60 minutes per visit, and about $200 each when contractors did it.",
            "Customers also had to wait for an appointment, and some never followed through. I wanted anyone moving in to get online the same day, on their own."
        ]
    },
    howItWorks: {
        title: "One code, four steps",
        body: ["Everything happens from the customer's phone, but the phone never talks to Camvio directly. My Next.js server sits in the middle: it keeps the API keys, checks every step, and only sends the order once everything is complete."],
        items: [
        { label: "Scan the code", text: "The code on the box tells the server which apartment and equipment this is." },
        { label: "Confirm details", text: "Forms check every field as the customer types, then again on the server." },
        { label: "Create the order", text: "One call creates the account and service order in Camvio." },
        { label: "Turn it on", text: "The server activates the equipment, and the customer confirms the light is on." },
        ]
    },
    decisions: {
    title: "What I chose, and why.",
    body: [
      "Each choice traded something off. Here's what I picked and what I gave up.",
    ],
    items: [
      {
        tag: "security",
        label: "A server in the middle, not direct API calls",
        text: "Calling Camvio from the browser would have been faster to build, but it would expose the API keys. Every call goes through my Next.js routes instead, which hold the keys and check the data first.",
      },
      {
        tag: "state",
        label: "An encrypted cookie, not local storage",
        text: "The order IDs could have lived in the browser's storage, but then anyone could read or change them. I used an encrypted, httpOnly session cookie, so only my server can see them.",
      },
      {
        tag: "privacy",
        label: "Camvio keeps the customer data, not me",
        text: "Copying names and emails into my own database would make some features easier, but it also makes me responsible for protecting them. I only store codes, locations and equipment, and look the rest up in Camvio when I need it.",
      },
      {
        tag: "reliability",
        label: "Save at the end, not step by step",
        text: "Sending each step to Camvio as the customer goes would leave half-finished accounts when people quit. I check every step with Zod and only create the account once everything is complete.",
      },
    ],
  },
  challenges: {
  title: "The hard parts.",
  body: [
    "Most of the work wasn't the screens. It was dealing with systems I didn't control.",
  ],
  items: [
      {
        tag: "api",
        label: "The API changed under me",
        text: "Midway through, Camvio replaced every endpoint the app used, with no notice. I logged real responses to see the new shapes, typed them with Zod, and rebuilt the address flow. It ended up simpler: one call now creates the account and the order.",
      },
      {
        tag: "workflow",
        label: "Only one task at a time",
        text: "Camvio's order workflow only shows the next open task, never the whole list. I built server routes that find the open task, complete it, and repeat in the right order until the service is on.",
      },
      {
        tag: "ux",
        label: "Customers stuck halfway",
        text: "Scanning the code again after signing up started a new session and lost the order. Now the session remembers the order, and the app sends the customer back to the step Camvio says is still open.",
      },
      {
        tag: "state",
        label: "A refresh wiped the sign-up",
        text: "I wanted progress to survive a refresh without saving personal details in my database. I persisted the draft in the browser, then fixed the hydration errors that came from the server and browser seeing different data.",
      },
      {
        tag: "dashboard",
        label: "Replacing the spreadsheets",
        text: "Staff tracked units and equipment in Excel. I built a dashboard with Prisma and Postgres to add locations, assign equipment and print QR labels, then reworked the database so it can serve more than one provider.",
      },
      {
        tag: "in progress",
        label: "Talking to the equipment",
        text: "The equipment maker's API rejected device calls even from the provider's own network. I'm setting up a fixed-IP proxy so customers can change their Wi-Fi name and password right after activating.",
      },
    ],
  },
    results: {
    title: "What changed.",
    body: [
      "Early numbers from the beta, in buildings that are already wired.",
    ],
    items: [
      { label: "[12]", text: "self-activations so far" },
      { label: "[8 min]", text: "average time to activate" },
      { label: "[$2,400]", text: "in technician visits avoided" },
    ],
  },
    next: {
  title: "From one provider to many.",
  body: [
    "Several internet providers have asked about Activate, so I'm forming my own company, Vornix, to offer it to them. Next up is making setup easy for each new provider, adding integrations with more billing and equipment systems, and letting customers set their own Wi-Fi name and password after they activate.",
    "Before any of that, I'm adding automated tests around every order step and better error logging, so a problem shows up for me before it does for a customer.",
    "The biggest lesson so far: real APIs are messy. Plan for retries, partial failures and contracts that change without warning.",
  ],
},
    
    }
]
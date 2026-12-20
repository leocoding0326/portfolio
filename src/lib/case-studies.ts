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
  desktop?: boolean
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
    
},

/*Ont Dashboard Project--------------*/

{
  slug: "ont-dashboard",
  status: "live",
  title: "ONT Dashboard",
  tagline: "staff set up every apartment in one place.",
  intro:
    "The admin side of Vornix Activate. Staff add each apartment, assign its equipment and print a QR label for it. When a customer scans that label, the portal already knows their address and their box, so they only enter their own details.",
  tags: [
    { label: "Role", text: "Solo: design, front end, back end" },
    { label: "Timeline", text: "Nov–Dec 2026" },
    { label: "Stack", text: "Next.js • Prisma • Postgres • shadcn/ui" },
    { label: "Users", text: "Internet provider staff" },
  ],
  images: [
    { path: "/ont-dashboard-overview.png", alt: "ONT Dashboard locations table", desktop: true },
  ],
  problem: {
    title: "The setup lived in spreadsheets.",
    body: [
      "Which apartment had which equipment was tracked in Excel. For customers to activate on their own, every unit needed a code tied to its address and its box, and someone had to make and print those labels by hand.",
    ],
  },
  howItWorks: {
    title: "Set up once, scan forever.",
    body: [
      "Staff do the setup a single time per apartment. After that, the customer only needs the label on the box.",
    ],
    items: [
      { label: "Add a location", text: "Staff add an apartment with its address and unit, and assign its equipment right away." },
      { label: "Find the equipment", text: "The equipment search pulls from Camvio's inventory, so staff pick a real box instead of typing a serial." },
      { label: "Print the labels", text: "Staff choose which units to print, and the dashboard makes QR labels at shipping-label size." },
      { label: "Share the code", text: "Each location can also share its code as an image, a link or typed text, for customers who can't scan." },
    ],
  },
  decisions: {
    title: "What I chose, and why.",
    items: [
      {
        tag: "data",
        label: "Apartments and equipment, not customers",
        text: "Storing customer details would make some screens easier, but it would also make me responsible for protecting them. The database only knows units and boxes, and Camvio keeps the rest.",
      },
      {
        tag: "model",
        label: "One location is one apartment",
        text: "I could have stored buildings and floors, but codes and equipment belong to a single unit. Keeping a location as one apartment made the QR codes and the swaps simple.",
      },
      {
        tag: "ui",
        label: "shadcn instead of building from scratch",
        text: "Tables, dialogs and forms came from shadcn, which I could change as needed. That let me spend my time on the workflow, not on rebuilding buttons.",
      },
    ],
  },
  challenges: {
    title: "The hard parts.",
    items: [
      {
        tag: "data",
        label: "Buildings don't follow one pattern",
        text: "Some complexes have buildings at different street addresses, others share one address with letters or numbers. I had to stop assuming one address per complex and let each unit carry its own.",
      },
      {
        tag: "deploy",
        label: "Changing the database on a live app",
        text: "The customer app was already live while I added Prisma and the dashboard. I did all of it on a separate branch, so real activations never broke.",
      },
      {
        tag: "camvio",
        label: "Equipment that can't move",
        text: "Moving a box to a new unit after a cancellation needs an endpoint Camvio doesn't have yet. For now, equipment stays with its location, and swapping is a manual step.",
      },
    ],
  },
  results: {
    title: "What changed.",
    items: [
      { label: "[35]", text: "apartments set up" },
      { label: "[40]", text: "QR labels printed" },
      { label: "0", text: "spreadsheets to keep in sync" },
    ],
  },
  next: {
    title: "From a table to a building.",
    body: [
      "Next is a building view, where every unit is a tile colored by its status, so staff see a whole complex at a glance. After that, notifications when a new customer activates, and making the dashboard ready for more than one provider.",
    ],
  },
},

/* Home server project ---------------------------- */

{
  slug: "home-server",
  status: "running",
  title: "Home server",
  tagline: "an old computer turned into my own small cloud.",
  intro:
    "I rebuilt an old desktop as a headless Rocky Linux server. It runs a full business app in Docker, and I manage it from anywhere over a private network, without paying for cloud hosting.",
  tags: [
    { label: "Role", text: "Setup and maintenance" },
    { label: "Hardware", text: "Ryzen 5, 32 GB memory, 2 SSDs" },
    { label: "Stack", text: "Rocky Linux • Docker • Tailscale" },
    { label: "Running", text: "ERPNext, 9 containers" },
  ],
  images: [
    { path: "/server-info.png", alt: "Terminal showing the home server's Docker containers", desktop: true },
  ],
  problem: {
    title: "I needed somewhere real to practice.",
    body: [
      "The internet provider I work for runs Rocky Linux, and I wanted to learn it on something that wasn't a tutorial. I also needed a place to run my own business tools without paying for hosting, and to test things before they go live.",
    ],
  },
  howItWorks: {
    title: "One old computer, many jobs.",
    body: [
      "It has no screen and only accepts SSH keys, so I manage everything from my laptop.",
    ],
    items: [
      { label: "Install Linux", text: "Rocky Linux 10, set up headless and managed over SSH with keys only." },
      { label: "Private access", text: "Tailscale lets me reach it from anywhere without opening ports on my router." },
      { label: "Run apps in Docker", text: "ERPNext runs with Docker Compose: the app, its workers, MariaDB and Redis, each in its own container." },
      { label: "Keep data separate", text: "Everything I deploy lives on the second drive, so the system drive stays clean." },
    ],
  },
  decisions: {
    title: "What I chose, and why.",
    items: [
      {
        tag: "access",
        label: "Tailscale, not port forwarding",
        text: "Opening ports on my home router would put the server on the internet. Tailscale gives me a private network instead, so only my own devices can reach it.",
      },
      {
        tag: "security",
        label: "SSH keys only",
        text: "Password login is turned off. Only my laptop's key can get in, which stops anyone from guessing their way in.",
      },
      {
        tag: "cost",
        label: "Self-hosted, not paid hosting",
        text: "ERPNext's hosted plans cost every month. Running it myself costs nothing beyond the hardware I already had, and I keep full control of the data.",
      },
    ],
  },
  challenges: {
    title: "The hard parts.",
    items: [
      {
        tag: "docker",
        label: "My first multi-container app",
        text: "ERPNext isn't one program. It's nine containers that need to start in the right order and talk to each other. Getting it running taught me how Docker Compose wires services together.",
      },
      {
        tag: "network",
        label: "Exposed on the whole network",
        text: "I found the app listening on every network interface, not just my private one. I'm locking it down so it only answers over Tailscale.",
      },
    ],
  },
  results: {
  title: "What it runs today.",
  items: [
    { label: "9", text: "containers running ERPNext" },
    { label: "$0", text: "a month in hosting" },
    { label: "0", text: "ports open to the internet" },
  ],
},
  next: {
    title: "Backups, then more services.",
    body: [
      "Next is nightly backups of my databases to the second drive and to the cloud, so nothing depends on one machine. After that, the marketing site for my company, and Postgres for testing my own apps.",
    ],
  },
},
]
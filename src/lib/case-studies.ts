export type TextBlock = {
    title: string
    body: string[]
}

export type Tag = {
    label: string
    text: string
}

export type ImageType = {
  path: string;
  alt: string;
};

export type Steps = {
    label: string
    text: string
}

export type HowItWorksData = {
    title: string
    paragraph: string
    steps: Steps[]
}

export type CaseStudy = {
    slug: string
    status: string
    title: string
    tagline: string
    intro: string
    demoUrl?: string
    tags: Tag[]
    images: ImageType[]
    featured: boolean
    problemSection: TextBlock
    howItWorks?: HowItWorksData
}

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
    problemSection: {
        title: 'Every new customer cost a visit.',
        body: [
            "In apartment buildings, the fiber equipment is already in each unit. Still, every new customer needed a technician to turn it on: 30 to 60 minutes per visit, and about $200 each when contractors did it.",
            "Customers also had to wait for an appointment, and some never followed through. I wanted anyone moving in to get online the same day, on their own."
        ]
    },
    howItWorks: {
        title: "One code, four steps",
        paragraph: "Everything happens from the customer's phone, but the phone never talks to Camvio directly. My Next.js server sits in the middle: it keeps the API keys, checks every step, and only sends the order once everything is complete.",
        steps: [
        { label: "Scan the code", text: "The code on the box tells the server which apartment and equipment this is." },
        { label: "Confirm details", text: "Forms check every field as the customer types, then again on the server." },
        { label: "Create the order", text: "One call creates the account and service order in Camvio." },
        { label: "Turn it on", text: "The server activates the equipment, and the customer confirms the light is on." },
        ]
    }
    
    }
]
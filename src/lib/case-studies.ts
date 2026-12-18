export type CaseStudy = {
    slug: string
    status: string
    title: string
    tagline: string
    intro: string
    demoUrl: string
}

export const caseStudy: CaseStudy[] = [
    {slug: 'activate', 
    status: 'live in beta', 
    title: 'Vornix Activate', 
    tagline:'customers turn on their own internet service.', 
    intro:"A self-install portal for internet providers. Customers scan a code on their equipment, confirm their details and pick a plan. The portal then creates their account and service order in Camvio, the provider's billing platform, and turns on their service, with no technician visit.",
    demoUrl:'https://self-installation-portal.vercel.app/?t=tg_P67-R'}
]
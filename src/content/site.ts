import { byGroup, hrefOf } from "./pages";

export const NAV = [
  { label: "Products", cols: [
    { h: "GTM layers", items: [["Data", "Unify data into one clear picture", "/product/data"], ["Intelligence", "Run agents that work in the background", "/product/profile"], ["Execution", "Take your next best action from anywhere", "/product/workspace"]] },
    { h: "Products", items: [["ProspectWell Data", "Access 240M contacts & 30M companies", "/product/data"], ["Workspace", "Manage all your GTM work as one system", "/product/workspace"], ["ProspectWell Anywhere", "Connect to the tools you already use", "/product/anywhere"], ["Builder Studio", "Build custom AI GTM systems", "/product/builder-studio"]] },
    { h: "Features", items: byGroup("feature").map((f) => [f.title, "", hrefOf(f)]) },
  ] },
  { label: "Solutions", cols: [
    { h: "By role", items: ["revops", "sales-leaders", "sales-reps", "marketers", "builders", "developers"].map((s) => [byGroup("solution").find((x) => x.slug === s)!.title, "", `/solutions/${s}`]) },
    { h: "By company size", items: [["Small Business", "", "/solutions/small-business"], ["Mid-market & Enterprise", "", "/solutions/enterprise"]] },
    { h: "By use case", items: [["Outbound", "", "/solutions/outbound"], ["Inbound", "", "/solutions/inbound"], ["Enrichment", "", "/solutions/enrichment"], ["Sales Engagement", "", "/solutions/sales-engagement"]] },
  ] },
  { label: "Resources", cols: [
    { h: "Learn", items: [["Academy", "", "/resources/academy"], ["Events", "", "/resources/events"], ["Magazine", "", "/resources/magazine"], ["Books & Guides", "", "/resources/guides"], ["Templates", "", "/resources/templates"], ["Webinars", "", "/resources/webinars"], ["Videos", "", "/resources/videos"], ["Knowledge Base", "", "/resources/knowledge-base"], ["Onboarding", "", "/resources/onboarding"]] },
    { h: "Connect", items: [["Join the Community", "", "/resources/community"], ["Customer Stories", "", "/customers"], ["Reviews", "", "/resources/reviews"], ["For Startups", "", "/resources/startups"]] },
    { h: "Partner", items: [["Affiliate Partners", "", "/partners/affiliate"], ["Solutions Partners", "", "/partners/solutions"], ["Technology Partners", "", "/partners/technology"], ["Data Reseller Partners", "", "/partners/data-reseller"], ["Find a Certified Partner", "", "/partners/certified"]] },
    { h: "Company", items: [["Careers", "", "/careers"], ["Our Story", "", "/about"], ["Life at ProspectWell", "", "/careers"], ["Tech Blog", "", "/resources/tech-blog"], ["Newsroom", "", "/resources/newsroom"], ["Contact", "", "/contact"]] },
  ] },
] as const;

export const PAY = {
  basic: process.env.NEXT_PUBLIC_PAY_BASIC ?? "https://selar.com/47plan?currency=USD",
  professional: process.env.NEXT_PUBLIC_PAY_PRO ?? "https://selar.com/57plan?currency=USD",
  organization: process.env.NEXT_PUBLIC_PAY_ORG ?? "https://selar.com/97plan?currency=USD",
};

export type Plan = { id: "free" | "basic" | "professional" | "organization"; name: string; price: string; per: string; blurb: string; credits: number; features: string[]; pop?: boolean; link?: string };
export const PLANS: Plan[] = [
  { id: "free", name: "Free", price: "$0", per: "forever", blurb: "Explore the platform or run very light outreach.", credits: 100,
    features: ["100 credits per month", "Limited contact search", "1 active sequence", "Chrome extension", "Community support"] },
  { id: "basic", name: "Basic", price: "$47", per: "per user / month", blurb: "For individual sellers doing regular outbound.", credits: 1000, link: PAY.basic,
    features: ["1,000 credits per month", "Unlimited email sequences", "Core integrations", "CSV import & export", "AI drafts (metered)"] },
  { id: "professional", name: "Professional", price: "$57", per: "per user / month", blurb: "Full-time reps who need more credits and AI.", credits: 5000, pop: true, link: PAY.professional,
    features: ["5,000 credits per month", "Everything in Basic", "Advanced AI assistant", "Call tasks & recording notes", "Advanced CRM sync", "Analytics dashboard"] },
  { id: "organization", name: "Organization", price: "$97", per: "per user / month", blurb: "Teams that need volume, controls and support.", credits: 15000, link: PAY.organization,
    features: ["15,000 credits per month", "Everything in Professional", "Per-user credit caps", "Roles & permissions", "Priority support", "Custom onboarding"] },
];

export const FAQ: [string, string][] = [
  ["What are the plans and which one is right for me?", "Free suits exploration and very light usage. Basic is for individual sellers running regular outbound. Professional adds higher credit limits and AI features for full-time reps. Organization adds controls and support for teams."],
  ["Is ProspectWell a good fit for small businesses?", "Yes. Even at entry level you get unlimited email sequences, list building and pipeline tracking so you can prove out outbound before you scale it."],
  ["Does ProspectWell work for large enterprises?", "It does. Larger organisations typically need SSO, governance and security reviews. Contact us and we will scope a plan that fits."],
  ["Can I mix plan levels across my team?", "No. The plan level applies to the whole account so billing and credit pools stay simple. Choose the plan that fits your highest-need users."],
  ["How does the credit system work?", "Credits are the currency for actions such as revealing emails or phone numbers, enrichment and AI drafts. They are pooled across your account and granted at the start of each billing cycle. Track your balance on the Billing page."],
  ["Do unused credits roll over?", "No. Credits reset every billing cycle and do not carry over."],
  ["How do I upgrade?", "Open Billing in the app and choose a plan. After checkout, your plan is activated once payment is verified by our team. Activation is not automatic from the redirect alone."],
  ["What does Unlimited mean?", "Unlimited features have no fixed cap on your plan but remain subject to fair use so the service stays reliable for everyone."],
];

export const FOOT_USECASES = byGroup("usecase");

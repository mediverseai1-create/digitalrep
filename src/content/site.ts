export const BRAND = "DigitalRep";
type Col = { title: string; links: [string, string][] };
const p = (slug: string, label: string): [string, string] => [label, "/" + slug];

export const NAV: { label: string; href?: string; cols?: Col[] }[] = [
  { label: "Use Cases", cols: [
    { title: "Inbound", links: [p("inbound","Inbound overview"),p("products/speed-to-lead","Speed to lead"),p("products/inbound-lead-qualification","Lead qualification"),p("products/automated-meeting-scheduling","Meeting scheduling"),p("products/customer-onboarding","Customer onboarding"),p("products/customer-expansion","Customer expansion")] },
    { title: "Outbound", links: [p("outbound","Outbound overview"),p("products/outbound-lead-generation","Lead generation"),p("products/lead-nurture","Lead nurture"),p("products/lead-reactivation","Lead reactivation"),p("products/website-retargeting","Visitor retargeting"),p("products/closed-lost","Closed-lost revival"),p("products/competitive-takeout","Competitive takeout")] },
    { title: "Events & growth", links: [p("expansion","Expansion overview"),p("products/event-registration","Event registration"),p("products/event-follow-up","Event follow-up"),p("products/event-no-show","No-show recovery"),p("products/plg-conversion","Self-serve conversion")] },
  ]},
  { label: "Platform", cols: [
    { title: "Data", links: [p("platform","Platform overview"),p("platform/contact-database","Contact database"),p("platform/ai-prospecting","AI prospecting"),p("platform/lead-qualification","Qualification criteria"),p("platform/website-visitor-tracking","Visitor tracking"),p("platform/signals-and-triggers","Signals and triggers")] },
    { title: "Outreach", links: [p("platform/multi-channel-sequences","Multi-channel sequences"),p("platform/sequence-builder","Sequence builder"),p("platform/smart-replies","Smart replies"),p("platform/multilingual-outreach","Multilingual outreach"),p("platform/consented-calling","Consented calling"),p("platform/ai-phone-agent","AI phone agent"),p("platform/inbound-qualification","Inbound qualification"),p("platform/lead-routing","Lead routing")] },
    { title: "Intelligence", links: [p("platform/deep-research","Deep research"),p("platform/ai-personalization","Personalization"),p("platform/playbooks","Playbooks"),p("platform/knowledge-base","Knowledge base"),p("platform/analytics","Analytics"),p("platform/mailbox-health","Mailbox health"),p("platform/number-management","Number management")] },
    { title: "Integrations", links: [p("platform/crm-integration","CRM"),p("platform/slack-integration","Slack"),p("platform/review-intent","Review-site intent"),p("platform/api","API and webhooks")] },
  ]},
  { label: "Solutions", cols: [{ title: "By team", links: [p("solutions/sales","Sales"),p("solutions/marketing","Marketing"),p("solutions/growth","Growth"),p("solutions/revops","RevOps"),p("solutions/enterprise","Enterprise")] }] },
  { label: "Customers", href: "/customers" },
  { label: "Company", cols: [{ title: "Company", links: [p("about-us","About us"),p("security","Security"),p("pricing/inbound","Inbound pricing"),p("pricing/outbound","Outbound pricing"),p("guides","Guides"),p("tools","Free email tools"),p("demo","Contact")] }] },
  { label: "Blog", href: "/blog" },
];

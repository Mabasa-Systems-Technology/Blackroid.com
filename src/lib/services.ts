/**
 * Two commercial pillars: Business Transformation (insurance and financial services) and
 * Technology & Engineering (a capability for any industry, not a third industry).
 * Older service addresses redirect here (see next.config.ts).
 *
 * Describe aims and the work, not results that have not been demonstrated. No certifications or
 * regulatory authorisation may be claimed.
 */
export type ServiceGroup = "managed" | "technology";

export type Service = {
  slug: string;
  number: string;
  group: ServiceGroup;
  title: string;
  /** The industry this area serves, shown on the home page cards. */
  industry: string;
  /** A business problem and a potential outcome, in two short sentences. */
  plain: string;
  /** Used for page descriptions and search data. */
  short: string;
  intro: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
  /** A one-line promise for the services page. */
  pitch?: string;
  /** What we do, one benefit-led line each, shown as a checklist on the services page. */
  offerings?: { title: string; text: string }[];
  /** Two photographs for the fuller services-page layout. */
  gallery?: [string, string];
  galleryAlt?: string;
  /** True when the second photograph is upright (portrait) rather than wide. */
  galleryPortrait?: boolean;
  /** A related page that belongs to this area. */
  related?: { label: string; href: string };
};

export const serviceGroups: Record<ServiceGroup, { title: string; intro: string; note?: string }> = {
  managed: {
    title: "Business Transformation",
    intro: "We transform existing organisations into AI-native enterprises.",
    note: "Business Transformation starts with a focused engagement and expands as value is shown.",
  },
  technology: {
    title: "Technology & Engineering",
    intro: "Dedicated engineering capability, without building an internal technology team.",
  },
};

export const services: Service[] = [
  {
    slug: "insurance-operations",
    number: "01",
    group: "managed",
    title: "Insurance Transformation",
    industry: "Insurance",
    plain:
      "Processes that were not designed for intelligence cost insurers time, margin and accuracy. We redesign how work, decisions and risk operate.",
    short:
      "Business transformation for insurers: processes, decision frameworks, risk operations and infrastructure redesigned around measurable improvement.",
    intro:
      "We transform how insurance companies operate by redesigning business processes, decision-making frameworks, risk operations and organisational infrastructure.",
    capabilities: [
      "Business process redesign",
      "Decision-making frameworks",
      "Risk operations",
      "Organisational infrastructure",
      "Policyholder experience",
    ],
    image: "/images/insurance-operations.webp",
    imageAlt: "A smiling specialist standing beside a whiteboard with the word insurance written on it",
    pitch: "Operate more efficiently, lose less and decide with confidence.",
    offerings: [
      {
        title: "Operational efficiency and capacity",
        text: "Redesign processes so more work gets done with less effort.",
      },
      { title: "Losses and profitability", text: "Strengthen the risk operations where value leaks." },
      { title: "Decision accuracy", text: "Build decision frameworks that are consistent and traceable." },
      { title: "Policyholder experience", text: "Make every interaction faster and clearer." },
    ],
    gallery: ["/images/insurance-team.webp", "/images/insurance-review.webp"],
    galleryAlt: "Colleagues reviewing a case together at a laptop",
  },
  {
    slug: "financial-operations",
    number: "02",
    group: "managed",
    title: "Financial Services Transformation",
    industry: "Financial Services",
    plain:
      "Disconnected systems and manual controls add cost and risk. We redesign the operating model around intelligent infrastructure and integrated systems.",
    short:
      "Operating model transformation for financial institutions: integrated systems, redesigned processes, risk management and controls.",
    intro:
      "We help financial institutions transform their operating models through intelligent infrastructure, integrated systems and redesigned business processes.",
    capabilities: [
      "Operating model redesign",
      "Intelligent infrastructure",
      "Integrated systems",
      "Business process redesign",
      "Governance and operational controls",
    ],
    image: "/images/financial-operations.webp",
    imageAlt: "A finance specialist reviewing documents beside a finance review board",
    pitch: "Lower cost, tighter control and decisions you can rely on.",
    offerings: [
      { title: "Financial decision-making", text: "Connected, reliable information where decisions are made." },
      { title: "Operational expenditure", text: "Remove duplicated effort and unnecessary manual work." },
      { title: "Risk, governance and controls", text: "Build control into the way work actually happens." },
      { title: "Accuracy and scale", text: "Grow volumes without growing overhead at the same rate." },
    ],
    gallery: ["/images/financial-operations.webp", "/images/finance-charts.webp"],
    galleryAlt: "A finance specialist reviewing documents beside a finance review board",
    galleryPortrait: true,
  },
  {
    slug: "enterprise-engineering",
    number: "03",
    group: "technology",
    title: "Technology & Engineering",
    industry: "Technology & Engineering",
    plain:
      "Recruiting and running an internal technology team is slow and costly. We take responsibility for technical delivery as a long-term partner.",
    short:
      "Dedicated engineering teams for software, AI, data, systems integration, cloud and architecture, with ongoing support.",
    intro:
      "We give businesses dedicated technical and engineering capability, without requiring them to recruit, build and manage their own technology teams.",
    capabilities: [
      "Dedicated engineering teams",
      "Software engineering",
      "AI engineering",
      "Data engineering and data science",
      "Enterprise systems integration",
      "Cloud and technology infrastructure",
      "Technology consulting and architecture",
      "Ongoing engineering and operational support",
    ],
    image: "/images/enterprise-transformation.webp",
    imageAlt: "Engineers at their desks working through a system problem together",
    related: { label: "Dedicated engineering teams", href: "/outsourced-development" },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

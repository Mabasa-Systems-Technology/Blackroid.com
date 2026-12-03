/**
 * Two offerings: Insurance Transformation and Engineering Team Outsourcing.
 * Insurance is the transformation focus; engineering teams work across industries.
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
    title: "Insurance Transformation",
    intro: "Operating model redesign and intelligent infrastructure to transform organisations into AI-native enterprises.",
    note: "Insurance Transformation: we help South African insurers redesign operating models, embed intelligence into decisions and processes, and measure progress against agreed business outcomes.",
  },
  technology: {
    title: "Engineering Team Outsourcing",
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
      "We help South African insurers become AI-native enterprises. We redesign processes, decision frameworks, risk operations and infrastructure to target lower losses, stronger profitability, greater capacity and a better policyholder experience.",
    capabilities: [
      "Business process redesign for operational efficiency and capacity",
      "Decision frameworks for accuracy, consistency and oversight",
      "Risk operations focused on reducing financial losses",
      "Intelligent infrastructure that supports profitable operations",
      "Policyholder journeys designed for clear, reliable service",
    ],
    image: "/images/insurance-operations.webp",
    imageAlt: "A smiling specialist standing beside a whiteboard with the word insurance written on it",
    pitch: "Transform the operating model around efficiency, profitability and policyholders.",
    offerings: [
      {
        title: "Operational efficiency and capacity",
        text: "Redesign processes so more work gets done with less effort.",
      },
      { title: "Losses and profitability", text: "Strengthen risk operations to target preventable losses and protect margins." },
      { title: "Decision accuracy", text: "Build decision frameworks that are consistent and traceable." },
      { title: "Policyholder experience", text: "Redesign service journeys for timely, clear and consistent interactions." },
    ],
    gallery: ["/images/insurance-team.webp", "/images/insurance-review.webp"],
    galleryAlt: "Colleagues reviewing a case together at a laptop",
  },
  {
    slug: "enterprise-engineering",
    number: "02",
    group: "technology",
    title: "Engineering Team Outsourcing",
    industry: "Across industries",
    plain:
      "Build, operate and scale technology without establishing an internal team. We take responsibility for agreed technical delivery and ongoing support.",
    short:
      "Dedicated engineering teams for software, AI, data, systems integration, cloud and architecture, with ongoing support.",
    intro:
      "Our Engineering Team Outsourcing offering provides dedicated capability across industries, without the overhead of recruiting and managing an internal technology team. As a long-term delivery partner, we take responsibility for agreed architecture, implementation and ongoing engineering and operational support.",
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

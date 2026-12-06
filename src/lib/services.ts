/** Proposed service areas, not validated or currently available commercial offers. See README.md. */
export type ServiceGroup = "managed" | "technology";
export type Service = {
  slug: string;
  number: string;
  group: ServiceGroup;
  title: string;
  industry: string;
  plain: string;
  short: string;
  intro: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
  pitch?: string;
  offerings?: { title: string; text: string }[];
  gallery?: [string, string];
  galleryAlt?: string;
  galleryPortrait?: boolean;
  related?: { label: string; href: string };
};
export const discoveryStatus = "Proposed services. In customer discovery, starting with claims administration.";
export const serviceGroups = {
  managed: {
    title: "Insurance operations",
    intro: "Intelligent infrastructure, specialist expertise and outsourced operational teams.",
    note: discoveryStatus,
  },
  technology: {
    title: "Intelligent infrastructure",
    intro: "Supporting operational delivery, not a standalone technology service.",
  },
};
export const services: Service[] = [
  {
    slug: "claims-administration",
    number: "01",
    group: "managed",
    title: "Claims administration",
    industry: "Insurance",
    plain: "Less administration. More attention to each claim.",
    short:
      "Exploring claims administration support with insurers. Our initial commercial hypothesis is being tested through customer discovery.",
    intro:
      "Claims administration is our initial commercial hypothesis. We are speaking with insurers about backlogs, document handling and coordination to understand where managed support could make a measurable difference.",
    capabilities: [
      "Claim intake and case preparation",
      "Document collection and completeness checks",
      "Workflow coordination and escalation",
      "Customer updates within agreed authority",
    ],
    image: "/images/insurance-team.webp",
    imageAlt: "Colleagues reviewing a case together",
  },
  {
    slug: "outsourced-insurance-teams",
    number: "02",
    group: "managed",
    title: "Outsourced insurance operations teams",
    industry: "Insurance",
    plain: "Dedicated people for defined insurance workloads.",
    short:
      "A proposed managed-team model for insurance operations, combining specialist expertise and intelligent infrastructure. Currently under validation.",
    intro:
      "We are exploring dedicated operational teams that take responsibility for a defined workload. The proposed model combines people, infrastructure and delivery oversight, with scope and service levels agreed before any work begins.",
    capabilities: [
      "Defined operational workloads",
      "Specialist staffing and supervision",
      "Quality review and escalation",
      "Capacity planning and reporting",
    ],
    image: "/images/enterprise-meeting.webp",
    imageAlt: "Colleagues planning operational work",
  },
  {
    slug: "document-processing",
    number: "03",
    group: "managed",
    title: "Document processing and verification",
    industry: "Insurance",
    plain: "Explore support for checking information, finding gaps and preparing documents for review.",
    short:
      "Proposed insurance document processing and verification support. We are validating workflows, review requirements and outsourcing demand.",
    intro:
      "We are investigating the effort involved in collecting, processing and checking insurance documents. Human review, handling rules and escalation paths would need to be defined for each workload.",
    capabilities: [
      "Document intake and classification",
      "Information capture",
      "Completeness and consistency checks",
      "Exceptions referred for human review",
    ],
    image: "/images/insurance-review.webp",
    imageAlt: "Colleagues reviewing information at a laptop",
  },
  {
    slug: "policy-administration",
    number: "04",
    group: "managed",
    title: "Policy administration support",
    industry: "Insurance",
    plain: "Explore administrative support for accurate policy records and coordinated updates.",
    short:
      "Proposed policy administration support for insurers. Service scope and demand are being explored through customer discovery.",
    intro:
      "We are exploring where administrative support could reduce manual effort in maintaining policy information. Any future service would operate within the insurer's instructions, access permissions and approval boundaries.",
    capabilities: [
      "Policy record maintenance",
      "Administrative update preparation",
      "Document and information follow-up",
      "Review queues and exception reporting",
    ],
    image: "/images/insurance-review.webp",
    imageAlt: "A team reviewing operational records",
  },
  {
    slug: "customer-support",
    number: "05",
    group: "managed",
    title: "Customer communication and operational support",
    industry: "Insurance",
    plain: "Explore clearer updates and better coordination between customers and operational teams.",
    short:
      "Proposed customer communication and operational support for insurance businesses, subject to discovery and an agreed service scope.",
    intro:
      "We are exploring support for routine customer communication and operational follow-up. The aim is to reduce repeated enquiries and keep people informed, with clear escalation to the insurer where judgement or authority is required.",
    capabilities: [
      "Routine status updates",
      "Information requests and follow-up",
      "Enquiry routing",
      "Escalation and communication records",
    ],
    image: "/images/insurance-team.webp",
    imageAlt: "An operational team working together",
  },
];
export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

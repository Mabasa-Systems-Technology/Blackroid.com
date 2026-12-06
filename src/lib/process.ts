/** Proposed engagement process. Live workloads require validation and an agreed scope. */
export type Stage = {
  number: string;
  title: string;
  summary: string;
  detail: string;
  activities: string[];
  deliverables: string[];
  fromYou: string[];
};
export const stages: Stage[] = [
  {
    number: "01",
    title: "Share the workload",
    summary: "Tell us where work slows down, what volumes look like and what needs to improve.",
    detail: "Start with a written enquiry. A meeting is optional, not a prerequisite.",
    activities: [
      "Understand current processes and bottlenecks",
      "Discuss volumes, turnaround and rework",
      "Identify potential outsourcing boundaries",
    ],
    deliverables: ["A shared view of the operational problem", "Questions to resolve in discovery"],
    fromYou: ["A high-level description, without policyholder data"],
  },
  {
    number: "02",
    title: "Validate the fit",
    summary: "Assess the opportunity and agree what would make a limited engagement worthwhile.",
    detail: "We validate demand, staffing, infrastructure and delivery requirements before proposing a service.",
    activities: [
      "Confirm workload and authority boundaries",
      "Assess data handling and specialist requirements",
      "Define a baseline and success measures",
    ],
    deliverables: ["A proposed scope, if there is a fit", "A clear decision on whether to proceed"],
    fromYou: ["Operational context and review of the proposal"],
  },
  {
    number: "03",
    title: "Agree a controlled start",
    summary:
      "If the opportunity is validated, agree responsibilities, controls and commercial terms before any live work.",
    detail: "A future pilot would need a signed scope and readiness review. Discovery is not a service commitment.",
    activities: [
      "Agree approvals, access and escalation",
      "Define reporting and quality review",
      "Confirm commercial terms and readiness",
    ],
    deliverables: ["Agreed responsibilities and service boundaries", "A readiness decision before live delivery"],
    fromYou: ["Authorised approvals and governance requirements"],
  },
  {
    number: "04",
    title: "Review before expanding",
    summary: "Measure any agreed pilot against its baseline before considering wider operational responsibility.",
    detail: "Expansion would follow evidence of value, not an assumption of success.",
    activities: [
      "Review cost, turnaround and quality",
      "Assess customer experience and exceptions",
      "Decide whether to refine, expand or stop",
    ],
    deliverables: ["An evidence-based outcome review", "An agreed next step"],
    fromYou: ["Feedback and a decision on next steps"],
  },
];

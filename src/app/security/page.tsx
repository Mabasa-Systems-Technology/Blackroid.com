import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Security and Accountability",
  description:
    "How Blackroid approaches scope, access, human oversight and accountability while validating its proposed insurance operations services.",
  path: "/security",
});
export default function SecurityPage() {
  const topics = [
    [
      "Before any live work",
      "Service readiness, data flows, access permissions, specialist requirements and contractual responsibilities must be assessed and agreed with the insurer.",
    ],
    [
      "Client control",
      "The proposed model defines which tasks may be delegated, who can approve decisions and when work must be escalated. An enquiry grants no access to your systems or records.",
    ],
    [
      "Human oversight",
      "Exceptions and work requiring judgement need defined specialist review. Intelligent infrastructure supports the proposed service; accountability must remain explicit.",
    ],
    [
      "Quality and reporting",
      "Any pilot would need agreed quality checks, reporting, incident escalation and measures for cost, turnaround, accuracy and customer experience.",
    ],
  ];
  return (
    <>
      <PageHero
        title="Control comes before delegation."
        lead="Blackroid is in customer discovery. These are engagement principles and requirements to agree, not claims of certified controls or operational readiness."
        compact
      />
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site max-w-5xl">
          {topics.map(([title, text]) => (
            <section key={title} className="border-b border-line-strong py-7">
              <h2 className="text-title font-light">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{text}</p>
            </section>
          ))}
          <h2 className="mt-10 text-title font-light">This website is for business enquiries.</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Do not send claim documents, policyholder details, medical information or other sensitive records through
            the enquiry form. Any future operational data exchange requires a separately agreed process.
          </p>
          <p className="mt-5 text-base text-muted">
            No security certifications or regulatory approvals are claimed on this website.
          </p>
          <p className="mt-5">
            Questions?{" "}
            <a href={"mailto:" + site.publicEmail} className="text-accent underline">
              {site.publicEmail}
            </a>
            . See our{" "}
            <Link href="/privacy" className="text-accent underline">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** Common starting points for an engagement, each leading to a pre-filled enquiry. */
const startingPoints = [
  {
    problem: "Insurance processes cost too much and move too slowly.",
    approach: "Redesign processes, decisions and risk operations.",
    service: "Insurance Transformation",
  },
  {
    problem: "Value is lost to inaccurate or inconsistent decisions.",
    approach: "Build decision frameworks that are consistent and traceable.",
    service: "Insurance Transformation",
  },
  {
    problem: "Policyholder service is slowed by disconnected processes.",
    approach: "Redesign the operating model around consistent service.",
    service: "Insurance Transformation",
  },
  {
    problem: "Insurance systems are disconnected and reporting cannot be relied on.",
    approach: "Connect them so information is accurate where it is used.",
    service: "Insurance Transformation",
  },
  {
    problem: "You need engineering capability without hiring a team.",
    approach: "Add a dedicated team that takes responsibility for delivery.",
    service: "Engineering Team Outsourcing",
  },
  {
    problem: "Technology needs to be built, run and scaled.",
    approach: "Engineer and support it as a long-term partner.",
    service: "Engineering Team Outsourcing",
  },
];

export function SelectedWork() {
  if (caseStudies.length > 0) {
    return (
      <section className="bg-paper py-28 lg:py-40">
        <div className="container-site">
          <SectionHeading title="Selected engagements." />
          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {caseStudies.map((c) => (
              <Reveal key={c.slug}>
                <article className="h-full rounded-[4px] border border-line bg-white p-10">
                  <p className="eyebrow text-accent">{c.sector}</p>
                  <h3 className="mt-5 text-2xl font-light">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted">{c.client}</p>
                  <p className="mt-5 leading-relaxed text-ink-soft">{c.summary}</p>
                  <ul className="mt-6 space-y-2 text-[0.9375rem] text-ink-soft">
                    {c.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-paper py-28 lg:py-40">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading title="Does this sound familiar?" />
          </div>
          <ul className="border-t border-line-strong lg:col-span-8">
            {startingPoints.map((p, i) => (
              <li key={p.problem} className="border-b border-line-strong">
                <Reveal delay={i * 0.04} y={16}>
                  <Link
                    href={`/contact?service=${encodeURIComponent(p.service)}`}
                    className="group grid gap-3 py-7 transition-colors duration-500 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
                  >
                    <span className="text-lg leading-snug text-ink">“{p.problem}”</span>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                      <span className="sm:sr-only">Discuss this</span>
                      <span className="flex size-10 items-center justify-center rounded-full border border-accent/30 transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

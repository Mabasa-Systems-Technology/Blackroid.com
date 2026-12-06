import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ServiceStoryTabs } from "@/components/ServiceStoryTabs";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Proposed Insurance Operations Services",
  description:
    "Explore Blackroid's proposed claims administration, outsourced operations teams, document processing, policy support and customer communication services. In discovery.",
  path: "/services",
});
export default function ServicesPage() {
  return (
    <>
      <PageHero title="Insurance work, made simpler." compact />
      <div className="container-site">
        <ServiceStoryTabs />
        <section className="border-t border-line-strong py-14 lg:py-20">
          <h2 className="text-title font-light">Other insurance work.</h2>
          <div className="mt-8 divide-y divide-line-strong border-y border-line-strong">
            {services.slice(2).map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group grid gap-3 py-6 transition-colors hover:bg-paper md:grid-cols-[3rem_1fr_1fr] md:items-center md:gap-8 md:px-4"
              >
                <span className="font-mono text-xs text-muted">0{index + 1}</span>
                <span className="text-xl font-medium text-ink group-hover:text-accent">{service.title}</span>
                <span className="text-base leading-relaxed text-ink-soft">{service.plain}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

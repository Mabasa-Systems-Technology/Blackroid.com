import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { EnterpriseSection } from "@/components/EnterpriseSection";
import { ServicesList } from "@/components/ServicesList";
import { serviceGroups, services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Insurance Transformation & Engineering Team Outsourcing",
  description:
    "Insurance transformation and engineering team outsourcing. Blackroid helps insurers become AI-native and provides accountable engineering delivery across industries.",
  path: "/services",
});

export default function ServicesPage() {
  const managed = serviceGroups.managed;
  const technology = serviceGroups.technology;

  return (
    <>
      <PageHero title="Your operations. Our responsibility." compact />

      <section className="bg-white py-16 lg:py-28">
        <div className="container-site">
          <ServicesList items={services.filter((s) => s.group === "managed")} />
          {managed.note && <p className="mt-6 text-sm text-muted">{managed.note}</p>}
        </div>
      </section>

      {services
        .filter((s) => s.group === "technology")
        .map((s) => (
          <EnterpriseSection
            key={s.slug}
            service={s}
            label={technology.title}
            heading="Engineering capability, without building your own team."
          />
        ))}

      <CtaBand />
    </>
  );
}

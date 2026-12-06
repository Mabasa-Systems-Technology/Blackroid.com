import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s
    ? pageMetadata({ title: s.title + ": Proposed Service", description: s.short, path: "/services/" + s.slug })
    : {};
}
export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: s.title + ": Proposed Service",
          description: s.short,
          url: site.url + "/services/" + s.slug,
          isPartOf: { "@id": site.url + "/#website" },
        }}
      />
      <PageHero title={s.title} lead={s.intro} compact />
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-title font-light">Potential scope</h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-line-strong border-y border-line-strong">
              {s.capabilities.map((c) => (
                <li key={c} className="py-5 text-lg">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-7 leading-relaxed text-ink-soft">
              Each workload is scoped with agreed responsibilities, specialist capacity, data handling rules and
              measures of success. The insurer retains decision authority unless explicitly agreed and appropriately
              authorised.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink href={"/contact?service=" + encodeURIComponent(s.title)} arrow={false}>
                Discuss this workload
              </ButtonLink>
              <Link href="/services" className="text-accent underline underline-offset-4">
                All proposed service areas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

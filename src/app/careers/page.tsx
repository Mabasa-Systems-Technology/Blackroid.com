import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Careers",
  description:
    "Contact Blackroid about future opportunities in insurance operations as the company validates its service model.",
  path: "/careers",
});
export default function CareersPage() {
  return (
    <>
      <PageHero
        title="People make the service."
        lead="We are shaping an insurance operations company built around specialist expertise and accountable delivery."
        compact
      />
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site max-w-4xl">
          <h2 className="text-title font-light">Interested in future opportunities?</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Blackroid is in customer discovery and is still defining its operational staffing needs. If you have
            relevant insurance operations experience, you can introduce yourself by email. Role availability and
            requirements will be confirmed directly.
          </p>
          <a
            href={"mailto:" + site.publicEmail + "?subject=Careers%20enquiry"}
            className="mt-7 inline-block text-accent underline underline-offset-4"
          >
            {site.publicEmail}
          </a>
        </div>
      </section>
    </>
  );
}

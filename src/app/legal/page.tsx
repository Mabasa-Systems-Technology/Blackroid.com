import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Legal Information",
  description:
    "Company and website information for Blackroid, including the status of proposed services and links to privacy and security information.",
  path: "/legal",
});
export default function LegalPage() {
  return (
    <>
      <PageHero title="Company and website information." compact />
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site max-w-4xl space-y-8 text-lg leading-relaxed text-ink-soft">
          <div>
            <h2 className="text-title font-light text-ink">Company</h2>
            <p className="mt-4">
              {site.legalName}, Johannesburg, South Africa. Company registration details and the final privacy policy
              remain subject to confirmation and review.
            </p>
          </div>
          <div>
            <h2 className="text-title font-light text-ink">Proposed services</h2>
            <p className="mt-4">
              Blackroid is conducting customer discovery. Service descriptions explain areas under exploration and do
              not confirm availability, regulatory authorisation or a commitment to handle live insurance work. Any
              engagement requires a separately agreed scope and terms.
            </p>
          </div>
          <div>
            <h2 className="text-title font-light text-ink">Further information</h2>
            <p className="mt-4">
              <Link href="/privacy" className="text-accent underline">
                Privacy policy (draft)
              </Link>{" "}
              ·{" "}
              <Link href="/security" className="text-accent underline">
                Security and accountability
              </Link>{" "}
              ·{" "}
              <Link href="/contact" className="text-accent underline">
                Contact
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { getService } from "@/lib/services";
import insurancePhoto from "../../../public/images/insurance-team.webp";
import insuranceReview from "../../../public/images/insurance-review.webp";
import engineeringMeeting from "../../../public/images/enterprise-meeting.webp";
import engineeringPhoto from "../../../public/images/enterprise-engineering.webp";

export const metadata = pageMetadata({
  title: "Insurance Transformation & Engineering Team Outsourcing",
  description:
    "Insurance transformation and dedicated engineering teams. Blackroid helps insurers improve operations and businesses build, operate and scale technology.",
  path: "/services",
});

const offerings = [
  {
    slug: "insurance-operations",
    audience: "For insurance businesses",
    description: "Redesign operations, strengthen decisions and improve policyholder service.",
    capabilities: [
      "Operating model redesign",
      "Risk and decision frameworks",
      "Systems integration",
      "Policyholder experience",
    ],
    image: insurancePhoto,
    imageAlt: "Colleagues reviewing insurance operations",
    secondaryImage: insuranceReview,
    secondaryAlt: "Colleagues reviewing a case at a laptop",
    portrait: false,
    href: "/services/insurance-operations",
    action: "Explore insurance transformation",
  },
  {
    slug: "enterprise-engineering",
    audience: "For businesses across industries",
    description: "Dedicated engineering teams to build, operate and scale your technology. We manage delivery.",
    capabilities: [
      "Software and AI engineering",
      "Data engineering and science",
      "Architecture, integration and cloud",
      "Ongoing engineering support",
    ],
    image: engineeringMeeting,
    imageAlt: "A team meeting around a conference table",
    secondaryImage: engineeringPhoto,
    secondaryAlt: "Engineers reviewing code together",
    portrait: true,
    href: "/outsourced-development",
    action: "Explore engineering teams",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Your operations. Our responsibility."
        background={<div className="absolute inset-0 bg-navy-950" />}
        compact
      />

      <div className="container-site divide-y divide-line-strong">
        {offerings.map((offer) => (
          <section
            key={offer.slug}
            aria-labelledby={`${offer.slug}-title`}
            className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 lg:gap-20 lg:py-20"
          >
            <div className={`relative ${offer.portrait ? "pb-16 sm:pb-24" : "pb-14 sm:pb-20"}`}>
              <div className="relative ml-auto aspect-[3/2] w-[88%] overflow-hidden rounded-[4px] rounded-tr-[56px] bg-paper">
                <Image
                  src={offer.image}
                  alt={offer.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1360px) 520px, (min-width: 768px) 40vw, 88vw"
                  className="object-cover"
                />
              </div>
              <div
                className={`absolute bottom-0 left-0 overflow-hidden rounded-[4px] border-[6px] border-white bg-paper sm:border-8 ${offer.portrait ? "aspect-[2/3] w-[38%]" : "aspect-[3/2] w-[50%]"}`}
              >
                <Image
                  src={offer.secondaryImage}
                  alt={offer.secondaryAlt}
                  fill
                  placeholder="blur"
                  sizes={offer.portrait
                    ? "(min-width: 1360px) 225px, (min-width: 768px) 18vw, 38vw"
                    : "(min-width: 1360px) 295px, (min-width: 768px) 23vw, 50vw"}
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted">{offer.audience}</p>
              <h2 id={`${offer.slug}-title`} className="mt-4 text-title font-light">
                {getService(offer.slug)!.title}
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{offer.description}</p>
              <ul className="mt-7 divide-y divide-line border-y border-line">
                {offer.capabilities.map((capability) => (
                  <li key={capability} className="py-3 text-base text-ink-soft">
                    {capability}
                  </li>
                ))}
              </ul>
              <ButtonLink href={offer.href} arrow={false} className="mt-8">
                {offer.action}
              </ButtonLink>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

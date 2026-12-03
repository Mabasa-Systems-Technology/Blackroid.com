import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { CalendarCheck, CalendarX, Clock, Hourglass, Plus, UserCheck, UserX, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { unsplash } from "@/lib/site";
import teamsHero from "../../../public/images/dedicated-teams.webp";

export const metadata = pageMetadata({
  title: "Engineering Team Outsourcing: Dedicated Delivery Partner",
  description:
    "Build, operate and scale technology with Blackroid, a Johannesburg engineering partner for software, AI, data, integration, cloud and ongoing support.",
  path: "/outsourced-development",
});

const pains = [
  { icon: Hourglass, title: "Delivery exceeds internal capacity." },
  { icon: UserX, title: "Technical ownership is unclear." },
  { icon: CalendarX, title: "Systems are hard to operate and scale." },
];

const hubs = [
  {
    country: "South Africa",
    line: "Direction, design and delivery oversight.",
    time: "SAST, UTC+2",
    image: unsplash("photo-1580060839134-75a5edca2e99"),
    alt: "Aerial view of Cape Town with the mountain behind it",
  },
  {
    country: "Pakistan",
    line: "Engineering, testing and support.",
    time: "PKT, UTC+5",
    image: unsplash("photo-1759323050124-eb669cec0b72"),
    alt: "Aerial view of a coastal city in Pakistan",
  },
  {
    country: "United Kingdom",
    line: "Client engagement in the UK.",
    time: "UK time, UTC+0 / +1",
    image: unsplash("photo-1549483249-f0b359d1e289"),
    alt: "The London skyline and the River Thames",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Dedicated capability",
    text: "Software, AI, data, integration and cloud engineering scoped to your needs.",
  },
  { icon: CalendarCheck, title: "Accountable delivery", text: "Agreed milestones, acceptance criteria and regular reporting." },
  { icon: UserCheck, title: "Technical ownership", text: "Architecture, implementation and operational support under one partner." },
  { icon: Clock, title: "Long-term support", text: "Build, operate and scale without establishing an internal team." },
];

const faqs = [
  {
    q: "Who is responsible for technical delivery?",
    a: "Blackroid manages the dedicated engineering team and takes responsibility for the agreed technical scope. You retain business priorities, governance and approval of the work.",
  },
  {
    q: "Does the partnership include ongoing support?",
    a: "The scope can cover software and AI engineering, data engineering and data science, enterprise integration, cloud infrastructure, architecture and ongoing operational support. Responsibilities and service expectations are agreed before work begins.",
  },
  {
    q: "How is it priced?",
    a: "We assess your delivery objectives, systems and support needs, then propose the scope, team, milestones and commercial terms.",
  },
];

export default function OutsourcedDevelopmentPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const enquiry = "/outsourced-development/proposal";

  return (
    <>
      <JsonLd data={faqLd} />
      <PageHero
        title="Stop recruiting. Start delivering."
        lead="Dedicated technology and engineering capability across industries. We take responsibility for agreed delivery so you can build, operate and scale without managing an internal technology team."
        background={
          <>
            <Image
              src={teamsHero}
              alt=""
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/60 to-navy-950/40" />
          </>
        }
      >
        <div className="mt-12">
          <ButtonLink href={enquiry} variant="light">
            Discuss engineering delivery
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <h2 className="text-headline font-light text-balance">Sound familiar?</h2>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-3 lg:mt-16">
            {pains.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08}>
                  <div className="border-t border-ink pt-6">
                    <span className="flex size-14 items-center justify-center rounded-full border border-line-strong bg-white text-accent">
                      <p.icon aria-hidden="true" strokeWidth={1.5} className="size-7" />
                    </span>
                    <p className="mt-6 text-2xl font-light tracking-tight lg:text-3xl">{p.title}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <p className="mt-14 max-w-3xl text-title font-light text-balance text-accent">
              Entrust technical delivery to a long-term partner, from architecture and engineering to ongoing operations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-36">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <h2 className="text-headline font-light text-balance">What you get.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className="h-full">
                <article className="h-full bg-white p-8 lg:p-10">
                  <b.icon aria-hidden="true" strokeWidth={1.25} className="size-8 text-accent" />
                  <h3 className="mt-10 text-2xl font-light tracking-tight">{b.title}</h3>
                  <p className="mt-2 text-ink-soft">{b.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-page offer over a photo */}
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src={unsplash("photo-1584169417032-d34e8d805e8b")}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/75" />
        <div className="container-site py-24 lg:py-32">
          <Reveal className="max-w-3xl">
            <h2 className="text-headline font-light text-balance">
              Tell us what you need to build, operate or scale. We will propose the delivery approach.
            </h2>
            <ButtonLink href={enquiry} variant="light" className="mt-10">
              Discuss engineering delivery
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-36">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <h2 className="text-headline font-light text-balance">One team. Three hubs.</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
            {hubs.map((h, i) => (
              <Reveal key={h.country} delay={i * 0.1} className="h-full">
                <article className="overflow-hidden rounded-[4px] bg-paper">
                  <div className="relative aspect-[16/9] bg-navy-900">
                    <Image
                      src={h.image}
                      alt={h.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 lg:p-10">
                    <h3 className="text-[2rem] font-light tracking-tight lg:text-[2.25rem]">{h.country}</h3>
                    <p className="mt-3 text-lg text-ink-soft">{h.line}</p>
                    <p className="mt-6 text-sm text-muted">{h.time}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 lg:py-36">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-title font-light">Frequently asked.</h2>
          </Reveal>
          <div className="border-t border-line-strong lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line-strong">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to build, operate and scale?" body="Define the technical responsibilities you need a long-term partner to own." cta="Discuss engineering delivery" href={enquiry} />
    </>
  );
}

import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { BarChart3, Cpu, Gauge, Landmark, PackageCheck, ShieldCheck, Target, UserCheck } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { Leadership } from "@/components/Leadership";
import { team } from "@/lib/team";
import { Principles } from "@/components/Principles";
import { Reveal } from "@/components/ui/Reveal";
import { unsplash } from "@/lib/site";
import markLight from "../../../public/brand/mark-light.png";
import aboutHero from "../../../public/images/about-hero.webp";

export const metadata = pageMetadata({
  title: "About Blackroid: Insurance Operations and Specialist Teams",
  description:
    "Blackroid helps insurers simplify operations with intelligent technology and specialist people, while helping organisations access the expertise they need.",
  path: "/about",
});

const principles = [
  { icon: Target, label: "Business outcomes before technology" },
  { icon: PackageCheck, label: "Accountable delivery" },
  { icon: Gauge, label: "Transformation, not tool adoption" },
  { icon: UserCheck, label: "Intelligence built into the operating model" },
  { icon: BarChart3, label: "Progress measured against agreed outcomes" },
];

const focus = [
  { icon: ShieldCheck, label: "Transformation focus: Insurance" },
  { icon: Landmark, label: "Operating models, risk and policyholder experience" },
  { icon: Cpu, label: "Engineering Team Outsourcing across industries" },
];

// The About page shows these three, in this order; the rest are on /leadership.
const featuredLeaders = [
  "Founder & Chief Executive Officer",
  "Head of Engineering & Delivery",
  "Chief Financial Officer",
].flatMap((role) => team.filter((m) => m.role === role));

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src={aboutHero}
            alt=""
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy-950/55" />
        </div>
        <div className="container-site grid items-center gap-12 pt-40 pb-16 lg:min-h-[72svh] lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-7">
            <h1 className="rise text-headline font-light text-balance">We earn responsibility for the work.</h1>
          </div>
          {/* The official B monogram, large, to balance the text column. */}
          <div aria-hidden="true" className="hidden lg:col-span-5 lg:flex lg:justify-end">
            <Image src={markLight} alt="" priority className="h-[22rem] w-auto" />
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-36">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2 className="text-headline font-light text-balance">About.</h2>
            </Reveal>
            <Reveal
              delay={0.1}
              className="space-y-6 text-lg leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7"
            >
              <p>
                Blackroid helps insurers run difficult operational work with intelligent technology and specialist
                people. We are building an AI-native services company around the work that matters.
              </p>
              <p>
                We start with insurance. We help insurers lower operating costs, make claims easier to manage and give
                customers a better service by taking on the work that slows teams down.
              </p>
              <p>
                We also help organisations access the people they need, including engineers, scientists, researchers
                and insurance specialists, without having to build every capability in-house.
              </p>
              <p>
                We bring capable people together with intelligent computing infrastructure to get real work done. We
                focus on the outcome, not on selling software or handing over a set of recommendations.
              </p>
              <p>
                Our goal is simple: make it easier for organisations to find expertise, run their operations and solve
                hard problems.
              </p>
              <p className="font-medium text-ink">
                We solve what slows your business down.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-2">
            {[
              { title: "Our principles", items: principles },
              { title: "Where we focus", items: focus },
            ].map((panel, i) => (
              <Reveal key={panel.title} delay={i * 0.1} className="h-full">
                <div className="h-full rounded-[4px] border border-line bg-paper p-8 lg:p-12">
                  <h3 className="text-2xl font-light tracking-tight lg:text-3xl">{panel.title}</h3>
                  <ul className="mt-8 space-y-5">
                    {panel.items.map((item) => (
                      <li key={item.label} className="flex items-center gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-white text-accent">
                          <item.icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
                        </span>
                        <span className="text-lg text-ink">{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Leadership members={featuredLeaders} viewAll />

      <section className="relative isolate -mt-20 overflow-hidden rounded-t-[3rem] bg-navy-950 lg:-mt-28 lg:rounded-t-[6rem]">
        <div className="relative aspect-[16/9] max-h-[640px] w-full sm:aspect-[21/9]">
          <Image
            src={unsplash("photo-1636706519609-988babca3dd5")}
            alt="Aerial view of the Johannesburg skyline"
            fill
            sizes="100vw"
            className="object-cover opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"
          />
          <div className="container-site absolute inset-x-0 bottom-0 pb-10">
            <p className="max-w-xl text-xl font-light text-white lg:text-2xl">Based in Johannesburg, South Africa.</p>
          </div>
        </div>
      </section>

      <Principles />
      <CtaBand />
    </>
  );
}

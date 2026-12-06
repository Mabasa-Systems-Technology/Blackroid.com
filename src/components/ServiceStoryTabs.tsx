"use client";

import Image from "next/image";
import {
  AlertCircle,
  BadgeDollarSign,
  CalendarCheck2,
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stories = [
  {
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=82",
    alt: "An insurance operations team coordinating a case",
    badge: "Claim handler",
    icon: UserRound,
    headline: "Claims move without the chase.",
    copy: "A handler owns the next step, so customers do not have to chase an update.",
    events: [
      [Wrench, "Handler assigned"],
      [CalendarCheck2, "Repair booked"],
      [BadgeDollarSign, "Payment approved"],
    ],
  },
  {
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=82",
    alt: "An insurance operations team working together",
    badge: "Operations team",
    icon: Users,
    headline: "Dedicated people for defined work.",
    copy: "A supervised team takes care of the agreed workload while your team keeps control.",
    events: [
      [UserRound, "Specialist assigned"],
      [CheckCircle2, "Work checked"],
      [Users, "Handover clear"],
    ],
  },
  {
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=82",
    alt: "Colleagues reviewing insurance information",
    badge: "Document review",
    icon: FileCheck2,
    headline: "Fewer avoidable document delays.",
    copy: "Checks catch missing information before it slows the claim or sends work back to the queue.",
    events: [
      [FileCheck2, "Document received"],
      [AlertCircle, "Missing detail flagged"],
      [CheckCircle2, "Ready for review"],
    ],
  },
  {
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=82",
    alt: "An insurance support team helping customers",
    badge: "Customer support",
    icon: MessageCircle,
    headline: "Customers know what happens next.",
    copy: "Approved updates keep customers informed through each handover, with people ready for exceptions.",
    events: [
      [MessageCircle, "Update sent"],
      [CalendarCheck2, "Next step booked"],
      [UserRound, "Customer informed"],
    ],
  },
] as const;

export function ServiceStoryTabs() {
  const [active, setActive] = useState(0);
  const panels = useRef<Array<HTMLDivElement | null>>([]);
  const current = stories[active];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isFinite(index)) setActive(index);
        });
      },
      { threshold: 0.55, rootMargin: "-12% 0px -30%" },
    );

    panels.current.forEach((panel) => panel && observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Blackroid proposed insurance operations" className="py-14 lg:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <div className="relative mx-auto w-full max-w-2xl bg-navy-950 p-5 sm:p-8">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper">
              {stories.map((story, index) => (
                <Image
                  key={story.badge}
                  src={story.image}
                  alt={index === active ? story.alt : ""}
                  fill
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className={`object-cover transition-[opacity,transform] duration-700 ${index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
                  priority={index === 0}
                />
              ))}

              <div className="absolute left-0 top-8 w-[78%] max-w-[25rem] sm:top-12">
                <div className="flex items-center gap-3 rounded-tr-[18px] bg-navy-950 px-5 py-3 text-sm font-medium text-white shadow-lg">
                  <current.icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.8} />
                  {current.badge}
                </div>
                <div className="rounded-br-[30px] bg-white px-5 py-5 text-ink shadow-2xl sm:px-6 sm:py-6">
                  <div className="space-y-3">
                    {current.events.map(([Icon, label]) => (
                      <div key={label} className="flex items-center gap-4 text-base sm:text-lg">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-paper text-ink-soft">
                          <Icon aria-hidden="true" className="size-4" />
                        </span>
                        <span>{label}</span>
                        <UserRound aria-hidden="true" className="ml-auto size-5 rounded-full bg-navy-950 p-1 text-white" strokeWidth={2} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="sticky top-28 flex min-h-[24rem] items-center">
            <article key={current.badge} className="max-w-xl animate-in fade-in duration-500">
              <h2 className="text-title font-light text-ink text-balance">{current.headline}</h2>
              <p className="mt-5 text-base leading-relaxed text-ink-soft">{current.copy}</p>
            </article>
          </div>
          <div aria-hidden="true">
            {stories.map((story, index) => (
              <div
                key={story.badge}
                ref={(node) => {
                  panels.current[index] = node;
                }}
                data-index={index}
                className="h-[62svh]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

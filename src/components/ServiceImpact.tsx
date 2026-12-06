"use client";

import Image from "next/image";
import { BadgeDollarSign, CalendarCheck2, FileCheck2, UserRound, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import operationsImage from "../../public/images/insurance-operations.webp";

const scenes = [
  {
    label: "Claim owner",
    icon: UserRound,
    events: [
      [Wrench, "Handler assigned"],
      [FileCheck2, "Documents checked"],
      [CalendarCheck2, "Next step confirmed"],
    ],
  },
  {
    label: "Operations team",
    icon: Wrench,
    events: [
      [FileCheck2, "Information complete"],
      [CalendarCheck2, "Repair booked"],
      [BadgeDollarSign, "Payment approved"],
    ],
  },
  {
    label: "Customer update",
    icon: CalendarCheck2,
    events: [
      [UserRound, "Customer informed"],
      [Wrench, "Work in progress"],
      [BadgeDollarSign, "Claim settled"],
    ],
  },
] as const;

export function ServiceImpact() {
  const [active, setActive] = useState(0);
  const [visibleEvents, setVisibleEvents] = useState(0);
  const scene = scenes[active];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % scenes.length), 5600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setVisibleEvents(0);
    const timers = scene.events.map((_, index) =>
      window.setTimeout(() => setVisibleEvents(index + 1), 450 + index * 650),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [active, scene.events]);

  return (
    <section aria-labelledby="service-impact-title" className="bg-navy-950 py-16 text-white lg:py-24">
      <style>{`@keyframes blackroid-impact-event { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      <div className="container-site grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <h2 id="service-impact-title" className="max-w-xl text-headline font-light text-balance">
            Impact in practice.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
            Clear ownership, specialist support and a better next step for the customer.
          </p>
        </div>

        <div
          className="relative overflow-hidden rounded-[4px] bg-navy-900 p-5 shadow-2xl sm:p-8"
          role="region"
          aria-label="Illustrated insurance operations flow"
        >
          <Image
            src={operationsImage}
            alt="Insurance operations team supporting a customer case"
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="scale-105 object-cover opacity-80 transition-transform duration-[7000ms] ease-out"
          />
          <div className="absolute inset-0 bg-navy-950/35" aria-hidden="true" />
          <div className="relative min-h-[23rem] sm:min-h-[27rem]">
            <div className="flex items-center justify-between text-xs text-white/75">
              <span>Blackroid operations · Impact in practice</span>
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#51d88a]" aria-hidden="true" />
                Operating model
              </span>
            </div>

            <div className="absolute inset-x-0 top-12 max-w-[27rem] overflow-hidden rounded-r-[32px] rounded-bl-[4px] bg-white text-ink shadow-2xl sm:top-14">
              <div className="flex items-center gap-3 bg-navy-950 px-5 py-4 text-sm font-medium text-white">
                <scene.icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                {scene.label}
              </div>
              <div className="min-h-[11rem] space-y-3 p-5 sm:p-6" aria-live="polite">
                {scene.events.slice(0, visibleEvents).map(([Icon, text]) => (
                  <div key={text} className="flex items-center gap-4 text-lg" style={{ animation: "blackroid-impact-event 500ms cubic-bezier(.16,1,.3,1) both" }}>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-paper text-ink-soft">
                      <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
                    </span>
                    <span>{text}</span>
                    <span className="ml-auto flex size-7 items-center justify-center rounded-full bg-navy-950 text-xs text-white">✓</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-2 text-xs text-white/80">
              {[
                ["Ownership", "Assigned"],
                ["Queue", "Reviewed"],
                ["Next step", "Clear"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[4px] border border-white/15 bg-navy-950/45 px-3 py-2 backdrop-blur-sm">
                  <span className="block text-white/50">{label}</span>
                  <strong className="mt-1 block font-medium text-white">{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

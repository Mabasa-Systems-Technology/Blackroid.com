"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const moments = [
  {
    lead: "Things go wrong.",
    term: "Claims stall.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=82",
    alt: "An insurance team reviewing a customer claim",
    accent: "text-[#0077b6]",
  },
  {
    lead: "Documents go missing.",
    term: "Teams chase.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=82",
    alt: "Colleagues checking documents together",
    accent: "text-[#e85d04]",
  },
  {
    lead: "Decisions slow.",
    term: "Customers wait.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=82",
    alt: "A customer support team working together",
    accent: "text-[#7b2cbf]",
  },
  {
    lead: "We can simplify",
    term: "what happens next.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=82",
    alt: "An operations team coordinating the next step",
    accent: "text-[#008f5a]",
  },
] as const;

export function InsuranceStoryScroll() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const steps = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isFinite(index)) return;
          setActive(index);
          setSeen((current) => (current.includes(index) ? current : [...current, index]));
        });
      },
      { threshold: 0.6, rootMargin: "-15% 0px -35%" },
    );

    steps.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Insurance operations in context" className="bg-white py-20 lg:py-32">
      <div className="container-site">
        <div className="relative mt-14">
          <div className="sticky top-20 z-10 self-start bg-white pb-6 lg:top-28">
            <p
              className="max-w-5xl text-headline font-light leading-[1.05] text-balance"
              style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}
            >
              {moments.map((moment, index) => (
                <span key={moment.term} className="mr-2">
                  <span className="text-muted">{moment.lead} </span>
              <span className={`${moment.accent} transition-all duration-500 ${index === active ? "font-medium opacity-100" : "opacity-45"}`}>
                    {moment.term}
                  </span>{" "}
                </span>
              ))}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {moments.map((moment, index) => {
                const visible = seen.includes(index);
                const selected = active === index;
                return (
                  <div
                    key={moment.term}
                    className={`relative aspect-[4/5] overflow-hidden rounded-[4px] bg-paper transition-[opacity,transform,box-shadow] duration-700 ${
                      visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-20 scale-[0.97] opacity-0"
                    } ${selected ? "shadow-[0_18px_45px_-22px_rgb(0_20_47/0.5)]" : ""}`}
                  >
                    <Image
                      src={moment.image}
                      alt={visible ? moment.alt : ""}
                      fill
                      sizes="(min-width: 1024px) 24vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none">
            {moments.map((moment, index) => (
              <div
                key={moment.term}
                ref={(node) => {
                  steps.current[index] = node;
                }}
                data-index={index}
                className="h-[58svh]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

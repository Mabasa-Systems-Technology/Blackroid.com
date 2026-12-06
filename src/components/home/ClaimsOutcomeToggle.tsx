"use client";

import Image from "next/image";
import { CarFront, Mail, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import claimsClosed from "../../../public/images/claims-closed.png";
import claimsSorted from "../../../public/images/claims-sorted.png";

type State = "closed" | "sorted";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.25a9.74 9.74 0 0 0-8.42 14.65L2.25 21.75l5.02-1.3A9.75 9.75 0 1 0 12 2.25Zm0 17.8a8.03 8.03 0 0 1-4.1-1.13l-.3-.18-2.98.77.8-2.9-.2-.3A8.05 8.05 0 1 1 12 20.05Zm4.42-5.96c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.17-.7-.62-1.17-1.39-1.3-1.63-.14-.24-.01-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.68 2.56 4.07 3.59.57.25 1.01.4 1.36.52.57.18 1.1.16 1.51.1.46-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center justify-center overflow-hidden rounded-[5px] bg-white text-[9px] font-semibold leading-none text-ink ${className ?? ""}`}>
      <span className="flex w-full justify-center bg-[#e64b4b] py-0.5 text-[6px] font-bold tracking-wide text-white">TUE</span>
      <span className="py-1 text-[12px]">14</span>
    </span>
  );
}

function SanlamIcon({ className }: { className?: string }) {
  return <span className={`flex items-center justify-center text-[9px] font-semibold lowercase tracking-tight ${className ?? ""}`}>sanlam</span>;
}

const content = {
  closed: {
    title: "A closed claim isn’t a sorted one.",
    term: "closed",
    definition: "A claim that has been processed, a decision made, and the case officially finished.",
    timeline: ["Day 1", "Day 4", "Day 9", "Day 15"],
    cards: [
      [Mail, "Automatic reply", "Your claim is in a queue. Please allow time for a reply.", "Day 1"],
      [Phone, "Missed call", "Sorry we missed you. Please call us back to discuss your claim.", "Day 4"],
      [MessageCircle, "Claim update", "Your claim has been passed to another team. They will be in touch.", "Day 9"],
      [SanlamIcon, "Sanlam", "Your claim is now closed. Thank you for your patience.", "Day 15"],
    ],
  },
  sorted: {
    title: "A sorted claim leaves nothing hanging.",
    term: "sorted",
    definition: "The customer’s problem is resolved and the next step is clear.",
    timeline: ["09:12", "09:40", "11:20", "18:29"],
    cards: [
      [WhatsAppIcon, "WhatsApp", "I’ve got this from here.", "09:12"],
      [CarFront, "Replacement vehicle", "Arranged by your handler.", "09:40"],
      [CalendarIcon, "Calendar", "Repair booked for your van.", "11:20"],
      [SanlamIcon, "Sanlam", "You’ve received your settlement.", "18:29"],
    ],
  },
} as const;

const images = {
  closed: { src: claimsClosed, alt: "A customer waiting for an insurance claim update" },
  sorted: { src: claimsSorted, alt: "Happy insurance colleagues completing work together" },
} as const;

export function ClaimsOutcomeToggle() {
  const [state, setState] = useState<State>("closed");
  const [manual, setManual] = useState(false);
  const [visibleCards, setVisibleCards] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const current = content[state];

  useEffect(() => {
    if (manual) return;
    const section = sectionRef.current;
    if (!section) return;
    const onScroll = () => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.35) setState("sorted");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [manual]);

  useEffect(() => {
    setVisibleCards(0);
    const timers = current.cards.map((_, index) =>
      window.setTimeout(() => setVisibleCards(index + 1), 350 + index * 450),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [state, current.cards]);

  const chooseState = (next: State) => {
    setManual(true);
    setState(next);
  };

  return (
    <section ref={sectionRef} aria-labelledby="claims-outcome-title" className="bg-white py-20 lg:py-32">
      <style>{`@keyframes blackroid-claim-card-in { from { opacity: 0; transform: translateY(12px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }`}</style>
      <div className="container-site grid items-center gap-12 lg:grid-cols-[0.9fr_1fr_0.95fr] lg:gap-16">
        <div className="overflow-hidden rounded-[4px] bg-paper">
          <Image
            key={state}
            src={images[state].src}
            alt={images[state].alt}
            width={images[state].src.width}
            height={images[state].src.height}
            priority
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="block h-auto w-full"
          />
        </div>

        <div className="text-center">
          <h2 id="claims-outcome-title" className="text-headline font-light text-balance">
            {current.title}
          </h2>

          <div className="mt-9 flex items-center justify-center gap-4 text-lg">
            <button type="button" aria-pressed={state === "closed"} onClick={() => chooseState("closed")} className={state === "closed" ? "font-medium text-ink" : "text-muted"}>
              Closed
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={state === "sorted"}
              aria-label="Toggle between closed and sorted claim states"
              onClick={() => chooseState(state === "closed" ? "sorted" : "closed")}
              className={`relative h-11 w-24 rounded-full p-1.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${state === "sorted" ? "bg-navy-950" : "bg-[#c8cbd2]"}`}
            >
              <span className={`block size-8 rounded-full bg-white shadow-sm transition-transform duration-300 ${state === "sorted" ? "translate-x-12" : "translate-x-0"}`} />
            </button>
            <button type="button" aria-pressed={state === "sorted"} onClick={() => chooseState("sorted")} className={state === "sorted" ? "font-medium text-ink" : "text-muted"}>
              Sorted
            </button>
          </div>

          <div className="mt-10">
            <p className="text-lg font-medium text-ink">{current.term}</p>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">{current.definition}</p>
          </div>
        </div>

        <div aria-live="polite" className="space-y-4">
          {current.cards.slice(0, visibleCards).map(([Icon, label, text, time]) => (
            <article
              key={`${state}-${label}`}
              className="flex items-center gap-4 rounded-[26px] border border-black/5 bg-white/95 px-5 py-4 shadow-[0_18px_42px_-24px_rgb(0_20_47/0.5)]"
              style={{ animation: "blackroid-claim-card-in 500ms cubic-bezier(.16,1,.3,1) both" }}
            >
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-[14px] text-white ${label === "Automatic reply" ? "bg-[#1687f5]" : label === "Missed call" ? "bg-[#42df58]" : label === "Claim update" ? "bg-[#1acb43]" : label === "WhatsApp" ? "bg-[#25D366]" : label === "Calendar" ? "border border-line bg-paper text-ink" : label === "Sanlam" ? "bg-[#007f68]" : "bg-accent"}`}>
                <Icon aria-hidden="true" className={label === "Sanlam" ? "size-9" : "size-5"} />
              </span>
              <p className="min-w-0 flex-1 text-left text-sm leading-snug text-ink">
                <strong className="block font-medium">{label}</strong>
                <span className="text-ink-soft">{text}</span>
              </p>
              <time className="self-start whitespace-nowrap text-xs text-muted">{time}</time>
            </article>
          ))}
          <div className="hidden items-center justify-between border-t-2 border-navy-950 pt-3 text-sm text-muted sm:flex">
            {current.timeline.map((time) => <span key={time}>{time}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

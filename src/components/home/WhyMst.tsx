import { Gauge, Target, Timer } from "lucide-react";
import { Reveal } from "../ui/Reveal";

export const benefits = [
  { icon: Gauge, title: "Lower operating cost", text: "Less repetitive administration." },
  { icon: Timer, title: "More operational capacity", text: "Defined work handled by dedicated people." },
  { icon: Target, title: "Clearer customer experience", text: "Better updates. Fewer handovers." },
];

export function WhyMst() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-4">
          <h2 className="max-w-sm text-headline font-light text-balance">Outcomes we work towards.</h2>
        </Reveal>

        <ol className="border-t border-ink lg:col-span-8">
          {benefits.map((b, i) => (
            <li key={b.title} className="border-b border-line-strong">
              <Reveal delay={i * 0.08}>
                <article className="group grid gap-5 py-7 transition-colors duration-300 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8">
                  <span className="flex size-11 items-center justify-center rounded-full border border-line-strong text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <b.icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-light tracking-tight lg:text-3xl">{b.title}</h3>
                    <p className="mt-1 text-base text-ink-soft">{b.text}</p>
                  </div>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

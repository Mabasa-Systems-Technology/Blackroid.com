import { ButtonLink } from "./ui/Button";
export function CtaBand({
  title = "Tell us about the workload.",
  body = "We are speaking with insurers about operational bottlenecks and outsourcing opportunities. Start with an enquiry, and we will reply by email.",
  cta = "Get started",
  href = "/contact",
}: {
  title?: string;
  body?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="bg-navy-950 py-16 text-white lg:py-24">
      <div className="container-site grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-title font-light">{title}</h2>
          {body && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{body}</p>}
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <ButtonLink href={href} variant="light" arrow={false}>
            {cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

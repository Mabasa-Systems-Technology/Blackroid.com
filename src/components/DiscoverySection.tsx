import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

export function DiscoverySection() {
  return (
    <section id="get-started" aria-labelledby="discovery-title" className="scroll-mt-28 bg-paper py-16 lg:py-24">
      <div className="container-site grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="discovery-title" className="text-headline font-light">
            Tell us where work gets held up.
          </h2>
          <a href={"mailto:" + site.publicEmail} className="mt-7 inline-block text-accent underline underline-offset-4">
            {site.publicEmail}
          </a>
        </div>
        <div className="lg:col-span-7">
          <ContactForm publicEmail={site.publicEmail} />
        </div>
      </div>
    </section>
  );
}

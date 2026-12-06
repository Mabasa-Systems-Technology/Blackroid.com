import Image from "next/image";
import Link from "next/link";
import { Logo } from "./ui/Logo";
import { SocialLinks } from "./SocialLinks";
import { site } from "@/lib/site";
import wordmark from "../../public/brand/wordmark-light.png";

const link = "text-[0.9375rem] leading-snug text-white/70 transition-colors hover:text-white focus-visible:text-white";
const heading = "mb-5 text-sm font-medium text-white";

const importantLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Outsourcing", href: "/outsourced-development" },
  { label: "Leadership", href: "/leadership" },
  { label: "Client Login", href: site.clientPortalUrl },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Terms & conditions", href: "/legal" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Security & accountability", href: "/security" },
  { label: "Legal information", href: "/legal" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="overflow-hidden bg-navy-950 text-white">
      <div className="container-site pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              Making insurance simpler for everyone. AI-native insurance operations, currently in customer discovery.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-9 lg:col-start-4 lg:gap-x-12">
            <div>
              <h2 className={heading}>Important links</h2>
              <ul className="space-y-3.5">
                {importantLinks.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("http") ? (
                      <a href={item.href} className={link}>
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className={link}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
                <li>
                  <a href="https://olyxee.com/careers" className={link} target="_blank" rel="noopener noreferrer">
                    Careers at Olyxee
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className={heading}>Legal &amp; policies</h2>
              <ul className="space-y-3.5">
                {legalLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={heading}>Contact</h2>
              <ul className="space-y-3.5">
                <li>
                  <a href={`mailto:${site.publicEmail}`} className={`${link} break-all`}>
                    {site.publicEmail}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone}`} className={link}>
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                    Chat on WhatsApp
                  </a>
                </li>
                <li>
                  <Link href="/contact" className={link}>
                    Contact us
                  </Link>
                </li>
                <li className="pt-2 text-white/70">
                  <SocialLinks className="gap-5 [&_svg]:size-5" />
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <p>{site.country}</p>
          </div>
        </div>
      </div>

      {/* A large, faint wordmark closes the page. */}
      <div aria-hidden="true" className="container-site select-none pt-10 pb-6">
        <Image src={wordmark} alt="" className="h-auto w-full opacity-[0.07]" />
      </div>
    </footer>
  );
}

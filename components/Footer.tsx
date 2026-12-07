import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site, services, nav, cta } from "@/lib/site";
import { LogoStacked } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/icons";

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark relative border-t border-line bg-surface">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amp-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LogoStacked className="w-36" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg-muted">
              WebAmp helps local businesses attract more customers, capture more leads and automate the busywork with modern websites,
              CRM, AI automation, booking and review systems.
            </p>
            <Button href={cta.consultation} size="sm" className="mt-6">
              Book a free consultation
            </Button>
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-fg">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-fg-muted transition-colors hover:text-fg">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-fg">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-fg-muted transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-fg">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-fg-muted">
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden className="size-4 text-fg-subtle" />
                {site.contact.email}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden className="size-4 text-fg-subtle" />
                {site.contact.phone}
              </li>
              <li className="flex items-center gap-2.5">
                <Clock aria-hidden className="size-4 text-fg-subtle" />
                {site.contact.hours}
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin aria-hidden className="size-4 text-fg-subtle" />
                {site.contact.location}
              </li>
            </ul>
            {socials.length > 0 ? (
              <ul className="mt-6 flex gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WebAmp on ${s.label}`}
                      className="flex size-9 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <SocialIcon label={s.label} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-xs text-fg-subtle">[Social links — add URLs in lib/site.ts]</p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-fg">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-fg">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

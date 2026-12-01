"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, cta, portalUrl } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header
      className={cn(
        "theme-dark fixed inset-x-0 top-0 z-50 border-b border-line bg-surface transition-shadow duration-300",
        scrolled && "shadow-[0_8px_30px_-12px_rgb(10_20_40/0.45)]",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <div className="px-5 sm:px-8">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm transition-colors",
                    isActive(item.href) ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {portalUrl && (
            <a href={portalUrl} className="rounded-full px-3 py-2 text-sm text-fg-muted transition-colors hover:text-fg">
              Client login
            </a>
          )}
          <Button href={cta.strategyCall} size="sm">
            Book a Free Strategy Call
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-xl text-fg ring-1 ring-line lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-surface px-3 pt-2 pb-5 sm:px-6 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[17px] text-fg hover:bg-tint-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {portalUrl && (
              <li>
                <a href={portalUrl} className="flex rounded-xl px-4 py-3.5 text-[17px] text-fg-muted hover:bg-tint-2">
                  Client login
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div className="mt-3 grid gap-2 border-t border-line pt-4">
          <Button href={cta.strategyCall} className="w-full" onClick={() => setOpen(false)}>
            Book a Free Strategy Call
          </Button>
          <Button href={cta.audit} variant="secondary" className="w-full" onClick={() => setOpen(false)}>
            Get a Free Website Audit
          </Button>
        </div>
      </div>
    </header>
  );
}

import {
  House, Snowflake, Wrench, Hammer, HardHat, SprayCan, Car, Building, Flower2, Toothbrush,
  Dumbbell, HeartPulse, UtensilsCrossed, Briefcase, Store, MonitorSmartphone, Bot, Funnel,
  Search, Megaphone, Star, ChartLine, type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "@/lib/site";

export const industryIcons: Record<string, LucideIcon> = {
  House, Snowflake, Wrench, Hammer, HardHat, SprayCan, Car, Building, Flower2, Toothbrush,
  Dumbbell, HeartPulse, UtensilsCrossed, Briefcase, Store,
};

export const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  websites: MonitorSmartphone,
  automation: Bot,
  "leads-crm": Funnel,
  seo: Search,
  marketing: Megaphone,
  reputation: Star,
  analytics: ChartLine,
};

/* Simple brand glyphs (lucide no longer ships brand icons). */
export function SocialIcon({ label, className }: { label: string; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  switch (label) {
    case "LinkedIn":
      return (<svg {...common}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm7 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92H10v-11Z"/></svg>);
    case "Instagram":
      return (<svg {...common}><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1Zm6-7.94a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.1 8.2c-.06-1.5-.4-2.83-1.5-3.92-1.09-1.09-2.42-1.43-3.92-1.5-1.55-.09-6.2-.09-7.75 0-1.5.07-2.83.41-3.92 1.5S2.58 6.7 2.5 8.2c-.09 1.55-.09 6.2 0 7.75.07 1.5.41 2.83 1.5 3.92s2.42 1.43 3.92 1.5c1.55.09 6.2.09 7.75 0 1.5-.07 2.83-.41 3.92-1.5 1.09-1.09 1.43-2.42 1.5-3.92.09-1.55.09-6.2 0-7.75Z"/></svg>);
    case "Facebook":
      return (<svg {...common}><path d="M13.5 21.5v-7.7h2.6l.4-3h-3V8.9c0-.87.24-1.46 1.49-1.46h1.6V4.75c-.28-.04-1.22-.12-2.32-.12-2.3 0-3.87 1.4-3.87 3.98v2.2H7.8v3h2.6v7.7h3.1Z"/></svg>);
    default:
      return (<svg {...common}><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.73H5.58l11.09 14.44Z"/></svg>);
  }
}

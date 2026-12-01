import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-amp-400 to-amp-600 text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_8px_30px_-8px_rgb(13_139_255/0.7)] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2)_inset,0_10px_40px_-6px_rgb(13_139_255/0.9)] hover:-translate-y-px",
  secondary:
    "bg-tint-2 text-fg ring-1 ring-inset ring-line hover:bg-tint-3 hover:ring-line-strong backdrop-blur",
  ghost: "text-fg-muted hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function Button({ href, children, variant = "primary", size = "md", className, arrow = true, onClick }: ButtonProps) {
  const external = isExternal(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      {arrow && (
        <Icon
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={2.2}
        />
      )}
    </>
  );
  const cls = cn(base, variants[variant], sizes[size], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {content}
    </Link>
  );
}

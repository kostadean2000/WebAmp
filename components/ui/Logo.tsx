import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** The official WebAmp logo: icon mark stacked above the "WebAmp" wordmark. Use on dark backgrounds. */
export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} aria-label="WebAmp — home" className={cn("flex items-center", className)}>
      <Image src="/webamp-logo.png" alt="WebAmp" width={486} height={241} priority className="h-[52px] w-auto" />
    </Link>
  );
}

/** Larger stacked logo (footer). Use on dark backgrounds. */
export function LogoStacked({ className }: { className?: string }) {
  return <Image src="/webamp-logo.png" alt="WebAmp" width={486} height={241} className={cn("h-auto w-40", className)} />;
}

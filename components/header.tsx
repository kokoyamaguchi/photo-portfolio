"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Bodas", href: "/bodas" },
  { label: "Bar Mitzvahs", href: "/bar-mitzvahs" },
  { label: "Quinceañeras", href: "/quinceaneras" },
  { label: "Eventos", href: "/eventos" },
] as const;

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md [font-family:var(--font-cutive-mono)]">
      <div className="container mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold tracking-tight uppercase">
          Maria Aiko Photography
        </Link>
        <nav className="flex items-center gap-4">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-sm uppercase")}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

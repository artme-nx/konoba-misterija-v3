"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#prica", label: "Priča" },
  { href: "#jelovnik", label: "Jelovnik" },
  { href: "#ambijent", label: "Ambijent" },
  { href: "#recenzije", label: "Recenzije" },
  { href: "#kontakt", label: "Kontakt" },
];

const PHONE = "+385 91 135 5647";
const PHONE_HREF = "tel:+385911355647";

// NOTE: the mobile overlay below is rendered as a SIBLING of <header>, not
// nested inside it. The header itself never carries backdrop-blur/transform,
// but keeping the fixed full-screen overlay as its own top-level element
// avoids the known trap where a blurred/transformed ancestor clips a nested
// fixed-position mobile nav on iOS Safari.
export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-border/70 bg-background/80 px-4 py-4 backdrop-blur-sm sm:px-8 md:px-12">
        <a href="#pocetna" className="flex items-baseline gap-2" aria-label="Konoba Misterija — početna">
          <span className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
            Konoba
          </span>
          <span className="font-display text-xl italic tracking-tight text-amber sm:text-2xl">
            Misterija
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-label text-muted-foreground transition-colors duration-(--duration-micro) hover:text-amber"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="text-label flex items-center gap-2 rounded-[var(--radius)] bg-[var(--button-primary-bg)] px-4 py-2 text-[var(--button-primary-fg)] transition-colors duration-(--duration-micro) hover:bg-[var(--button-primary-hover-bg)]"
          >
            <Phone className="size-3.5" aria-hidden />
            {PHONE}
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] border border-border text-foreground md:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </header>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center gap-9 bg-background/98 backdrop-blur-md transition-opacity duration-300 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!open}
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 38%, rgba(214,164,60,0.14), transparent 62%)",
        }}
      >
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="font-display text-4xl italic tracking-tight text-foreground transition-colors duration-(--duration-micro) hover:text-amber"
          >
            {link.label}
          </a>
        ))}
        <a
          href={PHONE_HREF}
          onClick={() => setOpen(false)}
          className="text-label mt-4 flex items-center gap-2 rounded-[var(--radius)] border border-amber px-5 py-3 text-amber"
        >
          <Phone className="size-4" aria-hidden />
          {PHONE}
        </a>
      </div>
    </>
  );
}

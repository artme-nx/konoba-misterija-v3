import { ArrowRight, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { SpotlightSection } from "./spotlight-section";
import { CursorGlow } from "./cursor-glow";
import { Photo } from "./photo";

export function HeroSection() {
  return (
    <SpotlightSection
      id="pocetna"
      tone="amber"
      className="flex min-h-svh flex-col justify-center pt-28 pb-16"
      poolClassName="scale-125"
    >
      <CursorGlow />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-8">
        <div
          data-spot-content
          className="text-label mb-8 flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-muted-foreground"
        >
          <MapPin className="size-3.5 text-amber" aria-hidden />
          Zadar — Stari grad, Ul. Špire Brusine 8
        </div>

        <h1
          data-spot-content
          className="font-display text-[length:var(--hero-title-size)] leading-[var(--hero-title-leading)] font-medium tracking-[var(--tracking-display)] text-foreground text-balance"
        >
          Konoba <em className="text-amber italic">Misterija</em>
        </h1>

        <p
          data-spot-content
          className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
        >
          Ime čuva tajnu. Ulica isto — konoba se krije u pješačkoj zoni Starog
          grada, u dvorištu do kojeg ne dolazite slučajno. Riba i meso s
          roštilja, crni rižoto i večeri za dugim stolovima pod pergolom,
          otkriveni krug po krug svjetla.
        </p>

        <div data-spot-content className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#jelovnik"
            className="text-label flex items-center gap-2 rounded-[var(--radius)] bg-[var(--button-primary-bg)] px-7 py-3.5 text-[var(--button-primary-fg)] transition-colors duration-(--duration-micro) hover:bg-[var(--button-primary-hover-bg)]"
          >
            <UtensilsCrossed className="size-4" aria-hidden />
            Pogledaj jelovnik
          </a>
          <a
            href="tel:+385911355647"
            className="text-label flex items-center gap-2 rounded-[var(--radius)] border border-[var(--button-ghost-border)] px-7 py-3.5 text-foreground transition-colors duration-(--duration-micro) hover:border-[var(--button-ghost-hover-border)]"
          >
            <Phone className="size-4" aria-hidden />
            Rezerviraj stol
            <ArrowRight className="size-3.5 opacity-60" aria-hidden />
          </a>
        </div>
        <div data-spot-content className="w-full">
          <Photo
            src="/img/konoba-misterija-terasa-vecer.webp"
            alt="Vrtna terasa Konobe Misterija navečer — drvena pergola, duge klupe i lampioni"
            width={1400}
            height={933}
            priority
            sizes="(min-width: 1024px) 62rem, 92vw"
            className="mt-16 w-full"
          />
        </div>
      </div>

      <div
        data-spot-content
        className="text-label mx-4 mt-16 flex items-center justify-between gap-4 border-t border-border pt-5 text-muted-foreground sm:mx-8 md:mx-12"
      >
        <span>Otvoreno svaki dan</span>
        <span className="text-amber-dim">09:00 – 23:00</span>
        <span className="hidden sm:inline">Stari grad, Zadar</span>
      </div>
    </SpotlightSection>
  );
}

import { MapPin, Phone, Mail, Clock, AtSign, ExternalLink } from "lucide-react";
import { SpotlightSection } from "./spotlight-section";
import { Photo } from "./photo";

export function ContactSection() {
  return (
    <SpotlightSection id="kontakt" tone="plum" className="py-28 sm:py-36">
      <div className="mx-auto grid w-full max-w-5xl gap-12 px-4 sm:px-8 md:grid-cols-2 md:gap-16">
        <div data-spot-content>
          <p className="text-label text-mystery-light">Pronađite nas</p>
          <h2 className="font-display mt-4 text-4xl leading-[1.05] tracking-[var(--tracking-display)] text-balance sm:text-5xl">
            U pješačkoj zoni Starog grada.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Trg 4 kantuna je nekoliko koraka dalje, Narodni trg oko 110 metara,
            a Trg pet bunara i Kopnena vrata oko 180. Do morskih orgulja i
            Pozdrava suncu treba desetak minuta hoda. Najbliže veće parkiralište
            je Poljana Plankit, oko 400 metara od konobe.
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Konoba+Misterija%2C+Ul.+%C5%A0pire+Brusine+8%2C+Zadar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label mt-8 inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--button-ghost-border)] px-6 py-3 text-foreground transition-colors duration-(--duration-micro) hover:border-[var(--button-ghost-hover-border)]"
          >
            Otvori u Google Mapsu
            <ExternalLink className="size-3.5 opacity-60" aria-hidden />
          </a>

          <div data-spot-content className="mt-10">
            <Photo
              src="/img/zadar-trg-pet-bunara.webp"
              alt="Trg pet bunara u Zadru, oko 180 metara od konobe"
              width={1400}
              height={933}
              sizes="(min-width: 768px) 30rem, 92vw"
              className="aspect-[3/2] w-full"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Trg pet bunara, oko 180 m od konobe. Foto: Bernard Gagnon,{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Trg_pet_bunara_(Zadar)_01.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors duration-(--duration-micro) hover:text-amber"
              >
                Wikimedia Commons
              </a>
              , CC BY-SA 4.0.
            </p>
          </div>
        </div>

        <dl data-spot-content className="flex flex-col gap-6 text-base">
          <div className="flex items-start gap-4">
            <MapPin className="mt-0.5 size-5 shrink-0 text-mystery-light" aria-hidden />
            <div>
              <dt className="text-label text-muted-foreground">Adresa</dt>
              <dd className="mt-1 text-foreground">Ul. Špire Brusine 8, 23000 Zadar</dd>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="mt-0.5 size-5 shrink-0 text-mystery-light" aria-hidden />
            <div>
              <dt className="text-label text-muted-foreground">Rezervacije</dt>
              <dd className="mt-1">
                <a href="tel:+385911355647" className="text-foreground transition-colors duration-(--duration-micro) hover:text-amber">
                  +385 91 135 5647
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="mt-0.5 size-5 shrink-0 text-mystery-light" aria-hidden />
            <div>
              <dt className="text-label text-muted-foreground">E-mail</dt>
              <dd className="mt-1">
                <a href="mailto:konoba.misterija@gmail.com" className="text-foreground transition-colors duration-(--duration-micro) hover:text-amber">
                  konoba.misterija@gmail.com
                </a>
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="mt-0.5 size-5 shrink-0 text-mystery-light" aria-hidden />
            <div>
              <dt className="text-label text-muted-foreground">Radno vrijeme</dt>
              <dd className="mt-1 text-foreground">Svaki dan, 09:00 – 23:00</dd>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <AtSign className="mt-0.5 size-5 shrink-0 text-mystery-light" aria-hidden />
            <div>
              <dt className="text-label text-muted-foreground">Instagram</dt>
              <dd className="mt-1">
                <a
                  href="https://www.instagram.com/konoba_misterija/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-colors duration-(--duration-micro) hover:text-amber"
                >
                  @konoba_misterija
                </a>
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </SpotlightSection>
  );
}

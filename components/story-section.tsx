import { SpotlightSection } from "./spotlight-section";
import { Photo } from "./photo";

export function StorySection() {
  return (
    <SpotlightSection id="prica" tone="plum" className="py-28 sm:py-36">
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div data-spot-content>
          <p className="text-label text-mystery-light">Priča</p>
          <h2 className="font-display mt-4 text-4xl leading-[1.05] tracking-[var(--tracking-display)] text-balance sm:text-5xl">
            Jednostavno. Svježe. Bez žurbe.
          </h2>
        </div>

        <div data-spot-content className="flex flex-col gap-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            Kuhinja Konobe Misterija je mediteranska i dalmatinska: brancin i
            orada s roštilja, škampi i dagnje na buzaru, crni rižoto, brudet od
            hobotnice i sipe, pašticada, ćevapi i plate za dvoje. Pripremljeno
            jednostavno, bez nepotrebnih ukrasa.
          </p>
          <p>
            Sama konoba je na adresi Ul. Špire Brusine 8, u pješačkoj zoni
            zadarskog Starog grada — Narodni trg je stotinjak metara dalje, a
            do morskih orgulja i Pozdrava suncu ima desetak minuta hoda. Vrata
            se otvaraju u devet ujutro, pa se ovdje jednako svrati na marendu
            kao i na večeru.
          </p>
        </div>

        <div data-spot-content className="md:col-span-2">
          <Photo
            src="/img/konoba-misterija-terasa-pergola.webp"
            alt="Dvorište Konobe Misterija danju — drvena pergola, duge klupe i stablo u sredini terase"
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 62rem, 92vw"
            className="w-full"
          />
        </div>
      </div>
    </SpotlightSection>
  );
}

import { SpotlightSection } from "./spotlight-section";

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
            Konoba Misterija okuplja ljubitelje mediteranske kuhinje i
            izvornog okusa — svježe ulovljena riba, kvalitetno meso i
            sezonski sastojci, pripremljeni jednostavno i bez nepotrebnih
            ukrasa. Kuhinja drži jednu liniju: svježina prije svega, okus koji
            ne treba objašnjenje.
          </p>
          <p>
            Sama konoba nalazi se na mirnoj uličici pri kraju Starog grada —
            malo podalje od gužve, dovoljno blizu da čujete more. Gosti je
            redovito opisuju kao pravi skriveni dragulj: opuštena, domaća
            atmosfera, ugodna terasa u vrtu i posluga koja radi brzo, a ipak
            djeluje kao da nikamo ne žuri.
          </p>
        </div>
      </div>
    </SpotlightSection>
  );
}

import { TreePine, Landmark, MoonStar, HeartHandshake, type LucideIcon } from "lucide-react";
import { SpotlightSection } from "./spotlight-section";
import { Photo } from "./photo";

const FACETS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: TreePine,
    title: "Dvorište pod pergolom",
    body: "Drvena pergola, duge klupe i stolovi, lampioni i stablo u sredini dvorišta.",
  },
  {
    icon: Landmark,
    title: "Pješačka zona Starog grada",
    body: "Narodni trg je stotinjak metara, Trg pet bunara oko 180 — bez automobila pred vratima.",
  },
  {
    icon: MoonStar,
    title: "Natkriveno i kad zapuše",
    body: "Terasa je natkrivena, pa se sjedi i za bure. Uz nju je klimatizirani unutarnji dio.",
  },
  {
    icon: HeartHandshake,
    title: "Ljubimci, WiFi, grupe",
    body: "Ljubimci su dobrodošli, WiFi je besplatan, a konoba prima grupe i privatna događanja.",
  },
];

export function AmbianceSection() {
  return (
    <SpotlightSection id="ambijent" tone="linen" className="py-28 sm:py-36">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
        <div data-spot-content>
          <p className="text-label text-muted-foreground">Ambijent</p>
          <h2 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] tracking-[var(--tracking-display)] text-balance sm:text-5xl">
            Otkriva se onima koji je potraže.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {FACETS.map((facet) => {
            const Icon = facet.icon;
            return (
              <div
                key={facet.title}
                data-spot-content
                className="rounded-[var(--radius)] border border-border bg-card/60 p-7"
              >
                <Icon className="size-6 text-amber" aria-hidden />
                <h3 className="font-display mt-5 text-2xl tracking-[var(--tracking-display)]">
                  {facet.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{facet.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div data-spot-content>
            <Photo
              src="/img/konoba-misterija-orada-blitva.webp"
              alt="Orada na žaru s blitvom"
              width={1200}
              height={675}
              sizes="(min-width: 640px) 30rem, 92vw"
              className="aspect-[16/9] w-full"
            />
          </div>
          <div data-spot-content>
            <Photo
              src="/img/konoba-misterija-grcka-salata.webp"
              alt="Grčka salata"
              width={1200}
              height={675}
              sizes="(min-width: 640px) 30rem, 92vw"
              className="aspect-[16/9] w-full"
            />
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}

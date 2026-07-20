import { Fish, Soup, Beef, Drumstick, ChefHat, Shell, type LucideIcon } from "lucide-react";
import { SpotlightSection } from "./spotlight-section";
import { Photo } from "./photo";

/**
 * Every dish name, ingredient line and price below is taken verbatim from the
 * konoba's own Wolt listing (the only place its full 42-item menu is public).
 * Nothing here is invented or "typical of the region" — if a dish is not on
 * that listing, it is not on this page.
 */
const COURSES: {
  group: string;
  items: { icon: LucideIcon; name: string; note: string; price: string }[];
}[] = [
  {
    group: "Iz mora",
    items: [
      { icon: Fish, name: "Brancin na žaru s blitvom", note: "blitva s krumpirom, začini", price: "18,00 €" },
      { icon: Fish, name: "Orada na žaru s blitvom", note: "blitva, začini", price: "18,00 €" },
      { icon: Shell, name: "Lignje sa žara i prilog", note: "blitva s krumpirom", price: "20,00 €" },
      { icon: Shell, name: "Škampi na buzaru", note: "škampi, buzara", price: "25,00 €" },
      { icon: Shell, name: "Dagnje na buzaru", note: "bijelo vino, češnjak, peršin", price: "12,00 €" },
      { icon: Fish, name: "Riblja plata za 2 osobe", note: "brancin, orada, škampi, tuna, lignje", price: "60,00 €" },
    ],
  },
  {
    group: "S roštilja",
    items: [
      { icon: Drumstick, name: "Ćevapi s prilogom", note: "pommes frites, ajvar, kapula", price: "16,00 €" },
      { icon: Beef, name: "Biftek", note: "domaći krumpir", price: "28,00 €" },
      { icon: Beef, name: "Ramstek", note: "domaći krumpir", price: "24,00 €" },
      { icon: Drumstick, name: "Gurmanska pljeskavica", note: "pljeskavica", price: "17,00 €" },
      { icon: Drumstick, name: "Pileći file s prilogom", note: "sa žara, pommes frites", price: "16,00 €" },
      { icon: Beef, name: "Mesna plata Misterija za 2 osobe", note: "piletina, lungić, biftek, ćevapi, slanina", price: "54,00 €" },
    ],
  },
  {
    group: "Rižoti i tjestenina",
    items: [
      { icon: Soup, name: "Crni rižoto", note: "riža, sipa, začini", price: "16,00 €" },
      { icon: Soup, name: "Brudet od hobotnice i sipe", note: "hobotnica, sipa, palenta", price: "24,20 €" },
      { icon: Beef, name: "Pašticada", note: "juneće meso, njoki, suhe šljive", price: "24,00 €" },
      { icon: Fish, name: "Zelene tagliatelle s kozicama i dimljenim lososom", note: "kozice, dimljeni losos", price: "17,00 €" },
      { icon: Soup, name: "Rižoto povrće i curry", note: "riža, povrće, curry", price: "12,00 €" },
      { icon: Shell, name: "Spaghetti s plodovima mora", note: "spaghetti, plodovi mora", price: "16,00 €" },
    ],
  },
];

const PLATES = [
  {
    src: "/img/konoba-misterija-riblja-plata.webp",
    alt: "Riblja plata za dvoje sa škampima, brancinom, oradom i lignjama",
    width: 1000,
    height: 1334,
  },
  {
    src: "/img/konoba-misterija-crni-rizoto.webp",
    alt: "Crni rižoto sa sipom",
    width: 1200,
    height: 675,
  },
  {
    src: "/img/konoba-misterija-brancin-blitva.webp",
    alt: "Brancin na žaru s blitvom i krumpirom",
    width: 1200,
    height: 675,
  },
  {
    src: "/img/konoba-misterija-brudet-hobotnica-sipa.webp",
    alt: "Brudet od hobotnice i sipe s palentom",
    width: 1200,
    height: 675,
  },
  {
    src: "/img/konoba-misterija-tagliatelle-kozice-losos.webp",
    alt: "Zelene tagliatelle s kozicama i dimljenim lososom",
    width: 1200,
    height: 675,
  },
  {
    src: "/img/konoba-misterija-cevapi.webp",
    alt: "Ćevapi s pommes fritesom, ajvarom i kapulom",
    width: 1200,
    height: 675,
  },
];

export function MenuSection() {
  return (
    <SpotlightSection id="jelovnik" tone="amber" className="py-28 sm:py-36">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
        <div data-spot-content className="flex items-end justify-between gap-6">
          <div>
            <p className="text-label text-amber">Iz jelovnika</p>
            <h2 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] tracking-[var(--tracking-display)] text-balance sm:text-5xl">
              Izdvojeno iz ponude.
            </h2>
          </div>
          <ChefHat className="hidden size-12 shrink-0 text-amber-dim sm:block" aria-hidden />
        </div>

        <div className="mt-14 flex flex-col gap-14">
          {COURSES.map((course) => (
            <div key={course.group}>
              <p data-spot-content className="text-label text-amber-dim">
                {course.group}
              </p>
              <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {course.items.map((dish) => {
                  const Icon = dish.icon;
                  return (
                    <li
                      key={dish.name}
                      data-spot-content
                      className="group flex items-center gap-4 border-t border-border py-5 transition-colors duration-(--duration-base) hover:border-amber-dim"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] border border-border text-amber transition-colors duration-(--duration-base) group-hover:border-amber group-hover:bg-amber/10">
                        <Icon className="size-4.5" aria-hidden />
                      </span>
                      <span className="flex flex-1 flex-col gap-0.5">
                        <span className="flex items-baseline justify-between gap-4">
                          <span className="font-display text-xl leading-tight tracking-[var(--tracking-display)] sm:text-2xl">
                            {dish.name}
                          </span>
                          <span className="text-label shrink-0 text-amber">{dish.price}</span>
                        </span>
                        <span className="text-label text-muted-foreground">{dish.note}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLATES.map((plate) => (
            <div key={plate.src} data-spot-content>
              <Photo
                src={plate.src}
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 92vw"
                className="aspect-[4/3] w-full"
              />
            </div>
          ))}
        </div>

        <p data-spot-content className="mt-10 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Izdvojeno iz ponude — cijeli jelovnik dostupan je u konobi. Cijena po
          osobi kreće se okvirno 15–35 €. Ažurirano: srpanj 2026.
        </p>
      </div>
    </SpotlightSection>
  );
}

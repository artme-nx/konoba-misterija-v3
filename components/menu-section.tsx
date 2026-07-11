import {
  Fish,
  Soup,
  Beef,
  Drumstick,
  Salad,
  Sandwich,
  ChefHat,
  Shell,
  type LucideIcon,
} from "lucide-react";
import { SpotlightSection } from "./spotlight-section";

const DISHES: { icon: LucideIcon; name: string; note: string }[] = [
  { icon: Fish, name: "Tuna sa žara", note: "steak, gril" },
  { icon: Soup, name: "Crni rižot", note: "sipa, polako kuhan" },
  { icon: Shell, name: "Hobotnica sa žara", note: "domaći način" },
  { icon: Shell, name: "Lignje sa žara", note: "svježe, jednostavno" },
  { icon: Sandwich, name: "Tjestenina sa škampima", note: "iz mora, na tanjur" },
  { icon: Salad, name: "Burrata salata", note: "svježina, malo toga više" },
  { icon: Drumstick, name: "Rebarca", note: "sporo pečena" },
  { icon: Fish, name: "Losos sa žara", note: "s roštilja" },
  { icon: Beef, name: "Špageti bolognese", note: "domaći recept" },
];

export function MenuSection() {
  return (
    <SpotlightSection id="jelovnik" tone="amber" className="py-28 sm:py-36">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
        <div data-spot-content className="flex items-end justify-between gap-6">
          <div>
            <p className="text-label text-amber">Iz jelovnika</p>
            <h2 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] tracking-[var(--tracking-display)] text-balance sm:text-5xl">
              Ono što gosti najčešće spominju.
            </h2>
          </div>
          <ChefHat className="hidden size-12 shrink-0 text-amber-dim sm:block" aria-hidden />
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {DISHES.map((dish) => {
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
                <span className="flex flex-1 items-baseline justify-between gap-4">
                  <span className="font-display text-xl tracking-[var(--tracking-display)] sm:text-2xl">
                    {dish.name}
                  </span>
                  <span className="text-label shrink-0 text-muted-foreground">{dish.note}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <p data-spot-content className="mt-10 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Cijene i dnevna ponuda dostupni su u konobi — jelovnik prati ulov i
          sezonu, pa se pokoja stavka mijenja iz tjedna u tjedan.
        </p>
      </div>
    </SpotlightSection>
  );
}

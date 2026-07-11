import { TreePine, Landmark, MoonStar, HeartHandshake, type LucideIcon } from "lucide-react";
import { SpotlightSection } from "./spotlight-section";

const FACETS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: TreePine,
    title: "Terasa u vrtu",
    body: "Stolovi u zelenilu, malo podalje od prometne ulice — večera na otvorenom, u sjeni.",
  },
  {
    icon: Landmark,
    title: "Kamene zidine",
    body: "Stari grad Zadra oko vas — uska uličica, kamen star stoljećima, tišina turističke rive.",
  },
  {
    icon: MoonStar,
    title: "Opuštena atmosfera",
    body: "Bez žurbe, bez buke — mjesto gdje večera traje onoliko koliko treba.",
  },
  {
    icon: HeartHandshake,
    title: "Posluga koja pamti",
    body: "Gosti redovito spominju ljubaznu, pažljivu poslugu — brzu, ali nikad na brzinu.",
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
      </div>
    </SpotlightSection>
  );
}

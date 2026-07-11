import { Star } from "lucide-react";
import { SpotlightSection } from "./spotlight-section";

const STATS = [
  { source: "Google", score: "4.3", count: "600+ recenzija" },
  { source: "TripAdvisor", score: "4.3", count: "280+ recenzija" },
];

const VOICES = [
  "Prekrasna terasa u vrtu, ugodno i opuštajuće.",
  "Ljubazna i profesionalna posluga.",
  "Jedna od najboljih večera u Starom gradu Zadra.",
];

export function ReviewsSection() {
  return (
    <SpotlightSection id="recenzije" tone="amber" className="py-28 sm:py-36">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-8">
        <div data-spot-content className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="text-label text-amber">Glasom gostiju</p>
            <h2 className="font-display mt-4 max-w-lg text-4xl leading-[1.05] tracking-[var(--tracking-display)] text-balance sm:text-5xl">
              Ono što drugi kažu, kad mi ne moramo.
            </h2>
          </div>

          <div className="flex gap-8">
            {STATS.map((stat) => (
              <div key={stat.source} className="text-right">
                <div className="flex items-center justify-end gap-1.5 text-amber">
                  <Star className="size-4 fill-amber" aria-hidden />
                  <span className="font-display text-3xl">{stat.score}</span>
                </div>
                <p className="text-label mt-1 text-muted-foreground">{stat.source}</p>
                <p className="text-xs text-muted-foreground">{stat.count}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {VOICES.map((quote) => (
            <blockquote
              key={quote}
              data-spot-content
              className="rounded-[var(--radius)] border border-border bg-card/60 p-7 font-display text-xl italic leading-snug tracking-[var(--tracking-display)] text-foreground"
            >
              „{quote}“
            </blockquote>
          ))}
        </div>

        <p data-spot-content className="mt-8 text-xs leading-relaxed text-muted-foreground">
          Parafraze utisaka gostiju s Googlea i TripAdvisora, srpanj 2026.
        </p>
      </div>
    </SpotlightSection>
  );
}

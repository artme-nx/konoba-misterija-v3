import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * `images.unoptimized` bypasses the Next image loader, and with it the
 * automatic basePath prefix — the _next/ chunks get "/konoba-misterija-v3/"
 * but the image src would stay at "/img/…" and 404 on Pages. Mirror the
 * basePath from next.config here so both resolve under the same root.
 */
const BASE = process.env.NODE_ENV === "production" ? "/konoba-misterija-v3" : "";

/**
 * A photograph in the spotlight layout's visual grammar: same border +
 * radius treatment as the section cards, so images read as part of the
 * same lit surface rather than pasted on top of it. Every photo on this
 * site depicts THIS venue (owner's eatbu profile, its Wolt listing, its
 * TripAdvisor listing) — no stock, no AI.
 */
export function Photo({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  sizes = "(min-width: 768px) 45vw, 92vw",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[var(--radius)] border border-border bg-card",
        className,
      )}
    >
      <Image
        src={`${BASE}${src}`}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className="h-full w-full object-cover"
      />
    </figure>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export type PoolTone = "amber" | "plum" | "linen";

interface SpotlightSectionProps {
  id?: string;
  tone?: PoolTone;
  className?: string;
  /** Extra utility classes for the light-pool layer itself (size/position). */
  poolClassName?: string;
  children: ReactNode;
}

/**
 * Core structural unit of the "noir spotlight-reveal" layout: a near-black
 * section that stays dark until it scrolls into view, at which point a
 * circular pool of light opens behind its content (like a stage spotlight
 * finding its mark) and the content itself resolves out of a slight blur.
 * Each section gets exactly one discrete reveal — this is deliberately NOT
 * a continuous gradient canvas or a masonry grid.
 */
export function SpotlightSection({
  id,
  tone = "amber",
  className,
  poolClassName,
  children,
}: SpotlightSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const poolRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.set(poolRef.current, { autoAlpha: 0, scale: 0.5 });
        gsap.set("[data-spot-content]", { autoAlpha: 0, y: 26, filter: "blur(7px)" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });

        tl.to(poolRef.current, {
          autoAlpha: 1,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
        }).to(
          "[data-spot-content]",
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.0,
            ease: "expo.out",
            stagger: 0.09,
          },
          "-=1.0"
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn("relative w-full overflow-hidden bg-background", className)}
    >
      <div
        ref={poolRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-20 will-change-transform",
          poolClassName
        )}
        style={{ backgroundImage: `var(--spotlight-pool-${tone})` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: "var(--spotlight-edge-vignette)" }}
      />
      {children}
    </section>
  );
}

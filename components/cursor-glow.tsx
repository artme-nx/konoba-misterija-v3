"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only, pointer-fine-only follow light: a soft glow that trails the
 * cursor inside the hero, reinforcing the "finding things in the dark" idea
 * on the one section where a visitor is most likely to move the mouse before
 * scrolling. No-ops on touch devices and honours reduced-motion.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let targetX = 0.5;
    let targetY = 0.35;
    let x = targetX;
    let y = targetY;

    function onMove(e: PointerEvent) {
      const rect = el!.parentElement!.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width;
      targetY = (e.clientY - rect.top) / rect.height;
    }

    function tick() {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el!.style.setProperty("--gx", `${x * 100}%`);
      el!.style.setProperty("--gy", `${y * 100}%`);
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 hidden opacity-70 sm:block"
      style={{
        backgroundImage:
          "radial-gradient(circle 26vmax at var(--gx, 50%) var(--gy, 35%), rgba(214,164,60,0.10), transparent 65%)",
      }}
    />
  );
}

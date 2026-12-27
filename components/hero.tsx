"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HeroProps = Readonly<{ children: ReactNode }>;

/** The layers lean towards the cursor and drift by themselves when it rests. --x and --y run from -.5 to .5. */
export function Hero({ children }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true, tx = 0, ty = 0, x = 0, y = 0, moved = -Infinity, prev = 0, frame = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      moved = performance.now();
    };
    const drift = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (seen && !calm.matches) {
        const idle = now - moved > 3000;
        const ease = 1 - Math.exp(-dt * (idle ? 1 : 4));
        x += ((idle ? 0.3 * Math.sin(now / 2600) : tx) - x) * ease;
        y += ((idle ? 0.2 * Math.sin(now / 3600 + 1) : ty) - y) * ease;
        hero.style.setProperty("--x", x.toFixed(4));
        hero.style.setProperty("--y", y.toFixed(4));
      }
      frame = requestAnimationFrame(drift);
    };

    const observer = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
    });
    observer.observe(hero);
    hero.addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(drift);
    return () => {
      observer.disconnect();
      hero.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero" id="top" ref={ref}>
      {children}
    </div>
  );
}

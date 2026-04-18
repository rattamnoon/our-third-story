"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    const onScrollTo = (event: Event) => {
      const customEvent = event as CustomEvent<{
        target?: string | number;
        offset?: number;
      }>;
      const target = customEvent.detail?.target;
      const offset = customEvent.detail?.offset ?? 0;

      if (typeof target === "number") {
        lenis.scrollTo(target, { offset });
        return;
      }

      if (target) {
        lenis.scrollTo(target, { offset });
      }
    };

    window.addEventListener("lenis-scroll-to", onScrollTo as EventListener);
    frame = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener(
        "lenis-scroll-to",
        onScrollTo as EventListener,
      );
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return <>{children}</>;
}

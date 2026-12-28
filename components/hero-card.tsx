"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { desktopMotionQuery } from "@/lib/desktop-motion";
import styles from "./scroll-banner.module.css";

export function HeroCard({ children }: { children: ReactNode }) {
  const surfaceRef = useRef<HTMLDivElement>(null);

  function reset() {
    surfaceRef.current?.removeAttribute("style");
  }

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    const surface = surfaceRef.current;
    if (!surface || event.pointerType === "touch" || !window.matchMedia(desktopMotionQuery).matches) return;
    if (event.currentTarget.hasAttribute("data-sheet-scrolling")) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    const scale = event.buttons === 1 ? 0.985 : 1.035;

    surface.style.transform = "rotateX(" + (0.5 - y) * 18 + "deg) rotateY(" + (x - 0.5) * 18 + "deg) scale(" + scale + ")";
    surface.style.setProperty("--sheet-light-x", x * 100 + "%");
    surface.style.setProperty("--sheet-light-y", y * 100 + "%");
    surface.style.setProperty("--sheet-light-opacity", "1");
  }

  return (
    <div
      className={styles.sheet}
      data-opening-sheet=""
      onPointerMove={followPointer}
      onPointerDown={followPointer}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      <div className={styles.sheetSurface} ref={surfaceRef}>
        {children}
        <span className={styles.sheetLight} aria-hidden="true" />
      </div>
    </div>
  );
}

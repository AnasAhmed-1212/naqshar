"use client";

import { motion, useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import styles from "./scroll-banner.module.css";

const response = { stiffness: 280, damping: 24, mass: 0.6 };

export function HeroCard({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, response);
  const rotateY = useSpring(0, response);
  const scale = useSpring(1, response);
  const lightX = useSpring(50, response);
  const lightY = useSpring(50, response);
  const lightOpacity = useSpring(0, response);
  const highlight = useMotionTemplate`radial-gradient(ellipse at ${lightX}% ${lightY}%, rgb(255 238 191 / 55%), rgb(245 193 114 / 16%) 33%, transparent 68%)`;

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    lightOpacity.set(0);
  }

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.currentTarget.hasAttribute("data-sheet-scrolling")) return;
    if (event.pointerType === "touch" && event.buttons === 0) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    const isPressing = event.buttons === 1;
    const strength = event.pointerType === "touch" ? 8 : 18;

    rotateX.set((0.5 - y) * strength);
    rotateY.set((x - 0.5) * strength);
    scale.set(isPressing ? 0.985 : 1.035);
    lightX.set(x * 100);
    lightY.set(y * 100);
    lightOpacity.set(1);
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
      <motion.div className={styles.sheetSurface} data-sheet-surface="" style={{ rotateX, rotateY, scale }}>
        {children}
        <motion.span
          className={styles.sheetLight}
          data-sheet-light=""
          style={{ backgroundImage: highlight, opacity: lightOpacity }}
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}

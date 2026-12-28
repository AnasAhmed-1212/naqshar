"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode, type RefObject } from "react";
import styles from "./scroll-motion.module.css";

const elements = {
  article: motion.article,
  div: motion.div,
  figure: motion.figure,
  h2: motion.h2,
  header: motion.header,
  li: motion.li,
  section: motion.section,
};

const easing = [0.22, 1, 0.36, 1] as const;
const revealViewport = { once: true, margin: "0px 0px 40px 0px" };

type ScrollRevealProps = {
  as?: keyof typeof elements;
  children: ReactNode;
  className?: string;
  id?: string;
  order?: number;
  "aria-labelledby"?: string;
};

export function ScrollReveal({ as = "div", children, className, order = 0, ...attributes }: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const Element = elements[as];

  return (
    <Element
      {...attributes}
      className={className ? `${styles.reveal} ${className}` : styles.reveal}
      data-motion-reveal=""
      initial={false}
      whileInView={reducedMotion ? undefined : { opacity: [0.2, 1], y: [28, 0] }}
      viewport={revealViewport}
      transition={{ duration: 0.72, delay: (order % 3) * 0.075, ease: easing }}
    >
      {children}
    </Element>
  );
}

function ParallaxImage({ frame, children }: { frame: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  return <motion.div className={styles.drift} data-motion-parallax="" style={{ y }}>{children}</motion.div>;
}

export function ScrollMedia({
  children,
  className,
  parallax = false,
  interactive = false,
}: {
  children: ReactNode;
  className: string;
  parallax?: boolean;
  interactive?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`${className} ${styles.frame}`}
      ref={frame}
      data-motion-media=""
      data-motion-interactive={interactive ? "" : undefined}
    >
      {parallax ? <ParallaxImage frame={frame}>{children}</ParallaxImage> : children}
      <motion.span
        className={styles.shutter}
        data-motion-shutter=""
        aria-hidden="true"
        initial={false}
        whileInView={reducedMotion ? undefined : { x: ["0%", "104%"], opacity: [1, 1, 0] }}
        viewport={{ once: true, amount: 0.24 }}
        transition={{ duration: 0.92, ease: easing, opacity: { duration: 0.92, times: [0, 0.82, 1] } }}
      />
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll({ trackContentSize: true });

  return (
    <motion.div
      className={styles.progress}
      aria-hidden="true"
      data-motion-progress=""
      style={{ scaleX: scrollYProgress }}
    />
  );
}

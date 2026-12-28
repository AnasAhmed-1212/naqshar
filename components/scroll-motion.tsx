import type { ReactNode } from "react";
import styles from "./scroll-motion.module.css";

type ScrollRevealProps = {
  as?: "article" | "div" | "figure" | "h2" | "header" | "li" | "section";
  children: ReactNode;
  className?: string;
  id?: string;
  order?: number;
  "aria-labelledby"?: string;
};

export function ScrollReveal({ as: Element = "div", children, className, order = 0, ...attributes }: ScrollRevealProps) {
  return <Element {...attributes} className={className ? styles.reveal + " " + className : styles.reveal} data-motion-reveal={(order % 3) * 75}>{children}</Element>;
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
  return (
    <div className={className + " " + styles.frame} data-motion-interactive={interactive ? "" : undefined}>
      {parallax ? <div className={styles.drift} data-motion-parallax="">{children}</div> : children}
      <span className={styles.shutter} data-motion-shutter="" aria-hidden="true" />
    </div>
  );
}

export function ScrollProgress() {
  return <div className={styles.progress} aria-hidden="true" data-motion-progress="" />;
}

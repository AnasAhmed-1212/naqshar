"use client";

import gsap from "gsap";
import { Building2, Handshake, UsersRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./studio-stats.module.css";

const stats = [
  { value: 2_000_000, label: "Square feet designed", Icon: Building2 },
  { value: 200, label: "Satisfied clients", Icon: Handshake },
  { value: 20, label: "Professional team & associates", Icon: UsersRound },
];

const numberFormat = new Intl.NumberFormat("en-US");

function StatValue({ value }: { value: number }) {
  const valueRef = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const element = valueRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || reducedMotion.matches || !window.IntersectionObserver) return;

    const counter = { value: 0 };
    let animation: gsap.core.Tween | undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || reducedMotion.matches) return;

      observer.disconnect();
      setCount(0);
      animation = gsap.to(counter, {
        value,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => setCount(Math.floor(counter.value)),
      });
    });
    observer.observe(element);

    function finishWithReducedMotion() {
      if (!reducedMotion.matches) return;

      animation?.kill();
      setCount(value);
    }

    reducedMotion.addEventListener("change", finishWithReducedMotion);

    return () => {
      observer.disconnect();
      animation?.kill();
      reducedMotion.removeEventListener("change", finishWithReducedMotion);
    };
  }, [value]);

  return (
    <p className={styles.value} ref={valueRef}>
      <span className="sr-only">{numberFormat.format(value)}+</span>
      <span className={styles.amount} aria-hidden="true">
        {numberFormat.format(count)}<span className={styles.plus}>+</span>
      </span>
    </p>
  );
}

export function StudioStats() {
  return (
    <section className={styles.section} aria-label="Naqshar in numbers">
      <div className="site-frame">
        <ul className={styles.stats} role="list">
          {stats.map(({ value, label, Icon }) => (
            <li className={styles.stat} key={label}>
              <div className={styles.icon}>
                <Icon size={28} strokeWidth={1.55} aria-hidden="true" />
              </div>
              <div>
                <StatValue value={value} />
                <p className={styles.label}>{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

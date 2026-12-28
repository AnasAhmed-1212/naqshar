"use client";

import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { getSiteSmoother, watchDesktopMotion } from "@/lib/desktop-motion";
import { ArrowDown } from "lucide-react";
import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import styles from "./scroll-banner.module.css";

export function ScrollBanner({ opening, children }: { opening: ReactNode; children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const front = openingRef.current;
    const details = detailsRef.current;
    const sheet = front?.querySelector<HTMLElement>("[data-opening-sheet]");
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!stage || !front || !sheet || !details) return;

    return watchDesktopMotion(({ gsap }) => {
      let animation: gsap.Context | undefined;
      // Let the shared layout install its scroll proxy before the banner pins.
      const frame = window.requestAnimationFrame(() => {
        animation = gsap.context(() => {
          const headerHeight = () => header?.offsetHeight ?? 0;
          stage.dataset.scrollReveal = "pinned";

          const coverScale = () => Math.max(
            front.clientWidth / sheet.offsetWidth,
            front.clientHeight / sheet.offsetHeight,
          );

          const reveal = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: () => {
                // Let the full hero enter the viewport before it pins on very short screens.
                const overflow = Math.max(0, stage.offsetHeight + headerHeight() - window.innerHeight);
                return `top ${headerHeight() - overflow}px`;
              },
              end: () => `+=${Math.max(440, window.innerHeight * 0.72)}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: ({ progress }) => {
                sheet.toggleAttribute("data-sheet-scrolling", progress > 0.005);
              },
            },
          });

          const frontContent = front.querySelectorAll("[data-opening-fade]");
          const cardTitle = sheet.querySelectorAll("[data-card-title-line]");
          const heroTitle = details.querySelectorAll("[data-hero-title-line]");

          reveal
            .to(frontContent, { autoAlpha: 0, duration: 0.26 }, 0.04)
            .to(sheet, { rotation: 76, scale: 1.45, xPercent: -19, yPercent: -8, duration: 0.31 }, 0)
            .to(sheet, { rotation: 251, scale: () => coverScale() * 0.78, xPercent: 17, yPercent: 3, duration: 0.37 }, 0.31)
            .to(sheet, {
              rotation: 360,
              scale: () => coverScale() * 1.14,
              xPercent: 0,
              yPercent: 0,
              y: 0,
              duration: 0.32,
            }, 0.68)
            .to(cardTitle, {
              xPercent: (index) => index % 2 === 0 ? -34 : 34,
              opacity: 0,
              duration: 0.3,
            }, 0.48)
            .fromTo(heroTitle, {
              xPercent: (index) => index % 2 === 0 ? -28 : 28,
              opacity: 0,
            }, {
              xPercent: 0,
              opacity: 1,
              duration: 0.3,
              ease: "power2.out",
            }, 0.7)
            .to(front, { autoAlpha: 0, duration: 0.22 }, 0.78);

          triggerRef.current = reveal.scrollTrigger ?? null;
          return () => {
            delete stage.dataset.scrollReveal;
            sheet.removeAttribute("data-sheet-scrolling");
            triggerRef.current = null;
          };
        });
      });

      return () => {
        window.cancelAnimationFrame(frame);
        animation?.revert();
      };
    });
  }, []);

  function showDetails() {
    const trigger = triggerRef.current;
    if (!trigger) return false;
    if (trigger.progress < 1) {
      trigger.scroll(trigger.end);
      trigger.update();
    }
    return true;
  }

  function explore(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const details = detailsRef.current;
    if (!details) return;

    const smoother = getSiteSmoother();
    if (!showDetails()) {
      if (!smoother) return;
      const headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      smoother.scrollTo(details, false, `top ${headerHeight}px`);
    }

    event.preventDefault();
    details.focus({ preventScroll: true });
  }

  return (
    <div className={styles.banner} ref={stageRef}>
      <section className={styles.opening} ref={openingRef} aria-labelledby="home-title">
        {opening}
        <a className={styles.prompt} href="#home-explore" onClick={explore} data-opening-fade>
          Scroll to explore <ArrowDown size={16} aria-hidden="true" />
        </a>
      </section>
      <div
        className={styles.details}
        id="home-explore"
        ref={detailsRef}
        tabIndex={-1}
        onFocusCapture={showDetails}
      >
        {children}
      </div>
    </div>
  );
}

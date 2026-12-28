"use client";

import { desktopMotionQuery, desktopViewportQuery, watchDesktopMotion } from "@/lib/desktop-motion";
import Image, { type StaticImageData } from "next/image";
import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import styles from "./image-mask-sequence.module.css";

type SequenceImage = {
  src: StaticImageData;
  alt: string;
};

type ImageMaskSequenceProps = {
  first: SequenceImage;
  second: SequenceImage;
  caption: string;
};

function subscribeToDesktopViewport(onChange: () => void) {
  const viewport = window.matchMedia(desktopViewportQuery);
  viewport.addEventListener("change", onChange);
  return () => viewport.removeEventListener("change", onChange);
}

function isDesktopViewport() {
  return window.matchMedia(desktopViewportQuery).matches;
}

function getServerSnapshot() {
  return false;
}

export function ImageMaskSequence(props: ImageMaskSequenceProps) {
  const isDesktop = useSyncExternalStore(subscribeToDesktopViewport, isDesktopViewport, getServerSnapshot);
  return isDesktop ? <DesktopImageMaskSequence {...props} /> : null;
}

function DesktopImageMaskSequence({ first, second, caption }: ImageMaskSequenceProps) {
  const stageRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!stage) return;

    return watchDesktopMotion(({ gsap }) => {
      let animation: gsap.Context | undefined;
      // Wait for the opening banner and smooth scroller to set up their scroll measurements.
      const frame = window.requestAnimationFrame(() => {
        animation = gsap.context(() => {
          stage.dataset.scrollMask = "";

          const transition = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: () => `top ${header?.offsetHeight ?? 0}px`,
              end: () => `+=${Math.max(240, Math.round(stage.offsetHeight * 0.8))}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          transition
            .fromTo(stage, { "--mask-edge": "0%", "--daylight-scale": 1.02, "--dusk-scale": 1.08 }, {
              "--mask-edge": "102%",
              "--daylight-scale": 1.07,
              "--dusk-scale": 1,
              duration: 1,
            })
            .to(stage, { "--sweep-opacity": 1, duration: 0.14 }, 0)
            .to(stage, { "--sweep-opacity": 0, duration: 0.13 }, 0.87);

          return () => {
            delete stage.dataset.scrollMask;
          };
        });
      });

      return () => {
        window.cancelAnimationFrame(frame);
        animation?.revert();
      };
    }, desktopMotionQuery + " and (min-height: 30rem)");
  }, []);

  return (
    <figure className={styles.sequence} ref={stageRef} data-gallery-transition="">
      <div className={styles.views}>
        <div className={`${styles.frame} ${styles.daylight}`}>
          <Image src={first.src} alt={first.alt} fill sizes="100vw" />
        </div>
        <div className={`${styles.frame} ${styles.dusk}`} data-mask-layer="">
          <Image src={second.src} alt={second.alt} fill sizes="100vw" />
        </div>
        <div className={styles.sweep} aria-hidden="true" />
      </div>
      <figcaption className={styles.caption}><span>{caption}</span></figcaption>
    </figure>
  );
}

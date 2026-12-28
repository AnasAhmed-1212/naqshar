"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { watchDesktopMotion } from "@/lib/desktop-motion";

const closedPath = "M 0 0 H 100 V 100 Q 50 100 0 100 Z";

export function SiteIntro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<SVGPathElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const shape = shapeRef.current;
    const brand = brandRef.current;

    if (!overlay || !shape || !brand) return;

    return watchDesktopMotion(({ gsap }) => {
      if (overlay.hidden) return;
      const edge = { height: 100, depth: 0 };
      const earliestReveal = performance.now() + 480;
      let revealTimer: number | undefined;
      let reveal: gsap.core.Timeline | undefined;

      const logoEntrance = gsap.fromTo(
        brand,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.36, ease: "power2.out" },
      );

      const revealPage = () => {
        reveal = gsap.timeline({
          onUpdate: () => {
            const { height, depth } = edge;
            shape.setAttribute("d", `M 0 -1 H 100 V ${height} Q 50 ${height + depth} 0 ${height} Z`);
          },
          onComplete: () => {
            overlay.hidden = true;
          },
        });

        reveal
          .to(brand, { autoAlpha: 0, y: -20, duration: 0.3, ease: "power2.in" }, 0.15)
          .to(edge, { height: -24, duration: 0.7, ease: "power3.inOut" }, 0.08)
          .to(edge, { depth: 34, duration: 0.27, ease: "power2.out" }, 0.12)
          .to(edge, { depth: 0, duration: 0.35, ease: "power2.inOut" }, 0.43);
      };

      const queueReveal = () => {
        if (revealTimer !== undefined) return;
        revealTimer = window.setTimeout(revealPage, Math.max(0, earliestReveal - performance.now()));
      };

      window.addEventListener("load", queueReveal, { once: true });
      const loadTimeout = window.setTimeout(queueReveal, 1100);
      if (document.readyState === "complete") queueReveal();

      return () => {
        window.removeEventListener("load", queueReveal);
        window.clearTimeout(loadTimeout);
        window.clearTimeout(revealTimer);
        logoEntrance.revert();
        reveal?.revert();
        overlay.hidden = true;
      };
    });
  }, []);

  return (
    <div className="site-intro" ref={overlayRef} aria-hidden="true">
      <svg className="site-intro-shape" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={shapeRef} d={closedPath} />
      </svg>
      <div className="site-intro-brand" ref={brandRef}>
        <Image
          src="/images/main-logo-naqshar.png"
          width={326}
          height={162}
          alt=""
          sizes="clamp(9rem, 24vw, 15rem)"
        />
        <div className="site-intro-track"><span /></div>
      </div>
    </div>
  );
}
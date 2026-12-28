"use client";

import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export function SiteScroll({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const smoother = ScrollSmoother.create({
        wrapper,
        content,
        smooth: 0.85,
        smoothTouch: 0.15,
        ease: "power3.out",
        onFocusIn: (smoother, event) => event.target instanceof Node && smoother.content().contains(event.target),
      });

      if (document.querySelector(".site-menu[open]")) smoother.paused(true);
    });

    return () => motion.revert();
  }, []);

  return (
    <div className="site-scroll-wrapper" ref={wrapperRef}>
      <div className="site-scroll-content" ref={contentRef}>{children}</div>
    </div>
  );
}
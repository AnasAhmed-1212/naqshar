"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { watchDesktopMotion } from "@/lib/desktop-motion";

export function SiteScroll({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    return watchDesktopMotion(({ ScrollSmoother, observeScrollEffects }) => {
      const smoother = ScrollSmoother.create({
        wrapper,
        content,
        smooth: 0.85,
        ease: "power3.out",
        onFocusIn: (smoother, event) => event.target instanceof Node && smoother.content().contains(event.target),
      });

      if (document.querySelector(".site-menu[open]")) smoother.paused(true);
      const stopEffects = observeScrollEffects(content);

      return () => {
        stopEffects();
        smoother.kill();
      };
    });
  }, []);

  return (
    <div className="site-scroll-wrapper" ref={wrapperRef}>
      <div className="site-scroll-content" ref={contentRef}>{children}</div>
    </div>
  );
}

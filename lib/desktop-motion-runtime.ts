import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export { gsap, ScrollSmoother };

export function observeScrollEffects(content: HTMLElement) {
  const observed = new Set<HTMLElement>();
  const parallax = new Map<HTMLElement, gsap.core.Tween>();
  const progressBar = document.querySelector<HTMLElement>("[data-motion-progress]");

  function stopParallax(element: HTMLElement) {
    const tween = parallax.get(element);
    if (!tween) return;
    tween.scrollTrigger?.kill();
    tween.revert();
    parallax.delete(element);
  }

  const intersectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (element.hasAttribute("data-motion-parallax")) {
        // Cached routes remain in the DOM with a zero-size box when hidden.
        if (!entry.boundingClientRect.width || !entry.boundingClientRect.height) {
          stopParallax(element);
        } else if (entry.isIntersecting && !parallax.has(element)) {
          const tween = gsap.fromTo(element, { y: -25 }, {
            y: 25,
            ease: "none",
            scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
          parallax.set(element, tween);
        }
        continue;
      }

      const minimum = element.hasAttribute("data-motion-shutter") ? 0.24 : 0;
      if (!entry.isIntersecting || entry.intersectionRatio < minimum) continue;

      element.dataset.motionVisible = "";
      intersectionObserver.unobserve(element);
      observed.delete(element);
    }
  }, { threshold: [0, 0.24] });

  function syncEffects() {
    for (const element of observed) {
      if (content.contains(element)) continue;
      intersectionObserver.unobserve(element);
      observed.delete(element);
      stopParallax(element);
    }

    for (const element of content.querySelectorAll<HTMLElement>(
      ":is([data-motion-reveal], [data-motion-shutter], [data-motion-parallax]):not([data-motion-visible])",
    )) {
      if (observed.has(element)) continue;
      observed.add(element);
      intersectionObserver.observe(element);
    }
  }

  let progress: ScrollTrigger | undefined;
  if (progressBar) {
    progressBar.dataset.motionActive = "";
    const setProgress = ({ progress }: ScrollTrigger) => {
      progressBar.style.scale = String(progress) + " 1";
    };
    progress = ScrollTrigger.create({ start: 0, end: "max", onUpdate: setProgress, onRefresh: setProgress });
  }

  content.dataset.motionEnabled = "";
  const mutationObserver = new MutationObserver(syncEffects);
  mutationObserver.observe(content, { childList: true, subtree: true });
  syncEffects();

  return () => {
    mutationObserver.disconnect();
    intersectionObserver.disconnect();
    for (const element of parallax.keys()) stopParallax(element);
    for (const element of content.querySelectorAll<HTMLElement>("[data-motion-visible]")) {
      delete element.dataset.motionVisible;
    }
    if (progressBar) {
      delete progressBar.dataset.motionActive;
      progressBar.style.removeProperty("scale");
    }
    progress?.kill();
    delete content.dataset.motionEnabled;
  };
}

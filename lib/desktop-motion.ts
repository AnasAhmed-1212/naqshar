export const desktopViewportQuery = "(min-width: 54rem) and (hover: hover) and (pointer: fine)";
export const desktopMotionQuery = desktopViewportQuery + " and (prefers-reduced-motion: no-preference)";

type DesktopMotion = typeof import("./desktop-motion-runtime");

let runtime: DesktopMotion | undefined;

export function getSiteSmoother() {
  return runtime?.ScrollSmoother.get();
}

export function watchDesktopMotion(
  start: (motion: DesktopMotion) => (() => void) | void,
  query = desktopMotionQuery,
) {
  const media = window.matchMedia(query);
  let revision = 0;
  let stop: (() => void) | void;

  function reset() {
    revision++;
    stop?.();
    stop = undefined;
  }

  function sync() {
    reset();
    if (!media.matches) return;

    const current = revision;
    void import("./desktop-motion-runtime").then((motion) => {
      if (current !== revision || !media.matches) return;
      runtime = motion;
      stop = start(motion);
    }).catch((error: unknown) => {
      if (current === revision) console.error("Unable to start desktop motion", error);
    });
  }

  media.addEventListener("change", sync);
  sync();
  return () => {
    media.removeEventListener("change", sync);
    reset();
  };
}

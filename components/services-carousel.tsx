"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import styles from "./services-section.module.css";

export function ServicesCarousel({ children }: { children: ReactNode[] }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointerId: number;
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);
  const trackId = useId();
  const count = children.length;
  const [range, setRange] = useState({ first: 1, last: 1 });

  const updateRange = useCallback(() => {
    const viewport = track.current;
    const firstCard = viewport?.firstElementChild;
    const secondCard = firstCard?.nextElementSibling;
    if (!viewport || !(firstCard instanceof HTMLElement) || !(secondCard instanceof HTMLElement)) return;

    const stride = secondCard.offsetLeft - firstCard.offsetLeft;
    if (stride <= 0) return;

    const visible = Math.round((viewport.clientWidth - firstCard.offsetWidth) / stride) + 1;
    const first = Math.max(1, Math.round(viewport.scrollLeft / stride) + 1);
    const last = Math.min(count, first + visible - 1);
    setRange(current => current.first === first && current.last === last ? current : { first, last });
  }, [count]);

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;

    const observer = new ResizeObserver(updateRange);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [updateRange]);

  function goTo(index: number) {
    const viewport = track.current;
    const card = viewport?.children.item(Math.max(0, Math.min(count - 1, index)));
    if (viewport && card instanceof HTMLElement) viewport.scrollTo({ left: card.offsetLeft });
  }

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      moved: false,
    };
  }

  useEffect(() => {
    function finishDrag() {
      const press = drag.current;
      const viewport = track.current;
      drag.current = null;
      if (!press?.moved || !viewport) return;

      const position = viewport.scrollLeft;
      const nearest = Array.from(viewport.children).reduce((closest, card) => {
        if (!(card instanceof HTMLElement)) return closest;
        return Math.abs(card.offsetLeft - position) < Math.abs(closest - position)
          ? card.offsetLeft
          : closest;
      }, 0);

      delete viewport.dataset.dragging;
      viewport.scrollTo({ left: nearest });
    }

    function moveDrag(event: PointerEvent) {
      const press = drag.current;
      const viewport = track.current;
      if (press?.pointerId !== event.pointerId || !viewport) return;
      if ((event.buttons & 1) === 0) {
        finishDrag();
        return;
      }

      const distance = event.clientX - press.startX;
      if (!press.moved) {
        if (Math.abs(distance) < 6) return;
        press.moved = true;
        suppressClick.current = true;
        viewport.dataset.dragging = "";
      }

      event.preventDefault();
      viewport.scrollLeft = press.startScroll - distance;
    }

    function endDrag(event: PointerEvent) {
      if (drag.current?.pointerId === event.pointerId) finishDrag();
    }

    window.addEventListener("pointermove", moveDrag);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", finishDrag);
    return () => {
      window.removeEventListener("pointermove", moveDrag);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", finishDrag);
    };
  }, []);

  return (
    <>
      <div
        ref={track}
        className={styles.track}
        id={trackId}
        role="group"
        aria-label="Service cards"
        tabIndex={0}
        onScroll={updateRange}
        onPointerDown={startDrag}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            goTo(range.first - 1 + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {children}
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous service"
          aria-controls={trackId}
          aria-disabled={range.first === 1}
          onClick={() => {
            if (range.first > 1) goTo(range.first - 2);
          }}
        >
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <p role="status">
          {range.first === range.last ? range.first : `${range.first}–${range.last}`} of {count}
        </p>
        <button
          type="button"
          aria-label="Next service"
          aria-controls={trackId}
          aria-disabled={range.last === count}
          onClick={() => {
            if (range.last < count) goTo(range.first);
          }}
        >
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

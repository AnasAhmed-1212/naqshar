"use client";

import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Play, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./studio-stories.module.css";

type ProjectFilm = {
  title: string;
  src: StaticImageData;
  videoSrc?: string;
  brandCover?: boolean;
};

export function StudioFilms({ films }: { films: ProjectFilm[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const unlockScroll = useRef<(() => void) | null>(null);
  const titleId = useId();
  const [title, setTitle] = useState("Project film");
  const [failed, setFailed] = useState(false);
  const hasVideo = films.some(film => film.videoSrc);

  useEffect(() => () => unlockScroll.current?.(), []);

  function openFilm(film: ProjectFilm) {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog || dialog.open || !video || !film.videoSrc) return;

    setTitle(film.title);
    setFailed(false);
    video.poster = film.src.src;
    video.src = film.videoSrc;

    dialog.showModal();
    const smoother = ScrollSmoother.get();
    if (smoother && !smoother.paused()) {
      smoother.paused(true);
      unlockScroll.current = () => smoother.paused(false);
    }

    void video.play().catch(() => {
      // The visible player controls allow playback when autoplay is restricted.
    });
  }

  function stopFilm() {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    unlockScroll.current?.();
    unlockScroll.current = null;
  }

  return (
    <>
      <ul className={styles.films} role="list" aria-label="Naqshar project videos">
        {films.map(film => {
          const className = `${styles.film}${film.brandCover ? ` ${styles.brandCover}` : ""}`;
          const cover = (
            <>
              <Image
                src={film.src}
                alt=""
                fill
                sizes="(width < 38rem) 384px, (width < 68rem) 520px, 640px"
              />
              <span className={styles.filmTitle}>{film.title}</span>
            </>
          );

          return (
            <li key={film.title}>
              {film.videoSrc ? (
                <button
                  type="button"
                  className={className}
                  aria-label={`Watch ${film.title}`}
                  aria-haspopup="dialog"
                  onClick={() => openFilm(film)}
                >
                  {cover}
                  <span className={styles.play}><Play size={17} aria-hidden="true" /></span>
                </button>
              ) : (
                <div className={className}>{cover}</div>
              )}
            </li>
          );
        })}
      </ul>
      {!hasVideo && <p className={styles.filmStatus}>Project films are currently unavailable.</p>}
      {hasVideo && (
        <dialog className={styles.player} ref={dialogRef} aria-labelledby={titleId} onClose={stopFilm}>
          <div className={styles.playerHeader}>
            <h3 id={titleId}>{title}</h3>
            <button type="button" aria-label="Close video" onClick={() => dialogRef.current?.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <video
            ref={videoRef}
            controls
            playsInline
            preload="none"
            aria-labelledby={titleId}
            onError={() => {
              if (videoRef.current?.hasAttribute("src")) setFailed(true);
            }}
          />
          {failed && <p role="alert" className={styles.playerError}>This video could not be loaded.</p>}
        </dialog>
      )}
    </>
  );
}

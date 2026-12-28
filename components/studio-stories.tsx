import { statSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import snooker from "@/public/images/studio-snooker-club.jpg";
import tapal from "@/public/images/studio-tapal-workspace.jpg";
import wardrobe from "@/public/images/studio-bathroom-wardrobe.jpg";
import { ScrollReveal } from "./scroll-motion";
import { StudioFilms } from "./studio-films";
import styles from "./studio-stories.module.css";

const testimonialSource = "https://naqshar.com/about-us/";

const testimonials = [
  {
    name: "Hira Khan",
    initials: "HK",
    role: "Corporate client",
    quote: "Professional, creative, and reliable",
  },
  {
    name: "Ahmed Raza",
    initials: "AR",
    role: "Real estate developer",
    quote: "thoughtful planning, modern design, and practical architectural solutions",
  },
  {
    name: "Sana Javed",
    initials: "SJ",
    role: "Interior consultant",
    quote: "make every project feel elegant, functional, and well-planned",
  },
];

const films = [
  {
    title: "Snooker club interiors",
    src: snooker,
    video: "studio-snooker-club",
  },
  {
    title: "Tapal Tea workspace",
    src: tapal,
    video: "studio-tapal-workspace",
  },
  {
    title: "Bathroom & wardrobe",
    src: wardrobe,
    video: "studio-bathroom-wardrobe",
    brandCover: true,
  },
];

const videoFormats = ["mp4", "webm"];

function getVideoSource(stem: string) {
  const format = videoFormats.find(extension =>
    statSync(join(process.cwd(), "public", "videos", `${stem}.${extension}`), { throwIfNoEntry: false })?.isFile(),
  );

  return format ? `/videos/${stem}.${format}` : undefined;
}

export function StudioStories() {
  return (
    <div className={styles.section}>
      <div className={`site-frame ${styles.panels}`}>
        <ScrollReveal as="section" className={styles.panel} aria-labelledby="studio-feedback">
          <h2 id="studio-feedback">What clients <em>and partners say.</em></h2>
          <ul className={styles.testimonials} role="list">
            {testimonials.map(({ name, initials, role, quote }) => (
              <li key={name}>
                <figure className={styles.testimonial}>
                  <Quote size={21} strokeWidth={1.6} aria-hidden="true" />
                  <blockquote cite={testimonialSource}>
                    <p>“{quote}”</p>
                  </blockquote>
                  <figcaption>
                    <span className={styles.avatar} aria-hidden="true">{initials}</span>
                    <span>
                      <strong>{name}</strong>
                      <span className={styles.role}>{role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <a className={styles.resourceLink} href={testimonialSource}>
            Read published testimonials <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </ScrollReveal>

        <ScrollReveal as="section" order={1} className={`${styles.panel} ${styles.mediaPanel}`} aria-labelledby="studio-films">
          <h2 id="studio-films">Project films <em>&amp; resources.</em></h2>
          <StudioFilms films={films.map(({ video, ...film }) => ({ ...film, videoSrc: getVideoSource(video) }))} />
          <Link className={styles.resourceLink} href="/projects">
            Browse our portfolio <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </div>
    </div>
  );
}

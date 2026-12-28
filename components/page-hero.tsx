import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { ScrollMedia, ScrollReveal } from "./scroll-motion";
import styles from "./page-hero.module.css";

type PageHeroProps = {
  title: ReactNode;
  description: string;
  image: { src: string; alt: string; position?: string };
  back?: { href: string; label: string };
  jump?: { id: string; label: string };
};

export function PageHero({ title, description, image, back, jump }: PageHeroProps) {
  return (
    <header className={styles.hero} data-page-hero="">
      <ScrollMedia className={styles.image} parallax>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      </ScrollMedia>
      <div className={`site-frame ${styles.frame}`}>
        <ScrollReveal className={styles.copy}>
          {back && (
            <Link className={styles.back} href={back.href}>
              <ArrowLeft size={17} aria-hidden="true" /> {back.label}
            </Link>
          )}
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
          {jump && (
            <a className={styles.jump} href={`#${jump.id}`}>
              {jump.label} <ArrowDown size={17} aria-hidden="true" />
            </a>
          )}
        </ScrollReveal>
      </div>
    </header>
  );
}

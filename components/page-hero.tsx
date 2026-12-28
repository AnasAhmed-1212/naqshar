import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { Breadcrumbs, type Breadcrumb } from "./breadcrumbs";
import { ScrollMedia, ScrollReveal } from "./scroll-motion";
import styles from "./page-hero.module.css";

type PageHeroProps = {
  title: ReactNode;
  description: string;
  image: { src: string; alt: string; position?: string };
  breadcrumbs?: Breadcrumb[];
  jump?: { id: string; label: string };
};

export function PageHero({ title, description, image, breadcrumbs, jump }: PageHeroProps) {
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
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} className={styles.breadcrumbs} />}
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

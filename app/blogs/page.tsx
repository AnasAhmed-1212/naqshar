import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ScrollMedia, ScrollReveal } from "@/components/scroll-motion";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";
import { studioArticles } from "@/lib/studio-articles";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on architecture, interior design, and urban planning from Naqshar’s Karachi studio.",
};

export default function BlogsPage() {
  return (
    <div className={styles.paper}>
      <PageHero
        title={<>Studio <em>journal</em></>}
        image={{ src: naqsharImage("architecture-in-seul.jpg"), alt: "Curved architecture with sweeping panel lines" }}
        jump={{ id: "journal-articles", label: "Read the articles" }}
        description="Design notes from Naqshar’s work on homes, workplaces, and public spaces."
      />
      <section className={`site-frame ${styles.section}`} aria-labelledby="journal-articles">
        <ScrollReveal as="h2" className={styles.heading} id="journal-articles">From the <em>portfolio.</em></ScrollReveal>
        <ul className={styles.cards} role="list">
          {studioArticles.map(({ slug, title, description, cover }, index) => (
            <ScrollReveal as="li" key={slug} order={index}>
              <Link className={styles.card} href={`/blogs/${slug}`}>
                <ScrollMedia className={styles.media} interactive>
                  <Image src={naqsharImage(cover)} alt="" fill sizes="(width < 34rem) 90vw, (width < 52rem) 45vw, 30vw" />
                </ScrollMedia>
                <div className={styles.cardCopy}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </ul>
      </section>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { naqsharImage } from "@/lib/naqshar-images";
import { portfolio } from "@/lib/portfolio";
import { ScrollMedia, ScrollReveal } from "./scroll-motion";
import styles from "./content-page.module.css";

export function PortfolioGrid({ featured = false }: { featured?: boolean }) {
  const categories = featured
    ? portfolio.filter(({ slug }) => ["civic-projects", "commercial", "residential"].includes(slug))
    : portfolio;

  return (
    <section className={`${styles.paper} ${styles.section}`} aria-labelledby="portfolio-heading">
      <div className="site-frame">
        <ScrollReveal as="h2" className={styles.heading} id="portfolio-heading">
          {featured ? <>Explore our <em>portfolio.</em></> : <>Browse by <em>project type.</em></>}
        </ScrollReveal>
        <ul className={styles.cards} role="list">
          {categories.map(({ slug, title, description, cover }, index) => (
            <ScrollReveal as="li" key={slug} order={index}>
              <Link className={styles.card} href={`/projects/${slug}`}>
                <ScrollMedia className={styles.media} interactive>
                  <Image
                    src={naqsharImage(cover)}
                    alt=""
                    fill
                    sizes="(width < 34rem) 90vw, (width < 52rem) 45vw, 30vw"
                    loading={!featured && index < 3 ? "eager" : undefined}
                  />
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
        {featured && (
          <Link className={`titanium-control ${styles.sectionLink}`} data-metal="gold" href="/projects">
            View all projects <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}

import Image from "next/image";
import { ApproachTicker } from "./approach-ticker";
import Link from "next/link";
import { ArrowUpRight, DraftingCompass, Leaf } from "lucide-react";
import sketch from "@/public/images/naqshar-design-sketch.webp";
import { ScrollReveal } from "./scroll-motion";
import styles from "./home-sections.module.css";

const process = [
  {
    title: "Space planning",
    description: "We begin with the site, the brief, and how people will use the space.",
  },
  {
    title: "Architectural design",
    description: "We develop sketches into layouts and material choices that fit the project.",
  },
  {
    title: "Construction",
    description: "With the design finalized, we coordinate the work that brings it to life.",
  },
];

export function HomeSections() {
  return (
    <>
      <section className={styles.approach} aria-labelledby="approach-title">
        <ScrollReveal className={styles.approachHeading}>
          <h2 id="approach-title">Turning visions <em>into reality.</em></h2>
        </ScrollReveal>

        <ScrollReveal className={styles.artwork} order={1}>
          <Image
            className={styles.sketch}
            src={sketch}
            alt="Concept sketch of a concrete building with gold roof fins and a recessed glass entrance"
            sizes="(max-width: 800px) 95vw, (max-width: 2200px) 53vw, 1152px"
          />
        </ScrollReveal>

        <div className={styles.approachDetails}>
          <div className={styles.principles}>
            <div className={styles.principle}>
              <DraftingCompass size={24} aria-hidden="true" />
              <h3>Design</h3>
              <p>Innovative concepts</p>
            </div>
            <div className={styles.principle}>
              <Leaf size={24} aria-hidden="true" />
              <h3>Sustainability</h3>
              <p>Green building</p>
            </div>
          </div>
          <div className={styles.approachDescription}>
            <p>
              We design homes, workplaces, and public spaces by studying the site, listening to
              the people who will use it, and developing the details from sketch to construction.
            </p>
            <Link className="titanium-control" data-metal="gold" href="/services">
              Explore our services <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ApproachTicker />
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className="site-frame">
          <ScrollReveal as="h2" id="process-title">From plan to construction</ScrollReveal>
          <ol className={styles.processList}>
            {process.map(({ title, description }, index) => (
              <ScrollReveal as="li" key={title} order={index}>
                <h3>{title}</h3>
                <p>{description}</p>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
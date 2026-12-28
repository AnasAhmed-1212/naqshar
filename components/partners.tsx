import Image from "next/image";
import { founders } from "@/lib/studio-team";
import { ScrollMedia, ScrollReveal } from "./scroll-motion";
import styles from "./partners.module.css";

export function Partners() {
  return (
    <section className={styles.section} aria-labelledby="founders-title">
      <div className="site-frame">
        <ScrollReveal className={styles.heading}>
          <h2 id="founders-title">Our <em>Founders</em></h2>
        </ScrollReveal>

        <ul className={styles.grid} role="list">
          {founders.map(({ name, role, image }, index) => (
            <ScrollReveal as="li" className={styles.card} key={name} order={index}>
              <ScrollMedia className={styles.portrait}>
                <Image src={image} alt="" fill sizes="(width < 48rem) 90vw, (width < 100rem) 30vw, 29rem" />
              </ScrollMedia>
              <div className={styles.details}>
                <h3>{name}</h3>
                <p className={styles.role}>{role}</p>
                <p>Founder &amp; Architect</p>
              </div>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

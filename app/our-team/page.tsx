import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Partners } from "@/components/partners";
import { ScrollReveal } from "@/components/scroll-motion";
import styles from "@/components/content-page.module.css";
import { studioTeam } from "@/lib/studio-team";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet Naqshar’s founding partners and the architecture, planning, interiors, and development team.",
};

export default function TeamPage() {
  return (
    <div className={styles.paper}>
      <PageHero
        title={<>Our <em>team</em></>}
        image={{
          src: naqsharImage("team-of-business-people-discussing-construction-plans.jpg"),
          alt: "Hands reviewing architectural plans around a studio table",
          position: "center 64%",
        }}
        jump={{ id: "founders-title", label: "Meet the founders" }}
        description="Architects, planners, designers, and technical specialists working across Naqshar’s projects."
      />
      <Partners />
      <section className={`site-frame ${styles.section}`} aria-labelledby="studio-team">
        <ScrollReveal as="h2" className={styles.heading} id="studio-team">Studio <em>team.</em></ScrollReveal>
        <ul className={styles.tiles} role="list">
          {studioTeam.map(({ name, role, specialty }, index) => (
            <ScrollReveal as="li" className={styles.tile} key={name} order={index}>
              <h3>{name}</h3>
              <p>{role}</p>
              <p>{specialty}</p>
            </ScrollReveal>
          ))}
        </ul>
      </section>
    </div>
  );
}

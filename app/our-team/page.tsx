import { pageMetadata } from "@/lib/site-seo";
import { PageHero } from "@/components/page-hero";
import { Partners } from "@/components/partners";
import { ScrollReveal } from "@/components/scroll-motion";
import styles from "@/components/content-page.module.css";
import { studioTeam } from "@/lib/studio-team";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata = pageMetadata({
  path: "/our-team",
  title: "Our Architects, Designers & Planners",
  description: "Meet the founders, architects, interior designers, planners, and technical specialists at Naqshar’s Karachi studio.",
  image: { src: naqsharImage("founder-11.png", "06"), alt: "M. Hassan Zafar, founder and architect at Naqshar" },
});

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

import { pageMetadata } from "@/lib/site-seo";
import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { Partners } from "@/components/partners";
import { StudioStats } from "@/components/studio-stats";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata = pageMetadata({
  path: "/about-us",
  title: "About Our Karachi Architecture Studio",
  description: "Learn about Naqshar’s architecture and interior design firm in Karachi and our approach to urban planning, construction, and real estate development.",
  image: { src: naqsharImage("res-6.jpg"), alt: "Residential design with planted terraces" },
});

export default function AboutPage() {
  return (
    <div className={styles.paper}>
      <PageHero
        title={<>About <em>us</em></>}
        description="Naqshar is a Karachi-based practice working across architecture, interiors, urban planning, and development."
        image={{ src: naqsharImage("res-6.jpg"), alt: "Residential design with planted terraces from Naqshar’s portfolio" }}
        jump={{ id: "about-naqshar", label: "Explore the studio" }}
      />
      <AboutSection />
      <StudioStats />
      <section className={`site-frame ${styles.section}`} aria-labelledby="studio-purpose">
        <h2 className={styles.heading} id="studio-purpose">What guides <em>our work.</em></h2>
        <div className={styles.split}>
          <div className={styles.prose}>
            <h2>Our vision</h2>
            <p>To improve the spaces people live, work, and gather in through architecture that responds to its surroundings and stands the test of everyday use.</p>
          </div>
          <div className={styles.prose}>
            <h2>Our mission</h2>
            <p>To work closely with clients, bring design and technical expertise together, and follow through on the details that make a project work.</p>
          </div>
        </div>
        <Link href="/our-team" className={styles.teamLink}>Meet the full team</Link>
      </section>
      <PortfolioGrid featured />
      <Partners />
    </div>
  );
}

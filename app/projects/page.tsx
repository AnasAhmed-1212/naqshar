import { pageMetadata } from "@/lib/site-seo";
import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Architecture & Interior Design Portfolio",
  description: "Explore Naqshar’s residential architecture, commercial interiors, civic projects, exhibition stands, and urban design portfolio across Pakistan.",
  image: { src: naqsharImage("civic-5.jpg"), alt: "Architectural rendering from Naqshar’s civic portfolio" },
});

export default function ProjectsPage() {
  return (
    <div className={styles.paper}>
      <PageHero
        title={<>Selected <em>projects</em></>}
        jump={{ id: "portfolio-heading", label: "Browse project categories" }}
        description="Explore architecture, interiors, and urban design across Pakistan, from private homes and workplaces to public spaces."
        image={{ src: naqsharImage("civic-5.jpg"), alt: "Architectural rendering from Naqshar’s civic portfolio" }}
      />
      <PortfolioGrid />
    </div>
  );
}

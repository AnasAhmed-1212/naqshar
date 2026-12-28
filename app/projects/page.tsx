import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Naqshar’s civic, commercial, exhibition, residential, interior, and urban design projects.",
};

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

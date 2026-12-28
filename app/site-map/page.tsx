import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import styles from "@/components/content-page.module.css";
import { siteDirectory } from "@/lib/site-directory";
import { defaultShareImage, pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata({
  path: "/site-map",
  title: "Site Map",
  description: "Browse all Naqshar pages, architectural services, project galleries, and studio articles.",
});

export default function SiteMapPage() {
  return (
    <div className={styles.paper}>
      <PageHero
        title={<>Site <em>map</em></>}
        description="Find our studio pages, services, project galleries, and journal articles in one place."
        image={defaultShareImage}
        jump={{ id: "site-map-links", label: "Browse the links" }}
      />
      <nav className={`site-frame ${styles.section} ${styles.directoryNav}`} id="site-map-links" aria-label="All website pages">
        <div className={styles.directory}>
          {siteDirectory.map(({ title, links }) => (
            <section className={styles.panel} key={title}>
              <h2>{title}</h2>
              <ul role="list">
                {links.filter(({ href }) => href !== "/site-map").map(({ href, label }) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </nav>
    </div>
  );
}

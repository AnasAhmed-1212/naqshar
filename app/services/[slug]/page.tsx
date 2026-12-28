import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import styles from "@/components/content-page.module.css";
import { getService, services } from "@/lib/services";
import { naqsharImage } from "@/lib/naqshar-images";
import { getProjectCategory } from "@/lib/portfolio";
import { businessId, pageMetadata, siteUrl } from "@/lib/site-seo";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();

  return pageMetadata({
    path: `/services/${service.slug}`,
    title: service.searchTitle,
    description: service.description,
    image: { src: naqsharImage(service.cover), alt: service.title },
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const category = getProjectCategory(service.relatedProjectCategory);

  return (
    <div className={styles.paper}>
      <JsonLd value={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        url: siteUrl(path),
        description: service.overview,
        provider: { "@id": businessId },
        areaServed: { "@type": "Country", name: "Pakistan" },
      }} />
      <PageHero
        title={service.title}
        description={service.description}
        image={{ src: naqsharImage(service.cover), alt: "" }}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: path, label: service.title },
        ]}
      />
      <section className={`site-frame ${styles.section}`} aria-labelledby="service-scope">
        <div className={styles.split}>
          <div className={styles.prose}>
            <h2 id="service-scope">What we can help with</h2>
            <p>{service.overview}</p>
            <ul>
              {service.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
          <div className={styles.panel}>
            <h2>Discuss your project</h2>
            <p className={styles.lead}>Tell us about the site, what you want to achieve, and your timeline.</p>
            <Link className={`titanium-control ${styles.sectionLink}`} data-metal="gold" href="/contact-us#project-enquiry">
              Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            {category && (
              <div>
                <Link className={styles.teamLink} href={`/projects/${category.slug}`}>
                  Explore {category.title.toLowerCase()} in our portfolio
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

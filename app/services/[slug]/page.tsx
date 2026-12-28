import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import styles from "@/components/content-page.module.css";
import { getService, services } from "@/lib/services";
import { naqsharImage } from "@/lib/naqshar-images";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();

  return { title: service.title, description: service.description };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <div className={styles.paper}>
      <PageHero
        title={service.title}
        description={service.description}
        image={{ src: naqsharImage(service.cover), alt: "" }}
        back={{ href: "/services", label: "All services" }}
      />
      <section className={`site-frame ${styles.section}`} aria-labelledby="service-scope">
        <div className={styles.split}>
          <div className={styles.prose}>
            <h2 id="service-scope">What we can help with</h2>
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
          </div>
        </div>
      </section>
    </div>
  );
}

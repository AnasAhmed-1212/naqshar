import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services, serviceQuestions } from "@/lib/services";
import { ScrollReveal } from "./scroll-motion";
import { ServicesCarousel } from "./services-carousel";
import styles from "./services-section.module.css";

export function ServicesSection({ standalone = false }: { standalone?: boolean }) {
  const visibleServices = standalone ? services : services.slice(0, 9);
  const cards = visibleServices.map(({ slug, title, description, details, Icon }, index) => (
    <ScrollReveal as="article" className={styles.card} key={slug} order={index}>
      <div className={styles.cardHeader}>
        <div className={styles.serviceIcon}>
          <Icon size={28} strokeWidth={1.65} aria-hidden="true" />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <ul className={styles.details} role="list">
        {details.map((detail) => (
          <li key={detail}>
            <span className={styles.check}><Check size={12} strokeWidth={2.5} aria-hidden="true" /></span>
            {detail}
          </li>
        ))}
      </ul>
      <Link className={styles.contact} href={`/services/${slug}`} draggable={false} aria-label={`Explore ${title}`}>
        Explore service <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </ScrollReveal>
  ));

  return (
    <section className={styles.section} aria-labelledby="naqshar-services">
      <div className="site-frame">
        <ScrollReveal as="header" className={styles.header}>
          <h2 id="naqshar-services">
            {standalone ? <>All {services.length} <em>services</em></> : <>Design services <em>for every stage.</em></>}
          </h2>
          {!standalone && <p>Architecture, planning, and delivery for projects across Pakistan.</p>}
        </ScrollReveal>
        {standalone ? (
          <>
            <div className={styles.catalogue}>{cards}</div>
            <section className={styles.faq} aria-labelledby="service-questions">
              <h2 id="service-questions">Frequently asked questions</h2>
              {serviceQuestions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          </>
        ) : (
          <>
            <ServicesCarousel>{cards}</ServicesCarousel>
            <Link className={`titanium-control ${styles.viewAll}`} data-metal="gold" href="/services">
              View all {services.length} services <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-motion";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";
import { getProjectCategory, portfolio } from "@/lib/portfolio";

type ProjectCategoryPageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return portfolio.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: ProjectCategoryPageProps): Promise<Metadata> {
  const category = getProjectCategory((await params).category);
  if (!category) notFound();

  return { title: category.title, description: category.description };
}

export default async function ProjectCategoryPage({ params }: ProjectCategoryPageProps) {
  const category = getProjectCategory((await params).category);
  if (!category) notFound();

  return (
    <div className={styles.paper}>
      <PageHero
        title={category.title}
        description={category.description}
        image={{ src: naqsharImage(category.cover), alt: "" }}
        back={{ href: "/projects", label: "All projects" }}
      />
      <div className={`site-frame ${styles.section} ${styles.projectList}`}>
        {category.projects.map(({ title, description, client, scope, images }) => (
          <article className={styles.project} key={title}>
            <ScrollReveal className={styles.projectCopy}>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
              <dl className={styles.facts}>
                {client && <div><dt>Client</dt><dd>{client}</dd></div>}
                <div><dt>Scope</dt><dd>{scope}</dd></div>
              </dl>
            </ScrollReveal>
            <ul className={styles.gallery} role="list">
              {images.map((filename, index) => (
                <ScrollReveal as="li" key={filename} order={index}>
                  <a className={styles.media} href={naqsharImage(filename)} aria-label={`Open ${title}, image ${index + 1}`}>
                    <Image src={naqsharImage(filename)} alt="" fill sizes="(width < 52rem) 45vw, 30vw" />
                  </a>
                </ScrollReveal>
              ))}
            </ul>
          </article>
        ))}
        <Link className={styles.back} href="/projects">Browse all project categories</Link>
      </div>
    </div>
  );
}

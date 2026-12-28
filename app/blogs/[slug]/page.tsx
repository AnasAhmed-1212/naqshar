import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";
import { getStudioArticle, studioArticles } from "@/lib/studio-articles";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studioArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getStudioArticle((await params).slug);
  if (!article) notFound();

  return { title: article.title, description: article.description };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getStudioArticle((await params).slug);
  if (!article) notFound();

  return (
    <article className={styles.paper}>
      <PageHero
        title={article.title}
        description={article.description}
        back={{ href: "/blogs", label: "All articles" }}
        image={{ src: naqsharImage(article.cover), alt: article.coverAlt }}
      />
      <div className={`site-frame ${styles.section}`}>
        <div className={styles.prose}>
          {article.sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
        <Link className={`titanium-control ${styles.sectionLink}`} data-metal="gold" href={article.related.href}>
          {article.related.label} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import styles from "@/components/content-page.module.css";
import { naqsharImage } from "@/lib/naqshar-images";
import { getStudioArticle, studioArticles } from "@/lib/studio-articles";
import { businessId, pageMetadata, siteName, siteUrl } from "@/lib/site-seo";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studioArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getStudioArticle((await params).slug);
  if (!article) notFound();

  return pageMetadata({
    path: `/blogs/${article.slug}`,
    title: article.title,
    description: article.description,
    image: { src: naqsharImage(article.cover), alt: article.coverAlt },
    article: true,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getStudioArticle((await params).slug);
  if (!article) notFound();

  const path = `/blogs/${article.slug}`;

  return (
    <article className={styles.paper}>
      <JsonLd value={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        image: siteUrl(naqsharImage(article.cover)),
        url: siteUrl(path),
        mainEntityOfPage: siteUrl(path),
        author: { "@type": "Organization", "@id": businessId, name: siteName, url: siteUrl("/") },
        publisher: { "@id": businessId },
      }} />
      <PageHero
        title={article.title}
        description={article.description}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/blogs", label: "Blog" },
          { href: path, label: article.title },
        ]}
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

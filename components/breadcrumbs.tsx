import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteUrl } from "@/lib/site-seo";
import { JsonLd } from "./json-ld";

export type Breadcrumb = { href: string; label: string };

export function Breadcrumbs({ items, className }: { items: Breadcrumb[]; className: string }) {
  const lastIndex = items.length - 1;

  return (
    <>
      <nav className={className} aria-label="Breadcrumb">
        <ol role="list">
          {items.map(({ href, label }, index) => (
            <li key={href}>
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
              {index === lastIndex ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd value={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map(({ href, label }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: label,
          item: siteUrl(href),
        })),
      }} />
    </>
  );
}

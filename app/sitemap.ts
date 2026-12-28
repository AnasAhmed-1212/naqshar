import type { MetadataRoute } from "next";
import { naqsharImage } from "@/lib/naqshar-images";
import { portfolio } from "@/lib/portfolio";
import { siteDirectory } from "@/lib/site-directory";
import { siteUrl } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectImages = new Map(portfolio.map(({ slug, cover, projects }) => [
    `/projects/${slug}`,
    [...new Set([cover, ...projects.flatMap(({ images }) => images)])].map((image) => siteUrl(naqsharImage(image))),
  ]));

  return siteDirectory.flatMap(({ links }) => links.map(({ href }) => ({
    url: siteUrl(href),
    images: projectImages.get(href),
  })));
}

import { portfolio } from "./portfolio";
import { services } from "./services";
import { siteMapLink, siteNavigation } from "./site-navigation";
import { studioArticles } from "./studio-articles";

export const siteDirectory = [
  { title: "Main pages", links: [...siteNavigation, siteMapLink] },
  {
    title: "Architecture and design services",
    links: services.map(({ slug, title }) => ({ href: `/services/${slug}`, label: title })),
  },
  {
    title: "Project portfolio",
    links: portfolio.map(({ slug, title }) => ({ href: `/projects/${slug}`, label: title })),
  },
  {
    title: "Studio journal",
    links: studioArticles.map(({ slug, title }) => ({ href: `/blogs/${slug}`, label: title })),
  },
];

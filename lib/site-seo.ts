import type { Metadata } from "next";
import { naqsharImage } from "./naqshar-images";

export const siteOrigin = "https://naqshar.com";
export const siteName = "Naqshar Architects & Consultants";
export const siteDescription = "Naqshar is an architecture firm in Karachi offering architectural design, interiors, urban planning, and construction support across Pakistan.";
export const defaultShareImage = {
  src: naqsharImage("res-3.jpg"),
  alt: "Exterior rendering of Naqshar’s family residence design",
};

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  article?: boolean;
};

export function pageMetadata({
  path,
  title,
  description,
  image = defaultShareImage,
  article = false,
}: PageMetadata): Metadata {
  const url = siteUrl(path);
  const shareTitle = `${title} | Naqshar`;
  const images = [{ url: siteUrl(image.src), alt: image.alt }];

  return {
    title: path === "/" ? { absolute: shareTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName,
      locale: "en_PK",
      type: article ? "article" : "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
  };
}

export const businessId = `${siteOrigin}/#business`;

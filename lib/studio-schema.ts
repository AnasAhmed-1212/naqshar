import { studioArea, studioCity, studioDirections, studioEmails, studioPhones, studioPostalCode, studioSocialUrls, studioStreet } from "./studio-contact";
import { businessId, defaultShareImage, siteDescription, siteName, siteUrl } from "./site-seo";

export const studioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      name: siteName,
      alternateName: "Naqshar",
      url: siteUrl("/"),
      inLanguage: "en-PK",
      publisher: { "@id": businessId },
    },
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: siteName,
      legalName: "Naqshar Pvt. Ltd.",
      url: siteUrl("/"),
      description: siteDescription,
      logo: siteUrl("/images/main-logo-naqshar.png"),
      image: siteUrl(defaultShareImage.src),
      telephone: studioPhones[0].href.replace("tel:", ""),
      email: studioEmails[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: `${studioStreet}, ${studioArea}`,
        addressLocality: studioCity,
        addressRegion: "Sindh",
        postalCode: studioPostalCode,
        addressCountry: "PK",
      },
      areaServed: { "@type": "Country", name: "Pakistan" },
      hasMap: studioDirections,
      sameAs: Object.values(studioSocialUrls),
    },
  ],
};

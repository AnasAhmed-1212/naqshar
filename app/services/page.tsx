import { pageMetadata } from "@/lib/site-seo";
import { PageHero } from "@/components/page-hero";
import { ServicesSection } from "@/components/services-section";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata = pageMetadata({
  path: "/services",
  title: "Architecture & Interior Design Services in Karachi",
  description: "Explore Naqshar’s 19 services across architecture, interior design, urban planning, 3D rendering, construction, project management, and GIS mapping.",
  image: { src: naqsharImage("view-from-above-of-architectural-blueprint-on-white-paper.jpg"), alt: "Architectural plans laid out for design review" },
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={<>Our <em>services</em></>}
        description="Architecture, interiors, planning, and construction support for projects across Pakistan."
        image={{
          src: naqsharImage("view-from-above-of-architectural-blueprint-on-white-paper.jpg"),
          alt: "Architectural plans laid out for design review",
        }}
        jump={{ id: "naqshar-services", label: "Browse services" }}
      />
      <ServicesSection standalone />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServicesSection } from "@/components/services-section";
import { naqsharImage } from "@/lib/naqshar-images";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore all 19 Naqshar services, from architecture and urban planning to construction, procurement, and GIS.",
};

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

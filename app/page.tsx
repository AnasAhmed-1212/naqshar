import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  DraftingCompass,
  Layers,
  Phone,
} from "lucide-react";
import { AboutSection } from "@/components/about-section";
import { HeroCard } from "@/components/hero-card";
import { HomeSections } from "@/components/home-sections";
import { ImageMaskSequence } from "@/components/image-mask-sequence";
import { JsonLd } from "@/components/json-ld";
import { Partners } from "@/components/partners";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { ScrollBanner } from "@/components/scroll-banner";
import { ServicesSection } from "@/components/services-section";
import { SocialLinks } from "@/components/social-links";
import { StudioNetwork } from "@/components/studio-network";
import { StudioStats } from "@/components/studio-stats";
import { StudioStories } from "@/components/studio-stories";
import styles from "@/components/scroll-banner.module.css";
import { pageMetadata, siteDescription } from "@/lib/site-seo";
import { studioSchema } from "@/lib/studio-schema";
import residenceDaylight from "@/public/images/naqshar/2026/07/res-3.jpg";
import residenceDusk from "@/public/images/naqshar/2026/07/res-2.jpg";
import bannerDrawing from "@/public/banner/front-banner2.png";
import architect from "@/public/pngss/Untitled Design.png";

export const metadata = pageMetadata({
  path: "/",
  title: "Architects & Interior Designers in Karachi",
  description: siteDescription,
});

const features = [
  { number: "01", label: "100% satisfaction guarantee", Icon: BadgeCheck },
  { number: "02", label: "Quality architectural design", Icon: DraftingCompass },
  { number: "03", label: "Professional concept development", Icon: Layers },
];

export default function Home() {
  return (
    <div className="home-hero">
      <JsonLd value={studioSchema} />
      <ScrollBanner
        opening={
          <>
            <div className={styles.drawing} aria-hidden="true">
              <Image src={bannerDrawing} alt="" fill sizes="(width < 54rem) 1200px, 100vw" loading="eager" />
            </div>

            <div className={styles.rail} data-opening-fade>
              <a className={styles.phone} href="tel:+923062267139" aria-label="Call Naqshar">
                <Phone size={18} aria-hidden="true" />
              </a>
              <Link className={styles.brand} href="/" aria-label="Naqshar home">
                <Image
                  src="/images/main-logo-naqshar.png"
                  alt=""
                  width={326}
                  height={162}
                  sizes="160px"
                  unoptimized
                />
              </Link>
              <SocialLinks className={styles.socials} label="Naqshar social profiles on the homepage" />
            </div>

            <div className={styles.intro} data-opening-fade>
              <h1 id="home-title">Setting a benchmark for quality spaces out of this world.</h1>
              <Link className="titanium-control" data-metal="gold" href="/contact-us">
                Get in touch <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <HeroCard>
              <div className={styles.sheetCopy}>
                <p>Naqshar · Architects &amp; Consultants</p>
                <div className={styles.sheetTitle}>
                  <span className="home-text-window"><span data-card-title-line>Spaces built</span></span>
                  <span className="home-text-window"><em data-card-title-line>to last.</em></span>
                </div>
              </div>
              <div className={styles.sheetImage}>
                <Image
                  src={residenceDaylight}
                  alt="Front elevation of a Naqshar family residence in daylight"
                  fill
                  sizes="(width < 54rem) min(78vw, 23rem), 30vw"
                  loading="eager"
                />
              </div>
            </HeroCard>

            <ul className={styles.features} data-opening-fade aria-label="What Naqshar offers">
              {features.map(({ number, label, Icon }) => (
                <li key={number}>
                  <Icon size={20} aria-hidden="true" />
                  <span className={styles.featureNumber} aria-hidden="true">{number}</span>
                  <span className={styles.featureLabel}>{label}</span>
                </li>
              ))}
            </ul>
          </>
        }
      >
        <div className="home-hero-paper">
          <div className="home-hero-inner">
            <p className="home-hero-label">Architecture, interiors &amp; planning</p>
            <h2 className="home-hero-title">
              <span className="home-text-window"><span data-hero-title-line>Spaces built</span></span>{" "}
              <span className="home-text-window"><em data-hero-title-line>to last.</em></span>
            </h2>
            <div className="home-hero-details">
              <p>We design homes, workplaces, and public spaces across Pakistan.</p>
              <Link className="home-hero-link titanium-control" data-metal="gold" href="/projects">
                Explore our work <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="home-hero-illustration">
            <Image
              src={architect}
              alt="Architect in a hard hat holding a model of a house"
              sizes="(width < 54rem) 100vw, 58vw"
              loading="eager"
            />
          </div>
        </div>
      </ScrollBanner>

      <ImageMaskSequence
        first={{ src: residenceDaylight, alt: "Straight-on rendering of the family residence in daylight" }}
        second={{ src: residenceDusk, alt: "Angled rendering of the same residence with its lighting on at dusk" }}
        caption="1,000 sq yd family residence"
      />
      <HomeSections />
      <AboutSection />
      <PortfolioGrid featured />
      <ServicesSection />
      <Partners />
      <StudioStats />
      <StudioStories />
      <StudioNetwork />
    </div>
  );
}

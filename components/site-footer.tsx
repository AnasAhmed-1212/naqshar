import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { studioAddress, studioDirections, studioEmails, studioPhones } from "@/lib/studio-contact";
import { SocialLinks } from "./social-links";
import { FooterNewsletter } from "./footer-newsletter";
import { ScrollReveal } from "./scroll-motion";
import styles from "./site-footer.module.css";
import drawing from "@/public/banner/front-banner2.png";

const links = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Our team", href: "/our-team" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact us", href: "/contact-us" },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.project}>
        <div className={styles.drawing} aria-hidden="true">
          <Image src={drawing} alt="" fill sizes="(width < 62rem) 100vw, 64vw" />
        </div>
        <ScrollReveal className={`site-frame ${styles.projectInner}`}>
          <h2>Have a project <em>in mind?</em></h2>
          <Link className={`titanium-control ${styles.projectLink}`} data-metal="gold" href="/contact-us">
            Get in touch <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </div>

      <div className="site-frame">
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink} aria-label="Naqshar home">
              <Image
                src="/images/main-logo-naqshar.png"
                width={326}
                height={162}
                alt=""
                unoptimized
              />
            </Link>
            <p>
              We bring together careful detailing and thoughtful materials to give each project
              its own timeless character.
            </p>
            <SocialLinks className={styles.socials} label="Naqshar social profiles in the footer" />
          </div>

          <nav className={styles.navigation} aria-labelledby="footer-links">
            <h3 id="footer-links">Explore</h3>
            <ul>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.studio}>
            <h3>Karachi studio</h3>
            <address>
              <div className={styles.contactRow}>
                <MapPin size={18} aria-hidden="true" />
                <a href={studioDirections}>{studioAddress}</a>
              </div>
              <div className={styles.contactRow}>
                <Phone size={18} aria-hidden="true" />
                <div>
                  {studioPhones.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
                </div>
              </div>
              <div className={styles.contactRow}>
                <Mail size={18} aria-hidden="true" />
                <div>
                  {studioEmails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}
                </div>
              </div>
            </address>
          </div>

          <div className={styles.newsletter}>
            <h3>Newsletter</h3>
            <p>Get updates from Naqshar on new projects, design insights, and studio news.</p>
            <FooterNewsletter />
          </div>
        </div>

        <div className={styles.legal}>
          <p>© 2026 Naqshar.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

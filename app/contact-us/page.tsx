import { pageMetadata } from "@/lib/site-seo";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ProjectEnquiry } from "@/components/project-enquiry";
import { ScrollReveal } from "@/components/scroll-motion";
import { SocialLinks } from "@/components/social-links";
import styles from "@/components/content-page.module.css";
import contactStyles from "@/components/project-enquiry.module.css";
import { services } from "@/lib/services";
import { naqsharImage } from "@/lib/naqshar-images";
import { studioAddress, studioDirections, studioEmails, studioMap, studioPhones } from "@/lib/studio-contact";

export const metadata = pageMetadata({
  path: "/contact-us",
  title: "Contact Our Architects in Karachi",
  description: "Contact Naqshar Architects & Consultants in DHA Phase VI, Karachi. Enquire about architectural design, interiors, planning, or construction.",
  image: { src: naqsharImage("int-3.jpg"), alt: "A corporate interior from Naqshar’s portfolio" },
});

export default function ContactPage() {
  return (
    <div className={styles.paper}>
      <PageHero
        title={<>Get in <em>touch</em></>}
        image={{ src: naqsharImage("int-3.jpg"), alt: "A corporate interior from Naqshar’s portfolio" }}
        jump={{ id: "project-enquiry", label: "Start an enquiry" }}
        description="Tell us what you’re planning. We’ll talk through the site, the brief, and how we can help with the next stage."
      />
      <div className={`site-frame ${styles.section}`}>
        <div className={styles.split}>
          <ScrollReveal as="section" className={`${styles.panel} ${contactStyles.contact}`} aria-labelledby="karachi-studio">
            <h2 id="karachi-studio">Karachi studio</h2>
            <address>
              <div className={contactStyles.contactItem}>
                <MapPin size={19} aria-hidden="true" />
                <p>{studioAddress}</p>
              </div>
              <div className={contactStyles.contactItem}>
                <Phone size={19} aria-hidden="true" />
                <div>{studioPhones.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}</div>
              </div>
              <div className={contactStyles.contactItem}>
                <Mail size={19} aria-hidden="true" />
                <div>{studioEmails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}</div>
              </div>
            </address>
            <a className={`titanium-control ${styles.sectionLink}`} data-metal="silver" href={studioDirections}>
              Get directions <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className={contactStyles.follow}>
              <h3>Follow Naqshar</h3>
              <SocialLinks className={contactStyles.socials} label="Naqshar social profiles on the contact page" showLabels />
            </div>
          </ScrollReveal>
          <ScrollReveal
            as="section"
            order={1}
            className={`${styles.panel} ${contactStyles.contact}`}
            id="project-enquiry"
            aria-labelledby="contact-enquiry-heading"
          >
            <h2 id="contact-enquiry-heading">Project enquiry</h2>
            <ProjectEnquiry serviceNames={services.map(({ title }) => title)} />
          </ScrollReveal>
        </div>
        <iframe className={contactStyles.map} src={studioMap} title="Map of the Naqshar office in Karachi" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    </div>
  );
}

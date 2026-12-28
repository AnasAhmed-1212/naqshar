import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Blocks, Handshake, RulerDimensionLine } from "lucide-react";
import { naqsharImage } from "@/lib/naqshar-images";
import { ScrollMedia, ScrollReveal } from "./scroll-motion";
import styles from "./about-section.module.css";

const principles = [
  {
    title: "Core architecture",
    description:
      "We develop architectural concepts around how a space will be used, how it fits its setting, and what gives it a lasting identity.",
    Icon: Blocks,
  },
  {
    title: "Pixel-perfect design",
    description:
      "We refine proportions, layouts, and material junctions so the details work together in both the drawing and the finished space.",
    Icon: RulerDimensionLine,
  },
];

export function AboutSection() {
  return (
    <section className={styles.about} aria-labelledby="about-naqshar">
      <div className={`site-frame ${styles.inner}`}>
        <ScrollReveal className={styles.copy}>
          <p className={styles.eyebrow}>About Naqshar</p>
          <h2 className={styles.heading} id="about-naqshar">
            A different approach <em>to architecture.</em>
          </h2>
          <p className={styles.introduction}>
            Naqshar Pvt. Ltd. is a Karachi-based architecture and design practice working across
            Pakistan. Our work spans residential, commercial, institutional, and urban development
            projects, with expertise in design, planning, and real estate development. We shape each
            space around its purpose, context, and community.
          </p>
        </ScrollReveal>

        <figure className={styles.gallery}>
          <ScrollMedia className={styles.staircase}>
            <Image
              src={naqsharImage("modern-architecture-and-empty-staircase-leading-to-a-bright-open-space-e1620293689740.jpg")}
              alt="Angular staircase beneath a skylight"
              fill
              sizes="(width < 56rem) 43vw, 22vw"
            />
          </ScrollMedia>
          <ScrollMedia className={styles.lattice}>
            <Image
              src={naqsharImage("modern-architecture-e1620293676183.jpg")}
              alt="A repeating pattern in an architectural ceiling"
              fill
              sizes="(width < 56rem) 49vw, 27vw"
            />
          </ScrollMedia>
          <Link className={styles.projectLink} href="/contact-us">
            <Handshake size={25} strokeWidth={1.6} aria-hidden="true" />
            <ArrowUpRight size={18} aria-hidden="true" />
            <span>Discuss your project</span>
          </Link>
        </figure>

        <ul className={styles.principles} role="list">
          {principles.map(({ title, description, Icon }) => (
            <li key={title} className={styles.principle}>
              <div className={styles.principleIcon}>
                <Icon size={24} strokeWidth={1.65} aria-hidden="true" />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

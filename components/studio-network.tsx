import Image from "next/image";
import { naqsharImage } from "@/lib/naqshar-images";
import { ScrollReveal } from "./scroll-motion";
import styles from "./studio-network.module.css";

const clients = [
  { name: "Techno-Consult International", logo: "br-1-1.png" },
  { name: "WAPDA", logo: "br-2-1.png" },
  { name: "Karachi Water & Sewerage Board", logo: "br-3-1.png" },
  { name: "KAHF International", logo: "br-4-1.png" },
  { name: "Bahria Foundation", logo: "br-5-1.png" },
  { name: "Synergies Worldwide", logo: "br-6-1.png" },
  { name: "Tapal Tea", logo: "br-8-1.png" },
  { name: "Muller & Phipps", logo: "br-10-1.png" },
  { name: "Tex World", logo: "br-11-1.png" },
  { name: "NAVA", logo: "br-12-1.png" },
  { name: "Public Investment Fund", logo: "br-14-1.png" },
  { name: "Ramzan & Sons", logo: "br-15-1.jpg" },
  { name: "Army Medical Corps", logo: "br-16-1.png" },
  { name: "UC", logo: "br-17-1.png" },
  { name: "Zebjee’s", logo: "br-18-1.png" },
];

const collaborators = [
  {
    name: "Buildway",
    logo: "client-9.png",
    role: "Construction on the Synergies rooftop project",
  },
  {
    name: "SMD",
    logo: "client-7.png",
    role: "Contractor on the NAVA project",
  },
  {
    name: "TÜV Rheinland Arabia",
    logo: "tuv-rheinland.svg",
    role: "Facility management on the NAVA project",
  },
];

export function StudioNetwork() {
  return (
    <div className={styles.network}>
      <div className={`site-frame ${styles.panels}`}>
        <ScrollReveal as="section" className={styles.panel} aria-labelledby="studio-clients">
          <h2 id="studio-clients">Our <em>clients</em></h2>
          <ul className={styles.clients} role="list">
            {clients.map(({ name, logo }) => (
              <li className={styles.client} key={name}>
                <div className={styles.clientLogo}>
                  <Image
                    src={naqsharImage(logo, "06")}
                    alt=""
                    fill
                    sizes="(width < 38rem) 36vw, 12vw"
                  />
                </div>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal as="section" order={1} className={`${styles.panel} ${styles.collaboratorPanel}`} aria-labelledby="studio-collaborators">
          <h2 id="studio-collaborators">Project <em>collaborators</em></h2>
          <ul className={styles.collaborators} role="list">
            {collaborators.map(({ name, logo, role }) => (
              <li className={styles.collaborator} key={name}>
                <div className={styles.collaboratorLogo}>
                  <Image src={`/images/clients/${logo}`} alt="" fill sizes="112px" />
                </div>
                <div>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </div>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </div>
  );
}

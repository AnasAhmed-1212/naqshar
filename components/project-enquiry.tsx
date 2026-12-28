"use client";

import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";
import { studioEmails } from "@/lib/studio-contact";
import styles from "./project-enquiry.module.css";

export function ProjectEnquiry({ serviceNames }: { serviceNames: string[] }) {
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const service = String(form.get("service") || "General consultation");
    const body = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Location: ${form.get("location") || "To be discussed"}`,
      `Service: ${service}`,
      "",
      String(form.get("message")),
    ].join("\r\n");
    window.location.href = `mailto:${studioEmails[0]}?subject=${encodeURIComponent(`Project enquiry: ${service}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className={styles.form}
      action={`mailto:${studioEmails[0]}`}
      method="post"
      encType="text/plain"
      onSubmit={prepareEmail}
      aria-describedby="enquiry-help"
    >
      <div className={styles.fields}>
        <label>
          Name
          <input name="name" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={180} required />
        </label>
        <label>
          Project location
          <input name="location" maxLength={150} />
        </label>
        <label>
          Service
          <select name="service">
            <option value="">General consultation</option>
            {serviceNames.map((service) => <option key={service}>{service}</option>)}
          </select>
        </label>
      </div>
      <label>
        Tell us about your project
        <textarea name="message" rows={5} maxLength={1800} required />
      </label>
      <p id="enquiry-help">This opens a draft in your email app for you to review and send.</p>
      <button className="titanium-control" data-metal="gold" type="submit">
        Open email draft <ArrowUpRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}

"use client";

import { Send } from "lucide-react";
import type { FormEvent } from "react";
import styles from "./site-footer.module.css";

const recipient = "info@naqshar.com";
const subject = "Naqshar newsletter request";

export function FooterNewsletter() {
  function requestUpdates(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const body = `Hello Naqshar,\r\n\r\nPlease add ${email} to your newsletter mailing list. Thank you.`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className={styles.newsletterForm}
      aria-label="Request newsletter updates"
      action={`mailto:${recipient}?subject=${encodeURIComponent(subject)}`}
      method="post"
      encType="text/plain"
      onSubmit={requestUpdates}
    >
      <label htmlFor="footer-newsletter-email">Your email address</label>
      <div className={styles.newsletterField}>
        <input
          id="footer-newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-describedby="footer-newsletter-help"
          placeholder="you@example.com"
          required
        />
        <button type="submit" aria-label="Request newsletter updates" title="Request newsletter updates">
          <Send size={17} aria-hidden="true" />
        </button>
      </div>
      <p id="footer-newsletter-help">Opens a request in your email app.</p>
    </form>
  );
}

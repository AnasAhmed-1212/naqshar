import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteIntro } from "@/components/site-intro";
import { SiteScroll } from "@/components/site-scroll";
import { WhatsAppButton } from "@/components/whatsapp-button";
import "./globals.css";
import "./site.css";

const glacialIndifference = localFont({
  src: [
    { path: "./fonts/glacial-indifference/GlacialIndifference-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/glacial-indifference/GlacialIndifference-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/glacial-indifference/GlacialIndifference-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/glacial-indifference/GlacialIndifference-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-glacial-indifference",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Naqshar | Architects & Consultants",
    template: "%s | Naqshar",
  },
  description:
    "Naqshar is a Karachi-based architecture, interiors, planning, and development practice working across Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${glacialIndifference.className} ${glacialIndifference.variable}`}>
      <body className="site-shell">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteIntro />
        <SiteHeader />
        <WhatsAppButton />
        <SiteScroll>
          <main id="main-content" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </SiteScroll>
      </body>
    </html>
  );
}
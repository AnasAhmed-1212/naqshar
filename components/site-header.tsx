"use client";

import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import { studioAddress, studioDirections, studioDistrict, studioEmails, studioStreet } from "@/lib/studio-contact";
import { SocialLinks } from "./social-links";
import { ScrollProgress } from "./scroll-motion";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/our-team", label: "Our Team" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact-us", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const animation = gsap.context(() => {
      timelineRef.current = gsap.timeline({
        paused: true,
        onReverseComplete: () => dialog.close(),
      })
        .fromTo(dialog, { clipPath: "inset(100% 0 0 0)" }, {
          clipPath: "inset(0% 0 0 0)",
          duration: 0.48,
          ease: "power3.inOut",
        })
        .fromTo("[data-menu-row]", { y: 20, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.3,
          stagger: 0.035,
          ease: "power2.out",
        }, 0.17);
    }, dialog);

    return () => {
      animation.revert();
      timelineRef.current = null;
    };
  }, []);

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    ScrollSmoother.get()?.paused(true);
    dialog.showModal();
    setMenuOpen(true);

    const timeline = timelineRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline?.progress(1).pause();
    } else {
      timeline?.play(0);
    }
  }

  function closeMenu(animate = true) {
    const timeline = timelineRef.current;
    if (animate && timeline?.progress() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline.reverse();
      return;
    }

    timeline?.pause(0);
    dialogRef.current?.close();
  }

  return (
    <header className="site-header">
      <div className="site-frame site-header-inner">
        <Link className="site-brand" href="/" aria-label="Naqshar home">
          <Image
            src="/images/main-logo-naqshar.png"
            alt=""
            width={326}
            height={162}
            unoptimized
            loading="eager"
          />
        </Link>
        <a className="site-header-location" href={studioDirections} aria-label={`Directions to Naqshar, ${studioAddress}`}>
          <MapPin size={20} aria-hidden="true" />
          <span className="site-header-location-full">
            <strong>{studioStreet}</strong>
            <span>{studioDistrict}</span>
          </span>
          <span className="site-header-location-compact">DHA VI</span>
        </a>
        <div className="site-header-actions">
          <SocialLinks className="site-header-socials" label="Naqshar social profiles in the header" />
          <Link
            className="site-contact-link titanium-control" data-metal="gold"
            href="/contact-us"
            aria-label="Free consultation"
            aria-current={pathname === "/contact-us" ? "page" : undefined}
          >
            <span className="site-contact-full">Free Consultation</span>
            <span className="site-contact-compact">Consult</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            className="site-menu-toggle titanium-control" data-metal="steel"
            type="button"
            aria-haspopup="dialog"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            onClick={openMenu}
          >
            Menu <Menu size={19} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ScrollProgress />
      <dialog
        className="site-menu"
        id="site-menu"
        aria-label="Site menu"
        ref={dialogRef}
        onClose={() => {
          ScrollSmoother.get()?.paused(false);
          setMenuOpen(false);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="site-frame site-menu-inner">
          <div className="site-menu-top">
            <span>Naqshar</span>
            <button className="site-menu-toggle titanium-control" data-metal="steel" type="button" onClick={() => closeMenu()}>
              Close <X size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="site-menu-content">
            <nav aria-label="Main navigation">
              <ul className="site-nav-links">
                {links.map(({ href, label }) => (
                  <li key={href} data-menu-row>
                    <Link
                      className="site-nav-link"
                      href={href}
                      aria-current={pathname === href ? "page" : href !== "/" && pathname.startsWith(`${href}/`) ? "location" : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      {label} <ArrowUpRight size={21} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="site-menu-info" data-menu-row>
              <p className="site-menu-label">Karachi studio</p>
              <a className="site-menu-address" href={studioDirections}>
                <MapPin size={18} aria-hidden="true" />
                <span>{studioAddress}</span>
              </a>
              <a href={`mailto:${studioEmails[0]}`}>{studioEmails[0]}</a>
              <SocialLinks className="site-menu-social" label="Naqshar social profiles in the menu" showLabels />
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
"use client";

import React from "react";
import Image from "next/image";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useLanguage } from "@/components/I18nProvider";
import type { SectionId } from "@/components/MobileDrawer";

gsap.registerPlugin(ScrollToPlugin);

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Gedung+Jaya+Jl+M.H.+Thamrin+No+12+Jakarta+Pusat+10340";

export default function SiteFooter() {
  const { locale, setLocale, content } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      target.scrollIntoView({ behavior: "auto" });
      return;
    }

    gsap.to(window, {
      duration: 0.85,
      scrollTo: { y: target, offsetY: 0 },
      ease: "power3.inOut",
    });
  };

  return (
    <footer
      className="relative border-t border-[#0A2471]/10 bg-white text-[#5B6675]"
      data-i18n-fade
    >
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          {/* Left column: Logo, Tagline, Description, Contact, Status Pill */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
              aria-label="Yellowfiber Home"
              className="inline-flex w-fit items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6]"
            >
              <Image
                src="/assets/logo/yellowfiber-logo.svg"
                alt="Yellowfiber"
                width={208}
                height={42}
                className="h-auto w-[12.5rem] select-none sm:w-[15rem]"
              />
            </a>

            <p className="mt-8 text-[0.95rem] font-semibold leading-[1.08] tracking-[-0.015em] sm:text-[1.05rem]">
              <span className="block text-[#0A2471]">
                {content.footer.taglineTop}
              </span>
              <span className="block text-[#0A2471]">
                {content.footer.taglineBottom}
              </span>
            </p>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#5B6675]">
              {content.footer.description}
            </p>

            <div className="mt-7 space-y-3 text-sm">
              <a
                href={`mailto:${content.contact.email}`}
                className="flex items-center gap-3 font-medium text-[#0F172A] transition-colors hover:text-[#0A2471] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] rounded-sm"
              >
                <Mail className="size-4 shrink-0 text-[#0A2471]" />
                <span>{content.contact.email}</span>
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-sm items-start gap-3 text-[#5B6675] transition-colors hover:text-[#0A2471] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] rounded-sm"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#0A2471]" />
                <span>{content.footer.addressShort}</span>
              </a>
            </div>

            <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#0A2471]/12 bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#0A2471]">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{content.footer.statusBadge}</span>
            </div>
          </div>

          {/* Right 3 columns matching ylanding-v2 */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Column 1: Navigation */}
            <div>
              <h2 className="text-sm font-semibold text-[#0A2471]">
                {content.footer.columns.navigation}
              </h2>
              <ul className="mt-4 space-y-1">
                {(
                  [
                    { id: "home", label: content.nav.home },
                    { id: "faq", label: content.nav.faq },
                    { id: "contact", label: content.nav.contact },
                  ] as const
                ).map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="flex min-h-9 items-center text-sm text-[#5B6675] transition-colors hover:text-[#0A2471]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: ISEE Core Principles */}
            <div>
              <h2 className="text-sm font-semibold text-[#0A2471]">
                {content.footer.columns.principles}
              </h2>
              <ul className="mt-4 space-y-1">
                {content.hero.principles.map((item) => (
                  <li key={item.id}>
                    <a
                      href="#home"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("home");
                      }}
                      className="flex min-h-9 items-center text-sm text-[#5B6675] transition-colors hover:text-[#0A2471]"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Office & Language */}
            <div>
              <h2 className="text-sm font-semibold text-[#0A2471]">
                {content.footer.columns.connect}
              </h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="flex min-h-9 items-center text-sm text-[#5B6675] transition-colors hover:text-[#0A2471]"
                  >
                    {content.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-9 items-center gap-1.5 text-sm text-[#5B6675] transition-colors hover:text-[#0A2471]"
                  >
                    <span>{content.footer.mapsLabel}</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={`flex min-h-9 w-full items-center text-left text-sm transition-colors cursor-pointer ${
                      locale === "en"
                        ? "font-semibold text-[#0A2471]"
                        : "text-[#5B6675] hover:text-[#0A2471]"
                    }`}
                  >
                    {content.nav.switchToEn}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={`flex min-h-9 w-full items-center text-left text-sm transition-colors cursor-pointer ${
                      locale === "id"
                        ? "font-semibold text-[#0A2471]"
                        : "text-[#5B6675] hover:text-[#0A2471]"
                    }`}
                  >
                    {content.nav.switchToId}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Note Row */}
        <div className="mt-14 border-t border-[#0A2471]/10 pt-6">
          <div className="flex flex-col gap-4 text-xs text-[#5B6675] sm:flex-row sm:items-center sm:justify-between">
            <p>
              {content.footer.copyright.replace(
                "{{year}}",
                String(currentYear)
              )}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("faq");
                }}
                className="transition-colors hover:text-[#0A2471]"
              >
                {content.nav.faq}
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
                className="transition-colors hover:text-[#0A2471]"
              >
                {content.nav.contact}
              </a>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-[0.7rem] leading-5 text-[#5B6675]/85">
            {content.footer.note}
          </p>
        </div>
      </div>
    </footer>
  );
}

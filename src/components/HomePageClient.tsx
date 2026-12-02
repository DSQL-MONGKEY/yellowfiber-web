"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { I18nProvider } from "@/components/I18nProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import type { SectionId } from "@/components/MobileDrawer";

const FaqSection = dynamic(() => import("@/components/FaqSection"), {
  loading: () => (
    <section
      id="faq"
      aria-busy="true"
      className="min-h-[820px] w-full bg-white py-24"
    />
  ),
});

const ContactSection = dynamic(() => import("@/components/ContactSection"), {
  loading: () => (
    <section
      id="contact"
      aria-busy="true"
      className="min-h-[780px] w-full bg-white py-20"
    />
  ),
});

const SiteFooter = dynamic(() => import("@/components/SiteFooter"), {
  loading: () => <footer className="min-h-[360px] w-full bg-white" />,
});

export function HomePageClient() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    const sectionIds: SectionId[] = ["home", "faq", "contact"];

    const updateActiveFromScroll = () => {
      const viewportAnchor = window.scrollY + window.innerHeight * 0.4;
      let current: SectionId = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportAnchor) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, []);

  return (
    <I18nProvider>
      <div className="relative min-h-screen bg-white">
        <Navbar
          activeSection={activeSection}
          onSectionClick={setActiveSection}
        />
        <main>
          <HeroSection />
          <FaqSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </I18nProvider>
  );
}

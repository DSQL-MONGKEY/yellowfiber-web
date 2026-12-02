"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Check, ChevronDown, Globe } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/components/I18nProvider";
import type { SectionId } from "@/components/MobileDrawer";

gsap.registerPlugin(ScrollToPlugin);

const MobileDrawer = dynamic(() => import("@/components/MobileDrawer"), {
  ssr: false,
});

interface NavbarProps {
  activeSection: SectionId;
  onSectionClick?: (section: SectionId) => void;
}

export function Navbar({ activeSection, onSectionClick }: NavbarProps) {
  const { locale, setLocale, content } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (section: SectionId) => {
    onSectionClick?.(section);
    const targetEl = document.getElementById(section);
    if (!targetEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      targetEl.scrollIntoView({ behavior: "auto" });
      return;
    }

    gsap.to(window, {
      duration: 0.85,
      scrollTo: { y: targetEl, offsetY: 0 },
      ease: "power3.inOut",
    });
  };

  const navLinks: { id: SectionId; label: string }[] = [
    { id: "home", label: content.nav.home },
    { id: "faq", label: content.nav.faq },
    { id: "contact", label: content.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-md shadow-[0_2px_20px_rgba(10,36,113,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:h-[88px] sm:px-10 lg:px-16">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] rounded-md"
          aria-label="Yellowfiber Home"
        >
          <Image
            src="/assets/logo/yellowfiber-logo.svg"
            alt="Yellowfiber"
            width={186}
            height={37}
            priority
            className="h-[29px] w-auto sm:h-[34px]"
          />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 lg:gap-11 md:flex"
          data-i18n-fade
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] rounded-sm ${
                  isActive
                    ? "text-[#0F172A] font-semibold"
                    : "text-[#0F172A]/85 hover:text-[#0A2471]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#FFC800] transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Select Language"
              className="group inline-flex items-center gap-2 rounded-full px-2.5 py-1.5 text-[15px] font-medium text-[#0F172A] transition-colors hover:bg-slate-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] cursor-pointer"
            >
              <Globe className="size-[17px] text-[#0F172A]" strokeWidth={1.8} />
              <span>{content.nav.languageName}</span>
              <ChevronDown className="size-4 text-[#0F172A]/80 transition-transform duration-200 group-data-[popup-open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="min-w-[170px] rounded-xl border border-slate-100 bg-white p-1.5 shadow-[0_12px_32px_rgba(10,36,113,0.12)]"
            >
              <DropdownMenuItem
                onClick={() => setLocale("en")}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-[14px] font-medium text-[#0F172A] cursor-pointer focus:bg-[#EDF2F8] focus:text-[#0A2471]"
              >
                <span>{content.nav.switchToEn}</span>
                {locale === "en" && (
                  <Check className="size-4 text-[#FFC800]" strokeWidth={2.5} />
                )}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setLocale("id")}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-[14px] font-medium text-[#0F172A] cursor-pointer focus:bg-[#EDF2F8] focus:text-[#0A2471]"
              >
                <span>{content.nav.switchToId}</span>
                {locale === "id" && (
                  <Check className="size-4 text-[#FFC800]" strokeWidth={2.5} />
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Mobile hamburger button matching mockup */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label={content.nav.openMenu}
          aria-expanded={drawerOpen}
          className="md:hidden inline-flex size-11 items-center justify-center rounded-full bg-[#FFC800] text-[#0A2471] shadow-[0_4px_14px_rgba(255,200,0,0.35)] transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] cursor-pointer"
        >
          <span className="flex flex-col gap-[4.5px]" aria-hidden="true">
            <span className="block h-[2.5px] w-5 rounded-full bg-[#0A2471]" />
            <span className="block h-[2.5px] w-5 rounded-full bg-[#0A2471]" />
            <span className="block h-[2.5px] w-5 rounded-full bg-[#0A2471]" />
          </span>
        </button>
      </div>

      {drawerOpen && (
        <MobileDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />
      )}
    </header>
  );
}

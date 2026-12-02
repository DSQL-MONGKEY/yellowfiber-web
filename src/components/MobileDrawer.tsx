"use client";

import React from "react";
import Image from "next/image";
import { Check, Globe } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLanguage } from "@/components/I18nProvider";
import type { Locale } from "@/i18n/resources";

export type SectionId = "home" | "faq" | "contact";

interface MobileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export default function MobileDrawer({
  open,
  onOpenChange,
  activeSection,
  onNavigate,
}: MobileDrawerProps) {
  const { locale, setLocale, content } = useLanguage();

  const navItems: { id: SectionId; label: string }[] = [
    { id: "home", label: content.nav.home },
    { id: "faq", label: content.nav.faq },
    { id: "contact", label: content.nav.contact },
  ];

  const handleSelectSection = (id: SectionId) => {
    onOpenChange(false);
    setTimeout(() => onNavigate(id), 180);
  };

  const handleSelectLanguage = (next: Locale) => {
    setLocale(next);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[84vw] max-w-[340px] border-l border-slate-100 bg-white px-6 py-7 flex flex-col justify-between"
      >
        <div>
          <SheetHeader className="p-0 text-left">
            <div className="mb-4">
              <Image
                src="/assets/logo/yellowfiber-logo.svg"
                alt="Yellowfiber"
                width={150}
                height={30}
                className="h-7 w-auto"
              />
            </div>
            <SheetTitle className="sr-only">{content.nav.menuTitle}</SheetTitle>
            <SheetDescription className="text-xs text-slate-500">
              {content.nav.menuSubtitle}
            </SheetDescription>
          </SheetHeader>

          <nav aria-label="Mobile Navigation" className="mt-8 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSection(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-[15px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#FFC800]/15 text-[#0A2471]"
                      : "text-[#0F172A] hover:bg-slate-50"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#FFC800]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Globe className="size-3.5 text-[#00ADE6]" />
            <span>{content.nav.languageHeading}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["en", "id"] as const).map((lang) => {
              const selected = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleSelectLanguage(lang)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? "border-[#FFC800] bg-[#FFC800]/15 text-[#0A2471]"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <span>{lang === "en" ? "English (EN)" : "Indonesia (ID)"}</span>
                  {selected && <Check className="size-3.5 text-[#0A2471]" />}
                </button>
              );
            })}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

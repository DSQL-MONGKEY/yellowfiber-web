"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { I18nextProvider } from "react-i18next";
import gsap from "gsap";
import i18n, { DEFAULT_LOCALE, LANG_STORAGE_KEY } from "@/i18n/client";
import { resources, type Locale, type TranslationContent } from "@/i18n/resources";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  content: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  content: resources[DEFAULT_LOCALE].translation,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const handleLanguageChanged = (lng: string) => {
      const normalized: Locale = lng === "id" ? "id" : "en";
      setLocaleState(normalized);
      document.documentElement.lang = normalized;
    };

    i18n.on("languageChanged", handleLanguageChanged);

    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    const initial: Locale =
      urlLang === "id" || urlLang === "en"
        ? urlLang
        : saved === "id" || saved === "en"
          ? saved
          : DEFAULT_LOCALE;

    if (initial !== DEFAULT_LOCALE) {
      void i18n.changeLanguage(initial);
    }

    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, []);

  useEffect(() => {
    const meta = resources[locale].translation.meta;
    document.title = meta.title;
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const applyLanguage = () => {
        i18n.changeLanguage(next);
        setLocaleState(next);
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
        document.documentElement.lang = next;
      };

      if (prefersReduced) {
        applyLanguage();
        return;
      }

      const targets = document.querySelectorAll("[data-i18n-fade]");
      if (targets.length > 0) {
        gsap.to(targets, {
          opacity: 0,
          y: -4,
          duration: 0.14,
          ease: "power2.in",
          onComplete: () => {
            applyLanguage();
            gsap.fromTo(
              targets,
              { opacity: 0, y: 4 },
              {
                opacity: 1,
                y: 0,
                duration: 0.22,
                ease: "power2.out",
                clearProps: "transform",
              }
            );
          },
        });
      } else {
        applyLanguage();
      }
    },
    [locale]
  );

  return (
    <I18nextProvider i18n={i18n}>
      <LanguageContext.Provider
        value={{
          locale,
          setLocale,
          content: resources[locale].translation,
        }}
      >
        {children}
      </LanguageContext.Provider>
    </I18nextProvider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/I18nProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Gedung+Jaya+Jl+M.H.+Thamrin+No+12+Jakarta+Pusat+10340";

export default function ContactSection() {
  const { content } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".contact-reveal", {
        y: 18,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".contact-building", {
        x: 20,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed; mailto remains active
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-[720px] flex-col justify-between overflow-hidden bg-white pt-16 sm:pt-20 lg:min-h-[92vh] lg:justify-center lg:py-28"
    >
      {/* Desktop top-right orbit arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[8%] z-20 w-[190px] sm:w-[280px] lg:top-[10%] lg:w-[360px] xl:w-[430px]"
      >
        <Image
          src="/assets/decorative/orbit-line-dot.svg"
          alt=""
          width={475}
          height={222}
          className="h-auto w-full"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-30 mx-auto w-full max-w-[1320px] px-5 sm:px-10 lg:px-16">
        <div className="max-w-[520px]" data-i18n-fade>
          <h2 className="contact-reveal text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0A2471] sm:text-[36px] lg:text-[42px]">
            <span>{content.contact.titleLead}</span>
            <span className="text-[#FFC800]">
              {content.contact.titleAccent}
            </span>
          </h2>

          {/* Address row */}
          <div className="contact-reveal mt-7 flex items-start gap-4 sm:mt-8">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FFFBEB] sm:size-11">
              <Image
                src="/assets/icons/location.svg"
                alt=""
                width={42}
                height={42}
                className="size-9 sm:size-10"
              />
            </span>
            <div>
              <address className="not-italic text-[15px] font-semibold leading-[1.55] text-[#0A2471] sm:text-[17px]">
                {content.contact.addressLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#00ADE6] transition-colors hover:text-[#0A2471] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] rounded-sm"
              >
                <span>{content.contact.openMaps}</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Email row */}
          <div className="contact-reveal mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
            <div className="flex items-center gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FFFBEB] sm:size-11">
                <Image
                  src="/assets/icons/email.svg"
                  alt=""
                  width={42}
                  height={42}
                  className="size-9 sm:size-10"
                />
              </span>
              <a
                href={`mailto:${content.contact.email}`}
                className="text-[15px] font-semibold text-[#0A2471] underline-offset-4 transition-colors hover:text-[#00ADE6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] rounded-sm sm:text-[17px]"
              >
                {content.contact.email}
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={content.contact.copyEmail}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] ${
                copied
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#FFC800] hover:bg-[#FFFBEB] hover:text-[#0A2471]"
              }`}
            >
              {copied ? (
                <>
                  <Check className="size-3.5" />
                  <span>{content.contact.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>{content.contact.copyEmail}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Building Photo + Sweeping Bottom-Right Wave */}
      <div className="contact-building relative mt-6 w-full lg:pointer-events-none lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[84%] xl:w-[80%] lg:absolute">
        <div className="relative h-[300px] w-full sm:h-[420px] lg:h-full">
          <Image
            src="/assets/contact/building-contact.webp"
            alt={content.contact.buildingAlt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 84vw, 80vw"
            className="object-cover object-[72%_bottom] lg:object-contain lg:object-right-bottom"
          />

          {/* Soft left fade on desktop so left contact info always stays crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 bg-gradient-to-r from-white via-white/80 to-transparent lg:block"
          />

          {/* Contact Us bottom-right yellow & blue ribbon overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 md:left-auto md:right-0 md:w-[70%] lg:w-[60%]"
          >
            <Image
              src="/assets/contact/contact-fluid-curve.svg"
              alt=""
              width={498}
              height={265}
              unoptimized
              loading="lazy"
              className="contact-fluid-mask h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/I18nProvider";
import { RibbonCurve } from "@/components/RibbonCurve";
import type { PrincipleItem } from "@/i18n/resources";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const { content } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const [selectedPrinciple, setSelectedPrinciple] =
    useState<PrincipleItem["id"] | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) return;

      // Animate gently from visible state (exponential ease-out, never hiding content)
      gsap.from(".hero-stagger", {
        y: 10,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-principle", {
        y: 10,
        duration: 0.55,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Subtle breathing motion on orbit arcs
      gsap.to(".hero-orbit-left", {
        y: -6,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-orbit-right", {
        y: 6,
        duration: 5.0,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  const activePrinciple = content.hero.principles.find(
    (p) => p.id === selectedPrinciple
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen flex-col overflow-hidden bg-white pt-[92px] sm:pt-[110px] lg:pt-[112px]"
    >
      {/* Top copy + ISEE Principles */}
      <div
        className="relative z-30 mx-auto w-full max-w-[1200px] px-5 text-center sm:px-8"
        data-i18n-fade
      >
        <h1 className="hero-stagger  max-w-[700px] sm:max-w-[850px] mx-auto text-[23px] font-extrabold leading-[1.16] tracking-[-0.035em] text-[#0F172A] sm:text-[38px] lg:text-[45px] xl:text-[48px] px-5 sm:px-10">
          {content.hero.headlineLine1} {content.hero.headlineLine2}
        </h1>

        <div className="mx-auto w-full sm:max-w-[750px] px-9 mt-2.5">
            <p className="hero-stagger mx-auto text-[10.5px] leading-[1.38] text-[#1E293B] sm:mt-4 sm:text-[16px] lg:text-[17px]">
              {content.hero.subcopy}
            </p>

          <p className="hero-stagger mx-auto mt-2.5 max-w-[590px] text-[11px] leading-[1.55] text-[#1E293B] sm:mt-3.5 sm:text-[15px]">
            {content.hero.iseeIntro}{" "}
            <strong className="font-bold text-[#0F172A]">
              {content.hero.iseeAcronym}
            </strong>
          </p>
        </div>

        {/* ISEE 4 Core Principles */}
        <div
          className="mx-auto mt-5 grid max-w-[780px] grid-cols-2 gap-y-3 sm:mt-6 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-[#0A2471]/80"
          role="list"
          aria-label="ISEE Core Principles"
        >
          {content.hero.principles.map((item) => {
            const isSelected = selectedPrinciple === item.id;
            return (
              <div
                key={item.id}
                role="listitem"
                className="hero-principle flex flex-col items-center px-1.5 sm:px-3"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPrinciple(isSelected ? null : item.id)
                  }
                  aria-expanded={isSelected}
                  className={`group flex w-full flex-col items-center rounded-2xl px-2 py-2 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADE6] ${
                    isSelected
                      ? "bg-[#EDF2F8]/90 shadow-[0_6px_18px_rgba(10,36,113,0.08)]"
                      : "hover:bg-[#EDF2F8]/55"
                  }`}
                >
                  <div className="mb-1.5 flex size-10 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:size-12">
                    <Image
                      src={item.icon}
                      alt=""
                      width={48}
                      height={48}
                      className="size-10 object-contain sm:size-12"
                    />
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.02em] text-[#0A2471] sm:text-[12.5px]">
                    {item.title}
                  </span>
                  <span className="mt-0.5 max-w-[144px] text-[11px] leading-[1.35] text-[#0F172A]/85 sm:text-[12px]">
                    {item.description}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive detail callout when user clicks an ISEE principle */}
        <div
          className={`absolute left-1/2 top-full z-40 w-full max-w-[640px] -translate-x-1/2 overflow-hidden text-center transition-all duration-300 ${
            activePrinciple ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
          }`}
          aria-live="polite"
        >
          {activePrinciple && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC800]/60 bg-[#FFFBEB] px-4 py-1.5 text-[12.5px] font-medium text-[#0A2471] shadow-sm sm:text-[13px]">
              <span className="size-2 shrink-0 rounded-full bg-[#FFC800]" />
              <span>{activePrinciple.detail}</span>
            </div>
          )}
        </div>

        {/* Keeps the copy block height stable while the callout is open */}
        <div className="h-2.5" aria-hidden="true" />
      </div>

      {/* Scenic Hero Stage */}
      <div className="hero-scene relative z-0 mt-1 w-full select-none sm:-mt-3 md:-mt-16 lg:-mt-32 xl:-mt-46">
        {/* Left & Right Orbit Arcs */}
        <div
          aria-hidden="true"
          className="hero-orbit-left pointer-events-none absolute -left-8 top-[6%] z-10 w-[180px] -scale-x-100 opacity-90 sm:left-0 sm:top-[4%] sm:w-[300px] md:top-[14%] lg:top-[18%] lg:w-[380px]"
        >
          <Image
            src="/assets/decorative/orbit-line-dot.svg"
            alt=""
            width={475}
            height={222}
            className="h-auto w-full"
          />
        </div>

        <div
          aria-hidden="true"
          className="hero-orbit-right pointer-events-none absolute -right-8 top-[-4%] z-10 w-[190px] opacity-95 sm:right-0 sm:top-[-6%] sm:w-[340px] md:top-[2%] lg:top-[6%] lg:w-[440px]"
        >
          <Image
            src="/assets/decorative/orbit-line-dot.svg"
            alt=""
            width={475}
            height={222}
            className="h-auto w-full"
          />
        </div>

        {/* Layered Scenic Hero Stage */}
        <div
          role="img"
          aria-label={content.hero.imageAlt}
          className="relative mx-auto aspect-[16/10] w-full max-w-[1920px] overflow-hidden sm:aspect-auto sm:h-[430px] md:h-[490px] lg:h-[530px] xl:h-[580px]"
        >
          <Image
            src="/assets/hero/hero-background.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 112vw, (max-width: 1023px) 114vw, 100vw"
            className="z-0 object-cover object-bottom"
          />

          {/* Top white gradient feather so image merges seamlessly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 h-16 bg-gradient-to-b from-white via-white/75 to-transparent sm:h-24"
          />

          {/* Yellow & Blue sweeping ribbon, now behind the human cutouts */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[20%] z-10 overflow-hidden sm:top-[16%]"
          >
            <RibbonCurve className="h-[130px] w-full sm:h-[190px] lg:h-[235px]" />
          </div>

          {/* Human cutouts above the ribbon and orbit arcs */}
          <div className="hero-people-overlay" aria-hidden="true">
            <div
              className="absolute"
              style={{ left: "0%", top: "49.1%", width: "44.64%" }}
            >
              <Image
                src="/assets/hero/hero-family.webp"
                alt=""
                width={848}
                height={540}
                priority
                sizes="(max-width: 640px) 50vw, 45vw"
                className="h-auto w-full"
              />
            </div>
            <div
              className="absolute"
              style={{ left: "71.1%", top: "42.08%", width: "24.54%" }}
            >
              <Image
                src="/assets/hero/hero-barista.webp"
                alt=""
                width={456}
                height={574}
                priority
                sizes="(max-width: 640px) 28vw, 25vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

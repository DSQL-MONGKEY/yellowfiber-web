"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/I18nProvider";
import { RibbonCurve } from "@/components/RibbonCurve";
import type { PrincipleItem } from "@/i18n/resources";

gsap.registerPlugin(useGSAP);

interface FloatingIconSpec {
  id: string;
  src: string;
  alt: string;
  className: string;
  width: number;
  height: number;
  floatY: number;
  duration: number;
  delay: number;
  parallaxFactor: number;
}

const FLOATING_ICONS: FloatingIconSpec[] = [
  {
    id: "wifi",
    src: "/assets/icons/wifi.png",
    alt: "",
    className:
      "left-[3%] top-[36%] w-[42px] sm:left-[4%] sm:top-[22%] sm:w-[68px] lg:w-[82px]",
    width: 337,
    height: 329,
    floatY: -9,
    duration: 3.4,
    delay: 0,
    parallaxFactor: 14,
  },
  {
    id: "router",
    src: "/assets/icons/router.png",
    alt: "",
    className:
      "left-[25%] top-[24%] w-[46px] sm:left-[28%] sm:top-[25%] sm:w-[74px] lg:w-[88px]",
    width: 371,
    height: 300,
    floatY: 8,
    duration: 4.1,
    delay: 0.4,
    parallaxFactor: 20,
  },
  {
    id: "globe",
    src: "/assets/icons/globe.png",
    alt: "",
    className:
      "left-[46%] top-[61%] w-[40px] sm:left-[48%] sm:top-[48%] sm:w-[64px] lg:w-[76px]",
    width: 310,
    height: 289,
    floatY: -7,
    duration: 3.7,
    delay: 0.8,
    parallaxFactor: 16,
  },
  {
    id: "signal",
    src: "/assets/icons/signal.png",
    alt: "",
    className:
      "left-[65%] top-[53%] w-[42px] sm:left-[67%] sm:top-[38%] sm:w-[68px] lg:w-[80px]",
    width: 334,
    height: 246,
    floatY: 9,
    duration: 3.9,
    delay: 0.2,
    parallaxFactor: 22,
  },
  {
    id: "smartphone",
    src: "/assets/icons/smartphone.png",
    alt: "",
    className:
      "right-[2%] top-[22%] w-[42px] sm:right-[3%] sm:top-[12%] sm:w-[72px] lg:w-[86px]",
    width: 352,
    height: 364,
    floatY: -10,
    duration: 3.5,
    delay: 0.6,
    parallaxFactor: 18,
  },
];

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
        y: 14,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-principle", {
        y: 12,
        duration: 0.55,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Gentle ambient float for the 5 connectivity icons
      FLOATING_ICONS.forEach((icon) => {
        gsap.to(`.float-icon-${icon.id}`, {
          y: icon.floatY,
          rotation: icon.floatY > 0 ? 2 : -2,
          duration: icon.duration,
          delay: icon.delay,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 768) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    FLOATING_ICONS.forEach((icon) => {
      gsap.to(`.parallax-${icon.id}`, {
        x: nx * icon.parallaxFactor,
        y: ny * (icon.parallaxFactor * 0.6),
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  };

  const activePrinciple = content.hero.principles.find(
    (p) => p.id === selectedPrinciple
  );

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-white pt-[92px] sm:pt-[110px] lg:pt-[112px]"
    >
      {/* Top copy + ISEE Principles */}
      <div
        className="relative z-20 mx-auto w-full max-w-[1200px] px-5 text-center sm:px-8"
        data-i18n-fade
      >
        <h1 className="hero-stagger mx-auto max-w-[780px] text-balance text-[25px] font-extrabold leading-[1.16] tracking-[-0.025em] text-[#0F172A] sm:text-[38px] lg:text-[45px] xl:text-[48px]">
          {content.hero.headlineLine1} {content.hero.headlineLine2}
        </h1>

        <p className="hero-stagger mx-auto mt-3.5 max-w-[660px] text-[13.5px] leading-[1.58] text-[#1E293B] sm:mt-4 sm:text-[16px] lg:text-[17px]">
          {content.hero.subcopy}
        </p>

        <p className="hero-stagger mx-auto mt-3 max-w-[590px] text-[13px] leading-[1.55] text-[#1E293B] sm:mt-3.5 sm:text-[15px]">
          {content.hero.iseeIntro}{" "}
          <strong className="font-bold text-[#0F172A]">
            {content.hero.iseeAcronym}
          </strong>
        </p>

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
          className={`mx-auto mt-2.5 max-w-[640px] overflow-hidden transition-all duration-300 ${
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
      </div>

      {/* Scenic Hero Stage */}
      <div className="hero-scene relative mt-1 w-full select-none sm:-mt-3 lg:-mt-8">
        {/* Left & Right Orbit Arcs */}
        <div
          aria-hidden="true"
          className="hero-orbit-left pointer-events-none absolute -left-8 top-[6%] z-10 w-[180px] -scale-x-100 opacity-90 sm:left-0 sm:top-[2%] sm:w-[300px] lg:w-[380px]"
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
          className="hero-orbit-right pointer-events-none absolute -right-8 top-[-4%] z-10 w-[190px] opacity-95 sm:right-0 sm:top-[-10%] sm:w-[340px] lg:w-[440px]"
        >
          <Image
            src="/assets/decorative/orbit-line-dot.svg"
            alt=""
            width={475}
            height={222}
            className="h-auto w-full"
          />
        </div>

        {/* Base Hero Image */}
        <div className="relative mx-auto w-full max-w-[1920px]">
          <Image
            src="/assets/hero/home-hero.png"
            alt={content.hero.imageAlt}
            width={1672}
            height={941}
            priority
            sizes="100vw"
            className="aspect-[16/10] w-full object-cover object-bottom sm:aspect-auto sm:h-[430px] md:h-[490px] lg:h-[530px] xl:h-[580px]"
          />

          {/* Top white gradient feather so image merges seamlessly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/75 to-transparent sm:h-24"
          />

          {/* Yellow & Blue sweeping ribbon masked gently around foreground portraits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[20%] z-10 overflow-hidden sm:top-[16%]"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 14% 48% at 20% 58%, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 46%, rgba(0,0,0,1) 88%), radial-gradient(ellipse 12% 46% at 83% 48%, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 46%, rgba(0,0,0,1) 88%)",
              maskImage:
                "radial-gradient(ellipse 14% 48% at 20% 58%, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 46%, rgba(0,0,0,1) 88%), radial-gradient(ellipse 12% 46% at 83% 48%, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 46%, rgba(0,0,0,1) 88%)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }}
          >
            <RibbonCurve className="h-[130px] w-full sm:h-[190px] lg:h-[235px]" />
          </div>

          {/* 5 Floating Connectivity Icons */}
          {FLOATING_ICONS.map((icon) => (
            <div
              key={icon.id}
              aria-hidden="true"
              className={`pointer-events-none absolute z-20 ${icon.className}`}
            >
              <div className={`parallax-${icon.id}`}>
                <div className={`float-icon-${icon.id}`}>
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    width={icon.width}
                    height={icon.height}
                    className="h-auto w-full drop-shadow-[0_10px_18px_rgba(10,36,113,0.16)]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

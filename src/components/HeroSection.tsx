"use client";

import { useRef } from "react";
import Image, { getImageProps } from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/I18nProvider";

gsap.registerPlugin(useGSAP);

function HeroBackdrop() {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: "/assets/hero/hero-bg-desktop.webp",
    width: 1672,
    height: 941,
    quality: 82,
  });
  const {
    props: { srcSet: mobileSrcSet, ...mobileRest },
  } = getImageProps({
    ...common,
    src: "/assets/hero/hero-bg-mobile.webp",
    width: 851,
    height: 1847,
    quality: 82,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
        <img
          {...mobileRest}
          srcSet={mobileSrcSet}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
      </picture>

      {/* Brand gradient wash that tints the interior scene */}
      <div className="absolute inset-0 bg-[url('/assets/hero/hero-gradient-mobile.webp')] bg-cover bg-center opacity-[0.36] [mask-image:linear-gradient(to_bottom,transparent_16%,black_52%)] md:bg-[url('/assets/hero/hero-gradient.webp')] md:opacity-[0.42] md:[mask-image:none]" />

      {/* Keep the copy area airy on small screens */}
      <div className="absolute inset-x-0 top-0 h-[68%] bg-[linear-gradient(to_bottom,#ffffff_0%,#ffffff_34%,rgba(255,255,255,0.94)_46%,rgba(255,255,255,0.6)_57%,transparent_68%)] md:hidden" />
    </div>
  );
}

function HeroScene({ imageAlt }: { imageAlt: string }) {
  return (
    <div
      role="img"
      aria-label={imageAlt}
      className="pointer-events-none absolute inset-0 z-10"
    >
      {/* Fluid ribbon */}
      <div className="absolute inset-x-0 bottom-[19.5%] md:bottom-[15.4%]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/hero/hero-curve-desktop.svg"
          />
          <img
            src="/assets/hero/hero-curve-mobile.svg"
            alt=""
            loading="eager"
            decoding="async"
            className="aspect-[497/265] h-auto w-full md:aspect-[1920/492]"
          />
        </picture>
      </div>

      {/* Family */}
      <div className="absolute bottom-[14%] left-0 w-[61.3%] md:bottom-0 md:w-[49.2%]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/hero/hero-family-desktop.webp"
          />
          <img
            src="/assets/hero/hero-family-mobile.webp"
            alt=""
            loading="eager"
            decoding="async"
            className="aspect-[1270/995] h-auto w-full object-contain md:aspect-[841/567]"
          />
        </picture>
      </div>

      {/* Barista */}
      <div className="absolute bottom-[13%] right-0 w-[29.7%] md:bottom-[1%] md:left-[70.1%] md:right-auto md:w-[29.5%]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/assets/hero/hero-barista-desktop.webp"
          />
          <img
            src="/assets/hero/hero-barista-mobile.webp"
            alt=""
            loading="eager"
            decoding="async"
            className="aspect-[628/1029] h-auto w-full object-contain md:aspect-[513/661]"
          />
        </picture>
      </div>
    </div>
  );
}

export function HeroSection() {
  const { content } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) return;

      gsap.from(".hero-reveal", {
        y: 12,
        duration: 0.7,
        stagger: 0.07,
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
    },
    { scope: containerRef }
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative isolate flex min-h-[max(100svh,800px)] flex-col overflow-hidden bg-[#fbfaf6] md:min-h-[max(100svh,calc(455px+25.4vw))]"
    >
      <HeroBackdrop />
      <HeroScene imageAlt={content.hero.imageAlt} />

      <div
        className="relative z-20 mx-auto w-full max-w-[1200px] px-6 pb-10 pt-[122px] text-center md:pb-16 md:pt-[92px]"
        data-i18n-fade
      >
        <h1 className="hero-reveal mx-auto max-w-[340px] text-[clamp(20px,5.65vw,22px)] font-extrabold leading-[1.18] tracking-[-0.02em] text-black sm:max-w-[460px] sm:text-[28px] md:max-w-[560px] md:text-[32px] lg:text-[34px] xl:text-[36px]">
          <span className="block">{content.hero.headlineLine1}</span>
          <span className="block">{content.hero.headlineLine2}</span>
        </h1>

        <p className="hero-reveal mx-auto mt-2 max-w-[330px] text-[10.5px] leading-[1.3] text-black sm:mt-4 sm:max-w-[430px] sm:text-[13px] sm:leading-[1.5] md:mt-3 md:max-w-[520px] md:text-[15px] md:leading-[1.35] lg:text-[16px]">
          {content.hero.subcopy}
        </p>

        <p className="hero-reveal mx-auto mt-3 max-w-[330px] text-[10.5px] leading-[1.3] text-black sm:mt-3.5 sm:max-w-[440px] sm:text-[13px] sm:leading-[1.5] md:mt-3 md:max-w-[500px] md:text-[14px] md:leading-[1.4]">
          {content.hero.iseeIntro}{" "}
          <strong className="font-bold">{content.hero.iseeAcronym}</strong>
        </p>

        <ul
          role="list"
          aria-label="ISEE Core Principles"
          className="hero-reveal mx-auto mt-[26px] grid w-full max-w-[340px] grid-cols-2 gap-x-6 gap-y-9 sm:max-w-[520px] md:mt-6 md:max-w-[584px] md:grid-cols-4 md:gap-x-0 md:gap-y-0 md:divide-x md:divide-[#0A2471]/80"
        >
          {content.hero.principles.map((item) => (
            <li
              key={item.id}
              className="hero-principle flex flex-col items-center md:px-3"
            >
              <Image
                src={item.icon}
                alt=""
                width={48}
                height={48}
                loading="eager"
                className="size-8 object-contain sm:size-10 md:size-10 lg:size-[42px]"
              />
              <span className="mt-1.5 text-[11px] font-bold tracking-[0.01em] text-[#0A2471] sm:text-[13px] md:text-[14px] lg:text-[16px]">
                {item.title}
              </span>
              <span className="mt-0.5 text-[10.5px] leading-[1.35] text-black sm:text-[12px] md:max-w-[110px] md:text-[12px] lg:text-[12.5px]">
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

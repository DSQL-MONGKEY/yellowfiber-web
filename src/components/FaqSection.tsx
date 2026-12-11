"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/components/I18nProvider";
import { RibbonCurve } from "@/components/RibbonCurve";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FaqSection() {
  const { content } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".faq-reveal", {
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

      gsap.from(".faq-sofa-wrap", {
        y: 22,
        scale: 0.97,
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

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative flex min-h-[780px] flex-col justify-between overflow-hidden bg-white pt-16 sm:pt-20 lg:min-h-screen lg:pt-24"
    >
      {/* Mobile subtle top ribbon matching FAQ Mobile mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mb-4 w-full opacity-95 md:hidden"
      >
        <RibbonCurve flipY className="h-[68px] w-full" />
      </div>

      <div className="relative z-20 mx-auto my-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16">
        {/* Left: Title & Shadcn Accordion */}
        <div className="lg:col-span-6" data-i18n-fade>
          <h2 className="faq-reveal text-[27px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0A2471] sm:text-[34px] xl:text-[38px]">
            <span>{content.faq.titleLead}</span>
            <span className="text-[#FFC800]">{content.faq.titleAccent}</span>
          </h2>

          <p className="faq-reveal mt-2.5 text-[14.5px] font-medium text-[#0A2471]/85 sm:text-[16px]">
            {content.faq.subtitle}
          </p>

          <Accordion className="faq-reveal mt-7 flex flex-col gap-3.5 sm:mt-8 sm:gap-4">
            {content.faq.items.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="overflow-hidden rounded-[18px] border border-transparent bg-[#EDF2F8] px-3.5 py-1 transition-all duration-300 hover:bg-[#E4ECF6] data-open:border-[#FFC800]/65 data-open:bg-[#F3F7FC] data-open:shadow-[0_12px_28px_-10px_rgba(10,36,113,0.12)] sm:px-4"
              >
                <AccordionTrigger
                  showDefaultIcon={false}
                  className="items-center gap-3.5 py-3 text-left hover:no-underline sm:py-3.5 cursor-pointer"
                >
                  <span className="flex items-center gap-3.5 sm:gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(10,36,113,0.06)] sm:size-10">
                      <Image
                        src="/assets/icons/faq-q.svg"
                        alt=""
                        width={36}
                        height={36}
                        className="size-8 sm:size-9"
                      />
                    </span>
                    <span className="text-[14.5px] font-semibold leading-snug text-[#0A2471] sm:text-[16px]">
                      {item.question}
                    </span>
                  </span>

                  <span className="ml-2 flex size-7 shrink-0 items-center justify-center transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-180">
                    <Image
                      src="/assets/icons/faq-chevron.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="size-5"
                    />
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-4 pl-[50px] pr-4 text-[13.5px] leading-[1.68] text-[#1E293B] sm:pl-[56px] sm:text-[15px]">
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Right: Wi-Fi Sofa Illustration */}
        <div className="faq-sofa-wrap relative flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[580px]">
            <Image
              src="/assets/faq/sofa-faq.png"
              alt={content.faq.illustrationAlt}
              width={1360}
              height={1157}
              loading="lazy"
              sizes="(max-width: 1024px) 92vw, 580px"
              className="h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(10,36,113,0.08)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom sweeping wave & orbit accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mt-6 w-full"
      >
        <div className="relative mx-auto w-full max-w-[1920px]">
          <div className="absolute bottom-[52px] left-2 z-10 w-[160px] sm:bottom-[80px] sm:left-6 sm:w-[270px] lg:bottom-[104px] lg:w-[340px]">
            <Image
              src="/assets/decorative/orbit-line-dot.svg"
              alt=""
              width={475}
              height={222}
              className="h-auto w-full"
            />
          </div>
          <Image
            src="/assets/decorative/faq-fluid-curve.svg"
            alt=""
            width={1920}
            height={492}
            unoptimized
            loading="lazy"
            className="h-[88px] w-full object-fill sm:h-[135px] lg:h-[175px]"
          />
        </div>
      </div>
    </section>
  );
}

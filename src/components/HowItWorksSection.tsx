"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { siteConfig } from "@/config/siteConfig";
import { registerGsap, useSectionGsap } from "@/components/GsapEffects";

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useSectionGsap(sectionRef);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "center 48%",
              scrub: 0.4,
            },
          }
        );

        gsap.from('[data-step="card"]', {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-gsap="heading" className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
            {siteConfig.howItWorks.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
            {siteConfig.howItWorks.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
            {siteConfig.howItWorks.description}
          </p>
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-5 right-12 left-12 hidden h-0.5 bg-[#141517]/12 lg:block dark:bg-white/12"
          >
            <div
              ref={lineRef}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-[#C6F932]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.howItWorks.steps.map((step) => (
              <div
                key={step.step}
                data-step="card"
                className="relative rounded-2xl border border-[#141517]/10 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#16181C]"
              >
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#141517] font-heading text-sm font-extrabold text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]">
                  {step.step}
                </span>

                <h3 className="mt-5 font-heading text-lg font-bold text-[#141517] dark:text-[#F5F7F2]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

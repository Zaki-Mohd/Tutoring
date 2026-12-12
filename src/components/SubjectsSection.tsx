"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { siteConfig, type GradeBand } from "@/config/siteConfig";
import { SurfaceCard } from "@/components/MotionPrimitives";
import { registerGsap, useSectionGsap } from "@/components/GsapEffects";

export function SubjectsSection() {
  const [activeBand, setActiveBand] = useState<GradeBand>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  useSectionGsap(sectionRef);

  const filteredSubjects =
    activeBand === "all"
      ? siteConfig.subjectsSection.subjects
      : siteConfig.subjectsSection.subjects.filter((subject) =>
          (subject.gradeBands as readonly string[]).includes(activeBand)
        );

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    registerGsap();
    const grid = gridRef.current;
    if (!grid) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const cards = grid.querySelectorAll('[data-subject-card="true"]');
    gsap.fromTo(
      cards,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        stagger: 0.035,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
  }, [activeBand]);

  return (
    <section
      ref={sectionRef}
      id="subjects"
      className="border-y border-[#141517]/10 bg-white py-20 sm:py-28 dark:border-white/10 dark:bg-[#121417]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-gsap="heading" className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
            {siteConfig.subjectsSection.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
            {siteConfig.subjectsSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
            {siteConfig.subjectsSection.description}
          </p>
        </div>

        {/* Grade Band Filter */}
        <div
          role="tablist"
          aria-label="Filter subjects by grade band"
          className="mt-8 flex flex-wrap gap-2"
        >
          {siteConfig.subjectsSection.gradeBands.map((band) => {
            const isActive = activeBand === band.id;
            return (
              <button
                key={band.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  hasInteractedRef.current = true;
                  setActiveBand(band.id);
                }}
                className={`relative rounded-lg px-4 py-2 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] ${
                  isActive
                    ? "text-[#C6F932] dark:text-[#141517]"
                    : "border border-[#141517]/12 bg-[#F8F9F7] text-[#141517]/75 hover:bg-[#EFF1ED] dark:border-white/12 dark:bg-[#16181C] dark:text-[#F5F7F2]/75 dark:hover:bg-[#1E2126]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGradePill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-lg bg-[#141517] dark:bg-[#C6F932]"
                  />
                )}
                <span className="relative z-10">{band.label}</span>
              </button>
            );
          })}
        </div>

        {/* Subjects Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSubjects.map((subject) => (
            <div
              key={subject.id}
              data-gsap="card"
              data-subject-card="true"
            >
              <SurfaceCard className="h-full p-6">
                <h3 className="font-heading text-lg font-bold text-[#141517] dark:text-[#F5F7F2]">
                  {subject.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#587A00] dark:text-[#C6F932]">
                  {subject.tagline}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-[#52565E] dark:text-[#A1A6B0]">
                  {subject.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6F932]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </SurfaceCard>
            </div>
          ))}
        </div>

        {/* Compact custom class bar */}
        <div
          data-gsap="card"
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#141517]/15 bg-[#141517] p-7 text-white sm:flex-row sm:items-center dark:border-white/12 dark:bg-[#16181C]"
        >
          <div>
            <h3 className="font-heading text-lg font-bold text-[#F5F7F2]">
              {siteConfig.subjectsSection.customClassBanner.title}
            </h3>
            <p className="mt-1 text-sm text-[#A1A6B0]">
              {siteConfig.subjectsSection.customClassBanner.description}
            </p>
          </div>
          <a
            href="#contact-form"
            className="shrink-0 rounded-lg bg-[#C6F932] px-5 py-2.5 text-sm font-bold text-[#141517] transition-colors hover:bg-[#D4FA5E]"
          >
            {siteConfig.subjectsSection.customClassBanner.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef } from "react";
import { siteConfig } from "@/config/siteConfig";
import { SurfaceCard } from "@/components/MotionPrimitives";
import { useSectionGsap } from "@/components/GsapEffects";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionGsap(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div data-gsap="heading" className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
            {siteConfig.about.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
            {siteConfig.about.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
            {siteConfig.about.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.about.tutors.map((tutor) => (
            <div key={tutor.id} data-gsap="card">
              <SurfaceCard className="flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#141517] font-heading text-sm font-extrabold text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]">
                      {tutor.avatarInitials}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#141517] dark:text-[#F5F7F2]">
                        {tutor.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#587A00] dark:text-[#C6F932]">
                        {tutor.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                    {tutor.bio}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#141517]/10 pt-4 text-xs dark:border-white/10">
                  <p className="font-semibold text-[#141517] dark:text-[#F5F7F2]">
                    {tutor.subjects.join(" • ")}
                  </p>
                  <p className="mt-1 text-[#52565E] dark:text-[#A1A6B0]">
                    {tutor.gradeFocus}
                  </p>
                </div>
              </SurfaceCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

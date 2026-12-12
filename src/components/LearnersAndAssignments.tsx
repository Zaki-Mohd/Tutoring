"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { SurfaceCard } from "@/components/MotionPrimitives";
import { useSectionGsap } from "@/components/GsapEffects";

export function LearnersAndAssignments() {
  const learnersRef = useRef<HTMLElement>(null);
  const assignmentsRef = useRef<HTMLElement>(null);

  useSectionGsap(learnersRef);
  useSectionGsap(assignmentsRef);

  return (
    <>
      {/* Section 4: For every learner */}
      <section ref={learnersRef} id="learners" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div data-gsap="heading" className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
                {siteConfig.forEveryLearner.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
                {siteConfig.forEveryLearner.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                {siteConfig.forEveryLearner.description}
              </p>
            </div>

            <div data-gsap="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#141517]/12 bg-white p-2.5 shadow-sm dark:border-white/12 dark:bg-[#16181C]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F8F9F7]">
                  <Image
                    src="/images/every-learner.jpg"
                    alt="Students building foundations with books and exploring advanced challenges on a tablet"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {siteConfig.forEveryLearner.tracks.map((track) => {
              const isStruggling = track.id === "struggling";
              return (
                <div
                  key={track.id}
                  data-gsap={isStruggling ? "left" : "right"}
                >
                  <SurfaceCard className="h-full p-7 sm:p-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
                      {track.badge}
                    </span>

                    <h3 className="mt-3 font-heading text-xl font-bold text-[#141517] dark:text-[#F5F7F2]">
                      {track.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                      {track.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {track.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#141517]/85 dark:text-[#F5F7F2]/85"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C6F932] text-[#141517]">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </SurfaceCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Assignment support */}
      <section
        ref={assignmentsRef}
        id="assignments"
        className="border-y border-[#141517]/10 bg-white py-20 sm:py-28 dark:border-white/10 dark:bg-[#121417]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div data-gsap="left" className="order-2 lg:order-1 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#141517]/12 bg-[#F8F9F7] p-2.5 shadow-sm dark:border-white/12 dark:bg-[#16181C]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F8F9F7]">
                  <Image
                    src="/images/assignment-support.jpg"
                    alt="Student solving a math and science assignment independently"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div data-gsap="heading" className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
                {siteConfig.assignments.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
                {siteConfig.assignments.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                {siteConfig.assignments.description}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteConfig.assignments.pillars.map((pillar, idx) => (
              <div key={pillar.title} data-gsap="card">
                <SurfaceCard className="h-full p-7">
                  <span className="inline-block rounded-md bg-[#C6F932] px-2 py-0.5 font-mono text-xs font-bold text-[#141517]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#141517] dark:text-[#F5F7F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                    {pillar.description}
                  </p>
                </SurfaceCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

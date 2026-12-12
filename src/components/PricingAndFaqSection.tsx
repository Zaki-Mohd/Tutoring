"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { MagneticWrap, useSectionGsap } from "@/components/GsapEffects";

export function PricingAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pricingRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);

  useSectionGsap(pricingRef);
  useSectionGsap(faqRef);

  return (
    <>
      {/* Section 7: Pricing */}
      <section
        ref={pricingRef}
        id="pricing"
        className="border-y border-[#141517]/10 bg-white py-20 sm:py-28 dark:border-white/10 dark:bg-[#121417]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            data-gsap="card"
            className="rounded-2xl border border-[#141517]/15 bg-[#141517] p-6 text-white sm:p-12 dark:border-white/12 dark:bg-[#16181C]"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C6F932]">
                  {siteConfig.pricing.eyebrow}
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {siteConfig.pricing.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A1A6B0]">
                  {siteConfig.pricing.description}
                </p>

                <ul className="mt-7 space-y-2.5">
                  {siteConfig.pricing.factors.map((factor) => (
                    <li
                      key={factor}
                      className="flex items-start gap-2.5 text-sm text-[#F5F7F2]/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F932]" />
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#1D1F24] p-5 sm:p-7 lg:col-span-5 dark:bg-[#0E0F11]">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C6F932]">
                  Custom Quote
                </p>
                <p className="mt-2 font-heading text-2xl font-extrabold text-[#F5F7F2]">
                  Quoted in USD
                </p>
                <p className="mt-2 text-sm text-[#A1A6B0]">
                  {siteConfig.pricing.note}
                </p>
                <div className="mt-6">
                  <MagneticWrap className="w-full" strength={0.15}>
                    <a
                      href="#contact-form"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C6F932] px-5 py-3.5 text-sm font-bold text-[#141517] transition-colors hover:bg-[#D4FA5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932]"
                    >
                      {siteConfig.pricing.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </MagneticWrap>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: FAQ */}
      <section ref={faqRef} id="faq" className="py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div data-gsap="heading">
            <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
              {siteConfig.faq.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
              {siteConfig.faq.title}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {siteConfig.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  data-gsap="card"
                  className="overflow-hidden rounded-xl border border-[#141517]/10 bg-white dark:border-white/10 dark:bg-[#16181C]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932]"
                  >
                    <span className="font-heading text-base font-bold text-[#141517] dark:text-[#F5F7F2]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#52565E] transition-transform duration-200 dark:text-[#C6F932] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#141517]/10 px-6 py-4 text-sm leading-relaxed text-[#52565E] dark:border-white/10 dark:text-[#A1A6B0]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

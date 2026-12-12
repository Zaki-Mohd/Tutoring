"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Check, MessageCircle, Video } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { MagneticWrap, registerGsap } from "@/components/GsapEffects";

const HERO_SYMBOLS = [
  { text: "∑", x: "8%", y: "18%", size: "text-3xl", depth: 14 },
  { text: "π", x: "88%", y: "16%", size: "text-3xl", depth: 18 },
  { text: "∫", x: "12%", y: "74%", size: "text-3xl", depth: 12 },
  { text: "Δ", x: "82%", y: "72%", size: "text-2xl", depth: 16 },
  { text: "λ", x: "6%", y: "48%", size: "text-2xl", depth: 14 },
  { text: "{ }", x: "46%", y: "12%", size: "text-lg font-mono", depth: 14 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const symbolRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);

  const words = siteConfig.hero.headline.split(" ");

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from('[data-hero="badge"]', {
          y: -10,
          opacity: 0,
          duration: 0.4,
        })
          .from(
            '[data-hero="word"]',
            {
              y: 26,
              opacity: 0,
              duration: 0.55,
              stagger: 0.05,
            },
            "-=0.2"
          )
          .from(
            '[data-hero="sub"]',
            {
              y: 14,
              opacity: 0,
              duration: 0.5,
            },
            "-=0.3"
          )
          .from(
            '[data-hero="cta"]',
            {
              y: 12,
              opacity: 0,
              duration: 0.4,
              stagger: 0.07,
            },
            "-=0.25"
          )
          .from(
            '[data-hero="highlight"]',
            {
              x: -8,
              opacity: 0,
              duration: 0.35,
              stagger: 0.05,
            },
            "-=0.2"
          );

        if (cardRef.current) {
          gsap.from(cardRef.current, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            delay: 0.2,
            ease: "power2.out",
          });
        }

        symbolRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.from(el, {
            opacity: 0,
            duration: 0.7,
            delay: 0.15 + idx * 0.05,
          });

          gsap.to(el, {
            y: idx % 2 === 0 ? -10 : 10,
            duration: 4.2 + (idx % 3) * 0.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        const symbolQuick = symbolRefs.current.map((el) =>
          el
            ? {
                x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power2.out" }),
                y: gsap.quickTo(el, "yPercent", {
                  duration: 0.8,
                  ease: "power2.out",
                }),
              }
            : null
        );

        const handleMouseMove = (e: MouseEvent) => {
          const rect = section.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          symbolQuick.forEach((q, idx) => {
            if (!q) return;
            const depth = HERO_SYMBOLS[idx].depth;
            q.x(nx * depth);
            q.y(ny * depth * 0.8);
          });
        };

        section.addEventListener("mousemove", handleMouseMove);
        return () => {
          section.removeEventListener("mousemove", handleMouseMove);
        };
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#141517]/10 bg-[#F8F9F7] pt-14 pb-16 sm:pt-28 sm:pb-32 dark:border-white/10 dark:bg-[#0E0F11]"
    >
      {/* Subtle floating math/science symbols */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {HERO_SYMBOLS.map((item, idx) => (
          <span
            key={item.text + idx}
            ref={(el) => {
              symbolRefs.current[idx] = el;
            }}
            style={{ left: item.x, top: item.y }}
            className={`absolute font-bold text-[#141517]/[0.06] dark:text-[#C6F932]/[0.09] ${item.size}`}
          >
            {item.text}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <p
              data-hero="badge"
              className="inline-flex items-center gap-2 rounded-full border border-[#141517]/12 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#141517] dark:border-white/15 dark:bg-[#16181C] dark:text-[#C6F932]"
            >
              <Video className="h-3.5 w-3.5 text-[#587A00] dark:text-[#C6F932]" />
              {siteConfig.hero.badge}
            </p>

            <h1 className="mt-5 font-heading text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-[#141517] sm:mt-6 sm:text-5xl lg:text-[4rem] dark:text-[#F5F7F2]">
              {words.map((word, index) => {
                const isHighlight = word.toLowerCase() === "zaki";
                return (
                  <span
                    key={`${word}-${index}`}
                    data-hero="word"
                    className={`mr-2.5 inline-block sm:mr-3.5 ${
                      isHighlight
                        ? "rounded-xl bg-[#C6F932] px-2.5 py-0.5 text-[#141517]"
                        : ""
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </h1>

            <p
              data-hero="sub"
              className="mt-6 max-w-xl text-base leading-relaxed text-[#52565E] sm:text-lg dark:text-[#A1A6B0]"
            >
              {siteConfig.hero.subheadline}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <div data-hero="cta" className="w-full sm:w-auto">
                <MagneticWrap className="w-full sm:w-auto">
                  <a
                    href="#contact-form"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#141517] px-6 py-3.5 text-sm font-bold text-[#C6F932] transition-colors hover:bg-[#272A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517] dark:hover:bg-[#D4FA5E] sm:w-auto sm:text-base"
                  >
                    {siteConfig.hero.primaryCta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </MagneticWrap>
              </div>

              <div data-hero="cta" className="w-full sm:w-auto">
                <MagneticWrap className="w-full sm:w-auto">
                  <a
                    href="#contact-form"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#141517]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]/40 hover:bg-[#EFF1ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] dark:border-white/15 dark:bg-[#16181C] dark:text-[#F5F7F2] dark:hover:border-[#C6F932]/50 sm:w-auto sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4 text-[#587A00] dark:text-[#C6F932]" />
                    {siteConfig.hero.secondaryCta}
                  </a>
                </MagneticWrap>
              </div>
            </div>

            {/* Highlights */}
            <ul className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {siteConfig.hero.highlights.map((item) => (
                <li
                  key={item}
                  data-hero="highlight"
                  className="flex items-center gap-2.5 text-sm font-medium text-[#141517]/80 dark:text-[#F5F7F2]/80"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C6F932] text-[#141517]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Clean editorial graphic */}
          <div className="lg:col-span-5">
            <div
              ref={cardRef}
              className="overflow-hidden rounded-2xl border border-[#141517]/12 bg-white p-3 shadow-lg shadow-[#141517]/5 dark:border-white/12 dark:bg-[#16181C]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8F9F7]">
                <Image
                  src="/images/hero-learning.jpg"
                  alt="Student learning 1-on-1 with a tutor on a laptop video call"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3.5 pb-1 text-xs">
                <span className="font-bold text-[#141517] dark:text-[#F5F7F2]">
                  Live 1-on-1 on Google Meet
                </span>
                <span className="font-semibold text-[#587A00] dark:text-[#C6F932]">
                  Any Grade • Worldwide
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

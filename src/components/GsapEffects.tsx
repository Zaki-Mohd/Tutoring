"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = barRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transformOrigin: "left center", transform: "scaleX(0)" }}
        className="h-full w-full bg-[#C6F932]"
      />
    </div>
  );
}

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({
  children,
  className = "",
  strength = 0.16,
}: MagneticWrapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = wrapRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const xTo = gsap.quickTo(el, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(dx);
      yTo(dy);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={wrapRef} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

export function useSectionGsap(
  containerRef: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    registerGsap();
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const headings = container.querySelectorAll('[data-gsap="heading"]');
        if (headings.length) {
          gsap.from(headings, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: "top 84%",
              once: true,
            },
          });
        }

        const cards = container.querySelectorAll('[data-gsap="card"]');
        if (cards.length) {
          gsap.from(cards, {
            y: 24,
            opacity: 0,
            duration: 0.55,
            stagger: { amount: 0.3, from: "start" },
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 86%",
              once: true,
            },
          });
        }

        const lefts = container.querySelectorAll('[data-gsap="left"]');
        if (lefts.length) {
          gsap.from(lefts, {
            x: -28,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: lefts[0],
              start: "top 85%",
              once: true,
            },
          });
        }

        const rights = container.querySelectorAll('[data-gsap="right"]');
        if (rights.length) {
          gsap.from(rights, {
            x: 28,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: rights[0],
              start: "top 85%",
              once: true,
            },
          });
        }
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [containerRef]);
}

"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { MagneticWrap } from "@/components/GsapEffects";

export function Footer() {
  return (
    <footer className="border-t border-[#141517]/10 bg-[#F8F9F7] py-12 dark:border-white/10 dark:bg-[#0E0F11]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#141517] font-heading text-xs font-extrabold text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]">
            Z
          </span>
          <div>
            <p className="font-heading text-sm font-bold text-[#141517] dark:text-[#F5F7F2]">
              {siteConfig.brand.name}
            </p>
            <p className="text-xs text-[#52565E] dark:text-[#A1A6B0]">
              {siteConfig.brand.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#52565E] dark:text-[#A1A6B0]">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#141517] dark:hover:text-[#C6F932]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-[#52565E] dark:text-[#A1A6B0]">
          © 2026 {siteConfig.brand.name}. {siteConfig.brand.replyPromise}
        </p>
      </div>
    </footer>
  );
}

export function FloatingWhatsAppButton() {
  const prefersReduced = useReducedMotion();
  const whatsapp = siteConfig.socials.find((s) => s.id === "whatsapp");
  if (!whatsapp) return null;

  return (
    <div className="fixed right-5 bottom-5 z-40">
      <MagneticWrap strength={0.2}>
        <motion.a
          href={whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Zaki on WhatsApp"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#141517] px-4 py-3 text-sm font-bold text-[#C6F932] shadow-lg transition-colors hover:bg-[#272A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517] dark:hover:bg-[#D4FA5E]"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      </MagneticWrap>
    </div>
  );
}

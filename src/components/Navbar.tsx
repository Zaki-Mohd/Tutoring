"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { useTheme } from "@/components/Providers";
import { MagneticWrap, ScrollProgressBar } from "@/components/GsapEffects";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#141517]/10 bg-[#F8F9F7] dark:border-white/10 dark:bg-[#0E0F11]">
      <ScrollProgressBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#141517] font-heading text-sm font-extrabold text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]">
            Z
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tight text-[#141517] dark:text-[#F5F7F2]">
            {siteConfig.brand.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#141517]/70 transition-colors hover:text-[#141517] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] dark:text-[#F5F7F2]/70 dark:hover:text-[#C6F932]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#141517]/12 bg-white text-[#141517] transition-colors hover:bg-[#EFF1ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] dark:border-white/12 dark:bg-[#16181C] dark:text-[#C6F932] dark:hover:bg-[#1E2126]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <MagneticWrap strength={0.15}>
            <a
              href="#contact-form"
              className="hidden rounded-lg bg-[#141517] px-4 py-2 text-sm font-bold text-[#C6F932] transition-colors hover:bg-[#272A30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517] dark:hover:bg-[#D4FA5E] sm:inline-flex"
            >
              {siteConfig.hero.primaryCta}
            </a>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#141517]/12 bg-white text-[#141517] lg:hidden dark:border-white/12 dark:bg-[#16181C] dark:text-[#F5F7F2]"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#141517]/10 bg-[#F8F9F7] lg:hidden dark:border-white/10 dark:bg-[#0E0F11]"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#141517]/85 hover:bg-[#141517]/5 dark:text-[#F5F7F2] dark:hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact-form"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-[#141517] px-4 py-2.5 text-center text-sm font-bold text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]"
              >
                {siteConfig.hero.primaryCta}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

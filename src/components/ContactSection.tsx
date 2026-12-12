"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { MagneticWrap, useSectionGsap } from "@/components/GsapEffects";

interface CustomSelectProps {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  onChange: (val: string) => void;
  error?: string;
}

function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
  error,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-wider text-[#52565E] dark:text-[#A1A6B0]"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm font-medium text-[#141517] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C6F932]/50 dark:bg-[#0E0F11] dark:text-[#F5F7F2] ${
          open
            ? "border-[#141517] ring-2 ring-[#C6F932]/40 dark:border-[#C6F932]"
            : "border-[#141517]/15 hover:border-[#141517]/40 dark:border-white/15 dark:hover:border-[#C6F932]/50"
        }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#52565E] transition-transform duration-200 dark:text-[#A1A6B0] ${
            open ? "rotate-180 text-[#141517] dark:text-[#C6F932]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-30 mt-1.5 max-h-60 w-full overflow-auto rounded-xl border border-[#141517]/15 bg-white p-1.5 shadow-xl shadow-black/10 dark:border-white/15 dark:bg-[#16181C] dark:shadow-black/50"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      selected
                        ? "bg-[#141517] font-bold text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]"
                        : "text-[#141517]/85 hover:bg-[#F8F9F7] dark:text-[#F5F7F2]/85 dark:hover:bg-[#1E2126]"
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {selected && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

interface FormState {
  name: string;
  email: string;
  grade: string;
  subject: string;
  preferredTime: string;
  timeZone: string;
  isUnder18: boolean;
  guardianEmail: string;
  message: string;
  website: string; // honeypot
}

const initialFormState: FormState = {
  name: "",
  email: "",
  grade: siteConfig.contactForm.gradeOptions[0],
  subject: siteConfig.contactForm.subjectOptions[0],
  preferredTime: "",
  timeZone: siteConfig.contactForm.timeZones[0],
  isUnder18: false,
  guardianEmail: "",
  message: "",
  website: "",
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionGsap(sectionRef);

  const [form, setForm] = useState<FormState>(initialFormState);
  const formLoadedAtRef = useRef<number>(0);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "drafted" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");
  const [draftUrls, setDraftUrls] = useState<{
    gmail: string;
    mailto: string;
    whatsapp: string;
    copyText: string;
  }>({ gmail: "", mailto: "", whatsapp: "", copyText: "" });
  const [copied, setCopied] = useState(false);

  const buildDraftLinks = (data: FormState) => {
    const emailSubject = `[Zaki Tutoring] ${data.subject} — ${data.name} (${data.grade})`;
    const lines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Grade / Class: ${data.grade}`,
      `Subject: ${data.subject}`,
      `Preferred Time: ${data.preferredTime}`,
      `Time Zone: ${data.timeZone}`,
      `Under 18: ${data.isUnder18 ? "Yes" : "No"}`,
      ...(data.isUnder18
        ? [`Parent / Guardian Email: ${data.guardianEmail}`]
        : []),
      "",
      "Message:",
      data.message,
    ];
    const bodyText = lines.join("\n");
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      siteConfig.brand.email
    )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
      bodyText
    )}`;
    const mailto = `mailto:${siteConfig.brand.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    const waBase =
      siteConfig.socials.find((s) => s.id === "whatsapp")?.href ||
      "https://wa.me/916281751198";
    const whatsapp = `${waBase}?text=${encodeURIComponent(
      `${emailSubject}\n\n${bodyText}`
    )}`;
    const copyText = `To: ${siteConfig.brand.email}\nSubject: ${emailSubject}\n\n${bodyText}`;
    return { gmail, mailto, whatsapp, copyText };
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.grade.trim()) {
      nextErrors.grade = "Please select a grade or class.";
    }
    if (!form.subject.trim()) {
      nextErrors.subject = "Please choose a subject.";
    }
    if (!form.preferredTime.trim()) {
      nextErrors.preferredTime = "Please share your preferred days and time.";
    }
    if (!form.timeZone.trim()) {
      nextErrors.timeZone = "Please select your time zone.";
    }
    if (form.isUnder18 && !emailRegex.test(form.guardianEmail.trim())) {
      nextErrors.guardianEmail =
        "Parent or guardian's valid email is required for students under 18.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        "Please write a short message (at least 10 characters).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status >= 500) {
          const links = buildDraftLinks(form);
          setDraftUrls(links);
          setCopied(false);
          setStatus("drafted");
          return;
        }
        setStatus("error");
        setServerError(
          data?.error ||
            "Something went wrong while sending your message. Please try again."
        );
        return;
      }

      setStatus("success");
      setForm(initialFormState);
      setErrors({});
    } catch {
      const links = buildDraftLinks(form);
      setDraftUrls(links);
      setCopied(false);
      setStatus("drafted");
    }
  };

  const labelClass =
    "block text-xs font-bold uppercase tracking-wider text-[#52565E] dark:text-[#A1A6B0]";
  const inputBase =
    "mt-1.5 w-full rounded-xl border border-[#141517]/15 bg-white px-3.5 py-2.5 text-sm text-[#141517] placeholder:text-[#52565E]/50 transition-colors hover:border-[#141517]/40 focus:border-[#141517] focus:outline-none focus:ring-2 focus:ring-[#C6F932]/40 dark:border-white/15 dark:bg-[#0E0F11] dark:text-[#F5F7F2] dark:placeholder:text-[#A1A6B0]/45 dark:hover:border-[#C6F932]/50 dark:focus:border-[#C6F932]";

  return (
    <section
      ref={sectionRef}
      id="contact-form"
      className="border-t border-[#141517]/10 bg-white py-20 sm:py-28 dark:border-white/10 dark:bg-[#121417]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Form */}
          <div data-gsap="left" className="min-w-0 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
              {siteConfig.contactForm.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
              {siteConfig.contactForm.title}
            </h2>
            <p className="mt-4 text-base text-[#52565E] dark:text-[#A1A6B0]">
              {siteConfig.contactForm.description}
            </p>

            <div className="mt-8 rounded-2xl border border-[#141517]/10 bg-[#F8F9F7] p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#16181C]">
              {status === "drafted" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#C6F932] text-[#141517]">
                    <Mail className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#141517] dark:text-[#F5F7F2]">
                    Your email draft is ready
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#52565E] dark:text-[#A1A6B0]">
                    We&apos;ve prepared a complete message with your class
                    details addressed to{" "}
                    <span className="font-semibold text-[#141517] dark:text-[#F5F7F2]">
                      {siteConfig.brand.email}
                    </span>
                    . Click below if your email app didn&apos;t open
                    automatically, or send it directly on WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={draftUrls.gmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#141517] px-5 py-3 text-sm font-bold text-[#C6F932] hover:bg-[#272A30] dark:bg-[#C6F932] dark:text-[#141517]"
                    >
                      <Mail className="h-4 w-4" />
                      Open in Gmail
                    </a>
                    <a
                      href={draftUrls.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#141517]/15 bg-white px-5 py-3 text-sm font-bold text-[#141517] hover:bg-[#EFF1ED] dark:border-white/15 dark:bg-[#0E0F11] dark:text-[#F5F7F2]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(
                            draftUrls.copyText
                          );
                          setCopied(true);
                        } catch {
                          setCopied(false);
                        }
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#141517]/15 bg-white px-4 py-3 text-sm font-semibold text-[#141517] hover:bg-[#EFF1ED] dark:border-white/15 dark:bg-[#0E0F11] dark:text-[#F5F7F2]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Text
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-4 text-xs text-[#52565E] dark:text-[#A1A6B0]">
                    Using another mail app?{" "}
                    <a
                      href={draftUrls.mailto}
                      className="font-semibold underline hover:text-[#141517] dark:hover:text-[#F5F7F2]"
                    >
                      Try default mail app
                    </a>
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-5 text-xs font-semibold text-[#52565E] underline hover:text-[#141517] dark:text-[#A1A6B0] dark:hover:text-[#F5F7F2]"
                  >
                    Edit form details
                  </button>
                </motion.div>
              ) : status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#C6F932] text-[#141517]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#141517] dark:text-[#F5F7F2]">
                    Message sent
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#52565E] dark:text-[#A1A6B0]">
                    Thank you for reaching out. {siteConfig.brand.replyPromise}{" "}
                    We&apos;ll reply with next steps and a custom quote in USD.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-xl bg-[#141517] px-5 py-2.5 text-sm font-bold text-[#C6F932] hover:bg-[#272A30] dark:bg-[#C6F932] dark:text-[#141517]"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) =>
                        setForm({ ...form, website: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Student or parent name"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className={inputBase}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <CustomSelect
                      id="grade"
                      label="Grade / Class Level *"
                      value={form.grade}
                      options={siteConfig.contactForm.gradeOptions}
                      onChange={(val) => setForm({ ...form, grade: val })}
                      error={errors.grade}
                    />

                    <CustomSelect
                      id="subject"
                      label="Subject *"
                      value={form.subject}
                      options={siteConfig.contactForm.subjectOptions}
                      onChange={(val) => setForm({ ...form, subject: val })}
                      error={errors.subject}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="preferredTime" className={labelClass}>
                        Preferred Time & Days *
                      </label>
                      <input
                        id="preferredTime"
                        type="text"
                        required
                        placeholder="e.g., Mon & Wed 5–6 PM"
                        value={form.preferredTime}
                        onChange={(e) =>
                          setForm({ ...form, preferredTime: e.target.value })
                        }
                        className={inputBase}
                      />
                      {errors.preferredTime && (
                        <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>

                    <CustomSelect
                      id="timeZone"
                      label="Time Zone *"
                      value={form.timeZone}
                      options={siteConfig.contactForm.timeZones}
                      onChange={(val) => setForm({ ...form, timeZone: val })}
                      error={errors.timeZone}
                    />
                  </div>

                  {/* Under 18 Guardian Email */}
                  <div className="rounded-xl border border-[#141517]/10 bg-white p-4 dark:border-white/10 dark:bg-[#0E0F11]">
                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={form.isUnder18}
                        onChange={(e) =>
                          setForm({ ...form, isUnder18: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-[#141517]/30 accent-[#141517] dark:accent-[#C6F932]"
                      />
                      <span className="text-sm font-semibold text-[#141517] dark:text-[#F5F7F2]">
                        The student is under 18
                      </span>
                    </label>

                    <AnimatePresence initial={false}>
                      {form.isUnder18 && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3.5">
                            <label htmlFor="guardianEmail" className={labelClass}>
                              Parent or Guardian&apos;s Email *
                            </label>
                            <input
                              id="guardianEmail"
                              type="email"
                              required={form.isUnder18}
                              placeholder="parent@example.com"
                              value={form.guardianEmail}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  guardianEmail: e.target.value,
                                })
                              }
                              className={inputBase}
                            />
                            {errors.guardianEmail && (
                              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                                {errors.guardianEmail}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Share your exact grade/class, topics you want to cover, and your learning goals."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className={inputBase}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-800 dark:text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <MagneticWrap className="w-full sm:w-auto" strength={0.15}>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#141517] px-6 py-3.5 text-sm font-bold text-[#C6F932] shadow-sm transition-colors hover:bg-[#272A30] disabled:cursor-not-allowed disabled:opacity-65 dark:bg-[#C6F932] dark:text-[#141517] dark:hover:bg-[#D4FA5E] sm:w-auto"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send message
                          </>
                        )}
                      </button>
                    </MagneticWrap>

                    <span className="inline-flex items-center gap-1.5 text-xs text-[#52565E] dark:text-[#A1A6B0]">
                      <ShieldCheck className="h-4 w-4 text-[#587A00] dark:text-[#C6F932]" />
                      {siteConfig.contactForm.replyNote}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Contact & Socials */}
          <div data-gsap="right" id="contact-socials" className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-[#141517]/10 bg-[#F8F9F7] p-6 sm:p-8 dark:border-white/10 dark:bg-[#16181C]">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#587A00] dark:text-[#C6F932]">
                <Clock className="h-3.5 w-3.5" />
                {siteConfig.brand.replyPromise}
              </p>

              <h3 className="mt-3 font-heading text-2xl font-bold text-[#141517] dark:text-[#F5F7F2]">
                Contact & Direct Message
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
                Reach out directly via email or WhatsApp.
              </p>

              <div className="mt-6 space-y-3">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={
                      social.id === "email" ? undefined : "noopener noreferrer"
                    }
                    className="group flex items-center justify-between rounded-xl border border-[#141517]/10 bg-white px-4 py-3.5 transition-colors hover:border-[#141517]/40 dark:border-white/10 dark:bg-[#0E0F11] dark:hover:border-[#C6F932]/60"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#141517] text-[#C6F932] dark:bg-[#C6F932] dark:text-[#141517]">
                        {social.id === "email" ? (
                          <Mail className="h-4 w-4" />
                        ) : (
                          <MessageCircle className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#141517] dark:text-[#F5F7F2]">
                          {social.label}
                        </p>
                        <p className="truncate text-xs text-[#52565E] dark:text-[#A1A6B0]">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#52565E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#141517] dark:text-[#A1A6B0] dark:group-hover:text-[#C6F932]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

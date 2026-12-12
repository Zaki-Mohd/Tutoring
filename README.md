# Zaki — Live 1-on-1 Tutoring Portfolio

A modern, animated, mobile-first tutoring portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **Resend**.

## Features

- **Centralized Content Config**: All copy, tutor cards, subjects, FAQs, pricing notes, and social links live in [`src/config/siteConfig.ts`](src/config/siteConfig.ts).
- **Light & Dark Mode**: Deep indigo, electric violet, and warm amber palette on off-white, with a persistent dark mode toggle.
- **Accessible Motion**: Hero text reveal, floating math/science symbols, scroll-triggered fades, 3D hover tilt cards, and animated "How it works" timeline — all respecting `prefers-reduced-motion`.
- **Interactive Subjects Filter**: Filter subjects across Elementary (K–5), Middle School (6–8), High School (9–12), and College & Any Class.
- **Contact Form with Resend**: Validates fields, includes spam protection (honeypot + submission timing check), and requires a parent/guardian email when the student is under 18.

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.local.example` to `.env.local` and add your Resend API key:
   ```bash
   RESEND_API_KEY=re_your_api_key_here
   # Optional: once you verify a domain in Resend
   # RESEND_FROM_EMAIL=Zaki Tutoring <hello@yourdomain.com>
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing Content

Update [`src/config/siteConfig.ts`](src/config/siteConfig.ts) to:
- Replace the `[Placeholder: ...]` tutor bios, credentials, and social handles (Discord, Reddit, X).
- Add or update subjects, grade bands, FAQs, or form options.

## Deploying on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add `RESEND_API_KEY` (and optionally `RESEND_FROM_EMAIL`) under **Project Settings → Environment Variables**.
4. Deploy.

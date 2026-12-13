import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { BUSINESS_INFO, ROUTES } from '../constants';
import { useSEO } from '../components/SEO';
import { StatsCounterBand } from '../components/StatsCounterBand';
import { WorkBrowserGrid } from '../components/WorkBrowserGrid';
import { PORTFOLIO_PROJECTS } from '../data/projectsData';

const HERO_SLIDES = [
  {
    line1: 'WE ARE BUILDERS',
    line2: 'WE DESIGN WEBSITES',
    line3: 'AND MORE.',
  },
  {
    line1: 'WE SHIP FAST',
    line2: 'WE BRING INQUIRIES',
    line3: 'THAT CONVERT.',
  },
];

const TICKER_ITEMS = [
  'COACHING INSTITUTES',
  'CLINICS & DOCTORS',
  'SMALL SHOPS IN DELHI',
  'WHATSAPP LEADS',
  '3–7 DAY DELIVERY',
  'FREE HOSTING FOREVER',
  'MOBILE-FIRST SPEED',
  'GOOGLE MAPS SEO',
];

const HOME_WORK_PROJECTS = [
  PORTFOLIO_PROJECTS[1], // RAJ SIR DELHI
  PORTFOLIO_PROJECTS[2], // TARA SIR ENGLISH
  PORTFOLIO_PROJECTS[7], // SKILL MENTOR ACADEMY
];

const FAQS = [
  {
    q: 'Do I have to pay monthly hosting or maintenance fees?',
    a: 'No. Hosting is 100% free forever. You only pay the one-time website fee (₹3,999–₹12,999) plus your own domain name (~₹500–₹800/year directly to the registrar).',
  },
  {
    q: 'How fast will my website actually go live?',
    a: 'Starter single-page sites launch in 3 days. Business multi-page sites launch in 5 to 7 days. You get a live preview link to review before we publish.',
  },
  {
    q: 'How does payment work?',
    a: 'Simple 50/50 split: 50% upfront to start your build, and the remaining 50% only after your website is ready and you have reviewed and approved it.',
  },
  {
    q: 'Do I need technical knowledge or photos ready?',
    a: 'Not at all. Just send your business details, services, and whatever photos you have on WhatsApp — I handle layout, copy cleanup, mobile setup, and launch.',
  },
];

const Home: React.FC = () => {
  const [heroSlide, setHeroSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: 'Divyansh Web Services | Websites for Small Businesses in Delhi',
    description:
      'Divyansh Web Services offers professional website design for small businesses in Delhi. Affordable websites for coaching centers, clinics, shops and showrooms. Call +91 93059 72687',
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  const currentHero = HERO_SLIDES[heroSlide];

  return (
    <div className="relative overflow-x-clip bg-dot-grid text-[#111111]">
      {/* =====================================================================
          1. HERO SECTION — Kinetic Editorial Collage (AI Jugaad Co inspired)
          ===================================================================== */}
      <section className="relative z-10 min-h-[calc(100vh-72px)] flex items-center px-5 sm:px-8 pt-10 md:pt-14 pb-16 md:pb-20 max-w-full overflow-x-clip">
        <div className="container mx-auto max-w-7xl relative w-full">
          {/* Playful Draggable Floating Sticker — Top Right (Orange) */}
          <motion.div
            drag
            dragSnapToOrigin
            whileHover={{ scale: 1.07, rotate: 11 }}
            whileTap={{ scale: 0.96, cursor: 'grabbing' }}
            className="hidden md:inline-flex items-center justify-center brutal-sticker bg-[#FF4D00] text-white px-7 py-3.5 text-sm lg:text-base rotate-[8deg] absolute top-0 right-2 lg:right-6 z-30 cursor-grab"
            title="Drag me!"
          >
            WEBSITES
          </motion.div>

          {/* Left-Aligned Massive 3-Line Editorial Headline */}
          <div className="relative max-w-5xl">
            {/* Playful Draggable Floating Stickers — Top Row */}
            <div className="flex flex-wrap items-center gap-3 mb-5 md:mb-6">
              <motion.span
                drag
                dragSnapToOrigin
                whileHover={{ scale: 1.08, rotate: -9 }}
                whileTap={{ scale: 0.96 }}
                className="brutal-sticker bg-[#FFC72C] text-[#111111] px-4 py-1.5 text-xs sm:text-sm -rotate-3 inline-flex items-center cursor-grab"
              >
                COACHING &amp; CLINICS
              </motion.span>
              <motion.span
                drag
                dragSnapToOrigin
                whileHover={{ scale: 1.08, rotate: 5 }}
                whileTap={{ scale: 0.96 }}
                className="brutal-sticker bg-[#111111] text-white px-4 py-1.5 text-xs sm:text-sm rotate-2 inline-flex items-center cursor-grab"
              >
                WHATSAPP LEADS
              </motion.span>
              <motion.span
                drag
                dragSnapToOrigin
                whileHover={{ scale: 1.08, rotate: -5 }}
                whileTap={{ scale: 0.96 }}
                className="md:hidden brutal-sticker bg-[#FF4D00] text-white px-4 py-1.5 text-xs rotate-2 inline-flex items-center cursor-grab"
              >
                WEBSITES
              </motion.span>
            </div>

            {/* Animated 3-Line Display Lockup (Solid Black / Hollow Outline / Solid Orange) */}
            <div className="min-h-[155px] sm:min-h-[225px] md:min-h-[290px] lg:min-h-[320px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={heroSlide}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="type-hero-mega tracking-tight select-none w-full"
                >
                  <span className="block text-[#111111]">{currentHero.line1}</span>
                  <span className="block text-stroke-ink my-1 sm:my-1.5">{currentHero.line2}</span>
                  <span className="block text-[#FF4D00]">{currentHero.line3}</span>
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Anti-Agency Direct Subtext */}
            <p className="type-lead max-w-xl mt-6 md:mt-8 mb-8 md:mb-10">
              Websites for coaching institutes, clinics, and small shops in Delhi — made for real WhatsApp inquiries, not for design awards.
            </p>

            {/* Dual Signature Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 max-w-md sm:max-w-none">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                className="brutal-btn-primary type-btn px-8 py-4 text-sm text-center"
              >
                Start a Project
              </a>
              <Link
                to={ROUTES.demos}
                className="brutal-btn-secondary type-btn px-8 py-4 text-sm text-center"
              >
                See Our Work
              </Link>
            </div>

            {/* Quiet Unboxed Proof Line */}
            <p className="font-body text-xs sm:text-sm font-bold text-[#4A4640] mt-7 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>8+ Real Delhi Clients</span>
              <span aria-hidden="true" className="text-[#FF4D00]">·</span>
              <span className="tabular-nums">Starting at ₹3,999</span>
              <span aria-hidden="true" className="text-[#FF4D00]">·</span>
              <span>Free Hosting Included</span>
            </p>
          </div>

          {/* Bottom-Right Interactive Circular Rotating Stamp Badge */}
          <div className="hidden lg:flex items-center justify-center absolute -bottom-2 right-4 z-20 select-none">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stampCirclePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#111111"
                  fontSize="10.2"
                  fontWeight="800"
                  letterSpacing="2.8"
                  className="font-body uppercase"
                >
                  <textPath href="#stampCirclePath" startOffset="0%">
                    DESIGN • BUILD • LAUNCH • GROW •
                  </textPath>
                </text>
              </svg>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                aria-label="Start a project on WhatsApp"
                className="absolute w-14 h-14 rounded-full bg-[#FF4D00] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center transition-transform hover:scale-110"
              >
                <svg
                  className="w-6 h-6 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
                </svg>
              </a>
              <span className="absolute -top-1 right-2 w-4 h-4 rounded-full bg-[#FFC72C] border-2 border-[#111111]" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. KINETIC HIGH-CONTRAST BLACK MARQUEE TICKER
          ===================================================================== */}
      <div className="w-full bg-[#111111] text-[#FAF6F0] border-y-2 border-[#111111] py-4 overflow-hidden select-none">
        <div className="animate-marquee-ticker items-center">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="font-display text-sm sm:text-base md:text-lg tracking-wide uppercase px-5 sm:px-7 whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#FF4D00] font-display text-lg" aria-hidden="true">
                ✳
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          3. "WHAT WE DO" — Three Things. Done Right. (No Pricing)
          ===================================================================== */}
      <section className="relative z-10 py-20 md:py-28 px-5 sm:px-8 bg-[#FAF6F0] border-b-2 border-[#111111]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div className="max-w-2xl">
              <p className="type-eyebrow mb-3">What We Do</p>
              <h2 className="type-section-title">
                Three Things.{' '}
                <span className="text-[#FF4D00]">Done Right.</span>
              </h2>
            </div>
            <p className="type-lead max-w-md">
              Focused craft across design, clean code, and memorable identity — everything a small business needs to stand out online.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
            {/* Pillar 01: Web Design (White Card) */}
            <div className="brutal-card brutal-card-hover rounded-[28px] p-7 md:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#FF4D00] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 28 16" fill="currentColor" aria-hidden="true">
                      <circle cx="8" cy="8" r="7" />
                      <path d="M16 1a7 7 0 0 1 0 14V1z" />
                      <path d="M22 1a7 7 0 0 1 0 14V1z" opacity="0.65" />
                    </svg>
                  </div>
                  <span className="font-display text-2xl text-[#FF4D00] tabular-nums leading-none">
                    01
                  </span>
                </div>

                <h3 className="type-card-title text-[#111111] mb-3">Web Design</h3>
                <p className="type-body mb-7">
                  Creating visually stunning and user-friendly websites is at the heart of what I do.
                </p>

                <ul className="divide-y-2 divide-[#111111]/15 border-t-2 border-[#111111]/15 mb-8">
                  {[
                    'Custom Tailored Design',
                    'Responsive Layouts',
                    'Mobile-First Experience',
                    'User-Friendly Navigation',
                  ].map((item) => (
                    <li key={item} className="py-3 font-body text-sm sm:text-[15px] font-bold text-[#111111]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent('Hi Divyansh, I would like to discuss Web Design requirements for my business.')}`}
                className="brutal-btn-primary type-btn w-full py-3.5 px-5 text-xs"
              >
                <span aria-hidden="true">↳</span>
                <span>Discuss Your Requirements</span>
              </a>
            </div>

            {/* Pillar 02: Development (Sunbeam Yellow Highlight Card) */}
            <div className="bg-[#FFC72C] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:-translate-y-1 transition-transform rounded-[28px] p-7 md:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#FAF6F0] flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#FFC72C]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                    </svg>
                  </div>
                  <span className="font-display text-2xl text-[#111111] tabular-nums leading-none">
                    02
                  </span>
                </div>

                <h3 className="type-card-title text-[#111111] mb-3">Development</h3>
                <p className="type-body text-[#111111] mb-7">
                  I bring your designs to life with clean, efficient, and high-performing code.
                </p>

                <ul className="divide-y-2 divide-[#111111]/20 border-t-2 border-[#111111]/20 mb-8">
                  {[
                    'HTML, CSS, & JS Expertise',
                    'Cross-Browser Compatibility',
                    'Faster Load Times',
                    'WordPress & Modern Web Development',
                  ].map((item) => (
                    <li key={item} className="py-3 font-body text-sm sm:text-[15px] font-bold text-[#111111]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent('Hi Divyansh, I would like to discuss Web Development requirements for my business.')}`}
                className="brutal-btn-primary type-btn w-full py-3.5 px-5 text-xs"
              >
                <span aria-hidden="true">↳</span>
                <span>Discuss Your Requirements</span>
              </a>
            </div>

            {/* Pillar 03: Brand Identity (Charcoal Inverted Card) */}
            <div className="bg-[#111111] text-[#FAF6F0] border-2 border-[#111111] shadow-[6px_6px_0px_#FF4D00] hover:-translate-y-1 transition-transform rounded-[28px] p-7 md:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF6F0] border-2 border-[#FAF6F0] flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#111111]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="3" y="8" width="3.5" height="8" rx="1.75" transform="rotate(10 4.75 12)" />
                      <rect x="8.5" y="4" width="3.5" height="16" rx="1.75" transform="rotate(10 10.25 12)" />
                      <rect x="14" y="5" width="3.5" height="14" rx="1.75" transform="rotate(10 15.75 12)" />
                      <rect x="19" y="9" width="3.5" height="6" rx="1.75" transform="rotate(10 20.75 12)" />
                    </svg>
                  </div>
                  <span className="font-display text-2xl text-[#FFC72C] tabular-nums leading-none">
                    03
                  </span>
                </div>

                <h3 className="type-card-title text-[#FAF6F0] mb-3">Brand Identity</h3>
                <p className="type-body text-[#D6CFC5] mb-7">
                  Building a strong brand identity is essential for standing out in a crowded market.
                </p>

                <ul className="divide-y-2 divide-white/15 border-t-2 border-white/15 mb-8">
                  {[
                    'Logo Design',
                    'Cohesive Color Palettes',
                    'Brand Guidelines',
                    'Consistent Visual Presence',
                  ].map((item) => (
                    <li key={item} className="py-3 font-body text-sm sm:text-[15px] font-bold text-[#FAF6F0]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent('Hi Divyansh, I would like to discuss Brand Identity requirements for my business.')}`}
                className="brutal-btn-orange type-btn w-full py-3.5 px-5 text-xs"
              >
                <span aria-hidden="true">↳</span>
                <span>Discuss Your Requirements</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WORK SHOWCASE — Dark Dotted-Grid Live Browser Cards
          ===================================================================== */}
      <WorkBrowserGrid
        projects={HOME_WORK_PROJECTS}
        eyebrow="Live Client Work"
        titlePrefix="Proof, Not"
        titleHighlight="Promises."
        subtitle="Tap any card to open a real live website we built for small businesses in Delhi."
        showFilters={false}
        showViewAllLink={true}
      />

      {/* =====================================================================
          COUNTER BAND — 25+ Happy Clients · 98% Satisfaction · 24H Response
          ===================================================================== */}
      <StatsCounterBand className="border-t-0" />

      {/* =====================================================================
          5. "WHY WORK WITH ME" — 3 Core Strengths
          ===================================================================== */}
      <section className="relative z-10 py-20 md:py-28 px-5 sm:px-8 bg-[#FAF6F0] border-b-2 border-[#111111]">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-12 md:mb-16">
            <p className="type-eyebrow mb-3">Why Us</p>
            <h2 className="type-section-title">
              Why Work{' '}
              <span className="text-[#FF4D00]">With Me.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
            {/* Card 1: Designed Around Your Business */}
            <div className="bg-[#111111] text-[#FAF6F0] border-2 border-[#111111] shadow-[6px_6px_0px_#FF4D00] hover:-translate-y-1 transition-transform rounded-[28px] p-7 md:p-9 flex flex-col">
              <div className="w-12 h-12 rounded-full bg-[#FAF6F0] border-2 border-[#111111] flex items-center justify-center mb-7 shrink-0">
                <svg className="w-6 h-6 text-[#FF4D00]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
                  <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
                  <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
                  <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
                </svg>
              </div>
              <h3 className="type-card-title text-[#FAF6F0] mb-3.5">
                Designed Around Your Business
              </h3>
              <p className="type-body text-[#D6CFC5]">
                Every business has a different story. I create website experiences tailored to your brand, audience, goals, and requirements.
              </p>
            </div>

            {/* Card 2: Experience That Puts Users First */}
            <div className="bg-[#111111] text-[#FAF6F0] border-2 border-[#111111] shadow-[6px_6px_0px_#FFC72C] hover:-translate-y-1 transition-transform rounded-[28px] p-7 md:p-9 flex flex-col">
              <div className="w-12 h-12 rounded-full bg-[#FAF6F0] border-2 border-[#111111] flex items-center justify-center mb-7 shrink-0">
                <svg className="w-6 h-6 text-[#FF4D00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="6.5" cy="6.5" r="2.25" fill="currentColor" stroke="none" />
                  <circle cx="17.5" cy="6.5" r="2.25" fill="currentColor" stroke="none" />
                  <circle cx="6.5" cy="17.5" r="2.25" fill="currentColor" stroke="none" />
                  <circle cx="17.5" cy="17.5" r="2.25" fill="currentColor" stroke="none" />
                  <path d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5" />
                </svg>
              </div>
              <h3 className="type-card-title text-[#FAF6F0] mb-3.5">
                Experience That Puts Users First
              </h3>
              <p className="type-body text-[#D6CFC5]">
                Clean layouts, intuitive navigation, and thoughtful design help visitors find what they need without confusion.
              </p>
            </div>

            {/* Card 3: Built for Every Screen */}
            <div className="bg-[#111111] text-[#FAF6F0] border-2 border-[#111111] shadow-[6px_6px_0px_#FF4D00] hover:-translate-y-1 transition-transform rounded-[28px] p-7 md:p-9 flex flex-col">
              <div className="w-12 h-12 rounded-full bg-[#FAF6F0] border-2 border-[#111111] flex items-center justify-center mb-7 shrink-0">
                <svg className="w-6 h-6 text-[#FF4D00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 4v16M5.1 8l13.8 8M18.9 8L5.1 16" />
                </svg>
              </div>
              <h3 className="type-card-title text-[#FAF6F0] mb-3.5">
                Built for Every Screen
              </h3>
              <p className="type-body text-[#D6CFC5]">
                Your website should work beautifully across desktops, tablets, and smartphones. I focus on responsive layouts and reliable functionality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. "FOUR QUICK STEPS." — Zero-Friction Workflow
          ===================================================================== */}
      <section className="relative z-10 py-20 md:py-28 px-5 sm:px-8 bg-dot-grid border-b-2 border-[#111111]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div className="max-w-2xl">
              <p className="type-eyebrow mb-3">How It Works</p>
              <h2 className="type-section-title">
                Four Quick Steps.{' '}
                <span className="text-[#FF4D00]">Zero Fluff.</span>
              </h2>
            </div>
            <p className="type-lead max-w-md">
              No endless discovery calls or 10-page questionnaires. Just send your details and watch your site go live.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {[
              {
                num: '01',
                badge: 'bg-[#FF4D00] text-white',
                title: 'We Talk',
                desc: 'Message me on WhatsApp with your business name, services, and goals.',
              },
              {
                num: '02',
                badge: 'bg-[#FFC72C] text-[#111111]',
                title: 'I Design',
                desc: 'I craft your complete mobile-first site with your photos and branding.',
              },
              {
                num: '03',
                badge: 'bg-[#111111] text-white',
                title: 'You Review',
                desc: 'I send a live preview link. Tell me any tweaks and I update fast.',
              },
              {
                num: '04',
                badge: 'bg-[#FF4D00] text-white',
                title: 'Goes Live',
                desc: 'Connected to your domain and ready to bring daily WhatsApp inquiries.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="brutal-card brutal-card-hover rounded-[24px] p-6 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`w-12 h-12 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center font-display text-lg tabular-nums mb-5 ${step.badge}`}
                  >
                    {step.num}
                  </span>
                  <h3 className="type-card-title text-[#111111] mb-2.5">{step.title}</h3>
                  <p className="type-body">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. TESTIMONIALS — Verified Delhi Business Owners
          ===================================================================== */}
      <section className="relative z-10 py-20 md:py-28 px-5 sm:px-8 bg-[#FAF6F0] border-b-2 border-[#111111]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
            <p className="type-eyebrow mb-3">Client Feedback</p>
            <h2 className="type-section-title mb-4">
              Trusted Across <span className="text-[#FF4D00]">Delhi.</span>
            </h2>
            <p className="type-lead">
              Real feedback from coaching founders and business owners who launched with Divyansh Web Services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            <TestimonialCard
              name="Raj Sir"
              role="Founder · Raj Sir Delhi"
              quote="Divyansh created an impressive and professional website for our institute in Delhi. Very prompt service and excellent support throughout."
              logo="https://i.ibb.co/W4KGCBss/IMG-20260717-WA0011.jpg"
            />
            <TestimonialCard
              name="Tara Sir"
              role="Founder · Tara Sir English Classes"
              quote="Our institute's website looks excellent on mobile and desktop. Students can easily view our courses and connect with us on WhatsApp."
              logo="https://i.ibb.co/9ks1hVSZ/IMG-20260724-WA0022.jpg"
            />
            <TestimonialCard
              name="Shivek Pandita"
              role="Founder · Skill Mentor Academy"
              quote="Working with Divyansh was easy. He was responsive to feedback and delivered a clean, modern website that represents our institute well."
              logo="https://i.ibb.co/PsLRqwSB/Black-White-Minimalist-Simple-Monogram-Typography-Logo.png"
            />
            <TestimonialCard
              name="Sumit"
              role="Founder · English Journey"
              quote="The website is simple, professional, and easy for our students to use. It clearly presents our courses and has made our online presence much stronger."
              logo="https://i.ibb.co/wZqWFYXH/images-3.jpg"
            />
            <TestimonialCard
              name="Ram"
              role="Owner · CCT Computer Education"
              quote="I appreciated how quickly changes were made whenever I requested them. The final website exceeded my expectations."
              logo="https://i.ibb.co/4wgG6WkM/a.png"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. INTERACTIVE FAQ — Straight Answers
          ===================================================================== */}
      <section className="relative z-10 py-20 md:py-24 px-5 sm:px-8 bg-dot-grid border-b-2 border-[#111111]">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="type-eyebrow mb-3">Quick Answers</p>
            <h2 className="type-section-title">
              Questions People <span className="text-[#FF4D00]">Actually Ask.</span>
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF6F0] transition-colors"
                  >
                    <span className="font-display text-base sm:text-lg text-[#111111] uppercase tracking-tight">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border-2 border-[#111111] flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen ? 'bg-[#FF4D00] text-white rotate-45' : 'bg-[#FFC72C] text-[#111111]'
                      }`}
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 border-t-2 border-[#111111]/10">
                          <p className="type-body text-[#2B2825]">{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FINAL CTA — High-Impact Sunbeam Yellow Banner
          ===================================================================== */}
      <section className="relative z-10 py-16 md:py-24 px-5 sm:px-8 bg-[#FAF6F0]">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-[#FFC72C] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] rounded-[32px] md:rounded-[40px] p-8 sm:p-12 md:p-16 text-center">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.16em] text-[#111111] mb-4">
              READY IN 3–7 DAYS · DELHI, INDIA
            </p>
            <h2 className="type-section-title text-[#111111] mb-5">
              Let&apos;s Build Something That{' '}
              <span className="text-[#FF4D00]">Moves Your Business Forward.</span>
            </h2>
            <p className="type-lead text-[#111111] mb-9 max-w-2xl mx-auto">
              Most small businesses in Delhi lose customers because they have no website or an outdated one. Let&apos;s fix that this week.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 w-full max-w-md sm:max-w-none mx-auto">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                className="brutal-btn-primary type-btn w-full sm:w-auto px-8 py-4 text-sm text-center"
              >
                Start a Project on WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="brutal-btn-secondary type-btn w-full sm:w-auto px-8 py-4 text-sm text-center"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const TestimonialCard = ({
  name,
  role,
  quote,
  logo,
}: {
  name: string;
  role: string;
  quote: string;
  logo?: string;
}) => {
  return (
    <div className="brutal-card brutal-card-hover p-7 rounded-[26px] flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex gap-1 text-[#FF4D00] text-lg leading-none" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <span className="font-body text-xs font-extrabold uppercase tracking-wider text-[#4A4640]">
            Verified Client
          </span>
        </div>

        <p className="type-body text-[#2B2825] mb-6">&ldquo;{quote}&rdquo;</p>
      </div>

      <div className="pt-4 border-t-2 border-[#111111]/15 flex items-center gap-3.5">
        {logo && (
          <div className="w-11 h-11 rounded-xl bg-white border-2 border-[#111111] overflow-hidden flex items-center justify-center p-1 shrink-0">
            <img
              src={logo}
              alt={`${name} logo`}
              className="max-w-full max-h-full object-contain rounded"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
        <div className="min-w-0">
          <h4 className="font-display text-[#111111] text-base uppercase tracking-tight leading-tight mb-0.5 truncate">
            {name}
          </h4>
          <p className="type-caption truncate">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

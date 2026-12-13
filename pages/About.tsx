import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { useSEO } from '../components/SEO';
import { StatsCounterBand } from '../components/StatsCounterBand';
import { useInquiryModal } from '../components/ProjectInquiryModal';

const About: React.FC = () => {
  const { openInquiryModal } = useInquiryModal();
  useSEO({
    title: 'About Divyansh Pandey | Delhi Web Designer',
    description:
      'Meet Divyansh Pandey, founder of Divyansh Web Services — an independent web designer and developer in Delhi helping small businesses build a strong online presence.',
  });

  return (
    <div className="pt-12 md:pt-16 pb-20 md:pb-32 bg-dot-grid text-[#111111] max-w-full overflow-x-clip">
      {/* =====================================================================
          HERO SPLIT — DP Monogram Block + "Hey! I am Divyansh" Intro
          ===================================================================== */}
      <section className="container mx-auto max-w-6xl px-5 sm:px-8 mb-16 md:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Bold Vermilion Orange "DP" Monogram Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="w-full max-w-[420px] aspect-[4/4.2] bg-[#FF4D00] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] rounded-[36px] flex items-center justify-center relative overflow-hidden select-none"
              aria-label="Divyansh Pandey Monogram DP"
            >
              <span className="font-display text-[8.5rem] sm:text-[10rem] md:text-[11rem] leading-none tracking-[-0.04em] text-[#BF3600] uppercase">
                DP
              </span>
            </div>
          </div>

          {/* Right Column: Founder Bio, Signature & Social Icons */}
          <div className="lg:col-span-7 text-left animate-fade-up">
            <p className="type-eyebrow mb-3">Founder · Divyansh Web Services</p>
            <h1 className="type-hero mb-6">
              Hey! I am <span className="text-[#FF4D00]">Divyansh</span>
            </h1>

            <div className="space-y-5 max-w-2xl mb-8">
              <p className="type-lead text-[#1F1D1A]">
                I&apos;m the founder of Divyansh Web Services, an independent web designer and developer passionate about building meaningful digital experiences. I started this journey with a simple belief: every business deserves a professional online presence, regardless of its size.
              </p>
              <p className="type-body text-[#2B2825] text-base md:text-[1.0625rem]">
                For me, a website isn&apos;t just about how it looks. It&apos;s about the impression it creates, the trust it builds, and the opportunities it can open.
              </p>
            </div>

            {/* Founder Signature */}
            <div className="mb-7">
              <img
                src="https://i.ibb.co/3m4Xzz6q/signature.png"
                alt="Signature of Divyansh Pandey"
                referrerPolicy="no-referrer"
                className="h-16 sm:h-20 w-auto object-contain select-none"
              />
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-3.5">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Connect on LinkedIn"
                className="w-12 h-12 rounded-full bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center text-[#111111] hover:bg-[#FFC72C] hover:-translate-y-0.5 transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow on Instagram"
                className="w-12 h-12 rounded-full bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center text-[#111111] hover:bg-[#FFC72C] hover:-translate-y-0.5 transition-all"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Animated Counter Band */}
      <div className="mb-16 md:mb-20">
        <StatsCounterBand />
      </div>

      {/* Guarantee & CTA */}
      <div className="container mx-auto max-w-4xl px-5 sm:px-8">
        <div className="space-y-10">
          <div className="brutal-card p-7 md:p-10 rounded-[30px] w-full">
            <p className="type-eyebrow mb-2">My Guarantee</p>
            <h2 className="type-card-title text-[#111111] mb-7">What I Promise You</h2>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <span className="font-display text-lg text-[#FF4D00] tabular-nums pt-0.5 shrink-0 min-w-[2.25rem]">
                  01
                </span>
                <p className="type-body text-[#2B2825]">
                  <strong className="text-[#111111] font-extrabold">Fast Delivery:</strong> Most websites are designed, reviewed, and live within 3 to 7 days.
                </p>
              </li>
              <li className="flex gap-4 items-start">
                <span className="font-display text-lg text-[#FF4D00] tabular-nums pt-0.5 shrink-0 min-w-[2.25rem]">
                  02
                </span>
                <p className="type-body text-[#2B2825]">
                  <strong className="text-[#111111] font-extrabold">Small Business Focus:</strong> Being based in Delhi means we can discuss your goals easily. I am not a distant agency — I work directly with small business owners and stay reachable.
                </p>
              </li>
              <li className="flex gap-4 items-start">
                <span className="font-display text-lg text-[#FF4D00] tabular-nums pt-0.5 shrink-0 min-w-[2.25rem]">
                  03
                </span>
                <p className="type-body text-[#2B2825]">
                  <strong className="text-[#111111] font-extrabold">Zero Tension:</strong> You do not need to know anything technical. Just share your business details and photos — I handle everything else.
                </p>
              </li>
            </ul>
          </div>

          <p className="type-body text-[#2B2825]">
            I do not disappear after delivery. Whenever you need an update or quick adjustment, I am available directly on WhatsApp.
          </p>

          <div className="bg-[#FFC72C] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] rounded-[32px] p-8 md:p-10">
            <p className="type-label mb-2">Get in Touch</p>
            <h2 className="type-section-title text-[#111111] mb-4">
              Let&apos;s Talk About Your Website.
            </h2>
            <p className="type-lead text-[#111111] mb-8">
              WhatsApp me or call directly — I reply within a few hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md sm:max-w-none">
              <button
                type="button"
                onClick={() => openInquiryModal()}
                className="brutal-btn-primary type-btn w-full sm:w-auto px-8 py-4 text-center cursor-pointer"
              >
                Start a Project
              </button>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                aria-label={`Call ${BUSINESS_INFO.phone}`}
                className="brutal-btn-secondary type-btn w-full sm:w-auto px-8 py-4 text-center"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
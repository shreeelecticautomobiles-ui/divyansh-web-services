import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, ROUTES } from '../constants';
import { useSEO } from '../components/SEO';

const Services: React.FC = () => {
  useSEO({
    title: 'Website Design, Development & Brand Identity Services in Delhi | Divyansh Web Services',
    description:
      'Web Design, Development, and Brand Identity services for coaching institutes, clinics, and small businesses in Delhi. Custom tailored design, fast code, and cohesive branding.',
  });

  return (
    <div className="pt-12 md:pt-16 pb-20 md:pb-32 px-5 sm:px-8 bg-dot-grid text-[#111111] max-w-full overflow-x-clip">
      <div className="container mx-auto max-w-7xl">
        {/* Consistent Page Header */}
        <div className="text-center mb-14 md:mb-20 animate-fade-up px-2 max-w-3xl mx-auto">
          <p className="type-eyebrow mb-3">What We Do</p>
          <h1 className="type-hero mb-5">
            Three Things. <span className="text-[#FF4D00]">Done Right.</span>
          </h1>
          <p className="type-lead max-w-2xl mx-auto">
            Focused craft across web design, clean development, and brand identity — built for small businesses across Delhi.
          </p>
        </div>

        {/* 3 Core Service Pillars (No Pricing) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 w-full items-stretch">
          {/* Pillar 01: Web Design (White Card) */}
          <div className="brutal-card brutal-card-hover rounded-[30px] p-7 md:p-9 flex flex-col justify-between">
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

              <h2 className="type-card-title text-[#111111] mb-3">Web Design</h2>
              <p className="type-body mb-7">
                Creating visually stunning and user-friendly websites is at the heart of what I do.
              </p>

              <ul className="divide-y-2 divide-[#111111]/15 border-t-2 border-[#111111]/15 mb-9">
                {[
                  'Custom Tailored Design',
                  'Responsive Layouts',
                  'Mobile-First Experience',
                  'User-Friendly Navigation',
                ].map((item) => (
                  <li key={item} className="py-3.5 font-body text-sm sm:text-[15px] font-bold text-[#111111]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                'Hi Divyansh, I would like to discuss Web Design requirements for my business.'
              )}`}
              className="brutal-btn-primary type-btn w-full py-4 px-5 text-xs"
            >
              <span aria-hidden="true">↳</span>
              <span>Discuss Your Requirements</span>
            </a>
          </div>

          {/* Pillar 02: Development (Sunbeam Yellow Highlight Card) */}
          <div className="bg-[#FFC72C] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] hover:-translate-y-1 transition-transform rounded-[30px] p-7 md:p-9 flex flex-col justify-between">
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

              <h2 className="type-card-title text-[#111111] mb-3">Development</h2>
              <p className="type-body text-[#111111] mb-7">
                I bring your designs to life with clean, efficient, and high-performing code.
              </p>

              <ul className="divide-y-2 divide-[#111111]/20 border-t-2 border-[#111111]/20 mb-9">
                {[
                  'HTML, CSS, & JS Expertise',
                  'Cross-Browser Compatibility',
                  'Faster Load Times',
                  'WordPress & Modern Web Development',
                ].map((item) => (
                  <li key={item} className="py-3.5 font-body text-sm sm:text-[15px] font-bold text-[#111111]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                'Hi Divyansh, I would like to discuss Web Development requirements for my business.'
              )}`}
              className="brutal-btn-primary type-btn w-full py-4 px-5 text-xs"
            >
              <span aria-hidden="true">↳</span>
              <span>Discuss Your Requirements</span>
            </a>
          </div>

          {/* Pillar 03: Brand Identity (Charcoal Inverted Card) */}
          <div className="bg-[#111111] text-[#FAF6F0] border-2 border-[#111111] shadow-[6px_6px_0px_#FF4D00] hover:-translate-y-1 transition-transform rounded-[30px] p-7 md:p-9 flex flex-col justify-between">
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

              <h2 className="type-card-title text-[#FAF6F0] mb-3">Brand Identity</h2>
              <p className="type-body text-[#D6CFC5] mb-7">
                Building a strong brand identity is essential for standing out in a crowded market.
              </p>

              <ul className="divide-y-2 divide-white/15 border-t-2 border-white/15 mb-9">
                {[
                  'Logo Design',
                  'Cohesive Color Palettes',
                  'Brand Guidelines',
                  'Consistent Visual Presence',
                ].map((item) => (
                  <li key={item} className="py-3.5 font-body text-sm sm:text-[15px] font-bold text-[#FAF6F0]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(
                'Hi Divyansh, I would like to discuss Brand Identity requirements for my business.'
              )}`}
              className="brutal-btn-orange type-btn w-full py-4 px-5 text-xs"
            >
              <span aria-hidden="true">↳</span>
              <span>Discuss Your Requirements</span>
            </a>
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div className="mt-16 md:mt-20 brutal-card rounded-[32px] p-8 sm:p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left max-w-xl">
            <p className="type-eyebrow mb-2">Not Sure Where to Start?</p>
            <h2 className="type-card-title text-[#111111] mb-2">
              Tell Me What Your Business Needs.
            </h2>
            <p className="type-body">
              Share your goals on WhatsApp or explore real websites I&apos;ve built across Delhi.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
              className="brutal-btn-primary type-btn px-7 py-3.5 text-xs text-center"
            >
              Chat on WhatsApp
            </a>
            <Link
              to={ROUTES.demos}
              className="brutal-btn-secondary type-btn px-7 py-3.5 text-xs text-center"
            >
              See Our Work →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;

import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { useSEO } from '../components/SEO';
import { InquiryFormSteps, useInquiryModal } from '../components/ProjectInquiryModal';

const Contact: React.FC = () => {
  const { openInquiryModal } = useInquiryModal();

  useSEO({
    title: 'Contact Divyansh Web Services | Get a Website in Delhi',
    description:
      'Get a free consultation for your small business website in Delhi. Call +91 93059 72687 or complete the quick 5-step contact form for coaching, clinics, or showrooms.',
  });

  return (
    <div className="pt-12 md:pt-16 pb-20 md:pb-32 px-5 sm:px-8 bg-dot-grid text-[#111111] max-w-full overflow-x-clip">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start w-full">
          {/* Left Column: Contact Headline & Direct Channels */}
          <div className="animate-fade-up text-left">
            <p className="type-eyebrow mb-3">Free Consultation</p>
            <h1 className="type-hero mb-6">
              Get Your Website <span className="text-[#FF4D00]">Started.</span>
            </h1>
            <p className="type-lead mb-8 md:mb-10 max-w-md">
              Answer 5 quick questions and your project brief goes straight to my inbox — or reach out directly on WhatsApp or phone.
            </p>

            <div className="mb-8">
              <button
                type="button"
                onClick={() => openInquiryModal()}
                className="brutal-btn-orange type-btn px-7 py-3.5 text-xs cursor-pointer"
              >
                Open Quick Contact Popup ↗
              </button>
            </div>

            <div className="space-y-6">
              <div className="brutal-card rounded-2xl p-5">
                <h2 className="type-label text-[#FF4D00] mb-1.5">Call Me</h2>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="font-display text-2xl md:text-3xl text-[#111111] hover:text-[#FF4D00] transition-colors tracking-tight tabular-nums block"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="brutal-card rounded-2xl p-5 bg-[#FFC72C]">
                <h2 className="type-label text-[#111111] mb-1.5">WhatsApp</h2>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                  className="font-display text-2xl md:text-3xl text-[#111111] hover:text-[#FF4D00] transition-colors tracking-tight block"
                >
                  WhatsApp Chat ↗
                </a>
              </div>

              <div className="brutal-card rounded-2xl p-5">
                <h2 className="type-label text-[#FF4D00] mb-1.5">Location</h2>
                <p className="font-display text-xl md:text-2xl text-[#111111] tracking-tight uppercase">
                  {BUSINESS_INFO.location}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 5-Step Guided Project Inquiry Form */}
          <div className="w-full mx-auto">
            <InquiryFormSteps embedded={true} />

            {/* Direct WhatsApp Action Button */}
            <div className="mt-5">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Hi%20Divyansh%2C%20I%20want%20a%20website%20for%20my%20business`}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn-secondary type-btn block w-full text-center py-3.5 px-6"
              >
                Or WhatsApp Me Directly →
              </a>
            </div>
          </div>
        </div>

        {/* Email Me & Find Me Two-Card Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-14 md:mt-20">
          {/* Card 1: EMAIL ME */}
          <div className="brutal-card brutal-card-hover rounded-[28px] p-9 sm:p-11 md:p-14 flex flex-col items-center justify-center text-center">
            <p className="type-label text-[#FF4D00] mb-4">EMAIL ME</p>
            <a
              href="mailto:hello@divyanshwebservices.in"
              className="font-body text-xl sm:text-2xl md:text-[1.7rem] font-bold text-[#111111] border-b-2 border-[#111111]/30 hover:border-[#FF4D00] hover:text-[#FF4D00] pb-1 transition-colors break-all"
            >
              hello@divyanshwebservices.in
            </a>
          </div>

          {/* Card 2: FIND ME */}
          <div className="brutal-card brutal-card-hover rounded-[28px] p-9 sm:p-11 md:p-14 flex flex-col items-center justify-center text-center">
            <p className="type-label text-[#FF4D00] mb-5">FIND ME</p>
            <div className="flex items-center justify-center gap-4">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Connect on LinkedIn"
                className="w-14 h-14 rounded-full bg-[#FF4D00] text-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center hover:bg-[#FFC72C] hover:text-[#111111] hover:-translate-y-0.5 transition-all"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow on Instagram"
                className="w-14 h-14 rounded-full bg-[#FF4D00] text-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center hover:bg-[#FFC72C] hover:text-[#111111] hover:-translate-y-0.5 transition-all"
              >
                <svg
                  className="w-6 h-6"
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
      </div>
    </div>
  );
};

export default Contact;
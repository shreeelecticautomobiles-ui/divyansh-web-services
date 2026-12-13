import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';
import { useSEO } from '../components/SEO';

const Contact: React.FC = () => {
  useSEO({
    title: 'Contact Divyansh Web Services | Get a Website in Delhi',
    description:
      'Get a free consultation for your small business website in Delhi. Call +91 93059 72687 or fill out the contact form for coaching, clinics, or showrooms.',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xyzabc123', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
      } else {
        setError('Something went wrong. Please try again or WhatsApp me directly.');
      }
    } catch (err) {
      setError('Failed to send. Please try again or WhatsApp me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <p className="type-lead mb-10 md:mb-12 max-w-md">
              Fill out the form or reach out directly on WhatsApp or phone. I reply within a few hours.
            </p>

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

          {/* Right Column: Project Inquiry Form */}
          <div className="brutal-card p-7 md:p-11 rounded-[32px] w-full mx-auto">
            <p className="type-eyebrow mb-2">Project Brief</p>
            <h2 className="type-card-title text-[#111111] mb-8">Tell Me About Your Business</h2>

            {isSubmitted ? (
              <div className="p-6 md:p-8 bg-[#FFC72C] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] rounded-2xl text-center text-[#111111] font-bold type-lead animate-fade-up">
                Thank you! I&apos;ll message you on WhatsApp within a few hours.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="type-label block">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your Full Name"
                    className="type-body w-full bg-[#FAF6F0] px-4 py-3.5 border-2 border-[#111111] rounded-xl text-[#111111] focus:bg-white focus:border-[#FF4D00] outline-none transition-colors placeholder:text-[#78716C]"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-whatsapp" className="type-label block">
                    Your WhatsApp Number
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    name="whatsapp_number"
                    required
                    placeholder="+91 98765 43210"
                    className="type-body tabular-nums w-full bg-[#FAF6F0] px-4 py-3.5 border-2 border-[#111111] rounded-xl text-[#111111] focus:bg-white focus:border-[#FF4D00] outline-none transition-colors placeholder:text-[#78716C]"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="type-label block">
                    Your Business &amp; Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    name="message"
                    required
                    placeholder="Example: I run a coaching institute in Delhi and need a 5-page website with WhatsApp button and course details."
                    className="type-body w-full bg-[#FAF6F0] px-4 py-3.5 border-2 border-[#111111] rounded-xl text-[#111111] focus:bg-white focus:border-[#FF4D00] outline-none transition-colors placeholder:text-[#78716C]"
                  ></textarea>
                </div>

                {error && <p className="type-caption text-[#FF4D00] font-bold">{error}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="brutal-btn-primary type-btn w-full py-4 px-6 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            )}

            {/* Direct WhatsApp Action Button */}
            <div className="mt-6 pt-6 border-t-2 border-[#111111]/15">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Hi%20Divyansh%2C%20I%20want%20a%20website%20for%20my%20business`}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn-orange type-btn block w-full text-center py-3.5 px-6"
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
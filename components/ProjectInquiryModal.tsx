import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../constants';

interface InquiryModalContextValue {
  isOpen: boolean;
  openInquiryModal: (prefillService?: string) => void;
  closeInquiryModal: () => void;
}

const InquiryModalContext = createContext<InquiryModalContextValue>({
  isOpen: false,
  openInquiryModal: () => {},
  closeInquiryModal: () => {},
});

export const useInquiryModal = () => useContext(InquiryModalContext);

const TOTAL_STEPS = 5;

const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'AE +971' },
  { code: '+61', label: 'AU +61' },
  { code: '+65', label: 'SG +65' },
];

const SERVICE_OPTIONS = [
  'Website',
  'Website Redesign',
  'Logo & Branding',
  'E-Commerce',
  'Landing Page',
  'SEO & Speed',
];

export interface InquiryFormData {
  name: string;
  countryCode: string;
  phone: string;
  services: string[];
  brandName: string;
  businessDetails: string;
  email: string;
  hasWebsite: 'Yes' | 'No' | '';
  websiteUrl: string;
}

const INITIAL_FORM_DATA: InquiryFormData = {
  name: '',
  countryCode: '+91',
  phone: '',
  services: [],
  brandName: '',
  businessDetails: '',
  email: '',
  hasWebsite: '',
  websiteUrl: '',
};

const countWords = (text: string) => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const sendInquiryEmail = async (data: InquiryFormData) => {
  const fullPhone = `${data.countryCode} ${data.phone.trim()}`;
  const servicesList = data.services.length > 0 ? data.services.join(', ') : 'Not specified';
  const websiteInfo =
    data.hasWebsite === 'Yes'
      ? data.websiteUrl.trim()
        ? `Yes — ${data.websiteUrl.trim()}`
        : 'Yes'
      : data.hasWebsite || 'Not specified';

  const payload = {
    Name: data.name.trim(),
    Phone: fullPhone,
    Services: servicesList,
    'Business / Brand Name': data.brandName.trim() || 'Not specified',
    'About Business': data.businessDetails.trim(),
    Email: data.email.trim(),
    'Already Has Website': websiteInfo,
    _subject: `New Project Inquiry from ${data.name.trim()}${data.brandName.trim() ? ` (${data.brandName.trim()})` : ''}`,
    _replyto: data.email.trim(),
    _cc: 'hello@divyanshwebservices.in',
    _template: 'table',
    _captcha: 'false',
  };

  const response = await fetch(`https://formsubmit.co/ajax/${BUSINESS_INFO.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Failed to send email');
  }

  return response.json();
};

export const buildWhatsAppSummaryUrl = (data: InquiryFormData) => {
  const lines = [
    `Hi Divyansh, I just submitted a project inquiry:`,
    `Name: ${data.name.trim()}`,
    `Phone: ${data.countryCode} ${data.phone.trim()}`,
    `Looking for: ${data.services.join(', ') || 'Website'}`,
    data.brandName.trim() ? `Brand: ${data.brandName.trim()}` : '',
    `About: ${data.businessDetails.trim()}`,
    `Email: ${data.email.trim()}`,
    data.hasWebsite
      ? `Existing Website: ${data.hasWebsite}${data.websiteUrl.trim() ? ` (${data.websiteUrl.trim()})` : ''}`
      : '',
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
};

interface InquiryFormStepsProps {
  initialService?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
  embedded?: boolean;
}

export const InquiryFormSteps: React.FC<InquiryFormStepsProps> = ({
  initialService,
  onClose,
  showCloseButton = false,
  embedded = false,
}) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<InquiryFormData>(() => ({
    ...INITIAL_FORM_DATA,
    services: initialService ? [initialService] : [],
  }));
  const [showHint, setShowHint] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) =>
        prev.services.includes(initialService)
          ? prev
          : { ...prev, services: [...prev.services, initialService] }
      );
    }
  }, [initialService]);

  useEffect(() => {
    if (!embedded && !isSubmitted) {
      const t = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 140);
      return () => window.clearTimeout(t);
    }
  }, [step, embedded, isSubmitted]);

  const wordCount = countWords(formData.businessDetails);

  const isStepValid = useCallback(
    (s: number) => {
      switch (s) {
        case 1:
          return formData.name.trim().length >= 2;
        case 2:
          return formData.phone.replace(/\D/g, '').length >= 7;
        case 3:
          return formData.services.length > 0;
        case 4:
          return formData.businessDetails.trim().length >= 5 && wordCount <= 120;
        case 5:
          return isValidEmail(formData.email) && formData.hasWebsite !== '';
        default:
          return false;
      }
    },
    [formData, wordCount]
  );

  const currentValid = isStepValid(step);

  const toggleService = (service: string) => {
    setShowHint(false);
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists ? prev.services.filter((s) => s !== service) : [...prev.services, service],
      };
    });
  };

  const handleNext = async () => {
    if (!currentValid) {
      setShowHint(true);
      return;
    }

    setShowHint(false);
    setSubmitError(null);

    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1);
      return;
    }

    setIsSubmitting(true);
    try {
      await sendInquiryEmail(formData);
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        'Could not send email right now. Please try again or tap WhatsApp below to send your details instantly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && step !== 4) {
      e.preventDefault();
      handleNext();
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setStep(1);
    setIsSubmitted(false);
    setSubmitError(null);
    setShowHint(false);
  };

  return (
    <div
      className={
        embedded
          ? 'relative w-full bg-[#FAF6F0] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] rounded-[28px] p-7 sm:p-10'
          : 'relative w-full max-w-[540px] bg-[#FAF6F0] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] rounded-[28px] p-7 sm:p-10 my-auto'
      }
    >
      {/* Top-Right Close Button (Modal mode) */}
      {showCloseButton && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact form"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 w-10 h-10 rounded-full border-2 border-[#111111] bg-[#FAF6F0] hover:bg-[#FFC72C] text-[#111111] flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-3 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-[#FFC72C] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center mx-auto mb-5">
            <svg
              className="w-8 h-8 text-[#111111]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>

          <p className="font-body text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF4D00] mb-2">
            INQUIRY SENT
          </p>
          <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#111111] mb-3">
            WE GOT IT, {formData.name.trim().split(' ')[0].toUpperCase()}!
          </h2>
          <p className="font-body text-sm sm:text-[15px] text-[#4A4640] max-w-md mx-auto mb-7 leading-relaxed">
            Your project brief has been emailed to Divyansh. Expect a personal reply on your email or WhatsApp within 24 hours.
          </p>

          <div className="flex flex-col gap-3">
            <a
              href={buildWhatsAppSummaryUrl(formData)}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-full bg-[#FF4D00] text-white border-2 border-[#111111] shadow-[0_5px_0px_#111111] hover:-translate-y-0.5 transition-all py-3.5 px-6 font-display text-sm uppercase tracking-wider text-center block"
            >
              Also Send on WhatsApp ↗
            </a>
            <button
              type="button"
              onClick={onClose ? onClose : handleReset}
              className="w-full rounded-full bg-white text-[#111111] border-2 border-[#111111] hover:bg-[#FFC72C] transition-colors py-3 px-6 font-body text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              {onClose ? 'Done' : 'Submit Another Inquiry'}
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Step Indicator Eyebrow */}
          <div className="flex items-center gap-3 mb-2 pr-12">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF4D00]">
              STEP {step} OF {TOTAL_STEPS}
            </p>
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setShowHint(false);
                  setSubmitError(null);
                  setStep((prev) => Math.max(1, prev - 1));
                }}
                className="font-body text-xs font-bold text-[#78716C] hover:text-[#111111] transition-colors cursor-pointer"
              >
                ← Back
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {/* STEP 1: NAME */}
              {step === 1 && (
                <div>
                  <h2 className="font-display text-2xl sm:text-[2rem] leading-[1.06] tracking-tight uppercase text-[#111111] pr-10">
                    WHAT SHOULD WE CALL YOU?
                  </h2>
                  <p className="font-body text-sm sm:text-[15px] text-[#78716C] mt-2 mb-6">
                    First name is plenty.
                  </p>

                  <input
                    ref={(el) => {
                      inputRef.current = el;
                    }}
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setShowHint(false);
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Your name"
                    autoComplete="given-name"
                    className="w-full bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl px-4 py-3.5 text-base font-medium text-[#111111] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] transition-shadow"
                  />
                  {showHint && !currentValid && (
                    <p className="font-body text-xs font-bold text-[#FF4D00] mt-2.5">
                      Please enter your name so we know who we&apos;re talking to.
                    </p>
                  )}
                </div>
              )}

              {/* STEP 2: PHONE NUMBER */}
              {step === 2 && (
                <div>
                  <h2 className="font-display text-2xl sm:text-[2rem] leading-[1.06] tracking-tight uppercase text-[#111111] pr-10">
                    YOUR PHONE NUMBER?
                  </h2>
                  <p className="font-body text-sm sm:text-[15px] text-[#78716C] mt-2 mb-6">
                    So we can reach you. We do not spam.
                  </p>

                  <div className="flex gap-3 items-stretch">
                    <div className="relative shrink-0">
                      <select
                        aria-label="Country code"
                        value={formData.countryCode}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, countryCode: e.target.value }))
                        }
                        className="h-full appearance-none bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl pl-3.5 pr-8 py-3.5 font-body text-sm sm:text-base font-bold text-[#111111] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] cursor-pointer"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.label} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <svg
                        className="w-4 h-4 text-[#111111] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>

                    <input
                      ref={(el) => {
                        inputRef.current = el;
                      }}
                      type="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setShowHint(false);
                        const cleaned = e.target.value.replace(/[^\d\s-]/g, '').slice(0, 15);
                        setFormData((prev) => ({ ...prev, phone: cleaned }));
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder="10 digits"
                      autoComplete="tel-national"
                      className="flex-1 min-w-0 bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl px-4 py-3.5 text-base font-medium tabular-nums text-[#111111] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] transition-shadow"
                    />
                  </div>
                  {showHint && !currentValid && (
                    <p className="font-body text-xs font-bold text-[#FF4D00] mt-2.5">
                      Please enter a valid phone or WhatsApp number.
                    </p>
                  )}
                </div>
              )}

              {/* STEP 3: SERVICES */}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-2xl sm:text-[2rem] leading-[1.06] tracking-tight uppercase text-[#111111] pr-10">
                    WHAT ARE YOU LOOKING FOR?
                  </h2>
                  <p className="font-body text-sm sm:text-[15px] text-[#78716C] mt-2 mb-6">
                    Pick as many as you like.
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = formData.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`rounded-full border-2 border-[#111111] px-5 py-2.5 font-body text-sm font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#111111] text-[#FAF6F0] shadow-[3px_3px_0px_#FF4D00] -translate-y-0.5'
                              : 'bg-[#FAF6F0] text-[#111111] hover:bg-[#FFC72C]'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                  {showHint && !currentValid && (
                    <p className="font-body text-xs font-bold text-[#FF4D00] mt-3">
                      Pick at least one option so we know how to help.
                    </p>
                  )}
                </div>
              )}

              {/* STEP 4: BUSINESS & BRAND */}
              {step === 4 && (
                <div>
                  <h2 className="font-display text-2xl sm:text-[2rem] leading-[1.06] tracking-tight uppercase text-[#111111] pr-10">
                    TELL US ABOUT YOUR BUSINESS
                  </h2>
                  <p className="font-body text-sm sm:text-[15px] text-[#78716C] mt-2 mb-5">
                    In short — what you do, and where you want to get to.
                  </p>

                  <div className="space-y-3.5">
                    <input
                      type="text"
                      value={formData.brandName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, brandName: e.target.value }))
                      }
                      placeholder="Brand / business name (e.g. Raj Coaching Delhi)"
                      className="w-full bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl px-4 py-3 text-sm sm:text-base font-medium text-[#111111] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] transition-shadow"
                    />

                    <div>
                      <textarea
                        ref={(el) => {
                          inputRef.current = el;
                        }}
                        rows={4}
                        value={formData.businessDetails}
                        onChange={(e) => {
                          setShowHint(false);
                          setFormData((prev) => ({ ...prev, businessDetails: e.target.value }));
                        }}
                        placeholder="e.g. We run a coaching institute in Delhi and want a modern website that brings more student inquiries on WhatsApp..."
                        className="w-full bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl px-4 py-3.5 text-sm sm:text-base font-medium text-[#111111] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] transition-shadow resize-y"
                      />
                      <div className="flex justify-end mt-1">
                        <span
                          className={`font-body text-xs tabular-nums ${
                            wordCount > 120 ? 'text-[#FF4D00] font-bold' : 'text-[#78716C]'
                          }`}
                        >
                          {wordCount} / 120 words
                        </span>
                      </div>
                    </div>
                  </div>

                  {showHint && !currentValid && (
                    <p className="font-body text-xs font-bold text-[#FF4D00] mt-2">
                      {wordCount > 120
                        ? 'Please keep your summary under 120 words.'
                        : 'For a faster reply, tell us briefly about your brand and what you need.'}
                    </p>
                  )}
                </div>
              )}

              {/* STEP 5: EMAIL & EXISTING WEBSITE */}
              {step === 5 && (
                <div>
                  <h2 className="font-display text-2xl sm:text-[2rem] leading-[1.06] tracking-tight uppercase text-[#111111] pr-10">
                    WHERE CAN WE REACH YOU?
                  </h2>
                  <p className="font-body text-sm sm:text-[15px] text-[#78716C] mt-2 mb-5">
                    Your email, and your website if you have one.
                  </p>

                  <input
                    ref={(el) => {
                      inputRef.current = el;
                    }}
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setShowHint(false);
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="yourname@gmail.com"
                    autoComplete="email"
                    className="w-full bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl px-4 py-3.5 text-base font-medium text-[#111111] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] transition-shadow"
                  />

                  <div className="mt-5">
                    <p className="font-body text-xs font-extrabold uppercase tracking-[0.12em] text-[#111111] mb-3">
                      DO YOU ALREADY HAVE A WEBSITE?
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {(['Yes', 'No'] as const).map((choice) => {
                        const active = formData.hasWebsite === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => {
                              setShowHint(false);
                              setFormData((prev) => ({
                                ...prev,
                                hasWebsite: choice,
                                websiteUrl: choice === 'No' ? '' : prev.websiteUrl,
                              }));
                            }}
                            className={`rounded-full border-2 border-[#111111] px-6 py-2 font-body text-sm font-bold transition-all cursor-pointer ${
                              active
                                ? 'bg-[#111111] text-[#FAF6F0] shadow-[3px_3px_0px_#FF4D00]'
                                : 'bg-[#FAF6F0] text-[#111111] hover:bg-[#FFC72C]'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>

                    {formData.hasWebsite === 'Yes' && (
                      <input
                        type="url"
                        value={formData.websiteUrl}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, websiteUrl: e.target.value }))
                        }
                        onKeyDown={handleKeyDown}
                        placeholder="https://yourwebsite.com (optional)"
                        className="mt-3.5 w-full bg-[#FAF6F0] border-2 border-[#111111] rounded-2xl px-4 py-3 text-sm font-medium text-[#111111] placeholder:text-[#A8A29E] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#FF4D00] transition-shadow"
                      />
                    )}
                  </div>

                  {showHint && !currentValid && (
                    <p className="font-body text-xs font-bold text-[#FF4D00] mt-3">
                      {!isValidEmail(formData.email)
                        ? 'Please enter a valid email address.'
                        : 'Please select Yes or No above.'}
                    </p>
                  )}

                  {submitError && (
                    <div className="mt-4 p-3.5 rounded-2xl bg-white border-2 border-[#FF4D00] text-left">
                      <p className="font-body text-xs font-bold text-[#FF4D00] mb-2">
                        {submitError}
                      </p>
                      <a
                        href={buildWhatsAppSummaryUrl(formData)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-body text-xs font-extrabold uppercase tracking-wider text-[#111111] underline hover:text-[#FF4D00]"
                      >
                        Send details via WhatsApp instead ↗
                      </a>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Primary Pill CTA Button (NEXT / SUBMIT) */}
          <div className="mt-6">
            <button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className={`w-full rounded-full py-4 px-6 font-display text-sm sm:text-base tracking-wider uppercase border-2 border-[#111111] transition-all ${
                currentValid && !isSubmitting
                  ? 'bg-[#FF4D00] text-white shadow-[0_5px_0px_#111111] hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer'
                  : 'bg-[#FF4D00]/65 text-white shadow-[0_4px_0px_#57534E] cursor-pointer'
              }`}
            >
              {isSubmitting
                ? 'SENDING...'
                : step === TOTAL_STEPS
                ? 'SUBMIT'
                : 'NEXT'}
            </button>
          </div>

          {/* Bottom Step Progress Dots (Exact AI Jugaad Co Pill Bar Style) */}
          <div
            className="flex items-center justify-center gap-2 mt-5"
            aria-label={`Step ${step} of ${TOTAL_STEPS}`}
          >
            {Array.from({ length: TOTAL_STEPS }, (_, idx) => {
              const dotStep = idx + 1;
              const isCurrent = dotStep === step;
              const isDone = dotStep < step;
              return (
                <button
                  key={dotStep}
                  type="button"
                  disabled={!isDone}
                  onClick={() => isDone && setStep(dotStep)}
                  aria-label={`Go to step ${dotStep}`}
                  className={`transition-all duration-200 rounded-full ${
                    isCurrent
                      ? 'w-8 h-2 bg-[#FF4D00] border-[1.5px] border-[#111111]'
                      : isDone
                      ? 'w-3 h-1.5 bg-[#111111] cursor-pointer hover:bg-[#FF4D00]'
                      : 'w-3 h-1.5 border-[1.5px] border-[#111111] bg-transparent cursor-default'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export const InquiryModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefillService, setPrefillService] = useState<string | undefined>(undefined);
  const [modalKey, setModalKey] = useState(0);

  const openInquiryModal = useCallback((service?: string) => {
    setPrefillService(service);
    setModalKey((k) => k + 1);
    setIsOpen(true);
  }, []);

  const closeInquiryModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeInquiryModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeInquiryModal]);

  return (
    <InquiryModalContext.Provider value={{ isOpen, openInquiryModal, closeInquiryModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeInquiryModal();
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Start a project inquiry"
            className="fixed inset-0 z-[10050] bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              key={modalKey}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[540px] my-auto"
            >
              <InquiryFormSteps
                initialService={prefillService}
                onClose={closeInquiryModal}
                showCloseButton={true}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </InquiryModalContext.Provider>
  );
};

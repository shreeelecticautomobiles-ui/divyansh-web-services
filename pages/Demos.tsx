import React from 'react';
import { useSEO } from '../components/SEO';
import { FadeIn } from '../components/motion/FadeIn';
import { Magnet } from '../components/motion/Magnet';
import { WorkBrowserGrid } from '../components/WorkBrowserGrid';
import { useInquiryModal } from '../components/ProjectInquiryModal';
import { PORTFOLIO_PROJECTS } from '../data/projectsData';
import { ArrowRight } from 'lucide-react';

const Demos: React.FC = () => {
  const { openInquiryModal } = useInquiryModal();
  useSEO({
    title: 'Our Work & Client Websites | Divyansh Web Services',
    description:
      'Every card is a real business we built — tap any website and judge us live. Websites for coaching centers, institutes, showrooms, and small shops in Delhi.',
  });

  return (
    <div className="relative pb-20 md:pb-32 max-w-full overflow-x-clip bg-dot-grid text-[#111111]">
      {/* Unified Dark Dotted-Grid Work Showcase */}
      <WorkBrowserGrid
        projects={PORTFOLIO_PROJECTS}
        eyebrow="OUR WORK"
        titlePrefix="PROOF, NOT"
        titleHighlight="PROMISES."
        subtitle="Every card is a real business we built - tap any website and judge us live."
        showFilters={true}
        isPageHero={true}
      />

      {/* Bottom CTA */}
      <div className="container mx-auto max-w-5xl px-5 sm:px-8 mt-16 md:mt-24">
        <FadeIn delay={0.15} y={24}>
          <div className="p-8 sm:p-12 md:p-16 bg-[#FFC72C] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] rounded-[32px] md:rounded-[40px] text-center relative">
            <span className="brutal-sticker bg-[#111111] text-white px-4 py-1.5 text-xs inline-block mb-5 -rotate-1">
              START YOUR BUILD
            </span>
            <h2 className="type-section-title text-[#111111] mb-4">
              Want a Website <span className="text-[#FF4D00]">Like These?</span>
            </h2>
            <p className="type-lead text-[#111111] mb-8 md:mb-10 max-w-xl mx-auto">
              Get a professional, mobile-friendly website launched fast for your small business in Delhi.
            </p>

            <div className="w-full max-w-md mx-auto flex justify-center">
              <Magnet padding={60} strength={3}>
                <button
                  type="button"
                  onClick={() => openInquiryModal('Website')}
                  className="brutal-btn-primary type-btn px-8 py-4 text-sm cursor-pointer"
                >
                  <span>Start Your Website Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Magnet>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Demos;

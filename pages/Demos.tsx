import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { useSEO } from '../components/SEO';
import { FadeIn } from '../components/motion/FadeIn';
import { Magnet } from '../components/motion/Magnet';
import { AnimatedText } from '../components/motion/AnimatedText';
import { Marquee } from '../components/motion/Marquee';
import { StickyStackingProjects } from '../components/motion/StickyStacking';
import { PORTFOLIO_PROJECTS } from '../data/projectsData';
import { Sparkles, ArrowRight, Globe } from 'lucide-react';

const Demos: React.FC = () => {
  useSEO({
    title: "Our Work & Client Websites | Divyansh Web Services",
    description: "Check out real client websites designed for coaching centers, institutes, showrooms, and local shops in Delhi. See why local businesses trust our work."
  });

  const demos = PORTFOLIO_PROJECTS;

  return (
    <div className="relative pt-6 md:pt-12 pb-16 md:pb-36 px-4 md:px-6 max-w-full overflow-x-clip bg-[#0c0c0c] text-white font-kanit">
      
      {/* Floating 3D Ambient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-96 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* Hero Header */}
        <FadeIn y={30} delay={0.1}>
          <div className="text-center mb-12 md:mb-16 px-2">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs md:text-sm font-bold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg shadow-blue-500/10">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span>Delhi Web Services Portfolio</span>
            </div>

            <h1 className="text-[clamp(3rem,11vw,7.5rem)] font-black tracking-tighter mb-4 leading-none uppercase hero-heading-blue font-kanit">
              OUR WORK<span className="text-blue-500">.</span>
            </h1>

            <div className="max-w-2xl mx-auto mb-6">
              <AnimatedText 
                text="8 real client websites delivered in Delhi. Additional designs shown as samples." 
                className="text-zinc-300 text-base sm:text-xl md:text-2xl font-semibold leading-relaxed"
              />
            </div>

            <p className="text-zinc-400 text-xs sm:text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Click on any project below to view the live website</span>
            </p>
          </div>
        </FadeIn>

        {/* Dual-Row Motion Marquee */}
        <FadeIn delay={0.25} y={20}>
          <Marquee items={demos} />
        </FadeIn>

        {/* All Portfolio Works in Sticky Stacking Motion Cards */}
        <div className="mt-8 md:mt-12 mb-16 md:mb-24">
          <StickyStackingProjects projects={demos} />
        </div>

        {/* Bottom CTA with Liquid Glass & Glow */}
        <FadeIn delay={0.3} y={40}>
          <div className="mt-20 md:mt-32 p-8 sm:p-12 md:p-20 liquid-glass border border-white/10 rounded-[32px] md:rounded-[56px] text-center relative overflow-hidden bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 shadow-2xl">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
            
            <h2 className="text-[clamp(2rem,7vw,4.5rem)] font-black text-white mb-6 tracking-tighter leading-none uppercase font-kanit">
              WANT A WEBSITE <br className="hidden md:block"/> LIKE THESE?
            </h2>
            <p className="text-base md:text-xl text-zinc-300 mb-8 md:mb-10 max-w-xl mx-auto font-medium leading-relaxed">
              Get a professional, mobile-friendly website deployed in just 48 hours for your local business.
            </p>
            
            <div className="w-full max-w-md mx-auto flex justify-center">
              <Magnet padding={60} strength={3}>
                <a 
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 md:py-5 bg-blue-600 text-white rounded-full font-black text-lg md:text-xl hover:bg-blue-500 transition-all duration-300 shadow-2xl shadow-blue-600/40 hover:scale-105 border border-blue-400"
                >
                  <span>Start Your Website Now</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Magnet>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
};

export default Demos;

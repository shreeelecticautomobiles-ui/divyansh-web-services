import React from 'react';

const HeroMockup: React.FC = () => {
  return (
    <div className="relative w-full flex flex-col items-center justify-center p-2 sm:p-4 select-none">
      <div className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl flex items-center justify-center group py-6">
        {/* Neo-Brutalist Showcase Card Frame */}
        <div className="w-full brutal-card rounded-[28px] p-3 sm:p-4 flex flex-col relative transition-transform duration-300 group-hover:-translate-y-1">
          {/* Top Browser Chrome Strip */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-[#111111]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF4D00] border border-[#111111]" />
              <span className="w-3 h-3 rounded-full bg-[#FFC72C] border border-[#111111]" />
              <span className="w-3 h-3 rounded-full bg-[#111111]" />
            </div>
            <span className="font-display text-[11px] uppercase tracking-wider text-[#111111]">
              DELIVERED DELHI CLIENTS
            </span>
          </div>

          {/* Inner Image Frame */}
          <div className="relative w-full rounded-[18px] overflow-hidden aspect-[16/10] border-2 border-[#111111] bg-[#111111]">
            <img
              src="https://i.ibb.co/gZTVPk9N/Gemini-Generated-Image-oje3iwoje3iwoje3.png"
              alt="Divyansh Web Services Delivered Client Websites"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Neo-Brutalist Floating Stat Sticker A: Speed */}
        <div className="absolute -top-2 -left-2 sm:-left-6 bg-[#FFC72C] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 z-30 -rotate-2">
          <div className="w-9 h-9 rounded-xl bg-[#111111] text-[#FFC72C] flex items-center justify-center shrink-0">
            <span className="font-display text-sm tabular-nums">99</span>
          </div>
          <div className="text-left shrink-0">
            <p className="font-body text-[10px] font-extrabold text-[#111111] uppercase tracking-wider leading-tight">
              Mobile Speed
            </p>
            <p className="font-display text-xs text-[#111111] uppercase leading-tight mt-0.5">
              Ultra Fast Load
            </p>
          </div>
        </div>

        {/* Neo-Brutalist Floating Stat Sticker B: Conversions */}
        <div className="absolute -bottom-2 -left-2 sm:-left-6 bg-[#111111] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#FF4D00] px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 z-30 rotate-1">
          <div className="w-9 h-9 rounded-xl bg-[#FF4D00] text-white flex items-center justify-center shrink-0">
            <span className="font-display text-xs tabular-nums">3.5x</span>
          </div>
          <div className="text-left shrink-0">
            <p className="font-body text-[10px] font-extrabold text-[#FFC72C] uppercase tracking-wider leading-tight">
              Conversions
            </p>
            <p className="font-display text-xs text-white uppercase leading-tight mt-0.5 tabular-nums">
              +350% Inquiries
            </p>
          </div>
        </div>

        {/* Neo-Brutalist Floating Stat Sticker C: Small Business SEO */}
        <div className="hidden sm:flex absolute -top-3 right-4 sm:-right-4 bg-[#FF4D00] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] py-2.5 px-4 rounded-2xl items-center gap-2 z-30 rotate-2">
          <div className="text-left shrink-0">
            <p className="font-body text-[10px] font-extrabold text-white/90 uppercase tracking-wider leading-tight">
              Small Business SEO
            </p>
            <p className="font-display text-xs text-white uppercase leading-tight mt-0.5">
              #1 On Google Maps
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroMockup;

import React from 'react';

const HeroMockup: React.FC = () => {
  return (
    <div className="relative w-full flex flex-col items-center justify-center p-2 sm:p-4 select-none">
      {/* Intense cyan and blue background glows behind the mockup */}
      <div className="absolute w-[95%] h-[95%] bg-blue-500/15 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse duration-[10000ms]"></div>
      <div className="absolute w-[70%] h-[70%] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none -z-10 animate-pulse duration-[6000ms] delay-1000"></div>

      {/* Main container with group states for responsive scale and hover depth */}
      <div className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl flex items-center justify-center group py-6">
        
        {/* =======================================================
            HIGH-FIDELITY DESIGN ASSET CONTAINER
           ======================================================= */}
        <div className="w-full bg-zinc-950/40 border border-white/10 rounded-3xl p-2 sm:p-3 shadow-[0_30px_100px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-700 group-hover:border-blue-500/40 group-hover:shadow-[0_40px_120px_rgba(59,130,246,0.2)] flex flex-col relative group-hover:scale-[1.02]">
          
          {/* Inner image container with sleek bezel */}
          <div className="relative w-full rounded-2xl overflow-hidden aspect-[16/10] bg-black">
            <img 
              src="https://i.ibb.co/gZTVPk9N/Gemini-Generated-Image-oje3iwoje3iwoje3.png"
              alt="Divyansh Web Services Premium Mockups"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
            />
            {/* Soft dark gradient vignette to tie it into our design system */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none"></div>
            
            {/* Live Indicator overlay */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2 z-20 shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 absolute left-[16px]"></span>
              <span className="text-[10px] font-black text-white tracking-widest uppercase">DELIVERED CLIENTS</span>
            </div>
          </div>
        </div>

        {/* =======================================================
            DYNAMIC FLOATING STATS BADGES (Micro-Cards)
           ======================================================= */}
        
        {/* Floating Badge A: Google Pagespeed Speed Score */}
        <div className="absolute -top-3 -left-4 sm:-left-10 bg-[#0c0c0c]/90 backdrop-blur-md border border-white/10 p-2.5 sm:p-3.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-2.5 z-40 animate-float">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <span className="text-emerald-400 font-black text-xs sm:text-sm tracking-tighter">99</span>
          </div>
          <div className="text-left shrink-0">
            <p className="text-[8px] sm:text-[9px] font-black text-zinc-500 uppercase tracking-widest">MOBILE SPEED</p>
            <p className="text-xs sm:text-sm font-black text-white tracking-tight">Ultra Fast Load</p>
          </div>
        </div>

        {/* Floating Badge B: High-Converting WhatsApp Leads Boost */}
        <div className="absolute bottom-10 -left-6 sm:-left-12 bg-[#0c0c0c]/90 backdrop-blur-md border border-green-500/20 p-2.5 sm:p-3.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-2.5 z-40 animate-float-delay">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center shrink-0 animate-pulse">
            <span className="text-lg sm:text-xl">📈</span>
          </div>
          <div className="text-left shrink-0">
            <p className="text-[8px] sm:text-[9px] font-black text-green-400 uppercase tracking-widest">CONVERSION RATIO</p>
            <p className="text-xs sm:text-sm font-black text-white tracking-tight">+350% Inquiries</p>
          </div>
        </div>

        {/* Floating Badge C: SEO Ranking badge */}
        <div className="absolute -top-6 right-8 sm:right-16 bg-[#0c0c0c]/90 backdrop-blur-md border border-blue-500/20 py-2 px-3 sm:px-4 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-2 z-40 select-none animate-float hover:scale-105 duration-300">
          <span className="text-base sm:text-lg">🏆</span>
          <div className="text-left shrink-0">
            <p className="text-[7px] sm:text-[8px] font-black text-blue-400 uppercase tracking-widest">LOCAL SEARCH RANK</p>
            <p className="text-[10px] sm:text-xs font-black text-white tracking-tight">#1 on Google Maps</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroMockup;

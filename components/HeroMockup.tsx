import React from 'react';

const HeroMockup: React.FC = () => {
  return (
    <div className="relative w-full flex flex-col items-center justify-center p-2 sm:p-4 select-none">
      {/* Intense cyan and blue background glows behind the mockups */}
      <div className="absolute w-[90%] h-[90%] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse duration-[10000ms]"></div>
      <div className="absolute w-[60%] h-[60%] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none -z-10 animate-pulse duration-[6000ms] delay-1000"></div>

      {/* Main container with group states for responsive scale and subtle 3D hover depth */}
      <div className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl flex items-center justify-center group py-6">
        
        {/* =======================================================
            1. DESKTOP BROWSER MOCKUP
           ======================================================= */}
        <div className="w-full bg-[#0d0d0d] border border-white/10 rounded-2xl md:rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-700 group-hover:border-blue-500/30 group-hover:shadow-[0_40px_120px_rgba(59,130,246,0.15)] flex flex-col relative">
          
          {/* Browser Window Header Bar */}
          <div className="bg-[#141414] border-b border-white/5 px-4 py-3 flex items-center gap-3">
            {/* Standard Mac-style dots */}
            <div className="flex gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 border border-red-500/10"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 border border-yellow-500/10"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 border border-green-500/10"></span>
            </div>
            
            {/* Address Bar showing client domain */}
            <div className="flex-1 bg-zinc-900/90 rounded-lg py-1 px-3 sm:px-6 text-[10px] sm:text-xs text-zinc-400 font-mono text-center flex items-center justify-center gap-1.5 border border-white/5 max-w-sm mx-auto">
              <span className="text-emerald-500 text-xs">🔒</span>
              <span className="truncate tracking-wider">cctcomputereducation.in</span>
            </div>
          </div>

          {/* Browser Render Canvas */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090909] flex flex-col">
            {/* Client services hero image background - Using professional workspace from Unsplash */}
            <img 
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1000"
              alt="CCT Computer Education Live Dashboard Mockup"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity filter saturate-50 transition-all duration-1000 group-hover:scale-105"
            />
            {/* Radial gradient overlay for deep dark cinematic contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-[#090909]/30 z-10"></div>

            {/* Simulated Live Website Navigation */}
            <div className="relative z-20 flex justify-between items-center px-4 sm:px-6 py-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="text-blue-500 text-lg">🎓</span>
                <span className="text-white font-black text-xs tracking-wider font-sans">CCT COMPUTER EDUCATION</span>
              </div>
              <div className="hidden sm:flex gap-4 text-[9px] font-bold text-zinc-400 tracking-wider">
                <span>COURSES</span>
                <span>FACULTY</span>
                <span>CAREER</span>
              </div>
              <span className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-black text-[8px] tracking-widest uppercase transition">
                ENROLL NOW
              </span>
            </div>

            {/* Simulated Website Hero Area */}
            <div className="relative z-20 flex-1 flex flex-col justify-center px-6 sm:px-10 py-4 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-3 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-blue-400 font-extrabold text-[8px] tracking-[0.2em] uppercase">ISO 9001:2015 CERTIFIED</span>
              </div>
              
              <h4 className="text-white text-lg sm:text-2xl md:text-3xl font-black tracking-tight leading-[1.1] mb-2 font-sans">
                Master IT & Software <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  With Delhi's Top Academy.
                </span>
              </h4>
              
              <p className="text-zinc-400 text-[10px] sm:text-xs leading-relaxed mb-4 max-w-sm font-medium">
                Learn ADCA, Tally Prime, Python, and Web Design. Get government-approved certificates and 100% job placement support.
              </p>

              {/* Conversion Optimized Call to Actions inside simulated site */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3 py-1.5 bg-[#25D366] text-black rounded-lg font-black text-[9px] uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                  <span>💬</span> WHATSAPP ENQUIRY
                </div>
                <div className="px-3 py-1.5 bg-zinc-800 text-white rounded-lg font-black text-[9px] uppercase tracking-wider border border-white/5">
                  CALL ACADEMY
                </div>
              </div>
            </div>

            {/* Live Stats footer within mockup */}
            <div className="relative z-20 border-t border-white/5 bg-black/40 backdrop-blur-sm px-6 py-2 flex items-center justify-between text-[8px] sm:text-[9px] font-bold text-zinc-500 tracking-wider">
              <span>📍 LAXMI NAGAR, DELHI NCR</span>
              <div className="flex gap-4">
                <span>⭐ RATED 4.9 ON GOOGLE</span>
                <span>✅ 100% JOBS PLACEMENT</span>
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            2. OVERLAPPING SMARTPHONE MOCKUP (Mobile View)
           ======================================================= */}
        <div className="absolute -bottom-8 -right-3 sm:-right-8 w-[130px] sm:w-[170px] aspect-[9/18] bg-[#090909] border-[4px] sm:border-[6px] border-zinc-800 rounded-[24px] sm:rounded-[32px] shadow-[0_30px_70px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-700 group-hover:-translate-y-4 group-hover:rotate-1 z-30 select-none hidden xs:block border-t-zinc-700/80">
          
          {/* Simulated Notch / Speaker */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-3.5 sm:h-4 w-20 sm:w-28 bg-zinc-800 rounded-b-xl z-40 flex items-center justify-center">
            <span className="w-10 sm:w-12 h-1 bg-zinc-900 rounded-full"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 ml-2"></span>
          </div>

          {/* Phone Screen Container */}
          <div className="relative w-full h-full pt-4 flex flex-col justify-between bg-[#060606]">
            {/* Mobile Background Tutor Portrait */}
            <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400"
              alt="Mobile Optimized Tutor View"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity saturate-50"
            />
            {/* Mobile gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/30 z-10"></div>

            {/* Phone Top Header Status */}
            <div className="relative z-20 px-3 py-1 flex justify-between items-center text-[7px] sm:text-[8px] font-black font-sans text-zinc-500 tracking-wider">
              <span>09:41</span>
              <div className="flex gap-1">
                <span>📶</span>
                <span>🔋</span>
              </div>
            </div>

            {/* Mobile Website UI Content */}
            <div className="relative z-20 px-3 sm:px-4 py-2 mt-auto">
              <span className="text-[7px] sm:text-[8px] font-black text-blue-500 tracking-widest uppercase">CCT EDUCATION</span>
              <h5 className="text-white text-[11px] sm:text-sm font-black tracking-tight leading-tight mt-0.5 mb-1.5">
                Delhi's Top Computer Classes <br/>On Your Phone
              </h5>
              
              {/* Star Rating Badge */}
              <div className="flex items-center gap-1 mb-3">
                <span className="text-[8px] sm:text-[9px]">⭐⭐⭐⭐⭐</span>
                <span className="text-zinc-400 text-[6px] sm:text-[7px] font-bold">5.0 RATED</span>
              </div>

              {/* Bouncing call-to-action WhatsApp Button on mobile mockup */}
              <div className="bg-[#25D366] text-black font-black text-[7px] sm:text-[9px] py-1.5 sm:py-2 px-2 rounded-lg sm:rounded-xl text-center flex items-center justify-center gap-1 shadow-lg animate-bounce duration-1000 mb-2 cursor-pointer">
                <span>💬</span> WHATSAPP ADMISSION HELPLINE
              </div>

              <div className="text-[6px] sm:text-[7px] text-zinc-400 font-bold text-center tracking-wide py-1 border-t border-white/5">
                📞 CALL: +91 93059 72687
              </div>
            </div>
          </div>
        </div>

        {/* =======================================================
            3. DYNAMIC FLOATING STATS BADGES (Micro-Cards)
           ======================================================= */}
        
        {/* Floating Badge A: Google Pagespeed Speed Score */}
        <div className="absolute -top-3 -left-4 sm:-left-10 bg-[#0c0c0c]/90 backdrop-blur-md border border-white/10 p-2 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-2.5 z-40 animate-float">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <span className="text-emerald-400 font-black text-xs sm:text-sm tracking-tighter">99</span>
          </div>
          <div className="text-left shrink-0">
            <p className="text-[8px] sm:text-[9px] font-black text-zinc-500 uppercase tracking-widest">MOBILE SPEED</p>
            <p className="text-xs sm:text-sm font-black text-white tracking-tight">Ultra Fast Load</p>
          </div>
        </div>

        {/* Floating Badge B: High-Converting WhatsApp Leads Boost */}
        <div className="absolute bottom-10 -left-6 sm:-left-12 bg-[#0c0c0c]/90 backdrop-blur-md border border-green-500/20 p-2 sm:p-3.5 rounded-xl sm:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-2.5 z-40 animate-float-delay">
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

import React, { useEffect, useState, useRef } from 'react';

interface MarqueeItem {
  title: string;
  url: string;
  image: string;
  tag: string;
  type: string;
}

interface MarqueeProps {
  items: MarqueeItem[];
}

export const Marquee: React.FC<MarqueeProps> = ({ items }) => {
  const [offset, setOffset] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollPos = window.scrollY - (rect.top + window.scrollY) + window.innerHeight;
      setOffset(scrollPos * 0.35);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const half = Math.ceil(items.length / 2);
  const row1 = [...items.slice(0, half), ...items.slice(0, half), ...items.slice(0, half)];
  const row2 = [...items.slice(half), ...items.slice(half), ...items.slice(half)];

  return (
    <div ref={sectionRef} className="w-full bg-[#0c0c0c] py-10 md:py-16 overflow-hidden relative border-y border-white/5 my-8">
      {/* Decorative ambient gradient edges */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#0c0c0c] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#0c0c0c] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Row 1: Moves RIGHT on scroll */}
      <div 
        className="flex gap-4 md:gap-6 mb-4 md:mb-6 transition-transform duration-100 ease-out"
        style={{
          transform: `translateX(${(offset % 1200) - 600}px)`,
          willChange: 'transform'
        }}
      >
        {row1.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group flex-shrink-0 relative w-[260px] sm:w-[320px] md:w-[380px] h-[170px] sm:h-[210px] md:h-[240px] rounded-2xl md:rounded-[28px] overflow-hidden border border-white/10 bg-zinc-900/80 backdrop-blur-md hover:border-blue-500/80 transition-all duration-300 shadow-xl"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.75] group-hover:brightness-100"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4 md:p-5 flex flex-col justify-end">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-0.5">{item.type}</span>
              <h4 className="text-base md:text-lg font-black text-white tracking-tight">{item.title}</h4>
              <span className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1 group-hover:text-blue-300 transition-colors">
                View Live Demo ↗
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Row 2: Moves LEFT on scroll */}
      <div 
        className="flex gap-4 md:gap-6 transition-transform duration-100 ease-out"
        style={{
          transform: `translateX(${-((offset % 1200) - 200)}px)`,
          willChange: 'transform'
        }}
      >
        {row2.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group flex-shrink-0 relative w-[260px] sm:w-[320px] md:w-[380px] h-[170px] sm:h-[210px] md:h-[240px] rounded-2xl md:rounded-[28px] overflow-hidden border border-white/10 bg-zinc-900/80 backdrop-blur-md hover:border-blue-500/80 transition-all duration-300 shadow-xl"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.75] group-hover:brightness-100"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4 md:p-5 flex flex-col justify-end">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-0.5">{item.type}</span>
              <h4 className="text-base md:text-lg font-black text-white tracking-tight">{item.title}</h4>
              <span className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1 group-hover:text-blue-300 transition-colors">
                View Live Demo ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

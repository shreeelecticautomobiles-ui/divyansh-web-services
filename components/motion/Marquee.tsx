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
    <div
      ref={sectionRef}
      className="w-full bg-[#FAF6F0] py-10 md:py-14 overflow-hidden relative border-y-2 border-[#111111] my-8"
    >
      {/* Cream Paper Edge Gradients */}
      <div className="absolute inset-y-0 left-0 w-14 md:w-28 bg-gradient-to-r from-[#FAF6F0] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-14 md:w-28 bg-gradient-to-l from-[#FAF6F0] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Moves RIGHT on scroll */}
      <div
        className="flex gap-4 md:gap-6 mb-5 md:mb-6 transition-transform duration-100 ease-out"
        style={{
          transform: `translateX(${(offset % 1200) - 600}px)`,
          willChange: 'transform',
        }}
      >
        {row1.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group flex-shrink-0 relative w-[260px] sm:w-[320px] md:w-[380px] h-[175px] sm:h-[210px] md:h-[240px] rounded-[22px] overflow-hidden border-2 border-[#111111] shadow-[5px_5px_0px_#111111] bg-white hover:-translate-y-1 transition-all duration-200"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/40 to-transparent p-4 md:p-5 flex flex-col justify-end">
              <span className="font-body text-[11px] font-extrabold text-[#FFC72C] uppercase tracking-[0.14em] mb-1">
                {item.type}
              </span>
              <h4 className="font-display text-base md:text-lg text-white uppercase tracking-tight leading-snug">
                {item.title}
              </h4>
              <span className="font-body text-xs font-bold text-[#FAF6F0] mt-1 flex items-center gap-1 group-hover:text-[#FF4D00] transition-colors">
                View Live Site ↗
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
          willChange: 'transform',
        }}
      >
        {row2.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group flex-shrink-0 relative w-[260px] sm:w-[320px] md:w-[380px] h-[175px] sm:h-[210px] md:h-[240px] rounded-[22px] overflow-hidden border-2 border-[#111111] shadow-[5px_5px_0px_#111111] bg-white hover:-translate-y-1 transition-all duration-200"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/40 to-transparent p-4 md:p-5 flex flex-col justify-end">
              <span className="font-body text-[11px] font-extrabold text-[#FFC72C] uppercase tracking-[0.14em] mb-1">
                {item.type}
              </span>
              <h4 className="font-display text-base md:text-lg text-white uppercase tracking-tight leading-snug">
                {item.title}
              </h4>
              <span className="font-body text-xs font-bold text-[#FAF6F0] mt-1 flex items-center gap-1 group-hover:text-[#FF4D00] transition-colors">
                View Live Site ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

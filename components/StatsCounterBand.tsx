import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 25, suffix: '+', label: 'HAPPY CLIENTS' },
  { target: 98, suffix: '%', label: 'CLIENT SATISFACTION' },
  { target: 24, suffix: 'H', label: 'RESPONSE TIME' },
];

const AnimatedNumber: React.FC<{ target: number; suffix: string; active: boolean }> = ({
  target,
  suffix,
  active,
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="font-display text-5xl sm:text-6xl md:text-[4.25rem] text-[#111111] leading-none tracking-tight tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

interface StatsCounterBandProps {
  className?: string;
}

export const StatsCounterBand: React.FC<StatsCounterBandProps> = ({ className = '' }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      ref={ref}
      aria-label="Key business metrics"
      className={`w-full bg-[#FFC72C] border-y-2 border-[#111111] relative z-10 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-[#111111]">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center text-center py-12 sm:py-16 md:py-20 px-6"
          >
            <AnimatedNumber target={stat.target} suffix={stat.suffix} active={isInView} />
            <p className="font-body text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#111111]/85 mt-3.5">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsCounterBand;

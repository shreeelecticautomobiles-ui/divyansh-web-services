import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { ProjectData, PORTFOLIO_PROJECTS } from '../../data/projectsData';

export type { ProjectData };

interface CardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  topOffset: number;
}

const StackingCard: React.FC<CardProps> = ({ project, index, totalCards, progress, topOffset }) => {
  const targetScale = Math.max(0.78, 1 - (totalCards - 1 - index) * 0.03);
  const rangeStart = (index * 0.95) / Math.max(1, totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  const col1Img1 = project.col1Img1 || project.images?.[0] || project.image;
  const col1Img2 = project.col1Img2 || project.images?.[1] || project.image;
  const col2Img = project.col2Img || project.images?.[2] || project.image;

  const isRealClient = project.tag?.includes('Real Client');

  return (
    <div
      className="h-[78vh] sm:h-[82vh] md:h-[84vh] max-h-[760px] flex items-center justify-center sticky w-full max-w-6xl mx-auto"
      style={{
        top: `calc(80px + ${topOffset}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, willChange: 'transform' }}
        className="relative w-full h-full rounded-[28px] sm:rounded-[34px] md:rounded-[40px] border-2 border-[#111111] bg-white p-4 sm:p-6 md:p-8 shadow-[6px_6px_0px_#111111] overflow-hidden flex flex-col justify-between"
      >
        {/* 1. TOP HEADER ROW (Remains visible as clean tab when stacked) */}
        <div className="h-[64px] sm:h-[74px] flex flex-row justify-between items-center gap-3 sm:gap-4 pb-3 sm:pb-4 border-b-2 border-[#111111] shrink-0">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            {/* Card Index Number */}
            <span className="font-display text-2xl sm:text-3xl md:text-4xl text-[#FF4D00] tabular-nums tracking-tight leading-none shrink-0">
              {project.number || (index < 9 ? `0${index + 1}` : index + 1)}
            </span>

            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <span className="font-body text-[11px] font-extrabold text-[#111111] uppercase tracking-[0.14em]">
                  {project.category || project.type}
                </span>
                {project.tag && (
                  <>
                    <span aria-hidden="true" className="text-[#FF4D00] font-bold">·</span>
                    <span
                      className={`hidden sm:inline font-body text-xs font-bold ${
                        isRealClient ? 'text-[#111111]' : 'text-[#57534E]'
                      }`}
                    >
                      {project.tag.replace(/^✅\s*/, '')}
                    </span>
                  </>
                )}
              </div>
              <h3 className="type-card-title text-[#111111] truncate">
                {project.title || project.name}
              </h3>
            </div>
          </div>

          {/* Live Project CTA Button */}
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="brutal-btn-primary type-btn group px-4 sm:px-5 py-2 sm:py-2.5 text-xs shrink-0"
          >
            <span>Live Project</span>
            <ArrowUpRight className="w-4 h-4 text-[#FFC72C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* 2. CONTENT GRID: Two-column visual grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 mt-3 sm:mt-4 flex-1 min-h-0 overflow-hidden">
          {/* Left Column (5 cols): 2 vertically stacked feature preview images */}
          <div className="hidden md:flex md:col-span-5 flex-col gap-3 h-full min-h-0">
            {/* Top Preview Image */}
            <div className="h-1/2 relative w-full rounded-[18px] sm:rounded-[22px] overflow-hidden border-2 border-[#111111] bg-[#111111] group">
              <img
                src={col1Img1}
                alt={`${project.title} Interface preview`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent flex items-end p-4">
                <span className="font-body text-xs font-extrabold uppercase tracking-wider text-white">
                  Responsive UI Design
                </span>
              </div>
            </div>

            {/* Bottom Preview Image */}
            <div className="h-1/2 relative w-full rounded-[18px] sm:rounded-[22px] overflow-hidden border-2 border-[#111111] bg-[#111111] group">
              <img
                src={col1Img2}
                alt={`${project.title} Feature preview`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent flex items-end p-4">
                <span className="font-body text-xs font-extrabold uppercase tracking-wider text-white">
                  Mobile &amp; UX Performance
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): 1 tall showcase image with interactive overlay */}
          <div className="col-span-1 md:col-span-7 h-full min-h-[200px] flex flex-col">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="relative block w-full h-full rounded-[18px] sm:rounded-[22px] overflow-hidden border-2 border-[#111111] bg-[#111111] group"
            >
              <img
                src={col2Img}
                alt={`${project.title} Full Showcase`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/40 to-transparent flex items-end p-5 sm:p-6">
                <div className="flex items-end justify-between gap-4 w-full">
                  <div className="min-w-0">
                    <span className="font-body text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#FFC72C] block mb-1">
                      Live Client Website
                    </span>
                    <p className="font-display text-white text-sm sm:text-base uppercase truncate">
                      {project.url.replace('https://', '').replace(/\/$/, '')}
                    </p>
                    <p className="hidden sm:block font-body text-xs font-medium text-[#E5E0D8] mt-1 line-clamp-1">
                      {project.description}
                    </p>
                  </div>
                  <span className="brutal-btn-orange type-btn px-4 py-2 text-xs shrink-0">
                    <span>Visit</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface StickyStackingProjectsProps {
  projects?: ProjectData[];
  title?: string;
  subtitle?: string;
  badge?: string;
  showFilters?: boolean;
}

export const StickyStackingProjects: React.FC<StickyStackingProjectsProps> = ({
  projects: initialProjects,
  title = 'Featured Projects',
  subtitle = 'Scroll down to explore interactive client websites delivered across Delhi.',
  badge = 'Portfolio Showcase',
  showFilters = true,
}) => {
  const allProjects = initialProjects && initialProjects.length > 0 ? initialProjects : PORTFOLIO_PROJECTS;
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const categories = [
    { key: 'ALL', label: 'All Projects', count: allProjects.length },
    { key: 'FINANCE', label: 'Finance', count: allProjects.filter((p) => (p.category || p.type) === 'FINANCE').length },
    { key: 'EDUCATION', label: 'Education', count: allProjects.filter((p) => (p.category || p.type) === 'EDUCATION').length },
    { key: 'HEALTHCARE', label: 'Healthcare', count: allProjects.filter((p) => (p.category || p.type) === 'HEALTHCARE').length },
    {
      key: 'COMMERCIAL',
      label: 'Commercial',
      count: allProjects.filter((p) => (p.category || p.type) === 'COMMERCIAL' || (p.category || p.type) === 'AUTOMOBILES').length,
    },
  ].filter((c) => c.count > 0 || c.key === 'ALL');

  const filteredProjects =
    selectedCategory === 'ALL'
      ? allProjects
      : allProjects.filter((p) => {
          const cat = p.category || p.type;
          if (selectedCategory === 'COMMERCIAL') {
            return cat === 'COMMERCIAL' || cat === 'AUTOMOBILES';
          }
          return cat === selectedCategory;
        });

  const totalCount = filteredProjects.length;
  const maxStackHeight = 280;
  const stepOffset =
    totalCount > 1
      ? Math.min(54, Math.max(28, Math.floor(maxStackHeight / (totalCount - 1))))
      : 0;

  return (
    <section
      ref={containerRef}
      className="bg-dot-grid pt-16 sm:pt-20 pb-28 px-4 sm:px-6 relative z-10 overflow-x-clip border-t-2 border-[#111111]"
    >
      {/* Header Info */}
      <div className="text-center mb-10 sm:mb-14 max-w-3xl mx-auto px-2">
        {badge && <p className="type-eyebrow mb-3">{badge}</p>}

        <h2 className="type-section-title mb-4">
          {title}
          <span className="text-[#FF4D00]">.</span>
        </h2>
        <p className="type-lead max-w-2xl mx-auto">{subtitle}</p>

        {/* Interactive Category Filter Buttons */}
        {showFilters && categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`font-body px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-150 whitespace-nowrap cursor-pointer tabular-nums border-2 border-[#111111] ${
                  selectedCategory === cat.key
                    ? 'bg-[#111111] text-white shadow-[3px_3px_0px_#FF4D00]'
                    : 'bg-white text-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFC72C]'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sticky Cards Stacking Deck */}
      <div className="relative flex flex-col items-center w-full max-w-6xl mx-auto">
        {filteredProjects.map((project, index) => (
          <StackingCard
            key={`${project.id || project.title}-${selectedCategory}-${index}`}
            project={project}
            index={index}
            totalCards={filteredProjects.length}
            progress={scrollYProgress}
            topOffset={index * stepOffset}
          />
        ))}
      </div>
    </section>
  );
};

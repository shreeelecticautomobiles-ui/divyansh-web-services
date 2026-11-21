import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { ExternalLink, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react';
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
  // Calculate scale reduction for earlier cards as new cards overlap them
  // Earlier cards scale down progressively so the stack has visual depth
  const targetScale = Math.max(0.78, 1 - (totalCards - 1 - index) * 0.035);
  const rangeStart = (index * 0.95) / Math.max(1, totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  // Images for the 2-column layout
  const col1Img1 = project.col1Img1 || project.images?.[0] || project.image;
  const col1Img2 = project.col1Img2 || project.images?.[1] || project.image;
  const col2Img = project.col2Img || project.images?.[2] || project.image;

  return (
    <div
      className="h-[78vh] sm:h-[82vh] md:h-[84vh] max-h-[760px] flex items-center justify-center sticky w-full max-w-6xl mx-auto"
      style={{
        top: `calc(72px + ${topOffset}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, willChange: 'transform' }}
        className="relative w-full h-full rounded-[28px] sm:rounded-[40px] md:rounded-[50px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_-20px_50px_rgba(0,0,0,0.95)] overflow-hidden font-kanit flex flex-col justify-between hover:border-blue-400 transition-colors duration-300"
      >
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* 1. TOP HEADER ROW (Remains visible as tab when stacked) */}
        <div className="h-[62px] sm:h-[72px] flex flex-row justify-between items-center gap-2 sm:gap-4 pb-3 sm:pb-4 border-b border-[#D7E2EA]/20 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            {/* Card Index Number */}
            <span className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tighter leading-none shrink-0 font-kanit">
              {project.number || (index < 9 ? `0${index + 1}` : index + 1)}
            </span>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 flex-wrap">
                <span className="text-[9px] sm:text-[11px] font-black tracking-[0.15em] uppercase text-blue-400 bg-blue-500/10 px-2 sm:px-2.5 py-0.5 rounded-full border border-blue-500/20 shrink-0">
                  {project.category || project.type}
                </span>
                {project.tag && (
                  <span className={`hidden xs:inline-flex text-[9px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full items-center gap-1 shrink-0 ${
                    project.tag.includes('Real Client')
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-zinc-800/80 text-zinc-300 border border-white/10'
                  }`}>
                    {project.tag.includes('Real Client') && <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400" />}
                    <span>{project.tag}</span>
                  </span>
                )}
              </div>
              <h3 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#D7E2EA] uppercase tracking-tight truncate leading-tight">
                {project.title || project.name}
              </h3>
            </div>
          </div>

          {/* LIVE PROJECT Pill Button */}
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C] text-[#D7E2EA] hover:bg-white/15 px-3 sm:px-5 py-1 sm:py-2 text-[11px] sm:text-xs md:text-sm font-black uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shrink-0"
          >
            <span>Live Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* 2. CONTENT GRID: Two-column visual grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 mt-3 sm:mt-4 flex-1 min-h-0 overflow-hidden">
          
          {/* Left Column (5 cols): 2 vertically stacked feature preview images */}
          <div className="hidden md:flex md:col-span-5 flex-col gap-3 h-full min-h-0">
            {/* Top Preview Image */}
            <div className="h-1/2 relative w-full rounded-[18px] sm:rounded-[24px] overflow-hidden border border-white/10 bg-zinc-900 group">
              <img
                src={col1Img1}
                alt={`${project.title} Interface preview`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-90 group-hover:brightness-100"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-[10px] sm:text-[11px] font-bold text-white uppercase tracking-wider">
                  Responsive UI Design
                </span>
              </div>
            </div>

            {/* Bottom Preview Image */}
            <div className="h-1/2 relative w-full rounded-[18px] sm:rounded-[24px] overflow-hidden border border-white/10 bg-zinc-900 group">
              <img
                src={col1Img2}
                alt={`${project.title} Feature preview`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-90 group-hover:brightness-100"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-[10px] sm:text-[11px] font-bold text-white uppercase tracking-wider">
                  Mobile & UX Performance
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
              className="relative block w-full h-full rounded-[18px] sm:rounded-[24px] overflow-hidden border border-white/10 bg-zinc-900 group"
            >
              <img
                src={col2Img}
                alt={`${project.title} Full Showcase`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-95 group-hover:brightness-100"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent flex items-end p-4 sm:p-6">
                <div className="flex items-center justify-between w-full">
                  <div className="min-w-0 pr-3">
                    <span className="text-[10px] sm:text-xs font-black text-blue-400 uppercase tracking-widest block mb-0.5">
                      Live Client Website
                    </span>
                    <p className="text-white font-bold text-xs sm:text-sm truncate">
                      {project.url.replace('https://', '').replace(/\/$/, '')}
                    </p>
                    <p className="hidden sm:block text-zinc-400 text-xs mt-1 line-clamp-1">
                      {project.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3.5 py-1.5 sm:px-4 sm:py-2 bg-blue-600 text-white font-black text-xs sm:text-sm rounded-full transition-all duration-300 transform group-hover:scale-105 shadow-xl shadow-blue-600/40 shrink-0">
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
  title = "PROJECTS",
  subtitle = "Scroll down to explore interactive client project decks",
  badge = "Delhi Web Services Portfolio",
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
    { key: 'FINANCE', label: 'Finance', count: allProjects.filter(p => (p.category || p.type) === 'FINANCE').length },
    { key: 'EDUCATION', label: 'Education', count: allProjects.filter(p => (p.category || p.type) === 'EDUCATION').length },
    { key: 'HEALTHCARE', label: 'Healthcare', count: allProjects.filter(p => (p.category || p.type) === 'HEALTHCARE').length },
    { key: 'COMMERCIAL', label: 'Commercial', count: allProjects.filter(p => (p.category || p.type) === 'COMMERCIAL' || (p.category || p.type) === 'AUTOMOBILES').length },
  ].filter(c => c.count > 0 || c.key === 'ALL');

  const filteredProjects = selectedCategory === 'ALL'
    ? allProjects
    : allProjects.filter(p => {
        const cat = p.category || p.type;
        if (selectedCategory === 'COMMERCIAL') {
          return cat === 'COMMERCIAL' || cat === 'AUTOMOBILES';
        }
        return cat === selectedCategory;
      });

  // Calculate header tab offset so each card's header is visible when stacked
  // Header height is ~64px-68px; offset is sized so cards comfortably stack within viewport
  const totalCount = filteredProjects.length;
  // Maximum total stack offset to prevent cards from being pushed off-screen
  const maxStackHeight = 300;
  const stepOffset = totalCount > 1 
    ? Math.min(62, Math.max(34, Math.floor(maxStackHeight / (totalCount - 1))))
    : 0;

  return (
    <section
      ref={containerRef}
      className="bg-[#0C0C0C] rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] pt-12 sm:pt-16 pb-28 px-3 sm:px-6 relative z-10 overflow-x-clip"
    >
      {/* Header Info */}
      <div className="text-center mb-8 sm:mb-12 max-w-3xl mx-auto px-4">
        {badge && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md shadow-lg shadow-blue-500/10">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>{badge}</span>
          </div>
        )}

        <h2 className="text-[clamp(2.4rem,8vw,5.5rem)] font-black uppercase tracking-tight hero-heading font-kanit leading-none">
          {title}<span className="text-blue-500">.</span>
        </h2>
        <p className="text-zinc-400 text-xs sm:text-sm font-bold uppercase tracking-widest mt-3">
          {subtitle}
        </p>

        {/* Category Filter Pills */}
        {showFilters && categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat.key
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105 border border-blue-400'
                    : 'bg-zinc-900/80 text-zinc-400 border border-white/10 hover:border-white/30 hover:text-white'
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

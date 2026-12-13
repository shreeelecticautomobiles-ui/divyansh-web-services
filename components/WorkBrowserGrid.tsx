import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck, ChevronLeft, MoreHorizontal } from 'lucide-react';
import { PORTFOLIO_PROJECTS, ProjectData } from '../data/projectsData';
import { ROUTES } from '../constants';

const CLIENT_LOGOS: Record<string, string> = {
  'RAJ SIR DELHI': 'https://i.ibb.co/W4KGCBss/IMG-20260717-WA0011.jpg',
  'TARA SIR ENGLISH': 'https://i.ibb.co/9ks1hVSZ/IMG-20260724-WA0022.jpg',
  'SKILL MENTOR ACADEMY':
    'https://i.ibb.co/PsLRqwSB/Black-White-Minimalist-Simple-Monogram-Typography-Logo.png',
  'ENGLISH JOURNEY': 'https://i.ibb.co/wZqWFYXH/images-3.jpg',
  'CCT COMPUTER EDUCATION': 'https://i.ibb.co/4wgG6WkM/a.png',
};

const getCleanDomain = (url: string) =>
  url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');

const getMonogram = (title: string) => {
  const words = title.trim().split(/\s+/);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return title.slice(0, 2).toUpperCase();
};

const toTitleCase = (str: string) =>
  str
    .toLowerCase()
    .split(' ')
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ');

interface WorkBrowserGridProps {
  projects?: ProjectData[];
  eyebrow?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  subtitle?: string;
  showFilters?: boolean;
  showViewAllLink?: boolean;
  maxItems?: number;
  isPageHero?: boolean;
}

export const WorkBrowserGrid: React.FC<WorkBrowserGridProps> = ({
  projects: initialProjects,
  eyebrow = 'Selected Work',
  titlePrefix = 'Live Websites,',
  titleHighlight = 'Real Results.',
  subtitle = 'Tap any card to open the live website directly in your browser.',
  showFilters = true,
  showViewAllLink = false,
  maxItems,
  isPageHero = false,
}) => {
  const allProjects =
    initialProjects && initialProjects.length > 0 ? initialProjects : PORTFOLIO_PROJECTS;
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = [
    { key: 'ALL', label: 'All Projects', count: allProjects.length },
    {
      key: 'REAL',
      label: 'Real Clients',
      count: allProjects.filter((p) => p.tag.includes('Real Client')).length,
    },
    {
      key: 'EDUCATION',
      label: 'Education',
      count: allProjects.filter((p) => (p.category || p.type) === 'EDUCATION').length,
    },
    {
      key: 'FINANCE',
      label: 'Finance',
      count: allProjects.filter((p) => (p.category || p.type) === 'FINANCE').length,
    },
    {
      key: 'HEALTHCARE',
      label: 'Healthcare',
      count: allProjects.filter((p) => (p.category || p.type) === 'HEALTHCARE').length,
    },
    {
      key: 'COMMERCIAL',
      label: 'Commercial',
      count: allProjects.filter(
        (p) => (p.category || p.type) === 'COMMERCIAL' || (p.category || p.type) === 'AUTOMOBILES'
      ).length,
    },
  ].filter((c) => c.count > 0 || c.key === 'ALL');

  const filtered =
    selectedCategory === 'ALL'
      ? allProjects
      : selectedCategory === 'REAL'
      ? allProjects.filter((p) => p.tag.includes('Real Client'))
      : allProjects.filter((p) => {
          const cat = p.category || p.type;
          if (selectedCategory === 'COMMERCIAL') {
            return cat === 'COMMERCIAL' || cat === 'AUTOMOBILES';
          }
          return cat === selectedCategory;
        });

  const visibleProjects = maxItems ? filtered.slice(0, maxItems) : filtered;

  return (
    <section
      className={`relative z-10 px-5 sm:px-8 bg-dark-dot-grid text-[#FAF6F0] border-b-2 border-[#111111] ${
        isPageHero ? 'pt-14 md:pt-20 pb-20 md:pb-28' : 'py-20 md:py-28 border-t-2'
      }`}
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="max-w-3xl">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.16em] text-[#FF4D00] mb-3">
              {eyebrow}
            </p>
            {isPageHero ? (
              <h1 className="type-hero text-[#FAF6F0] mb-4">
                {titlePrefix}{' '}
                <span className="text-[#FF4D00]">{titleHighlight}</span>
              </h1>
            ) : (
              <h2 className="type-section-title text-[#FAF6F0] mb-3">
                {titlePrefix}{' '}
                <span className="text-[#FF4D00]">{titleHighlight}</span>
              </h2>
            )}
            <p className="type-lead text-[#D6CFC5]">{subtitle}</p>
          </div>

          {showViewAllLink && (
            <Link
              to={ROUTES.demos}
              className="brutal-btn-orange type-btn px-6 py-3.5 text-xs self-start md:self-auto shrink-0"
            >
              <span>View All {PORTFOLIO_PROJECTS.length} Websites</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Category Filter Tabs */}
        {showFilters && categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`font-body px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-150 whitespace-nowrap cursor-pointer tabular-nums border-2 ${
                  selectedCategory === cat.key
                    ? 'bg-[#FF4D00] text-white border-[#FF4D00] shadow-[3px_3px_0px_#FFC72C]'
                    : 'bg-[#1A1A1A] text-[#D6CFC5] border-white/15 hover:border-[#FFC72C] hover:text-white'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        )}

        {/* 3-Column Dark Browser-Frame Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {visibleProjects.map((project) => {
            const domain = getCleanDomain(project.url);
            const handle = domain.split('.')[0];
            const logo = CLIENT_LOGOS[project.title];
            const isRealClient = project.tag.includes('Real Client');
            const displayTitle = toTitleCase(project.title);

            return (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[22px] bg-[#181818] border border-white/15 hover:border-[#FF4D00] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                {/* 1. Top Brand Profile Header Strip */}
                <div className="bg-[#0B0D12] px-4 sm:px-5 pt-3.5 pb-4 border-b-2 border-[#FF4D00]">
                  {/* Profile Mini Top Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3.5 text-white/85">
                    <ChevronLeft className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-body text-xs font-bold tracking-tight text-white truncate">
                        {handle}
                      </span>
                      {isRealClient && (
                        <BadgeCheck
                          className="w-3.5 h-3.5 text-[#3897F0] shrink-0"
                          aria-label="Verified real client"
                        />
                      )}
                    </div>
                    <MoreHorizontal className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                  </div>

                  {/* Avatar + Client Info Row */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#FF4D00] via-[#FFC72C] to-[#FF4D00] shrink-0">
                      <div className="w-full h-full rounded-full bg-[#111111] border-2 border-[#0B0D12] overflow-hidden flex items-center justify-center">
                        {logo ? (
                          <img
                            src={logo}
                            alt={`${displayTitle} logo`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover bg-white"
                          />
                        ) : (
                          <span className="font-display text-sm text-[#FFC72C]">
                            {getMonogram(project.title)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-body text-xs font-bold text-white truncate mb-2">
                        {toTitleCase(project.name)}
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-left">
                        <div>
                          <p className="font-body text-xs font-extrabold text-white leading-tight truncate">
                            {toTitleCase(project.type)}
                          </p>
                          <p className="font-body text-[10px] text-white/55 leading-tight mt-0.5">
                            industry
                          </p>
                        </div>
                        <div>
                          <p className="font-body text-xs font-extrabold text-white leading-tight">
                            {isRealClient ? 'Client' : 'Demo'}
                          </p>
                          <p className="font-body text-[10px] text-white/55 leading-tight mt-0.5">
                            project
                          </p>
                        </div>
                        <div>
                          <p className="font-body text-xs font-extrabold text-white leading-tight truncate">
                            {project.region || 'Delhi'}
                          </p>
                          <p className="font-body text-[10px] text-white/55 leading-tight mt-0.5">
                            region
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Client Title + LIVE Row */}
                <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg sm:text-[19px] text-white tracking-tight truncate">
                    {displayTitle}
                  </h3>
                  <span className="font-body text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#A8A29E] flex items-center gap-1.5 shrink-0">
                    <span className="text-[#FF4D00] text-[10px] leading-none" aria-hidden="true">
                      ●
                    </span>
                    LIVE
                  </span>
                </div>

                {/* 3. Mini Browser Frame Preview */}
                <div className="mx-4 mb-4 rounded-xl border border-white/15 bg-[#121212] overflow-hidden flex flex-col">
                  {/* Browser Top Chrome */}
                  <div className="bg-[#232323] px-3 py-2 flex items-center gap-3 border-b border-white/10">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="bg-[#333333] text-[#D4D4D8] font-mono text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-md truncate flex-1 text-center">
                      {domain}
                    </div>
                  </div>

                  {/* Viewport Screenshot */}
                  <div className="relative aspect-[16/11] bg-[#0B0B0B] overflow-hidden">
                    <img
                      src={project.col2Img || project.image}
                      alt={`${displayTitle} live website preview`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-3.5 pt-8">
                      <p className="font-body text-xs text-white/90 line-clamp-2 leading-snug">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 4. Bottom Full-Width VISIT WEBSITE Action Bar */}
                <div className="mt-auto bg-[#2B2B29] group-hover:bg-[#FF4D00] text-[#FAF6F0] border-t border-white/10 py-3.5 px-5 flex items-center justify-center gap-2 font-body text-xs font-extrabold uppercase tracking-[0.16em] transition-colors duration-200">
                  <span>VISIT WEBSITE</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkBrowserGrid;

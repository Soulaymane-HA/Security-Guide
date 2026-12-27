import React from 'react';
import { Search, Calculator } from 'lucide-react';
import { CompTiaShieldLogo } from './MockupIcons';
import { ObjectiveModule } from '../data/types';

interface CompTiaHeaderProps {
  objective: ObjectiveModule;
  isHome?: boolean;
  onOpenSearch: () => void;
  onOpenDrill: () => void;
  masteredCount: number;
  totalCount: number;
}

export const CompTiaHeader: React.FC<CompTiaHeaderProps> = ({
  objective,
  isHome = false,
  onOpenSearch,
  onOpenDrill,
  masteredCount,
  totalCount,
}) => {
  const formattedTitle = objective.title.match(/^OBJECTIVE\s+\d\.\d:/i)
    ? objective.title
    : `OBJECTIVE ${objective.code}: ${objective.title}`;

  return (
    <header className="relative z-20 w-full pt-2 pb-1 pl-[62px] pr-3 lg:pl-0 md:pr-6">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
        {/* Top-Left CompTIA Brand Header Block (exact mockup match) */}
        <div className="relative flex items-center shrink-0 -ml-3 md:-ml-6 select-none">
          <div className="flex flex-col">
            <div className="pl-5 md:pl-7 pb-1 flex items-baseline">
              <span
                className="text-[22px] font-extrabold tracking-tight leading-none"
                style={{ color: '#C8102E', fontFamily: 'Inter, sans-serif' }}
              >
                CompTIA
              </span>
              <span className="text-[18px] font-black leading-none" style={{ color: '#C8102E' }}>
                .
              </span>
            </div>

            <div
              className="pl-5 md:pl-7 pr-14 py-2 text-white shadow-sm min-w-[215px]"
              style={{
                background: 'linear-gradient(90deg, #16263A 0%, #17344B 58%, #105563 100%)',
                clipPath: 'polygon(0 0, 94% 0, 100% 100%, 0 100%)',
              }}
            >
              <div className="text-[9.5px] font-bold tracking-[0.07em] uppercase text-slate-300 leading-tight">
                {isHome ? 'EXAM PREP ATLAS:' : 'EXAM OBJECTIVE:'}
              </div>
              <div className="text-[10.5px] font-extrabold tracking-[0.04em] uppercase text-white leading-tight max-w-[185px] truncate" title={objective.domainTitle}>
                {isHome ? 'SY0-701 ALL DOMAINS' : objective.domainTitle}
              </div>
              <div className="text-[10px] font-bold tracking-[0.05em] uppercase text-teal-200 leading-tight">
                {isHome ? '(5 DOMAINS · 28 OBJS)' : `(DOMAIN ${objective.domainNumber} · ${objective.domainWeight})`}
              </div>
            </div>
          </div>

          <div className="-ml-11 -mt-1 relative z-10">
            <CompTiaShieldLogo className="w-[82px] h-[94px] md:w-[90px] md:h-[104px]" />
          </div>
        </div>

        {/* Top-Center Objective Title & Teal Dot-Capped Subtitle */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-2 lg:-ml-4">
          <h1 className="text-[17px] sm:text-[21px] md:text-[24px] font-extrabold tracking-[0.02em] text-[#111C2D] leading-tight uppercase">
            {isHome ? 'COMPTIA SECURITY+ (SY0-701) VISUAL PLATFORM' : formattedTitle}
          </h1>
          <div className="mt-1.5 flex items-center justify-center gap-3 w-full max-w-[680px]">
            <div className="hidden sm:flex items-center flex-1 max-w-[100px]">
              <div className="h-[1.8px] flex-1 bg-gradient-to-r from-transparent via-[#0E8A86]/50 to-[#0E8A86]" />
              <span className="w-2 h-2 rounded-full bg-[#0E8A86] shrink-0" />
            </div>
            <p className="text-[12px] sm:text-[13.5px] font-semibold text-[#1E293B] tracking-[-0.01em] leading-snug">
              {isHome ? 'Interactive Vector Blueprints · 28 Objectives · 121 Prof Messer Lessons' : objective.subtitle}
            </p>
            <div className="hidden sm:flex items-center flex-1 max-w-[100px]">
              <span className="w-2 h-2 rounded-full bg-[#0E8A86] shrink-0" />
              <div className="h-[1.8px] flex-1 bg-gradient-to-l from-transparent via-[#0E8A86]/50 to-[#0E8A86]" />
            </div>
          </div>
        </div>

        {/* Top-Right Mode Switcher & Study Utilities */}
        <div className="flex items-center gap-1.5 self-end lg:self-center shrink-0 flex-wrap justify-end">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/85 hover:bg-white border border-slate-200/90 text-[11.5px] font-semibold text-slate-600 hover:text-slate-900 shadow-xs cursor-pointer"
            title="Global Search across all 28 objectives & 121 Prof Messer lessons (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline text-[9.5px] font-mono-tech px-1 py-0.2 rounded bg-slate-100 border border-slate-200 text-slate-500">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenDrill}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/85 hover:bg-white border border-slate-200/90 text-[11.5px] font-semibold text-slate-700 hover:text-[#1E64B5] shadow-xs cursor-pointer"
            title="Interactive SLE/ALE/MTBF Formula Simulator & Quiz Drill"
          >
            <Calculator className="w-3.5 h-3.5 text-[#0E8A86]" />
            <span className="hidden xl:inline">Drill &amp; Math</span>
          </button>

          {!isHome && (
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/85 border border-slate-200/90 text-[11.5px] font-semibold text-slate-700 shadow-xs"
              title={`Objective ${objective.code} concepts mastered`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-mono-tech">
                {masteredCount}/{totalCount}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

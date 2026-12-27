import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Filter,
  Play,
  Shield,
  Target,
} from 'lucide-react';
import { SY0701_DOMAINS } from '../data/domains';
import { OBJECTIVES_REGISTRY } from '../data/registry';
import { ObjectiveModule } from '../data/types';

interface HomeDashboardProps {
  masteredKeys: string[];
  activeCode: string;
  onSelectObjective: (code: string) => void;
  onCloseDashboard: () => void;
  onOpenDrill: () => void;
}

const DOMAIN_COLORS: Record<number, { bar: string; badge: string; text: string }> = {
  1: { bar: 'bg-[#1D68F5]', badge: 'bg-[#EFF6FF] text-[#1D68F5] border-[#BFDBFE]', text: 'text-[#1D68F5]' },
  2: { bar: 'bg-[#C8232C]', badge: 'bg-[#FEF2F2] text-[#C8232C] border-[#FECACA]', text: 'text-[#C8232C]' },
  3: { bar: 'bg-[#0F968C]', badge: 'bg-[#ECFDF5] text-[#0F968C] border-[#99F6E4]', text: 'text-[#0F968C]' },
  4: { bar: 'bg-[#E87A14]', badge: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]', text: 'text-[#C2410C]' },
  5: { bar: 'bg-[#7A35D8]', badge: 'bg-[#F5F3FF] text-[#7A35D8] border-[#DDD6FE]', text: 'text-[#7A35D8]' },
};

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  masteredKeys,
  activeCode,
  onSelectObjective,
  onCloseDashboard,
  onOpenDrill,
}) => {
  const [domainFilter, setDomainFilter] = useState<number | 'all'>('all');

  const stats = useMemo(() => {
    const masteredSet = new Set(masteredKeys);
    const domainStats = SY0701_DOMAINS.map((d) => {
      const objs = OBJECTIVES_REGISTRY.filter((o) => o.domainNumber === d.number);
      const totalConcepts = objs.reduce((acc, o) => acc + o.concepts.length, 0);
      const doneConcepts = objs.reduce(
        (acc, o) => acc + o.concepts.filter((c) => masteredSet.has(`${o.code}:${c.id}`)).length,
        0,
      );
      const pct = totalConcepts > 0 ? Math.round((doneConcepts / totalConcepts) * 100) : 0;
      return { ...d, objectives: objs, totalConcepts, doneConcepts, pct };
    });

    const weightedReadiness = Math.round(
      domainStats.reduce((acc, d) => acc + (d.pct * d.weight) / 100, 0),
    );
    const totalConceptsAll = domainStats.reduce((a, d) => a + d.totalConcepts, 0);
    const totalDoneAll = domainStats.reduce((a, d) => a + d.doneConcepts, 0);
    const totalTraps = OBJECTIVES_REGISTRY.reduce((a, o) => a + o.auditCorrections.length, 0);

    let recommended: ObjectiveModule = OBJECTIVES_REGISTRY[0];
    let bestScore = -1;
    for (const d of domainStats) {
      for (const obj of d.objectives) {
        const done = obj.concepts.filter((c) => masteredSet.has(`${obj.code}:${c.id}`)).length;
        const pct = obj.concepts.length > 0 ? done / obj.concepts.length : 1;
        const priorityScore = d.weight * (1 - pct);
        if (priorityScore > bestScore) {
          bestScore = priorityScore;
          recommended = obj;
        }
      }
    }

    return { domainStats, weightedReadiness, totalConceptsAll, totalDoneAll, totalTraps, recommended };
  }, [masteredKeys]);

  const filteredObjectives =
    domainFilter === 'all'
      ? OBJECTIVES_REGISTRY
      : OBJECTIVES_REGISTRY.filter((o) => o.domainNumber === domainFilter);

  const masteredSet = useMemo(() => new Set(masteredKeys), [masteredKeys]);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 pb-24">
      <div className="rounded-2xl bg-[#18293D] text-white border border-[#2B435F] shadow-xl overflow-hidden mb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-5 sm:p-6 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-[#7DD3FC] mb-2">
              <Shield className="w-3.5 h-3.5" />
              CompTIA Security+ (SY0-701) · 28 Bespoke Vector Stages
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Weighted Exam Readiness Dashboard
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-300 mt-1.5 leading-relaxed">
              Every objective has its own dedicated interactive Vector Stage + Professor Messer Study Guide. Readiness uses official SY0-701 domain weights.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                onClick={onCloseDashboard}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#18293D] text-xs font-extrabold hover:bg-slate-100 transition cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                Return to Objective {activeCode}
              </button>
              <button
                onClick={onOpenDrill}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F968C] text-white text-xs font-bold hover:bg-[#0D7E75] transition cursor-pointer"
              >
                <Target className="w-3.5 h-3.5" />
                Launch Quiz Drill &amp; Math Lab
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 flex items-center justify-center">
            <div className="w-full max-w-[240px] rounded-xl bg-[#0F1E2E] border border-white/10 p-4 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Weighted SY0-701 Readiness
              </div>
              <div className="text-4xl font-black text-white mt-1 tabular-nums">
                {stats.weightedReadiness}%
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mt-2.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1D68F5] via-[#0F968C] to-[#22C55E] transition-all duration-500"
                  style={{ width: `${stats.weightedReadiness}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300 font-semibold">
                <span>
                  {stats.totalDoneAll}/{stats.totalConceptsAll} Concepts
                </span>
                <span className="text-[#FDE68A]">{stats.totalTraps} Audit Fixes</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-xl bg-gradient-to-br from-[#233953] to-[#16273B] border border-[#3B5978] p-4">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
                  Recommended Study Next
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-slate-200">
                  Domain {stats.recommended.domainNumber} · {stats.recommended.domainWeight}
                </span>
              </div>
              <div className="text-sm font-extrabold text-white leading-snug">
                {stats.recommended.code} — {stats.recommended.title.replace(/^OBJECTIVE\s+\d\.\d:\s*/i, '')}
              </div>
              <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                {stats.recommended.examFocus}
              </p>
              <button
                onClick={() => onSelectObjective(stats.recommended.code)}
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#E87A14] hover:bg-[#D46B0D] text-white text-xs font-extrabold transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Open Objective {stats.recommended.code}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        {stats.domainStats.map((d) => {
          const tone = DOMAIN_COLORS[d.number];
          const isSelected = domainFilter === d.number;
          return (
            <button
              key={d.number}
              onClick={() => setDomainFilter(isSelected ? 'all' : d.number)}
              className={`text-left rounded-xl bg-white p-3.5 border-2 transition cursor-pointer shadow-sm hover:shadow-md ${
                isSelected ? 'border-[#18293D] ring-2 ring-[#18293D]/15' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${tone.badge}`}>
                  DOMAIN {d.number}
                </span>
                <span className="text-xs font-black text-[#18293D]">{d.weightLabel}</span>
              </div>
              <div className="text-xs font-extrabold text-[#18293D] leading-snug min-h-[32px]">
                {d.title}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>
                  {d.doneConcepts}/{d.totalConcepts} mastered
                </span>
                <span className={tone.text}>{d.pct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mt-1.5">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${tone.bar}`}
                  style={{ width: `${d.pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#18293D]" />
          <h3 className="text-sm font-extrabold text-[#18293D] uppercase tracking-wide">
            {domainFilter === 'all'
              ? `All ${OBJECTIVES_REGISTRY.length} SY0-701 Interactive Objectives`
              : `Domain ${domainFilter} Objectives (${filteredObjectives.length})`}
          </h3>
        </div>
        {domainFilter !== 'all' && (
          <button
            onClick={() => setDomainFilter('all')}
            className="text-xs font-bold text-[#1D68F5] hover:underline cursor-pointer"
          >
            Show All Objectives
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredObjectives.map((obj) => {
          const done = obj.concepts.filter((c) => masteredSet.has(`${obj.code}:${c.id}`)).length;
          const total = obj.concepts.length;
          const isComplete = total > 0 && done === total;
          const isActive = obj.code === activeCode;
          const tone = DOMAIN_COLORS[obj.domainNumber];

          return (
            <button
              key={obj.code}
              onClick={() => onSelectObjective(obj.code)}
              className={`group text-left rounded-xl bg-white border-2 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col ${
                isActive
                  ? 'border-[#1D68F5] ring-2 ring-[#1D68F5]/20'
                  : 'border-slate-200 hover:border-[#18293D]/40'
              }`}
            >
              <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                <img
                  src={obj.baseImagePath}
                  alt={obj.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-[#18293D]/90 text-white text-[11px] font-black tracking-wide shadow">
                    {obj.code}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-[#0F968C] text-white text-[9px] font-extrabold uppercase shadow">
                    Bespoke Vector
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  {isComplete ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold shadow">
                      <CheckCircle2 className="w-3 h-3" />
                      100%
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#18293D] text-[10px] font-extrabold shadow border border-slate-200">
                      {done}/{total}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border ${tone.badge}`}>
                      D{obj.domainNumber} · {obj.domainWeight}
                    </span>
                    {obj.auditCorrections.length > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#B45309]">
                        <AlertTriangle className="w-3 h-3" />
                        {obj.auditCorrections.length} fixes
                      </span>
                    )}
                  </div>
                  <h4 className="text-[12.5px] font-extrabold text-[#18293D] leading-snug group-hover:text-[#1D68F5] transition">
                    {obj.title.replace(/^OBJECTIVE\s+\d\.\d:\s*/i, '')}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {obj.subtitle}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] font-bold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-[#0F968C]" />
                    {total} Interactive Schemas
                  </span>
                  <span className="text-[#1D68F5] inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    Study <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

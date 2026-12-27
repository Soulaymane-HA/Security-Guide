import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  ChevronRight,
  ChevronDown,
  Home,
  Shield,
  Bug,
  Share2,
  Brain,
  Scale,
  Bell,
  FileText,
  Settings,
  ChevronsRight,
  ChevronsLeft,
  CheckCircle2,
} from 'lucide-react';
import { SY0701_DOMAINS } from '../data/domains';
import { OBJECTIVES_REGISTRY } from '../data/registry';
import { DeepDiveConcept, ObjectiveModule } from '../data/types';

interface LeftIconRailProps {
  expanded: boolean;
  onToggleExpand: () => void;
  activeObjective: ObjectiveModule;
  showDashboard: boolean;
  onSelectObjective: (code: string) => void;
  onOpenDashboard: () => void;
  activeConceptId: string | null;
  onSelectConcept: (concept: DeepDiveConcept) => void;
  onOpenNotesDrawer: (tab: 'notes' | 'traps') => void;
  masteredKeys: string[];
  showExamTraps: boolean;
  onToggleExamTraps: () => void;
}

const DOMAIN_ICONS: Record<number, React.FC<{ className?: string }>> = {
  1: Shield,
  2: Bug,
  3: Share2,
  4: Brain,
  5: Scale,
};

export const LeftIconRail: React.FC<LeftIconRailProps> = ({
  expanded,
  onToggleExpand,
  activeObjective,
  showDashboard,
  onSelectObjective,
  onOpenDashboard,
  onOpenNotesDrawer,
  masteredKeys,
  showExamTraps,
  onToggleExamTraps,
}) => {
  const [openDomain, setOpenDomain] = useState<number | null>(null);

  // When drawer collapses, keep state tidy; when navigating to an objective, highlight its domain if opened
  useEffect(() => {
    if (!expanded) {
      setOpenDomain(null);
    }
  }, [expanded]);

  const totalConceptsAll = OBJECTIVES_REGISTRY.reduce((sum, o) => sum + o.concepts.length, 0);
  const masteredCountAll = OBJECTIVES_REGISTRY.reduce(
    (sum, o) =>
      sum + o.concepts.filter((c) => masteredKeys.includes(`${o.code}:${c.id}`)).length,
    0,
  );
  const overallPct = totalConceptsAll > 0 ? Math.round((masteredCountAll / totalConceptsAll) * 100) : 0;

  const handleDomainClick = (domainNum: number) => {
    if (!expanded) {
      onToggleExpand();
      setOpenDomain(domainNum);
      return;
    }
    setOpenDomain((prev) => (prev === domainNum ? null : domainNum));
  };

  return (
    <>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggleExpand}
            className="fixed inset-0 bg-slate-950/35 backdrop-blur-[1px] z-30"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width: expanded ? 336 : 52 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className="fixed left-0 top-[108px] bottom-0 z-40 bg-[#1B2A3E] text-slate-300 rounded-tr-xl shadow-xl border-r border-slate-700/60 flex flex-col overflow-hidden select-none"
      >
        {/* Top Hamburger + Chevron Toggle Bar */}
        <button
          type="button"
          onClick={onToggleExpand}
          className="h-11 px-3 flex items-center justify-between bg-[#142030] hover:bg-[#22354D] text-slate-200 border-b border-slate-700/60 transition-colors cursor-pointer shrink-0"
          title={expanded ? 'Collapse navigation menu' : 'Expand 5-Domain SY0-701 Menu'}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <Menu className="w-[18px] h-[18px] shrink-0" />
            {expanded && (
              <span className="text-[12px] font-bold tracking-wider uppercase text-white whitespace-nowrap">
                SY0-701 · 28 Objectives
              </span>
            )}
          </div>
          <ChevronRight
            className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Scrollable Rail Icons & Inline Domain Dropdown Accordions */}
        <div className="flex-1 overflow-y-auto custom-scroll py-2.5 flex flex-col gap-1">
          {/* Home Readiness Dashboard Button */}
          <button
            type="button"
            onClick={() => {
              onOpenDashboard();
              if (expanded) onToggleExpand();
            }}
            className={`mx-1.5 px-2.5 py-2 rounded-lg flex items-center gap-3 transition-colors cursor-pointer ${
              showDashboard
                ? 'bg-[#0E8A86] text-white shadow-inner'
                : 'text-slate-300 hover:bg-[#24364C] hover:text-white'
            }`}
            title="Home — 5-Domain Readiness Dashboard"
          >
            <Home className="w-[19px] h-[19px] shrink-0" />
            {expanded && (
              <div className="flex items-center justify-between flex-1 min-w-0">
                <span className="text-[12.5px] font-bold truncate">Home Dashboard</span>
                <span className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-black/25 text-teal-200">
                  {overallPct}%
                </span>
              </div>
            )}
          </button>

          <div className="my-1 mx-2.5 border-t border-slate-700/60" />

          {/* 5 CompTIA SY0-701 Domains with Inline Objective Dropdowns */}
          {SY0701_DOMAINS.map((dom) => {
            const Icon = DOMAIN_ICONS[dom.number] ?? Shield;
            const isOpen = expanded && openDomain === dom.number;
            const isCurrentActiveDomain = activeObjective.domainNumber === dom.number && !showDashboard;
            const domObjs = OBJECTIVES_REGISTRY.filter((o) => o.domainNumber === dom.number);
            const domDone = domObjs.reduce(
              (s, o) => s + o.concepts.filter((c) => masteredKeys.includes(`${o.code}:${c.id}`)).length,
              0,
            );
            const domTotal = domObjs.reduce((s, o) => s + o.concepts.length, 0);

            return (
              <div key={dom.number} className="mx-1.5 flex flex-col">
                <button
                  type="button"
                  onClick={() => handleDomainClick(dom.number)}
                  className={`px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-[#2B425E] text-white ring-1 ring-teal-400/50'
                      : isCurrentActiveDomain
                        ? 'bg-[#243B55] text-white'
                        : 'text-slate-400 hover:bg-[#24364C] hover:text-slate-100'
                  }`}
                  title={`Domain ${dom.number}: ${dom.title} (${dom.weightLabel})`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-[19px] h-[19px] shrink-0 ${
                        isCurrentActiveDomain || isOpen ? 'text-teal-300' : ''
                      }`}
                    />
                    {expanded && (
                      <div className="min-w-0 text-left">
                        <div className="text-[11.5px] font-bold truncate text-white leading-tight">
                          D{dom.number}: {dom.shortName}
                        </div>
                        <div className="text-[9.5px] text-slate-400 font-mono-tech">
                          {dom.weightLabel} · {domObjs.length} objs · {domDone}/{domTotal}
                        </div>
                      </div>
                    )}
                  </div>
                  {expanded && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[9.5px] font-mono-tech px-1.5 py-0.5 rounded bg-slate-900/60 text-slate-300">
                        {dom.objectiveCodes[0]}–{dom.objectiveCodes[dom.objectiveCodes.length - 1]}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-teal-300 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  )}
                </button>

                {/* Inline Dropdown List of Objectives Directly Under Clicked Domain */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 mb-1.5 ml-3 pl-2.5 border-l-2 border-teal-500/40 space-y-1">
                        {domObjs.map((obj) => {
                          const isCurrent = obj.code === activeObjective.code && !showDashboard;
                          const done = obj.concepts.filter((c) =>
                            masteredKeys.includes(`${obj.code}:${c.id}`),
                          ).length;
                          const total = obj.concepts.length;
                          const isComplete = total > 0 && done === total;
                          const cleanName = obj.title.replace(/^OBJECTIVE\s+\d\.\d:\s*/i, '');

                          return (
                            <button
                              key={obj.code}
                              type="button"
                              onClick={() => {
                                onSelectObjective(obj.code);
                                onToggleExpand();
                              }}
                              className={`w-full text-left px-2 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                isCurrent
                                  ? 'bg-[#26415E] border-teal-400/70 text-white shadow-sm'
                                  : 'bg-[#142233] border-slate-700/60 text-slate-200 hover:bg-[#1E3148] hover:border-teal-400/40'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`text-[10px] font-mono-tech font-black px-1.5 py-0.5 rounded shrink-0 ${
                                    isCurrent
                                      ? 'bg-teal-400 text-slate-950'
                                      : 'bg-slate-800 text-teal-200'
                                  }`}
                                >
                                  {obj.code}
                                </span>
                                <span className="text-[11px] font-semibold truncate">
                                  {cleanName}
                                </span>
                              </div>
                              <span className="inline-flex items-center gap-1 text-[9.5px] font-mono-tech text-slate-400 shrink-0">
                                {isComplete && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                                {done}/{total}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="my-1.5 mx-2.5 border-t border-slate-700/60" />

          {/* Active Objective Study Tools (only relevant when viewing an objective or quick-access) */}
          <button
            type="button"
            onClick={() => onOpenNotesDrawer('traps')}
            className="mx-1.5 px-2.5 py-2 rounded-lg flex items-center justify-between text-slate-300 hover:bg-[#24364C] hover:text-white transition-colors cursor-pointer"
            title={`Objective ${activeObjective.code} Exam Traps & Audit Corrections`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <Bell className="w-[19px] h-[19px] shrink-0 text-amber-400" />
              {expanded && (
                <span className="text-[12px] font-semibold truncate">
                  {activeObjective.code} Traps &amp; Audit Fixes
                </span>
              )}
            </div>
            {expanded && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                {activeObjective.auditCorrections.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenNotesDrawer('notes')}
            className="mx-1.5 px-2.5 py-2 rounded-lg flex items-center gap-3 text-slate-300 hover:bg-[#24364C] hover:text-white transition-colors cursor-pointer"
            title={`Professor Messer Notes & Videos for Objective ${activeObjective.code}`}
          >
            <FileText className="w-[19px] h-[19px] shrink-0 text-sky-300" />
            {expanded && (
              <span className="text-[12px] font-semibold truncate">
                {activeObjective.code} Prof Messer Notes
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleExamTraps}
            className="mx-1.5 px-2.5 py-2 rounded-lg flex items-center justify-between text-slate-300 hover:bg-[#24364C] hover:text-white transition-colors cursor-pointer"
            title="Toggle Exam Trap Badges on Vector Stage"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Settings className="w-[19px] h-[19px] shrink-0" />
              {expanded && <span className="text-[12px] font-semibold truncate">Exam Trap Badges</span>}
            </div>
            {expanded && (
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  showExamTraps ? 'bg-teal-500/25 text-teal-200' : 'bg-slate-700 text-slate-400'
                }`}
              >
                {showExamTraps ? 'ON' : 'OFF'}
              </span>
            )}
          </button>
        </div>

        {/* Bottom Collapse / Progress Strip */}
        <button
          type="button"
          onClick={onToggleExpand}
          className="h-10 px-3 bg-[#142030] hover:bg-[#22354D] border-t border-slate-700/60 flex items-center justify-between text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
          title={expanded ? 'Collapse menu' : 'Expand menu'}
        >
          {expanded ? (
            <>
              <span className="text-[10.5px] font-mono-tech text-slate-300">
                SY0-701 Progress: {masteredCountAll}/{totalConceptsAll} ({overallPct}%)
              </span>
              <ChevronsLeft className="w-4 h-4" />
            </>
          ) : (
            <ChevronsRight className="w-4 h-4 mx-auto" />
          )}
        </button>
      </motion.aside>
    </>
  );
};

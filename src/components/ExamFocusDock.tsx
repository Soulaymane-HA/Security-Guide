import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  Home,
  ShieldAlert,
  Radio,
  ChevronsUp,
  ChevronsDown,
  X,
  ArrowUpRight,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { DeepDiveConcept, ObjectiveModule } from '../data/types';
import { ConceptVisualBadge } from './ConceptVisualBadge';

interface ExamFocusDockProps {
  objective: ObjectiveModule;
  prevObjective: ObjectiveModule | null;
  nextObjective: ObjectiveModule | null;
  onSelectObjective: (code: string) => void;
  trayOpen: boolean;
  onToggleTray: () => void;
  onOpenRail: () => void;
  onOpenDashboard: () => void;
  showExamTraps: boolean;
  onToggleExamTraps: () => void;
  animationsEnabled: boolean;
  onToggleAnimations: () => void;
  onSelectConcept: (concept: DeepDiveConcept) => void;
}

export const ExamFocusDock: React.FC<ExamFocusDockProps> = ({
  objective,
  prevObjective,
  nextObjective,
  onSelectObjective,
  trayOpen,
  onToggleTray,
  onOpenRail,
  onOpenDashboard,
  showExamTraps,
  onToggleExamTraps,
  animationsEnabled,
  onToggleAnimations,
  onSelectConcept,
}) => {
  const highPriorityConcepts = objective.concepts.filter(
    (c) => c.isMissingFromBase || c.isExamTrap,
  );
  const trayConcepts =
    highPriorityConcepts.length > 0 ? highPriorityConcepts : objective.concepts;

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center w-[94vw] max-w-[820px] pointer-events-none">
      {/* Expandable Objective Focus Tray — Illustrated Concept Cards */}
      <AnimatePresence>
        {trayOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mb-2.5 w-full bg-[#18283B]/97 backdrop-blur-md text-white rounded-2xl border border-slate-600/60 shadow-2xl p-4"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-teal-300">
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    Objective {objective.code} — Exam Focus &amp; Deep-Dive Visual Theatres
                  </span>
                </div>
                <p className="text-[12.5px] text-slate-200 mt-1 leading-relaxed">
                  {objective.examFocus}
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleTray}
                className="p-1 rounded-lg hover:bg-slate-700/80 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close Exam Focus tray"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-400 mb-2">
              Click any visual schematic card to launch its user-paced Level-2 Theatre:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[260px] overflow-y-auto custom-scroll pr-1">
              {trayConcepts.map((concept) => (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => {
                    onSelectConcept(concept);
                    onToggleTray();
                  }}
                  className={`group flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-pointer text-left ${
                    concept.isExamTrap
                      ? 'bg-amber-500/12 border-amber-400/60 hover:bg-amber-500/22'
                      : 'bg-slate-800/85 border-slate-600/70 hover:bg-slate-700/90 hover:border-teal-400/80'
                  }`}
                >
                  <ConceptVisualBadge
                    conceptId={concept.id}
                    visualIcon={concept.visualIcon}
                    color={concept.color}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      {concept.isExamTrap && (
                        <AlertTriangle className="w-3 h-3 text-amber-300 shrink-0" />
                      )}
                      <span
                        className={`text-[11.5px] font-bold truncate ${
                          concept.isExamTrap ? 'text-amber-100' : 'text-white'
                        }`}
                      >
                        {concept.title}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">
                      {concept.column}
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-300 shrink-0" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Centered Dark-Navy Pill Dock */}
      <div className="pointer-events-auto inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-[#18293D] text-white shadow-[0_10px_28px_rgba(15,23,42,0.38)] border border-slate-600/50">
        {prevObjective && (
          <button
            type="button"
            onClick={() => onSelectObjective(prevObjective.code)}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer flex items-center gap-0.5 text-[11px] font-mono-tech"
            title={`Previous Objective: ${prevObjective.code}`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden md:inline">{prevObjective.code}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenRail}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer"
          title="Open 5-Domain SY0-701 Menu"
        >
          <Menu className="w-[17px] h-[17px]" />
        </button>

        <button
          type="button"
          onClick={onOpenDashboard}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer"
          title="5-Domain Readiness Dashboard"
        >
          <Home className="w-[17px] h-[17px]" />
        </button>

        <button
          type="button"
          onClick={onToggleExamTraps}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
            showExamTraps
              ? 'text-amber-300 bg-amber-500/15 hover:bg-amber-500/25'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/70'
          }`}
          title="Toggle SY0-701 Exam Trap highlights"
        >
          <ShieldAlert className="w-[17px] h-[17px]" />
        </button>

        <button
          type="button"
          onClick={onToggleTray}
          className="px-2 sm:px-3 py-1 rounded-lg hover:bg-slate-700/60 transition-colors cursor-pointer flex items-center gap-2"
          title={`Toggle Objective ${objective.code} Exam Focus`}
        >
          <span className="text-[13.5px] sm:text-[15px] font-extrabold tracking-[0.01em] text-white whitespace-nowrap">
            Security+ Exam Focus
          </span>
          <span className="text-[10px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-400/30">
            {objective.code}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleAnimations}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
            animationsEnabled
              ? 'text-teal-300 bg-teal-500/15 hover:bg-teal-500/25'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/70'
          }`}
          title={animationsEnabled ? 'Pause Live Vector Motion' : 'Resume Live Vector Motion'}
        >
          <Radio className="w-[17px] h-[17px]" />
        </button>

        <button
          type="button"
          onClick={onToggleTray}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer"
          title={trayOpen ? 'Collapse Exam Focus Tray' : 'Expand Exam Focus Tray'}
        >
          {trayOpen ? <ChevronsDown className="w-[17px] h-[17px]" /> : <ChevronsUp className="w-[17px] h-[17px]" />}
        </button>

        {nextObjective && (
          <button
            type="button"
            onClick={() => onSelectObjective(nextObjective.code)}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/70 transition-colors cursor-pointer flex items-center gap-0.5 text-[11px] font-mono-tech"
            title={`Next Objective: ${nextObjective.code}`}
          >
            <span className="hidden md:inline">{nextObjective.code}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

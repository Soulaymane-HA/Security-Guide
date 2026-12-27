import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  BookOpen,
  AlertTriangle,
  ExternalLink,
  Clock,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { DeepDiveConcept, ObjectiveModule } from '../data/types';
import { MESSER_LESSONS } from '../data/registry';
import { ConceptVisualBadge } from './ConceptVisualBadge';

interface ProfMesserDrawerProps {
  objective: ObjectiveModule;
  openTab: 'notes' | 'traps' | null;
  onChangeTab: (tab: 'notes' | 'traps') => void;
  onClose: () => void;
  onSelectConcept: (concept: DeepDiveConcept) => void;
}

export const ProfMesserDrawer: React.FC<ProfMesserDrawerProps> = ({
  objective,
  openTab,
  onChangeTab,
  onClose,
  onSelectConcept,
}) => {
  const lessons = MESSER_LESSONS[objective.code] ?? [];

  return (
    <AnimatePresence>
      {openTab && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-[490px] bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#18293D] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
              <div>
                <div className="text-[10px] font-bold tracking-[0.09em] uppercase text-teal-300">
                  OBJECTIVE {objective.code} · COMPLETE REFERENCE
                </div>
                <h2 className="text-[17px] font-extrabold leading-tight mt-0.5">
                  Professor Messer Study Guide &amp; Traps
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onChangeTab('traps')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors cursor-pointer ${
                  openTab === 'traps'
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Exam Traps &amp; Missing Info ({objective.auditCorrections.length})</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('notes')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors cursor-pointer ${
                  openTab === 'notes'
                    ? 'bg-[#1E64B5] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Prof Messer Videos ({lessons.length})</span>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-4">
              {openTab === 'traps' ? (
                <>
                  {objective.auditCorrections.map((fix) => (
                    <div
                      key={fix.id}
                      className={`rounded-xl border p-4 ${
                        fix.severity === 'critical'
                          ? 'border-amber-300 bg-amber-50'
                          : fix.severity === 'typo'
                            ? 'border-rose-200 bg-rose-50/70'
                            : 'border-teal-200 bg-teal-50/70'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wide mb-1.5 ${
                          fix.severity === 'critical'
                            ? 'text-amber-900'
                            : fix.severity === 'typo'
                              ? 'text-rose-900'
                              : 'text-teal-900'
                        }`}
                      >
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{fix.title}</span>
                      </div>
                      <p className="text-[12.5px] text-slate-800 leading-relaxed">{fix.detail}</p>
                    </div>
                  ))}

                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.07em] text-slate-400 mb-2.5">
                      <Layers className="w-3.5 h-3.5 text-[#0E8A86]" />
                      <span>Interactive Visual Theatres for {objective.code}</span>
                    </div>
                    <div className="space-y-2">
                      {objective.concepts.map((concept) => (
                        <button
                          key={concept.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectConcept(concept);
                          }}
                          className="group w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-[#0E8A86] hover:bg-teal-50/35 transition-all flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ConceptVisualBadge
                              conceptId={concept.id}
                              visualIcon={concept.visualIcon}
                              color={concept.color}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <div className="text-[12.5px] font-bold text-slate-900 group-hover:text-[#0E8A86] truncate">
                                {concept.title}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate mt-0.5">
                                {concept.subtitle}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0E8A86] shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : lessons.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-600">
                  No auto-parsed Professor Messer markdown lessons found for Objective {objective.code}.
                </div>
              ) : (
                <div className="space-y-4">
                  {lessons.map((vid, idx) => (
                    <div
                      key={`${vid.title}-${idx}`}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-[13.5px] font-extrabold text-slate-900 leading-snug">
                            {vid.title}
                          </h3>
                          <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                            {vid.duration && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {vid.duration}
                              </span>
                            )}
                            {vid.wordCount && <span>{vid.wordCount} words</span>}
                          </div>
                        </div>
                        {(vid.youtubeUrl || vid.messerPage) && (
                          <a
                            href={vid.youtubeUrl || vid.messerPage}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1E64B5] hover:bg-[#185296] text-white text-[11px] font-bold shrink-0"
                          >
                            <span>Watch</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      {vid.overview && (
                        <p className="text-[12px] text-slate-600 leading-relaxed">{vid.overview}</p>
                      )}

                      {vid.sections.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {vid.sections.slice(0, 4).map((sec, sIdx) => (
                            <div key={sIdx} className="rounded-lg bg-white border border-slate-200/80 p-2.5">
                              <div className="text-[11px] font-extrabold text-[#18293D] mb-1">
                                {sec.heading}
                              </div>
                              <ul className="space-y-1 text-[11.5px] text-slate-600">
                                {sec.bullets.slice(0, 4).map((b, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E8A86] mt-1.5 shrink-0" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

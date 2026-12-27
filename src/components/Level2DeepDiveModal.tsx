import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Layers,
  BookOpen,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Lightbulb,
} from 'lucide-react';
import { AccentColor, DeepDiveConcept } from '../data/types';
import { InteractiveSceneTheatre } from './InteractiveSceneTheatre';
import { ConceptVisualBadge } from './ConceptVisualBadge';

interface Level2DeepDiveModalProps {
  objectiveCode: string;
  concept: DeepDiveConcept | null;
  initialStep?: number;
  onClose: () => void;
  onMarkMastered: (conceptId: string) => void;
  isMastered: boolean;
}

const ACCENT_HEX: Record<AccentColor, { main: string; light: string; border: string }> = {
  blue: { main: '#1E64B5', light: '#EFF6FF', border: '#3B82F6' },
  teal: { main: '#0E8A86', light: '#F0FDFA', border: '#14B8A6' },
  orange: { main: '#DF6B27', light: '#FFF7ED', border: '#F97316' },
  purple: { main: '#7D3FA0', light: '#FAF5FF', border: '#9333EA' },
  amber: { main: '#D97706', light: '#FEF3C7', border: '#F59E0B' },
};

export const Level2DeepDiveModal: React.FC<Level2DeepDiveModalProps> = ({
  objectiveCode,
  concept,
  initialStep = 0,
  onClose,
  onMarkMastered,
  isMastered,
}) => {
  const [activeTab, setActiveTab] = useState<'schema' | 'notes' | 'quiz'>('schema');
  const [activeStep, setActiveStep] = useState(initialStep);
  const [replayNonce, setReplayNonce] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Reset modal cleanly when concept or initialStep changes — NO auto-advancing timer (100% user-paced)
  useEffect(() => {
    setActiveTab('schema');
    setActiveStep(initialStep);
    setReplayNonce(0);
    setSelectedOption(null);
  }, [concept?.id, initialStep]);

  // Escape & Left/Right arrow keyboard navigation
  useEffect(() => {
    if (!concept) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (activeTab === 'schema') {
        if (e.key === 'ArrowRight') setActiveStep((p) => (p + 1) % concept.steps.length);
        if (e.key === 'ArrowLeft') setActiveStep((p) => (p - 1 + concept.steps.length) % concept.steps.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [concept, activeTab, onClose]);

  if (!concept) return null;

  const accent = ACCENT_HEX[concept.color];
  const currentStepObj = concept.steps[activeStep] ?? concept.steps[0];
  const isAnswerCorrect = selectedOption !== null && selectedOption === concept.quiz.correctIndex;

  const handleSelectAnswer = (optionIdx: number) => {
    setSelectedOption(optionIdx);
    if (optionIdx === concept.quiz.correctIndex) {
      onMarkMastered(concept.id);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-5"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[980px] max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        >
          {/* Illustrated Modal Header Banner */}
          <div
            className="px-5 py-3.5 text-white flex items-center justify-between gap-4 shrink-0"
            style={{ background: `linear-gradient(100deg, #162436 0%, ${accent.main} 100%)` }}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="hidden sm:block shadow-md rounded-xl">
                <ConceptVisualBadge
                  conceptId={concept.id}
                  visualIcon={concept.visualIcon}
                  color={concept.color}
                  size="md"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded bg-white/15 text-[10px] font-mono-tech font-bold uppercase tracking-wider">
                    Objective {objectiveCode} · Interactive Blueprint
                  </span>
                  {concept.isMissingFromBase && (
                    <span className="px-2 py-0.5 rounded bg-teal-400/25 border border-teal-300/40 text-teal-100 text-[10px] font-bold uppercase">
                      + Prof Messer Deep-Dive
                    </span>
                  )}
                  {isMastered && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-[10px] font-bold uppercase">
                      <CheckCircle2 className="w-3 h-3" />
                      Mastered
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-[18px] sm:text-[20px] font-extrabold tracking-tight leading-snug truncate">
                  {concept.title}
                </h3>
                <p className="text-[12px] text-slate-200 truncate">{concept.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 3-Tab Switcher Bar */}
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-slate-200/75 p-1 rounded-xl">
              {[
                { id: 'schema' as const, label: 'Illustrated Schema', icon: Layers },
                { id: 'notes' as const, label: 'Prof Messer Notes', icon: BookOpen },
                { id: 'quiz' as const, label: 'Quick Exam Check', icon: HelpCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-[12px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="modal-active-tab-pill"
                        className="absolute inset-0 rounded-lg bg-[#1B2A3E] shadow-xs"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {concept.videoTitle && concept.videoUrl && (
              <a
                href={concept.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#1E64B5] hover:underline"
              >
                <span>
                  Watch: {concept.videoTitle}
                  {concept.videoDuration ? ` (${concept.videoDuration})` : ''}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto custom-scroll p-4 sm:p-5 space-y-3.5">
            {activeTab === 'schema' && (
              <>
                {/* Clickable Step Selector Strip (User-Controlled — No Auto-Play!) */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {concept.steps.map((step, idx) => {
                      const isCurrent = idx === activeStep;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setActiveStep(idx)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                            isCurrent
                              ? 'text-white shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                          }`}
                          style={
                            isCurrent
                              ? { backgroundColor: accent.main, borderColor: accent.main }
                              : undefined
                          }
                        >
                          <span className="font-mono-tech text-[10px] opacity-85">{idx + 1}.</span>
                          <span className="truncate max-w-[170px]">{step.title}</span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium hidden md:inline">
                    Click any diagram zone or use ← / → keys
                  </span>
                </div>

                {/* FULL BESPOKE ILLUSTRATED INTERACTIVE VISUAL THEATRE */}
                <InteractiveSceneTheatre
                  objectiveCode={objectiveCode}
                  concept={concept}
                  activeStep={activeStep}
                  onSelectStep={(idx) => setActiveStep(idx)}
                  replayNonce={replayNonce}
                />

                {/* Active Step Explanation Bar + Manual Prev / Replay / Next Controls */}
                <div
                  className="rounded-xl border-2 p-3.5 sm:p-4 transition-colors"
                  style={{ borderColor: accent.border, backgroundColor: accent.light }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <div
                        className="text-[10.5px] font-mono-tech font-extrabold uppercase tracking-wider"
                        style={{ color: accent.main }}
                      >
                        Step {activeStep + 1} of {concept.steps.length} · {currentStepObj.badge}
                      </div>
                      <h4 className="text-[15.5px] font-extrabold text-[#0F172A] mt-0.5">
                        {currentStepObj.title}
                      </h4>
                    </div>

                    <div className="inline-flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveStep((p) => (p - 1 + concept.steps.length) % concept.steps.length)}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Prev</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setReplayNonce((n) => n + 1)}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        title="Replay current step transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Replay</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveStep((p) => (p + 1) % concept.steps.length)}
                        className="px-3 py-1.5 rounded-lg bg-[#1B2A3E] text-white hover:bg-[#273C56] text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-[13px] text-[#1E293B] leading-relaxed">{currentStepObj.detail}</p>

                  {currentStepObj.examHint && (
                    <div className="mt-2.5 px-3 py-2 rounded-lg bg-white/90 border border-slate-200 text-[12px] font-semibold text-slate-800 flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent.main }} />
                      <span>{currentStepObj.examHint}</span>
                    </div>
                  )}
                </div>

                {concept.examTrap && (
                  <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 flex items-start gap-2.5 text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-[12.5px] leading-relaxed">
                      <span className="font-extrabold uppercase text-[11px] text-amber-800 block">
                        Security+ Exam Trap / Audit Note
                      </span>
                      {concept.examTrap}
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-4">
                {concept.examTrap && (
                  <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3 text-amber-950">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-[13px] leading-relaxed">
                      <div className="font-extrabold text-amber-900">Exam Trap / Image Correction</div>
                      {concept.examTrap}
                    </div>
                  </div>
                )}

                {concept.messerNotes.map((section, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <h4 className="text-[14px] font-extrabold text-[#111C2D] mb-2">{section.heading}</h4>
                    <ul className="space-y-2">
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="text-[13px] text-slate-700 leading-relaxed flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: accent.main }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[10.5px] font-mono-tech font-bold uppercase tracking-wider text-slate-500">
                    CompTIA Security+ (SY0-701) Scenario Check
                  </div>
                  <p className="mt-2 text-[14.5px] font-bold text-[#0F172A] leading-relaxed">
                    {concept.quiz.question}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {concept.quiz.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRight = idx === concept.quiz.correctIndex;
                    const showResult = selectedOption !== null;

                    let cardStyle = 'bg-white border-slate-200 hover:border-[#1E64B5] text-slate-800';
                    if (showResult && isRight) {
                      cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (showResult && isPicked && !isRight) {
                      cardStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectAnswer(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border-2 text-[13px] font-semibold flex items-center justify-between gap-3 transition-all cursor-pointer ${cardStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-md bg-slate-100 border border-slate-300 font-mono-tech text-[11.5px] font-bold flex items-center justify-center shrink-0 text-slate-700">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </div>
                        {showResult && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                        {showResult && isPicked && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-xl p-4 border text-[13px] leading-relaxed ${
                      isAnswerCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="font-extrabold mb-1">
                      {isAnswerCorrect ? 'Correct! Concept marked as mastered.' : 'Not quite — review the exam takeaway:'}
                    </div>
                    <p>{concept.quiz.explanation}</p>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

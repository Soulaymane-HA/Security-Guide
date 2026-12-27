import React, { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, RotateCcw, ShieldCheck, Target, X, XCircle } from 'lucide-react';
import { SY0701_DOMAINS } from '../data/domains';
import { OBJECTIVES_REGISTRY } from '../data/registry';
import { DeepDiveConcept, ObjectiveModule } from '../data/types';

interface ExamDrillModalProps {
  open: boolean;
  onClose: () => void;
  masteredKeys: string[];
  onMarkMasteredKey: (key: string) => void;
}

interface DrillQuestionItem {
  key: string;
  objective: ObjectiveModule;
  concept: DeepDiveConcept;
}

export const ExamDrillModal: React.FC<ExamDrillModalProps> = ({
  open,
  onClose,
  masteredKeys,
  onMarkMasteredKey,
}) => {
  const [tab, setTab] = useState<'quiz' | 'math'>('quiz');
  const [scope, setScope] = useState<'all' | 'unmastered' | '1' | '2' | '3' | '4' | '5'>('unmastered');
  const [seed, setSeed] = useState(1);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);

  const [assetValue, setAssetValue] = useState(200000);
  const [exposureFactor, setExposureFactor] = useState(40);
  const [aro, setAro] = useState(0.5);
  const [controlCost, setControlCost] = useState(25000);
  const [totalUptimeHrs, setTotalUptimeHrs] = useState(8760);
  const [breakdowns, setBreakdowns] = useState(4);

  const sle = Math.round(assetValue * (exposureFactor / 100));
  const ale = Math.round(sle * aro);
  const mtbf = breakdowns > 0 ? Math.round(totalUptimeHrs / breakdowns) : totalUptimeHrs;
  const controlWorthIt = controlCost < ale;

  const questionBank = useMemo<DrillQuestionItem[]>(() => {
    const masteredSet = new Set(masteredKeys);
    const pool: DrillQuestionItem[] = [];
    for (const obj of OBJECTIVES_REGISTRY) {
      if (scope !== 'all' && scope !== 'unmastered' && String(obj.domainNumber) !== scope) continue;
      for (const concept of obj.concepts) {
        const key = `${obj.code}:${concept.id}`;
        if (scope === 'unmastered' && masteredSet.has(key)) continue;
        pool.push({ key, objective: obj, concept });
      }
    }
    const arr = [...pool];
    let s = seed * 9301 + 49297;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [scope, seed, masteredKeys.length === 0 ? 0 : 1]);

  if (!open) return null;

  const activeItem = questionBank[qIdx] ?? null;

  const handleResetDrill = (newScope: typeof scope) => {
    setScope(newScope);
    setQIdx(0);
    setSelectedOption(null);
    setSessionCorrect(0);
    setSessionAnswered(0);
    setSeed((v) => v + 1);
  };

  const handleChooseOption = (idx: number) => {
    if (!activeItem || selectedOption !== null) return;
    setSelectedOption(idx);
    setSessionAnswered((v) => v + 1);
    if (idx === activeItem.concept.quiz.correctIndex) {
      setSessionCorrect((v) => v + 1);
      onMarkMasteredKey(activeItem.key);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setQIdx((i) => (i + 1 < questionBank.length ? i + 1 : 0));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#18293D] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#7DD3FC]">
              CompTIA Security+ (SY0-701) Practice Lab
            </div>
            <h2 className="text-base sm:text-lg font-extrabold">
              Exam Quiz Drill &amp; Quantitative Risk Math Simulator
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex rounded-lg bg-white p-1 border border-slate-200">
            <button
              onClick={() => setTab('quiz')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-extrabold transition cursor-pointer ${
                tab === 'quiz' ? 'bg-[#18293D] text-white' : 'text-slate-600 hover:text-[#18293D]'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              SY0-701 Scenario Drill
            </button>
            <button
              onClick={() => setTab('math')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-extrabold transition cursor-pointer ${
                tab === 'math' ? 'bg-[#0F968C] text-white' : 'text-slate-600 hover:text-[#18293D]'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              SLE / ALE / MTBF Simulator (5.2)
            </button>
          </div>

          {tab === 'quiz' && (
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
              <span>
                Score: <strong className="text-[#0F968C]">{sessionCorrect}</strong>/{sessionAnswered}
              </span>
              <button
                onClick={() => handleResetDrill(scope)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Shuffle
              </button>
            </div>
          )}
        </div>

        <div className="p-5 overflow-y-auto flex-1">
          {tab === 'quiz' ? (
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-4">
                {[
                  { id: 'unmastered', label: 'Unmastered Only' },
                  { id: 'all', label: 'All Objectives' },
                  ...SY0701_DOMAINS.map((d) => ({ id: String(d.number), label: `D${d.number} (${d.weightLabel})` })),
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => handleResetDrill(f.id as typeof scope)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                      scope === f.id
                        ? 'bg-[#1D68F5] text-white border-[#1D68F5]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {!activeItem ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <div className="text-sm font-extrabold text-emerald-900">
                    All concepts in this filter are mastered!
                  </div>
                  <button
                    onClick={() => handleResetDrill('all')}
                    className="mt-3 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
                  >
                    Practice All Questions
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded bg-[#18293D] text-white">
                      Objective {activeItem.objective.code} · {activeItem.concept.title}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      Question {qIdx + 1} of {questionBank.length}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] font-bold text-[#18293D] leading-relaxed mb-4">
                    {activeItem.concept.quiz.question}
                  </p>

                  <div className="space-y-2">
                    {activeItem.concept.quiz.options.map((opt, idx) => {
                      const isPicked = selectedOption === idx;
                      const isCorrect = idx === activeItem.concept.quiz.correctIndex;
                      let style = 'bg-white border-slate-200 text-[#18293D] hover:border-[#1D68F5]';
                      if (selectedOption !== null) {
                        if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                        else if (isPicked) style = 'bg-red-50 border-red-400 text-red-900';
                        else style = 'bg-white/60 border-slate-200 text-slate-400';
                      }

                      return (
                        <button
                          key={idx}
                          disabled={selectedOption !== null}
                          onClick={() => handleChooseOption(idx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-[13px] font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${style}`}
                        >
                          <span>
                            <strong className="mr-2 font-mono">{String.fromCharCode(65 + idx)}.</strong>
                            {opt}
                          </span>
                          {selectedOption !== null && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {selectedOption !== null && isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="mt-4 rounded-xl bg-white border border-slate-200 p-3.5">
                      <div className="text-xs font-extrabold text-[#18293D] mb-1">
                        {selectedOption === activeItem.concept.quiz.correctIndex
                          ? 'Correct — Concept Marked Mastered!'
                          : 'Explanation & Exam Takeaway'}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {activeItem.concept.quiz.explanation}
                      </p>
                      <button
                        onClick={handleNext}
                        className="mt-3 px-4 py-2 rounded-lg bg-[#18293D] hover:bg-[#233953] text-white text-xs font-extrabold cursor-pointer"
                      >
                        Next Question →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-sm font-extrabold text-[#18293D]">
                  Quantitative Risk Calculator (SLE &amp; ALE)
                </h3>
                <p className="text-[11px] text-slate-500 mb-3">
                  <span className="font-mono font-bold text-[#1D68F5]">SLE = AV × EF</span> ·{' '}
                  <span className="font-mono font-bold text-[#0F968C]">ALE = SLE × ARO</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-[#18293D] mb-1">
                        <span>Asset Value (AV)</span>
                        <span className="font-mono text-[#1D68F5]">${assetValue.toLocaleString()}</span>
                      </div>
                      <input type="range" min={10000} max={1000000} step={10000} value={assetValue} onChange={(e) => setAssetValue(Number(e.target.value))} className="w-full accent-[#1D68F5]" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-[#18293D] mb-1">
                        <span>Exposure Factor (EF)</span>
                        <span className="font-mono text-[#1D68F5]">{exposureFactor}%</span>
                      </div>
                      <input type="range" min={5} max={100} step={5} value={exposureFactor} onChange={(e) => setExposureFactor(Number(e.target.value))} className="w-full accent-[#1D68F5]" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-[#18293D] mb-1">
                        <span>ARO (Events / Year)</span>
                        <span className="font-mono text-[#0F968C]">{aro.toFixed(2)}</span>
                      </div>
                      <input type="range" min={0.1} max={5} step={0.1} value={aro} onChange={(e) => setAro(Number(e.target.value))} className="w-full accent-[#0F968C]" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-[#18293D] mb-1">
                        <span>Annual Control Cost</span>
                        <span className="font-mono text-[#E87A14]">${controlCost.toLocaleString()}/yr</span>
                      </div>
                      <input type="range" min={5000} max={300000} step={5000} value={controlCost} onChange={(e) => setControlCost(Number(e.target.value))} className="w-full accent-[#E87A14]" />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-2.5">
                    <div className="rounded-xl bg-white border border-slate-200 p-3">
                      <div className="text-[10px] font-extrabold uppercase text-slate-400">Single Loss Expectancy (SLE)</div>
                      <div className="text-2xl font-black text-[#1D68F5] tabular-nums">${sle.toLocaleString()}</div>
                    </div>
                    <div className="rounded-xl bg-white border border-slate-200 p-3">
                      <div className="text-[10px] font-extrabold uppercase text-slate-400">Annualized Loss Expectancy (ALE)</div>
                      <div className="text-2xl font-black text-[#0F968C] tabular-nums">${ale.toLocaleString()} / yr</div>
                    </div>
                    <div className={`rounded-xl p-3 border text-xs font-bold ${controlWorthIt ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-amber-50 border-amber-300 text-amber-900'}`}>
                      {controlWorthIt
                        ? `Cost-Effective: $${controlCost.toLocaleString()}/yr < $${ale.toLocaleString()}/yr ALE.`
                        : `Do NOT Over-Spend: Control ($${controlCost.toLocaleString()}/yr) exceeds ALE ($${ale.toLocaleString()}/yr).`}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-sm font-extrabold text-[#18293D] mb-2">
                  MTBF = Total Uptime ÷ Breakdowns
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#18293D] mb-1">
                      <span>Uptime (hrs)</span>
                      <span className="font-mono">{totalUptimeHrs}h</span>
                    </div>
                    <input type="range" min={100} max={17520} step={100} value={totalUptimeHrs} onChange={(e) => setTotalUptimeHrs(Number(e.target.value))} className="w-full accent-[#7A35D8]" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#18293D] mb-1">
                      <span>Breakdowns</span>
                      <span className="font-mono">{breakdowns}</span>
                    </div>
                    <input type="range" min={1} max={20} step={1} value={breakdowns} onChange={(e) => setBreakdowns(Number(e.target.value))} className="w-full accent-[#7A35D8]" />
                  </div>
                  <div className="rounded-xl bg-white border border-purple-200 p-3 text-center">
                    <div className="text-[10px] font-extrabold uppercase text-slate-400">MTBF</div>
                    <div className="text-xl font-black text-[#7A35D8] tabular-nums">{mtbf.toLocaleString()} hrs</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

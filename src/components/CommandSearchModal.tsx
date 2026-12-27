import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, BookOpen, Compass, Play, Search, X } from 'lucide-react';
import { MESSER_LESSONS, OBJECTIVES_REGISTRY } from '../data/registry';
import { DeepDiveConcept, ObjectiveModule } from '../data/types';

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToObjective: (code: string) => void;
  onJumpToConcept: (code: string, concept: DeepDiveConcept) => void;
  onJumpToMesserNotes: (code: string) => void;
}

type SearchResultItem =
  | { kind: 'objective'; score: number; objective: ObjectiveModule }
  | { kind: 'concept'; score: number; objective: ObjectiveModule; concept: DeepDiveConcept }
  | { kind: 'lesson'; score: number; objectiveCode: string; lessonTitle: string; duration: string; overview: string };

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  onClose,
  onJumpToObjective,
  onJumpToConcept,
  onJumpToMesserNotes,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    const items: SearchResultItem[] = [];

    if (!q) {
      for (const obj of OBJECTIVES_REGISTRY.slice(0, 8)) {
        items.push({ kind: 'objective', score: 10, objective: obj });
      }
      return items;
    }

    for (const obj of OBJECTIVES_REGISTRY) {
      const objHay = `${obj.code} ${obj.title} ${obj.subtitle} ${obj.examFocus} ${obj.auditCorrections
        .map((a) => `${a.title} ${a.detail}`)
        .join(' ')}`.toLowerCase();

      if (objHay.includes(q)) {
        const boost = obj.code.includes(q) || obj.title.toLowerCase().includes(q) ? 100 : 60;
        items.push({ kind: 'objective', score: boost, objective: obj });
      }

      for (const c of obj.concepts) {
        const cHay = `${c.title} ${c.subtitle} ${c.summary} ${c.examTrap ?? ''} ${c.steps
          .map((s) => `${s.title} ${s.metric ?? ''} ${s.detail}`)
          .join(' ')}`.toLowerCase();
        if (cHay.includes(q)) {
          const boost = c.title.toLowerCase().includes(q) ? 95 : 70;
          items.push({ kind: 'concept', score: boost, objective: obj, concept: c });
        }
      }
    }

    for (const [code, lessons] of Object.entries(MESSER_LESSONS)) {
      if (code === '0.1') continue;
      for (const lesson of lessons) {
        const lHay = `${code} ${lesson.title} ${lesson.overview} ${lesson.sections
          .map((s) => `${s.heading} ${s.bullets.join(' ')}`)
          .join(' ')}`.toLowerCase();
        if (lHay.includes(q)) {
          const boost = lesson.title.toLowerCase().includes(q) ? 85 : 50;
          items.push({
            kind: 'lesson',
            score: boost,
            objectiveCode: code,
            lessonTitle: lesson.title,
            duration: lesson.duration,
            overview: lesson.overview,
          });
        }
      }
    }

    items.sort((a, b) => b.score - a.score);
    return items.slice(0, 30);
  }, [query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const activateItem = (item: SearchResultItem) => {
    if (item.kind === 'objective') onJumpToObjective(item.objective.code);
    else if (item.kind === 'concept') onJumpToConcept(item.objective.code, item.concept);
    else onJumpToMesserNotes(item.objectiveCode);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (results.length > 0 ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[selectedIdx]) {
        e.preventDefault();
        activateItem(results[selectedIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, selectedIdx]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/55 backdrop-blur-[2px] pt-[10vh] px-3"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <Search className="w-4 h-4 text-[#1D68F5] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 28 objectives, concepts, ports, exam traps & 121 Prof Messer lessons..."
            className="w-full bg-transparent text-sm text-[#18293D] font-semibold placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[11px] font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No matches found for <span className="font-bold text-[#18293D]">"{query}"</span>.
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              const rowClass = `w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition cursor-pointer ${
                isSelected ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50'
              }`;

              if (item.kind === 'objective') {
                return (
                  <button
                    key={`obj-${item.objective.code}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => activateItem(item)}
                    className={rowClass}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#18293D] text-white flex items-center justify-center text-[11px] font-black shrink-0 mt-0.5">
                        {item.objective.code}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-extrabold text-[#18293D] truncate">
                          {item.objective.title.replace(/^OBJECTIVE\s+\d\.\d:\s*/i, '')}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.objective.subtitle}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                );
              }

              if (item.kind === 'concept') {
                return (
                  <button
                    key={`con-${item.objective.code}-${item.concept.id}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => activateItem(item)}
                    className={rowClass}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] border border-[#99F6E4] text-[#0F968C] flex items-center justify-center shrink-0 mt-0.5">
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#18293D] text-white">
                            {item.objective.code}
                          </span>
                          <span className="text-[12.5px] font-extrabold text-[#18293D] truncate">
                            {item.concept.title}
                          </span>
                          {item.concept.isExamTrap && (
                            <span className="inline-flex items-center gap-0.5 text-[9.5px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                              <AlertTriangle className="w-2.5 h-2.5" />
                              Trap
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.concept.subtitle}</p>
                      </div>
                    </div>
                    <Compass className="w-4 h-4 text-[#0F968C] shrink-0" />
                  </button>
                );
              }

              return (
                <button
                  key={`les-${item.objectiveCode}-${item.lessonTitle}`}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => activateItem(item)}
                  className={rowClass}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#E87A14] text-white">
                          {item.objectiveCode}
                        </span>
                        <span className="text-[12.5px] font-extrabold text-[#18293D] truncate">
                          {item.lessonTitle}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        Prof Messer Lesson · {item.overview || 'Open full study notes'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_5_2 } from '../../../data/objectives/domain5/obj_5_2';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_5_2.concepts.find((c) => c.id === id) ?? OBJ_5_2.concepts[0];

/* ==========================================================================
   EXACT 5x5 QUALITATIVE MATRIX DATA (1:1 WITH 5.2-Risk-Management.jpg
   + EXAM-TRAP FIX: TOP LIKELIHOOD ROW = "Very High", NOT "Critical")
   ========================================================================== */
const LIKELIHOOD_ROWS = [
  { short: 'Very High', full: 'Very High (Almost Certain)', isTrapFix: true },
  { short: 'High', full: 'High', isTrapFix: false },
  { short: 'Medium', full: 'Medium', isTrapFix: false },
  { short: 'Low', full: 'Low', isTrapFix: false },
  { short: 'Very Low', full: 'Very Low (Rare)', isTrapFix: false },
] as const;

const IMPACT_COLS = [
  { short: 'V. Low', full: 'Very Low' },
  { short: 'Low', full: 'Low' },
  { short: 'Med', full: 'Medium' },
  { short: 'High', full: 'High' },
  { short: 'Critical', full: 'Critical' },
] as const;

type MatrixLevel = 'Low' | 'Med' | 'High' | 'Critical';

const HEATMAP_GRID: MatrixLevel[][] = [
  ['Low', 'Med', 'High', 'Critical', 'Critical'],
  ['Low', 'Med', 'High', 'High', 'Critical'],
  ['Low', 'Med', 'Med', 'High', 'High'],
  ['Low', 'Low', 'Med', 'Med', 'High'],
  ['Low', 'Low', 'Low', 'Low', 'Med'],
];

const CELL_STYLES: Record<MatrixLevel, string> = {
  Low: 'bg-[#86C78A] hover:bg-[#71BA76] text-[#143318]',
  Med: 'bg-[#F8D254] hover:bg-[#F3C532] text-[#453005]',
  High: 'bg-[#EE7B37] hover:bg-[#E26820] text-[#2A1103]',
  Critical: 'bg-[#D94336] hover:bg-[#C63326] text-white',
};

const LEVEL_BADGE_STYLES: Record<MatrixLevel, string> = {
  Low: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  Med: 'bg-amber-100 text-amber-800 border-amber-300',
  High: 'bg-orange-100 text-orange-800 border-orange-300',
  Critical: 'bg-rose-100 text-rose-800 border-rose-300',
};

/* ==========================================================================
   PROF MESSER QUANTITATIVE SCENARIOS (FROM obj_5_2.ts)
   ========================================================================== */
const QUANT_SCENARIOS = [
  {
    id: 'laptop',
    label: 'Messer: Stolen Laptop',
    av: '$1,000',
    ef: '1.0 (100%)',
    sle: '$1,000',
    aro: '7 / yr',
    ale: '$7,000 / yr',
    sleCaption: 'Cost of a single risk event',
    aleCaption: 'Total estimated annual loss',
  },
  {
    id: 'fire',
    label: 'Server Fire (ARO < 1)',
    av: '$200,000',
    ef: '0.30 (30%)',
    sle: '$60,000',
    aro: '0.1 (1/10 yrs)',
    ale: '$6,000 / yr',
    sleCaption: 'Cost of a single risk event',
    aleCaption: 'Total estimated annual loss',
  },
] as const;

const BIA_ITEMS = [
  { code: 'RPO', hint: 'Back: Data', step: 0 },
  { code: 'RTO', hint: 'Fwd: Ops', step: 1 },
  { code: 'MTTR', hint: 'Avg Repair', step: 2 },
  { code: 'MTBF', hint: 'Reliability', step: 3 },
] as const;

const ASSESSMENT_CADENCES = [
  { label: 'One-Time', step: 0 },
  { label: 'Ongoing', step: 1 },
  { label: 'Ad Hoc', step: 2 },
  { label: 'Scheduled', step: 3 },
  { label: 'Mandate', step: 3 },
] as const;

/* ==========================================================================
   4 RISK RESPONSES (1:1 COLORS & COPY WITH 5.2-Risk-Management.jpg)
   ========================================================================== */
const RISK_RESPONSES = [
  {
    key: 'mitigate',
    label: 'MITIGATE',
    desc: 'Implement controls / reduce risk',
    pillBg: 'bg-[#DF6B27] hover:bg-[#C95B1B]',
    ringColor: 'focus-visible:ring-[#DF6B27]',
    stepIndex: 0,
  },
  {
    key: 'transfer',
    label: 'TRANSFER',
    desc: 'Insurance / outsource to third party',
    pillBg: 'bg-[#0E8A86] hover:bg-[#0B7370]',
    ringColor: 'focus-visible:ring-[#0E8A86]',
    stepIndex: 1,
  },
  {
    key: 'avoid',
    label: 'AVOID',
    desc: 'Eliminate source / stop activity',
    pillBg: 'bg-[#7D3FA0] hover:bg-[#6A3389]',
    ringColor: 'focus-visible:ring-[#7D3FA0]',
    stepIndex: 0,
  },
  {
    key: 'accept',
    label: 'ACCEPT',
    desc: 'Acknowledge / retain risk without action',
    pillBg: 'bg-[#1B2A3E] hover:bg-[#111C2D]',
    ringColor: 'focus-visible:ring-[#1B2A3E]',
    stepIndex: 1,
  },
] as const;

/* ==========================================================================
   RISK REGISTER ROWS (5 EXACT COLUMNS: ID | Risk | Owner | Status | Response)
   ========================================================================== */
const REGISTER_ROWS = [
  {
    id: 'R-01',
    risk: 'Legacy Win OS',
    owner: 'IT Ops',
    status: 'Open',
    response: 'Mitigate',
    respClass: 'bg-[#FFF2E4] text-[#C2410C] border-[#FDBA74]',
  },
  {
    id: 'R-02',
    risk: 'Ransomware',
    owner: 'CISO',
    status: 'Active',
    response: 'Transfer',
    respClass: 'bg-[#E6F7F5] text-[#0F766E] border-[#5EEAD4]',
  },
  {
    id: 'R-03',
    risk: 'No-AV Device',
    owner: 'SecOps',
    status: 'Review',
    response: 'Avoid',
    respClass: 'bg-[#F5ECFC] text-[#6D28D9] border-[#D8B4FE]',
  },
] as const;

/* ==========================================================================
   CUSTOM STUDIO DUOTONE HEADER ICONS (MATCHING 5.2-Risk-Management.jpg 1:1)
   ========================================================================== */
const QualitativeHeaderIcon: React.FC = () => (
  <svg
    viewBox="0 0 46 46"
    className="w-10 h-10 shrink-0"
    aria-hidden="true"
  >
    {/* Semi-circular 4-zone risk speedometer gauge */}
    <path
      d="M 6 23 A 17 17 0 0 1 13.5 9 L 17.5 14.5 A 10.5 10.5 0 0 0 12.5 23 Z"
      fill="#7EC882"
      stroke="#1E293B"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M 13.5 9 A 17 17 0 0 1 23 6 L 23 12.5 A 10.5 10.5 0 0 0 17.5 14.5 Z"
      fill="#F8D254"
      stroke="#1E293B"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M 23 6 A 17 17 0 0 1 32.5 9 L 28.5 14.5 A 10.5 10.5 0 0 0 23 12.5 Z"
      fill="#EE7B37"
      stroke="#1E293B"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M 32.5 9 A 17 17 0 0 1 40 23 L 33.5 23 A 10.5 10.5 0 0 0 28.5 14.5 Z"
      fill="#D94336"
      stroke="#1E293B"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Animated gauge needle */}
    <g className="risk52-gauge-needle">
      <line
        x1="23"
        y1="23"
        x2="31.5"
        y2="14.5"
        stroke="#1E293B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="23" cy="23" r="2.7" fill="#1E293B" />
    </g>
    {/* Mini 2x4 heatmap grid below gauge */}
    <g transform="translate(6, 27)">
      <rect x="0" y="0" width="8.5" height="6.5" fill="#7EC882" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="8.5" y="0" width="8.5" height="6.5" fill="#F8D254" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="17" y="0" width="8.5" height="6.5" fill="#EE7B37" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="25.5" y="0" width="8.5" height="6.5" fill="#D94336" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="0" y="6.5" width="8.5" height="6.5" fill="#7EC882" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="8.5" y="6.5" width="8.5" height="6.5" fill="#7EC882" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="17" y="6.5" width="8.5" height="6.5" fill="#F8D254" stroke="#1E293B" strokeWidth="1.3" />
      <rect x="25.5" y="6.5" width="8.5" height="6.5" fill="#EE7B37" stroke="#1E293B" strokeWidth="1.3" />
    </g>
  </svg>
);

const QuantitativeHeaderIcon: React.FC = () => (
  <svg
    viewBox="0 0 46 46"
    className="w-10 h-10 shrink-0"
    aria-hidden="true"
  >
    {/* Calculator chassis */}
    <rect
      x="5"
      y="5"
      width="25"
      height="34"
      rx="4"
      fill="#8FA3B8"
      stroke="#1E293B"
      strokeWidth="1.7"
    />
    {/* Calculator LCD display */}
    <rect
      x="9"
      y="9"
      width="17"
      height="7"
      rx="1.5"
      fill="#EBF4FF"
      stroke="#1E293B"
      strokeWidth="1.3"
    />
    {/* 3x3 keypad buttons */}
    {[0, 1, 2].map((row) =>
      [0, 1, 2].map((col) => (
        <rect
          key={`${row}-${col}`}
          x={9.2 + col * 6}
          y={19.5 + row * 5.4}
          width="4.2"
          height="3.6"
          rx="0.8"
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.1"
        />
      )),
    )}
    {/* Overlapping Teal Gear */}
    <g className="risk52-calc-gear">
      <path
        d="M31.2 22.8 L34.8 22.8 L35.5 25.4 A7.8 7.8 0 0 1 37.6 26.3 L40 24.9 L42.5 27.4 L41.1 29.8 A7.8 7.8 0 0 1 42 31.9 L44.6 32.6 L44.6 36.2 L42 36.9 A7.8 7.8 0 0 1 41.1 39 L42.5 41.4 L40 43.9 L37.6 42.5 A7.8 7.8 0 0 1 35.5 43.4 L34.8 46 L31.2 46 L30.5 43.4 A7.8 7.8 0 0 1 28.4 42.5 L26 43.9 L23.5 41.4 L24.9 39 A7.8 7.8 0 0 1 24 36.9 L21.4 36.2 L21.4 32.6 L24 31.9 A7.8 7.8 0 0 1 24.9 29.8 L23.5 27.4 L26 24.9 L28.4 26.3 A7.8 7.8 0 0 1 30.5 25.4 Z"
        transform="translate(0,-1.4) scale(0.95)"
        fill="#0E8A86"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="31.35" cy="31.35" r="3.4" fill="#E6F7F5" stroke="#1E293B" strokeWidth="1.4" />
    </g>
  </svg>
);

const TreatmentHeaderIcon: React.FC = () => (
  <svg
    viewBox="0 0 46 46"
    className="w-10 h-10 shrink-0"
    aria-hidden="true"
  >
    {/* Connecting flowchart pipes */}
    <path
      d="M 13 21 L 20 21 L 20 11 L 28 11 M 20 21 L 20 31 L 25 31"
      fill="none"
      stroke="#1E293B"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Left Orange Circle Node */}
    <circle cx="9.5" cy="21" r="4.5" fill="#DF6B27" stroke="#1E293B" strokeWidth="1.6" />
    {/* Top-Right Orange Square Node */}
    <rect
      x="28"
      y="6.5"
      width="9"
      height="9"
      rx="2"
      fill="#F59E0B"
      stroke="#1E293B"
      strokeWidth="1.6"
    />
    {/* Bottom-Right Purple Clipboard */}
    <rect
      x="24.5"
      y="20.5"
      width="16"
      height="20.5"
      rx="2.5"
      fill="#C084FC"
      stroke="#1E293B"
      strokeWidth="1.6"
    />
    <rect
      x="29.5"
      y="18.5"
      width="6"
      height="3.5"
      rx="1"
      fill="#E2E8F0"
      stroke="#1E293B"
      strokeWidth="1.3"
    />
    <rect x="27" y="24" width="11" height="14.5" rx="1" fill="#FFFFFF" />
    {/* Mini checklist lines */}
    <path
      d="M 28.8 27.5 L 29.8 28.5 L 31.3 26.8 M 32.8 27.8 L 36.2 27.8 M 28.8 31.5 L 29.8 32.5 L 31.3 30.8 M 32.8 31.8 L 36.2 31.8 M 28.8 35.5 L 29.8 36.5 L 31.3 34.8 M 32.8 35.8 L 36.2 35.8"
      fill="none"
      stroke="#1E293B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClipboardMetalClip: React.FC = () => (
  <svg
    viewBox="0 0 88 30"
    className="w-[74px] h-[26px] drop-shadow-xs"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="risk52ClipGrad"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="0"
        x2="0"
        y2="30"
      >
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="55%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
    </defs>
    {/* Top arch + horizontal bar */}
    <path
      d="M 33 12 A 11 11 0 0 1 55 12 L 77 12 A 6 6 0 0 1 83 18 L 83 22 A 5 5 0 0 1 78 27 L 10 27 A 5 5 0 0 1 5 22 L 5 18 A 6 6 0 0 1 11 12 Z"
      fill="url(#risk52ClipGrad)"
      stroke="#334155"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Eyelet punch hole */}
    <circle cx="44" cy="12" r="4" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
  </svg>
);

export const Objective52VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number }>({ r: 0, c: 4 });
  const [scenarioIdx, setScenarioIdx] = useState(0);

  const activeScenario = QUANT_SCENARIOS[scenarioIdx];
  const activeLevel = HEATMAP_GRID[selectedCell.r][selectedCell.c];

  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      const animateMotionPacket = (
        selector: string,
        pathId: string,
        duration: number,
        initialProgress: number,
      ) => {
        const el = root.querySelector<SVGCircleElement>(selector);
        const pathEl = root.querySelector<SVGPathElement>(pathId);
        if (!el || !pathEl) return;
        const d = pathEl.getAttribute('d');
        if (!d || d.trim() === '') return;

        const tween = gsap.to(el, {
          duration,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(initialProgress);
        gsap.set(el, { opacity: 1 });
      };

      // Col 2: SLE -> ALE stepped S-curve packets (layered behind text pill)
      animateMotionPacket('.pkt-sle-ale-1', '#risk52-sle-to-ale', 2.4, 0.08);
      animateMotionPacket('.pkt-sle-ale-2', '#risk52-sle-to-ale', 2.4, 0.58);

      // Col 3: 4 Risk Response branching tree packets
      animateMotionPacket('.pkt-resp-0', '#risk52-branch-0', 2.1, 0.15);
      animateMotionPacket('.pkt-resp-1', '#risk52-branch-1', 1.8, 0.4);
      animateMotionPacket('.pkt-resp-2', '#risk52-branch-2', 1.8, 0.65);
      animateMotionPacket('.pkt-resp-3', '#risk52-branch-3', 2.1, 0.85);

      // Subtle living micro-motion on header studio icons & continuous monitoring badge
      gsap.to('.risk52-gauge-needle', {
        rotation: 12,
        svgOrigin: '23 23',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.risk52-calc-gear', {
        rotation: 360,
        svgOrigin: '31.35 31.35',
        duration: 14,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.risk52-monitor-spin', {
        rotation: 360,
        duration: 7,
        repeat: -1,
        ease: 'none',
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, trapLabel?: string) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    const showTrap = showExamTraps && (concept.isExamTrap || Boolean(trapLabel));
    if (!mastered && !showTrap) return null;

    return (
      <div className="absolute -top-2 -right-2 flex items-center gap-1 z-20 pointer-events-none">
        {mastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
            title="Concept mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showTrap && (
          <span
            className="px-1.5 h-5 rounded-full bg-[#D97706] text-white text-[9px] font-extrabold tracking-wide flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
            <span>{trapLabel ?? 'TRAP'}</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-2 sm:px-4 pt-1 pb-12"
    >
      {/* 3-Column Studio Card Architecture (1:1 with 5.2-Risk-Management.jpg) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* ==================================================================
            COLUMN 1 (BLUE) — QUALITATIVE RISK ANALYSIS / 01 • QUALITATIVE RISK
           ================================================================== */}
        <section className="rounded-[18px] border-2 border-[#1E64B5] bg-white shadow-[0_8px_26px_rgba(30,100,181,0.09)] flex flex-col overflow-hidden">
          {/* Light-Tinted Studio Header Band */}
          <header className="bg-[#EBF4FF] border-b-[1.8px] border-[#1E64B5] px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <QualitativeHeaderIcon />
              <div className="leading-tight">
                <h2 className="text-[14px] xl:text-[15px] font-extrabold tracking-[0.02em] uppercase text-[#111C2D]">
                  QUALITATIVE RISK ANALYSIS
                </h2>
                <p className="text-[12px] font-extrabold tracking-[0.03em] uppercase text-[#1E64B5] mt-0.5">
                  01 • QUALITATIVE RISK
                </p>
              </div>
            </div>
            {masteredIds.includes('5-2-qualitative-register') && (
              <span
                className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white shrink-0"
                title="Qualitative Risk mastered"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
          </header>

          {/* Body: Left 5x5 Heatmap + Right Stacked Inherent/Appetite Mini-Cards */}
          <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-[1.68fr_1fr] gap-2.5 items-stretch flex-1">
              {/* LEFT: Interactive 5x5 Likelihood x Impact Heatmap Matrix */}
              <div className="flex flex-col justify-between">
                <div>
                  {/* Top IMPACT title + subtle TRAP fix badge */}
                  <div className="flex items-center justify-between pl-[60px] mb-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#111C2D] mx-auto">
                      IMPACT
                    </span>
                    {showExamTraps && (
                      <span
                        className="px-1.5 py-0.5 rounded-full bg-amber-100 border border-amber-400 text-[#B45309] text-[8.5px] font-extrabold inline-flex items-center gap-0.5 shrink-0"
                        title="Audit fix: Top Likelihood row is Very High (NOT Critical)"
                      >
                        <AlertTriangle className="w-2.5 h-2.5" />
                        <span>TRAP</span>
                      </span>
                    )}
                  </div>

                  {/* Top X-axis labels */}
                  <div className="grid grid-cols-[60px_repeat(5,1fr)] gap-[2px] mb-1">
                    <span />
                    {IMPACT_COLS.map((col) => (
                      <span
                        key={`top-${col.short}`}
                        className="text-[8px] font-bold text-[#334155] text-center leading-tight whitespace-nowrap"
                      >
                        {col.short}
                      </span>
                    ))}
                  </div>

                  {/* Matrix rows with vertical LIKELIHOOD axis label */}
                  <div className="relative flex items-stretch">
                    {/* Rotated LIKELIHOOD vertical label */}
                    <div className="w-3.5 flex items-center justify-center shrink-0">
                      <span className="-rotate-90 whitespace-nowrap text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#111C2D]">
                        LIKELIHOOD
                      </span>
                    </div>

                    {/* 5x5 Grid */}
                    <div className="flex-1 flex flex-col gap-[2px]">
                      {HEATMAP_GRID.map((row, rIdx) => {
                        const rowMeta = LIKELIHOOD_ROWS[rIdx];
                        return (
                          <div
                            key={rowMeta.short}
                            className="grid grid-cols-[46px_repeat(5,1fr)] gap-[2px] items-center"
                          >
                            <span
                              className={`text-[8.5px] leading-tight text-right pr-1 whitespace-nowrap ${
                                rowMeta.isTrapFix
                                  ? 'font-extrabold text-[#B45309]'
                                  : 'font-bold text-[#334155]'
                              }`}
                              title={
                                rowMeta.isTrapFix
                                  ? 'Fixed from base image: Top Likelihood row is Very High, never Critical'
                                  : rowMeta.full
                              }
                            >
                              {rowMeta.short}
                            </span>

                            {row.map((level, cIdx) => {
                              const isActive =
                                selectedCell.r === rIdx && selectedCell.c === cIdx;
                              return (
                                <button
                                  key={`${rIdx}-${cIdx}`}
                                  type="button"
                                  onMouseEnter={() => setSelectedCell({ r: rIdx, c: cIdx })}
                                  onFocus={() => setSelectedCell({ r: rIdx, c: cIdx })}
                                  onClick={() =>
                                    onSelectConcept(byId('5-2-qualitative-register'), 0)
                                  }
                                  className={`h-[34px] text-[8px] tracking-[-0.02em] font-extrabold border border-[#334155]/35 transition-transform cursor-pointer flex items-center justify-center whitespace-nowrap ${
                                    CELL_STYLES[level]
                                  } ${
                                    isActive
                                      ? 'ring-2 ring-[#111C2D] scale-[1.06] z-10 rounded-[3px] shadow-sm'
                                      : 'rounded-[2px]'
                                  }`}
                                  title={`${rowMeta.full} Likelihood × ${IMPACT_COLS[cIdx].full} Impact = ${level}`}
                                >
                                  {level}
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom X-axis labels (matching 5.2-Risk-Management.jpg) */}
                  <div className="grid grid-cols-[60px_repeat(5,1fr)] gap-[2px] mt-1">
                    <span />
                    {IMPACT_COLS.map((col) => (
                      <span
                        key={`bot-${col.short}`}
                        className="text-[8px] font-bold text-[#334155] text-center leading-tight whitespace-nowrap"
                      >
                        {col.short}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Matrix Selection Readout + Impact Priority Anchor */}
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('5-2-qualitative-register'), 0)}
                  className="mt-2 w-full rounded-[9px] bg-[#F4F8FD] border border-[#BFDBFE] hover:border-[#1E64B5] px-2.5 py-1.5 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1 text-[9.5px]">
                    <span className="font-bold text-[#1E293B]">
                      {LIKELIHOOD_ROWS[selectedCell.r].short} ×{' '}
                      {IMPACT_COLS[selectedCell.c].full}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold border ${LEVEL_BADGE_STYLES[activeLevel]}`}
                    >
                      {activeLevel}
                    </span>
                  </div>
                  <div className="text-[8.5px] font-semibold text-[#475569] mt-0.5">
                    Priority: <span className="font-extrabold text-[#1E64B5]">Life</span> &gt; Property &gt; Safety &gt; Financial
                  </div>
                </button>
              </div>

              {/* RIGHT: 2 Studio Callout Mini-Cards (1:1 with 5.2-Risk-Management.jpg) */}
              <div className="flex flex-col justify-between gap-2.5">
                {/* Mini-Card 1: INHERENT vs. RESIDUAL RISK */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectConcept(byId('5-2-qualitative-register'), 1)}
                  className="group relative flex-1 text-center rounded-[12px] border-[1.6px] border-[#94A3B8] hover:border-[#1E64B5] bg-[#FAFBFD] hover:bg-[#F5F9FF] px-2.5 py-2.5 shadow-2xs transition-all cursor-pointer flex flex-col justify-between"
                >
                  {/* Left-pointing subtle callout notch toward heatmap (matching .jpg) */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[7px] top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-[#FAFBFD] group-hover:bg-[#F5F9FF] border-l-[1.6px] border-b-[1.6px] border-[#94A3B8] group-hover:border-[#1E64B5] transition-colors"
                  />
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.03em] text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                    INHERENT vs.
                    <br />
                    RESIDUAL RISK
                  </div>

                  <div className="my-1.5 space-y-1">
                    <div>
                      <div className="text-[10.5px] font-extrabold text-[#111C2D]">
                        Inherent Risk
                      </div>
                      <div className="text-[9.5px] text-[#475569] leading-tight">
                        Risk before controls
                      </div>
                    </div>

                    <div className="text-[#1E64B5] font-extrabold text-[11px] leading-none">
                      ↓
                    </div>

                    <div className="inline-block px-2 py-0.5 rounded-full bg-[#EBF4FF] border border-[#BFDBFE] text-[9px] font-bold text-[#1E64B5]">
                      Controls Applied
                    </div>

                    <div className="text-[#1E64B5] font-extrabold text-[11px] leading-none">
                      ↓
                    </div>

                    <div>
                      <div className="text-[10.5px] font-extrabold text-[#111C2D]">
                        Residual Risk
                      </div>
                      <div className="text-[9.5px] text-[#475569] leading-tight">
                        Risk remaining
                      </div>
                    </div>
                  </div>
                </motion.button>

                {/* Mini-Card 2: APPETITE vs. TOLERANCE */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectConcept(byId('5-2-qualitative-register'), 2)}
                  className="group relative flex-1 text-center rounded-[12px] border-[1.6px] border-[#94A3B8] hover:border-[#1E64B5] bg-[#FAFBFD] hover:bg-[#F5F9FF] px-2.5 py-2.5 shadow-2xs transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.03em] text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                    APPETITE vs.
                    <br />
                    TOLERANCE
                  </div>

                  <div className="mt-1.5">
                    <div className="text-[10.5px] font-extrabold text-[#111C2D]">
                      Risk Appetite
                    </div>
                    <div className="text-[9.2px] text-[#475569] leading-snug mt-0.5">
                      Strategic threshold / level of risk willing to accept
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 my-1">
                    <span className="flex-1 h-px bg-slate-200" />
                    <span className="text-[9px] font-bold text-slate-400">vs.</span>
                    <span className="flex-1 h-px bg-slate-200" />
                  </div>

                  <div>
                    <div className="text-[10.5px] font-extrabold text-[#111C2D]">
                      Risk Tolerance
                    </div>
                    <div className="text-[9.2px] text-[#475569] leading-snug mt-0.5">
                      Operational limit / maximum acceptable variance
                    </div>
                  </div>
                </motion.button>
              </div>
            </div>

            {/* Bottom Compact Strip: 5 Risk Assessment Types & Cadences (Completes OBJ_5_2 coverage) */}
            <div className="relative rounded-[11px] border-[1.5px] border-[#BFDBFE] bg-[#F4F8FD] px-2.5 py-2">
              {renderCardBadges('5-2-assessment-types')}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[#1E64B5]">
                  5 ASSESSMENT CADENCES
                </span>
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('5-2-assessment-types'), 0)}
                  className="text-[9.5px] font-bold text-[#1E64B5] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <span>Deep Dive</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {ASSESSMENT_CADENCES.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onSelectConcept(byId('5-2-assessment-types'), item.step)}
                    className="rounded-[6px] bg-white hover:bg-[#EBF4FF] border border-[#BFDBFE] hover:border-[#1E64B5] py-1 px-1 text-[9px] font-bold text-[#1E293B] hover:text-[#1E64B5] transition-colors cursor-pointer text-center"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            COLUMN 2 (TEAL) — QUANTITATIVE RISK MATH / 02 • QUANTITATIVE MATH
           ================================================================== */}
        <section className="rounded-[18px] border-2 border-[#0E8A86] bg-white shadow-[0_8px_26px_rgba(14,138,134,0.09)] flex flex-col overflow-hidden">
          {/* Light-Tinted Studio Header Band */}
          <header className="bg-[#E6F7F5] border-b-[1.8px] border-[#0E8A86] px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <QuantitativeHeaderIcon />
              <div className="leading-tight">
                <h2 className="text-[14px] xl:text-[15px] font-extrabold tracking-[0.02em] uppercase text-[#111C2D]">
                  QUANTITATIVE RISK MATH
                </h2>
                <p className="text-[12px] font-extrabold tracking-[0.03em] uppercase text-[#0E8A86] mt-0.5">
                  02 • QUANTITATIVE MATH
                </p>
              </div>
            </div>
            {masteredIds.includes('5-2-quantitative-math') && (
              <span
                className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white shrink-0"
                title="Quantitative Math mastered"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
          </header>

          {/* Body: Scenario Toggle + SLE Formula Card + S-Curve Connector + ALE Formula Card + BIA Bar */}
          <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
            {/* Compact Interactive Prof Messer Scenario Toggle */}
            <div className="flex items-center gap-1 rounded-[10px] bg-[#E6F7F5] border border-[#99F6E4] p-1">
              {QUANT_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioIdx(idx)}
                  className={`flex-1 py-1 px-2 rounded-[7px] text-[10px] font-extrabold transition-all cursor-pointer ${
                    scenarioIdx === idx
                      ? 'bg-[#0E8A86] text-white shadow-xs'
                      : 'text-[#0F4C4A] hover:bg-white/70'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            {/* Formula Stack: SLE Card -> Animated S-Curve Connector -> ALE Card */}
            <div className="flex flex-col items-center">
              {/* Formula Card 1: SLE = AV × EF */}
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-2-quantitative-math'), 1)}
                className="group relative w-full text-center rounded-[14px] border-2 border-[#0E8A86] bg-white px-4 py-3 shadow-[0_3px_12px_rgba(14,138,134,0.08)] hover:shadow-[0_6px_18px_rgba(14,138,134,0.16)] transition-all cursor-pointer"
              >
                {renderCardBadges('5-2-quantitative-math')}
                <div className="text-[24px] xl:text-[26px] font-black tracking-tight text-[#111C2D] font-mono leading-none">
                  SLE = AV × EF
                </div>
                <div className="mt-1.5 text-[12.5px] font-extrabold text-[#111C2D]">
                  Single Loss Expectancy
                </div>
                <div className="text-[10.5px] font-medium text-[#475569] mt-0.5">
                  Asset Value (AV) × Exposure Factor (EF)
                </div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-[8px] bg-[#E6F7F5] border border-[#99F6E4] px-3 py-1 text-[10.5px]">
                  <span className="font-semibold text-[#1E293B]">
                    {activeScenario.sleCaption}
                  </span>
                  <span className="font-mono font-extrabold text-[#0B7A75]">
                    {activeScenario.av} × {activeScenario.ef} = {activeScenario.sle}
                  </span>
                </div>
              </motion.button>

              {/* Signature Stepped S-Curve Connector: SLE feeds into ALE (1:1 with .jpg) */}
              <div className="w-full flex items-center justify-center pointer-events-none my-0.5">
                <svg
                  viewBox="0 0 320 50"
                  className="w-full max-w-[320px] h-[48px] overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="risk52TealArrow"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
                    </marker>
                    <filter id="risk52TealGlow" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2.2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* White halo + crisp stepped S-curve path */}
                  <path
                    d="M 218 0 L 218 17 Q 218 25 210 25 L 110 25 Q 102 25 102 33 L 102 46"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    id="risk52-sle-to-ale"
                    d="M 218 0 L 218 17 Q 218 25 210 25 L 110 25 Q 102 25 102 33 L 102 46"
                    stroke="#0E8A86"
                    strokeWidth="2.4"
                    fill="none"
                    strokeLinecap="round"
                    markerEnd="url(#risk52TealArrow)"
                  />

                  {/* Glowing GSAP packets layered BEHIND the text pill */}
                  {animationsEnabled && (
                    <g>
                      <circle
                        className="pkt-sle-ale-1"
                        opacity={0}
                        r="4"
                        fill="#2DD4BF"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        filter="url(#risk52TealGlow)"
                      />
                      <circle
                        className="pkt-sle-ale-2"
                        opacity={0}
                        r="3.5"
                        fill="#5EEAD4"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                        filter="url(#risk52TealGlow)"
                      />
                    </g>
                  )}

                  {/* Centered "SLE feeds into ALE" pill layered ABOVE packets */}
                  <g>
                    <rect
                      x="108"
                      y="13"
                      width="104"
                      height="24"
                      rx="8"
                      fill="#E6F7F5"
                      stroke="#0E8A86"
                      strokeWidth="1.4"
                    />
                    <text
                      x="160"
                      y="28.5"
                      textAnchor="middle"
                      fill="#111C2D"
                      fontSize="10"
                      fontWeight="700"
                    >
                      SLE feeds into ALE
                    </text>
                  </g>
                </svg>
              </div>

              {/* Formula Card 2: ALE = SLE × ARO */}
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-2-quantitative-math'), 3)}
                className="group relative w-full text-center rounded-[14px] border-2 border-[#0E8A86] bg-white px-4 py-3 shadow-[0_3px_12px_rgba(14,138,134,0.08)] hover:shadow-[0_6px_18px_rgba(14,138,134,0.16)] transition-all cursor-pointer"
              >
                {renderCardBadges('5-2-quantitative-math', 'ARO < 1 OK')}
                <div className="text-[24px] xl:text-[26px] font-black tracking-tight text-[#111C2D] font-mono leading-none">
                  ALE = SLE × ARO
                </div>
                <div className="mt-1.5 text-[12.5px] font-extrabold text-[#111C2D]">
                  Annualized Loss Expectancy
                </div>
                <div className="text-[10.5px] font-medium text-[#475569] mt-0.5">
                  Single Loss Expectancy (SLE) × Annual Rate of Occurrence (ARO)
                </div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-[8px] bg-[#E6F7F5] border border-[#99F6E4] px-3 py-1 text-[10.5px]">
                  <span className="font-semibold text-[#1E293B]">
                    {activeScenario.aleCaption}
                  </span>
                  <span className="font-mono font-extrabold text-[#0B7A75]">
                    {activeScenario.sle} × {activeScenario.aro} = {activeScenario.ale}
                  </span>
                </div>
              </motion.button>
            </div>

            {/* Bottom Compact Clickable BIA Bar (RPO / RTO / MTTR / MTBF) */}
            <div className="relative rounded-[11px] border-[1.5px] border-[#99F6E4] bg-[#F2FBFA] px-2.5 py-2">
              {renderCardBadges('5-2-bia-metrics')}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[9.5px] font-extrabold uppercase tracking-[0.05em] text-[#0E8A86] inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>BIA METRICS (RPO · RTO · MTTR · MTBF)</span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('5-2-bia-metrics'), 0)}
                  className="text-[9.5px] font-bold text-[#0E8A86] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <span>Timeline</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {BIA_ITEMS.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onSelectConcept(byId('5-2-bia-metrics'), item.step)}
                    className="rounded-[7px] bg-white hover:bg-[#E6F7F5] border border-[#99F6E4] hover:border-[#0E8A86] px-1.5 py-1 text-center transition-colors cursor-pointer"
                  >
                    <div className="text-[10.5px] font-black font-mono text-[#0B7A75] leading-tight">
                      {item.code}
                    </div>
                    <div className="text-[8.5px] font-semibold text-[#475569] leading-tight">
                      {item.hint}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            COLUMN 3 (ORANGE) — TREATMENT & REGISTRY / 03 • RISK RESPONSE & REGISTRY
           ================================================================== */}
        <section className="rounded-[18px] border-2 border-[#DF6B27] bg-white shadow-[0_8px_26px_rgba(223,107,39,0.10)] flex flex-col overflow-hidden">
          {/* Light-Tinted Studio Header Band */}
          <header className="bg-[#FFF2E4] border-b-[1.8px] border-[#DF6B27] px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <TreatmentHeaderIcon />
              <div className="leading-tight">
                <h2 className="text-[14px] xl:text-[15px] font-extrabold tracking-[0.02em] uppercase text-[#111C2D]">
                  TREATMENT &amp; REGISTRY
                </h2>
                <p className="text-[12px] font-extrabold tracking-[0.03em] uppercase text-[#DF6B27] mt-0.5">
                  03 • RISK RESPONSE &amp; REGISTRY
                </p>
              </div>
            </div>
            {masteredIds.includes('5-2-risk-responses') && (
              <span
                className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white shrink-0"
                title="Risk Responses mastered"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
          </header>

          {/* Body: Branching 4 Risk Responses + Clipboard-Styled Risk Register */}
          <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
            {/* TOP: 4 RISK RESPONSES with 4-Way Colored SVG Branch Tree */}
            <div className="relative pt-0.5">
              {renderCardBadges('5-2-risk-responses')}

              <div className="text-center text-[12.5px] font-extrabold uppercase tracking-[0.04em] text-[#111C2D]">
                4 RISK RESPONSES
              </div>

              {/* 4-Branch Color-Coded Connector Tree (1:1 with 5.2-Risk-Management.jpg) */}
              <div className="w-full pointer-events-none my-0.5">
                <svg
                  viewBox="0 0 380 42"
                  className="w-full h-[38px] overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <marker id="risk52ArrOrg" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#DF6B27" />
                    </marker>
                    <marker id="risk52ArrTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
                    </marker>
                    <marker id="risk52ArrPurp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7D3FA0" />
                    </marker>
                    <marker id="risk52ArrNavy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#1B2A3E" />
                    </marker>
                  </defs>

                  {/* Branch 0: MITIGATE (Orange) */}
                  <path
                    id="risk52-branch-0"
                    d="M 190 2 L 190 12 Q 190 19 182 19 L 54 19 Q 46 19 46 27 L 46 38"
                    fill="none"
                    stroke="#DF6B27"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    markerEnd="url(#risk52ArrOrg)"
                  />
                  {/* Branch 1: TRANSFER (Teal) */}
                  <path
                    id="risk52-branch-1"
                    d="M 190 2 L 190 12 Q 190 19 182 19 L 150 19 Q 142 19 142 27 L 142 38"
                    fill="none"
                    stroke="#0E8A86"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    markerEnd="url(#risk52ArrTeal)"
                  />
                  {/* Branch 2: AVOID (Purple) */}
                  <path
                    id="risk52-branch-2"
                    d="M 190 2 L 190 12 Q 190 19 198 19 L 230 19 Q 238 19 238 27 L 238 38"
                    fill="none"
                    stroke="#7D3FA0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    markerEnd="url(#risk52ArrPurp)"
                  />
                  {/* Branch 3: ACCEPT (Navy) */}
                  <path
                    id="risk52-branch-3"
                    d="M 190 2 L 190 12 Q 190 19 198 19 L 326 19 Q 334 19 334 27 L 334 38"
                    fill="none"
                    stroke="#1B2A3E"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    markerEnd="url(#risk52ArrNavy)"
                  />

                  {/* Glowing GSAP packets along each branch */}
                  {animationsEnabled && (
                    <g>
                      <circle className="pkt-resp-0" opacity={0} r="3.4" fill="#FB923C" stroke="#FFFFFF" strokeWidth="1.2" />
                      <circle className="pkt-resp-1" opacity={0} r="3.4" fill="#2DD4BF" stroke="#FFFFFF" strokeWidth="1.2" />
                      <circle className="pkt-resp-2" opacity={0} r="3.4" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1.2" />
                      <circle className="pkt-resp-3" opacity={0} r="3.4" fill="#64748B" stroke="#FFFFFF" strokeWidth="1.2" />
                    </g>
                  )}
                </svg>
              </div>

              {/* 4 Horizontal Color-Coded Pills + Sub-Captions */}
              <div className="grid grid-cols-4 gap-1.5">
                {RISK_RESPONSES.map((resp) => (
                  <motion.button
                    key={resp.key}
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      onSelectConcept(byId('5-2-risk-responses'), resp.stepIndex)
                    }
                    className={`group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 rounded-[8px] cursor-pointer ${resp.ringColor}`}
                  >
                    <span
                      className={`w-full py-1.5 px-1 rounded-[8px] text-[10px] font-black tracking-[0.04em] text-white shadow-xs transition-colors ${resp.pillBg}`}
                    >
                      {resp.label}
                    </span>
                    <span className="mt-1.5 text-[9px] font-semibold text-[#334155] leading-snug">
                      {resp.desc}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Optional Exam-Trap Callout for Policy Exemption vs. Exception */}
              {showExamTraps && (
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('5-2-risk-responses'), 2)}
                  className="mt-2 w-full rounded-[8px] bg-amber-50 hover:bg-amber-100/80 border border-amber-300 px-2.5 py-1 flex items-center justify-between gap-2 text-[9.5px] text-[#92400E] transition-colors cursor-pointer"
                >
                  <span className="font-bold">
                    Accept Trap: <strong className="font-extrabold">Exemption</strong> (permanent) vs.{' '}
                    <strong className="font-extrabold">Exception</strong> (temporary)
                  </span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" />
                </button>
              )}
            </div>

            {/* BOTTOM: Clipboard-Styled RISK REGISTER Table + Continuous Monitoring Badge */}
            <div className="relative pt-3 pb-2.5">
              {/* Top Metallic Clipboard Clip */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <ClipboardMetalClip />
              </div>

              {/* Outer Slate Clipboard Frame */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-2-qualitative-register'), 3)}
                className="group relative w-full text-left rounded-[14px] border-2 border-[#334155] bg-[#D8E1EB] p-2 pt-3.5 shadow-[0_4px_14px_rgba(30,41,59,0.10)] hover:shadow-[0_8px_20px_rgba(30,41,59,0.15)] transition-all cursor-pointer"
              >
                {/* Inner White Paper Sheet */}
                <div className="rounded-[8px] border-[1.5px] border-[#475569] bg-white px-2.5 pt-2.5 pb-4">
                  <div className="text-center text-[12px] font-extrabold uppercase tracking-[0.05em] text-[#111C2D] mb-2">
                    RISK REGISTER
                  </div>

                  {/* Crisp 5-Column Grid Table: ID | Risk | Owner | Status | Response */}
                  <div className="rounded-[6px] border border-[#94A3B8] overflow-hidden">
                    <div className="grid grid-cols-[36px_1.35fr_0.8fr_0.75fr_0.95fr] bg-[#F1F5F9] border-b border-[#94A3B8] text-[9px] font-extrabold text-[#111C2D]">
                      <span className="px-1.5 py-1.5 border-r border-[#CBD5E1]">ID</span>
                      <span className="px-1.5 py-1.5 border-r border-[#CBD5E1]">Risk</span>
                      <span className="px-1.5 py-1.5 border-r border-[#CBD5E1]">Owner</span>
                      <span className="px-1.5 py-1.5 border-r border-[#CBD5E1]">Status</span>
                      <span className="px-1.5 py-1.5">Response</span>
                    </div>

                    {REGISTER_ROWS.map((row, idx) => (
                      <div
                        key={row.id}
                        className={`grid grid-cols-[36px_1.35fr_0.8fr_0.75fr_0.95fr] items-center text-[9.5px] ${
                          idx < REGISTER_ROWS.length - 1
                            ? 'border-b border-[#CBD5E1]'
                            : ''
                        } ${idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}`}
                      >
                        <span className="px-1.5 py-1.5 font-mono font-bold text-[#475569] border-r border-[#E2E8F0]">
                          {row.id}
                        </span>
                        <span className="px-1.5 py-1.5 font-bold text-[#111C2D] border-r border-[#E2E8F0]">
                          {row.risk}
                        </span>
                        <span className="px-1.5 py-1.5 font-semibold text-[#475569] border-r border-[#E2E8F0]">
                          {row.owner}
                        </span>
                        <span className="px-1.5 py-1.5 font-semibold text-[#334155] border-r border-[#E2E8F0]">
                          {row.status}
                        </span>
                        <span className="px-1 py-1">
                          <span
                            className={`inline-block w-full text-center px-1 py-0.5 rounded-[4px] border text-[8.5px] font-extrabold ${row.respClass}`}
                          >
                            {row.response}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.button>

              {/* Overlapping Bottom "Continuous Monitoring" Badge (1:1 with .jpg) */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#FFF2E4] border-[1.5px] border-[#DF6B27] shadow-xs text-[10px] font-extrabold text-[#111C2D] whitespace-nowrap">
                  <RefreshCw className="risk52-monitor-spin w-3 h-3 text-[#DF6B27]" />
                  <span>Continuous Monitoring</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

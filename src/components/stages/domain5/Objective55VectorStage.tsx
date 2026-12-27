import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Crosshair,
  Radar,
  Swords,
} from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_5_5 } from '../../../data/objectives/domain5/obj_5_5';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_5_5.concepts.find((c) => c.id === id) ?? OBJ_5_5.concepts[0];

/* ============================================================================
   BESPOKE STUDIO DUOTONE SVG ICONS (1:1 WITH 5.5-Audits-and-Assessments.jpg)
   ============================================================================ */

const ScaleHeaderIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M14 4V23" stroke="#1E64B5" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M9.5 23H18.5" stroke="#1E64B5" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M6.5 8.5H21.5" stroke="#1E64B5" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14" cy="8.5" r="2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.6" />
    <path d="M6.5 8.5L3.8 15.5H9.2L6.5 8.5Z" stroke="#1E64B5" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M3.2 15.5C3.6 17.6 5 18.6 6.5 18.6C8 18.6 9.4 17.6 9.8 15.5H3.2Z" fill="#93C5FD" stroke="#1E64B5" strokeWidth="1.5" />
    <path d="M21.5 8.5L18.8 15.5H24.2L21.5 8.5Z" stroke="#1E64B5" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M18.2 15.5C18.6 17.6 20 18.6 21.5 18.6C23 18.6 24.4 17.6 24.8 15.5H18.2Z" fill="#93C5FD" stroke="#1E64B5" strokeWidth="1.5" />
  </svg>
);

const SocReportHeaderIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 4.5C7 3.7 7.7 3 8.5 3H16.8L21.5 7.7V23.5C21.5 24.3 20.8 25 20 25H8.5C7.7 25 7 24.3 7 23.5V4.5Z"
      fill="#FFF2E4"
      stroke="#DF6B27"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M16.5 3.2V8H21.3" stroke="#DF6B27" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M10.5 12H17.5M10.5 16H17.5M10.5 20H15" stroke="#DF6B27" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const BlueRibbonBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M8.5 14.5L7 21L10.5 19.2L12 21.5L13.5 19.2L17 21L15.5 14.5" fill="#BFDBFE" stroke="#1E64B5" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="12" cy="9.5" r="6.2" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
    <path d="M9.3 9.6L11.1 11.4L14.9 7.6" stroke="#1E64B5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TealShieldCheckIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.8L4.8 5.8V11.6C4.8 16.4 7.9 20.2 12 21.6C16.1 20.2 19.2 16.4 19.2 11.6V5.8L12 2.8Z"
      fill="#0E8A86"
      stroke="#0B716E"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M8.8 12.1L11 14.3L15.4 9.7" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AttestationCertIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 38 38" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4" width="23" height="28" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
    <path d="M9 10H22M9 14.5H22M9 19H17" stroke="#64748B" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M8.5 26.5C10 24.5 11.5 27.5 13 25.5C14.2 24 15.4 26.5 16.8 25.5" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M23.5 25.5L22 33L25.5 31L29 33L27.5 25.5" fill="#BFDBFE" stroke="#1E64B5" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="25.5" cy="22" r="5.8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
    <path d="M23 22.1L24.8 23.9L28.2 20.4" stroke="#1E64B5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FindingsDocIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 42 42" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="5" width="22" height="29" rx="2.5" fill="#F8FAFC" stroke="#334155" strokeWidth="1.8" />
    <path d="M11 11.5H23M11 16H23M11 20.5H18M11 25H16" stroke="#64748B" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="25.5" cy="24.5" r="7" fill="#EDE9FE" stroke="#334155" strokeWidth="2" />
    <path d="M22.2 24.5H28.8M22.2 27.2H26.5" stroke="#7D3FA0" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M30.8 29.8L36 35" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const ManagementResponseIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 42 42" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 9.5C5 7.8 6.3 6.5 8 6.5H19C20.7 6.5 22 7.8 22 9.5V16.5C22 18.2 20.7 19.5 19 19.5H12.5L8.2 23V19.5H8C6.3 19.5 5 18.2 5 16.5V9.5Z"
      fill="#7D3FA0"
      stroke="#581C87"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="10.2" cy="13" r="1.2" fill="#FFFFFF" />
    <circle cx="13.5" cy="13" r="1.2" fill="#FFFFFF" />
    <circle cx="16.8" cy="13" r="1.2" fill="#FFFFFF" />
    <rect x="18" y="14" width="17" height="22" rx="2.5" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
    <rect x="22.5" y="11.5" width="8" height="4" rx="1.5" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
    <path d="M21.5 21.5L23 23L25.5 20.2M27.5 22H31.5" stroke="#7D3FA0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21.5 26.8L23 28.3L25.5 25.5M27.5 27.3H31.5" stroke="#7D3FA0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21.5 32H31.5" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const CapWrenchIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 42 42" fill="none" className={className} aria-hidden="true">
    <rect x="11" y="5" width="21" height="27" rx="2.5" fill="#F8FAFC" stroke="#334155" strokeWidth="1.8" />
    <path
      d="M23.8 14.2C25.3 15.7 25.5 18 24.4 19.7L14.8 29.3C13.8 30.3 12.1 30.3 11.1 29.3C10.1 28.3 10.1 26.6 11.1 25.6L20.7 16C19.6 14.3 19.8 12 21.3 10.5C22.4 9.4 24 9 25.4 9.4L23.2 11.6L24.8 13.2L27 11C27.4 12.4 27 14 25.9 15.1"
      fill="#CBD5E1"
      stroke="#334155"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="30" cy="29" r="6.2" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M27.3 29.1L29.1 30.9L32.8 27.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ContinuousLoopIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 42 42" fill="none" className={className} aria-hidden="true">
    <g className="audit55-loop-spin">
      <path
        d="M11 21C11 15.5 15.5 11 21 11C24.5 11 27.6 12.8 29.4 15.6"
        stroke="#334155"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M25.4 15.8L30.2 16.8L30.5 11.8" fill="#334155" />
      <path
        d="M31 21C31 26.5 26.5 31 21 31C17.5 31 14.4 29.2 12.6 26.4"
        stroke="#7D3FA0"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M16.6 26.2L11.8 25.2L11.5 30.2" fill="#7D3FA0" />
    </g>
  </svg>
);

/* ============================================================================
   REMEDIATION STEP DATA (1:1 WITH 5.5-Audits-and-Assessments.jpg)
   ============================================================================ */

interface RemediationStepItem {
  num: string;
  title: string;
  sub: string;
  stepIndex: number;
  iconKey: 'findings' | 'management' | 'cap' | 'continuous';
}

const REMEDIATION_STEPS: RemediationStepItem[] = [
  {
    num: '1.',
    title: 'FINDINGS & EVIDENCE',
    sub: 'Identify gaps, collect evidence, note deficiencies',
    stepIndex: 2,
    iconKey: 'findings',
  },
  {
    num: '2.',
    title: 'MANAGEMENT RESPONSE',
    sub: 'Acknowledge findings, provide context & target dates',
    stepIndex: 2,
    iconKey: 'management',
  },
  {
    num: '3.',
    title: 'CORRECTIVE ACTION PLAN (CAP)',
    sub: 'Develop specific steps to remediate identified issues',
    stepIndex: 2,
    iconKey: 'cap',
  },
  {
    num: '4.',
    title: 'CONTINUOUS AUDITING',
    sub: 'Ongoing monitoring, re-testing, and compliance maintenance',
    stepIndex: 3,
    iconKey: 'continuous',
  },
];

interface ConnectorSegment {
  d: string;
}

interface MeasuredFlow {
  width: number;
  height: number;
  arrows: ConnectorSegment[];
}

export const Objective55VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const remGridRef = useRef<HTMLDivElement>(null);
  const remStepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [remFlow, setRemFlow] = useState<MeasuredFlow>({
    width: 0,
    height: 0,
    arrows: [],
  });

  // Dynamically measure exact inter-card gaps between the 4 remediation cards (like Objective 4.4)
  const recomputeRemConnectors = () => {
    const container = remGridRef.current;
    if (!container || window.innerWidth < 1024) {
      setRemFlow({ width: 0, height: 0, arrows: [] });
      return;
    }
    const cRect = container.getBoundingClientRect();
    const rects = remStepRefs.current.map((el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        left: r.left - cRect.left,
        right: r.right - cRect.left,
        cy: r.top - cRect.top + r.height / 2,
      };
    });

    if (rects.some((r) => !r)) return;

    const arrows: ConnectorSegment[] = [];
    for (let i = 0; i < 3; i += 1) {
      const a = rects[i]!;
      const b = rects[i + 1]!;
      const x1 = a.right + 4;
      const x2 = b.left - 4;
      if (x2 > x1 + 4) {
        const y = (a.cy + b.cy) / 2;
        arrows.push({ d: `M ${x1} ${y} L ${x2} ${y}` });
      }
    }

    setRemFlow({
      width: cRect.width,
      height: cRect.height,
      arrows,
    });
  };

  useLayoutEffect(() => {
    recomputeRemConnectors();
    const ro = new ResizeObserver(() => recomputeRemConnectors());
    if (remGridRef.current) ro.observe(remGridRef.current);
    window.addEventListener('resize', recomputeRemConnectors);
    const t = setTimeout(recomputeRemConnectors, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeRemConnectors);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeRemConnectors());
  }, []);

  // GSAP studio choreography: scale sway, SOC 2 Type II timeline packets, remediation inter-card packets
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const animatePacket = (
        selector: string,
        pathId: string,
        duration: number,
        startProgress = 0,
      ) => {
        const el = stageRef.current?.querySelector(selector) as SVGElement | null;
        const path = stageRef.current?.querySelector(pathId) as SVGPathElement | null;
        if (!el || !path) return;
        const d = path.getAttribute('d');
        if (!d || !d.trim()) return;
        const rect = path.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const tween = gsap.to(el, {
          duration,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(startProgress);
        gsap.set(el, { opacity: 1 });
      };

      // 1. Subtle executive balance sway on the hero scale illustration
      const scaleEl = stageRef.current?.querySelector('.audit55-scale-sway');
      if (scaleEl) {
        gsap.fromTo(
          scaleEl,
          { rotation: -1.8 },
          {
            rotation: 1.8,
            duration: 3.0,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: '50% 42%',
          },
        );
      }

      // 2. Type I Point-in-Time sonar pulse ring
      const sonarEl = stageRef.current?.querySelector('.soc55-type1-sonar');
      if (sonarEl) {
        gsap.fromTo(
          sonarEl,
          { scale: 0.9, opacity: 0.75, transformOrigin: '50% 50%' },
          {
            scale: 2.0,
            opacity: 0,
            duration: 2.1,
            repeat: -1,
            ease: 'power2.out',
            transformOrigin: '50% 50%',
          },
        );
      }

      // 3. SOC 2 Type II 6+ month operational effectiveness packets (zero delay, aligned via progress)
      animatePacket('.soc55-timeline-pkt-1', '#soc55-type2-path', 2.8, 0.08);
      animatePacket('.soc55-timeline-pkt-2', '#soc55-type2-path', 2.8, 0.58);

      // 4. Remediation DOM-measured purple inter-card arrow packets
      remFlow.arrows.forEach((_, idx) => {
        animatePacket(
          `.rem55-arrow-pkt-${idx}`,
          `#rem55-arrow-path-${idx}`,
          1.25,
          (idx * 0.31) % 1,
        );
      });

      // 5. Gentle continuous rotation on Step 4 Continuous Auditing cycle icon
      const loopEl = stageRef.current?.querySelector('.audit55-loop-spin');
      if (loopEl) {
        gsap.to(loopEl, {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled, remFlow], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, trapAccent = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    if (!mastered && !(showExamTraps && (concept.isExamTrap || trapAccent))) return null;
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
        {showExamTraps && (concept.isExamTrap || trapAccent) && (
          <span
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  const renderStepIcon = (key: RemediationStepItem['iconKey']) => {
    switch (key) {
      case 'findings':
        return <FindingsDocIcon className="w-10 h-10 shrink-0" />;
      case 'management':
        return <ManagementResponseIcon className="w-10 h-10 shrink-0" />;
      case 'cap':
        return <CapWrenchIcon className="w-10 h-10 shrink-0" />;
      case 'continuous':
        return <ContinuousLoopIcon className="w-10 h-10 shrink-0" />;
    }
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-2 sm:px-4 pt-1 pb-8 space-y-3.5"
    >
      {/* ====================================================================
          TOP ROW: 2 EQUAL STUDIO CARDS (AUDIT VS ASSESSMENT | SOC REPORTS)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* ------------------------------------------------------------------
            TOP-LEFT BLUE-ACCENT CARD — AUDIT VS. ASSESSMENT COMPARISON
           ------------------------------------------------------------------ */}
        <section className="relative lg:col-span-6 rounded-[14px] bg-white border border-slate-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-hidden">
          {/* Blue Top Accent Strip matching 5.5-Audits-and-Assessments.jpg */}
          <div className="h-[7px] w-full bg-gradient-to-r from-[#1D5FBF] via-[#1E64B5] to-[#2563EB] shrink-0" />

          <div className="px-5 pt-3.5 pb-4 flex-1 flex flex-col justify-between gap-2.5">
            {/* Panel Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <ScaleHeaderIcon className="w-6 h-6 shrink-0" />
                <h2 className="text-[15px] font-extrabold tracking-[0.025em] text-[#1E64B5] uppercase">
                  AUDIT VS. ASSESSMENT COMPARISON
                </h2>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {masteredIds.includes('5-5-audits-attestation') && (
                  <span
                    className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                    title="Audits & Attestation mastered"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                )}
                {showExamTraps && (
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId('5-5-audits-attestation'), 2)}
                    className="px-2 py-0.5 rounded-full bg-amber-500/12 border border-amber-400/70 text-amber-800 text-[9.5px] font-extrabold inline-flex items-center gap-1 hover:bg-amber-500/20 transition-colors cursor-pointer"
                    title="SY0-701 Exam Trap: Audit Committee runs formal Internal Audits too"
                  >
                    <AlertTriangle className="w-2.5 h-2.5 text-amber-600" />
                    <span>+ INTERNAL AUDIT COMMITTEE</span>
                  </button>
                )}
              </div>
            </div>

            {/* 3-Zone Visual Comparison: FORMAL AUDITS | HERO SCALE + ATTESTATION | ASSESSMENTS */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_186px_1fr] gap-2.5 items-center flex-1">
              {/* LEFT: FORMAL AUDITS (Blue) */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-audits-attestation'), 1)}
                className="group relative h-full text-left rounded-[11px] px-2.5 py-2 hover:bg-[#EFF6FF]/70 border border-transparent hover:border-blue-200/90 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="text-[14px] font-black tracking-[0.02em] text-[#1E64B5] uppercase group-hover:text-[#1D4ED8]">
                    FORMAL AUDITS
                  </div>
                  <div className="mt-1 text-[12px] font-bold text-[#0F172A] leading-snug">
                    Independent &amp; Objective
                    <br />
                    Evidence-Based Verification
                  </div>
                  <ul className="mt-2 space-y-1 text-[11.5px] text-slate-700 font-medium leading-snug">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1E64B5] font-bold">•</span>
                      <span>External Audits</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1E64B5] font-bold">•</span>
                      <span>Compliance (PCI, HIPAA, ISO)</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1E64B5] font-bold">•</span>
                      <span>Operational Audits</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1.5">
                  <BlueRibbonBadgeIcon className="w-5 h-5 shrink-0" />
                  <span className="text-[11.5px] font-bold text-[#1E293B]">
                    Third-Party Attestation
                  </span>
                </div>
              </motion.button>

              {/* CENTER: HERO SCALE ILLUSTRATION + BOTTOM ATTESTATION BADGE */}
              <div className="flex flex-col items-center justify-between gap-2.5 py-0.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('5-5-audits-attestation'), 0)}
                  className="relative flex items-center justify-center cursor-pointer focus:outline-none"
                  title="Inspect Audit vs. Assessment Independence Ladder"
                >
                  <div className="audit55-scale-sway w-[158px] sm:w-[172px] aspect-[540/454] flex items-center justify-center">
                    <img
                      src="/assets/hero-55-audit-scale.png"
                      alt="Audit vs Assessment Balance Scale"
                      className="w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(30,100,181,0.16)]"
                    />
                  </div>
                </motion.button>

                {/* Centered Bottom ATTESTATION Badge matching 5.5-Audits-and-Assessments.jpg */}
                <motion.button
                  type="button"
                  whileHover={{ y: -1.5, scale: 1.02 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectConcept(byId('5-5-audits-attestation'), 3)}
                  className="relative w-full max-w-[204px] text-left rounded-[10px] bg-[#F4F7FA] hover:bg-[#EFF6FF] border border-slate-300/90 hover:border-[#1E64B5] px-2.5 py-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all flex items-center gap-2 cursor-pointer"
                >
                  {renderCardBadges('5-5-audits-attestation')}
                  <AttestationCertIcon className="w-8 h-8 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-black tracking-[0.03em] text-[#0F172A] leading-tight">
                      ATTESTATION
                    </div>
                    <div className="text-[9.8px] font-medium text-slate-600 leading-tight mt-0.5">
                      Formal third-party verification of controls
                    </div>
                  </div>
                </motion.button>
              </div>

              {/* RIGHT: ASSESSMENTS (Teal) */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-audits-attestation'), 2)}
                className="group relative h-full text-left rounded-[11px] px-2.5 py-2 hover:bg-[#E6F7F5]/75 border border-transparent hover:border-teal-200/90 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="text-[14px] font-black tracking-[0.02em] text-[#0E8A86] uppercase group-hover:text-[#0B716E]">
                    ASSESSMENTS
                  </div>
                  <div className="mt-1 text-[12px] font-bold text-[#0F172A] leading-snug">
                    Internal &amp; Consultative
                    <br />
                    Gap-Finding &amp; Advisory
                  </div>
                  <ul className="mt-2 space-y-1 text-[11.5px] text-slate-700 font-medium leading-snug">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#0E8A86] font-bold">•</span>
                      <span>Internal Assessments</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#0E8A86] font-bold">•</span>
                      <span>Risk &amp; Vulnerability Reviews</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#0E8A86] font-bold">•</span>
                      <span>Self-Assessments</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1.5">
                  <TealShieldCheckIcon className="w-5 h-5 shrink-0" />
                  <span className="text-[11.5px] font-bold text-[#1E293B]">
                    Advisory / Self-Report
                  </span>
                </div>
              </motion.button>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            TOP-RIGHT ORANGE-ACCENT CARD — SOC REPORT BREAKDOWN & TIMELINES
           ------------------------------------------------------------------ */}
        <section className="relative lg:col-span-6 rounded-[14px] bg-white border border-slate-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-hidden">
          {/* Orange Top Accent Strip matching 5.5-Audits-and-Assessments.jpg */}
          <div className="h-[7px] w-full bg-gradient-to-r from-[#D9601E] via-[#DF6B27] to-[#EA782B] shrink-0" />

          <div className="px-5 pt-3.5 pb-4 flex-1 flex flex-col justify-between gap-3">
            {/* Panel Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <SocReportHeaderIcon className="w-6 h-6 shrink-0" />
                <h2 className="text-[15px] font-extrabold tracking-[0.025em] text-[#DF6B27] uppercase">
                  SOC REPORT BREAKDOWN &amp; TIMELINES
                </h2>
              </div>
              {masteredIds.includes('5-5-soc-remediation') && (
                <span
                  className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs shrink-0"
                  title="SOC Reports & Remediation mastered"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
              )}
            </div>

            {/* 3 SOC Columns: SOC 1 | Highlighted Orange SOC 2 | SOC 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-stretch">
              {/* SOC 1 */}
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-soc-remediation'), 0)}
                className="group text-center rounded-[10px] border border-orange-200/80 bg-white shadow-[0_3px_10px_rgba(15,23,42,0.05)] hover:shadow-md hover:border-[#DF6B27] transition-all flex flex-col overflow-hidden cursor-pointer"
              >
                <div className="w-full py-1.5 bg-[#FCE5D4] text-[#C85A1B] text-[14px] font-black tracking-[0.03em]">
                  SOC 1
                </div>
                <div className="px-2.5 py-2.5 flex-1 flex flex-col justify-center">
                  <div className="text-[11.5px] font-extrabold text-[#0F172A] leading-tight">
                    Financial Reporting
                  </div>
                  <div className="text-[10px] text-slate-600 leading-snug mt-1">
                    ICFR (Internal Control over Financial Reporting)
                  </div>
                </div>
              </motion.button>

              {/* SOC 2 (HIGHLIGHTED ORANGE) */}
              <motion.button
                type="button"
                whileHover={{ y: -2.5, scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-soc-remediation'), 0)}
                className="group relative text-center rounded-[10px] border-2 border-[#DF6B27] bg-white shadow-[0_6px_18px_rgba(223,107,39,0.18)] hover:shadow-[0_8px_22px_rgba(223,107,39,0.26)] transition-all flex flex-col overflow-visible cursor-pointer"
              >
                {renderCardBadges('5-5-soc-remediation', true)}
                <div className="w-full py-1.5 rounded-t-[8px] bg-gradient-to-r from-[#D9601E] to-[#E97428] text-white text-[14.5px] font-black tracking-[0.03em]">
                  SOC 2
                </div>
                <div className="px-2.5 py-2.5 flex-1 flex flex-col justify-center">
                  <div className="text-[11.5px] font-extrabold text-[#0F172A] leading-tight">
                    Trust Services Criteria
                  </div>
                  <div className="text-[10px] text-slate-700 leading-snug mt-1">
                    Security, Availability, Confidentiality, Processing Integrity, Privacy
                  </div>
                </div>
              </motion.button>

              {/* SOC 3 */}
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-soc-remediation'), 0)}
                className="group text-center rounded-[10px] border border-orange-200/80 bg-white shadow-[0_3px_10px_rgba(15,23,42,0.05)] hover:shadow-md hover:border-[#DF6B27] transition-all flex flex-col overflow-hidden cursor-pointer"
              >
                <div className="w-full py-1.5 bg-[#FCE5D4] text-[#C85A1B] text-[14px] font-black tracking-[0.03em]">
                  SOC 3
                </div>
                <div className="px-2.5 py-2.5 flex-1 flex flex-col justify-center">
                  <div className="text-[11.5px] font-extrabold text-[#0F172A] leading-tight">
                    Public Summary
                  </div>
                  <div className="text-[10px] text-slate-600 leading-snug mt-1">
                    General Use / Public-Facing Summary Report
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Animated Horizontal Timeline: SOC 2: TYPE I VS. TYPE II TIMELINE */}
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.995 }}
              onClick={() => onSelectConcept(byId('5-5-soc-remediation'), 1)}
              className="group relative w-full text-left rounded-[11px] bg-[#FAFBFD] hover:bg-[#FFF9F4] border border-slate-200/90 hover:border-[#DF6B27]/70 px-3 pt-2.5 pb-2 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11.5px] font-black tracking-[0.025em] text-[#0F172A] uppercase">
                  SOC 2: TYPE I VS. TYPE II TIMELINE
                </span>
                {showExamTraps && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold inline-flex items-center gap-1 shadow-xs">
                    <AlertTriangle className="w-2.5 h-2.5" />
                    <span>TYPE I = DESIGN · TYPE II = 6+ MOS</span>
                  </span>
                )}
              </div>

              <svg
                viewBox="0 0 560 108"
                className="w-full h-auto block overflow-visible"
                aria-label="SOC 2 Type I Point-in-Time vs Type II 6+ Months Timeline"
              >
                <defs>
                  <linearGradient
                    id="soc55SpanGrad"
                    gradientUnits="userSpaceOnUse"
                    x1="242"
                    y1="44"
                    x2="520"
                    y2="44"
                  >
                    <stop offset="0%" stopColor="#CBD5E1" />
                    <stop offset="50%" stopColor="#FED7AA" />
                    <stop offset="100%" stopColor="#FDBA74" />
                  </linearGradient>
                  <filter id="soc55Glow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Shaded Type II 6-Month Bar (behind axis & markers) */}
                <rect
                  x="242"
                  y="38"
                  width="278"
                  height="12"
                  rx="2"
                  fill="url(#soc55SpanGrad)"
                  opacity="0.72"
                />

                {/* MotionPath Spine for Type II Operational Effectiveness */}
                <path
                  id="soc55-type2-path"
                  d="M 244 44 L 518 44"
                  stroke="#DF6B27"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.88"
                />

                {/* Animated Glowing Compliance Evidence Packets (initialized opacity=0, layered behind markers & text) */}
                {animationsEnabled && (
                  <>
                    <circle
                      className="soc55-timeline-pkt-1"
                      r="4.2"
                      fill="#DF6B27"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      opacity={0}
                      filter="url(#soc55Glow)"
                    />
                    <circle
                      className="soc55-timeline-pkt-2"
                      r="3.6"
                      fill="#F59E0B"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                      opacity={0}
                      filter="url(#soc55Glow)"
                    />
                  </>
                )}

                {/* Main Horizontal Timeline Axis + Arrowhead */}
                <line
                  x1="12"
                  y1="44"
                  x2="544"
                  y2="44"
                  stroke="#334155"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 536 37.5 L 546 44 L 536 50.5"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Type II Vertical Boundary Ticks */}
                <line x1="242" y1="35" x2="242" y2="53" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="520" y1="35" x2="520" y2="53" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />

                {/* Top Dimension Span: JAN 1 — JUN 30 (6+ Months) */}
                <line x1="242" y1="14" x2="242" y2="26" stroke="#94A3B8" strokeWidth="1.4" />
                <line x1="520" y1="14" x2="520" y2="26" stroke="#94A3B8" strokeWidth="1.4" />
                <path d="M 294 20 H 246 M 252 16.5 L 246 20 L 252 23.5" fill="none" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 468 20 H 516 M 510 16.5 L 516 20 L 510 23.5" fill="none" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                <text
                  x="381"
                  y="24"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="11.2"
                  fontWeight="800"
                >
                  JAN 1 — JUN 30 (6+ Months)
                </text>

                {/* Type I Point-in-Time Marker (JAN 1) */}
                <text
                  x="124"
                  y="24"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="11.5"
                  fontWeight="800"
                >
                  JAN 1
                </text>
                {animationsEnabled && (
                  <circle
                    className="soc55-type1-sonar"
                    cx="124"
                    cy="44"
                    r="7"
                    fill="none"
                    stroke="#1E64B5"
                    strokeWidth="2"
                  />
                )}
                <path
                  d="M 124 31 C 118.8 31 115 34.8 115 39.6 C 115 45.2 124 53.5 124 53.5 C 124 53.5 133 45.2 133 39.6 C 133 34.8 129.2 31 124 31 Z"
                  fill="#334155"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <circle cx="124" cy="39.5" r="3.4" fill="#FFFFFF" />

                {/* Bottom Captions: TYPE I vs TYPE II */}
                <text x="124" y="72" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
                  TYPE I: Point-In-Time
                </text>
                <text x="124" y="87" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                  Evaluates control design &amp; suitability
                </text>
                <text x="124" y="100" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                  at a single specific date
                </text>

                <text x="381" y="72" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
                  TYPE II: Over Time (6+ Months)
                </text>
                <text x="381" y="87" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                  Evaluates operational effectiveness
                </text>
                <text x="381" y="100" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                  over a sustained period
                </text>
              </svg>
            </motion.button>
          </div>
        </section>
      </div>

      {/* ====================================================================
          BOTTOM FULL-WIDTH PURPLE CARD — AUDIT OUTCOME & REMEDIATION FLOW
         ==================================================================== */}
      <section className="relative rounded-[14px] bg-white border border-slate-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-hidden">
        {/* Purple Top Accent Strip matching 5.5-Audits-and-Assessments.jpg */}
        <div className="h-[7px] w-full bg-gradient-to-r from-[#6D28D9] via-[#7D3FA0] to-[#9333EA] shrink-0" />

        <div className="px-5 pt-3.5 pb-4 space-y-3.5">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[15px] font-extrabold tracking-[0.025em] text-[#7D3FA0] uppercase">
              AUDIT OUTCOME &amp; REMEDIATION FLOW
            </h2>
            <span className="text-[10.5px] font-semibold text-slate-500">
              Select any remediation stage or penetration testing topic to open interactive deep-dive
            </span>
          </div>

          {/* 4 Sequential Purple-Bordered Cards with DOM-Measured Animated Purple Arrows */}
          <div ref={remGridRef} className="relative">
            {/* DOM-Measured Purple Arrow Overlay (layered strictly behind cards/text at z-0) */}
            {remFlow.width > 0 && remFlow.arrows.length > 0 && (
              <svg
                width={remFlow.width}
                height={remFlow.height}
                viewBox={`0 0 ${remFlow.width} ${remFlow.height}`}
                className="hidden lg:block absolute inset-0 pointer-events-none z-0 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="arrowPurple55"
                    viewBox="0 0 12 12"
                    refX="9.5"
                    refY="6"
                    markerWidth="11"
                    markerHeight="11"
                    markerUnits="userSpaceOnUse"
                    orient="auto"
                  >
                    <path
                      d="M 1.5 1.5 L 10 6 L 1.5 10.5"
                      fill="none"
                      stroke="#7D3FA0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </marker>
                  <filter id="rem55Glow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {remFlow.arrows.map((seg, idx) => (
                  <g key={`rem-arrow-${idx}`}>
                    <path
                      id={`rem55-arrow-path-${idx}`}
                      d={seg.d}
                      stroke="#7D3FA0"
                      strokeWidth="2.3"
                      fill="none"
                      strokeLinecap="round"
                      markerEnd="url(#arrowPurple55)"
                    />
                    {animationsEnabled && (
                      <circle
                        className={`rem55-arrow-pkt-${idx}`}
                        r="3.8"
                        fill="#A855F7"
                        stroke="#FFFFFF"
                        strokeWidth="1.3"
                        opacity={0}
                        filter="url(#rem55Glow)"
                      />
                    )}
                  </g>
                ))}
              </svg>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-8">
              {REMEDIATION_STEPS.map((st, idx) => (
                <motion.button
                  key={st.num}
                  ref={(el) => {
                    remStepRefs.current[idx] = el;
                  }}
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectConcept(byId('5-5-soc-remediation'), st.stepIndex)}
                  className="group relative z-10 text-left bg-white rounded-[12px] border-[1.8px] border-[#7D3FA0] px-3.5 py-2.5 shadow-[0_3px_12px_rgba(125,63,160,0.08)] hover:shadow-[0_6px_18px_rgba(125,63,160,0.16)] hover:bg-[#FAF5FF] transition-all flex items-center gap-3 cursor-pointer"
                >
                  {renderStepIcon(st.iconKey)}
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-black text-[#0F172A] group-hover:text-[#6D28D9] leading-tight tracking-[0.01em]">
                      {st.num} {st.title}
                    </div>
                    <div className="text-[10.5px] text-slate-600 leading-snug mt-0.5">
                      {st.sub}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Sleek Prof Messer Penetration Testing Deep-Dive Pill Bar */}
          <div className="pt-2.5 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center gap-2.5">
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded-md bg-[#F5ECFC] border border-purple-200 text-[#7D3FA0] text-[10px] font-black uppercase tracking-[0.04em]">
                SY0-701 PEN TESTING
              </span>
              <span className="text-[10.5px] font-semibold text-slate-500 hidden xl:inline">
                Prof Messer Deep-Dives:
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 flex-1">
              {/* Pill 1: Known / Partial / Unknown */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.008 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-pentest-environments'))}
                className="group relative text-left rounded-full bg-[#F2FBF9] hover:bg-[#E6F7F5] border border-[#0E8A86]/45 hover:border-[#0E8A86] px-3.5 py-1.5 shadow-2xs transition-all flex items-center justify-between gap-2 cursor-pointer"
              >
                {renderCardBadges('5-5-pentest-environments')}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#0E8A86] text-white flex items-center justify-center shrink-0">
                    <Crosshair className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-extrabold text-[#0F172A] group-hover:text-[#0E8A86] leading-tight">
                      Known / Partial / Unknown
                    </div>
                    <div className="text-[9.8px] text-slate-600 leading-tight">
                      Environments &amp; Physical Boot Bypass
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0E8A86] shrink-0" />
              </motion.button>

              {/* Pill 2: Red / Blue / Purple */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.008 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-red-blue-purple'))}
                className="group relative text-left rounded-full bg-[#FFF7F0] hover:bg-[#FFF2E4] border border-[#DF6B27]/45 hover:border-[#DF6B27] px-3.5 py-1.5 shadow-2xs transition-all flex items-center justify-between gap-2 cursor-pointer"
              >
                {renderCardBadges('5-5-red-blue-purple')}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#DF6B27] text-white flex items-center justify-center shrink-0">
                    <Swords className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-extrabold text-[#0F172A] group-hover:text-[#C2410C] leading-tight">
                      Red / Blue / Purple
                    </div>
                    <div className="text-[9.8px] text-slate-600 leading-tight">
                      Offensive, Defensive &amp; Integrated Feedback
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#DF6B27] shrink-0" />
              </motion.button>

              {/* Pill 3: Passive / Active Recon */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.008 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('5-5-recon-passive-active'))}
                className="group relative text-left rounded-full bg-[#EFF6FF] hover:bg-[#E1EFFE] border border-[#1E64B5]/45 hover:border-[#1E64B5] px-3.5 py-1.5 shadow-2xs transition-all flex items-center justify-between gap-2 cursor-pointer"
              >
                {renderCardBadges('5-5-recon-passive-active', true)}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#1E64B5] text-white flex items-center justify-center shrink-0">
                    <Radar className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-extrabold text-[#0F172A] group-hover:text-[#1E64B5] leading-tight">
                      Passive / Active Recon
                    </div>
                    <div className="text-[9.8px] text-slate-600 leading-tight">
                      Zero-Log OSINT vs. Logged Probing
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#1E64B5] shrink-0" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

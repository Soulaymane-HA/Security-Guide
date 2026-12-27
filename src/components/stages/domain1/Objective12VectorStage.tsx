import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_1_2 } from '../../../data/objectives/domain1/obj_1_2';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_1_2.concepts.find((c) => c.id === id) ?? OBJ_1_2.concepts[0];

interface ZeroTrustPaths {
  width: number;
  height: number;
  peToPa: string;
  paToPe: string;
  paToPep: string;
  pepToPa: string;
  userToPep: string;
  pepToRes: string;
}

const EMPTY_ZT_PATHS: ZeroTrustPaths = {
  width: 0,
  height: 0,
  peToPa: '',
  paToPe: '',
  paToPep: '',
  pepToPa: '',
  userToPep: '',
  pepToRes: '',
};

export const Objective12VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const ztBodyRef = useRef<HTMLDivElement>(null);

  // Anchor refs for DOM-measured Zero Trust connector pipes
  const peRef = useRef<HTMLButtonElement>(null);
  const paRef = useRef<HTMLButtonElement>(null);
  const userBoxRef = useRef<HTMLDivElement>(null);
  const pepBoxRef = useRef<HTMLDivElement>(null);
  const resBoxRef = useRef<HTMLDivElement>(null);

  const [ztPaths, setZtPaths] = useState<ZeroTrustPaths>(EMPTY_ZT_PATHS);

  const recomputeZtPaths = () => {
    const container = ztBodyRef.current;
    if (!container) {
      setZtPaths(EMPTY_ZT_PATHS);
      return;
    }
    const cRect = container.getBoundingClientRect();
    if (cRect.width < 320 || cRect.height < 200) {
      setZtPaths(EMPTY_ZT_PATHS);
      return;
    }

    const rel = (el: HTMLElement | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
      return {
        left: r.left - cRect.left,
        right: r.right - cRect.left,
        top: r.top - cRect.top,
        bottom: r.bottom - cRect.top,
        cx: r.left - cRect.left + r.width / 2,
        cy: r.top - cRect.top + r.height / 2,
        w: r.width,
        h: r.height,
      };
    };

    const pe = rel(peRef.current);
    const pa = rel(paRef.current);
    const usr = rel(userBoxRef.current);
    const pep = rel(pepBoxRef.current);
    const res = rel(resBoxRef.current);

    if (!pe || !pa || !usr || !pep || !res) return;

    // 1. Control Plane bidirectional PE <-> PA (forming PDP)
    const cpY = (pe.cy + pa.cy) / 2;
    const peToPa = `M ${pe.right + 2} ${cpY - 7} L ${pa.left - 5} ${cpY - 7}`;
    const paToPe = `M ${pa.left - 2} ${cpY + 7} L ${pe.right + 5} ${cpY + 7}`;

    // 2. Non-crossing orthogonal stepped pipes: PA <-> PEP across Control/Data divider
    const yStart = pa.bottom + 1;
    const yEnd = pep.top - 3;
    const spanY = Math.max(24, yEnd - yStart);
    const yMidDown = yStart + spanY * 0.42;
    const yMidUp = yStart + spanY * 0.66;

    const buildVerticalStep = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      yMid: number
    ) => {
      const dx = x2 - x1;
      const dirX = dx >= 0 ? 1 : -1;
      const dirY = y2 >= y1 ? 1 : -1;
      if (Math.abs(dx) < 8) {
        return `M ${x1} ${y1} L ${x2} ${y2}`;
      }
      const r = Math.min(8, Math.abs(dx) / 2, Math.abs(yMid - y1) / 2, Math.abs(y2 - yMid) / 2);
      return [
        `M ${x1} ${y1}`,
        `L ${x1} ${yMid - dirY * r}`,
        `Q ${x1} ${yMid} ${x1 + dirX * r} ${yMid}`,
        `L ${x2 - dirX * r} ${yMid}`,
        `Q ${x2} ${yMid} ${x2} ${yMid + dirY * r}`,
        `L ${x2} ${y2}`,
      ].join(' ');
    };

    const paToPep = buildVerticalStep(pa.cx - 8, yStart, pep.cx - 8, yEnd, yMidDown);
    const pepToPa = buildVerticalStep(pep.cx + 8, yEnd + 2, pa.cx + 8, yStart + 3, yMidUp);

    // 3. Horizontal Data Plane flow: User/Device -> PEP -> Micro-segmented Resources
    const dpY = pep.cy;
    const userToPep = `M ${usr.right + 4} ${dpY} L ${pep.left - 5} ${dpY}`;
    const pepToRes = `M ${pep.right + 4} ${dpY} L ${res.left - 5} ${dpY}`;

    setZtPaths({
      width: cRect.width,
      height: cRect.height,
      peToPa,
      paToPe,
      paToPep,
      pepToPa,
      userToPep,
      pepToRes,
    });
  };

  useLayoutEffect(() => {
    recomputeZtPaths();
    const ro = new ResizeObserver(() => recomputeZtPaths());
    if (ztBodyRef.current) ro.observe(ztBodyRef.current);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeZtPaths);
    const t = window.setTimeout(recomputeZtPaths, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeZtPaths);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeZtPaths());
  }, []);

  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const scopeEl = stageRef.current;
      if (!scopeEl) return;

      const animateAlongPath = (targetSel: string, pathId: string, vars: gsap.TweenVars) => {
        const pathEl = scopeEl.querySelector<SVGPathElement>(`#${pathId}`);
        const targetEl = scopeEl.querySelector(targetSel);
        if (!pathEl || !targetEl) return;
        const dAttr = pathEl.getAttribute('d');
        if (!dAttr || dAttr.trim().length < 4) return;
        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        gsap.to(targetEl, {
          ...vars,
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
      };

      // CIA Triad continuous perimeter packet
      animateAlongPath('.d12-cia-packet', 'd12-cia-orbit', {
        duration: 5.4,
        repeat: -1,
        ease: 'none',
      });

      // Zero Trust DOM-measured pipes
      if (ztPaths.width > 0) {
        animateAlongPath('.d12-pkt-pe-pa', 'd12-path-pe-pa', {
          duration: 1.45,
          repeat: -1,
          ease: 'power1.inOut',
        });
        animateAlongPath('.d12-pkt-pa-pe', 'd12-path-pa-pe', {
          duration: 1.45,
          delay: 0.72,
          repeat: -1,
          ease: 'power1.inOut',
        });
        animateAlongPath('.d12-pkt-pa-pep', 'd12-path-pa-pep', {
          duration: 1.9,
          repeat: -1,
          ease: 'power1.inOut',
        });
        animateAlongPath('.d12-pkt-pep-pa', 'd12-path-pep-pa', {
          duration: 1.9,
          delay: 0.95,
          repeat: -1,
          ease: 'power1.inOut',
        });
        animateAlongPath('.d12-pkt-user-pep', 'd12-path-user-pep', {
          duration: 1.4,
          repeat: -1,
          ease: 'none',
        });
        animateAlongPath('.d12-pkt-pep-res', 'd12-path-pep-res', {
          duration: 1.4,
          delay: 0.55,
          repeat: -1,
          ease: 'none',
        });
      }

      // Subtle studio micro-animations (PE gear, PEP gate aura, Honeypot lure ring)
      if (scopeEl.querySelector('.d12-pe-gear')) {
        gsap.to('.d12-pe-gear', {
          rotate: 360,
          transformOrigin: '50% 50%',
          duration: 14,
          repeat: -1,
          ease: 'none',
        });
      }
      if (scopeEl.querySelector('.d12-pep-aura')) {
        gsap.to('.d12-pep-aura', {
          scale: 1.07,
          opacity: 0.78,
          transformOrigin: '50% 50%',
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (scopeEl.querySelector('.d12-lure-ring')) {
        gsap.to('.d12-lure-ring', {
          scale: 1.24,
          opacity: 0,
          transformOrigin: '50% 50%',
          duration: 2.2,
          repeat: -1,
          ease: 'power1.out',
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled, ztPaths], revertOnUpdate: true }
  );

  const renderBadges = (conceptId: string, forceTrap = false, trapTitle = 'High-yield SY0-701 Exam Trap') => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    const showTrap = showExamTraps && (Boolean(concept.isExamTrap) || forceTrap);
    if (!mastered && !showTrap) return null;
    return (
      <div className="absolute -top-2 -right-2 flex items-center gap-1 z-30">
        {mastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
            title="Quiz mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showTrap && (
          <span
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title={trapTitle}
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  const handleSvgKeyDown = (e: React.KeyboardEvent, conceptId: string, step: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectConcept(byId(conceptId), step);
    }
  };

  return (
    <div ref={stageRef} className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-[27.5%_45%_27.5%] gap-4 items-stretch">
        {/* ================================================================
            COLUMN 1 — CIA TRIAD & AAA (COBALT BLUE STUDIO PANEL)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#2563EB] bg-[#F4F8FF]/95 shadow-[0_8px_24px_rgba(30,100,181,0.10)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#1B57B0] to-[#2563EB] px-4 py-2.5 flex items-center justify-center gap-2 text-white shrink-0">
            <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0 opacity-90" fill="none" aria-hidden="true">
              <path d="M11 2.5L19.5 18H2.5L11 2.5z" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
              <circle cx="11" cy="13" r="2.2" fill="white" />
            </svg>
            <h2 className="text-[13.5px] font-extrabold tracking-[0.04em] uppercase">CIA TRIAD &amp; AAA</h2>
          </div>

          <div className="p-3.5 flex-1 flex flex-col justify-between gap-3 bg-white/80">
            {/* Equilateral CIA Triad + Center Non-Repudiation Circle */}
            <div className="relative w-full rounded-[12px] border border-[#BFDBFE] bg-white px-2 pt-2 pb-1.5 shadow-[0_2px_10px_rgba(30,100,181,0.05)]">
              {renderBadges(
                'd1-2-cia-nonrepudiation',
                true,
                'Digital Signatures prove Integrity + Origin (Non-Repudiation), NOT Confidentiality'
              )}

              <svg
                viewBox="0 0 300 244"
                className="w-full h-auto max-h-[252px] mx-auto overflow-visible select-none"
                fill="none"
              >
                <defs>
                  <linearGradient id="d12CiaBadgeBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F8FBFF" />
                    <stop offset="100%" stopColor="#EBF4FF" />
                  </linearGradient>
                  <filter id="d12BlueGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Outer Teal Equilateral Triangle Frame */}
                <path
                  id="d12-cia-orbit"
                  d="M 150 56 L 238 196 L 62 196 Z"
                  stroke="#0E8A86"
                  strokeWidth="3.6"
                  strokeLinejoin="round"
                  fill="#F0FDFA"
                  fillOpacity="0.38"
                />

                {/* Inner Teal Spokes Radiating to Center Non-Repudiation */}
                <line x1="150" y1="78" x2="150" y2="104" stroke="#0E8A86" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="88" y1="181" x2="112" y2="165" stroke="#0E8A86" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="212" y1="181" x2="188" y2="165" stroke="#0E8A86" strokeWidth="2.8" strokeLinecap="round" />

                {/* Animated GSAP Orbiting Security Packet */}
                {animationsEnabled && (
                  <circle
                    className="d12-cia-packet"
                    r="4.5"
                    fill="#14B8A6"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    filter="url(#d12BlueGlow)"
                  />
                )}

                {/* Center Circle: Non-Repudiation / Digital Signatures */}
                <g
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectConcept(byId('d1-2-cia-nonrepudiation'), 3)}
                  onKeyDown={(e) => handleSvgKeyDown(e, 'd1-2-cia-nonrepudiation', 3)}
                  className="cursor-pointer group"
                >
                  <title>Non-Repudiation via Digital Signatures (Integrity + Origin)</title>
                  <circle
                    cx="150"
                    cy="146"
                    r="43"
                    fill="#F1F5F9"
                    stroke="#475569"
                    strokeWidth="1.7"
                    className="transition-colors group-hover:fill-[#EFF6FF] group-hover:stroke-[#1E64B5]"
                  />
                  {/* Duotone Seal + Pen + Signature Squiggle */}
                  <g transform="translate(133, 111)">
                    <circle cx="15" cy="11" r="8" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.5" />
                    <circle cx="15" cy="11" r="4.6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.1" />
                    <path d="M12.5 17.5L10.5 24l4.5-2.2 4.5 2.2-2-6.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.2" strokeLinejoin="round" />
                    {/* Fountain Pen Nib */}
                    <path d="M27 5l4.2 4.2-9.5 9.5-4.8 1.1 1.1-4.8L27 5z" fill="#60A5FA" stroke="#1E293B" strokeWidth="1.3" strokeLinejoin="round" />
                    {/* Signature Squiggle */}
                    <path d="M1 24c2-4 4-4 5 0s3 2 5-1 3 1 5 0" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" fill="none" />
                  </g>
                  <text x="150" y="150" textAnchor="middle" fill="#0F172A" fontSize="9.6" fontWeight="800">
                    Non-Repudiation
                  </text>
                  <text x="150" y="162" textAnchor="middle" fill="#475569" fontSize="8.3" fontWeight="600">
                    Digital Signatures
                  </text>
                </g>

                {/* Top Vertex: Confidentiality */}
                <g
                  transform="translate(92, 6)"
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectConcept(byId('d1-2-cia-nonrepudiation'), 0)}
                  onKeyDown={(e) => handleSvgKeyDown(e, 'd1-2-cia-nonrepudiation', 0)}
                  className="cursor-pointer group"
                >
                  <title>Confidentiality — Prevent Unauthorized Disclosure</title>
                  <path
                    d="M58 2 L110 58 Q116 68 104 71 L12 71 Q0 68 6 58 Z"
                    fill="url(#d12CiaBadgeBg)"
                    stroke="#1E64B5"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                    className="transition-all group-hover:stroke-[#1D4ED8]"
                  />
                  {/* Duotone Padlock Icon */}
                  <path d="M51 34v-5.5a7 7 0 0114 0V34" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                  <rect x="46" y="33" width="24" height="17" rx="3.2" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.8" />
                  <circle cx="58" cy="40.5" r="2" fill="#1E293B" />
                  <path d="M58 42.5v3" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
                  <text x="58" y="63" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    Confidentiality
                  </text>
                </g>

                {/* Bottom-Left Vertex: Integrity */}
                <g
                  transform="translate(6, 156)"
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectConcept(byId('d1-2-cia-nonrepudiation'), 1)}
                  onKeyDown={(e) => handleSvgKeyDown(e, 'd1-2-cia-nonrepudiation', 1)}
                  className="cursor-pointer group"
                >
                  <title>Integrity — Prevent Unauthorized Modification</title>
                  <path
                    d="M50 2 L96 58 Q101 68 90 71 L10 71 Q-1 68 4 58 Z"
                    fill="url(#d12CiaBadgeBg)"
                    stroke="#1E64B5"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                    className="transition-all group-hover:stroke-[#1D4ED8]"
                  />
                  {/* Duotone Scalloped Seal + Checkmark */}
                  <circle cx="50" cy="36" r="12" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.8" strokeDasharray="3 1.5" />
                  <circle cx="50" cy="36" r="9.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.5" />
                  <path d="M45.5 36.2l3 3.1 6-6.2" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="50" y="63" textAnchor="middle" fill="#0F172A" fontSize="11.2" fontWeight="800">
                    Integrity
                  </text>
                </g>

                {/* Bottom-Right Vertex: Availability */}
                <g
                  transform="translate(194, 156)"
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectConcept(byId('d1-2-cia-nonrepudiation'), 2)}
                  onKeyDown={(e) => handleSvgKeyDown(e, 'd1-2-cia-nonrepudiation', 2)}
                  className="cursor-pointer group"
                >
                  <title>Availability — Ensure Continuous Uptime</title>
                  <path
                    d="M50 2 L96 58 Q101 68 90 71 L10 71 Q-1 68 4 58 Z"
                    fill="url(#d12CiaBadgeBg)"
                    stroke="#1E64B5"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                    className="transition-all group-hover:stroke-[#1D4ED8]"
                  />
                  {/* Duotone Stacked Servers + Uptime Clock Overlay */}
                  <rect x="35" y="24" width="24" height="7" rx="1.8" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.5" />
                  <rect x="35" y="33" width="24" height="7" rx="1.8" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.5" />
                  <rect x="35" y="42" width="24" height="6.5" rx="1.8" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.5" />
                  <circle cx="39.5" cy="27.5" r="1.1" fill="#1E293B" />
                  <circle cx="39.5" cy="36.5" r="1.1" fill="#1E293B" />
                  <circle cx="39.5" cy="45.2" r="1.1" fill="#1E293B" />
                  <line x1="44" y1="27.5" x2="54" y2="27.5" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
                  <line x1="44" y1="36.5" x2="52" y2="36.5" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
                  {/* Clock Badge */}
                  <circle cx="60" cy="42.5" r="6.8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
                  <path d="M60 39v3.8l2.5 1.4" stroke="#1E64B5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="50" y="63" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    Availability
                  </text>
                </g>
              </svg>
            </div>

            {/* AAA Stacked Pill Cards (Matching 1.2 Infographic) */}
            <div className="space-y-2 pt-0.5">
              <div className="flex items-center justify-center relative">
                <span className="text-[14px] font-black tracking-[0.06em] uppercase text-[#0F172A]">AAA</span>
                {masteredIds.includes('d1-2-aaa-device-auth') && (
                  <span
                    className="absolute right-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full"
                    title="AAA quiz mastered"
                  >
                    <CheckCircle2 className="w-3 h-3" /> Mastered
                  </span>
                )}
              </div>

              {/* Authentication */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectConcept(byId('d1-2-aaa-device-auth'), 0)}
                className="group w-full text-left bg-[#F8FAFC] hover:bg-white rounded-[10px] border-[1.6px] border-[#94A3B8] hover:border-[#1E64B5] px-3 py-2 shadow-xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer"
              >
                <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <circle cx="17.5" cy="10.5" r="5.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.7" />
                  <circle cx="18.8" cy="9.2" r="1.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
                  <path d="M13.5 14.5L5.5 22.5M8.5 19.5l2.6 2.6M11 17l2.2 2.2" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-tight">
                    Authentication
                  </div>
                  <div className="text-[10px] font-medium text-slate-500 truncate">
                    Verify Identity &amp; CA Device Certs
                  </div>
                </div>
              </motion.button>

              {/* Authorization */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectConcept(byId('d1-2-aaa-device-auth'), 2)}
                className="group w-full text-left bg-[#F8FAFC] hover:bg-white rounded-[10px] border-[1.6px] border-[#94A3B8] hover:border-[#1E64B5] px-3 py-2 shadow-xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer"
              >
                <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <rect x="3.5" y="7" width="21" height="15" rx="2.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.7" />
                  <rect x="11.5" y="4" width="5" height="3.5" rx="1" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.3" />
                  <circle cx="9.5" cy="13.5" r="2.3" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.3" />
                  <path d="M6.5 19c.4-1.8 1.5-2.6 3-2.6s2.6.8 3 2.6" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
                  <path d="M15 12h6.5M15 15.5h6.5M15 18.5h4.2" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-tight">
                    Authorization
                  </div>
                  <div className="text-[10px] font-medium text-slate-500 truncate">
                    Roles, Groups &amp; Permissions
                  </div>
                </div>
              </motion.button>

              {/* Accounting */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectConcept(byId('d1-2-aaa-device-auth'), 3)}
                className="group w-full text-left bg-[#F8FAFC] hover:bg-white rounded-[10px] border-[1.6px] border-[#94A3B8] hover:border-[#1E64B5] px-3 py-2 shadow-xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer"
              >
                <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <rect x="6" y="5.5" width="16" height="19" rx="2.2" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.7" />
                  <rect x="10.5" y="3.5" width="7" height="3.8" rx="1.2" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.4" />
                  <path d="M9.5 11.5h9M9.5 15.5h9M9.5 19.5h6" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-tight">
                    Accounting
                  </div>
                  <div className="text-[10px] font-medium text-slate-500 truncate">
                    Session Logs &amp; Forensic Audit Trail
                  </div>
                </div>
              </motion.button>
            </div>
          </div>
        </section>

        {/* ================================================================
            COLUMN 2 — ZERO TRUST ARCHITECTURE (ORANGE STUDIO PANEL)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#DF6B27] bg-[#FFF8F2]/95 shadow-[0_8px_24px_rgba(223,107,39,0.11)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#D9601E] to-[#EE7324] px-4 py-2.5 flex items-center justify-center gap-2 text-white shrink-0">
            <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0 opacity-90" fill="none" aria-hidden="true">
              <path d="M11 2.2l6.8 2.8v5c0 4.2-2.7 7.2-6.8 8.7-4.1-1.5-6.8-4.5-6.8-8.7V5L11 2.2z" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.7" />
              <rect x="8.5" y="9.5" width="5" height="4.2" rx="1" fill="white" />
              <path d="M9.6 9.5V8.2a1.4 1.4 0 012.8 0v1.3" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <h2 className="text-[13.5px] font-extrabold tracking-[0.04em] uppercase">ZERO TRUST ARCHITECTURE</h2>
          </div>

          <div ref={ztBodyRef} className="relative p-4 flex-1 flex flex-col justify-between bg-white/85">
            {/* DOM-Measured Crisp Connector Pipes Overlay (Zero Floating Arrows) */}
            {ztPaths.width > 0 && (
              <svg
                width={ztPaths.width}
                height={ztPaths.height}
                viewBox={`0 0 ${ztPaths.width} ${ztPaths.height}`}
                className="absolute inset-0 pointer-events-none z-20 overflow-visible"
                fill="none"
              >
                <defs>
                  <marker id="ztArrOrange" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#DF6B27" />
                  </marker>
                  <marker id="ztArrBlue" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#1E64B5" />
                  </marker>
                  <marker id="ztArrSlate" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#334155" />
                  </marker>
                  <marker id="ztArrTeal" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
                  </marker>
                  <filter id="ztPacketGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Control Plane Bidirectional PE <-> PA */}
                <path d={ztPaths.peToPa} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
                <path
                  id="d12-path-pe-pa"
                  d={ztPaths.peToPa}
                  stroke="#DF6B27"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#ztArrOrange)"
                />
                <path d={ztPaths.paToPe} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
                <path
                  id="d12-path-pa-pe"
                  d={ztPaths.paToPe}
                  stroke="#1E64B5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#ztArrBlue)"
                />

                {/* Orthogonal Stepped PA <-> PEP Bridge */}
                <path d={ztPaths.paToPep} stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
                <path
                  id="d12-path-pa-pep"
                  d={ztPaths.paToPep}
                  stroke="#334155"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  markerEnd="url(#ztArrSlate)"
                />
                <path d={ztPaths.pepToPa} stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
                <path
                  id="d12-path-pep-pa"
                  d={ztPaths.pepToPa}
                  stroke="#0E8A86"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  markerEnd="url(#ztArrTeal)"
                />

                {/* Data Plane Horizontal Flow: User -> PEP -> Resources */}
                <path d={ztPaths.userToPep} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
                <path
                  id="d12-path-user-pep"
                  d={ztPaths.userToPep}
                  stroke="#334155"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#ztArrSlate)"
                />
                <path d={ztPaths.pepToRes} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
                <path
                  id="d12-path-pep-res"
                  d={ztPaths.pepToRes}
                  stroke="#0E8A86"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd="url(#ztArrTeal)"
                />

                {/* Live GSAP Glowing Signal Packets */}
                {animationsEnabled && (
                  <>
                    <circle className="d12-pkt-pe-pa" r="3.8" fill="#FB923C" stroke="#FFFFFF" strokeWidth="1.4" filter="url(#ztPacketGlow)" />
                    <circle className="d12-pkt-pa-pe" r="3.8" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.4" filter="url(#ztPacketGlow)" />
                    <circle className="d12-pkt-pa-pep" r="3.8" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.4" filter="url(#ztPacketGlow)" />
                    <circle className="d12-pkt-pep-pa" r="3.8" fill="#2DD4BF" stroke="#FFFFFF" strokeWidth="1.4" filter="url(#ztPacketGlow)" />
                    <circle className="d12-pkt-user-pep" r="3.8" fill="#FB923C" stroke="#FFFFFF" strokeWidth="1.4" filter="url(#ztPacketGlow)" />
                    <circle className="d12-pkt-pep-res" r="3.8" fill="#2DD4BF" stroke="#FFFFFF" strokeWidth="1.4" filter="url(#ztPacketGlow)" />
                  </>
                )}
              </svg>
            )}

            {/* TOP HALF: CONTROL PLANE (Decisions · PDP) */}
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <div className="text-[13px] font-black tracking-[0.04em] uppercase text-[#0F172A] leading-tight">
                    CONTROL PLANE
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600">
                    (Decisions · Policy Decision Point / PDP)
                  </div>
                </div>
                {showExamTraps && (
                  <span
                    className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-1 shadow-xs shrink-0"
                    title="NIST SP 800-207 Audit Fix: PE and PA communicate bidirectionally to form the PDP"
                  >
                    <AlertTriangle className="w-2.5 h-2.5" />
                    <span>PE ↔ PA (PDP)</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-12 px-3 sm:px-5">
                {/* Policy Engine (PE) */}
                <motion.button
                  ref={peRef}
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onSelectConcept(byId('d1-2-zero-trust'), 2)}
                  className="group relative bg-[#F8FAFC] hover:bg-white rounded-[12px] border-[1.7px] border-[#94A3B8] hover:border-[#DF6B27] px-3 py-3 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center cursor-pointer"
                >
                  {/* Crisp 8-Tooth Duotone Gear */}
                  <svg viewBox="0 0 42 42" className="w-10 h-10 mb-1.5" fill="none" aria-hidden="true">
                    <g className="d12-pe-gear">
                      <path
                        d="M18.5 4h5l1 4.2a12.5 12.5 0 013.6 1.5l3.6-2.2 3.5 3.5-2.2 3.6c.6 1.1 1.1 2.3 1.5 3.6l4.2 1v5l-4.2 1a12.5 12.5 0 01-1.5 3.6l2.2 3.6-3.5 3.5-3.6-2.2a12.5 12.5 0 01-3.6 1.5l-1 4.2h-5l-1-4.2a12.5 12.5 0 01-3.6-1.5l-3.6 2.2-3.5-3.5 2.2-3.6a12.5 12.5 0 01-1.5-3.6l-4.2-1v-5l4.2-1a12.5 12.5 0 011.5-3.6l-2.2-3.6 3.5-3.5 3.6 2.2a12.5 12.5 0 013.6-1.5l1-4.2z"
                        fill="#CBD5E1"
                        stroke="#1E293B"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                    </g>
                    <circle cx="21" cy="21" r="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.9" />
                  </svg>
                  <div className="text-[13px] font-extrabold text-[#0F172A] group-hover:text-[#C2410C] leading-tight">
                    Policy Engine
                  </div>
                  <div className="text-[11.5px] font-bold text-slate-600">(PE)</div>
                </motion.button>

                {/* Policy Administrator (PA) */}
                <motion.button
                  ref={paRef}
                  type="button"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onSelectConcept(byId('d1-2-zero-trust'), 2)}
                  className="group relative bg-[#F8FAFC] hover:bg-white rounded-[12px] border-[1.7px] border-[#94A3B8] hover:border-[#DF6B27] px-3 py-3 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center cursor-pointer"
                >
                  {/* Crisp Half-Orange Half-Slate Shield matching 1.2 Infographic */}
                  <svg viewBox="0 0 42 42" className="w-10 h-10 mb-1.5" fill="none" aria-hidden="true">
                    <path
                      d="M21 4.5l12.5 5v9.8c0 7.8-5.1 13.4-12.5 16.5-7.4-3.1-12.5-8.7-12.5-16.5V9.5l12.5-5z"
                      fill="#CBD5E1"
                      stroke="#1E293B"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 7.6l9.6 3.9v7.7c0 6.1-3.9 10.6-9.6 13.2V7.6z"
                      fill="#DF6B27"
                    />
                  </svg>
                  <div className="text-[13px] font-extrabold text-[#0F172A] group-hover:text-[#C2410C] leading-tight">
                    Policy Administrator
                  </div>
                  <div className="text-[11.5px] font-bold text-slate-600">(PA)</div>
                </motion.button>
              </div>
            </div>

            {/* CONTROL / DATA PLANE DASHED DIVIDER (Generous Channel for Stepped PA <-> PEP Pipes) */}
            <div className="relative z-10 py-6 flex items-center">
              <div className="w-full border-t-[2px] border-dashed border-slate-300" />
            </div>

            {/* BOTTOM HALF: DATA PLANE (Enforcement) */}
            <div className="relative z-10">
              <div className="mb-2.5">
                <div className="text-[13px] font-black tracking-[0.04em] uppercase text-[#0F172A] leading-tight">
                  DATA PLANE
                </div>
                <div className="text-[11px] font-semibold text-slate-600">(Enforcement)</div>
              </div>

              <div className="grid grid-cols-[1fr_1.15fr_1.22fr] gap-7 items-start">
                {/* 1. User / Device */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('d1-2-aaa-device-auth'), 1)}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  title="User & Managed Device Authentication (X.509 Certificates)"
                >
                  <div
                    ref={userBoxRef}
                    className="w-full h-[106px] rounded-[12px] bg-[#F8FAFC] group-hover:bg-white border border-slate-200 group-hover:border-[#DF6B27] flex items-center justify-center p-2 transition-all shadow-xs group-hover:shadow-md"
                  >
                    <svg viewBox="0 0 88 58" className="w-full max-w-[88px] h-auto" fill="none" aria-hidden="true">
                      {/* Laptop */}
                      <rect x="6" y="13" width="34" height="23" rx="2.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" />
                      <rect x="10" y="17" width="26" height="15" rx="1" fill="#F8FAFC" />
                      <path d="M2 39h42l-2.5 3.5H4.5L2 39z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
                      {/* Smartphone */}
                      <rect x="33" y="21" width="14" height="24" rx="2.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
                      <line x1="38" y1="41.5" x2="42" y2="41.5" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
                      {/* User Silhouette */}
                      <circle cx="67" cy="18" r="8" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" />
                      <path
                        d="M52 46c0-7.5 6.4-12.5 15-12.5S82 38.5 82 46z"
                        fill="#CBD5E1"
                        stroke="#1E293B"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="text-[12px] font-extrabold text-[#0F172A] group-hover:text-[#C2410C] leading-tight mt-2">
                    User / Device
                  </div>
                </motion.button>

                {/* 2. Policy Enforcement Point (PEP) Studio Hero Gate */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('d1-2-zero-trust'), 3)}
                  className="group relative flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  title="Inspect Zero Trust Policy Enforcement Point (PEP)"
                >
                  {renderBadges(
                    'd1-2-zero-trust',
                    true,
                    'PEP lives in the Data Plane and enforces per-session allow/deny commands from PA'
                  )}

                  <div
                    ref={pepBoxRef}
                    className="relative w-full h-[106px] flex items-center justify-center"
                  >
                    {animationsEnabled && (
                      <svg
                        viewBox="0 0 110 110"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="55"
                          cy="55"
                          r="42"
                          fill="#FB923C"
                          fillOpacity="0.14"
                          stroke="#DF6B27"
                          strokeWidth="1.4"
                          strokeDasharray="5 4"
                          className="d12-pep-aura"
                        />
                      </svg>
                    )}

                    <img
                      src="/assets/hero-12-zero-trust.png"
                      alt="Zero Trust Policy Enforcement Point Gate"
                      className="relative z-10 w-[104px] h-[104px] object-contain drop-shadow-[0_6px_14px_rgba(223,107,39,0.28)] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-[12px] font-extrabold text-[#0F172A] group-hover:text-[#C2410C] leading-tight mt-2">
                    Policy Enforcement
                    <br />
                    Point (PEP)
                  </div>
                </motion.button>

                {/* 3. Micro-segmented Resources 2x2 Box */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('d1-2-zero-trust'), 0)}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  title="Micro-segmented Enterprise Resources & Security Zones"
                >
                  <div
                    ref={resBoxRef}
                    className="w-full h-[106px] rounded-[12px] bg-[#F8FAFC] group-hover:bg-white border-[1.7px] border-[#94A3B8] group-hover:border-[#DF6B27] p-2 shadow-xs group-hover:shadow-md transition-all grid grid-cols-2 gap-1.5 content-center"
                  >
                    {/* Data */}
                    <div className="flex flex-col items-center justify-center">
                      <svg viewBox="0 0 26 24" className="w-6 h-5" fill="none" aria-hidden="true">
                        <ellipse cx="13" cy="5.5" rx="8" ry="3.2" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.5" />
                        <path d="M5 5.5v12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-12" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.5" />
                        <path d="M5 11.5c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2" stroke="#1E293B" strokeWidth="1.4" />
                      </svg>
                      <span className="text-[10px] font-bold text-[#0F172A] mt-0.5 leading-none">Data</span>
                    </div>

                    {/* Apps */}
                    <div className="flex flex-col items-center justify-center">
                      <svg viewBox="0 0 26 24" className="w-6 h-5" fill="none" aria-hidden="true">
                        <rect x="3" y="3.5" width="20" height="17" rx="2.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.5" />
                        <line x1="3" y1="8.5" x2="23" y2="8.5" stroke="#1E293B" strokeWidth="1.4" />
                        <circle cx="6.2" cy="6" r="0.9" fill="#1E293B" />
                        <circle cx="9.2" cy="6" r="0.9" fill="#1E293B" />
                        <rect x="6" y="11" width="5.5" height="6.5" rx="1" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.1" />
                        <rect x="13.5" y="11" width="6.5" height="6.5" rx="1" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.1" />
                      </svg>
                      <span className="text-[10px] font-bold text-[#0F172A] mt-0.5 leading-none">Apps</span>
                    </div>

                    {/* Cloud */}
                    <div className="flex flex-col items-center justify-center">
                      <svg viewBox="0 0 26 24" className="w-6 h-5" fill="none" aria-hidden="true">
                        <path
                          d="M7.5 19h11.5a4 4 0 00.6-7.95A5.5 5.5 0 008.8 9.2 4.3 4.3 0 007.5 19z"
                          fill="#CBD5E1"
                          stroke="#1E293B"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[10px] font-bold text-[#0F172A] mt-0.5 leading-none">Cloud</span>
                    </div>

                    {/* Network */}
                    <div className="flex flex-col items-center justify-center">
                      <svg viewBox="0 0 26 24" className="w-6 h-5" fill="none" aria-hidden="true">
                        <rect x="10" y="3" width="6" height="4.5" rx="1" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.4" />
                        <rect x="3" y="16" width="5" height="4.5" rx="1" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.4" />
                        <rect x="10.5" y="16" width="5" height="4.5" rx="1" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.4" />
                        <rect x="18" y="16" width="5" height="4.5" rx="1" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.4" />
                        <path d="M13 7.5V12M5.5 16v-4h15v4M13 12v4" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[10px] font-bold text-[#0F172A] mt-0.5 leading-none">Network</span>
                    </div>
                  </div>
                  <div className="text-[12px] font-extrabold text-[#0F172A] group-hover:text-[#C2410C] leading-tight mt-2">
                    Micro-segmented
                    <br />
                    Resources
                  </div>
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            COLUMN 3 — PHYSICAL & DECEPTION DEFENSE + GAP ANALYSIS (PURPLE)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#7D3FA0] bg-[#FAF6FE]/95 shadow-[0_8px_24px_rgba(125,63,160,0.10)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#6E3691] to-[#8744B2] px-4 py-2.5 flex items-center justify-center gap-2 text-white shrink-0">
            <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0 opacity-90" fill="none" aria-hidden="true">
              <path d="M3.5 18.5V8l3.8-3 3.7 3 3.7-3 3.8 3v10.5H3.5z" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M9.2 18.5v-4.5h3.6v4.5" stroke="white" strokeWidth="1.7" />
            </svg>
            <h2 className="text-[13px] font-extrabold tracking-[0.04em] uppercase">PHYSICAL &amp; DECEPTION DEFENSE</h2>
          </div>

          <div className="p-3.5 flex-1 flex flex-col justify-between gap-2 bg-white/85">
            {/* Vignette 1: Bollards */}
            <motion.button
              type="button"
              whileHover={{ y: -1.5, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectConcept(byId('d1-2-physical-deception'), 0)}
              className="group relative w-full bg-white rounded-[11px] border border-[#DDD6FE] hover:border-[#7D3FA0] px-3 py-2 shadow-xs hover:shadow-md transition-all flex flex-col items-center cursor-pointer"
              title="Perimeter Controls: Bollards, Fencing, CCTV, Guards & 4 Sensors"
            >
              {renderBadges('d1-2-physical-deception')}
              <svg viewBox="0 0 220 74" className="w-full max-w-[205px] h-[64px]" fill="none" aria-hidden="true">
                {/* Sedan Front View Behind Bollards (Exact 1.2 Infographic Silhouette) */}
                <path d="M114 27l7.5-15h41l7.5 15" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M122 15h39l5 10h-49l5-10z" fill="#F8FAFC" stroke="#475569" strokeWidth="1.3" strokeLinejoin="round" />
                <rect x="108" y="26" width="68" height="22" rx="4.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
                <rect x="103" y="22" width="6" height="4" rx="1.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.3" />
                <rect x="175" y="22" width="6" height="4" rx="1.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.3" />
                <rect x="115" y="32" width="12" height="5.5" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
                <rect x="157" y="32" width="12" height="5.5" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
                <rect x="132" y="34" width="20" height="7" rx="1.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.2" />
                <rect x="113" y="48" width="10" height="8" rx="1.8" fill="#1E293B" />
                <rect x="161" y="48" width="10" height="8" rx="1.8" fill="#1E293B" />

                {/* 4 Crash-Rated Steel Bollards with Reflective Purple Bands */}
                {[36, 78, 130, 174].map((x) => (
                  <g key={x}>
                    <rect x={x} y="24" width="11" height="35" rx="5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.7" />
                    <rect x={x + 1.2} y="32" width="8.6" height="4.5" fill="#8B5CF6" />
                    <rect x={x - 3} y="58" width="17" height="4" rx="1.2" fill="#64748B" stroke="#1E293B" strokeWidth="1.2" />
                  </g>
                ))}
                <line x1="16" y1="62.5" x2="204" y2="62.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#6E3691] mt-0.5">
                Bollards
              </div>
            </motion.button>

            <div className="w-full border-t border-slate-200/80" />

            {/* Vignette 2: Access Vestibules (Audit-Fixed Interlocking Doors: 1 Door Open Only!) */}
            <motion.button
              type="button"
              whileHover={{ y: -1.5, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectConcept(byId('d1-2-physical-deception'), 1)}
              className="group relative w-full bg-white rounded-[11px] border border-[#DDD6FE] hover:border-[#7D3FA0] px-3 py-2 shadow-xs hover:shadow-md transition-all flex flex-col items-center cursor-pointer"
              title="Interlocking Chamber: Outer door MUST close & lock before Inner door unlocks"
            >
              {showExamTraps && (
                <div className="absolute -top-2 -right-2 z-30">
                  <span
                    className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
                    title="Audit Fix: Both doors NEVER open simultaneously"
                  >
                    <AlertTriangle className="w-2.5 h-2.5" />
                    <span>1 DOOR</span>
                  </span>
                </div>
              )}

              <svg viewBox="0 0 240 78" className="w-full max-w-[225px] h-[68px]" fill="none" aria-hidden="true">
                {/* Architectural Thick Chamber Walls */}
                <path
                  d="M72 10 H168 V24 H160 V18 H80 V24 H72 V10 Z"
                  fill="#CBD5E1"
                  stroke="#1E293B"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M72 54 H80 V60 H160 V54 H168 V68 H72 V54 Z"
                  fill="#CBD5E1"
                  stroke="#1E293B"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <rect x="80" y="18" width="80" height="42" fill="#F1F5F9" />

                {/* Outer Door — CLOSED & LOCKED (Audit Fix vs Base Image!) */}
                <line x1="76" y1="24" x2="76" y2="54" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="67" cy="39" r="4.5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
                <rect x="65.2" y="38.2" width="3.6" height="2.8" rx="0.6" fill="#DC2626" />
                <text x="31" y="34" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">
                  Outer
                </text>
                <text x="31" y="45" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="800">
                  LOCKED
                </text>

                {/* Inner Door — SWUNG OPEN (Mutually Exclusive) */}
                <path d="M164 24 A28 28 0 0 1 192 52" stroke="#0E8A86" strokeWidth="1.6" strokeDasharray="3 2.5" fill="none" />
                <line x1="164" y1="24" x2="191" y2="39" stroke="#0E8A86" strokeWidth="3" strokeLinecap="round" />
                <text x="211" y="34" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">
                  Inner
                </text>
                <text x="211" y="45" textAnchor="middle" fill="#0E8A86" fontSize="8.5" fontWeight="800">
                  OPEN
                </text>

                {/* Center Chamber Label */}
                <text x="120" y="37" textAnchor="middle" fill="#1E293B" fontSize="9.6" fontWeight="800">
                  Interlocking
                </text>
                <text x="120" y="48" textAnchor="middle" fill="#1E293B" fontSize="9.6" fontWeight="800">
                  Chamber
                </text>
              </svg>
              <div className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#6E3691]">
                Access Vestibules
              </div>
            </motion.button>

            <div className="w-full border-t border-slate-200/80" />

            {/* Vignette 3: Honeypot / Honeynet */}
            <motion.button
              type="button"
              whileHover={{ y: -1.5, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectConcept(byId('d1-2-physical-deception'), 3)}
              className="group relative w-full bg-white rounded-[11px] border border-[#DDD6FE] hover:border-[#7D3FA0] px-3 py-2 shadow-xs hover:shadow-md transition-all flex flex-col items-center cursor-pointer"
              title="Deception Defense: Honeypot, Honeynet, Honeyfiles & Honeytokens"
            >
              <svg viewBox="0 0 180 72" className="w-full max-w-[170px] h-[64px]" fill="none" aria-hidden="true">
                {animationsEnabled && (
                  <circle cx="90" cy="40" r="24" stroke="#8B5CF6" strokeWidth="1.4" className="d12-lure-ring" />
                )}
                {/* Glass Mason Jar */}
                <rect x="70" y="5" width="40" height="8" rx="3" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
                <line x1="74" y1="9" x2="106" y2="9" stroke="#475569" strokeWidth="1.2" />
                <rect x="64" y="15" width="52" height="51" rx="11" fill="#EFF6FF" stroke="#1E293B" strokeWidth="1.9" />
                <path d="M70 22v14" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />

                {/* Hooded Attacker + Laptop Inside Jar */}
                <path d="M78 48c0-9 5.2-15 12-15s12 6 12 15" fill="#334155" stroke="#1E293B" strokeWidth="1.6" />
                <circle cx="90" cy="36" r="5" fill="#1E293B" />
                <rect x="78" y="45" width="24" height="14" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
                {/* Skull/Alert Emblem on Laptop */}
                <circle cx="90" cy="52" r="2.2" fill="#7D3FA0" />

                {/* Mini Bug Icon Top-Right Inside Jar (Matching 1.2 Infographic) */}
                <circle cx="105" cy="27" r="2.8" fill="#475569" />
                <path d="M101 25l2 1M109 25l-2 1M100.5 27.5h2M109.5 27.5h-2M101 30l2-1M109 30l-2-1" stroke="#1E293B" strokeWidth="1.1" strokeLinecap="round" />
              </svg>
              <div className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#6E3691]">
                Honeypot / Honeynet
              </div>
            </motion.button>

            {/* Compact Bottom Pill: Gap Analysis (Audit-Added SY0-701 Coverage) */}
            <motion.button
              type="button"
              whileHover={{ y: -1.5, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectConcept(byId('d1-2-gap-analysis'), 0)}
              className="group relative w-full rounded-[10px] border-[1.6px] border-[#8B5CF6] bg-gradient-to-r from-[#F3E8FF] to-white hover:from-[#EDE9FE] hover:to-[#FAF5FF] px-3 py-2 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-2 cursor-pointer"
              title="Inspect Gap Analysis: NIST SP 800-171 Rev 2 & ISO/IEC 27001 Roadmap"
            >
              {renderBadges('d1-2-gap-analysis')}
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-[#7D3FA0] text-white flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" aria-hidden="true">
                    <rect x="3" y="10" width="3.2" height="7" rx="0.8" fill="white" />
                    <rect x="8.4" y="6" width="3.2" height="11" rx="0.8" fill="white" />
                    <rect x="13.8" y="3" width="3.2" height="14" rx="0.8" fill="white" />
                  </svg>
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[11.5px] font-extrabold text-[#3B0764] leading-tight">Gap Analysis</div>
                  <div className="text-[9.5px] font-mono-tech font-bold text-[#6E3691] truncate">
                    NIST 800-171 · ISO 27001
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0" title="Red / Yellow / Green Maturity Matrix">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-1 ring-rose-200" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 ring-1 ring-amber-200" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-1 ring-emerald-200" />
              </div>
            </motion.button>
          </div>
        </section>
      </div>
    </div>
  );
};

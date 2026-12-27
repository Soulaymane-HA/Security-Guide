import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_5_1 } from '../../../data/objectives/domain5/obj_5_1';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_5_1.concepts.find((c) => c.id === id) ?? OBJ_5_1.concepts[0];

/* ==========================================================================
   BESPOKE STUDIO DUOTONE VECTOR ICONS (1:1 WITH 5.1-Security-Governance.jpg)
   ========================================================================== */

const GovernanceDocHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="2.5" width="16" height="19" rx="2.2" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M8 7.5H16M8 11.5H16M8 15.5H13" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const RolesHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
    <rect x="9" y="2.5" width="6" height="5" rx="1.2" fill="#FFEDD5" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M12 7.5V12M5 12H19M5 12V15.5M12 12V15.5M19 12V15.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="2.5" y="15.5" width="5" height="5" rx="1" fill="#F3E8FF" stroke="#1E293B" strokeWidth="1.5" />
    <rect x="9.5" y="15.5" width="5" height="5" rx="1" fill="#F3E8FF" stroke="#1E293B" strokeWidth="1.5" />
    <rect x="16.5" y="15.5" width="5" height="5" rx="1" fill="#F3E8FF" stroke="#1E293B" strokeWidth="1.5" />
  </svg>
);

const BoardCisoIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Executive leader at top of conference table */}
    <circle cx="24" cy="11" r="3.6" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M18.5 21C18.5 17.8 20.9 15.8 24 15.8C27.1 15.8 29.5 17.8 29.5 21" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M24 16V20" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    {/* Conference table */}
    <path d="M14 22.5H34L36.5 34H11.5L14 22.5Z" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Left & right board members */}
    <circle cx="10.5" cy="24.5" r="2.8" fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M6.5 34.5C6.5 31.8 8.2 30 10.5 30C12 30 13.2 30.8 14 32" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="37.5" cy="24.5" r="2.8" fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M41.5 34.5C41.5 31.8 39.8 30 37.5 30C36 30 34.8 30.8 34 32" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    {/* Bottom seated member */}
    <circle cx="24" cy="31.5" r="3" fill="rgba(255,255,255,0.24)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M19 40C19 37.2 21.2 35.5 24 35.5C26.8 35.5 29 37.2 29 40" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const DataOwnerIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Executive head & shoulders */}
    <circle cx="20" cy="15.5" r="5.5" fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="1.9" />
    <path d="M9.5 36.5C9.5 29.8 14 25.5 20 25.5C23.5 25.5 26.5 27 28.4 29.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M9.5 36.5H24.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    {/* Classification / Key Tag badge */}
    <path
      d="M27.5 28.5L34.5 21.5H40.5V27.5L33.5 34.5C32.7 35.3 31.4 35.3 30.6 34.5L27.5 31.4C26.7 30.6 26.7 29.3 27.5 28.5Z"
      fill="rgba(255,255,255,0.2)"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="36.2" cy="25.8" r="1.5" fill="#FFFFFF" />
    <path d="M31 31L33.8 28.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const DataCustodianIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Technical specialist */}
    <circle cx="19" cy="15" r="5" fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="1.9" />
    <path d="M9.5 36C9.5 29.6 13.5 25.5 19 25.5C21.8 25.5 24.3 26.6 26 28.4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M9.5 36H25" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M16.5 26L19 30.5L21.5 26" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Stacked Database cylinder */}
    <ellipse cx="33.5" cy="24.5" rx="6.8" ry="2.6" fill="rgba(255,255,255,0.24)" stroke="#FFFFFF" strokeWidth="1.7" />
    <path d="M26.7 24.5V35.5C26.7 37 29.7 38.2 33.5 38.2C37.3 38.2 40.3 37 40.3 35.5V24.5" stroke="#FFFFFF" strokeWidth="1.7" />
    <path d="M26.7 30C26.7 31.5 29.7 32.7 33.5 32.7C37.3 32.7 40.3 31.5 40.3 30" stroke="#FFFFFF" strokeWidth="1.6" />
  </svg>
);

const UsersGroupIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Center user */}
    <circle cx="24" cy="16.5" r="4.8" fill="rgba(255,255,255,0.24)" stroke="#FFFFFF" strokeWidth="1.9" />
    <path d="M15.5 36C15.5 30.4 19.2 26.8 24 26.8C28.8 26.8 32.5 30.4 32.5 36H15.5Z" fill="rgba(255,255,255,0.14)" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Left user */}
    <circle cx="12" cy="19.5" r="3.6" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.7" />
    <path d="M6.5 34.5C6.5 30.2 8.8 27.6 12 27.6C13.6 27.6 15 28.2 16 29.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
    {/* Right user */}
    <circle cx="36" cy="19.5" r="3.6" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.7" />
    <path d="M41.5 34.5C41.5 30.2 39.2 27.6 36 27.6C34.4 27.6 33 28.2 32 29.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const PhishingPillIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    {/* Envelope */}
    <rect x="4" y="13" width="24" height="17" rx="2.5" fill="#E6F7F5" stroke="#1E293B" strokeWidth="1.8" />
    <path d="M5 14.5L16 22.5L27 14.5" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Fishhook descending into envelope */}
    <path d="M21 5.5V14.5C21 16.7 19.3 18.2 17.5 18.2C15.7 18.2 14.5 16.9 14.5 15.2L16.3 16.5" stroke="#0E8A86" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="21" cy="5.5" r="1.4" fill="#0E8A86" />
  </svg>
);

const RoleTrainingPillIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    {/* Target reticle */}
    <circle cx="18" cy="18" r="11.5" fill="#EBF4FF" stroke="#1E293B" strokeWidth="1.8" />
    <path d="M18 3.5V8M18 28V32.5M3.5 18H8M28 18H32.5" stroke="#1E64B5" strokeWidth="1.8" strokeLinecap="round" />
    {/* Person silhouette inside target */}
    <circle cx="18" cy="15" r="3.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M12.5 24.5C13.3 21.5 15.4 20 18 20C20.6 20 22.7 21.5 23.5 24.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const OnboardingPillIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    {/* ID Badge card */}
    <rect x="4" y="9.5" width="22" height="18" rx="2.5" fill="#FFF2E4" stroke="#1E293B" strokeWidth="1.8" />
    <rect x="12.5" y="6.5" width="5" height="4.5" rx="1" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
    <circle cx="11" cy="17" r="2.6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M7.5 23.5C8 21.4 9.3 20.4 11 20.4C12.7 20.4 14 21.4 14.5 23.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M17 15.5H22.5M17 19.5H21.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
    {/* Entry/Exit arrow */}
    <path d="M23.5 22H31.5M28.5 18.8L31.8 22L28.5 25.2" stroke="#DF6B27" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SecurityConsiderationsIcon: React.FC = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
    <circle cx="16" cy="16" r="11" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.8" />
    <ellipse cx="16" cy="16" rx="5.2" ry="11" stroke="#0E8A86" strokeWidth="1.5" />
    <path d="M5.5 12.5H26.5M5.5 19.5H26.5" stroke="#0E8A86" strokeWidth="1.5" />
  </svg>
);

/* ==========================================================================
   PYRAMID & ROLE CONFIGURATION
   ========================================================================== */

const PYRAMID_TIERS = [
  {
    id: 'policies',
    label: 'POLICIES',
    stepIndex: 0,
    points: '292,14 220,136 364,136',
    fill: 'url(#gov51TierBlue)',
    subtitle: '',
    lines: ['High-level rules:', 'AUP, Retention, Privacy,', 'Password requirements'],
    titleY: 84,
    subY: 0,
    lineYs: [100, 113, 126],
  },
  {
    id: 'standards',
    label: 'STANDARDS',
    stepIndex: 1,
    points: '216,142 170,222 414,222 368,142',
    fill: 'url(#gov51TierTeal1)',
    subtitle: 'MANDATORY • TECHNICAL RULES',
    lines: ['Mandatory baselines, hardware & software', 'configurations, encryption rules'],
    titleY: 165,
    subY: 181,
    lineYs: [197, 211],
  },
  {
    id: 'procedures',
    label: 'PROCEDURES',
    stepIndex: 2,
    points: '166,228 119,308 465,308 418,228',
    fill: 'url(#gov51TierTeal2)',
    subtitle: 'MANDATORY • STEP-BY-STEP',
    lines: ['Operational instructions, SOPs, step-by-step', 'setup, incident checklists'],
    titleY: 251,
    subY: 267,
    lineYs: [283, 297],
  },
  {
    id: 'guidelines',
    label: 'GUIDELINES',
    stepIndex: 3,
    points: '115,314 66,398 518,398 469,314',
    fill: 'url(#gov51TierTeal3)',
    subtitle: 'NON-MANDATORY • RECOMMENDED',
    lines: ['Best practices, suggested configurations,', 'advisory tips, recommended methods'],
    titleY: 339,
    subY: 355,
    lineYs: [371, 385],
  },
] as const;

const ORG_ROLES = [
  {
    key: 'board',
    title: 'BOARD & CISO',
    badgeSuffix: '',
    description: 'Strategic oversight, funding, policy approval, risk appetite',
    conceptId: '5-1-org-structures',
    stepIndex: 0,
    tone: 'orange' as const,
    icon: BoardCisoIcon,
    trapAccent: false,
  },
  {
    key: 'owner',
    title: 'DATA OWNER',
    badgeSuffix: '',
    description: 'Data classification, determines access rights & retention rules',
    conceptId: '5-1-data-roles',
    stepIndex: 0,
    tone: 'orange' as const,
    icon: DataOwnerIcon,
    trapAccent: true,
  },
  {
    key: 'custodian',
    title: 'DATA CUSTODIAN',
    badgeSuffix: 'STEWARD',
    description: 'Technical controls, encryption, backups, day-to-day data maintenance',
    conceptId: '5-1-data-roles',
    stepIndex: 3,
    tone: 'purple' as const,
    icon: DataCustodianIcon,
    trapAccent: false,
  },
  {
    key: 'users',
    title: 'USERS',
    badgeSuffix: '',
    description: 'Follow AUP, report incidents, maintain hygiene, attend awareness training',
    conceptId: '5-1-data-roles',
    stepIndex: 1,
    tone: 'purple' as const,
    icon: UsersGroupIcon,
    trapAccent: false,
  },
] as const;

const TRAINING_PILLS = [
  {
    key: 'phishing',
    line1: 'Phishing',
    line2: 'Simulations',
    icon: PhishingPillIcon,
    stepIndex: 1,
    trapLabel: '',
  },
  {
    key: 'role-based',
    line1: 'Role-Based',
    line2: 'Training',
    icon: RoleTrainingPillIcon,
    stepIndex: 2,
    trapLabel: '',
  },
  {
    key: 'onboarding',
    line1: 'Onboarding /',
    line2: 'Offboarding',
    icon: OnboardingPillIcon,
    stepIndex: 3,
    trapLabel: 'DISABLE ≠ DELETE',
  },
] as const;

interface RoleArrowSegment {
  id: string;
  d: string;
  x: number;
  y1: number;
  y2: number;
  stroke: string;
  packetFill: string;
  markerId: string;
}

interface RoleOverlayGeometry {
  width: number;
  height: number;
  segments: RoleArrowSegment[];
}

export const Objective51VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const roleStackRef = useRef<HTMLDivElement>(null);
  const roleCardRefs = useRef<(HTMLButtonElement | null)[]>([null, null, null, null]);

  const [hoveredTier, setHoveredTier] = useState<string | null>(null);
  const [roleOverlay, setRoleOverlay] = useState<RoleOverlayGeometry>({
    width: 0,
    height: 0,
    segments: [],
  });

  // Dynamically measure the 4 vertical Org Role cards for pixel-exact SVG connectors
  const recomputeRoleArrows = () => {
    const container = roleStackRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const rects = roleCardRefs.current.map((el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        cx: r.left - cRect.left + r.width / 2,
        top: r.top - cRect.top,
        bottom: r.bottom - cRect.top,
      };
    });

    if (rects.some((r) => !r)) return;

    const configs = [
      {
        id: 'gov51-role-arrow-0',
        stroke: '#DF6B27',
        packetFill: '#FDBA74',
        markerId: 'gov51RoleArrowOrange',
      },
      {
        id: 'gov51-role-arrow-1',
        stroke: 'url(#gov51OrangeToPurple)',
        packetFill: '#E9D5FF',
        markerId: 'gov51RoleArrowPurple',
      },
      {
        id: 'gov51-role-arrow-2',
        stroke: '#7D3FA0',
        packetFill: '#D8B4FE',
        markerId: 'gov51RoleArrowPurple',
      },
    ];

    const segments: RoleArrowSegment[] = configs.map((cfg, idx) => {
      const from = rects[idx]!;
      const to = rects[idx + 1]!;
      const x = Math.round((from.cx + to.cx) / 2);
      const y1 = Math.round(from.bottom - 1);
      const y2 = Math.round(to.top - 5);
      return {
        ...cfg,
        x,
        y1,
        y2,
        d: `M ${x} ${y1} L ${x} ${y2}`,
      };
    });

    setRoleOverlay({
      width: Math.round(cRect.width),
      height: Math.round(cRect.height),
      segments,
    });
  };

  useLayoutEffect(() => {
    recomputeRoleArrows();
    const ro = new ResizeObserver(() => recomputeRoleArrows());
    if (roleStackRef.current) ro.observe(roleStackRef.current);
    window.addEventListener('resize', recomputeRoleArrows);
    const t = window.setTimeout(recomputeRoleArrows, 140);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeRoleArrows);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeRoleArrows());
  }, []);

  // GSAP MotionPathPlugin animations — zero delay, opacity 0 until aligned via .progress()
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const animatePacket = (
        selector: string,
        pathId: string,
        duration: number,
        startProgress: number,
      ) => {
        const el = stageRef.current?.querySelector(selector);
        const pathEl = stageRef.current?.querySelector(pathId) as SVGPathElement | null;
        if (!el || !pathEl) return;

        const d = pathEl.getAttribute('d');
        if (!d || !d.trim()) return;

        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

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
        tween.progress(startProgress);
        gsap.set(el, { opacity: 1 });
      };

      // Left column opposing pyramid rails (Authority UP & Specificity DOWN)
      animatePacket('.pkt-gov51-specificity-1', '#gov51-specificity-down', 2.8, 0.12);
      animatePacket('.pkt-gov51-specificity-2', '#gov51-specificity-down', 2.8, 0.62);
      animatePacket('.pkt-gov51-authority-1', '#gov51-authority-up', 2.8, 0.25);
      animatePacket('.pkt-gov51-authority-2', '#gov51-authority-up', 2.8, 0.75);

      // Right column DOM-measured role cascade arrows
      roleOverlay.segments.forEach((seg, idx) => {
        animatePacket(`.pkt-gov51-role-${idx}`, `#${seg.id}`, 1.45, (idx * 0.33) % 1);
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled, roleOverlay], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, trapAccent = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    if (!mastered && !(showExamTraps && (concept.isExamTrap || trapAccent))) return null;

    return (
      <div className="absolute -top-2 -right-2 flex items-center gap-1 z-30 pointer-events-none">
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

  const midSegment = roleOverlay.segments[1];

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-6"
    >
      {/* 1:1 Two-Column Split with Center Vertical Divider matching 5.1-Security-Governance.jpg */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1px_0.92fr] gap-5 lg:gap-7 items-stretch">
        {/* ================================================================
            LEFT HALF — GOVERNANCE FRAMEWORK (4-TIER PYRAMID)
           ================================================================ */}
        <section className="flex flex-col justify-between">
          <div>
            {/* Section Title & Subtitle */}
            <div className="text-center mb-1.5">
              <div className="inline-flex items-center justify-center gap-2">
                <h2 className="text-[17px] sm:text-[19px] font-extrabold tracking-[0.02em] text-[#111C2D] uppercase">
                  GOVERNANCE FRAMEWORK (4-TIER PYRAMID)
                </h2>
                {masteredIds.includes('5-1-gov-pyramid') && (
                  <span
                    className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                    title="Governance Pyramid mastered"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex items-center justify-center gap-1.5 text-[11.5px] font-semibold tracking-[0.08em] text-[#334155] uppercase">
                <GovernanceDocHeaderIcon />
                <span>GOVERNANCE DOCUMENTS</span>
              </div>
            </div>

            {/* Interactive 4-Tier SVG Pyramid + Left Icons + Right Opposing Animated Arrows */}
            <div className="relative w-full">
              <svg
                viewBox="0 0 660 412"
                className="w-full h-auto max-h-[420px] block select-none overflow-visible"
                role="img"
                aria-label="4-Tier Security Governance Pyramid: Policies, Standards, Procedures, and Guidelines flanked by opposing Executive Authority and Specificity arrows"
              >
                <defs>
                  {/* All gradients strictly use gradientUnits="userSpaceOnUse" */}
                  <linearGradient
                    id="gov51TierBlue"
                    x1="292"
                    y1="14"
                    x2="292"
                    y2="136"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#1D5FB8" />
                    <stop offset="100%" stopColor="#1E64B5" />
                  </linearGradient>
                  <linearGradient
                    id="gov51TierTeal1"
                    x1="170"
                    y1="182"
                    x2="414"
                    y2="182"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#0A7C77" />
                    <stop offset="100%" stopColor="#0E8A86" />
                  </linearGradient>
                  <linearGradient
                    id="gov51TierTeal2"
                    x1="119"
                    y1="268"
                    x2="465"
                    y2="268"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#11968E" />
                    <stop offset="100%" stopColor="#16A39B" />
                  </linearGradient>
                  <linearGradient
                    id="gov51TierTeal3"
                    x1="66"
                    y1="356"
                    x2="518"
                    y2="356"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#19AE9F" />
                    <stop offset="100%" stopColor="#22B9AC" />
                  </linearGradient>

                  <marker
                    id="gov51ArrowDown"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto"
                  >
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
                  </marker>
                  <marker
                    id="gov51ArrowUp"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto"
                  >
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="#1E64B5" />
                  </marker>
                  <filter id="gov51PacketGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="gov51PyramidShadow" x="-4%" y="-4%" width="108%" height="110%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.10" />
                  </filter>
                </defs>

                {/* =========================================================
                    LAYER 1 (BACK): OPPOSING VERTICAL RAILS & ANIMATED PACKETS
                   ========================================================= */}
                <g>
                  {/* Downward Rail: Increasing specificity & frequency of change (Teal) */}
                  <path
                    d="M 568 28 L 568 386"
                    stroke="#CCFBF1"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    id="gov51-specificity-down"
                    d="M 568 28 L 568 386"
                    stroke="#0E8A86"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                    markerEnd="url(#gov51ArrowDown)"
                  />

                  {/* Upward Rail: Executive Authority (Blue) */}
                  <path
                    d="M 604 388 L 604 30"
                    stroke="#DBEAFE"
                    strokeWidth="7.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    id="gov51-authority-up"
                    d="M 604 388 L 604 30"
                    stroke="#1E64B5"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                    markerEnd="url(#gov51ArrowUp)"
                  />

                  {/* Glowing GSAP MotionPath Packets (layered behind labels & tiers) */}
                  {animationsEnabled && (
                    <g>
                      <circle
                        className="pkt-gov51-specificity-1"
                        r="4.2"
                        fill="#2DD4BF"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        opacity={0}
                        filter="url(#gov51PacketGlow)"
                      />
                      <circle
                        className="pkt-gov51-specificity-2"
                        r="4.2"
                        fill="#5EEAD4"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        opacity={0}
                        filter="url(#gov51PacketGlow)"
                      />
                      <circle
                        className="pkt-gov51-authority-1"
                        r="4.2"
                        fill="#60A5FA"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        opacity={0}
                        filter="url(#gov51PacketGlow)"
                      />
                      <circle
                        className="pkt-gov51-authority-2"
                        r="4.2"
                        fill="#93C5FD"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        opacity={0}
                        filter="url(#gov51PacketGlow)"
                      />
                    </g>
                  )}
                </g>

                {/* Vertical Axis Labels flanking the opposing arrows */}
                <text
                  x="548"
                  y="209"
                  textAnchor="middle"
                  fill="#0F766E"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="0.01em"
                  transform="rotate(-90 548 209)"
                >
                  Increasing specificity &amp; frequency of change
                </text>
                <text
                  x="626"
                  y="209"
                  textAnchor="middle"
                  fill="#1E3A8A"
                  fontSize="11.5"
                  fontWeight="800"
                  letterSpacing="0.02em"
                  transform="rotate(-90 626 209)"
                >
                  Executive Authority
                </text>

                {/* =========================================================
                    LAYER 2: LEFT-FLANK DUOTONE ICONS FOR TIERS 2, 3, 4
                   ========================================================= */}
                {/* Tier 2 Icon: Clipboard Checklist + Gear (Standards) */}
                <g transform="translate(124, 158)" aria-hidden="true">
                  <rect x="4" y="5" width="24" height="32" rx="3" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.9" />
                  <rect x="10" y="2" width="12" height="6" rx="1.5" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="1.8" />
                  <path d="M9.5 14L11.5 16L15 12.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M18 14.5H23.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M9.5 22L11.5 24L15 20.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M18 22.5H23" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M9.5 30L11.5 32L15 28.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Small Gear */}
                  <circle cx="29" cy="31" r="6" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="1.8" />
                  <circle cx="29" cy="31" r="2.2" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.6" />
                  <path
                    d="M29 23V25M29 37V39M21 31H23M35 31H37M23.5 25.5L25 27M33 35L34.5 36.5M34.5 25.5L33 27M25 35L23.5 36.5"
                    stroke="#0E8A86"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </g>

                {/* Tier 3 Icon: 1 → 2 → 3 Step-by-Step Winding Path (Procedures) */}
                <g transform="translate(72, 246)" aria-hidden="true">
                  <path
                    d="M15 8H33C36.5 8 38 10.5 38 13C38 15.5 36.5 18 33 18H11C7.5 18 6 20.5 6 23.5C6 26.5 7.5 29 11 29H28"
                    stroke="#0E8A86"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path d="M24.5 26L28.5 29L24.5 32" stroke="#0E8A86" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="9" cy="8" r="5.5" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.7" />
                  <text x="9" y="11" textAnchor="middle" fill="#0F766E" fontSize="8" fontWeight="800">1</text>
                  <circle cx="22" cy="18" r="5.5" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.7" />
                  <text x="22" y="21" textAnchor="middle" fill="#0F766E" fontSize="8" fontWeight="800">2</text>
                  <circle cx="34" cy="29" r="5.5" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.7" />
                  <text x="34" y="32" textAnchor="middle" fill="#0F766E" fontSize="8" fontWeight="800">3</text>
                </g>

                {/* Tier 4 Icon: Lightbulb Advisory Rays (Guidelines) */}
                <g transform="translate(14, 333)" aria-hidden="true">
                  <path d="M20 2V5.5M7 8L9.5 10.5M33 8L30.5 10.5M3 20H6.5M33.5 20H37M8 31L10.5 28.5M32 31L29.5 28.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
                  <path
                    d="M20 9.5C14.8 9.5 10.8 13.5 10.8 18.6C10.8 22 12.6 24.7 15 26.5V30.5C15 31.3 15.7 32 16.5 32H23.5C24.3 32 25 31.3 25 30.5V26.5C27.4 24.7 29.2 22 29.2 18.6C29.2 13.5 25.2 9.5 20 9.5Z"
                    fill="#E6F7F5"
                    stroke="#0E8A86"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <path d="M16.5 35.5H23.5M17.5 26.5V21.5L20 19.5L22.5 21.5V26.5" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                {/* =========================================================
                    LAYER 3: MANDATORY EXECUTIVE-APPROVED APEX CALLOUT
                   ========================================================= */}
                <g aria-hidden="true">
                  <line x1="333" y1="74" x2="365" y2="54" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="333" cy="74" r="2.6" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.2" />
                  <text x="372" y="51" fill="#111C2D" fontSize="10.8" fontWeight="800" letterSpacing="0.03em">
                    MANDATORY •
                  </text>
                  <text x="372" y="65" fill="#111C2D" fontSize="10.8" fontWeight="800" letterSpacing="0.03em">
                    EXECUTIVE-APPROVED
                  </text>
                </g>

                {/* =========================================================
                    LAYER 4 (FRONT): 4 CLICKABLE PYRAMID TIERS
                   ========================================================= */}
                <g filter="url(#gov51PyramidShadow)">
                  {PYRAMID_TIERS.map((tier) => {
                    const isHovered = hoveredTier === tier.id;
                    return (
                      <g
                        key={tier.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${tier.label} governance tier`}
                        onClick={() => onSelectConcept(byId('5-1-gov-pyramid'), tier.stepIndex)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectConcept(byId('5-1-gov-pyramid'), tier.stepIndex);
                          }
                        }}
                        onMouseEnter={() => setHoveredTier(tier.id)}
                        onMouseLeave={() => setHoveredTier(null)}
                        className="cursor-pointer outline-none transition-opacity duration-150"
                        style={{ opacity: hoveredTier && !isHovered ? 0.86 : 1 }}
                      >
                        <polygon
                          points={tier.points}
                          fill={tier.fill}
                          stroke={isHovered ? '#F59E0B' : '#FFFFFF'}
                          strokeWidth={isHovered ? '2.8' : '2'}
                          strokeLinejoin="round"
                        />

                        {/* Apex Shield-Checkmark Icon inside Policies */}
                        {tier.id === 'policies' && (
                          <g transform="translate(279, 40)" aria-hidden="true">
                            <path
                              d="M13 1L23 5V13.5C23 19.6 18.7 24.1 13 26C7.3 24.1 3 19.6 3 13.5V5L13 1Z"
                              fill="rgba(255,255,255,0.16)"
                              stroke="#FFFFFF"
                              strokeWidth="1.9"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M8.8 13.4L11.7 16.3L17.4 10.4"
                              stroke="#FFFFFF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        )}

                        {/* Tier Title */}
                        <text
                          x="292"
                          y={tier.titleY}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize={tier.id === 'policies' ? '14.5' : '15.5'}
                          fontWeight="800"
                          letterSpacing="0.04em"
                        >
                          {tier.label}
                        </text>

                        {/* Tier Subtitle (Standards / Procedures / Guidelines) */}
                        {tier.subtitle && (
                          <text
                            x="292"
                            y={tier.subY}
                            textAnchor="middle"
                            fill={tier.id === 'guidelines' ? '#FEF3C7' : '#E0F2FE'}
                            fontSize="9.8"
                            fontWeight="800"
                            letterSpacing="0.04em"
                          >
                            {tier.subtitle}
                          </text>
                        )}

                        {/* Tier Body Copy Lines */}
                        {tier.lines.map((line, i) => (
                          <text
                            key={line}
                            x="292"
                            y={tier.lineYs[i]}
                            textAnchor="middle"
                            fill="#F8FAFC"
                            fontSize={tier.id === 'policies' ? '9.6' : '10.1'}
                            fontWeight="500"
                          >
                            {line}
                          </text>
                        ))}

                        {/* Exam Trap Advisory Pill on Guidelines Tier */}
                        {showExamTraps && tier.id === 'guidelines' && (
                          <g transform="translate(396, 323)" aria-label="Exam Trap: Guidelines are non-mandatory">
                            <rect
                              x="0"
                              y="0"
                              width="92"
                              height="20"
                              rx="10"
                              fill="#F59E0B"
                              stroke="#FFFFFF"
                              strokeWidth="1.6"
                            />
                            <text
                              x="46"
                              y="13.2"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="8.8"
                              fontWeight="800"
                              letterSpacing="0.03em"
                            >
                              TRAP: ADVISORY
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>

          {/* Compact Security Considerations Pill at bottom of Left Column */}
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.008 }}
            whileTap={{ scale: 0.992 }}
            onClick={() => onSelectConcept(byId('5-1-security-considerations'))}
            className="group relative mt-3 w-full text-left rounded-[12px] border border-[#0E8A86]/35 bg-white/95 hover:bg-white hover:border-[#0E8A86] px-3.5 py-2.5 shadow-[0_3px_12px_rgba(14,138,134,0.08)] hover:shadow-[0_6px_18px_rgba(14,138,134,0.14)] transition-all cursor-pointer"
          >
            {renderCardBadges('5-1-security-considerations')}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <SecurityConsiderationsIcon />
                <div className="min-w-0">
                  <div className="text-[12.5px] font-extrabold text-[#111C2D] group-hover:text-[#0E8A86] transition-colors leading-tight">
                    Security Considerations &amp; Legal Scope
                  </div>
                  <div className="text-[10.8px] text-[#475569] leading-tight mt-0.5">
                    SOX • HIPAA • Legal Holds • Cloud Residency • Local / National / Global
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="px-2 py-0.5 rounded-full bg-[#EBF4FF] border border-blue-200 text-[#1E64B5] text-[9.5px] font-bold">
                  Regulatory
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#E6F7F5] border border-teal-200 text-[#0E8A86] text-[9.5px] font-bold">
                  Legal
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#F5ECFC] border border-purple-200 text-[#7D3FA0] text-[9.5px] font-bold">
                  Industry
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0E8A86] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.button>
        </section>

        {/* ================================================================
            CENTER VERTICAL DIVIDER LINE (1:1 WITH 5.1-Security-Governance.jpg)
           ================================================================ */}
        <div
          className="hidden lg:block w-px bg-gradient-to-b from-slate-200/40 via-slate-300 to-slate-200/40 my-2"
          aria-hidden="true"
        />

        {/* ================================================================
            RIGHT HALF — ACCOUNTABILITY & ROLES + TRAINING & AWARENESS
           ================================================================ */}
        <section className="flex flex-col justify-between">
          <div>
            {/* Section Title & Subtitle */}
            <div className="text-center mb-3">
              <h2 className="text-[17px] sm:text-[19px] font-extrabold tracking-[0.02em] text-[#111C2D] uppercase">
                ACCOUNTABILITY &amp; ROLES
              </h2>
              <div className="mt-0.5 flex items-center justify-center gap-1.5 text-[11.5px] font-semibold tracking-[0.08em] text-[#334155] uppercase">
                <RolesHeaderIcon />
                <span>ROLES &amp; RESPONSIBILITIES</span>
              </div>
            </div>

            {/* 4 Vertical Downward-Arrow Org Role Cards + DOM-Measured GSAP SVG Connector Layer */}
            <div
              ref={roleStackRef}
              className="relative flex flex-col gap-[20px] max-w-[465px] w-full mx-auto"
            >
              {/* Measured SVG Arrow Overlay layered cleanly BEHIND cards (z-10 vs cards z-20) */}
              {roleOverlay.width > 0 && roleOverlay.segments.length > 0 && (
                <svg
                  width={roleOverlay.width}
                  height={roleOverlay.height}
                  viewBox={`0 0 ${roleOverlay.width} ${roleOverlay.height}`}
                  className="absolute inset-0 pointer-events-none z-10 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    {midSegment && (
                      <linearGradient
                        id="gov51OrangeToPurple"
                        x1={midSegment.x}
                        y1={midSegment.y1}
                        x2={midSegment.x}
                        y2={midSegment.y2}
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#DF6B27" />
                        <stop offset="100%" stopColor="#7D3FA0" />
                      </linearGradient>
                    )}
                    <marker
                      id="gov51RoleArrowOrange"
                      viewBox="0 0 10 10"
                      refX="6"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#DF6B27" />
                    </marker>
                    <marker
                      id="gov51RoleArrowPurple"
                      viewBox="0 0 10 10"
                      refX="6"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#7D3FA0" />
                    </marker>
                    <filter id="gov51RoleGlow" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {roleOverlay.segments.map((seg, idx) => (
                    <g key={seg.id}>
                      <path
                        id={seg.id}
                        d={seg.d}
                        stroke={seg.stroke}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        fill="none"
                        markerEnd={`url(#${seg.markerId})`}
                      />
                      {animationsEnabled && (
                        <circle
                          className={`pkt-gov51-role-${idx}`}
                          r="3.4"
                          fill={seg.packetFill}
                          stroke="#FFFFFF"
                          strokeWidth="1.3"
                          opacity={0}
                          filter="url(#gov51RoleGlow)"
                        />
                      )}
                    </g>
                  ))}
                </svg>
              )}

              {/* 4 Solid Orange → Purple Executive & Data Role Cards */}
              {ORG_ROLES.map((role, idx) => {
                const Icon = role.icon;
                const isOrange = role.tone === 'orange';
                const showBadges = role.key === 'board' || role.key === 'owner';
                return (
                  <motion.button
                    key={role.key}
                    ref={(el) => {
                      roleCardRefs.current[idx] = el;
                    }}
                    type="button"
                    whileHover={{ y: -2, scale: 1.012 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId(role.conceptId), role.stepIndex)}
                    className={`group relative z-20 w-full text-left rounded-[13px] px-4 py-2.5 text-white transition-all cursor-pointer flex items-center gap-3.5 ${
                      isOrange
                        ? 'bg-gradient-to-r from-[#DC651D] to-[#E77829] shadow-[0_6px_16px_rgba(223,107,39,0.24)] hover:shadow-[0_10px_22px_rgba(223,107,39,0.34)]'
                        : 'bg-gradient-to-r from-[#783B9C] to-[#8A47B0] shadow-[0_6px_16px_rgba(125,63,160,0.24)] hover:shadow-[0_10px_22px_rgba(125,63,160,0.34)]'
                    }`}
                  >
                    {showBadges && renderCardBadges(role.conceptId, role.trapAccent)}
                    <div className="shrink-0">
                      <Icon />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-extrabold tracking-[0.03em] uppercase leading-tight">
                          {role.title}
                        </span>
                        {role.badgeSuffix && (
                          <span className="px-1.5 py-0.5 rounded bg-white/18 border border-white/25 text-[9px] font-bold tracking-wider uppercase leading-none">
                            / {role.badgeSuffix}
                          </span>
                        )}
                      </div>
                      <p className="text-[11.8px] text-white/95 leading-snug mt-0.5 font-medium">
                        {role.description}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/75 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Bottom 3-Pill TRAINING & AWARENESS Strip matching 5.1-Security-Governance.jpg */}
          <div className="relative mt-5 rounded-[14px] border-[1.5px] border-slate-300/90 bg-white/45 px-3 pt-4 pb-3">
            {/* Fieldset-style centered legend title */}
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 bg-[#F3F7FB] flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[12px] font-extrabold tracking-[0.05em] text-[#111C2D] uppercase">
                TRAINING &amp; AWARENESS
              </span>
              {masteredIds.includes('5-1-policies-lifecycle') && (
                <span
                  className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center"
                  title="Training & Policy Lifecycle mastered"
                >
                  <CheckCircle2 className="w-3 h-3" />
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TRAINING_PILLS.map((pill) => {
                const PillIcon = pill.icon;
                return (
                  <motion.button
                    key={pill.key}
                    type="button"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() =>
                      onSelectConcept(byId('5-1-policies-lifecycle'), pill.stepIndex)
                    }
                    className="group relative bg-white rounded-[11px] border border-slate-200/90 hover:border-[#1E64B5]/50 px-3 py-2.5 shadow-[0_3px_10px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_16px_rgba(15,23,42,0.11)] transition-all cursor-pointer flex items-center gap-2.5 text-left"
                  >
                    {showExamTraps && pill.trapLabel && (
                      <span
                        className="absolute -top-2 right-1.5 px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[8.5px] font-extrabold flex items-center gap-0.5 shadow-xs ring-2 ring-white z-20"
                        title="SY0-701 Offboarding Exam Trap"
                      >
                        <AlertTriangle className="w-2.5 h-2.5" />
                        <span>{pill.trapLabel}</span>
                      </span>
                    )}
                    <PillIcon />
                    <div className="min-w-0 leading-tight">
                      <div className="text-[12px] font-bold text-[#111C2D] group-hover:text-[#1E64B5] transition-colors">
                        {pill.line1}
                      </div>
                      <div className="text-[12px] font-bold text-[#111C2D] group-hover:text-[#1E64B5] transition-colors">
                        {pill.line2}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

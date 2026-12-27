import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_2_1 } from '../../../data/objectives/domain2/obj_2_1';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_2_1.concepts.find((c) => c.id === id) ?? OBJ_2_1.concepts[0];

type MotiveKey = 'financial' | 'espionage' | 'disruption' | 'ideology';
type ActorKey = 'nation-state' | 'organized-crime' | 'competitors' | 'insider' | 'hacktivist' | 'unskilled' | 'accidental';

const MOTIVE_TO_ACTORS: Record<MotiveKey, ActorKey[]> = {
  financial: ['organized-crime', 'competitors', 'insider'],
  espionage: ['nation-state', 'competitors'],
  disruption: ['nation-state', 'hacktivist', 'insider'],
  ideology: ['hacktivist', 'insider'],
};

const ACTOR_TO_MOTIVES: Record<ActorKey, MotiveKey[]> = {
  'nation-state': ['espionage', 'disruption'],
  'organized-crime': ['financial'],
  competitors: ['financial', 'espionage'],
  insider: ['financial', 'disruption', 'ideology'],
  hacktivist: ['disruption', 'ideology'],
  unskilled: ['disruption'],
  accidental: ['disruption'],
};

/* ============================================================================
   CUSTOM STUDIO DUOTONE VECTOR ICONS (1:1 WITH 2.1-Threat-Actors-and-Motivations.jpg)
   ============================================================================ */

const NationStateGlobeIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="18.5" cy="19.5" r="13.5" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.9" />
    <ellipse cx="18.5" cy="19.5" rx="6.5" ry="13.5" stroke="#1E64B5" strokeWidth="1.6" />
    <path d="M5.5 15.2H31.5M5.5 23.8H31.5M18.5 6V33" stroke="#1E64B5" strokeWidth="1.5" />
    {/* Small security shield badge bottom-right */}
    <path
      d="M29.5 21.5L35.5 23.8V28.4C35.5 32.1 32.9 34.7 29.5 36C26.1 34.7 23.5 32.1 23.5 28.4V23.8L29.5 21.5Z"
      fill="#1E64B5"
      stroke="#FFFFFF"
      strokeWidth="1.5"
    />
    <path
      d="M27.6 28.6L29 30L31.7 27"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const NationStateCapitolIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Flagpole & dome */}
    <path d="M20 4.5V9.5" stroke="#1E64B5" strokeWidth="2" strokeLinecap="round" />
    <circle cx="20" cy="9.8" r="1.8" fill="#1E64B5" />
    <path d="M11.5 18.5C11.5 13.8 15.3 10.5 20 10.5C24.7 10.5 28.5 13.8 28.5 18.5H11.5Z" fill="#1E64B5" />
    <path d="M15.5 18.5C15.5 15.2 17.5 12.8 20 12.8C22.5 12.8 24.5 15.2 24.5 18.5" stroke="#BFDBFE" strokeWidth="1.2" />
    {/* Cornice */}
    <rect x="8.5" y="18.5" width="23" height="2.6" rx="1" fill="#1E40AF" />
    {/* Columns */}
    <rect x="11" y="21.5" width="2.8" height="9.5" fill="#1E64B5" />
    <rect x="16" y="21.5" width="2.8" height="9.5" fill="#1E64B5" />
    <rect x="21.2" y="21.5" width="2.8" height="9.5" fill="#1E64B5" />
    <rect x="26.2" y="21.5" width="2.8" height="9.5" fill="#1E64B5" />
    {/* Base steps */}
    <rect x="7" y="31" width="26" height="2.6" rx="1" fill="#1E64B5" />
    <rect x="5" y="34.2" width="30" height="2.4" rx="1" fill="#60A5FA" />
  </svg>
);

const OrganizedCrimeLockIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Shackle */}
    <path
      d="M12.5 17.5V12.5C12.5 8.9 15.4 6 19 6C22.6 6 25.5 8.9 25.5 12.5V17.5"
      stroke="#DF6B27"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Lock body */}
    <rect x="8" y="17" width="22" height="17" rx="3.5" fill="#DF6B27" />
    <circle cx="19" cy="24.2" r="2.2" fill="#FFF2E4" />
    <path d="M19 25.8V29.5" stroke="#FFF2E4" strokeWidth="2.1" strokeLinecap="round" />
    {/* Overlapping dollar coin */}
    <circle cx="30.5" cy="30.5" r="8.2" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
    <text
      x="30.5"
      y="34"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="Inter, sans-serif"
      fontSize="10.5"
      fontWeight="800"
    >
      $
    </text>
  </svg>
);

const CompetitorsBriefcaseIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Handle */}
    <path
      d="M14.5 12.5V9.8C14.5 8.5 15.5 7.5 16.8 7.5H23.2C24.5 7.5 25.5 8.5 25.5 9.8V12.5"
      stroke="#DF6B27"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Briefcase body */}
    <rect x="6.5" y="12.5" width="27" height="19.5" rx="3.5" fill="#DF6B27" />
    <path d="M6.5 20.5H33.5" stroke="#FDBA74" strokeWidth="1.6" />
    <rect x="17.5" y="18.5" width="5" height="4" rx="1" fill="#FFF2E4" />
    {/* Overlapping stolen IP document */}
    <path
      d="M24.5 21.5H33L36.5 25V36.5H24.5V21.5Z"
      fill="#FFF7ED"
      stroke="#DF6B27"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M32.5 21.5V25.5H36.5" stroke="#DF6B27" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M27.3 28H33.5M27.3 31.2H33.5M27.3 34H31.5" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const InsiderBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 42 38" className="h-9 w-10 shrink-0" fill="none" aria-hidden="true">
    {/* Lanyard slot */}
    <rect x="16" y="3.5" width="10" height="5" rx="2" fill="#0E8A86" />
    <rect x="18.5" y="5" width="5" height="2" rx="1" fill="#CCFBF1" />
    {/* Card body */}
    <rect x="4" y="8" width="34" height="24.5" rx="4" fill="#0E8A86" />
    {/* Person silhouette */}
    <circle cx="13.5" cy="17.2" r="3.4" fill="#CCFBF1" />
    <path d="M8.5 26.8C8.8 23.6 10.8 22 13.5 22C16.2 22 18.2 23.6 18.5 26.8H8.5Z" fill="#CCFBF1" />
    {/* Credential stripes */}
    <path d="M21.5 15.5H33M21.5 20H33M21.5 24.5H29.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const ShadowItTeamIcon: React.FC = () => (
  <svg viewBox="0 0 44 38" className="h-9 w-10 shrink-0" fill="none" aria-hidden="true">
    {/* Radiating bypass arrows */}
    <path d="M9.5 11.5L5.5 7.5M5.5 7.5H9.2M5.5 7.5V11.2" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34.5 11.5L38.5 7.5M38.5 7.5H34.8M38.5 7.5V11.2" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Left person */}
    <circle cx="11" cy="21" r="3" fill="#14B8A6" />
    <path d="M6.2 30C6.5 27 8.3 25.5 11 25.5C13.7 25.5 15.5 27 15.8 30H6.2Z" fill="#14B8A6" />
    {/* Right person */}
    <circle cx="33" cy="21" r="3" fill="#14B8A6" />
    <path d="M28.2 30C28.5 27 30.3 25.5 33 25.5C35.7 25.5 37.5 27 37.8 30H28.2Z" fill="#14B8A6" />
    {/* Center person */}
    <circle cx="22" cy="14" r="3.7" fill="#0E8A86" />
    <path d="M16 24.8C16.5 21 18.8 19.2 22 19.2C25.2 19.2 27.5 21 28 24.8H16Z" fill="#0E8A86" />
  </svg>
);

const HacktivistMegaphoneIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Megaphone cone */}
    <path
      d="M8.5 21.5L25.5 12.2V28.8L8.5 24.2V21.5Z"
      fill="#7D3FA0"
      stroke="#6B2F8F"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M25.5 12.2L28 11V30L25.5 28.8V12.2Z" fill="#A855F7" />
    {/* Handle */}
    <path d="M12.5 25L14.8 32.5H18.4L16.5 26" fill="#6B2F8F" />
    <rect x="6" y="20.4" width="3.5" height="5" rx="1.2" fill="#581C87" />
    {/* Sound waves */}
    <path d="M30.5 15.5C32.4 17 33.4 19 33.4 21C33.4 23 32.4 25 30.5 26.5" stroke="#7D3FA0" strokeWidth="2" strokeLinecap="round" />
    <path d="M33.2 12.5C36 14.8 37.3 17.8 37.3 21C37.3 24.2 36 27.2 33.2 29.5" stroke="#A855F7" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const ScriptKiddieLaptopIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Screen frame */}
    <rect x="7" y="9" width="26" height="17.5" rx="2.5" fill="#F5ECFC" stroke="#7D3FA0" strokeWidth="2.2" />
    {/* Crossed pre-made tools inside screen */}
    <path d="M15 13.5L25 22.5M25 13.5L15 22.5" stroke="#7D3FA0" strokeWidth="2.3" strokeLinecap="round" />
    <circle cx="15" cy="13.5" r="1.8" fill="#A855F7" />
    <circle cx="25" cy="13.5" r="1.8" fill="#A855F7" />
    {/* Keyboard base */}
    <path d="M4 28.2H36L34.2 31.8H5.8L4 28.2Z" fill="#7D3FA0" />
    <rect x="16" y="29.1" width="8" height="1.3" rx="0.6" fill="#E9D5FF" />
  </svg>
);

const AccidentalWarningIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Warning triangle */}
    <path
      d="M18.2 8.2C19 6.8 21 6.8 21.8 8.2L33.2 28.4C34 29.8 33 31.5 31.4 31.5H8.6C7 31.5 6 29.8 6.8 28.4L18.2 8.2Z"
      fill="#7D3FA0"
    />
    <path d="M20 15V22.2" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="20" cy="26.5" r="1.5" fill="#FFFFFF" />
    {/* Small bottom-right shield badge */}
    <path
      d="M30.5 21.8L36 23.8V28C36 31.3 33.7 33.7 30.5 34.8C27.3 33.7 25 31.3 25 28V23.8L30.5 21.8Z"
      fill="#581C87"
      stroke="#FFFFFF"
      strokeWidth="1.6"
    />
    <path d="M28.6 28.2L30 29.6L32.6 26.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CoreMotivationsTargetIcon: React.FC = () => (
  <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
    <circle cx="15" cy="17" r="10.5" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
    <circle cx="15" cy="17" r="6.3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.9" />
    <circle cx="15" cy="17" r="2.4" fill="#1E293B" />
    {/* Dart arrow striking bullseye */}
    <path d="M16.5 15.5L26.5 5.5" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M22.5 5.5H26.5V9.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24.2 3.8L28.2 7.8" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const MotiveDollarSvg: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
    <path
      d="M14 4.5V23.5M18.2 9.4C18.2 7.6 16.4 6.5 14 6.5C11.5 6.5 9.8 7.7 9.8 9.6C9.8 11.7 11.7 12.5 14.3 13.2C16.9 13.9 18.6 14.9 18.6 17.3C18.6 19.5 16.6 21 13.9 21C11.2 21 9.4 19.6 9.3 17.7"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MotiveEyeSvg: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
    <path
      d="M3.5 14C5.8 9.5 9.6 7.2 14 7.2C18.4 7.2 22.2 9.5 24.5 14C22.2 18.5 18.4 20.8 14 20.8C9.6 20.8 5.8 18.5 3.5 14Z"
      fill="#FFFFFF"
    />
    <circle cx="14" cy="14" r="4.3" fill="#1E64B5" />
    <circle cx="14" cy="14" r="2" fill="#FFFFFF" />
  </svg>
);

const MotiveBoltSvg: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
    <path
      d="M15.6 4L7.2 15.2H13.5L12.1 24L20.8 12.6H14.5L15.6 4Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

const MotiveMegaphoneSvg: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
    <path
      d="M5.5 12.2L17.8 7.5V19.5L5.5 15.8V12.2Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M8.5 16.5L10.3 22H13L11.5 17.2" fill="#FFFFFF" />
    <path d="M20.8 10.5C22.1 11.6 22.8 12.8 22.8 14C22.8 15.2 22.1 16.4 20.8 17.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

interface MotivationRowConfig {
  key: MotiveKey;
  conceptId: string;
  initialStep: number;
  label: string;
  detail: string;
  color: string;
  ringColor: string;
  hoverBorder: string;
  hoverBg: string;
  Icon: React.FC;
}

const MOTIVATIONS: MotivationRowConfig[] = [
  {
    key: 'financial',
    conceptId: '2.1-organized-crime',
    initialStep: 1,
    label: 'Financial Gain',
    detail: 'Ransomware, theft, extortion',
    color: '#DF6B27',
    ringColor: '#FDBA74',
    hoverBorder: 'hover:border-[#DF6B27]',
    hoverBg: 'hover:bg-[#FFF7ED]',
    Icon: MotiveDollarSvg,
  },
  {
    key: 'espionage',
    conceptId: '2.1-nation-state-apt',
    initialStep: 3,
    label: 'Espionage',
    detail: 'State secrets, IP theft, intelligence',
    color: '#1E64B5',
    ringColor: '#93C5FD',
    hoverBorder: 'hover:border-[#1E64B5]',
    hoverBg: 'hover:bg-[#EFF6FF]',
    Icon: MotiveEyeSvg,
  },
  {
    key: 'disruption',
    conceptId: '2.1-motivations-attributes',
    initialStep: 2,
    label: 'Disruption',
    detail: 'Downtime, sabotage, chaos',
    color: '#0E8A86',
    ringColor: '#5EEAD4',
    hoverBorder: 'hover:border-[#0E8A86]',
    hoverBg: 'hover:bg-[#F0FDFA]',
    Icon: MotiveBoltSvg,
  },
  {
    key: 'ideology',
    conceptId: '2.1-motivations-attributes',
    initialStep: 3,
    label: 'Ideology / Revenge',
    detail: 'Political causes, personal grudges',
    color: '#7D3FA0',
    ringColor: '#D8B4FE',
    hoverBorder: 'hover:border-[#7D3FA0]',
    hoverBg: 'hover:bg-[#FAF5FF]',
    Icon: MotiveMegaphoneSvg,
  },
];

export const Objective21VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const plotFrameRef = useRef<HTMLDivElement>(null);

  const [hoveredMotive, setHoveredMotive] = useState<MotiveKey | null>(null);
  const [hoveredActor, setHoveredActor] = useState<ActorKey | null>(null);
  const [frameDims, setFrameDims] = useState({ w: 760, h: 486 });

  // Measure the 2×2 plot frame so the SVG axes, crosshairs, and MotionPath circles stay crisp 1:1
  useLayoutEffect(() => {
    const updateDims = () => {
      const el = plotFrameRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 40 && r.height > 40) {
        const w = Math.round(r.width);
        const h = Math.round(r.height);
        setFrameDims((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
      }
    };

    updateDims();
    const ro = new ResizeObserver(updateDims);
    if (plotFrameRef.current) ro.observe(plotFrameRef.current);
    window.addEventListener('resize', updateDims);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateDims);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => {
      const el = plotFrameRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 40 && r.height > 40) {
        setFrameDims({ w: Math.round(r.width), h: Math.round(r.height) });
      }
    });
  }, []);

  // Derived pixel coordinates for the unified L-shaped axis arrows & crosshairs
  const axisX = 12;
  const axisBottomY = Math.max(120, frameDims.h - 12);
  const axisTopY = 14;
  const axisRightX = Math.max(120, frameDims.w - 14);
  const plotW = axisRightX - axisX;
  const plotH = axisBottomY - axisTopY;
  const midX = axisX + plotW * 0.5;
  const midY = axisTopY + plotH * 0.5;

  const yAxisD = `M ${axisX} ${axisBottomY} L ${axisX} ${axisTopY}`;
  const xAxisD = `M ${axisX} ${axisBottomY} L ${axisRightX} ${axisBottomY}`;
  // Subtle Exam-Trap trajectory along the inner vertical gutter from Hacktivists (Bottom-Left) up to Top-Left
  const trapStartX = axisX + plotW * 0.455;
  const trapStartY = axisTopY + plotH * 0.67;
  const trapEndX = axisX + plotW * 0.41;
  const trapEndY = axisTopY + plotH * 0.22;
  const trapCtrlX = axisX + plotW * 0.485;
  const trapCtrlY = axisTopY + plotH * 0.44;
  const trapArcD = `M ${trapStartX} ${trapStartY} Q ${trapCtrlX} ${trapCtrlY} ${trapEndX} ${trapEndY}`;

  // GSAP MotionPathPlugin & subtle studio pulse animations
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      const animateAlongPath = (
        dotSelector: string,
        pathId: string,
        duration: number,
        progressOffset: number,
      ) => {
        const pathEl = root.querySelector<SVGPathElement>(`#${pathId}`);
        const dotEl = root.querySelector<SVGCircleElement>(dotSelector);
        if (!pathEl || !dotEl) return;
        const d = pathEl.getAttribute('d');
        if (!d || d.trim().length === 0) return;
        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const tween = gsap.to(dotEl, {
          duration,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(progressOffset);
        gsap.set(dotEl, { opacity: 0.92 });
      };

      animateAlongPath('.o21-y-dot-0', 'o21-y-axis-path', 4.4, 0.14);
      animateAlongPath('.o21-y-dot-1', 'o21-y-axis-path', 4.4, 0.64);
      animateAlongPath('.o21-x-dot-0', 'o21-x-axis-path', 5.0, 0.2);
      animateAlongPath('.o21-x-dot-1', 'o21-x-axis-path', 5.0, 0.7);

      if (showExamTraps) {
        animateAlongPath('.o21-trap-dot', 'o21-trap-arc', 3.4, 0.18);
      }

      const motiveRings = root.querySelectorAll('.o21-motive-pulse');
      if (motiveRings.length > 0) {
        gsap.fromTo(
          motiveRings,
          { scale: 1, opacity: 0.42 },
          {
            scale: 1.36,
            opacity: 0,
            duration: 2.3,
            repeat: -1,
            stagger: 0.45,
            ease: 'power2.out',
            transformOrigin: 'center center',
          },
        );
      }

      const aptRing = root.querySelector('.o21-apt-beacon');
      if (aptRing) {
        gsap.fromTo(
          aptRing,
          { scale: 0.92, opacity: 0.5 },
          {
            scale: 1.32,
            opacity: 0,
            duration: 2.6,
            repeat: -1,
            ease: 'power2.out',
            transformOrigin: 'center center',
          },
        );
      }
    },
    {
      scope: stageRef,
      dependencies: [animationsEnabled, showExamTraps, frameDims],
      revertOnUpdate: true,
    },
  );

  const isActorHighlighted = (actor: ActorKey) =>
    hoveredMotive !== null && MOTIVE_TO_ACTORS[hoveredMotive].includes(actor);

  const isMotiveHighlighted = (motive: MotiveKey) =>
    hoveredActor !== null && ACTOR_TO_MOTIVES[hoveredActor].includes(motive);

  const renderCardBadges = (conceptId: string, trapTooltip?: string) => {
    const mastered = masteredIds.includes(conceptId);
    const hasTrap = showExamTraps && Boolean(trapTooltip);
    if (!mastered && !hasTrap) return null;

    return (
      <div className="absolute -top-2.5 -right-2 z-20 flex items-center gap-1">
        {mastered && (
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
            title="Quiz mastered"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
          </span>
        )}
        {hasTrap && (
          <span
            className="flex h-5 items-center gap-0.5 rounded-full bg-amber-500 px-1.5 text-[9.5px] font-extrabold text-white shadow-sm ring-2 ring-white"
            title={trapTooltip}
          >
            <AlertTriangle className="h-2.5 w-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[1340px] px-2 pt-1 pb-14 sm:px-4"
    >
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px]">
        {/* ====================================================================
            LEFT 70% — SOPHISTICATION & CAPABILITY × RESOURCES & FUNDING MATRIX
           ==================================================================== */}
        <section
          aria-label="Threat Actors Sophistication versus Resources Matrix"
          className="flex flex-col justify-center rounded-[18px] border border-slate-200/80 bg-white/75 p-3 shadow-[0_8px_28px_rgba(17,28,45,0.06)] backdrop-blur-sm sm:p-4"
        >
          <div className="flex flex-1 items-stretch">
            {/* Vertical Axis Title + HIGH / LOW Endpoints (Dedicated Column — Zero Clipping) */}
            <div className="flex w-12 shrink-0 items-stretch justify-between pr-1.5 select-none sm:w-14">
              {/* Rotated Axis Title */}
              <div className="flex w-5 items-center justify-center">
                <div className="-rotate-90 whitespace-nowrap text-center">
                  <span className="text-[12.5px] font-extrabold tracking-[0.01em] text-[#0F1D30]">
                    Sophistication &amp; Capability
                  </span>
                  <span className="ml-2 text-[9.5px] font-bold tracking-wider text-slate-400">
                    LOW → HIGH
                  </span>
                </div>
              </div>
              {/* HIGH / LOW Edge Labels aligned with Y-axis ends */}
              <div className="flex flex-col items-end justify-between py-3 text-[10.5px] font-bold tracking-[0.05em] text-[#52647A]">
                <span>HIGH</span>
                <span className="pb-4">LOW</span>
              </div>
            </div>

            {/* Right Stack: Plot Frame + Bottom X-Axis Labels */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* 2×2 Matrix Plot Frame */}
              <div
                ref={plotFrameRef}
                className="relative flex-1 min-h-[458px] pl-4 pr-3 pt-4 pb-5"
              >
                {/* Blueprint Grid Surface inside the L-axes (strictly behind axes & cards) */}
                <div
                  className="pointer-events-none absolute left-[12px] right-[14px] top-[14px] bottom-[12px] z-0 rounded-tr-[10px]"
                  style={{
                    backgroundColor: 'rgba(248, 250, 252, 0.85)',
                    backgroundImage:
                      'linear-gradient(to right, rgba(148,163,184,0.17) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.17) 1px, transparent 1px)',
                    backgroundSize: '42px 42px',
                  }}
                />

                {/* Unified 1:1 Pixel-Aligned Axis Arrows, Crosshairs & GSAP MotionPath Layer (z-0: Behind Labels & Cards) */}
                <svg
                  width={frameDims.w}
                  height={frameDims.h}
                  viewBox={`0 0 ${frameDims.w} ${frameDims.h}`}
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="o21PacketGlow" x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="2.2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <marker
                      id="o21TrapArrow"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#D97706" />
                    </marker>
                  </defs>

                  {/* 2×2 Center Crosshair Dividers */}
                  <line
                    x1={midX}
                    y1={axisTopY}
                    x2={midX}
                    y2={axisBottomY}
                    stroke="#8E9EB3"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={axisX}
                    y1={midY}
                    x2={axisRightX - 10}
                    y2={midY}
                    stroke="#8E9EB3"
                    strokeWidth="1.6"
                  />

                  {/* Subtle Exam-Trap Correction Trajectory (Hacktivists Bottom-Left → Top-Left) */}
                  {showExamTraps && (
                    <g className="hidden md:block">
                      <path
                        id="o21-trap-arc"
                        d={trapArcD}
                        fill="none"
                        stroke="#D97706"
                        strokeWidth="1.8"
                        strokeDasharray="5 4"
                        strokeLinecap="round"
                        opacity="0.72"
                        markerEnd="url(#o21TrapArrow)"
                      />
                      {animationsEnabled && (
                        <circle
                          className="o21-trap-dot"
                          r="3.5"
                          fill="#F59E0B"
                          stroke="#FFFFFF"
                          strokeWidth="1.4"
                          opacity={0}
                          filter="url(#o21PacketGlow)"
                        />
                      )}
                    </g>
                  )}

                  {/* Vertical Y-Axis Shaft + Top Arrowhead */}
                  <path
                    id="o21-y-axis-path"
                    d={yAxisD}
                    stroke="#8A9BB0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <polygon
                    points={`${axisX},${axisTopY - 10} ${axisX - 5.5},${axisTopY + 2} ${axisX + 5.5},${axisTopY + 2}`}
                    fill="#7C8FA6"
                  />

                  {/* Horizontal X-Axis Shaft + Right Arrowhead */}
                  <path
                    id="o21-x-axis-path"
                    d={xAxisD}
                    stroke="#8A9BB0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <polygon
                    points={`${axisRightX + 10},${axisBottomY} ${axisRightX - 2},${axisBottomY - 5.5} ${axisRightX - 2},${axisBottomY + 5.5}`}
                    fill="#7C8FA6"
                  />

                  {/* Glowing MotionPath Pulses Along Both Axes (init opacity={0}, revealed after .progress()) */}
                  {animationsEnabled && (
                    <g>
                      <circle
                        className="o21-y-dot-0"
                        r="3.6"
                        fill="#1E64B5"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        opacity={0}
                        filter="url(#o21PacketGlow)"
                      />
                      <circle
                        className="o21-y-dot-1"
                        r="3.2"
                        fill="#60A5FA"
                        stroke="#FFFFFF"
                        strokeWidth="1.3"
                        opacity={0}
                        filter="url(#o21PacketGlow)"
                      />
                      <circle
                        className="o21-x-dot-0"
                        r="3.6"
                        fill="#DF6B27"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        opacity={0}
                        filter="url(#o21PacketGlow)"
                      />
                      <circle
                        className="o21-x-dot-1"
                        r="3.2"
                        fill="#FDBA74"
                        stroke="#FFFFFF"
                        strokeWidth="1.3"
                        opacity={0}
                        filter="url(#o21PacketGlow)"
                      />
                    </g>
                  )}
                </svg>

                {/* ============================================================
                    FOREGROUND 2-COLUMN QUADRANT CONTENT (z-10, Zero Overlap)
                   ============================================================ */}
                <div className="relative z-10 grid h-full min-h-[430px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
                  {/* ------------------ LEFT HALF (LOW RESOURCES) ------------------ */}
                  <div className="flex flex-col justify-between gap-3 md:pr-2">
                    {/* TOP-LEFT OPEN QUADRANT LABEL + OPTIONAL HACKTIVIST TRAP CALLOUT */}
                    <div className="flex flex-1 flex-col items-center justify-center pt-3 pb-1 text-center">
                      <p className="text-[13px] font-semibold leading-snug text-[#475569]">
                        High Sophistication /
                        <br />
                        Low Resources
                      </p>
                      {showExamTraps && (
                        <button
                          type="button"
                          onClick={() => onSelectConcept(byId('2.1-hacktivists-unskilled'), 0)}
                          className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300/90 bg-amber-50/95 px-2.5 py-1 text-[10px] font-extrabold text-amber-800 shadow-xs transition-all hover:border-amber-400 hover:bg-amber-100"
                        >
                          <AlertTriangle className="h-3 w-3 shrink-0 text-amber-600" />
                          <span>SY0-701 Fix: Hacktivists belong here</span>
                        </button>
                      )}
                    </div>

                    {/* MID-LEFT: INSIDER THREATS & SHADOW IT (TEAL CARD, STRADDLES MIDLINE) */}
                    <button
                      type="button"
                      onClick={() => onSelectConcept(byId('2.1-insider-vs-shadow-it'), 0)}
                      onMouseEnter={() => setHoveredActor('insider')}
                      onMouseLeave={() => setHoveredActor(null)}
                      className={`group relative w-full cursor-pointer rounded-[12px] border-2 border-[#0E8A86] bg-white px-3.5 py-2.5 text-left shadow-[0_7px_20px_rgba(14,138,134,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(14,138,134,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A86] ${
                        isActorHighlighted('insider')
                          ? 'ring-2 ring-[#0E8A86] ring-offset-2 -translate-y-0.5 bg-[#F0FDFA]'
                          : ''
                      }`}
                    >
                      {renderCardBadges(
                        '2.1-insider-vs-shadow-it',
                        'Exam Trap: Shadow IT ≠ Malicious Insider',
                      )}
                      <div className="flex items-center gap-2.5">
                        <div className="flex shrink-0 items-center gap-1">
                          <InsiderBadgeIcon />
                          <ShadowItTeamIcon />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[13.5px] font-extrabold leading-tight text-[#0F1D30]">
                              Insider Threats &amp; Shadow IT
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0E8A86] opacity-0 transition-opacity group-hover:opacity-100" />
                          </div>
                          <p className="mt-0.5 text-[11.5px] font-medium text-[#475569]">
                            Trusted internal access, varying skill
                          </p>
                          {showExamTraps && (
                            <span className="mt-1 inline-flex items-center gap-1 rounded-md border border-amber-300/90 bg-amber-50 px-1.5 py-0.5 text-[9.5px] font-extrabold text-amber-800">
                              <AlertTriangle className="h-2.5 w-2.5 shrink-0 text-amber-600" />
                              <span>Shadow IT ≠ Malicious Insider</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </button>

                    {/* BOTTOM-LEFT: HACKTIVISTS, SCRIPT KIDDIES & ACCIDENTAL USERS (PURPLE CARD) */}
                    <div className="relative rounded-[12px] border-2 border-[#7D3FA0] bg-white px-2.5 py-2 shadow-[0_8px_22px_rgba(125,63,160,0.12)]">
                      {renderCardBadges(
                        '2.1-hacktivists-unskilled',
                        'Exam Trap: Hacktivists = High Skill / Low Budget (Top-Left)',
                      )}
                      <div className="flex flex-col divide-y divide-purple-100/90">
                        {/* Row 1: Hacktivists */}
                        <button
                          type="button"
                          onClick={() => onSelectConcept(byId('2.1-hacktivists-unskilled'), 0)}
                          onMouseEnter={() => setHoveredActor('hacktivist')}
                          onMouseLeave={() => setHoveredActor(null)}
                          className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2 py-1.5 text-left transition-colors hover:bg-[#FAF5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0] ${
                            isActorHighlighted('hacktivist') ? 'bg-[#F5ECFC]' : ''
                          }`}
                        >
                          <HacktivistMegaphoneIcon />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[13px] font-extrabold text-[#0F1D30]">
                                Hacktivists
                              </span>
                              {showExamTraps && (
                                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-800 ring-1 ring-amber-300/80">
                                  High Skill / Low Budget
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-medium text-[#475569]">
                              Ideology, DDoS
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7D3FA0] opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>

                        {/* Row 2: Unskilled / Script Kiddies */}
                        <button
                          type="button"
                          onClick={() => onSelectConcept(byId('2.1-hacktivists-unskilled'), 2)}
                          onMouseEnter={() => setHoveredActor('unskilled')}
                          onMouseLeave={() => setHoveredActor(null)}
                          className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2 py-1.5 text-left transition-colors hover:bg-[#FAF5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0] ${
                            isActorHighlighted('unskilled') ? 'bg-[#F5ECFC]' : ''
                          }`}
                        >
                          <ScriptKiddieLaptopIcon />
                          <div className="min-w-0 flex-1">
                            <span className="block text-[13px] font-extrabold text-[#0F1D30]">
                              Unskilled / Script Kiddies
                            </span>
                            <p className="text-[11px] font-medium text-[#475569]">
                              Pre-made tools, clout
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7D3FA0] opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>

                        {/* Row 3: Accidental / Negligent Users */}
                        <button
                          type="button"
                          onClick={() => onSelectConcept(byId('2.1-insider-vs-shadow-it'), 1)}
                          onMouseEnter={() => setHoveredActor('accidental')}
                          onMouseLeave={() => setHoveredActor(null)}
                          className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2 py-1.5 text-left transition-colors hover:bg-[#FAF5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0] ${
                            isActorHighlighted('accidental') ? 'bg-[#F5ECFC]' : ''
                          }`}
                        >
                          <AccidentalWarningIcon />
                          <div className="min-w-0 flex-1">
                            <span className="block text-[13px] font-extrabold text-[#0F1D30]">
                              Accidental / Negligent Users
                            </span>
                            <p className="text-[11px] font-medium text-[#475569]">
                              Human error, unintentional risk
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7D3FA0] opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* ------------------ RIGHT HALF (HIGH RESOURCES) ------------------ */}
                  <div className="flex flex-col justify-between gap-2 md:pl-2">
                    {/* TOP-RIGHT: NATION-STATE / APTS (BLUE CARD) */}
                    <button
                      type="button"
                      onClick={() => onSelectConcept(byId('2.1-nation-state-apt'), 0)}
                      onMouseEnter={() => setHoveredActor('nation-state')}
                      onMouseLeave={() => setHoveredActor(null)}
                      className={`group relative w-full cursor-pointer rounded-[12px] border-2 border-[#1E64B5] bg-white px-3.5 py-2.5 text-left shadow-[0_8px_22px_rgba(30,100,181,0.13)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(30,100,181,0.19)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E64B5] ${
                        isActorHighlighted('nation-state')
                          ? 'ring-2 ring-[#1E64B5] ring-offset-2 -translate-y-0.5 bg-[#EFF6FF]'
                          : ''
                      }`}
                    >
                      {renderCardBadges('2.1-nation-state-apt')}
                      <div className="flex items-center gap-2.5">
                        <div className="relative flex shrink-0 items-center gap-1">
                          <div className="relative">
                            <NationStateGlobeIcon />
                            {animationsEnabled && (
                              <span className="o21-apt-beacon pointer-events-none absolute inset-0 rounded-full border-2 border-[#60A5FA]" />
                            )}
                          </div>
                          <NationStateCapitolIcon />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[14px] font-extrabold leading-tight text-[#0F1D30]">
                              Nation-State / APTs
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#1E64B5] opacity-0 transition-opacity group-hover:opacity-100" />
                          </div>
                          <p className="mt-0.5 text-[11.5px] font-medium text-[#475569]">
                            Espionage, cyber warfare, zero-days
                          </p>
                        </div>
                      </div>
                    </button>

                    {/* TOP-RIGHT SUBTLE QUADRANT LABEL */}
                    <div className="flex items-center justify-center py-1 text-center">
                      <p className="text-[13px] font-semibold leading-snug text-[#475569]">
                        High Sophistication /
                        <br />
                        High Resources
                      </p>
                    </div>

                    {/* MID-RIGHT: ORGANIZED CRIME & COMPETITORS (ORANGE CARD, STRADDLES MIDLINE) */}
                    <div className="relative mr-0 rounded-[12px] border-2 border-[#DF6B27] bg-white px-2.5 py-2 shadow-[0_8px_22px_rgba(223,107,39,0.13)] sm:mr-4">
                      {renderCardBadges(
                        '2.1-organized-crime',
                        'Exam Trap: Organized Crime has High Sophistication & High Funding',
                      )}
                      <div className="flex flex-col divide-y divide-orange-100/90">
                        {/* Row 1: Organized Crime */}
                        <button
                          type="button"
                          onClick={() => onSelectConcept(byId('2.1-organized-crime'), 0)}
                          onMouseEnter={() => setHoveredActor('organized-crime')}
                          onMouseLeave={() => setHoveredActor(null)}
                          className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2 py-2 text-left transition-colors hover:bg-[#FFF7ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF6B27] ${
                            isActorHighlighted('organized-crime') ? 'bg-[#FFF2E4]' : ''
                          }`}
                        >
                          <OrganizedCrimeLockIcon />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[13.5px] font-extrabold text-[#0F1D30]">
                                Organized Crime
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#DF6B27] opacity-0 transition-opacity group-hover:opacity-100" />
                            </div>
                            <p className="text-[11px] font-medium text-[#475569]">
                              Ransomware, financial extortion
                            </p>
                          </div>
                        </button>

                        {/* Row 2: Competitors */}
                        <button
                          type="button"
                          onClick={() => onSelectConcept(byId('2.1-organized-crime'), 3)}
                          onMouseEnter={() => setHoveredActor('competitors')}
                          onMouseLeave={() => setHoveredActor(null)}
                          className={`group flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-2 py-2 text-left transition-colors hover:bg-[#FFF7ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF6B27] ${
                            isActorHighlighted('competitors') ? 'bg-[#FFF2E4]' : ''
                          }`}
                        >
                          <CompetitorsBriefcaseIcon />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[13.5px] font-extrabold text-[#0F1D30]">
                                Competitors
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#DF6B27] opacity-0 transition-opacity group-hover:opacity-100" />
                            </div>
                            <p className="text-[11px] font-medium text-[#475569]">
                              IP theft
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* BOTTOM-RIGHT OPEN QUADRANT LABEL */}
                    <div className="flex flex-1 items-center justify-center py-6 text-center">
                      <p className="text-[13px] font-semibold leading-snug text-[#475569]">
                        Low Sophistication /
                        <br />
                        High Resources
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horizontal X-Axis Labels Directly Under Axis Arrow */}
              <div className="mt-1 flex items-center justify-between pl-3 pr-2 select-none">
                <span className="text-[10.5px] font-bold tracking-[0.05em] text-[#52647A]">
                  LOW
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-extrabold tracking-[0.01em] text-[#0F1D30]">
                    Resources &amp; Funding
                  </span>
                  <span className="text-[9.5px] font-bold tracking-wider text-slate-400">
                    LOW → HIGH
                  </span>
                </div>
                <span className="text-[10.5px] font-bold tracking-[0.05em] text-[#52647A]">
                  HIGH
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            RIGHT 30% — CORE MOTIVATIONS STUDIO CARD (1:1 WHITE ELEVATED PANEL)
           ==================================================================== */}
        <section
          aria-label="Core Motivations"
          className="flex flex-col rounded-[18px] border border-slate-200/90 bg-white p-5 shadow-[0_12px_32px_rgba(17,28,45,0.09)]"
        >
          {/* Card Header matching 2.1 JPG: Target Icon + Core Motivations */}
          <button
            type="button"
            onClick={() => onSelectConcept(byId('2.1-motivations-attributes'), 0)}
            className="group mb-4 flex w-full cursor-pointer items-center justify-between rounded-[10px] px-1 py-0.5 text-left transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <div className="flex items-center gap-2.5">
              <CoreMotivationsTargetIcon />
              <h2 className="text-[19px] font-extrabold tracking-[-0.01em] text-[#0F1D30]">
                Core Motivations
              </h2>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F1D30]" />
          </button>

          {/* 4 Crisp Motivation Rows matching 2.1 JPG */}
          <div className="flex flex-1 flex-col justify-between gap-3">
            {MOTIVATIONS.map((m) => {
              const Icon = m.Icon;
              const mastered = masteredIds.includes(m.conceptId);
              const highlighted = isMotiveHighlighted(m.key);

              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => onSelectConcept(byId(m.conceptId), m.initialStep)}
                  onMouseEnter={() => setHoveredMotive(m.key)}
                  onMouseLeave={() => setHoveredMotive(null)}
                  className={`group relative flex w-full cursor-pointer items-center gap-3.5 rounded-[13px] border-[1.5px] border-[#CBD5E1] bg-[#F5F8FC] px-3.5 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${m.hoverBorder} ${m.hoverBg} ${
                    highlighted
                      ? '-translate-y-0.5 border-slate-400 bg-white shadow-md ring-2 ring-slate-300/70'
                      : ''
                  }`}
                >
                  {mastered && (
                    <span
                      className="absolute -right-2 -top-2 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
                      title="Quiz mastered"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  )}

                  {/* Circular Solid Icon Badge + Subtle GSAP Pulse */}
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                    {animationsEnabled && (
                      <span
                        className="o21-motive-pulse pointer-events-none absolute inset-0 rounded-full border-2"
                        style={{ borderColor: m.ringColor }}
                      />
                    )}
                    <span
                      className="relative flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: m.color }}
                    >
                      <Icon />
                    </span>
                  </div>

                  {/* Text Block */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[15px] font-extrabold leading-tight text-[#0F1D30]">
                        {m.label}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                        style={{ color: m.color }}
                      />
                    </div>
                    <p className="mt-0.5 text-[12px] font-medium leading-snug text-[#475569]">
                      {m.detail}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Subtle SY0-701 Attributes Footer Strip */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('2.1-motivations-attributes'), 0)}
              className="group relative mt-0.5 flex w-full cursor-pointer items-center justify-between rounded-[11px] border border-slate-200 bg-slate-50/90 px-3 py-2 text-left transition-all hover:border-[#1E64B5]/50 hover:bg-[#EFF6FF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E64B5]"
            >
              {masteredIds.includes('2.1-motivations-attributes') && (
                <span
                  className="absolute -right-2 -top-2 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
                  title="Quiz mastered"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
              )}
              <div className="min-w-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.07em] text-[#1E64B5]">
                  4 SY0-701 Actor Attributes
                </span>
                <span className="block text-[11px] font-semibold text-[#475569]">
                  Location · Resources · Sophistication · Motivation
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#1E64B5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

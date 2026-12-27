import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_1_1 } from '../../../data/objectives/domain1/obj_1_1';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_1_1.concepts.find((c) => c.id === id) ?? OBJ_1_1.concepts[0];

const COLUMNS = [
  {
    key: 'tech',
    label: 'Technical',
    stepIndex: 0,
    headerBg: 'linear-gradient(180deg, #256CC5 0%, #1B59AA 100%)',
    headerShadow: '0 4px 12px rgba(27, 89, 170, 0.24)',
    accent: '#1E64B5',
    cellBg: '#E4EFFC',
    cellHoverBg: '#D4E6FB',
    cellBorder: '#2C6DB9',
    cellHoverBorder: '#1A4E8F',
    textAccent: '#133C75',
    icon: 'gear',
  },
  {
    key: 'mgmt',
    label: 'Managerial',
    stepIndex: 1,
    headerBg: 'linear-gradient(180deg, #10948F 0%, #0B7A76 100%)',
    headerShadow: '0 4px 12px rgba(14, 138, 134, 0.24)',
    accent: '#0E8A86',
    cellBg: '#DFF4F2',
    cellHoverBg: '#CBECE9',
    cellBorder: '#158A85',
    cellHoverBorder: '#0B6360',
    textAccent: '#0B4D4A',
    icon: 'clipboard',
  },
  {
    key: 'ops',
    label: 'Operational',
    stepIndex: 2,
    headerBg: 'linear-gradient(180deg, #E87429 0%, #D35F1B 100%)',
    headerShadow: '0 4px 12px rgba(223, 107, 39, 0.24)',
    accent: '#DF6B27',
    cellBg: '#FDEFE2',
    cellHoverBg: '#FCE1C8',
    cellBorder: '#DE712C',
    cellHoverBorder: '#B44E12',
    textAccent: '#86350C',
    icon: 'people',
  },
  {
    key: 'phys',
    label: 'Physical',
    stepIndex: 3,
    headerBg: 'linear-gradient(180deg, #8A49B2 0%, #713594 100%)',
    headerShadow: '0 4px 12px rgba(125, 63, 160, 0.24)',
    accent: '#7D3FA0',
    cellBg: '#F3E9F9',
    cellHoverBg: '#E8D6F5',
    cellBorder: '#8345A6',
    cellHoverBorder: '#5E2A7D',
    textAccent: '#4C1D6A',
    icon: 'fence',
  },
] as const;

interface MatrixCell {
  label: string;
  conceptId: string;
  stepIndex: number;
  isTrap?: boolean;
  trapHint?: string;
  hasShieldBadge?: boolean;
}

interface MatrixRow {
  key: string;
  label: string;
  icon: 'shield' | 'warn' | 'search' | 'wrench' | 'bypass' | 'scroll';
  conceptId: string;
  stepIndex: number;
  cells: readonly MatrixCell[];
}

const ROWS: readonly MatrixRow[] = [
  {
    key: 'prev',
    label: 'Preventive',
    icon: 'shield',
    conceptId: 'd1-1-preventive-deterrent',
    stepIndex: 0,
    cells: [
      {
        label: 'Firewall / MFA / GPO',
        conceptId: 'd1-1-preventive-deterrent',
        stepIndex: 0,
        hasShieldBadge: true,
      },
      {
        label: 'Risk Assessment',
        conceptId: 'd1-1-preventive-deterrent',
        stepIndex: 0,
      },
      {
        label: 'Guard Shack (ID Check)',
        conceptId: 'd1-1-directive-audit-fixes',
        stepIndex: 3,
        isTrap: true,
        trapHint:
          'SY0-701 Audit Fix: Security Training moved to Operational Directive (guides compliance); Guard Shack ID verification actively blocks unauthorized entry.',
      },
      {
        label: 'Badge Locks / Bollards',
        conceptId: 'd1-1-preventive-deterrent',
        stepIndex: 1,
      },
    ],
  },
  {
    key: 'deter',
    label: 'Deterrent',
    icon: 'warn',
    conceptId: 'd1-1-preventive-deterrent',
    stepIndex: 2,
    cells: [
      { label: 'Login Banners', conceptId: 'd1-1-preventive-deterrent', stepIndex: 2 },
      { label: 'Sanction Policies', conceptId: 'd1-1-preventive-deterrent', stepIndex: 2 },
      { label: 'Security Guards', conceptId: 'd1-1-preventive-deterrent', stepIndex: 3 },
      { label: 'CCTV / Signs', conceptId: 'd1-1-preventive-deterrent', stepIndex: 3 },
    ],
  },
  {
    key: 'detect',
    label: 'Detective',
    icon: 'search',
    conceptId: 'd1-1-detective-corrective',
    stepIndex: 0,
    cells: [
      { label: 'SIEM / IDS Logs', conceptId: 'd1-1-detective-corrective', stepIndex: 0 },
      { label: 'Compliance Audits', conceptId: 'd1-1-detective-corrective', stepIndex: 0 },
      { label: 'Guard Patrols', conceptId: 'd1-1-detective-corrective', stepIndex: 1 },
      { label: 'Motion Sensors', conceptId: 'd1-1-detective-corrective', stepIndex: 1 },
    ],
  },
  {
    key: 'corr',
    label: 'Corrective',
    icon: 'wrench',
    conceptId: 'd1-1-detective-corrective',
    stepIndex: 2,
    cells: [
      { label: 'Patching / Backups', conceptId: 'd1-1-detective-corrective', stepIndex: 2 },
      { label: 'Policy Updates', conceptId: 'd1-1-detective-corrective', stepIndex: 2 },
      {
        label: 'IR / Law Enforcement',
        conceptId: 'd1-1-directive-audit-fixes',
        stepIndex: 3,
        isTrap: true,
        trapHint:
          'SY0-701 Audit Fix: Automated Backups & Restores moved to Technical Corrective; human incident response and contacting law enforcement are Operational Corrective.',
      },
      { label: 'Fire Suppression', conceptId: 'd1-1-detective-corrective', stepIndex: 3 },
    ],
  },
  {
    key: 'comp',
    label: 'Compensating',
    icon: 'bypass',
    conceptId: 'd1-1-compensating-sod',
    stepIndex: 0,
    cells: [
      { label: 'Isolating Legacy VLAN', conceptId: 'd1-1-compensating-sod', stepIndex: 0 },
      { label: 'Separation of Duties', conceptId: 'd1-1-compensating-sod', stepIndex: 1 },
      { label: 'Manual Audits', conceptId: 'd1-1-compensating-sod', stepIndex: 2 },
      { label: 'Temporary Guard', conceptId: 'd1-1-compensating-sod', stepIndex: 3 },
    ],
  },
  {
    key: 'dir',
    label: 'Directive',
    icon: 'scroll',
    conceptId: 'd1-1-directive-audit-fixes',
    stepIndex: 0,
    cells: [
      {
        label: 'Encrypted Folder Rules',
        conceptId: 'd1-1-directive-audit-fixes',
        stepIndex: 2,
        isTrap: true,
        trapHint:
          'SY0-701 Audit Fix: GPO & MDM Rules actively block non-compliant settings (Technical Preventive). Technical Directive instructs users to save sensitive files in encrypted folders.',
      },
      { label: 'AUP / Written SOPs', conceptId: 'd1-1-directive-audit-fixes', stepIndex: 0 },
      {
        label: 'Security Training',
        conceptId: 'd1-1-directive-audit-fixes',
        stepIndex: 1,
        isTrap: true,
        trapHint:
          'SY0-701 Audit Fix: Written SOPs moved to Managerial; Security Awareness Training moved here from Preventive because it directs people rather than hard-blocking.',
      },
      { label: 'Posted Rules', conceptId: 'd1-1-directive-audit-fixes', stepIndex: 1 },
    ],
  },
];

const ColHeaderIcon: React.FC<{ kind: (typeof COLUMNS)[number]['icon'] }> = ({ kind }) => {
  if (kind === 'gear') {
    return (
      <svg viewBox="0 0 32 26" className="w-7 h-6 shrink-0" fill="none" aria-hidden="true">
        {/* Large Left Meshing Gear */}
        <g className="d11-gear-main" style={{ transformOrigin: '11.5px 13px' }}>
          <path
            d="M11.5 4.2l1.2 1.9 2.2-.5.2 2.2 2.1.8-.9 2 1.4 1.7-1.7 1.4.9 2-2.1.8-.2 2.2-2.2-.5-1.2 1.9-1.2-1.9-2.2.5-.2-2.2-2.1-.8.9-2-1.4-1.7 1.7-1.4-.9-2 2.1-.8.2-2.2 2.2.5 1.2-1.9z"
            fill="white"
          />
          <circle cx="11.5" cy="13" r="3.4" fill="#1D5FB5" />
        </g>
        {/* Top-Right Secondary Gear */}
        <g className="d11-gear-sub" style={{ transformOrigin: '24px 8px' }}>
          <path
            d="M24 3.4l.8 1.3 1.5-.2.1 1.5 1.3.7-.7 1.3.7 1.3-1.3.7-.1 1.5-1.5-.2-.8 1.3-.8-1.3-1.5.2-.1-1.5-1.3-.7.7-1.3-.7-1.3 1.3-.7.1-1.5 1.5.2.8-1.3z"
            fill="white"
            fillOpacity="0.94"
          />
          <circle cx="24" cy="8" r="1.7" fill="#1D5FB5" />
        </g>
        {/* Bottom-Right Tertiary Gear */}
        <g className="d11-gear-sub" style={{ transformOrigin: '24.2px 18.4px' }}>
          <path
            d="M24.2 14.3l.7 1.1 1.3-.2.1 1.3 1.1.6-.6 1.2.6 1.2-1.1.6-.1 1.3-1.3-.2-.7 1.1-.7-1.1-1.3.2-.1-1.3-1.1-.6.6-1.2-.6-1.2 1.1-.6.1-1.3 1.3.2.7-1.1z"
            fill="white"
            fillOpacity="0.9"
          />
          <circle cx="24.2" cy="18.4" r="1.5" fill="#1D5FB5" />
        </g>
      </svg>
    );
  }

  if (kind === 'clipboard') {
    return (
      <svg viewBox="0 0 26 26" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
        <rect x="4.5" y="4.5" width="17" height="19" rx="2.6" fill="white" />
        <rect x="9" y="2.2" width="8" height="3.8" rx="1.4" fill="#CCFBF1" stroke="#0C7D7A" strokeWidth="1.2" />
        <circle cx="13" cy="3.9" r="0.8" fill="#0C7D7A" />
        <path
          d="M7.6 10.6l1.3 1.3 2.3-2.5M12.8 10.8h5.5M7.6 14.8l1.3 1.3 2.3-2.5M12.8 15h5.5M7.6 19l1.3 1.3 2.3-2.5M12.8 19.2h4.2"
          stroke="#0C7D7A"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'people') {
    return (
      <svg viewBox="0 0 32 24" className="w-7 h-6 shrink-0" fill="none" aria-hidden="true">
        {/* Left Person */}
        <circle cx="7.4" cy="9.2" r="2.7" fill="white" fillOpacity="0.9" />
        <path d="M2.6 19.4c0-2.8 2.1-4.7 4.8-4.7 1.3 0 2.5.4 3.4 1.2v3.5H2.6z" fill="white" fillOpacity="0.86" />
        {/* Right Person */}
        <circle cx="24.6" cy="9.2" r="2.7" fill="white" fillOpacity="0.9" />
        <path d="M21.2 15.9c.9-.8 2.1-1.2 3.4-1.2 2.7 0 4.8 1.9 4.8 4.7h-8.2v-3.5z" fill="white" fillOpacity="0.86" />
        {/* Center Leader */}
        <circle cx="16" cy="7.4" r="3.6" fill="white" />
        <path d="M9.6 20.4c0-3.7 2.8-6.2 6.4-6.2s6.4 2.5 6.4 6.2H9.6z" fill="white" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 26" className="w-7 h-6 shrink-0" fill="none" aria-hidden="true">
      {/* Picket Fence Slats & Rails */}
      <rect x="3" y="9.2" width="23" height="2.4" rx="0.8" fill="white" fillOpacity="0.9" />
      <rect x="3" y="16.2" width="16" height="2.4" rx="0.8" fill="white" fillOpacity="0.9" />
      <path d="M5 22V6.6L6.8 4l1.8 2.6V22H5z" fill="white" />
      <path d="M10.5 22V6.6L12.3 4l1.8 2.6V22h-3.6z" fill="white" />
      <path d="M16 22V6.6L17.8 4l1.8 2.6V13H16v9z" fill="white" />
      <path d="M21.5 13V6.6L23.3 4l1.8 2.6V13h-3.6z" fill="white" />
      {/* Padlock Overlay */}
      <path d="M20.4 15.2v-1.9a2.5 2.5 0 015 0v1.9" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
      <rect x="18.2" y="14.8" width="9.4" height="8" rx="1.8" fill="white" stroke="#783BA0" strokeWidth="1.2" />
      <circle cx="22.9" cy="18.3" r="1.2" fill="#783BA0" />
      <path d="M22.9 19.2v1.6" stroke="#783BA0" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
};

const RowTypeIcon: React.FC<{ kind: MatrixRow['icon']; active: boolean }> = ({ kind, active }) => {
  const ink = active ? '#1E64B5' : '#182438';
  return (
    <svg viewBox="0 0 26 26" className="w-[22px] h-[22px] shrink-0 transition-colors" fill="none" aria-hidden="true">
      {kind === 'shield' && (
        <>
          <path
            d="M13 2.5l8.4 3.4v6.2c0 5.3-3.5 9.1-8.4 11.2-4.9-2.1-8.4-5.9-8.4-11.2V5.9L13 2.5z"
            fill={ink}
          />
          <path
            d="M13 5.2l5.8 2.3v4.4c0 3.7-2.4 6.5-5.8 8-3.4-1.5-5.8-4.3-5.8-8V7.5L13 5.2z"
            fill="none"
            stroke="white"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'warn' && (
        <>
          <path
            d="M13 3.2l9.6 17.2a1.3 1.3 0 01-1.14 1.94H4.54A1.3 1.3 0 013.4 20.4L13 3.2z"
            fill={ink}
          />
          <path d="M13 9.5v5.3" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="13" cy="18.1" r="1.35" fill="white" />
        </>
      )}
      {kind === 'search' && (
        <>
          <circle cx="11.2" cy="11.2" r="6.6" fill={active ? '#DBEAFE' : '#EDF2F7'} stroke={ink} strokeWidth="2.5" />
          <path d="M16.2 16.2l6 6" stroke={ink} strokeWidth="3.1" strokeLinecap="round" />
        </>
      )}
      {kind === 'wrench' && (
        <path
          d="M16.3 3.8a5.4 5.4 0 00-5.4 7.4L4.2 17.9a2.4 2.4 0 103.4 3.4l6.7-6.7a5.4 5.4 0 007.4-5.4l-3.1 3.1-3-3 3.1-3.1a5.2 5.2 0 00-2.4-2.4z"
          fill={ink}
        />
      )}
      {kind === 'bypass' && (
        <>
          <path
            d="M6.2 21.8v-6.8a6 6 0 016-6h6.4"
            stroke={ink}
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M16.4 4.2L22.8 9l-6.4 4.8V4.2z" fill={ink} />
        </>
      )}
      {kind === 'scroll' && (
        <>
          <path
            d="M7.2 4h11.8a2 2 0 012 2v13.5a2.5 2.5 0 01-2.5 2.5H7.2a2.2 2.2 0 01-2.2-2.2V6.2A2.2 2.2 0 017.2 4z"
            fill={ink}
          />
          <path d="M4.2 7.2h2.2v12.4a1.8 1.8 0 01-1.8 1.8H4.2V7.2z" fill={ink} fillOpacity="0.82" />
          <path
            d="M9.6 8.8h7.6M9.6 12.6h7.6M9.6 16.4h5.2"
            stroke="white"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
};

export const Objective11VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const headerRowRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<{ r: number; c: number } | null>(null);
  const [railGeo, setRailGeo] = useState<{ width: number; height: number; headerD: string; spineD: string }>({
    width: 0,
    height: 0,
    headerD: '',
    spineD: '',
  });

  const recomputeRails = () => {
    const matrixEl = matrixRef.current;
    const headerEl = headerRowRef.current;
    if (!matrixEl || !headerEl) return;

    const mRect = matrixEl.getBoundingClientRect();
    const hRect = headerEl.getBoundingClientRect();
    if (mRect.width < 100 || mRect.height < 100) return;

    const spineX = 172;
    const dividerY = Math.round(hRect.bottom - mRect.top);
    const width = Math.round(mRect.width);
    const height = Math.round(mRect.height);

    setRailGeo({
      width,
      height,
      headerD: `M ${spineX + 10} ${dividerY} L ${width - 10} ${dividerY}`,
      spineD: `M ${spineX} 10 L ${spineX} ${height - 10}`,
    });
  };

  useLayoutEffect(() => {
    recomputeRails();
    const ro = new ResizeObserver(() => recomputeRails());
    if (matrixRef.current) ro.observe(matrixRef.current);
    window.addEventListener('resize', recomputeRails);
    const timer = window.setTimeout(recomputeRails, 150);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeRails);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeRails());
  }, []);

  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const root = stageRef.current;
      if (!root) return;

      // Subtle continuous mechanical mesh rotation on Technical category gears
      gsap.to('.d11-gear-main', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      gsap.to('.d11-gear-sub', {
        rotation: -360,
        duration: 11,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      // Verify SVG paths exist in DOM with non-empty d before attaching MotionPathPlugin
      const headerRail = root.querySelector<SVGPathElement>('#d11-matrix-header-rail');
      if (headerRail && headerRail.getAttribute('d')?.trim()) {
        gsap.to('.d11-header-pulse', {
          duration: 5.2,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: headerRail,
            align: headerRail,
            alignOrigin: [0.5, 0.5],
          },
        });
      }

      const spineRail = root.querySelector<SVGPathElement>('#d11-matrix-spine-rail');
      if (spineRail && spineRail.getAttribute('d')?.trim()) {
        gsap.to('.d11-spine-pulse', {
          duration: 5.8,
          delay: 0.9,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: spineRail,
            align: spineRail,
            alignOrigin: [0.5, 0.5],
          },
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled, railGeo], revertOnUpdate: true },
  );

  const isMastered = (id: string) => masteredIds.includes(id);

  return (
    <div ref={stageRef} className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-14">
      <div className="relative rounded-[16px] border border-[#CBD5E1] bg-white/92 backdrop-blur-xs shadow-[0_8px_28px_rgba(15,23,42,0.06)] px-3 sm:px-6 pt-3.5 pb-4 overflow-x-auto">
        <div className="min-w-[940px]">
          {/* Top Axis Label — centered strictly over the 4 Category Columns (1:1 with JPG) */}
          <div className="grid grid-cols-[26px_172px_repeat(4,minmax(0,1fr))] items-center mb-2.5">
            <div />
            <div className="flex items-center pl-1">
              {isMastered('d1-1-categories') && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9.5px] font-extrabold shadow-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  Categories
                </span>
              )}
            </div>
            <div className="col-span-4 text-center">
              <span className="text-[12.5px] sm:text-[13px] font-extrabold tracking-[0.06em] uppercase text-[#111C2D]">
                CONTROL CATEGORIES (HOW IT&apos;S IMPLEMENTED)
              </span>
            </div>
          </div>

          {/* Main Matrix Grid with Crisp Vertical & Horizontal Hairlines matching 1.1 JPG */}
          <div className="relative flex items-stretch">
            {/* Left Vertical Axis Label */}
            <div className="w-[26px] shrink-0 flex items-center justify-center pt-[66px] pr-1">
              <span
                className="text-[12px] font-extrabold tracking-[0.06em] uppercase text-[#111C2D] whitespace-nowrap select-none"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                CONTROL TYPES (ITS FUNCTION)
              </span>
            </div>

            {/* 5-Column Matrix Table: Row Types (172px) + 4 Equal Control Category Columns */}
            <div ref={matrixRef} className="relative flex-1">
              {/* Pixel-Measured GSAP Axis Pulse Overlay (zero aspect distortion) */}
              {railGeo.width > 0 && railGeo.headerD && railGeo.spineD && (
                <svg
                  width={railGeo.width}
                  height={railGeo.height}
                  viewBox={`0 0 ${railGeo.width} ${railGeo.height}`}
                  className="pointer-events-none absolute inset-0 z-20 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="d11PulseGlow" x="-120%" y="-120%" width="340%" height="340%">
                      <feGaussianBlur stdDeviation="2.2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    id="d11-matrix-header-rail"
                    d={railGeo.headerD}
                    stroke="transparent"
                    strokeWidth="1"
                    fill="none"
                  />
                  <path
                    id="d11-matrix-spine-rail"
                    d={railGeo.spineD}
                    stroke="transparent"
                    strokeWidth="1"
                    fill="none"
                  />
                  {animationsEnabled && (
                    <>
                      <circle
                        className="d11-header-pulse"
                        r="3.5"
                        fill="#0E8A86"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        filter="url(#d11PulseGlow)"
                        opacity="0.92"
                      />
                      <circle
                        className="d11-spine-pulse"
                        r="3.5"
                        fill="#1E64B5"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        filter="url(#d11PulseGlow)"
                        opacity="0.9"
                      />
                    </>
                  )}
                </svg>
              )}

              {/* Row 0: 4 Category Header Pills */}
              <div
                ref={headerRowRef}
                className="relative grid grid-cols-[172px_repeat(4,minmax(0,1fr))] border-b-[1.5px] border-[#B8C5D6]"
              >
                {/* Empty top-left corner cell above row labels */}
                <div className="border-r border-[#CBD5E1] pb-3.5" />

                {COLUMNS.map((col, cIdx) => {
                  const colActive = hovered?.c === cIdx;
                  const isLast = cIdx === COLUMNS.length - 1;
                  return (
                    <div
                      key={col.key}
                      className={`px-3 pb-3.5 pt-0.5 flex items-center justify-center ${
                        isLast ? '' : 'border-r border-[#CBD5E1]'
                      }`}
                    >
                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.015 }}
                        whileTap={{ scale: 0.985 }}
                        onMouseEnter={() => setHovered({ r: -1, c: cIdx })}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => onSelectConcept(byId('d1-1-categories'), col.stepIndex)}
                        style={{
                          background: col.headerBg,
                          boxShadow: colActive
                            ? '0 6px 18px rgba(15, 23, 42, 0.22)'
                            : col.headerShadow,
                        }}
                        className={`w-full h-[50px] rounded-[11px] px-3 text-white flex items-center justify-center gap-2.5 cursor-pointer transition-all ${
                          colActive ? 'ring-2 ring-offset-2 ring-slate-700/35' : ''
                        }`}
                        title={`Inspect ${col.label} Controls category`}
                      >
                        <ColHeaderIcon kind={col.icon} />
                        <span className="text-[16px] font-extrabold tracking-[0.01em] leading-none">
                          {col.label}
                        </span>
                      </motion.button>
                    </div>
                  );
                })}
              </div>

              {/* Rows 1-6: Control Type Rows */}
              <div>
                {ROWS.map((row, rIdx) => {
                  const rowActive = hovered?.r === rIdx;
                  const rowMastered = isMastered(row.conceptId);
                  const isLastRow = rIdx === ROWS.length - 1;

                  return (
                    <div
                      key={row.key}
                      className={`grid grid-cols-[172px_repeat(4,minmax(0,1fr))] transition-colors ${
                        isLastRow ? '' : 'border-b border-[#CBD5E1]/90'
                      } ${rowActive ? 'bg-[#F8FAFC]' : ''}`}
                    >
                      {/* Left Control Type Label Cell */}
                      <div className="border-r border-[#CBD5E1] py-2.5 pr-2.5 pl-1 flex items-center">
                        <button
                          type="button"
                          onMouseEnter={() => setHovered({ r: rIdx, c: -1 })}
                          onMouseLeave={() => setHovered(null)}
                          onClick={() => onSelectConcept(byId(row.conceptId), row.stepIndex)}
                          className={`group w-full flex items-center gap-2.5 px-2 py-2 rounded-[9px] text-left transition-all cursor-pointer ${
                            rowActive
                              ? 'bg-[#EBF4FF] text-[#1E64B5]'
                              : 'hover:bg-slate-100/90 text-[#111C2D]'
                          }`}
                          title={`Study ${row.label} control type`}
                        >
                          <RowTypeIcon kind={row.icon} active={rowActive} />
                          <span className="text-[14.5px] font-extrabold tracking-[-0.01em] leading-none">
                            {row.label}
                          </span>
                          {rowMastered && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto shrink-0" />
                          )}
                        </button>
                      </div>

                      {/* 4 Tinted Pill Cells matching JPG borders, fills, and proportions */}
                      {row.cells.map((cell, cIdx) => {
                        const col = COLUMNS[cIdx];
                        const isLastCol = cIdx === COLUMNS.length - 1;
                        const isCellHovered = hovered?.r === rIdx && hovered?.c === cIdx;
                        const isCrosshair =
                          hovered !== null && (hovered.r === rIdx || hovered.c === cIdx);
                        const isDimmed = hovered !== null && !isCrosshair;
                        const cellMastered = isMastered(cell.conceptId);
                        const showTrap = showExamTraps && Boolean(cell.isTrap);

                        return (
                          <div
                            key={`${row.key}-${col.key}`}
                            className={`px-3 py-2.5 flex items-center justify-center transition-colors ${
                              isLastCol ? '' : 'border-r border-[#CBD5E1]'
                            } ${hovered?.c === cIdx ? 'bg-[#F8FAFC]/80' : ''}`}
                          >
                            <motion.button
                              type="button"
                              whileHover={{ y: -1.5, scale: 1.015 }}
                              whileTap={{ scale: 0.985 }}
                              onMouseEnter={() => setHovered({ r: rIdx, c: cIdx })}
                              onMouseLeave={() => setHovered(null)}
                              onClick={() => onSelectConcept(byId(cell.conceptId), cell.stepIndex)}
                              style={{
                                backgroundColor: isCellHovered ? col.cellHoverBg : col.cellBg,
                                borderColor: showTrap
                                  ? '#D97706'
                                  : isCellHovered
                                    ? col.cellHoverBorder
                                    : col.cellBorder,
                              }}
                              className={`group relative z-10 w-full h-[44px] px-3 rounded-[10px] border-[1.7px] flex items-center justify-center gap-1.5 text-center transition-all cursor-pointer shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_12px_rgba(15,23,42,0.10)] ${
                                isDimmed ? 'opacity-65' : 'opacity-100'
                              }`}
                              title={
                                showTrap && cell.trapHint
                                  ? cell.trapHint
                                  : `${col.label} ${row.label}: ${cell.label}`
                              }
                            >
                              {/* Corner Mastery & SY0-701 Exam Trap Badges (Objective 4.4 parity) */}
                              {(cellMastered || showTrap) && (
                                <div className="absolute -top-2 -right-2 flex items-center gap-1 z-20">
                                  {cellMastered && (
                                    <span
                                      className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
                                      title="Concept mastered"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    </span>
                                  )}
                                  {showTrap && (
                                    <span
                                      className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
                                      title={cell.trapHint}
                                    >
                                      <AlertTriangle className="w-2.5 h-2.5" />
                                      <span>TRAP</span>
                                    </span>
                                  )}
                                </div>
                              )}

                              <span
                                className="text-[12.5px] xl:text-[13.5px] font-semibold tracking-[-0.005em] leading-tight"
                                style={{ color: isCellHovered ? col.textAccent : '#111C2D' }}
                              >
                                {cell.label}
                              </span>

                              {cell.hasShieldBadge && (
                                <svg
                                  viewBox="0 0 20 20"
                                  className="w-[18px] h-[18px] shrink-0"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M10 2l6.4 2.6v4.9c0 4.1-2.7 7-6.4 8.6-3.7-1.6-6.4-4.5-6.4-8.6V4.6L10 2z"
                                    fill="#1E64B5"
                                  />
                                  <path
                                    d="M7.3 10.1l1.8 1.8 3.6-3.8"
                                    stroke="white"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </motion.button>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Compact Audit Correction Strip (visible only when showExamTraps is toggled on) */}
          {showExamTraps && (
            <div className="mt-3 pt-2.5 border-t border-amber-200/90 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2 text-[11.5px] font-semibold text-amber-950">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold shadow-xs">
                  <AlertTriangle className="w-3 h-3" />
                  SY0-701 AUDIT FIXES
                </span>
                <span>
                  4 base-infographic traps corrected in-place (GPO/MDM → Tech Preventive, Backups → Tech Corrective, SOPs → Managerial, Training → Ops Directive).
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectConcept(byId('d1-1-directive-audit-fixes'), 2)}
                className="text-[11.5px] font-bold text-[#1E64B5] hover:text-[#154A8A] underline decoration-blue-400/70 underline-offset-2 cursor-pointer shrink-0"
              >
                Inspect All 4 Audit Fixes →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

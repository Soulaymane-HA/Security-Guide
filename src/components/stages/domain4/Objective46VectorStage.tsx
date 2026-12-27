import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_4_6 } from '../../../data/objectives/domain4/obj_4_6';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_4_6.concepts.find((c) => c.id === id) ?? OBJ_4_6.concepts[0];

/* ============================================================================
   BESPOKE DUOTONE STUDIO SVG ILLUSTRATIONS (1:1 Match to Objective 4.6 Map)
   Every gradient specifies gradientUnits="userSpaceOnUse"
   ============================================================================ */

const IdentityBadgeSvg: React.FC = () => (
  <svg viewBox="0 0 88 74" className="w-[74px] h-[62px] shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="idCardFill46" x1="12" y1="14" x2="72" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="100%" stopColor="#DBEAFE" />
      </linearGradient>
      <linearGradient id="idSealFill46" x1="56" y1="40" x2="78" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#14B8A6" />
        <stop offset="100%" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    {/* Top lanyard clip */}
    <rect x="37" y="4" width="14" height="14" rx="4" fill="#93C5FD" stroke="#1E3A5F" strokeWidth="2.2" />
    <circle cx="44" cy="9.5" r="2" fill="#FFFFFF" />
    {/* Main ID card body */}
    <rect x="11" y="14" width="62" height="44" rx="6" fill="url(#idCardFill46)" stroke="#1E3A5F" strokeWidth="2.3" />
    {/* Card top slot */}
    <rect x="36" y="18" width="16" height="3.2" rx="1.6" fill="#94A3B8" />
    {/* Person bust */}
    <circle cx="28" cy="32" r="5.5" fill="#2563EB" stroke="#1E3A5F" strokeWidth="1.9" />
    <path
      d="M19 48.5C19 43.2 22.8 40 28 40C33.2 40 37 43.2 37 48.5"
      fill="#60A5FA"
      stroke="#1E3A5F"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    {/* Credential text lines */}
    <path d="M44 30H64" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M44 37.5H61" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M44 45H55" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
    {/* Teal verified seal */}
    <circle cx="67" cy="54" r="12" fill="url(#idSealFill46)" stroke="#FFFFFF" strokeWidth="2.4" />
    <circle cx="67" cy="54" r="12" stroke="#1E3A5F" strokeWidth="1.6" />
    <path
      d="M61.8 54.2L65.4 57.8L72.6 50.4"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MfaShieldSvg: React.FC = () => (
  <svg viewBox="0 0 92 74" className="w-[78px] h-[62px] shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="mfaShieldGrad46" x1="16" y1="10" x2="62" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="55%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="mfaGoldGrad46" x1="30" y1="30" x2="72" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    {/* Security Shield */}
    <path
      d="M40 9L64 17V36.5C64 51.5 53.8 61.5 40 66.5C26.2 61.5 16 51.5 16 36.5V17L40 9Z"
      fill="url(#mfaShieldGrad46)"
      stroke="#1E3A5F"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Inner lighter facet */}
    <path
      d="M40 14.5L59 21V36.5C59 48.2 50.8 56.5 40 60.8V14.5Z"
      fill="#93C5FD"
      opacity="0.35"
    />
    {/* Center Padlock */}
    <path
      d="M33.5 34.5V29.5C33.5 25.9 36.4 23 40 23C43.6 23 46.5 25.9 46.5 29.5V34.5"
      stroke="#FFFFFF"
      strokeWidth="2.7"
      strokeLinecap="round"
    />
    <rect x="30.5" y="34" width="19" height="15.5" rx="3" fill="url(#mfaGoldGrad46)" stroke="#1E3A5F" strokeWidth="2.1" />
    <circle cx="40" cy="40.5" r="2" fill="#1E3A5F" />
    <path d="M40 42.2V45.2" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round" />

    {/* Top-Right Biometric Fingerprint Scanner */}
    <g className="mfa-scan-pulse">
      <rect x="57" y="7" width="24" height="24" rx="5" fill="#FFFFFF" opacity="0.92" />
      <path d="M58 13V9H62M76 9H80V13M58 25V29H62M76 29H80V25" stroke="#0E8A86" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M64.5 23.5C63.5 20.5 64 16 69 14.5C73.5 13.5 75.5 17 75 21.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M67 24.5C66.4 21.2 67 18.2 69.5 17.4C72 16.8 73 19.5 72.2 23.2" stroke="#14B8A6" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M69.5 20.5V25" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Bottom-Right Golden Hardware Key */}
    <g>
      <circle cx="66" cy="48" r="7.5" fill="url(#mfaGoldGrad46)" stroke="#1E3A5F" strokeWidth="2.1" />
      <circle cx="67.8" cy="46.6" r="2.1" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="1.4" />
      <path
        d="M60.5 53.5L49 65H54L56 62.5H59L61 60.2L63 58"
        fill="url(#mfaGoldGrad46)"
        stroke="#1E3A5F"
        strokeWidth="2.1"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

const FederationHubSvg: React.FC = () => (
  <svg viewBox="0 0 92 74" className="w-[78px] h-[62px] shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="cloudHubGrad46" x1="26" y1="24" x2="66" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#DBEAFE" />
      </linearGradient>
    </defs>
    {/* 8 Radial Spokes */}
    <g stroke="#1E3A5F" strokeWidth="2.1" strokeLinecap="round">
      <line x1="46" y1="10" x2="46" y2="25" />
      <line x1="46" y1="49" x2="46" y2="64" />
      <line x1="17" y1="37" x2="29" y2="37" />
      <line x1="63" y1="37" x2="75" y2="37" />
      <line x1="25" y1="17" x2="35" y2="27" />
      <line x1="67" y1="17" x2="57" y2="27" />
      <line x1="25" y1="57" x2="35" y2="47" />
      <line x1="67" y1="57" x2="57" y2="47" />
    </g>
    {/* 8 Outer Federated Nodes */}
    <g stroke="#1E3A5F" strokeWidth="2">
      <circle className="fed-node-pulse" cx="46" cy="9" r="4.5" fill="#0E8A86" />
      <circle className="fed-node-pulse" cx="46" cy="65" r="4.5" fill="#0E8A86" />
      <circle className="fed-node-pulse" cx="16" cy="37" r="4.5" fill="#2563EB" />
      <circle className="fed-node-pulse" cx="76" cy="37" r="4.5" fill="#2563EB" />
      <circle className="fed-node-pulse" cx="24" cy="16" r="4" fill="#38BDF8" />
      <circle className="fed-node-pulse" cx="68" cy="16" r="4" fill="#38BDF8" />
      <circle className="fed-node-pulse" cx="24" cy="58" r="4" fill="#14B8A6" />
      <circle className="fed-node-pulse" cx="68" cy="58" r="4" fill="#14B8A6" />
    </g>
    {/* Center Cloud */}
    <path
      d="M32.5 47H58.5C63 47 66.5 43.7 66.5 39.5C66.5 35.6 63.5 32.4 59.5 32C58.3 26.8 53.6 23 48 23C43.1 23 38.9 25.9 37.3 30.1C33.1 30.6 29.8 34.1 29.8 38.4C29.8 43.2 31.1 47 32.5 47Z"
      fill="url(#cloudHubGrad46)"
      stroke="#1E3A5F"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
  </svg>
);

const RbacOrgSvg: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Top Manager Node */}
    <circle cx="24" cy="12" r="8.5" fill="#DBEAFE" stroke="#1E3A5F" strokeWidth="2" />
    <circle cx="24" cy="10.2" r="2.7" fill="#2563EB" />
    <path d="M19.2 16.5C19.8 14.3 21.7 13.3 24 13.3C26.3 13.3 28.2 14.3 28.8 16.5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    {/* Hierarchy Branches */}
    <path d="M24 20.5V26.5M9 26.5H39M9 26.5V30.5M24 26.5V30.5M39 26.5V30.5" stroke="#1E3A5F" strokeWidth="1.9" strokeLinecap="round" />
    {/* 3 Role Users */}
    <circle cx="9" cy="34.2" r="3" fill="#3B82F6" stroke="#1E3A5F" strokeWidth="1.6" />
    <path d="M4.5 42.5C4.5 39.6 6.5 38 9 38C11.5 38 13.5 39.6 13.5 42.5Z" fill="#60A5FA" stroke="#1E3A5F" strokeWidth="1.6" strokeLinejoin="round" />

    <circle cx="24" cy="34.2" r="3" fill="#EA580C" stroke="#1E3A5F" strokeWidth="1.6" />
    <path d="M19.5 42.5C19.5 39.6 21.5 38 24 38C26.5 38 28.5 39.6 28.5 42.5Z" fill="#FB923C" stroke="#1E3A5F" strokeWidth="1.6" strokeLinejoin="round" />

    <circle cx="39" cy="34.2" r="3" fill="#F59E0B" stroke="#1E3A5F" strokeWidth="1.6" />
    <path d="M34.5 42.5C34.5 39.6 36.5 38 39 38C41.5 38 43.5 39.6 43.5 42.5Z" fill="#FCD34D" stroke="#1E3A5F" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

const AbacSlidersSvg: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* 3 Policy Slider Tracks */}
    <path d="M5 13H31M5 23.5H27M5 34H25" stroke="#1E3A5F" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="15" cy="13" r="3.6" fill="#F59E0B" stroke="#1E3A5F" strokeWidth="1.8" />
    <circle cx="22" cy="23.5" r="3.6" fill="#0E8A86" stroke="#1E3A5F" strokeWidth="1.8" />
    <circle cx="13" cy="34" r="3.6" fill="#8B5CF6" stroke="#1E3A5F" strokeWidth="1.8" />
    {/* Dynamic Context Tag */}
    <path
      d="M27.5 21.5L34.5 20.5L44 30.5L36.5 38L26.5 28L27.5 21.5Z"
      fill="#FB923C"
      stroke="#1E3A5F"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="32.5" cy="25.5" r="1.9" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="1.3" />
  </svg>
);

const MacClassifiedSvg: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="macShieldGrad46" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    {/* Mandatory Clearance Shield */}
    <path
      d="M24 5.5L39.5 11.5V24C39.5 33.8 32.8 40.5 24 44C15.2 40.5 8.5 33.8 8.5 24V11.5L24 5.5Z"
      fill="url(#macShieldGrad46)"
      stroke="#1E3A5F"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    {/* Tilted CLASSIFIED Stamp */}
    <g transform="rotate(-10 24 24.5)">
      <rect x="4" y="19" width="40" height="11.5" rx="2" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fill="#B91C1C"
        fontFamily="Inter, sans-serif"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="0.03em"
      >
        CLASSIFIED
      </text>
    </g>
  </svg>
);

const DacDocumentKeySvg: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* ACL Document Sheet */}
    <path
      d="M9 7H27L34 14V40H9V7Z"
      fill="#EFF6FF"
      stroke="#1E3A5F"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M27 7V14H34" fill="#BFDBFE" stroke="#1E3A5F" strokeWidth="2" strokeLinejoin="round" />
    <path d="M14 19H28M14 25H26M14 31H22" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
    {/* Owner Golden Key */}
    <circle cx="35.5" cy="27.5" r="6" fill="#FBBF24" stroke="#1E3A5F" strokeWidth="2" />
    <circle cx="37" cy="26.3" r="1.6" fill="#FFFFFF" />
    <path
      d="M31 32L23 40H27L29 38H31.5L33.5 35.8"
      fill="#FBBF24"
      stroke="#1E3A5F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PamJitClockSvg: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Stopwatch Crown */}
    <path d="M15.5 5H22.5M19 5V9" stroke="#1E3A5F" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M26.5 11.5L28.8 9.2" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round" />
    {/* Clock Face */}
    <circle cx="19" cy="21" r="11.5" fill="#EFF6FF" stroke="#1E3A5F" strokeWidth="2.1" />
    <path d="M19 14.5V21L23.5 23.2" stroke="#1E3A5F" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="19" cy="21" r="1.6" fill="#2563EB" />
    {/* Orange Elevation Up-Arrow Badge */}
    <circle cx="30" cy="30" r="7" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M30 33.2V26.8M27.2 29.4L30 26.6L32.8 29.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PamVaultLockSvg: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Shackle */}
    <path d="M12.5 17V12.5C12.5 9.2 15.2 6.5 18.5 6.5C21.8 6.5 24.5 9.2 24.5 12.5V17" stroke="#1E3A5F" strokeWidth="2.3" strokeLinecap="round" />
    {/* Padlock Body */}
    <rect x="9.5" y="16.5" width="18" height="14.5" rx="3" fill="#FBBF24" stroke="#1E3A5F" strokeWidth="2.1" />
    <circle cx="18.5" cy="22.8" r="1.9" fill="#1E3A5F" />
    <path d="M18.5 24.5V27.2" stroke="#1E3A5F" strokeWidth="1.9" strokeLinecap="round" />
    {/* Auto-Rotation Cycle Badge */}
    <circle cx="30" cy="30" r="7" fill="#E6F6F5" stroke="#0E8A86" strokeWidth="1.8" />
    <path d="M27.2 28.8A3.6 3.6 0 0 1 33 28.5M32.8 31.2A3.6 3.6 0 0 1 27 31.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M32.4 26.6L33.4 28.9L31.1 29.3" fill="#0E8A86" />
  </svg>
);

const PamAuditVideoSvg: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Recording Window */}
    <rect x="6" y="8" width="24" height="18" rx="3.5" fill="#8B5CF6" stroke="#1E3A5F" strokeWidth="2.1" />
    <path d="M15.5 13.5L22.5 17L15.5 20.5V13.5Z" fill="#FFFFFF" />
    {/* Audit Magnifying Glass */}
    <circle cx="27" cy="26.5" r="6" fill="#F5EFFA" stroke="#1E3A5F" strokeWidth="2.1" />
    <path d="M31.5 31L36 35.5" stroke="#1E3A5F" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   DATA DEFINITIONS (Exact Copy & Valid Concept / Step Mapping)
   ============================================================================ */

const AUTH_MODELS = [
  {
    code: 'RBAC',
    label: 'Role-Based',
    detail: 'Access tied to job roles & responsibilities',
    step: 2,
    hoverBorder: 'hover:border-[#2563EB]',
    titleHover: 'group-hover:text-[#1D5FA7]',
    Art: RbacOrgSvg,
  },
  {
    code: 'ABAC',
    label: 'Attribute-Based',
    detail: 'Dynamic policies: time, location, IP, context',
    step: 3,
    hoverBorder: 'hover:border-[#0E8A86]',
    titleHover: 'group-hover:text-[#0E8A86]',
    Art: AbacSlidersSvg,
  },
  {
    code: 'MAC',
    label: 'Mandatory',
    detail: 'System-enforced sensitivity labels (Secret, Top Secret)',
    step: 1,
    hoverBorder: 'hover:border-[#EA580C]',
    titleHover: 'group-hover:text-[#D96B27]',
    Art: MacClassifiedSvg,
  },
  {
    code: 'DAC',
    label: 'Discretionary',
    detail: 'Resource owner sets access permissions',
    step: 1,
    hoverBorder: 'hover:border-[#7D3FA0]',
    titleHover: 'group-hover:text-[#7D3FA0]',
    Art: DacDocumentKeySvg,
  },
] as const;

const PAM_ROWS = [
  {
    title: 'Just-in-Time (JIT) Elevation',
    detail: 'Temporary privilege escalation',
    step: 1,
    Art: PamJitClockSvg,
  },
  {
    title: 'Password Vaulting & Rotation',
    detail: 'Secure credentials, auto-rotation',
    step: 2,
    Art: PamVaultLockSvg,
  },
  {
    title: 'Session Recording & Auditing',
    detail: 'Monitoring privileged admin sessions',
    step: 3,
    Art: PamAuditVideoSvg,
  },
] as const;

interface MeasuredConnectors {
  width: number;
  height: number;
  flow12: string;
  flow23: string;
  forkTop: string;
  forkBot: string;
  forkLabelX: number;
  forkLabelY: number;
}

const EMPTY_CONNECTORS: MeasuredConnectors = {
  width: 0,
  height: 0,
  flow12: '',
  flow23: '',
  forkTop: '',
  forkBot: '',
  forkLabelX: 0,
  forkLabelY: 0,
};

export const Objective46VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLButtonElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLButtonElement>(null);
  const authBoxRef = useRef<HTMLElement>(null);
  const pamBoxRef = useRef<HTMLElement>(null);

  const [connectors, setConnectors] = useState<MeasuredConnectors>(EMPTY_CONNECTORS);

  const recomputeConnectors = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setConnectors(EMPTY_CONNECTORS);
      return;
    }

    const sRect = stage.getBoundingClientRect();
    const rel = (el: HTMLElement | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        left: r.left - sRect.left,
        right: r.right - sRect.left,
        top: r.top - sRect.top,
        bottom: r.bottom - sRect.top,
        cy: r.top - sRect.top + r.height / 2,
        w: r.width,
        h: r.height,
      };
    };

    const c1 = rel(card1Ref.current);
    const c2 = rel(card2Ref.current);
    const c3 = rel(card3Ref.current);
    const authBox = rel(authBoxRef.current);
    const pamBox = rel(pamBoxRef.current);

    if (!c1 || !c2 || !c3 || !authBox || !pamBox) return;

    // 1. Strict inline horizontal arrow: Card 1 → Card 2 (ZERO MFA bypass!)
    const minCardTop = Math.max(c1.top, c2.top, c3.top) + 24;
    const minCardBot = Math.min(c1.bottom, c2.bottom, c3.bottom) - 24;
    const rawRowY = Math.round((c1.cy + c2.cy) / 2);
    const rowMidY = Math.min(Math.max(rawRowY, minCardTop), minCardBot);
    const flow12 = `M ${Math.round(c1.right - 1)} ${rowMidY} L ${Math.round(c2.left - 5)} ${rowMidY}`;

    // 2. Strict inline horizontal arrow: Card 2 → Card 3
    const flow23 = `M ${Math.round(c2.right - 1)} ${rowMidY} L ${Math.round(c3.left - 5)} ${rowMidY}`;

    // 3. Center Forked Orthogonal Decision Arrow: Card 3 → Auth Models (top) & PAM (bottom)
    const stemX = Math.round(c3.right - 1);
    const targetX = Math.round(Math.min(authBox.left, pamBox.left) - 5);
    const gutterW = Math.max(44, targetX - stemX);
    // Keep vertical split right-shifted so "What can you access?" sits cleanly above stem with zero overlap
    const splitX = Math.round(stemX + gutterW * 0.72);
    const idealStemY = Math.round((authBox.bottom + pamBox.top) / 2);
    const stemY = Math.min(Math.max(idealStemY, Math.round(c3.top + 28)), Math.round(c3.bottom - 28));
    const topTargetY = Math.round(authBox.cy);
    const botTargetY = Math.round(pamBox.cy);

    const buildFork = (endY: number) => {
      const dir = endY < stemY ? -1 : 1;
      const dy = Math.abs(endY - stemY);
      const rad = Math.min(10, Math.floor(dy / 2), Math.floor((splitX - stemX) / 2), Math.floor((targetX - splitX) / 2));
      if (dy < 6 || rad < 2) {
        return `M ${stemX} ${stemY} L ${targetX} ${endY}`;
      }
      return [
        `M ${stemX} ${stemY}`,
        `L ${splitX - rad} ${stemY}`,
        `Q ${splitX} ${stemY} ${splitX} ${stemY + dir * rad}`,
        `L ${splitX} ${endY - dir * rad}`,
        `Q ${splitX} ${endY} ${splitX + rad} ${endY}`,
        `L ${targetX} ${endY}`,
      ].join(' ');
    };

    const forkTop = buildFork(topTargetY);
    const forkBot = buildFork(botTargetY);
    const forkLabelX = Math.round(stemX + (splitX - stemX) * 0.5);
    const forkLabelY = Math.round(stemY - 30);

    setConnectors({
      width: Math.round(sRect.width),
      height: Math.round(sRect.height),
      flow12,
      flow23,
      forkTop,
      forkBot,
      forkLabelX,
      forkLabelY,
    });
  }, []);

  useLayoutEffect(() => {
    recomputeConnectors();
    const ro = new ResizeObserver(() => recomputeConnectors());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeConnectors);
    const timer = window.setTimeout(recomputeConnectors, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeConnectors);
      window.clearTimeout(timer);
    };
  }, [recomputeConnectors]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeConnectors());
  }, [recomputeConnectors]);

  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const scope = stageRef.current;
      if (!scope) return;

      const animatePacket = (
        orbSelector: string,
        pathSelector: string,
        duration: number,
        startOffset: number,
        ease: string,
      ) => {
        const pathEl = scope.querySelector<SVGPathElement>(pathSelector);
        const orbEl = scope.querySelector<SVGCircleElement>(orbSelector);
        if (!pathEl || !orbEl) return;

        const dAttr = pathEl.getAttribute('d');
        if (!dAttr || dAttr.trim().length === 0) return;

        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        if (typeof pathEl.getTotalLength === 'function' && pathEl.getTotalLength() <= 0) {
          return;
        }

        const tween = gsap.to(orbEl, {
          duration,
          repeat: -1,
          ease,
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });

        // Align immediately via progress(offset) with zero delay, then reveal opacity
        tween.progress(startOffset);
        gsap.set(orbEl, { opacity: 1 });
      };

      if (connectors.width > 0) {
        animatePacket('.pkt-46-12', '#beam-46-12', 1.45, 0.15, 'none');
        animatePacket('.pkt-46-23', '#beam-46-23', 1.45, 0.62, 'none');
        animatePacket('.pkt-46-fork-top', '#beam-46-fork-top', 2.25, 0.18, 'power1.inOut');
        animatePacket('.pkt-46-fork-bot', '#beam-46-fork-bot', 2.25, 0.68, 'power1.inOut');
      }

      gsap.to('.pam-vault-float', {
        y: -4,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.fed-node-pulse', {
        opacity: 0.55,
        duration: 1.5,
        stagger: { each: 0.16, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });

      gsap.to('.mfa-scan-pulse', {
        opacity: 0.72,
        duration: 1.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: stageRef, dependencies: [connectors, animationsEnabled], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, trapLabel?: string) => {
    const mastered = masteredIds.includes(conceptId);
    const concept = byId(conceptId);
    const showTrap = showExamTraps && (Boolean(trapLabel) || Boolean(concept.isExamTrap));

    if (!mastered && !showTrap) return null;

    return (
      <div className="absolute -top-2.5 -right-2 flex items-center gap-1 z-20 pointer-events-none">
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
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>{trapLabel ?? 'TRAP'}</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-2 pb-12"
    >
      {/* ====================================================================
          DOM-MEASURED DESKTOP SVG CONNECTOR & GSAP PACKET OVERLAY (z-0: behind cards/text)
         ==================================================================== */}
      {connectors.width > 0 && (
        <svg
          width={connectors.width}
          height={connectors.height}
          viewBox={`0 0 ${connectors.width} ${connectors.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-0 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="arr46Slate"
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#64748B" />
            </marker>
            <marker
              id="arr46Teal"
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#0E8A86" />
            </marker>
            <marker
              id="arr46Purple"
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#7D3FA0" />
            </marker>
            <filter id="glow46Orb" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Strict Left → Right Connector 1 → 2 */}
          {connectors.flow12 && (
            <g>
              <path d={connectors.flow12} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="beam-46-12"
                d={connectors.flow12}
                stroke="#64748B"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr46Slate)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-46-12"
                  r="4"
                  fill="#3B82F6"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#glow46Orb)"
                />
              )}
            </g>
          )}

          {/* Strict Left → Right Connector 2 → 3 */}
          {connectors.flow23 && (
            <g>
              <path d={connectors.flow23} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="beam-46-23"
                d={connectors.flow23}
                stroke="#0E8A86"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr46Teal)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-46-23"
                  r="4"
                  fill="#2DD4BF"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#glow46Orb)"
                />
              )}
            </g>
          )}

          {/* Forked Decision Connector: Card 3 → 4 Authorization Models (Top) */}
          {connectors.forkTop && (
            <g>
              <path d={connectors.forkTop} stroke="#FFFFFF" strokeWidth="5.8" fill="none" strokeLinecap="round" opacity="0.88" />
              <path
                id="beam-46-fork-top"
                d={connectors.forkTop}
                stroke="#64748B"
                strokeWidth="2.6"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr46Slate)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-46-fork-top"
                  r="4.2"
                  fill="#2DD4BF"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#glow46Orb)"
                />
              )}
            </g>
          )}

          {/* Forked Decision Connector: Card 3 → PAM (Bottom) */}
          {connectors.forkBot && (
            <g>
              <path d={connectors.forkBot} stroke="#FFFFFF" strokeWidth="5.8" fill="none" strokeLinecap="round" opacity="0.88" />
              <path
                id="beam-46-fork-bot"
                d={connectors.forkBot}
                stroke="#7D3FA0"
                strokeWidth="2.6"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr46Purple)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-46-fork-bot"
                  r="4.2"
                  fill="#C084FC"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#glow46Orb)"
                />
              )}
            </g>
          )}
        </svg>
      )}

      {/* Measured Desktop Floating Question Label above the Fork Stem (z-10: above connector lines) */}
      {connectors.width > 0 && (
        <div
          className="hidden lg:block absolute z-10 pointer-events-none -translate-x-1/2 -translate-y-1/2 text-center"
          style={{ left: connectors.forkLabelX, top: connectors.forkLabelY }}
        >
          <div className="rounded-md bg-[#F3F7FB]/90 px-1.5 py-0.5 text-[11px] font-extrabold leading-[1.2] text-[#0F172A] tracking-[-0.01em] whitespace-nowrap">
            What can
            <br />
            you access?
          </div>
        </div>
      )}

      {/* ====================================================================
          MAIN 2-HALF ARCHITECTURE GRID (1:1 Match to 4.6 Infographic)
         ==================================================================== */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.22fr_120px_1fr] items-start gap-6 lg:gap-0">
        {/* ================================================================
            LEFT HALF — AUTHENTICATION & FEDERATION FLOW ("Who are you?")
           ================================================================ */}
        <div className="flex flex-col">
          {/* Section Title + Question Subtitle (No Bypass Arrow over MFA!) */}
          <div className="text-center mb-3">
            <h2 className="text-[17px] sm:text-[19px] font-extrabold tracking-[0.04em] uppercase text-[#1D5FA7]">
              AUTHENTICATION &amp; FEDERATION FLOW
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[13.5px] font-extrabold text-[#0F172A]">
                Who are you?
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/95 border border-[#0E8A86]/30 px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F4C4A] shadow-2xs">
                <ShieldCheck className="w-3 h-3 text-[#0E8A86] shrink-0" />
                <span>Strict Inline Flow: 1 → 2 (MFA) → 3</span>
              </span>
              {showExamTraps && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-amber-800">
                  <AlertTriangle className="w-2.5 h-2.5" />
                  <span>Never Bypass MFA</span>
                </span>
              )}
            </div>
          </div>

          {/* 3 Crisp Sequential White Studio Cards linked strictly Left → Right */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.06fr_1.18fr] items-start gap-4 md:gap-7 pt-1">
            {/* CARD 1 — 1. IDENTITY PROOFING & PROVISIONING */}
            <motion.button
              ref={card1Ref}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('46-proofing-federation'), 0)}
              className="group relative z-10 w-full rounded-[14px] border-[1.5px] border-[#94A3B8]/65 hover:border-[#2563EB] bg-white px-4 pt-5 pb-4 text-left shadow-[0_6px_20px_rgba(15,23,42,0.07)] hover:shadow-[0_10px_26px_rgba(37,99,235,0.14)] transition-all cursor-pointer flex flex-col justify-between min-h-[304px]"
            >
              {renderCardBadges('46-proofing-federation')}
              <div>
                <div className="flex justify-center mb-3.5">
                  <IdentityBadgeSvg />
                </div>
                <h3 className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#1D5FA7] transition-colors text-center uppercase leading-[1.3] tracking-[0.01em]">
                  1. IDENTITY PROOFING
                  <br />
                  &amp; PROVISIONING
                </h3>
                <ul className="mt-3.5 space-y-1.5 text-[11.5px] text-[#334155] leading-[1.35]">
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>Identity Verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>Onboarding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>Account Provisioning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>Directory Enrollment</span>
                  </li>
                </ul>
              </div>
              <div className="mt-3.5 pt-2 border-t border-slate-100 text-[10.5px] font-bold text-[#1D5FA7] flex items-center justify-between">
                <span>Proofing &amp; LDAP</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </div>
            </motion.button>

            {/* Mobile flow cue 1 → 2 */}
            <div className="flex md:hidden justify-center text-slate-400" aria-hidden="true">
              <ArrowRight className="w-5 h-5 rotate-90" />
            </div>

            {/* CARD 2 — 2. MULTI-FACTOR AUTHENTICATION (MFA) + PASSWORDLESS DEEP-DIVE */}
            <div
              ref={card2Ref}
              className="relative z-10 w-full rounded-[14px] border-[1.5px] border-[#0E8A86]/55 hover:border-[#0E8A86] bg-white shadow-[0_6px_20px_rgba(14,138,134,0.09)] hover:shadow-[0_10px_26px_rgba(14,138,134,0.16)] transition-all flex flex-col justify-between min-h-[304px]"
            >
              {renderCardBadges('46-mfa-biometrics', showExamTraps ? 'FAR / FRR' : undefined)}

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('46-mfa-biometrics'), 0)}
                className="group flex-1 w-full px-4 pt-5 pb-2.5 text-left cursor-pointer focus:outline-none rounded-t-[13px]"
              >
                <div className="flex justify-center mb-3.5">
                  <MfaShieldSvg />
                </div>
                <h3 className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#0E8A86] transition-colors text-center uppercase leading-[1.3] tracking-[0.01em]">
                  2. MULTI-FACTOR
                  <br />
                  AUTHENTICATION (MFA)
                </h3>
                <ul className="mt-3.5 space-y-1.5 text-[11.5px] text-[#334155] leading-[1.35]">
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <span>Factors: Know, Have, Are, Somewhere</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <span>FIDO2 / Passkeys</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <span>Biometrics (FAR / FRR / CER, False Acceptance / Rejection)</span>
                  </li>
                </ul>
              </motion.button>

              {/* Dedicated Clickable Sub-Trigger for Password Security & Passwordless Deep-Dive */}
              <div className="px-3 pb-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('46-password-security'), 0)}
                  className="group relative w-full rounded-[9px] border border-[#0E8A86]/25 bg-[#F0FDFA] hover:bg-[#CCFBF1]/70 hover:border-[#0E8A86] px-2.5 py-1.5 text-[10.5px] font-bold text-[#0F4C4A] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    {masteredIds.includes('46-password-security') && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    )}
                    <span>Password Policy &amp; FIDO2</span>
                  </span>
                  <span className="text-[#0E8A86] group-hover:translate-x-0.5 transition-transform">→</span>
                </button>
              </div>
            </div>

            {/* Mobile flow cue 2 → 3 */}
            <div className="flex md:hidden justify-center text-teal-600" aria-hidden="true">
              <ArrowRight className="w-5 h-5 rotate-90" />
            </div>

            {/* CARD 3 — 3. FEDERATION & SSO HUB */}
            <motion.button
              ref={card3Ref}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('46-proofing-federation'), 3)}
              className="group relative z-10 w-full rounded-[14px] border-[1.5px] border-[#94A3B8]/65 hover:border-[#2563EB] bg-white px-4 pt-5 pb-4 text-left shadow-[0_6px_20px_rgba(15,23,42,0.07)] hover:shadow-[0_10px_26px_rgba(37,99,235,0.14)] transition-all cursor-pointer flex flex-col justify-between min-h-[388px]"
            >
              {renderCardBadges(
                '46-proofing-federation',
                showExamTraps ? 'SAML = Web' : undefined,
              )}
              <div>
                <div className="flex justify-center mb-3.5">
                  <FederationHubSvg />
                </div>
                <h3 className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#1D5FA7] transition-colors text-center uppercase leading-[1.3] tracking-[0.01em]">
                  3. FEDERATION &amp;
                  <br />
                  SSO HUB
                </h3>
                <ul className="mt-3.5 space-y-1.5 text-[11.5px] text-[#334155] leading-[1.35]">
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>Single Sign-On (SSO)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>SAML (XML-based, Assertions)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>OAuth 2.0 (Authorization Tokens)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>OIDC (OpenID Connect, Identity)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0" />
                    <span>LDAP / Active Directory Integration</span>
                  </li>
                </ul>
              </div>
              <div className="mt-3.5 pt-2 border-t border-slate-100 text-[10.5px] font-bold text-[#1D5FA7] flex items-center justify-between">
                <span>Compare SAML vs OIDC</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </div>
            </motion.button>
          </div>
        </div>

        {/* ================================================================
            CENTER GUTTER — RESERVED FOR DOM-MEASURED FORKED ARROW
            (Shows clean mobile pill below lg)
           ================================================================ */}
        <div className="flex lg:hidden items-center justify-center gap-2 py-1">
          <div className="h-[1.5px] flex-1 bg-slate-300" />
          <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[11.5px] font-extrabold text-[#0F172A] shadow-2xs">
            What can you access?
          </span>
          <div className="h-[1.5px] flex-1 bg-slate-300" />
        </div>
        <div className="hidden lg:block" aria-hidden="true" />

        {/* ================================================================
            RIGHT HALF — AUTHORIZATION MODELS & PAM
           ================================================================ */}
        <div className="flex flex-col">
          {/* Right Section Title */}
          <div className="text-center mb-3">
            <h2 className="text-[17px] sm:text-[19px] font-extrabold tracking-[0.04em] uppercase text-[#D97226]">
              AUTHORIZATION MODELS &amp; PAM
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {/* TOP RIGHT STUDIO BOX — 4 AUTHORIZATION MODELS (ACCESS CONTROL) */}
            <section
              ref={authBoxRef}
              className="relative z-10 rounded-[14px] border-[1.5px] border-[#94A3B8]/65 bg-white px-4 pt-3.5 pb-3.5 shadow-[0_6px_22px_rgba(15,23,42,0.07)]"
            >
              {renderCardBadges(
                '46-access-controls',
                showExamTraps ? 'RBAC vs Rule' : undefined,
              )}

              <h3 className="text-[13px] font-extrabold tracking-[0.03em] uppercase text-[#0F172A] text-center mb-3">
                4 AUTHORIZATION MODELS (ACCESS CONTROL)
              </h3>

              {/* 2×2 Access Control Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AUTH_MODELS.map(({ code, label, detail, step, hoverBorder, titleHover, Art }) => (
                  <motion.button
                    key={code}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId('46-access-controls'), step)}
                    className={`group rounded-[11px] border-[1.5px] border-[#CBD5E1] ${hoverBorder} bg-white px-3 py-2.5 text-left shadow-2xs hover:shadow-md transition-all cursor-pointer flex items-center gap-2.5`}
                  >
                    <Art />
                    <div className="min-w-0 flex-1">
                      <div className={`text-[12px] font-extrabold text-[#0F172A] ${titleHover} transition-colors leading-tight`}>
                        {code}{' '}
                        <span className="font-bold">({label})</span>
                      </div>
                      <p className="mt-1 text-[10.8px] text-[#475569] leading-[1.3]">
                        {detail}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Compact Prof Messer Supplemental Deep-Dive Strip */}
              <button
                type="button"
                onClick={() => onSelectConcept(byId('46-access-controls'), 0)}
                className="mt-2.5 w-full rounded-[8px] border border-slate-200/90 bg-slate-50/90 hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 px-3 py-1.5 text-[10.5px] font-semibold text-[#334155] flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Also tested: Rule-Based · Time-of-Day · Least Privilege</span>
                <span className="font-extrabold text-[#1D5FA7]">Inspect →</span>
              </button>
            </section>

            {/* BOTTOM RIGHT STUDIO BOX — PAM (PRIVILEGED ACCESS MANAGEMENT) */}
            <section
              ref={pamBoxRef}
              className="relative z-10 rounded-[14px] border-[1.5px] border-[#94A3B8]/65 bg-white px-4 pt-3.5 pb-3.5 shadow-[0_6px_22px_rgba(15,23,42,0.07)]"
            >
              {renderCardBadges(
                '46-pam-jit',
                showExamTraps ? 'JIT Ephemeral' : undefined,
              )}

              <h3 className="text-[13px] font-extrabold tracking-[0.03em] uppercase text-[#0F172A] text-center mb-3">
                PAM (PRIVILEGED ACCESS MANAGEMENT)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-[126px_1fr] items-center gap-3.5">
                {/* Left: High-Res Transparent Studio PAM Vault Hero Asset */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('46-pam-jit'), 0)}
                  className="group relative flex flex-col items-center justify-center p-1 cursor-pointer focus:outline-none"
                  title="Inspect Privileged Access Management & Ephemeral JIT Vault"
                >
                  <div className="absolute inset-2 rounded-full bg-purple-400/18 blur-xl pointer-events-none" />
                  <img
                    src="/assets/hero-46-pam-vault.png"
                    alt="PAM Security Vault"
                    className="pam-vault-float relative z-10 w-[112px] sm:w-[118px] h-auto object-contain drop-shadow-[0_10px_16px_rgba(125,63,160,0.24)]"
                  />
                </motion.button>

                {/* Right: 3 Clickable PAM Capability Rows */}
                <div className="space-y-2">
                  {PAM_ROWS.map(({ title, detail, step, Art }) => (
                    <motion.button
                      key={title}
                      type="button"
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => onSelectConcept(byId('46-pam-jit'), step)}
                      className="group w-full rounded-[10px] border border-slate-200/90 hover:border-[#7D3FA0] bg-slate-50/55 hover:bg-[#FAF5FF] px-3 py-2 text-left shadow-2xs hover:shadow-sm transition-all cursor-pointer flex items-center gap-2.5"
                    >
                      <Art />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12px] font-extrabold text-[#0F172A] group-hover:text-[#7D3FA0] transition-colors leading-tight">
                          {title}
                        </div>
                        <div className="text-[11px] text-[#475569] leading-[1.3] mt-0.5">
                          {detail}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

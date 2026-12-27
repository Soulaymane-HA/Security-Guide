import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_4_8 } from '../../../data/objectives/domain4/obj_4_8';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_4_8.concepts.find((c) => c.id === id) ?? OBJ_4_8.concepts[0];

/* ============================================================================
   BESPOKE STUDIO DUOTONE SVG ICONS (1:1 MATCH WITH 4.8 INFOGRAPHIC ARTWORK)
   ============================================================================ */

const NistShieldIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M12 2.5L19.5 5.2V11.2C19.5 16.1 16.3 19.8 12 21.5C7.7 19.8 4.5 16.1 4.5 11.2V5.2L12 2.5Z"
      fill="#1E3A5F"
      stroke="#142942"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 4.6L17.4 6.6V11.1C17.4 14.8 15.1 17.7 12 19.2C8.9 17.7 6.6 14.8 6.6 11.1V6.6L12 4.6Z"
      fill="#2B5482"
    />
    <path
      d="M9.1 11.8L11.1 13.8L15.1 9.4"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PrepClipboardIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <rect
      x="6"
      y="5.5"
      width="16"
      height="19"
      rx="2.4"
      fill="rgba(255,255,255,0.16)"
      stroke="#FFFFFF"
      strokeWidth="1.7"
    />
    <path
      d="M10.5 4.2H17.5V6.8C17.5 7.3 17.1 7.7 16.6 7.7H11.4C10.9 7.7 10.5 7.3 10.5 6.8V4.2Z"
      fill="#FFFFFF"
    />
    <path d="M9.2 12L10.4 13.2L12.4 11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.3 12.2H18.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9.2 16.2L10.4 17.4L12.4 15.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.3 16.4H18.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9.2 20.4L10.4 21.6L12.4 19.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.3 20.6H18.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const DetectMagnifierIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <circle
      cx="12.5"
      cy="12.5"
      r="7.6"
      fill="rgba(255,255,255,0.16)"
      stroke="#FFFFFF"
      strokeWidth="1.8"
    />
    <path d="M18.2 18.2L23.2 23.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M12.5 8.2L16.3 15.2H8.7L12.5 8.2Z"
      fill="rgba(255,255,255,0.22)"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M12.5 10.9V12.8" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="12.5" cy="14.1" r="0.7" fill="#FFFFFF" />
  </svg>
);

const ContainPadlockIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M9.5 12.2V9.3C9.5 6.8 11.5 4.8 14 4.8C16.5 4.8 18.5 6.8 18.5 9.3V12.2"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <rect
      x="6.5"
      y="12"
      width="15"
      height="11.5"
      rx="2.6"
      fill="rgba(255,255,255,0.18)"
      stroke="#FFFFFF"
      strokeWidth="1.8"
    />
    <circle cx="14" cy="16.8" r="1.5" fill="#FFFFFF" />
    <path d="M14 18.2V20.4" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const EradicateBroomIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path d="M21.5 5.5L13 14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M11.6 12.8L15.2 16.4L10.5 22.2C9.5 21.8 6.4 19 5.8 17.5L11.6 12.8Z"
      fill="rgba(255,255,255,0.22)"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M7.5 19.6L9.4 17.7M9.2 21L11.1 19.1" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    {/* Small trash bin silhouette matching 4.8 artwork */}
    <rect x="17.8" y="16.5" width="5.6" height="6.8" rx="1" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.3" />
    <path d="M16.8 16.5H24.4M19.5 14.9H21.7" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="8.2" cy="8.2" r="1" fill="#FFFFFF" />
    <circle cx="12.2" cy="6.6" r="0.8" fill="#FFFFFF" />
  </svg>
);

const RecoverRefreshDriveIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M21.8 14A7.8 7.8 0 1 1 19.4 8.4"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M19.6 5.2V8.8H16"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="10.2"
      y="10.8"
      width="7.6"
      height="6.4"
      rx="1.5"
      fill="rgba(255,255,255,0.22)"
      stroke="#FFFFFF"
      strokeWidth="1.4"
    />
    <path d="M11.6 15.1H16.4" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const LessonsChecklistIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <rect
      x="5.5"
      y="5"
      width="14.5"
      height="18.5"
      rx="2.2"
      fill="rgba(255,255,255,0.16)"
      stroke="#FFFFFF"
      strokeWidth="1.7"
    />
    <path d="M9.8 4H15.8V6.5H9.8V4Z" fill="#FFFFFF" />
    <path d="M8.5 11.4L9.7 12.6L11.6 10.4" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.5 11.6H17.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M8.5 15.6L9.7 16.8L11.6 14.6" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.5 15.8H17.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    <rect x="8.5" y="19" width="2.6" height="2.6" rx="0.5" stroke="#FFFFFF" strokeWidth="1.2" />
    <path d="M13.5 20.3H16.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M22.5 10.5L18.8 14.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const VolatilityHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none" aria-hidden="true">
    {/* Stopwatch left */}
    <circle cx="12.5" cy="15.5" r="7.2" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.7" />
    <path d="M10.4 6.2H14.6M12.5 6.2V8.2M17.8 10.2L19.4 8.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M12.5 11.8V15.5L15.3 17.1" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    {/* Stepped pyramid right */}
    <path
      d="M23.5 8.5L32.2 26.5H14.8L23.5 8.5Z"
      fill="rgba(255,255,255,0.22)"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M19.8 16H27.2M17.5 21H29.5" stroke="#FFFFFF" strokeWidth="1.4" />
  </svg>
);

const ForensicsKitHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M12.5 9.2V7.2C12.5 6.2 13.3 5.4 14.3 5.4H19.7C20.7 5.4 21.5 6.2 21.5 7.2V9.2"
      stroke="#FFFFFF"
      strokeWidth="1.8"
    />
    <rect
      x="5"
      y="9.2"
      width="24"
      height="16.8"
      rx="2.8"
      fill="rgba(255,255,255,0.16)"
      stroke="#FFFFFF"
      strokeWidth="1.8"
    />
    <path d="M5 14.8H29" stroke="#FFFFFF" strokeWidth="1.5" />
    <rect x="10.2" y="12.8" width="3.2" height="3.6" rx="0.8" fill="#FFFFFF" />
    <rect x="20.6" y="12.8" width="3.2" height="3.6" rx="0.8" fill="#FFFFFF" />
    {/* Center forensics cross */}
    <path d="M17 18.1V23.3M14.4 20.7H19.6" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    {/* Small overlapping shield badge */}
    <path
      d="M28.5 17.5L33 19.1V22.9C33 25.6 31.1 27.6 28.5 28.6C25.9 27.6 24 25.6 24 22.9V19.1L28.5 17.5Z"
      fill="#0D8580"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M26.9 22.9L28 24.1L30.3 21.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* 5 Forensics Duotone Mini-Card Icons (Exact Visual Match to 4.8 .jpg) */
const WriteBlockerIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Hard Drive Body */}
    <path
      d="M12 7H35L39 36H8L12 7Z"
      fill="#CCF2EF"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <rect x="8" y="34" width="31" height="7" rx="1.8" fill="#99E6E1" stroke="#1E293B" strokeWidth="2" />
    <circle cx="13" cy="37.5" r="1.2" fill="#0F766E" />
    <circle cx="17.5" cy="37.5" r="1.2" fill="#0F766E" />
    {/* Disk Platter */}
    <circle cx="23.5" cy="19.5" r="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
    <circle cx="23.5" cy="19.5" r="2.5" fill="#5EEAD4" stroke="#1E293B" strokeWidth="1.5" />
    <path d="M16.5 29L22 23.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    {/* Overlapping Write-Block Padlock */}
    <path
      d="M37.5 24V21.5C37.5 19.6 39 18 41 18C43 18 44.5 19.6 44.5 21.5V24"
      stroke="#1E293B"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <rect x="34" y="24" width="14" height="12.5" rx="2.5" fill="#2DD4BF" stroke="#1E293B" strokeWidth="2" />
    <circle cx="41" cy="29.4" r="1.5" fill="#1E293B" />
    <path d="M41 30.8V33.2" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const BitLevelImagingIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Imaging Enclosure */}
    <path
      d="M15 7H41L45 34H11L15 7Z"
      fill="#CCF2EF"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <rect x="11" y="33" width="34" height="8" rx="2" fill="#99E6E1" stroke="#1E293B" strokeWidth="2" />
    {/* High-Precision Platter */}
    <circle cx="28" cy="19.5" r="8.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="28" cy="19.5" r="3.1" fill="#2DD4BF" stroke="#1E293B" strokeWidth="1.6" />
    {/* Read Head & Bit Indicators */}
    <path d="M21 29.5L25.5 24" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
    <circle cx="17" cy="37" r="1.3" fill="#1E293B" />
    <circle cx="22" cy="37" r="1.3" fill="#1E293B" />
    <circle cx="27" cy="37" r="1.3" fill="#0F766E" />
    <rect x="33" y="35.6" width="8" height="2.8" rx="1" fill="#1E293B" />
  </svg>
);

const CryptoHashingIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Bold Duotone # Hash Symbol */}
    <path
      d="M16 14H36M14 27H34M22 8L18 34M32 8L28 34"
      stroke="#1E293B"
      strokeWidth="4.4"
      strokeLinecap="round"
    />
    <path
      d="M16 14H36M14 27H34M22 8L18 34M32 8L28 34"
      stroke="#99E6E1"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Overlapping Integrity Key/Seal */}
    <circle cx="38.5" cy="28.5" r="6.5" fill="#2DD4BF" stroke="#1E293B" strokeWidth="2" />
    <circle cx="38.5" cy="28.5" r="2.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
    <path d="M33.5 33.5L28 39L30.5 41.5L32.5 39.5L34.5 41" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LegalHoldIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Legal Preservation Document */}
    <rect x="11" y="6" width="24" height="33" rx="2.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
    <rect x="11" y="6" width="24" height="7" rx="2" fill="#CCF2EF" stroke="#1E293B" strokeWidth="1.8" />
    <path d="M15.5 17.5H27.5M15.5 22.5H25.5M15.5 27.5H22.5" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M15.5 33.5C17.2 31.8 18.8 34.8 20.5 33C21.8 31.8 23.2 34 24.8 33.2" stroke="#0F766E" strokeWidth="1.7" strokeLinecap="round" />
    {/* Overlapping Judge's Gavel */}
    <g transform="translate(34, 24) rotate(-38)">
      <rect x="-7.5" y="-5" width="15" height="8" rx="2" fill="#2DD4BF" stroke="#1E293B" strokeWidth="2" />
      <rect x="-1.8" y="3" width="3.6" height="14" rx="1.4" fill="#99E6E1" stroke="#1E293B" strokeWidth="1.8" />
    </g>
    <rect x="29" y="38.5" width="18" height="3.5" rx="1.4" fill="#0F766E" stroke="#1E293B" strokeWidth="1.5" />
  </svg>
);

const ChainOfCustodyIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Custody Clipboard */}
    <rect x="12" y="8" width="26" height="34" rx="3" fill="#CCF2EF" stroke="#1E293B" strokeWidth="2" />
    <rect x="15.5" y="12.5" width="19" height="25.5" rx="1.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
    <path d="M20 5.5H30V10H20V5.5Z" fill="#2DD4BF" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Checklist Rows */}
    <path d="M18.2 18L19.6 19.4L22 16.8" stroke="#0F766E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24.2 18.2H31.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M18.2 24.2L19.6 25.6L22 23" stroke="#0F766E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24.2 24.4H31.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M18.2 30.4L19.6 31.8L22 29.2" stroke="#0F766E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24.2 30.6H29.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Signing Pen */}
    <path
      d="M44.5 14.5L35 28.5L33.2 33.2L37.9 31.2L47.2 17.2L44.5 14.5Z"
      fill="#2DD4BF"
      stroke="#1E293B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* ============================================================================
   STAGE DATA DEFINITIONS (EXACT COPY & COLOR ARCHITECTURE FROM 4.8 .JPG)
   ============================================================================ */

type PhaseTone = 'blue' | 'teal' | 'orange' | 'purple';

const IR_PHASES: Array<{
  num: string;
  title: string;
  detail: string;
  tone: PhaseTone;
  arrowTone: PhaseTone;
  conceptId: string;
  step: number;
  Icon: React.FC;
}> = [
  {
    num: '1',
    title: 'PREPARATION',
    detail: 'Playbooks, training, policies, IR team assembly',
    tone: 'blue',
    arrowTone: 'blue',
    conceptId: '48-nist-ir-lifecycle',
    step: 0,
    Icon: PrepClipboardIcon,
  },
  {
    num: '2',
    title: 'DETECTION & ANALYSIS',
    detail: 'Triage, log analysis, scope identification',
    tone: 'teal',
    arrowTone: 'orange',
    conceptId: '48-nist-ir-lifecycle',
    step: 1,
    Icon: DetectMagnifierIcon,
  },
  {
    num: '3',
    title: 'CONTAINMENT',
    detail: 'Short-term & long-term isolation, disconnect systems',
    tone: 'orange',
    arrowTone: 'orange',
    conceptId: '48-nist-ir-lifecycle',
    step: 2,
    Icon: ContainPadlockIcon,
  },
  {
    num: '4',
    title: 'ERADICATION',
    detail: 'Remove malware, eliminate root cause, patch vulnerabilities',
    tone: 'blue',
    arrowTone: 'teal',
    conceptId: '48-nist-ir-lifecycle',
    step: 2,
    Icon: EradicateBroomIcon,
  },
  {
    num: '5',
    title: 'RECOVERY',
    detail: 'Restore from clean backups, validate, monitor systems',
    tone: 'teal',
    arrowTone: 'purple',
    conceptId: '48-nist-ir-lifecycle',
    step: 2,
    Icon: RecoverRefreshDriveIcon,
  },
  {
    num: '6',
    title: 'LESSONS LEARNED',
    detail: 'Post-mortem review, reporting, update playbooks',
    tone: 'purple',
    arrowTone: 'purple',
    conceptId: '48-nist-ir-lifecycle',
    step: 3,
    Icon: LessonsChecklistIcon,
  },
];

const PHASE_TONES: Record<
  PhaseTone,
  {
    grad: string;
    hoverBorder: string;
    arrow: string;
    packet: string;
  }
> = {
  blue: {
    grad: 'from-[#1C5EB0] to-[#2974CC]',
    hoverBorder: 'hover:border-[#1E64B5]',
    arrow: '#1E64B5',
    packet: '#60A5FA',
  },
  teal: {
    grad: 'from-[#0C7D78] to-[#12958F]',
    hoverBorder: 'hover:border-[#0E8A86]',
    arrow: '#0E8A86',
    packet: '#2DD4BF',
  },
  orange: {
    grad: 'from-[#D65D1D] to-[#EB762B]',
    hoverBorder: 'hover:border-[#DF6B27]',
    arrow: '#DF6B27',
    packet: '#FDBA74',
  },
  purple: {
    grad: 'from-[#6D3093] to-[#8747B0]',
    hoverBorder: 'hover:border-[#7D3FA0]',
    arrow: '#7D3FA0',
    packet: '#C084FC',
  },
};

const VOLATILITY_TIERS = [
  {
    id: 'tier-1',
    innerLabel: '1. CPU & CACHE',
    heading: 'Registers, cache, memory controller',
    subtitle: '(Most Volatile - Capture 1st)',
    fillStart: '#6F3196',
    fillEnd: '#8241AA',
    topW: 210,
    botW: 174,
    leaderEndX: 294,
    labelX: 302,
    step: 0,
  },
  {
    id: 'tier-2',
    innerLabel: '',
    heading: '2. RAM / SYSTEM MEMORY',
    subtitle: 'Running processes, volatile data',
    fillStart: '#8245A7',
    fillEnd: '#9558B9',
    topW: 170,
    botW: 134,
    leaderEndX: 276,
    labelX: 284,
    step: 0,
  },
  {
    id: 'tier-3',
    innerLabel: '',
    heading: '3. NETWORK STATE',
    subtitle: 'Active connections, routing tables, ARP cache',
    fillStart: '#965FB8',
    fillEnd: '#A975CA',
    topW: 130,
    botW: 94,
    leaderEndX: 258,
    labelX: 266,
    step: 1,
  },
  {
    id: 'tier-4',
    innerLabel: '',
    heading: '4. LOCAL DISK & STORAGE',
    subtitle: 'Hard drives, SSDs, temporary files',
    fillStart: '#AA79C9',
    fillEnd: '#BC90D8',
    topW: 90,
    botW: 54,
    leaderEndX: 240,
    labelX: 248,
    step: 2,
  },
  {
    id: 'tier-5',
    innerLabel: '',
    heading: '5. ARCHIVAL BACKUPS',
    subtitle: 'Offsite storage, optical media (Least Volatile)',
    fillStart: '#BE96D8',
    fillEnd: '#CEADE4',
    topW: 50,
    botW: 14,
    leaderEndX: 222,
    labelX: 230,
    step: 2,
  },
];

const FORENSICS_CARDS = [
  {
    title: 'Write-Blocker',
    detail: 'Hardware/software to prevent tampering, read-only access',
    conceptId: '48-forensics-preservation',
    step: 0,
    gridClass: 'sm:col-span-2',
    Icon: WriteBlockerIcon,
  },
  {
    title: 'Bit-Level Imaging',
    detail: 'Bit-stream exact copy (dd, forensic image)',
    conceptId: '48-forensics-preservation',
    step: 0,
    gridClass: 'sm:col-span-2',
    Icon: BitLevelImagingIcon,
  },
  {
    title: 'Cryptographic Hashing',
    detail: 'Integrity validation (SHA-256, MD5)',
    conceptId: '48-forensics-preservation',
    step: 1,
    gridClass: 'sm:col-span-2',
    Icon: CryptoHashingIcon,
  },
  {
    title: 'Legal Hold',
    detail: 'Preserving data, suspension of destruction',
    conceptId: '48-ediscovery-legal-hold',
    step: 0,
    gridClass: 'sm:col-span-3',
    trapLabel: 'Collect Only!',
    Icon: LegalHoldIcon,
  },
  {
    title: 'Chain of Custody',
    detail: 'Documentation, signatures, tracking timeline',
    conceptId: '48-forensics-preservation',
    step: 2,
    gridClass: 'sm:col-span-3',
    Icon: ChainOfCustodyIcon,
  },
];

interface MeasuredArrow {
  d: string;
  color: string;
  packetColor: string;
  markerId: string;
}

interface MeasuredFlowOverlay {
  width: number;
  height: number;
  arrows: MeasuredArrow[];
}

export const Objective48VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const flowRowRef = useRef<HTMLDivElement>(null);
  const cardBodyRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [hoveredTier, setHoveredTier] = useState<number | null>(null);
  const [overlay, setOverlay] = useState<MeasuredFlowOverlay>({
    width: 0,
    height: 0,
    arrows: [],
  });

  // Dynamically measure exact gap coordinates between adjacent IR phase card bodies
  const recomputeArrows = () => {
    const container = flowRowRef.current;
    if (!container || window.innerWidth < 1024) {
      setOverlay({ width: 0, height: 0, arrows: [] });
      return;
    }

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const arrows: MeasuredArrow[] = [];
    for (let i = 0; i < IR_PHASES.length - 1; i++) {
      const leftEl = cardBodyRefs.current[i];
      const rightEl = cardBodyRefs.current[i + 1];
      if (!leftEl || !rightEl) return;

      const lRect = leftEl.getBoundingClientRect();
      const rRect = rightEl.getBoundingClientRect();
      const x1 = lRect.right - cRect.left + 2;
      const x2 = rRect.left - cRect.left - 4;
      const y = (lRect.top + lRect.bottom) / 2 - cRect.top;

      if (x2 > x1 + 4) {
        const tone = PHASE_TONES[IR_PHASES[i].arrowTone];
        arrows.push({
          d: `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`,
          color: tone.arrow,
          packetColor: tone.packet,
          markerId: `arr48-${IR_PHASES[i].arrowTone}`,
        });
      }
    }

    setOverlay({
      width: cRect.width,
      height: cRect.height,
      arrows,
    });
  };

  useLayoutEffect(() => {
    recomputeArrows();
    const ro = new ResizeObserver(() => recomputeArrows());
    if (flowRowRef.current) ro.observe(flowRowRef.current);
    window.addEventListener('resize', recomputeArrows);
    const t = setTimeout(recomputeArrows, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeArrows);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeArrows());
  }, []);

  // GSAP MotionPathPlugin animations — strict zero-delay, opacity-after-align discipline
  useGSAP(
    () => {
      if (!animationsEnabled || !stageRef.current) return;

      const root = stageRef.current;

      // 1. Horizontal IR lifecycle pulses between the 6 chevron cards
      overlay.arrows.forEach((_, i) => {
        const pathEl = root.querySelector<SVGPathElement>(`#beam-48-step-${i}`);
        const dotEl = root.querySelector<SVGCircleElement>(`.pkt-48-step-${i}`);
        if (!pathEl || !dotEl) return;

        const d = pathEl.getAttribute('d');
        const rect = pathEl.getBoundingClientRect();
        if (!d || (rect.width === 0 && rect.height === 0)) return;

        const tw = gsap.to(dotEl, {
          duration: 1.5,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tw.progress((i * 0.19) % 1);
        gsap.set(dotEl, { opacity: 1 });
      });

      // 2. Diagonal Volatility pulse along the left side arrow of the inverted pyramid
      const volPath = root.querySelector<SVGPathElement>('#beam-48-vol');
      const volDot = root.querySelector<SVGCircleElement>('.pkt-48-vol');
      if (volPath && volDot) {
        const d = volPath.getAttribute('d');
        const rect = volPath.getBoundingClientRect();
        if (d && (rect.width > 0 || rect.height > 0)) {
          const volTw = gsap.to(volDot, {
            duration: 2.6,
            repeat: -1,
            ease: 'power1.inOut',
            motionPath: {
              path: volPath,
              align: volPath,
              alignOrigin: [0.5, 0.5],
            },
          });
          volTw.progress(0.15);
          gsap.set(volDot, { opacity: 1 });
        }
      }

      // 3. Subtle sequential breathing shimmer down the 5 volatility tiers
      gsap.fromTo(
        '.vol-tier-sheen',
        { opacity: 0.9 },
        {
          opacity: 1,
          duration: 0.85,
          stagger: { each: 0.2, repeat: -1, yoyo: true },
          ease: 'sine.inOut',
        },
      );
    },
    { scope: stageRef, dependencies: [overlay, animationsEnabled], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, trapLabel?: string) => {
    const mastered = masteredIds.includes(conceptId);
    const concept = byId(conceptId);
    const showTrap = showExamTraps && (Boolean(trapLabel) || Boolean(concept.isExamTrap));

    if (!mastered && !showTrap) return null;

    return (
      <div className="absolute -top-2.5 -right-2 flex items-center gap-1 z-30 pointer-events-none">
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
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-0.5 shadow-sm ring-2 ring-white whitespace-nowrap"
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
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1.5 pb-6 space-y-3.5"
    >
      {/* Shared SVG filter definitions */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="glow48" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.1" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* ====================================================================
          1. TOP BADGE: NIST SP 800-61 (CRITICAL AUDIT FIX FROM NIST CSF)
         ==================================================================== */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onSelectConcept(byId('48-nist-ir-lifecycle'), 0)}
          className="inline-flex items-center gap-2 rounded-[8px] border border-[#CBD5E1] bg-[#E5EDF3] hover:bg-white hover:border-[#1E64B5] px-3.5 py-1.5 text-[12px] font-bold text-[#18293D] shadow-2xs transition-colors cursor-pointer"
        >
          <NistShieldIcon />
          <span>NIST SP 800-61 • Incident Handling Guide</span>
        </motion.button>

        {showExamTraps && (
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            onClick={() => onSelectConcept(byId('48-nist-ir-lifecycle'), 0)}
            className="inline-flex items-center gap-1 rounded-full bg-amber-500 hover:bg-amber-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm ring-2 ring-amber-200 cursor-pointer"
            title="Critical SY0-701 Audit Correction: NIST SP 800-61 governs Incident Handling, not NIST CSF"
          >
            <AlertTriangle className="w-3 h-3" />
            <span>TRAP: SP 800-61 (NOT NIST CSF)</span>
          </motion.button>
        )}

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          onClick={() => onSelectConcept(byId('48-incident-planning'), 0)}
          className="relative inline-flex items-center gap-1.5 rounded-[8px] border border-teal-300/80 bg-white/90 hover:bg-[#E6F7F5] hover:border-[#0E8A86] px-3 py-1.5 text-[11px] font-bold text-[#0F5E5B] shadow-2xs transition-colors cursor-pointer"
        >
          {masteredIds.includes('48-incident-planning') && (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          )}
          <span>Proactive Planning: Tabletops · Test Sims · Threat Hunting</span>
        </motion.button>
      </div>

      {/* ====================================================================
          2. 6 HORIZONTAL CHEVRON-HEADER CARDS + DOM-MEASURED GSAP PULSES
         ==================================================================== */}
      <div ref={flowRowRef} className="relative">
        {/* DOM-Measured Animated Connector Overlay (Layered behind card content at z-10) */}
        {overlay.width > 0 && overlay.arrows.length > 0 && (
          <svg
            width={overlay.width}
            height={overlay.height}
            viewBox={`0 0 ${overlay.width} ${overlay.height}`}
            className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <marker id="arr48-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#1E64B5" />
              </marker>
              <marker id="arr48-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
              </marker>
              <marker id="arr48-orange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#DF6B27" />
              </marker>
              <marker id="arr48-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#7D3FA0" />
              </marker>
            </defs>

            {overlay.arrows.map((arrow, i) => (
              <g key={`arrow-${i}`}>
                <path
                  d={arrow.d}
                  stroke="#FFFFFF"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.9"
                />
                <path
                  id={`beam-48-step-${i}`}
                  d={arrow.d}
                  stroke={arrow.color}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                  markerEnd={`url(#${arrow.markerId})`}
                />
                {animationsEnabled && (
                  <circle
                    className={`pkt-48-step-${i}`}
                    r="3.4"
                    fill={arrow.packetColor}
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    opacity={0}
                    filter="url(#glow48)"
                  />
                )}
              </g>
            ))}
          </svg>
        )}

        {/* 6 Crisp Floating White Studio Cards with Interlocking Chevron Headers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 lg:gap-5 items-stretch">
          {IR_PHASES.map(({ num, title, detail, tone, conceptId, step, Icon }, idx) => {
            const style = PHASE_TONES[tone];
            const isFirst = idx === 0;
            const isLast = idx === IR_PHASES.length - 1;
            const chevronClip = isFirst
              ? 'polygon(0% 0%, 92% 0%, 100% 50%, 92% 100%, 0% 100%)'
              : isLast
                ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 8% 50%)'
                : 'polygon(0% 0%, 92% 0%, 100% 50%, 92% 100%, 0% 100%, 8% 50%)';

            return (
              <motion.button
                key={num}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId(conceptId), step)}
                className={`group relative z-20 min-w-0 rounded-[12px] border border-slate-200/95 ${style.hoverBorder} bg-white shadow-[0_6px_18px_rgba(15,23,42,0.08)] hover:shadow-[0_10px_24px_rgba(15,23,42,0.13)] transition-all cursor-pointer flex flex-col text-center overflow-visible`}
              >
                {renderCardBadges(
                  conceptId,
                  idx === 1 && showExamTraps ? 'Sandbox Evasion' : undefined,
                )}

                {/* Flush Chevron Ribbon Header matching 4.8 infographic 1:1 */}
                <div
                  style={{ clipPath: chevronClip }}
                  className={`w-full bg-gradient-to-r ${style.grad} text-white min-h-[54px] flex items-center gap-1.5 text-left ${
                    isFirst
                      ? 'rounded-tl-[11px] pl-2.5 pr-4'
                      : isLast
                        ? 'rounded-tr-[11px] pl-4.5 pr-2.5'
                        : 'pl-4.5 pr-3.5'
                  } py-2`}
                >
                  <Icon />
                  <span className="text-[10.5px] xl:text-[11px] font-extrabold tracking-[0.02em] leading-[1.18] uppercase">
                    {num}. {title}
                  </span>
                </div>

                {/* Centered Clean White Body */}
                <div
                  ref={(el) => {
                    cardBodyRefs.current[idx] = el;
                  }}
                  className="px-3 py-3 flex-1 flex items-center justify-center rounded-b-[11px]"
                >
                  <p className="text-[11.5px] leading-[1.38] text-[#1E293B] font-medium">
                    {detail}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          3. BOTTOM 50/50 SPLIT — ORDER OF VOLATILITY & DIGITAL FORENSICS
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* BOTTOM-LEFT PURPLE CARD — ORDER OF VOLATILITY */}
        <section className="relative rounded-[14px] border border-purple-200/90 bg-white shadow-[0_8px_24px_rgba(111,49,150,0.10)] flex flex-col overflow-visible">
          {renderCardBadges(
            '48-order-of-volatility',
            showExamTraps ? 'RFC 3227 · FDE Live Acq' : undefined,
          )}

          {/* Purple Header Bar */}
          <div className="bg-gradient-to-r from-[#6D3093] to-[#8747B0] px-4 py-2.5 rounded-t-[13px] flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2.5">
              <VolatilityHeaderIcon />
              <div>
                <h2 className="text-[14px] font-extrabold tracking-[0.03em] uppercase leading-tight">
                  ORDER OF VOLATILITY
                </h2>
                <p className="text-[10.5px] text-purple-100/95 font-medium leading-tight mt-0.5">
                  (Capture Top First - Most Volatile to Least Volatile)
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-white/16 border border-white/20 px-2.5 py-0.5 rounded-full shrink-0">
              RFC 3227
            </span>
          </div>

          {/* 5-Tier Interactive Inverted Purple Pyramid SVG */}
          <div className="px-3.5 pt-3 pb-2.5 flex-1 flex flex-col justify-between gap-2">
            <svg
              viewBox="0 0 560 252"
              className="w-full h-auto block select-none"
              role="group"
              aria-label="Interactive 5-Tier Order of Volatility Inverted Pyramid"
            >
              <defs>
                <marker
                  id="arr48VolDown"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 9 5 L 0 9 z" fill="#76369D" />
                </marker>

                <linearGradient
                  id="volArrowGrad"
                  gradientUnits="userSpaceOnUse"
                  x1="48"
                  y1="34"
                  x2="134"
                  y2="236"
                >
                  <stop offset="0%" stopColor="#D3B4E8" />
                  <stop offset="55%" stopColor="#9459B8" />
                  <stop offset="100%" stopColor="#6D3093" />
                </linearGradient>

                {VOLATILITY_TIERS.map((tier, idx) => {
                  const yTop = 8 + idx * 46;
                  return (
                    <linearGradient
                      key={tier.id}
                      id={`volTierGrad-${idx}`}
                      gradientUnits="userSpaceOnUse"
                      x1="60"
                      y1={yTop}
                      x2="272"
                      y2={yTop + 42}
                    >
                      <stop offset="0%" stopColor={tier.fillStart} />
                      <stop offset="100%" stopColor={tier.fillEnd} />
                    </linearGradient>
                  );
                })}
              </defs>

              {/* Diagonal Volatility Arrow + GSAP MotionPath Pulse (Layered behind text) */}
              <g>
                <path
                  id="beam-48-vol"
                  d="M 48 34 L 134 236"
                  stroke="url(#volArrowGrad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                  markerEnd="url(#arr48VolDown)"
                />
                {animationsEnabled && (
                  <circle
                    className="pkt-48-vol"
                    r="4.2"
                    fill="#E9D5FF"
                    stroke="#6D3093"
                    strokeWidth="1.5"
                    opacity={0}
                    filter="url(#glow48)"
                  />
                )}
              </g>

              {/* Rotated Side Labels Parallel to Pyramid Left Slope */}
              <g transform="translate(65, 146) rotate(66.8)">
                <text
                  x="0"
                  y="-6"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#1E293B"
                >
                  Volatility Decreases ↓
                </text>
                <text
                  x="0"
                  y="9"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#475569"
                >
                  Capture First ↑
                </text>
              </g>

              {/* 5 Interactive Inverted Purple Pyramid Tiers + Crisp Leader Lines */}
              {VOLATILITY_TIERS.map((tier, i) => {
                const cx = 166;
                const topY = 8 + i * 46;
                const botY = topY + 41;
                const midY = (topY + botY) / 2;
                const hTop = tier.topW / 2;
                const hBot = tier.botW / 2;
                const xTL = cx - hTop;
                const xTR = cx + hTop;
                const xBL = cx - hBot;
                const xBR = cx + hBot;
                const rightMidX = cx + (hTop + hBot) / 2;
                const isHovered = hoveredTier === i;

                // Top tier gets soft top corners; bottom tier gets a softly rounded inverted apex
                let tierPath: string;
                if (i === 0) {
                  tierPath = `M ${xTL + 7} ${topY} L ${xTR - 7} ${topY} Q ${xTR + 1} ${topY} ${xTR - 2} ${topY + 7} L ${xBR} ${botY} L ${xBL} ${botY} L ${xTL + 2} ${topY + 7} Q ${xTL - 1} ${topY} ${xTL + 7} ${topY} Z`;
                } else if (i === VOLATILITY_TIERS.length - 1) {
                  tierPath = `M ${xTL} ${topY} L ${xTR} ${topY} L ${xBR - 1} ${botY - 5} Q ${cx} ${botY + 5} ${xBL + 1} ${botY - 5} Z`;
                } else {
                  tierPath = `M ${xTL} ${topY} L ${xTR} ${topY} L ${xBR} ${botY} L ${xBL} ${botY} Z`;
                }

                return (
                  <g
                    key={tier.id}
                    onClick={() => onSelectConcept(byId('48-order-of-volatility'), tier.step)}
                    onMouseEnter={() => setHoveredTier(i)}
                    onMouseLeave={() => setHoveredTier(null)}
                    className="vol-tier-sheen cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectConcept(byId('48-order-of-volatility'), tier.step);
                      }
                    }}
                  >
                    {/* Subtle 3D Drop Shadow */}
                    <path d={tierPath} transform="translate(0, 2)" fill="#4C1D95" opacity="0.14" />

                    {/* Tier Fill */}
                    <path
                      d={tierPath}
                      fill={`url(#volTierGrad-${i})`}
                      stroke={isHovered ? '#4C1D95' : '#FFFFFF'}
                      strokeWidth={isHovered ? '2' : '1.2'}
                    />

                    {/* Tier 1 Inner White Heading matching .jpg */}
                    {tier.innerLabel && (
                      <text
                        x={cx}
                        y={midY + 4}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="800"
                        letterSpacing="0.02em"
                        fill="#FFFFFF"
                      >
                        {tier.innerLabel}
                      </text>
                    )}

                    {/* Solid Horizontal Leader Line */}
                    <line
                      x1={rightMidX + 2}
                      y1={midY}
                      x2={tier.leaderEndX}
                      y2={midY}
                      stroke={isHovered ? '#581C87' : '#8A52B2'}
                      strokeWidth={isHovered ? '2.2' : '1.6'}
                      strokeLinecap="round"
                    />

                    {/* Right-Side Tier Callout Text */}
                    <text
                      x={tier.labelX}
                      y={midY - 2}
                      fontSize="12"
                      fontWeight="800"
                      fill={isHovered ? '#581C87' : '#0F172A'}
                    >
                      {tier.heading}
                    </text>
                    <text
                      x={tier.labelX}
                      y={midY + 13}
                      fontSize="10.5"
                      fontWeight="500"
                      fill="#334155"
                    >
                      {tier.subtitle}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Compact SY0-701 Preservation Chips (Live Acquisition + Faraday Bag) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-purple-100">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('48-order-of-volatility'), 3)}
                  className="rounded-full bg-[#F5ECFC] border border-purple-200 hover:border-[#7D3FA0] px-2.5 py-0.5 text-[10px] font-bold text-[#6B2D91] transition-colors cursor-pointer"
                >
                  Live Acquisition (FDE)
                </button>
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('48-order-of-volatility'), 3)}
                  className="rounded-full bg-[#F5ECFC] border border-purple-200 hover:border-[#7D3FA0] px-2.5 py-0.5 text-[10px] font-bold text-[#6B2D91] transition-colors cursor-pointer"
                >
                  Mobile Faraday Bag
                </button>
              </div>
              <button
                type="button"
                onClick={() => onSelectConcept(byId('48-order-of-volatility'), 0)}
                className="text-[10.5px] font-extrabold text-[#7D3FA0] hover:underline cursor-pointer"
              >
                RFC 3227 Deep Dive →
              </button>
            </div>
          </div>
        </section>

        {/* BOTTOM-RIGHT TEAL CARD — DIGITAL FORENSICS EVIDENCE */}
        <section className="relative rounded-[14px] border border-teal-200/90 bg-[#ECF5F5] shadow-[0_8px_24px_rgba(14,138,134,0.10)] flex flex-col overflow-visible">
          {/* Teal Header Bar */}
          <div className="bg-gradient-to-r from-[#0C7D78] to-[#12958F] px-4 py-2.5 rounded-t-[13px] flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2.5">
              <ForensicsKitHeaderIcon />
              <div>
                <h2 className="text-[14px] font-extrabold tracking-[0.03em] uppercase leading-tight">
                  DIGITAL FORENSICS EVIDENCE
                </h2>
                <p className="text-[10.5px] text-teal-100/95 font-medium leading-tight mt-0.5">
                  Preservation · Integrity Validation · Admissibility Controls
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-white/16 border border-white/20 px-2.5 py-0.5 rounded-full shrink-0">
              Court-Ready
            </span>
          </div>

          {/* 5 Crisp Duotone Mini-Cards (3 Top + 2 Bottom matching 4.8 infographic) */}
          <div className="px-3.5 pt-3 pb-2.5 flex-1 flex flex-col justify-between gap-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 flex-1 content-center">
              {FORENSICS_CARDS.map(
                ({ title, detail, conceptId, step, gridClass, trapLabel, Icon }) => (
                  <motion.button
                    key={title}
                    type="button"
                    whileHover={{ y: -2.5 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId(conceptId), step)}
                    className={`group relative ${gridClass} rounded-[11px] border border-slate-200/90 hover:border-[#0E8A86] bg-white px-3 py-3 text-center shadow-[0_3px_12px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_20px_rgba(14,138,134,0.14)] transition-all cursor-pointer flex flex-col items-center justify-center gap-1`}
                  >
                    {renderCardBadges(conceptId, trapLabel)}
                    <div className="mb-0.5 group-hover:scale-105 transition-transform">
                      <Icon />
                    </div>
                    <h3 className="text-[12px] font-extrabold text-[#0F172A] leading-tight">
                      {title}
                    </h3>
                    <p className="text-[10.5px] text-[#334155] leading-[1.32] font-medium max-w-[205px]">
                      {detail}
                    </p>
                  </motion.button>
                ),
              )}
            </div>

            {/* Compact SY0-701 Forensics & e-Discovery Chips */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-teal-200/70">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('48-ediscovery-legal-hold'), 1)}
                  className="rounded-full bg-white border border-amber-300 hover:border-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 transition-colors cursor-pointer"
                >
                  e-Discovery (Collect Only — NO Analysis)
                </button>
                <button
                  type="button"
                  onClick={() => onSelectConcept(byId('48-forensics-preservation'), 3)}
                  className="rounded-full bg-white border border-teal-200 hover:border-[#0E8A86] px-2.5 py-0.5 text-[10px] font-bold text-[#0F5E5B] transition-colors cursor-pointer"
                >
                  4-Part Forensic Report
                </button>
              </div>
              <button
                type="button"
                onClick={() => onSelectConcept(byId('48-forensics-preservation'), 0)}
                className="text-[10.5px] font-extrabold text-[#0E8A86] hover:underline cursor-pointer"
              >
                Forensics Deep Dive →
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

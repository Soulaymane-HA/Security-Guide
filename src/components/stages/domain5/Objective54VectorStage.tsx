import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_5_4 } from '../../../data/objectives/domain5/obj_5_4';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_5_4.concepts.find((c) => c.id === id) ?? OBJ_5_4.concepts[0];

/* ============================================================================
   BESPOKE DUOTONE VECTOR ICONS — MATCHING 5.4-Compliance-and-Regulatory-Frameworks.jpg 1:1
   ============================================================================ */

const GavelHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Sound block base */}
    <rect x="6" y="33.5" width="19" height="4" rx="1.8" fill="#FFFFFF" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M9 33.5V31.5C9 30.7 9.7 30 10.5 30H20.5C21.3 30 22 30.7 22 31.5V33.5" stroke="#FFFFFF" strokeWidth="1.7" />
    {/* Angled gavel head & handle */}
    <g transform="rotate(-42 22 20)">
      <rect x="13" y="10" width="16" height="9" rx="2.2" fill="#FFFFFF" fillOpacity="0.2" stroke="#FFFFFF" strokeWidth="1.9" />
      <rect x="10.5" y="9" width="3.2" height="11" rx="1.4" fill="#FFFFFF" fillOpacity="0.32" stroke="#FFFFFF" strokeWidth="1.6" />
      <rect x="28.3" y="9" width="3.2" height="11" rx="1.4" fill="#FFFFFF" fillOpacity="0.32" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M19.2 19V34.5C19.2 35.6 20 36.5 21 36.5C22 36.5 22.8 35.6 22.8 34.5V19" fill="#FFFFFF" fillOpacity="0.2" stroke="#FFFFFF" strokeWidth="1.8" />
    </g>
  </svg>
);

const BlueprintGearHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 46 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Rolled blueprint sheet */}
    <path
      d="M7 11.5C7 9.6 8.5 8 10.4 8H33.5C35.2 8 36.5 9.3 36.5 11V24.5"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M10.4 8C12 8 13.2 9.2 13.2 10.8V32.5C13.2 34.2 11.9 35.5 10.2 35.5C8.4 35.5 7 34.1 7 32.3V11.5"
      fill="#FFFFFF"
      fillOpacity="0.16"
      stroke="#FFFFFF"
      strokeWidth="1.8"
    />
    <path d="M13.2 34H25.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    {/* Schematic inner floor-plan lines */}
    <path d="M17.5 14H31.5V21.5H24.5V17.5H17.5V28H23" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />
    <path d="M17.5 22.5H21.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
    {/* Interlocking gear bottom-right */}
    <g transform="translate(33.5 30.5)">
      <path
        d="M-1.5 -7.5H1.5L2.1 -5.3C2.8 -5.1 3.4 -4.7 4 -4.3L6 -5.2L7.5 -2.6L5.8 -1.2C5.9 -0.8 6 -0.4 6 0C6 0.4 5.9 0.8 5.8 1.2L7.5 2.6L6 5.2L4 4.3C3.4 4.7 2.8 5.1 2.1 5.3L1.5 7.5H-1.5L-2.1 5.3C-2.8 5.1 -3.4 4.7 -4 4.3L-6 5.2L-7.5 2.6L-5.8 1.2C-5.9 0.8 -6 0.4 -6 0C-6 -0.4 -5.9 -0.8 -5.8 -1.2L-7.5 -2.6L-6 -5.2L-4 -4.3C-3.4 -4.7 -2.8 -5.1 -2.1 -5.3L-1.5 -7.5Z"
        fill="#0D857E"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="2.4" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="1.5" />
    </g>
  </svg>
);

const GdprShieldIcon: React.FC = () => {
  const starAngles = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];
  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gdprShieldGrad" x1="22" y1="5" x2="22" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2664B5" />
          <stop offset="100%" stopColor="#164385" />
        </linearGradient>
      </defs>
      {/* Outer crisp double shield border */}
      <path
        d="M22 4.2L35.2 9.2V20.5C35.2 29.3 29.5 36.4 22 39.6C14.5 36.4 8.8 29.3 8.8 20.5V9.2L22 4.2Z"
        fill="#E4EEFA"
        stroke="#274060"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M22 7.2L32.4 11.2V20.4C32.4 27.6 27.9 33.4 22 36.2C16.1 33.4 11.6 27.6 11.6 20.4V11.2L22 7.2Z"
        fill="url(#gdprShieldGrad)"
      />
      {/* Ring of EU gold stars */}
      {starAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 22 + Math.cos(rad) * 6.5;
        const cy = 21.2 + Math.sin(rad) * 6.5;
        return <circle key={deg} cx={cx} cy={cy} r="1.25" fill="#FBBF24" />;
      })}
    </svg>
  );
};

const HipaaClipboardIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Clipboard body */}
    <rect x="9.5" y="8.5" width="25" height="30.5" rx="3.2" fill="#EBF4FF" stroke="#2B425B" strokeWidth="1.8" />
    <rect x="12.5" y="12" width="19" height="24" rx="1.6" fill="#FFFFFF" stroke="#93B4D8" strokeWidth="1.2" />
    {/* Top metal clip */}
    <path d="M17.5 8.5C17.5 6.3 19.3 4.8 22 4.8C24.7 4.8 26.5 6.3 26.5 8.5" stroke="#2B425B" strokeWidth="1.8" />
    <rect x="15.5" y="7" width="13" height="4.2" rx="1.6" fill="#CBDCEB" stroke="#2B425B" strokeWidth="1.6" />
    {/* Medical cross */}
    <path
      d="M20.2 15.5H23.8V19.1H27.4V22.7H23.8V26.3H20.2V22.7H16.6V19.1H20.2V15.5Z"
      fill="#3B82C4"
      stroke="#1E3A5F"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Patient record lines */}
    <line x1="16" y1="29.8" x2="28" y2="29.8" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="17.5" y1="33" x2="26.5" y2="33" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const PciCardLockIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Credit card body */}
    <rect x="4.5" y="10.5" width="31" height="21" rx="3" fill="#E2ECF6" stroke="#2B425B" strokeWidth="1.8" />
    {/* Magnetic stripe */}
    <rect x="5.3" y="14.5" width="29.4" height="4.2" fill="#46688C" />
    {/* EMV chip */}
    <rect x="8.5" y="21.5" width="6.5" height="5" rx="1" fill="#FDE68A" stroke="#92400E" strokeWidth="1.2" />
    {/* Card number dashes */}
    <line x1="17.5" y1="23.5" x2="26.5" y2="23.5" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="17.5" y1="26.8" x2="23" y2="26.8" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
    {/* Golden padlock overlay bottom-right */}
    <path d="M29.8 25.2V22.8C29.8 20.9 31.3 19.5 33.1 19.5C34.9 19.5 36.4 20.9 36.4 22.8V25.2" stroke="#2B425B" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="27.2" y="25" width="11.8" height="10" rx="2" fill="#F59E0B" stroke="#2B425B" strokeWidth="1.7" />
    <circle cx="33.1" cy="29.3" r="1.4" fill="#1E293B" />
    <line x1="33.1" y1="30.6" x2="33.1" y2="32.4" stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const SoxFinanceScalesIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Financial document */}
    <path
      d="M8.5 7.5H26.5L32 13V34.5C32 35.6 31.1 36.5 30 36.5H10.5C9.4 36.5 8.5 35.6 8.5 34.5V7.5Z"
      fill="#EDF4FB"
      stroke="#2B425B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M26 7.5V13.5H32" stroke="#2B425B" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Dollar symbol */}
    <text x="12.5" y="19.5" fill="#1E4B85" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">
      $
    </text>
    <line x1="20.5" y1="14.5" x2="26" y2="14.5" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="20.5" y1="18" x2="28" y2="18" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="12" y1="22.8" x2="21.5" y2="22.8" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
    {/* Balanced scales of justice overlay bottom-right */}
    <g transform="translate(18 19)">
      <line x1="11.5" y1="3" x2="11.5" y2="17" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="7" y1="17" x2="16" y2="17" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="4" y1="5.5" x2="19" y2="5.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4 5.5L1.2 11.8H6.8L4 5.5Z" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M19 5.5L16.2 11.8H21.8L19 5.5Z" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  </svg>
);

const FismaCapitolIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Flagpole & Cupola */}
    <line x1="22" y1="5" x2="22" y2="9.5" stroke="#2B425B" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="19.5" y="9.5" width="5" height="3.2" rx="1" fill="#CBDCEB" stroke="#2B425B" strokeWidth="1.5" />
    {/* Main Capitol Dome */}
    <path d="M14.2 21.5C14.2 15.8 17.7 12.6 22 12.6C26.3 12.6 29.8 15.8 29.8 21.5" fill="#DCE9F6" stroke="#2B425B" strokeWidth="1.7" />
    <line x1="22" y1="12.8" x2="22" y2="21.5" stroke="#6483A4" strokeWidth="1.2" />
    {/* Rotunda Drum */}
    <rect x="12.5" y="21.5" width="19" height="4.5" fill="#EDF4FB" stroke="#2B425B" strokeWidth="1.6" />
    <line x1="16" y1="21.5" x2="16" y2="26" stroke="#475569" strokeWidth="1.2" />
    <line x1="19.5" y1="21.5" x2="19.5" y2="26" stroke="#475569" strokeWidth="1.2" />
    <line x1="24.5" y1="21.5" x2="24.5" y2="26" stroke="#475569" strokeWidth="1.2" />
    <line x1="28" y1="21.5" x2="28" y2="26" stroke="#475569" strokeWidth="1.2" />
    {/* Lower Wing & Columns */}
    <rect x="6.5" y="26" width="31" height="10.5" rx="1" fill="#E6F0FA" stroke="#2B425B" strokeWidth="1.7" />
    <line x1="11" y1="26" x2="11" y2="36.5" stroke="#2B425B" strokeWidth="1.4" />
    <line x1="15.5" y1="26" x2="15.5" y2="36.5" stroke="#2B425B" strokeWidth="1.4" />
    <line x1="20" y1="26" x2="20" y2="36.5" stroke="#2B425B" strokeWidth="1.4" />
    <line x1="24" y1="26" x2="24" y2="36.5" stroke="#2B425B" strokeWidth="1.4" />
    <line x1="28.5" y1="26" x2="28.5" y2="36.5" stroke="#2B425B" strokeWidth="1.4" />
    <line x1="33" y1="26" x2="33" y2="36.5" stroke="#2B425B" strokeWidth="1.4" />
    {/* Base steps */}
    <line x1="5" y1="36.5" x2="39" y2="36.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const NistCsfRingIcon: React.FC<{ animated?: boolean }> = ({ animated }) => {
  // 6-segment circular wheel matching NIST CSF 2.0 (+Govern) & colorful cyclic ring in .jpg
  const segments = [
    { color: '#2563EB', rotate: 0 },   // Identify
    { color: '#0D9488', rotate: 60 },  // Protect
    { color: '#16A34A', rotate: 120 }, // Detect
    { color: '#F59E0B', rotate: 180 }, // Respond
    { color: '#EA580C', rotate: 240 }, // Recover
    { color: '#7C3AED', rotate: 300 }, // Govern (NEW 2.0)
  ];

  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
      <g className={animated ? 'csf54-ring-spin' : undefined} style={{ transformOrigin: '22px 22px' }}>
        {segments.map((seg) => (
          <g key={seg.rotate} transform={`rotate(${seg.rotate} 22 22)`}>
            <path
              d="M22 6.8 A15.2 15.2 0 0 1 34.4 13.3"
              stroke={seg.color}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <polygon points="35.7,14.8 30.8,14.5 34.9,10.2" fill={seg.color} />
          </g>
        ))}
      </g>
      <circle cx="22" cy="22" r="7.2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
      <text x="22" y="24.6" textAnchor="middle" fill="#0F766E" fontSize="7.4" fontWeight="800" fontFamily="Inter, sans-serif">
        2.0
      </text>
    </svg>
  );
};

const IsoGlobeAwardIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="isoGlobeGrad" x1="8" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#93C5D8" />
        <stop offset="100%" stopColor="#3D7F9C" />
      </linearGradient>
    </defs>
    {/* Globe */}
    <circle cx="20.5" cy="21" r="13.5" fill="url(#isoGlobeGrad)" stroke="#264059" strokeWidth="1.7" />
    <ellipse cx="20.5" cy="21" rx="6.5" ry="13.5" stroke="#1E3A54" strokeWidth="1.3" fill="none" />
    <line x1="7.3" y1="21" x2="33.7" y2="21" stroke="#1E3A54" strokeWidth="1.3" />
    <path d="M9.5 14.5C13 16 28 16 31.5 14.5" stroke="#1E3A54" strokeWidth="1.2" fill="none" />
    <path d="M9.5 27.5C13 26 28 26 31.5 27.5" stroke="#1E3A54" strokeWidth="1.2" fill="none" />
    {/* Golden Certification Seal bottom-right */}
    <path d="M29.8 31.8L28.4 39.2L31.6 37.4L34.4 39.2L33.2 31.8" fill="#0E8A86" stroke="#1E293B" strokeWidth="1.3" strokeLinejoin="round" />
    <circle cx="31.5" cy="28.5" r="5.6" fill="#FBBF24" stroke="#264059" strokeWidth="1.6" />
    <path d="M29.2 28.5L30.8 30.1L34 26.8" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CisPrioritizedListIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    <rect x="8.5" y="6.5" width="27" height="31" rx="3.2" fill="#EBF4F8" stroke="#264059" strokeWidth="1.8" />
    {/* Numbered list rows matching 1 / 2 / 3 / 18 in .jpg */}
    <text x="12.2" y="15.2" fill="#1E3A5F" fontSize="6.6" fontWeight="800" fontFamily="JetBrains Mono, monospace">
      1
    </text>
    <line x1="19" y1="13" x2="31" y2="13" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    <text x="12.2" y="21.4" fill="#1E3A5F" fontSize="6.6" fontWeight="800" fontFamily="JetBrains Mono, monospace">
      2
    </text>
    <line x1="19" y1="19.2" x2="31" y2="19.2" stroke="#334155" strokeWidth="1.7" strokeLinecap="round" />
    <text x="12.2" y="27.6" fill="#1E3A5F" fontSize="6.6" fontWeight="800" fontFamily="JetBrains Mono, monospace">
      3
    </text>
    <line x1="19" y1="25.4" x2="29.5" y2="25.4" stroke="#334155" strokeWidth="1.7" strokeLinecap="round" />
    <text x="11.2" y="33.8" fill="#0F766E" fontSize="6" fontWeight="800" fontFamily="JetBrains Mono, monospace">
      18
    </text>
    <line x1="19.5" y1="31.6" x2="31" y2="31.6" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const Nist80053DocGearIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    {/* Technical catalog sheet */}
    <path
      d="M8.5 7H25.5L31.5 13V34.5C31.5 35.6 30.6 36.5 29.5 36.5H10.5C9.4 36.5 8.5 35.6 8.5 34.5V7Z"
      fill="#EDF6F6"
      stroke="#264059"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M25.5 7V13H31.5" fill="#CFE4E4" stroke="#264059" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Catalog control lines */}
    <line x1="12.5" y1="15.5" x2="23" y2="15.5" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="12.5" y1="19.8" x2="27" y2="19.8" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12.5" y1="24" x2="25" y2="24" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12.5" y1="28.2" x2="21.5" y2="28.2" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12.5" y1="32.2" x2="20" y2="32.2" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
    {/* Teal Gear bottom-right */}
    <g transform="translate(31.5 30.8)">
      <path
        d="M-1.5 -7H1.5L2 -5C2.7 -4.8 3.3 -4.5 3.8 -4.1L5.6 -4.9L7 -2.4L5.4 -1.1C5.5 -0.7 5.6 -0.4 5.6 0C5.6 0.4 5.5 0.7 5.4 1.1L7 2.4L5.6 4.9L3.8 4.1C3.3 4.5 2.7 4.8 2 5L1.5 7H-1.5L-2 5C-2.7 4.8 -3.3 4.5 -3.8 4.1L-5.6 4.9L-7 2.4L-5.4 1.1C-5.5 0.7 -5.6 0.4 -5.6 0C-5.6 -0.4 -5.5 -0.7 -5.4 -1.1L-7 -2.4L-5.6 -4.9L-3.8 -4.1C-3.3 -4.5 -2.7 -4.8 -2 -5L-1.5 -7Z"
        fill="#0E8A86"
        stroke="#1E293B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="0" r="2.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
    </g>
  </svg>
);

/* ============================================================================
   DATA DEFINITIONS (1:1 WITH 5.4 JPG + SY0-701 ACCURACY CORRECTIONS)
   ============================================================================ */

interface RegulationCard {
  id: string;
  titleLead: string;
  titleTail: string;
  description: string;
  conceptId: string;
  stepIndex: number;
  isPciTrap?: boolean;
  renderIcon: () => React.ReactNode;
}

const MANDATORY_CARDS: RegulationCard[] = [
  {
    id: 'gdpr',
    titleLead: 'GDPR',
    titleTail: 'EU Privacy',
    description:
      'EU General Data Protection Regulation. Governs data privacy, consumer rights (erasure / Right to Be Forgotten), heavy non-compliance penalties.',
    conceptId: '5-4-privacy-statutes',
    stepIndex: 1,
    renderIcon: () => <GdprShieldIcon />,
  },
  {
    id: 'hipaa',
    titleLead: 'HIPAA',
    titleTail: 'Healthcare PHI',
    description:
      'Health Insurance Portability & Accountability Act. Protects Protected Health Information (PHI) via administrative & technical safeguards.',
    conceptId: '5-4-consequences-due-care',
    stepIndex: 0,
    renderIcon: () => <HipaaClipboardIcon />,
  },
  {
    id: 'pci-dss',
    titleLead: 'PCI DSS',
    titleTail: 'Payment Cards',
    description:
      'Payment Card Industry Data Security Standard. Contractual industry mandate (enforced by card brands, NOT government law) for handling, processing, or storing payment card data.',
    conceptId: '5-4-pci-dss-contractual',
    stepIndex: 0,
    isPciTrap: true,
    renderIcon: () => <PciCardLockIcon />,
  },
  {
    id: 'sox',
    titleLead: 'SOX',
    titleTail: 'Corporate Finance',
    description:
      'Sarbanes-Oxley Act. Regulates financial reporting, internal controls, auditing, and executive accountability for US public companies (+ GLBA 1999).',
    conceptId: '5-4-compliance-cco',
    stepIndex: 0,
    renderIcon: () => <SoxFinanceScalesIcon />,
  },
  {
    id: 'fisma',
    titleLead: 'FISMA',
    titleTail: 'Federal Systems',
    description:
      'Federal Information Security Modernization Act. Mandates cybersecurity standards & risk management framework for US federal agencies.',
    conceptId: '5-4-compliance-cco',
    stepIndex: 1,
    renderIcon: () => <FismaCapitolIcon />,
  },
];

interface FrameworkCard {
  id: string;
  titleLead: string;
  titleTail: string;
  tag?: string;
  description: string;
  conceptId: string;
  stepIndex: number;
  hasExamTrap?: boolean;
  renderIcon: (animated: boolean) => React.ReactNode;
}

const FRAMEWORK_CARDS: FrameworkCard[] = [
  {
    id: 'nist-csf',
    titleLead: 'NIST CSF 2.0',
    titleTail: '6 Functions (+Govern)',
    tag: '+GOVERN',
    description:
      'Risk-based cybersecurity framework structured into 6 core functions: Govern (new in 2.0), Identify, Protect, Detect, Respond, and Recover.',
    conceptId: '5-4-security-frameworks',
    stepIndex: 0,
    hasExamTrap: true,
    renderIcon: (animated) => <NistCsfRingIcon animated={animated} />,
  },
  {
    id: 'iso-27001',
    titleLead: 'ISO/IEC 27001',
    titleTail: 'ISMS Standard',
    description:
      'International standard for establishing, implementing, maintaining, and certifying an Information Security Management System (ISMS).',
    conceptId: '5-4-pci-dss-contractual',
    stepIndex: 2,
    renderIcon: () => <IsoGlobeAwardIcon />,
  },
  {
    id: 'cis-controls',
    titleLead: 'CIS CONTROLS',
    titleTail: 'IG1/IG2/IG3',
    tag: 'v8',
    description:
      '18 prioritized cybersecurity controls organized across Implementation Groups IG1 (essential hygiene), IG2, and IG3 for rapid cyber defense.',
    conceptId: '5-4-security-frameworks',
    stepIndex: 2,
    hasExamTrap: true,
    renderIcon: () => <CisPrioritizedListIcon />,
  },
  {
    id: 'nist-800-53',
    titleLead: 'NIST SP 800-53',
    titleTail: 'Federal Controls',
    tag: 'FISMA MANDATORY',
    description:
      'Comprehensive catalog of security and privacy controls legally required for US federal systems under FISMA and widely adopted by industry.',
    conceptId: '5-4-security-frameworks',
    stepIndex: 1,
    hasExamTrap: true,
    renderIcon: () => <Nist80053DocGearIcon />,
  },
];

const PRIVACY_BULLETS = [
  {
    label: 'PII vs. PHI:',
    text: 'Personally Identifiable Info vs. Protected Health Information (strict medical rules & felony tiers)',
    conceptId: '5-4-consequences-due-care',
    stepIndex: 0,
  },
  {
    label: 'Data Sovereignty:',
    text: 'Data must comply with the legal jurisdiction of the nation where collected/stored (Owner / Controller / Processor)',
    conceptId: '5-4-privacy-statutes',
    stepIndex: 2,
  },
  {
    label: 'Cross-Border Transfers:',
    text: 'Regulations governing data movement across international borders & NDA-protected data sharing',
    conceptId: '5-4-privacy-statutes',
    stepIndex: 3,
  },
  {
    label: 'Retention & Destruction:',
    text: 'Enforced data lifecycles, archival timelines, Due Care (internal) vs. Due Diligence (3rd-party) & secure disposal',
    conceptId: '5-4-consequences-due-care',
    stepIndex: 3,
  },
] as const;

const HARDENING_BULLETS = [
  {
    label: 'CIS Benchmarks:',
    text: 'Consensus-based, secure configuration standards for OS, clouds, network devices',
    conceptId: '5-4-security-frameworks',
    stepIndex: 3,
  },
  {
    label: 'DoD STIGs:',
    text: 'Defense Information Systems Agency Security Technical Implementation Guides for military hardening',
    conceptId: '5-4-security-frameworks',
    stepIndex: 3,
  },
  {
    label: 'Vendor-Specific Guides:',
    text: 'Manufacturer best practices (Microsoft, Cisco, AWS, Red Hat) for system hardening',
    conceptId: '5-4-security-frameworks',
    stepIndex: 3,
  },
  {
    label: 'Baseline Auditing:',
    text: 'Continuous compliance verification & automated monitoring against known-secure state baselines',
    conceptId: '5-4-compliance-cco',
    stepIndex: 3,
  },
] as const;

/* ============================================================================
   MAIN VECTOR STAGE COMPONENT
   ============================================================================ */

export const Objective54VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [dividerHeight, setDividerHeight] = useState<number>(560);

  const measureDivider = () => {
    const grid = gridRef.current;
    if (!grid || window.innerWidth < 1024) {
      setDividerHeight(0);
      return;
    }
    const h = Math.max(420, Math.round(grid.getBoundingClientRect().height));
    setDividerHeight(h);
  };

  useLayoutEffect(() => {
    measureDivider();
    const ro = new ResizeObserver(() => measureDivider());
    if (gridRef.current) ro.observe(gridRef.current);
    window.addEventListener('resize', measureDivider);
    const t = setTimeout(measureDivider, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureDivider);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => measureDivider());
  }, []);

  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      // 1. Center dashed divider live pulses (verified path + zero stray (0,0) orbs)
      const dividerPath = root.querySelector('#comp54-center-divider');
      if (dividerPath instanceof SVGPathElement) {
        const dAttr = dividerPath.getAttribute('d')?.trim();
        const rect = dividerPath.getBoundingClientRect();
        const isVisible = rect.width > 0 || rect.height > 0;

        if (dAttr && isVisible && dividerPath.getTotalLength() > 0) {
          const packets: Array<{ selector: string; duration: number; offset: number }> = [
            { selector: '.comp54-div-pkt-blue', duration: 4.4, offset: 0.12 },
            { selector: '.comp54-div-pkt-teal', duration: 4.4, offset: 0.62 },
          ];

          packets.forEach(({ selector, duration, offset }) => {
            const el = root.querySelector(selector);
            if (!el) return;
            const tween = gsap.to(el, {
              duration,
              repeat: -1,
              ease: 'none',
              motionPath: {
                path: dividerPath,
                align: dividerPath,
                alignOrigin: [0.5, 0.5],
              },
            });
            tween.progress(offset);
            gsap.set(el, { opacity: 1 });
          });
        }
      }

      // 2. Subtle continuous NIST CSF 2.0 6-function wheel rotation
      const csfRing = root.querySelector('.csf54-ring-spin');
      if (csfRing) {
        gsap.to(csfRing, {
          rotation: 360,
          duration: 28,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled, dividerHeight], revertOnUpdate: true },
  );

  const dividerPathD = dividerHeight > 40 ? `M 14 10 L 14 ${dividerHeight - 10}` : '';

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-12"
    >
      {/* 2-Column Split with Animated Dashed Vertical Center Divider matching 5.4 JPG */}
      <div
        ref={gridRef}
        className="relative grid grid-cols-1 lg:grid-cols-[1fr_28px_1fr] gap-4 lg:gap-0 items-stretch"
      >
        {/* ================================================================
            LEFT PANEL: MANDATORY LEGAL REGULATIONS + PRIVACY GOVERNANCE
           ================================================================ */}
        <section className="relative z-10 rounded-[14px] border border-[#CBD7E6] bg-[#E9EFF6] shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-hidden">
          {/* Royal Blue Header */}
          <div className="bg-gradient-to-r from-[#175EB3] via-[#1E6AC3] to-[#1A62B8] px-4 py-3 flex items-center justify-between gap-3 text-white shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <GavelHeaderIcon />
              <div className="min-w-0">
                <h2 className="text-[15.5px] sm:text-[17px] font-extrabold tracking-[0.025em] uppercase leading-tight">
                  MANDATORY LEGAL REGULATIONS
                </h2>
                <p className="text-[11.5px] sm:text-[12px] text-blue-50/95 font-medium leading-snug mt-0.5">
                  Legally binding laws enforced by government bodies with strict penalties &amp; fines.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectConcept(byId('5-4-compliance-cco'), 0)}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-[10.5px] font-bold text-white transition-colors cursor-pointer shrink-0"
              title="Open CCO Governance & Reporting deep-dive"
            >
              <span>CCO Governance →</span>
            </button>
          </div>

          {/* 5 Crisp White Horizontal Regulation Cards */}
          <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
            {MANDATORY_CARDS.map((card) => {
              const mastered = masteredIds.includes(card.conceptId);
              const isPci = Boolean(card.isPciTrap);

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  whileHover={{ y: -1.5, scale: 1.006 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId(card.conceptId), card.stepIndex)}
                  className={`group relative w-full text-left rounded-[10px] px-3 py-2 shadow-[0_2px_7px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_16px_rgba(30,100,181,0.14)] transition-all flex items-center justify-between gap-2.5 cursor-pointer border ${
                    isPci
                      ? 'bg-[#FFFDF5] border-[#F59E0B] ring-1 ring-amber-300/80 hover:border-[#D97706]'
                      : 'bg-white border-[#CBD7E6] hover:border-[#2563EB]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="shrink-0 flex items-center justify-center">
                      {card.renderIcon()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[13.5px] font-extrabold text-[#111C2D] leading-tight">
                          {card.titleLead} • {card.titleTail}
                        </span>
                        {isPci && (
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9.5px] font-black tracking-[0.03em] shadow-xs"
                            title="CRITICAL SY0-701 EXAM TRAP: PCI DSS is a contractual industry standard, NOT a government law!"
                          >
                            <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
                            <span>INDUSTRY STANDARD ≠ LAW</span>
                          </span>
                        )}
                        {isPci && showExamTraps && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-amber-100 border border-amber-400 text-amber-900 text-[9px] font-extrabold uppercase">
                            TRAP
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-[11.4px] text-[#334155] leading-[1.35] mt-0.5">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {mastered && (
                      <span
                        className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                        title="Concept mastered"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isPci ? 'text-amber-600' : 'text-[#1E64B5] opacity-75 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Bottom Orange-Accent Card: PRIVACY LAWS & DATA GOVERNANCE */}
          <div className="border-t-[5px] border-[#E86919] bg-white px-4 py-3 shrink-0">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <button
                type="button"
                onClick={() => onSelectConcept(byId('5-4-privacy-statutes'), 0)}
                className="text-[12.5px] font-extrabold tracking-[0.03em] uppercase text-[#C9520E] hover:text-[#9A3412] transition-colors cursor-pointer text-left"
              >
                PRIVACY LAWS &amp; DATA GOVERNANCE
              </button>
              <div className="flex items-center gap-1.5">
                {showExamTraps && (
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId('5-4-consequences-due-care'), 3)}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold shadow-xs hover:bg-amber-600 transition-colors cursor-pointer"
                    title="Due Care (internal) vs. Due Diligence (3rd-party) & Uber $148M breach trap"
                  >
                    <AlertTriangle className="w-2.5 h-2.5" />
                    <span>DUE CARE TRAP</span>
                  </button>
                )}
                {masteredIds.includes('5-4-consequences-due-care') && (
                  <span
                    className="w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center"
                    title="Concept mastered"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                  </span>
                )}
              </div>
            </div>

            <ul className="space-y-1">
              {PRIVACY_BULLETS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId(item.conceptId), item.stepIndex)}
                    className="group w-full text-left flex items-start gap-2 rounded-md px-1 -mx-1 py-0.5 hover:bg-orange-50/80 transition-colors cursor-pointer"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E86919] mt-[5.5px] shrink-0" />
                    <span className="text-[11px] sm:text-[11.4px] text-[#1E293B] leading-[1.35]">
                      <strong className="font-bold text-[#0F172A] group-hover:text-[#C2410C] transition-colors">
                        {item.label}
                      </strong>{' '}
                      {item.text}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================================================================
            ANIMATED DASHED VERTICAL CENTER DIVIDER (DESKTOP)
           ================================================================ */}
        <div
          className="hidden lg:flex items-center justify-center relative z-0 select-none pointer-events-none"
          aria-hidden="true"
        >
          {dividerHeight > 40 && (
            <svg
              width={28}
              height={dividerHeight}
              viewBox={`0 0 28 ${dividerHeight}`}
              className="w-[28px] h-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="comp54DividerGrad"
                  x1="14"
                  y1="10"
                  x2="14"
                  y2={dividerHeight - 10}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1E64B5" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#0E8A86" stopOpacity="0.65" />
                </linearGradient>
                <filter id="comp54PktGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                id="comp54-center-divider"
                d={dividerPathD}
                stroke="url(#comp54DividerGrad)"
                strokeWidth="2.2"
                strokeDasharray="6 6"
                strokeLinecap="round"
                fill="none"
              />

              {animationsEnabled && (
                <>
                  <circle
                    className="comp54-div-pkt-blue"
                    r="3.8"
                    fill="#2563EB"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    opacity={0}
                    filter="url(#comp54PktGlow)"
                  />
                  <circle
                    className="comp54-div-pkt-teal"
                    r="3.8"
                    fill="#0E8A86"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    opacity={0}
                    filter="url(#comp54PktGlow)"
                  />
                </>
              )}
            </svg>
          )}
        </div>

        {/* ================================================================
            RIGHT PANEL: VOLUNTARY FRAMEWORKS & HARDENING BASELINES
           ================================================================ */}
        <section className="relative z-10 rounded-[14px] border border-[#C6DADE] bg-[#E7F1F2] shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-hidden">
          {/* Deep Teal Header */}
          <div className="bg-gradient-to-r from-[#0C837C] via-[#10938B] to-[#0B7D77] px-4 py-3 flex items-center justify-between gap-3 text-white shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <BlueprintGearHeaderIcon />
              <div className="min-w-0">
                <h2 className="text-[15.5px] sm:text-[17px] font-extrabold tracking-[0.025em] uppercase leading-tight">
                  VOLUNTARY FRAMEWORKS &amp; BENCHMARKS
                </h2>
                <p className="text-[11.5px] sm:text-[12px] text-teal-50/95 font-medium leading-snug mt-0.5">
                  Best practices, structural models, and guides adopted to mature organizational security.
                </p>
              </div>
            </div>
            {masteredIds.includes('5-4-security-frameworks') && (
              <span
                className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white/80 shrink-0"
                title="Frameworks mastered"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* 4 Crisp White Horizontal Framework Cards */}
          <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2.5">
            {FRAMEWORK_CARDS.map((card) => {
              const mastered = masteredIds.includes(card.conceptId);

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  whileHover={{ y: -1.5, scale: 1.006 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId(card.conceptId), card.stepIndex)}
                  className="group relative w-full text-left rounded-[10px] bg-white border border-[#C5DADB] hover:border-[#0E8A86] px-3.5 py-2.5 shadow-[0_2px_7px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_16px_rgba(14,138,134,0.14)] transition-all flex items-center justify-between gap-2.5 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="shrink-0 flex items-center justify-center">
                      {card.renderIcon(animationsEnabled)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[13.5px] font-extrabold text-[#111C2D] leading-tight">
                          {card.titleLead} • {card.titleTail}
                        </span>
                        {card.tag && (
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-[0.03em] border ${
                              card.id === 'nist-800-53'
                                ? 'bg-blue-50 border-blue-200 text-[#1D5FBF]'
                                : 'bg-teal-50 border-teal-200 text-[#0B7A75]'
                            }`}
                          >
                            {card.tag}
                          </span>
                        )}
                        {showExamTraps && card.hasExamTrap && (
                          <span
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold shadow-xs"
                            title="Updated SY0-701 exam accuracy fix"
                          >
                            <AlertTriangle className="w-2.5 h-2.5" />
                            <span>TRAP</span>
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-[11.4px] text-[#334155] leading-[1.38] mt-0.5">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {mastered && (
                      <span
                        className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                        title="Concept mastered"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-[#0E8A86] opacity-75 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Bottom Purple-Accent Card: HARDENING BASELINES & BENCHMARKS */}
          <div className="border-t-[5px] border-[#8236A5] bg-white px-4 py-3 shrink-0">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <button
                type="button"
                onClick={() => onSelectConcept(byId('5-4-security-frameworks'), 3)}
                className="text-[12.5px] font-extrabold tracking-[0.03em] uppercase text-[#752B98] hover:text-[#581C87] transition-colors cursor-pointer text-left"
              >
                HARDENING BASELINES &amp; BENCHMARKS
              </button>
              {masteredIds.includes('5-4-compliance-cco') && (
                <span
                  className="w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center"
                  title="Compliance auditing mastered"
                >
                  <CheckCircle2 className="w-3 h-3" />
                </span>
              )}
            </div>

            <ul className="space-y-1">
              {HARDENING_BULLETS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId(item.conceptId), item.stepIndex)}
                    className="group w-full text-left flex items-start gap-2 rounded-md px-1 -mx-1 py-0.5 hover:bg-purple-50/80 transition-colors cursor-pointer"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8236A5] mt-[5.5px] shrink-0" />
                    <span className="text-[11px] sm:text-[11.4px] text-[#1E293B] leading-[1.35]">
                      <strong className="font-bold text-[#0F172A] group-hover:text-[#6B21A8] transition-colors">
                        {item.label}
                      </strong>{' '}
                      {item.text}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

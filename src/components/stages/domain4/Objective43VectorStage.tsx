import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_4_3 } from '../../../data/objectives/domain4/obj_4_3';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_4_3.concepts.find((c) => c.id === id) ?? OBJ_4_3.concepts[0];

type CvssKey = 'low' | 'med' | 'high' | 'crit';

const CVSS_BANDS: Record<
  CvssKey,
  { label: string; shortLabel: string; range: string; hex: string; angle: number; note: string }
> = {
  low: {
    label: 'Low',
    shortLabel: 'Low (0.1–3.9)',
    range: '0.1–3.9',
    hex: '#5CB85C',
    angle: -64,
    note: 'Low/Info findings are valid observations — NEVER classify them as False Positives.',
  },
  med: {
    label: 'Med',
    shortLabel: 'Med (4.0–6.9)',
    range: '4.0–6.9',
    hex: '#EAB308',
    angle: -20,
    note: 'Weight with Exposure Factor (EF %) and asset criticality (public web vs. isolated lab).',
  },
  high: {
    label: 'High',
    shortLabel: 'High (7.0–8.9)',
    range: '7.0–8.9',
    hex: '#F08020',
    angle: 22,
    note: 'Escalate ahead of theoretical scores if actively exploited on the CISA KEV Catalog.',
  },
  crit: {
    label: 'Critical',
    shortLabel: 'Critical (9.0–10)',
    range: '9.0–10',
    hex: '#D93829',
    angle: 64,
    note: 'Trigger Out-of-Band emergency patching or WAF/IPS virtual patching immediately.',
  },
};

/* ============================================================================
 * Mathematical Ring Arrow Path Generator (360×360 viewBox, Center 180, 180)
 * ========================================================================== */
const toRad = (deg: number) => (deg * Math.PI) / 180;
const polar = (cx: number, cy: number, r: number, deg: number) => ({
  x: +(cx + r * Math.cos(toRad(deg))).toFixed(2),
  y: +(cy + r * Math.sin(toRad(deg))).toFixed(2),
});

function buildRingArrowPath(
  startDeg: number,
  headBaseDeg: number,
  tipDeg: number,
  rIn = 104,
  rOut = 132,
  rWingIn = 92,
  rWingOut = 144,
): string {
  const cx = 180;
  const cy = 180;
  const rMid = (rIn + rOut) / 2;

  const pOuterStart = polar(cx, cy, rOut, startDeg);
  const pOuterNeck = polar(cx, cy, rOut, headBaseDeg);
  const pOuterWing = polar(cx, cy, rWingOut, headBaseDeg - 2);
  const pTip = polar(cx, cy, rMid, tipDeg);
  const pInnerWing = polar(cx, cy, rWingIn, headBaseDeg - 2);
  const pInnerNeck = polar(cx, cy, rIn, headBaseDeg);
  const pInnerStart = polar(cx, cy, rIn, startDeg);
  const pTailNotch = polar(cx, cy, rMid, startDeg + 5.5);

  return [
    `M ${pOuterStart.x} ${pOuterStart.y}`,
    `A ${rOut} ${rOut} 0 0 1 ${pOuterNeck.x} ${pOuterNeck.y}`,
    `L ${pOuterWing.x} ${pOuterWing.y}`,
    `L ${pTip.x} ${pTip.y}`,
    `L ${pInnerWing.x} ${pInnerWing.y}`,
    `L ${pInnerNeck.x} ${pInnerNeck.y}`,
    `A ${rIn} ${rIn} 0 0 0 ${pInnerStart.x} ${pInnerStart.y}`,
    `L ${pTailNotch.x} ${pTailNotch.y}`,
    'Z',
  ].join(' ');
}

const BLUE_ARC_D = buildRingArrowPath(185, 253, 269);
const TEAL_ARC_D = buildRingArrowPath(275, 343, 359);
const ORANGE_ARC_D = buildRingArrowPath(5, 73, 89);
const PURPLE_ARC_D = buildRingArrowPath(95, 163, 179);

/* Medallion Centers at 225°, 315°, 45°, 135° on r=118 inside 360×360 */
const MEDALLION_NW = polar(180, 180, 118, 225); // (96.56, 96.56)
const MEDALLION_NE = polar(180, 180, 118, 315); // (263.44, 96.56)
const MEDALLION_SE = polar(180, 180, 118, 45); // (263.44, 263.44)
const MEDALLION_SW = polar(180, 180, 118, 135); // (96.56, 263.44)

/* ============================================================================
 * Studio Duotone Icons — Matched 1:1 to 4.3-Vulnerability-Management.jpg
 * ========================================================================== */

/* --- Phase 01 (Blue) Right-Side Icons --- */
const ServerScanIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="4" width="21" height="8" rx="2" fill="#93C5FD" stroke="#1E3A5F" strokeWidth="1.7" />
    <circle cx="8" cy="8" r="1.3" fill="#1E3A5F" />
    <path d="M12.5 8H21" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="4" y="14.5" width="21" height="8" rx="2" fill="#60A5FA" stroke="#1E3A5F" strokeWidth="1.7" />
    <circle cx="8" cy="18.5" r="1.3" fill="#1E3A5F" />
    <path d="M12.5 18.5H20" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="4" y="25" width="21" height="8" rx="2" fill="#DBEAFE" stroke="#1E3A5F" strokeWidth="1.7" />
    <circle cx="8" cy="29" r="1.3" fill="#1E3A5F" />
    <path d="M12.5 29H18" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="28" cy="25" r="7" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="1.9" />
    <circle cx="28" cy="25" r="4" fill="#BFDBFE" />
    <path d="M33.2 30.2L38 35" stroke="#1E3A5F" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const CodeScanIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="5" width="27" height="22" rx="3" fill="#EFF6FF" stroke="#1E3A5F" strokeWidth="1.7" />
    <path d="M4 11H31" stroke="#1E3A5F" strokeWidth="1.5" />
    <circle cx="7.5" cy="8" r="1" fill="#2563EB" />
    <circle cx="11" cy="8" r="1" fill="#60A5FA" />
    <path d="M11 16.5L8.2 19L11 21.5" stroke="#1E3A5F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19 16.5L21.8 19L19 21.5" stroke="#1E3A5F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 15.5L14 22.5" stroke="#2563EB" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="28.5" cy="25.5" r="6.5" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="1.9" />
    <circle cx="28.5" cy="25.5" r="3.6" fill="#93C5FD" />
    <path d="M33.3 30.3L38 35" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const ThreatIntelFeedIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Broadcast arcs */}
    <path d="M12.5 8.5C9.5 11.2 9.5 16.3 12.5 19" stroke="#2563EB" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M9 5.8C4.8 10 4.8 17.5 9 21.7" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M29.5 8.5C32.5 11.2 32.5 16.3 29.5 19" stroke="#2563EB" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M33 5.8C37.2 10 37.2 17.5 33 21.7" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
    {/* Center analyst node */}
    <circle cx="21" cy="11.5" r="3.8" fill="#93C5FD" stroke="#1E3A5F" strokeWidth="1.7" />
    <path d="M15.5 20.5C15.5 17.8 17.9 16 21 16C24.1 16 26.5 17.8 26.5 20.5" fill="#DBEAFE" stroke="#1E3A5F" strokeWidth="1.7" strokeLinecap="round" />
    {/* Subordinate terminal nodes */}
    <path d="M21 21V26M10 26H32M10 26V30M21 26V30M32 26V30" stroke="#1E3A5F" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="6.5" y="30" width="7" height="5.5" rx="1.2" fill="#BFDBFE" stroke="#1E3A5F" strokeWidth="1.5" />
    <rect x="17.5" y="30" width="7" height="5.5" rx="1.2" fill="#60A5FA" stroke="#1E3A5F" strokeWidth="1.5" />
    <rect x="28.5" y="30" width="7" height="5.5" rx="1.2" fill="#BFDBFE" stroke="#1E3A5F" strokeWidth="1.5" />
  </svg>
);

const BugBountyIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Target shield */}
    <path
      d="M21 4L33 8.5V19C33 27 27.8 32.8 21 35.5C14.2 32.8 9 27 9 19V8.5L21 4Z"
      fill="#DBEAFE"
      stroke="#1E3A5F"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Bug body */}
    <ellipse cx="21" cy="21" rx="5" ry="6.2" fill="#2563EB" stroke="#1E3A5F" strokeWidth="1.6" />
    <circle cx="21" cy="13.5" r="2.7" fill="#60A5FA" stroke="#1E3A5F" strokeWidth="1.5" />
    <path d="M16 18H12.5M15.8 22H12M16.5 25.5H13.5M26 18H29.5M26.2 22H30M25.5 25.5H28.5" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18.5 11.2L16.8 9.2M23.5 11.2L25.2 9.2" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* --- Phase 02 (Teal) Right-Side Icons --- */
const MiniCvssGaugeIcon: React.FC<{ angle: number }> = ({ angle }) => (
  <svg viewBox="0 0 44 38" className="w-10 h-8 shrink-0" fill="none" aria-hidden="true">
    <path d="M6 25 A 16 16 0 0 1 13.5 11.5" stroke="#5CB85C" strokeWidth="4.8" strokeLinecap="round" />
    <path d="M15 10.6 A 16 16 0 0 1 22 9" stroke="#EAB308" strokeWidth="4.8" />
    <path d="M23.5 9.1 A 16 16 0 0 1 30.8 11.8" stroke="#F08020" strokeWidth="4.8" />
    <path d="M32 13 A 16 16 0 0 1 38 25" stroke="#D93829" strokeWidth="4.8" strokeLinecap="round" />
    <g
      style={{
        transform: `rotate(${angle}deg)`,
        transformOrigin: '22px 25px',
        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <line x1="22" y1="25" x2="22" y2="11.5" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
    </g>
    <circle cx="22" cy="25" r="2.8" fill="#1E293B" />
    <text x="22" y="35.5" textAnchor="middle" fill="#1E293B" fontSize="8.5" fontWeight="800" fontFamily="Inter, sans-serif">
      0–10
    </text>
  </svg>
);

const CveTagIcon: React.FC = () => (
  <svg viewBox="0 0 44 32" className="w-10 h-7 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M11 6H38C39.6 6 41 7.4 41 9V23C41 24.6 39.6 26 38 26H11L3.5 16L11 6Z"
      fill="#FCD34D"
      stroke="#1E293B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="16" r="2.1" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
    <text x="26.5" y="19.5" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
      CVE
    </text>
  </svg>
);

const CriticalityFilterIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="5" width="22" height="27" rx="2.5" fill="#F0FDFA" stroke="#1E3A5F" strokeWidth="1.7" />
    <path d="M8.5 12L10.3 13.8L13.5 10.6M16 12.2H22" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8.5 18.5L10.3 20.3L13.5 17.1M16 18.7H22" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="8.5" y="24" width="4" height="4" rx="0.8" stroke="#1E3A5F" strokeWidth="1.5" />
    <path d="M16 26H21" stroke="#64748B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Teal funnel overlay */}
    <path
      d="M21 18H38L31.5 26.2V34.5L27.5 32.5V26.2L21 18Z"
      fill="#5EEAD4"
      stroke="#1E3A5F"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const KevCatalogIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M21 4.5L34 9V19.5C34 27.6 28.4 33.4 21 36C13.6 33.4 8 27.6 8 19.5V9L21 4.5Z"
      fill="#CCFBF1"
      stroke="#0F766E"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M21 12.5V21.5" stroke="#D93829" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="21" cy="26.8" r="1.9" fill="#D93829" />
  </svg>
);

/* --- Phase 03 (Orange) Right-Side Icons --- */
const PatchGearsIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="17" cy="16" r="8.5" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.7" />
    <path d="M17 5V7.5M17 24.5V27M6 16H8.5M25.5 16H28M9.2 8.2L11 10M23 22L24.8 23.8M24.8 8.2L23 10M11 22L9.2 23.8" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="17" cy="16" r="3.4" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="1.6" />
    <circle cx="29" cy="28" r="6" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.7" />
    <path d="M29 20.2V22M29 34V35.8M21.2 28H23M35 28H36.8M23.6 22.6L25 24M33 32L34.4 33.4M34.4 22.6L33 24M25 32L23.6 33.4" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
    <circle cx="29" cy="28" r="2.2" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="1.4" />
  </svg>
);

const VirtualPatchFirewallIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M16 5L27 9V19C27 26.2 22.3 31.3 16 33.8C9.7 31.3 5 26.2 5 19V9L16 5Z"
      fill="#FB923C"
      stroke="#7C2D12"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M16 9L23.5 11.7V18.8C23.5 24 20.3 27.8 16 29.8V9Z" fill="#FED7AA" />
    {/* Brick firewall overlay */}
    <rect x="19" y="18" width="18" height="15" rx="1.8" fill="#FFEDD5" stroke="#7C2D12" strokeWidth="1.7" />
    <path d="M19 23H37M19 28H37M25 18V23M31 23V28M25 28V33" stroke="#C2410C" strokeWidth="1.5" />
  </svg>
);

const SegmentTreeIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="16" y="5" width="10" height="8" rx="2" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.7" />
    <path d="M21 13V21M9 21H33M9 21V26M21 21V26M33 21V26" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="4.5" y="26" width="9" height="8" rx="1.8" fill="#FED7AA" stroke="#7C2D12" strokeWidth="1.7" />
    <rect x="16.5" y="26" width="9" height="8" rx="1.8" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.7" />
    <rect x="28.5" y="26" width="9" height="8" rx="1.8" fill="#FED7AA" stroke="#7C2D12" strokeWidth="1.7" />
  </svg>
);

const RiskExemptionIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="5" width="22" height="28" rx="2.5" fill="#FFF7ED" stroke="#7C2D12" strokeWidth="1.7" />
    <path d="M10.5 12H23.5M10.5 17.5H21.5M10.5 23H17.5" stroke="#EA580C" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="29" cy="27" r="7" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.7" />
    <path d="M26 27.2L28.2 29.4L32.4 25" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* --- Phase 04 (Purple) Right-Side Icons --- */
const RescanClipboardIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="7" width="22" height="27" rx="3" fill="#F3E8FF" stroke="#4C1D95" strokeWidth="1.7" />
    <rect x="12" y="4" width="10" height="5" rx="1.5" fill="#9333EA" stroke="#4C1D95" strokeWidth="1.5" />
    <path d="M10 15L11.8 16.8L14.5 13.8M17 15.5H23" stroke="#6B21A8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 21.5L11.8 23.3L14.5 20.3M17 22H23" stroke="#6B21A8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 27.5H19" stroke="#A855F7" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="29.5" cy="28" r="6.8" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M26.5 28.2L28.7 30.4L32.8 26" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AuditVerifyIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M18 5L30 9.5V19.5C30 27.2 24.8 32.8 18 35.2C11.2 32.8 6 27.2 6 19.5V9.5L18 5Z"
      fill="#EDE9FE"
      stroke="#4C1D95"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="26" cy="24" r="6.8" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="1.8" />
    <path d="M23.2 24.2L25.2 26.2L29.2 22" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M31 29L36 34" stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const MttrStopwatchIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="16.5" cy="21" r="10.5" fill="#F3E8FF" stroke="#4C1D95" strokeWidth="1.8" />
    <path d="M13.5 7.5H19.5M16.5 7.5V10.5M24 12.5L26 10.5" stroke="#4C1D95" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M16.5 14.5V21L21 23.5" stroke="#7D3FA0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Rising mini bar chart */}
    <rect x="23" y="28" width="3.5" height="7" rx="0.8" fill="#C084FC" stroke="#4C1D95" strokeWidth="1.2" />
    <rect x="28" y="24" width="3.5" height="11" rx="0.8" fill="#A855F7" stroke="#4C1D95" strokeWidth="1.2" />
    <rect x="33" y="19" width="3.5" height="16" rx="0.8" fill="#7D3FA0" stroke="#4C1D95" strokeWidth="1.2" />
  </svg>
);

const FeedbackLoopArrowIcon: React.FC = () => (
  <svg viewBox="0 0 42 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M11 29H25C30 29 34 25 34 20C34 15 30 11 25 11H14"
      stroke="#7D3FA0"
      strokeWidth="4.6"
      strokeLinecap="round"
    />
    <path
      d="M11 29H25C30 29 34 25 34 20C34 15 30 11 25 11H14"
      stroke="#C084FC"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M17.5 5.8L9.5 11L17.5 16.2V5.8Z"
      fill="#7D3FA0"
      stroke="#4C1D95"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

interface LeaderLine {
  id: string;
  d: string;
  color: string;
  dotFill: string;
  anchorX: number;
  anchorY: number;
  offset: number;
}

interface LeaderOverlay {
  width: number;
  height: number;
  lines: LeaderLine[];
}

export const Objective43VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringBoxRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLElement>(null);
  const p2Ref = useRef<HTMLElement>(null);
  const p3Ref = useRef<HTMLElement>(null);
  const p4Ref = useRef<HTMLElement>(null);

  const [scanAuth, setScanAuth] = useState<'cred' | 'noncred'>('cred');
  const [scanLoc, setScanLoc] = useState<'internal' | 'external'>('internal');
  const [cvssBand, setCvssBand] = useState<CvssKey>('crit');

  const [leaders, setLeaders] = useState<LeaderOverlay>({ width: 0, height: 0, lines: [] });

  const recomputeLeaders = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setLeaders({ width: 0, height: 0, lines: [] });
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
        w: r.width,
        h: r.height,
      };
    };

    const ring = rel(ringBoxRef.current);
    const p1 = rel(p1Ref.current);
    const p2 = rel(p2Ref.current);
    const p3 = rel(p3Ref.current);
    const p4 = rel(p4Ref.current);

    if (!ring || !p1 || !p2 || !p3 || !p4 || ring.w === 0) return;

    // Exact DOM coordinates of the 4 circular medallions on the 360×360 ring SVG
    const nw = {
      x: ring.left + (MEDALLION_NW.x / 360) * ring.w,
      y: ring.top + (MEDALLION_NW.y / 360) * ring.h,
    };
    const ne = {
      x: ring.left + (MEDALLION_NE.x / 360) * ring.w,
      y: ring.top + (MEDALLION_NE.y / 360) * ring.h,
    };
    const se = {
      x: ring.left + (MEDALLION_SE.x / 360) * ring.w,
      y: ring.top + (MEDALLION_SE.y / 360) * ring.h,
    };
    const sw = {
      x: ring.left + (MEDALLION_SW.x / 360) * ring.w,
      y: ring.top + (MEDALLION_SW.y / 360) * ring.h,
    };

    // Match 4.3-Vulnerability-Management.jpg angled leader geometry:
    // Top cards dock near upper header; bottom cards dock near lower side corner
    const p1Anchor = { x: p1.right, y: p1.top + 22 };
    const p1ElbowX = p1Anchor.x + Math.max(18, (nw.x - p1Anchor.x) * 0.34);

    const p2Anchor = { x: p2.left, y: p2.top + 22 };
    const p2ElbowX = p2Anchor.x - Math.max(18, (p2Anchor.x - ne.x) * 0.34);

    const p3Anchor = { x: p3.left, y: p3.bottom - 42 };
    const p3ElbowX = p3Anchor.x - Math.max(18, (p3Anchor.x - se.x) * 0.34);

    const p4Anchor = { x: p4.right, y: p4.bottom - 42 };
    const p4ElbowX = p4Anchor.x + Math.max(18, (sw.x - p4Anchor.x) * 0.34);

    setLeaders({
      width: sRect.width,
      height: sRect.height,
      lines: [
        {
          id: 'leader-43-1',
          d: `M ${p1Anchor.x} ${p1Anchor.y} L ${p1ElbowX} ${p1Anchor.y} L ${nw.x} ${nw.y}`,
          color: '#1E64B5',
          dotFill: '#60A5FA',
          anchorX: p1Anchor.x,
          anchorY: p1Anchor.y,
          offset: 0.12,
        },
        {
          id: 'leader-43-2',
          d: `M ${ne.x} ${ne.y} L ${p2ElbowX} ${p2Anchor.y} L ${p2Anchor.x} ${p2Anchor.y}`,
          color: '#0E8A86',
          dotFill: '#2DD4BF',
          anchorX: p2Anchor.x,
          anchorY: p2Anchor.y,
          offset: 0.37,
        },
        {
          id: 'leader-43-3',
          d: `M ${se.x} ${se.y} L ${p3ElbowX} ${p3Anchor.y} L ${p3Anchor.x} ${p3Anchor.y}`,
          color: '#DF6B27',
          dotFill: '#FB923C',
          anchorX: p3Anchor.x,
          anchorY: p3Anchor.y,
          offset: 0.62,
        },
        {
          id: 'leader-43-4',
          d: `M ${sw.x} ${sw.y} L ${p4ElbowX} ${p4Anchor.y} L ${p4Anchor.x} ${p4Anchor.y}`,
          color: '#7D3FA0',
          dotFill: '#C084FC',
          anchorX: p4Anchor.x,
          anchorY: p4Anchor.y,
          offset: 0.87,
        },
      ],
    });
  };

  useLayoutEffect(() => {
    recomputeLeaders();
    const ro = new ResizeObserver(() => recomputeLeaders());
    [stageRef.current, ringBoxRef.current, p1Ref.current, p2Ref.current, p3Ref.current, p4Ref.current].forEach(
      (el) => {
        if (el) ro.observe(el);
      },
    );
    window.addEventListener('resize', recomputeLeaders);
    const t = setTimeout(recomputeLeaders, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeLeaders);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeLeaders());
  }, []);

  useGSAP(
    () => {
      if (!animationsEnabled || !stageRef.current) return;

      // 1. Continuous Lifecycle Ring Orbiting Beacons (2 evenly spaced beacons, zero delay, aligned before reveal)
      const orbitPath = stageRef.current.querySelector<SVGPathElement>('#vm-ring-orbit-43');
      if (
        orbitPath &&
        orbitPath.getAttribute('d') &&
        orbitPath.getBoundingClientRect().width > 0
      ) {
        const orbitDots = stageRef.current.querySelectorAll<SVGCircleElement>('.vm-beacon-43');
        orbitDots.forEach((dot, idx) => {
          const offset = idx * 0.5;
          const tween = gsap.to(dot, {
            duration: 6.8,
            repeat: -1,
            ease: 'none',
            motionPath: {
              path: orbitPath,
              align: orbitPath,
              alignOrigin: [0.5, 0.5],
            },
          });
          tween.progress(offset);
          gsap.set(dot, { opacity: 1 });
        });
      }

      // 2. Smooth rotation on center Continuous Lifecycle icon
      const centerSpinner = stageRef.current.querySelector('.vm-center-spin-43');
      if (centerSpinner) {
        gsap.to(centerSpinner, {
          rotation: 360,
          duration: 16,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }

      // 3. Leader-line glowing energy packets (desktop only when overlay SVG is rendered and visible)
      if (leaders.width > 0 && leaders.lines.length > 0) {
        leaders.lines.forEach((line) => {
          const pathEl = stageRef.current?.querySelector<SVGPathElement>(`#${line.id}`);
          const dotEl = stageRef.current?.querySelector<SVGCircleElement>(`.packet-${line.id}`);
          if (
            pathEl &&
            dotEl &&
            pathEl.getAttribute('d') &&
            pathEl.getBoundingClientRect().width > 0
          ) {
            const tween = gsap.to(dotEl, {
              duration: 2.6,
              repeat: -1,
              ease: 'power1.inOut',
              motionPath: {
                path: pathEl,
                align: pathEl,
                alignOrigin: [0.5, 0.5],
              },
            });
            tween.progress(line.offset);
            gsap.set(dotEl, { opacity: 0.95 });
          }
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled, leaders], revertOnUpdate: true },
  );

  const renderCornerBadges = (conceptIds: string[], forceTrap = false) => {
    const anyMastered = conceptIds.some((id) => masteredIds.includes(id));
    const anyTrap = forceTrap || conceptIds.some((id) => byId(id).isExamTrap);
    if (!anyMastered && !(showExamTraps && anyTrap)) return null;

    return (
      <div className="absolute -top-2.5 right-3 flex items-center gap-1 z-30 pointer-events-none">
        {anyMastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
            title="Quiz mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showExamTraps && anyTrap && (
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

  const scanAxisNote =
    scanAuth === 'cred' && scanLoc === 'internal'
      ? 'Internal + Credentialed: deep local patch, registry & package check (lowest False Negatives).'
      : scanAuth === 'noncred' && scanLoc === 'internal'
        ? 'Internal + Non-Cred: valid SY0-701 combo modeling an unauthenticated insider on the LAN.'
        : scanAuth === 'cred' && scanLoc === 'external'
          ? 'External + Credentialed: authenticated remote cloud/perimeter configuration audit.'
          : 'External + Non-Cred: unauthenticated internet attacker view of exposed ports & banners.';

  const activeCvss = CVSS_BANDS[cvssBand];

  return (
    <div ref={stageRef} className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-12">
      {/* Dynamic DOM-Measured Angled Leader Lines (Layered z-10 behind z-20 cards & ring) */}
      {leaders.width > 0 && (
        <svg
          width={leaders.width}
          height={leaders.height}
          viewBox={`0 0 ${leaders.width} ${leaders.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="leaderPacketGlow43" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {leaders.lines.map((line) => (
            <g key={line.id}>
              <path
                d={line.d}
                stroke="#FFFFFF"
                strokeWidth="5.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.88"
              />
              <path
                id={line.id}
                d={line.d}
                stroke={line.color}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx={line.anchorX}
                cy={line.anchorY}
                r="3.2"
                fill={line.color}
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              {animationsEnabled && (
                <circle
                  className={`packet-${line.id}`}
                  r="3.8"
                  fill={line.dotFill}
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  opacity={0}
                  filter="url(#leaderPacketGlow43)"
                />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* 1:1 3-Column Stage Layout Matching 4.3-Vulnerability-Management.jpg */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(310px,368px)_minmax(0,1fr)] gap-4 lg:gap-5 items-center">
        {/* ================================================================
         * LEFT COLUMN: PHASE 01 • IDENTIFY (Blue) + PHASE 04 • VALIDATE (Purple)
         * ============================================================== */}
        <div className="flex flex-col gap-4">
          {/* PHASE 01 • IDENTIFY */}
          <section
            ref={p1Ref}
            className="relative rounded-[14px] border border-slate-200/90 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-visible"
          >
            {renderCornerBadges(['4.3-scanning-threat-intel', '4.3-pentest-bug-bounty'], true)}

            <div className="bg-gradient-to-r from-[#1956A8] to-[#2369C4] px-4 py-2 rounded-t-[13px] flex items-center justify-between text-white">
              <h2 className="text-[14px] font-extrabold tracking-[0.03em] uppercase">
                PHASE 01 • IDENTIFY
              </h2>
              <span className="text-[9.5px] font-mono-tech font-bold bg-white/15 px-2 py-0.5 rounded-full tracking-wide">
                DISCOVER
              </span>
            </div>

            <div className="px-3.5 py-2.5 flex flex-col divide-y divide-slate-100">
              {/* Item 1: Credentialed vs Non-Credentialed + Independent Axis Micro-Toggle */}
              <div className="pb-2">
                <motion.button
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-scanning-threat-intel'), 0)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1 hover:bg-[#EFF6FF]/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E64B5] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-snug transition-colors">
                        Credentialed vs. Non-Credentialed Scans
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">
                        Auth state ≠ network location (Internal/External independent)
                      </div>
                    </div>
                  </div>
                  <ServerScanIcon />
                </motion.button>

                {/* Sleek inline 2×2 Axis Explorer */}
                <div className="mt-1.5 ml-3.5 rounded-lg bg-[#F4F8FD] border border-blue-200/75 px-2 py-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="inline-flex rounded bg-white p-0.5 border border-blue-200/80">
                      {(['cred', 'noncred'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setScanAuth(mode)}
                          className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold transition-colors cursor-pointer ${
                            scanAuth === mode
                              ? 'bg-[#1E64B5] text-white'
                              : 'text-slate-600 hover:text-[#1E64B5]'
                          }`}
                        >
                          {mode === 'cred' ? 'Cred' : 'Non-Cred'}
                        </button>
                      ))}
                    </div>
                    <span className="text-[9.5px] font-bold text-slate-400">×</span>
                    <div className="inline-flex rounded bg-white p-0.5 border border-teal-200/80">
                      {(['internal', 'external'] as const).map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => setScanLoc(loc)}
                          className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold transition-colors cursor-pointer ${
                            scanLoc === loc
                              ? 'bg-[#0E8A86] text-white'
                              : 'text-slate-600 hover:text-[#0E8A86]'
                          }`}
                        >
                          {loc === 'internal' ? 'Internal' : 'External'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-600 leading-tight">{scanAxisNote}</p>
                </div>
              </div>

              {/* Item 2: SAST & DAST Code Testing */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('4.3-scanning-threat-intel'), 2)}
                className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1.5 hover:bg-[#EFF6FF]/70 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-2 min-w-0 flex-1">
                  <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E64B5] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-snug transition-colors">
                      SAST &amp; DAST Code Testing
                    </div>
                    <div className="text-[11px] text-slate-600 leading-tight">
                      Static &amp; dynamic app security · CERT BFF fuzzing
                    </div>
                  </div>
                </div>
                <CodeScanIcon />
              </motion.button>

              {/* Item 3: Threat Feeds & OSINT */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('4.3-scanning-threat-intel'), 3)}
                className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1.5 hover:bg-[#EFF6FF]/70 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-2 min-w-0 flex-1">
                  <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E64B5] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-snug transition-colors">
                      Threat Feeds &amp; OSINT
                    </div>
                    <div className="text-[11px] text-slate-600 leading-tight">
                      Commercial intel, CTA sharing &amp; Dark Web monitoring
                    </div>
                  </div>
                </div>
                <ThreatIntelFeedIcon />
              </motion.button>

              {/* Item 4: Pen Tests & Bug Bounties (VDP) */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('4.3-pentest-bug-bounty'), 0)}
                className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 pt-1.5 pb-0.5 hover:bg-[#EFF6FF]/70 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-2 min-w-0 flex-1">
                  <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#1E64B5] shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] leading-snug transition-colors">
                        Pen Tests (RoE) &amp; Bug Bounties
                      </span>
                      {masteredIds.includes('4.3-pentest-bug-bounty') && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-600 leading-tight">
                      NIST SP 800-115 · Pivoting · VDP &amp; Responsible Disclosure
                    </div>
                  </div>
                </div>
                <BugBountyIcon />
              </motion.button>
            </div>
          </section>

          {/* PHASE 04 • VALIDATE & REPORT */}
          <section
            ref={p4Ref}
            className="relative rounded-[14px] border border-slate-200/90 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-visible"
          >
            {renderCornerBadges(['4.3-validation-metrics-loop'])}

            <div className="bg-gradient-to-r from-[#6D3292] to-[#8645AD] px-4 py-2 rounded-t-[13px] flex items-center justify-between text-white">
              <h2 className="text-[14px] font-extrabold tracking-[0.03em] uppercase">
                PHASE 04 • VALIDATE &amp; REPORT
              </h2>
              <span className="text-[9.5px] font-mono-tech font-bold bg-white/15 px-2 py-0.5 rounded-full tracking-wide">
                VERIFY
              </span>
            </div>

            <div className="px-3.5 py-2 flex flex-col divide-y divide-slate-100">
              {[
                {
                  title: 'Rescanning & Verification',
                  sub: 'Confirm vulnerability is closed & services restarted',
                  icon: <RescanClipboardIcon />,
                  step: 0,
                },
                {
                  title: 'Independent Audits & Penetration Tests',
                  sub: 'Third-party verification of remediation & controls',
                  icon: <AuditVerifyIcon />,
                  step: 1,
                },
                {
                  title: 'Metrics Tracking (MTTR & SLAs)',
                  sub: 'Mean Time to Remediation, patch ratios & install errors',
                  icon: <MttrStopwatchIcon />,
                  step: 2,
                },
                {
                  title: 'Feedback Loop to Phase 1',
                  sub: 'Lessons learned & hardened baseline updates',
                  icon: <FeedbackLoopArrowIcon />,
                  step: 3,
                },
              ].map((row) => (
                <motion.button
                  key={row.title}
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-validation-metrics-loop'), row.step)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1.5 hover:bg-[#F5ECFC]/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#7D3FA0] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#7D3FA0] leading-snug transition-colors">
                        {row.title}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">{row.sub}</div>
                    </div>
                  </div>
                  {row.icon}
                </motion.button>
              ))}
            </div>
          </section>
        </div>

        {/* ================================================================
         * CENTER COLUMN: 4-PHASE CONTINUOUS LIFECYCLE RING (1:1 Vector Ring)
         * ============================================================== */}
        <div className="flex flex-col items-center justify-center py-1">
          <div
            ref={ringBoxRef}
            className="relative w-[308px] h-[308px] sm:w-[336px] sm:h-[336px] xl:w-[360px] xl:h-[360px] flex items-center justify-center select-none"
          >
            <svg viewBox="0 0 360 360" className="w-full h-full overflow-visible" fill="none">
              <defs>
                <linearGradient id="ringBlueGrad43" x1="50" y1="180" x2="180" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1D5BB0" />
                  <stop offset="100%" stopColor="#2B74D6" />
                </linearGradient>
                <linearGradient id="ringTealGrad43" x1="180" y1="48" x2="312" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#12948E" />
                  <stop offset="100%" stopColor="#0A7672" />
                </linearGradient>
                <linearGradient id="ringOrangeGrad43" x1="312" y1="180" x2="180" y2="312" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ED7B2E" />
                  <stop offset="100%" stopColor="#D65F1E" />
                </linearGradient>
                <linearGradient id="ringPurpleGrad43" x1="180" y1="312" x2="48" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8947B3" />
                  <stop offset="100%" stopColor="#6D3292" />
                </linearGradient>
                <filter id="medallionDrop43" x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#0F172A" floodOpacity="0.18" />
                </filter>
                <filter id="beaconGlow43" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft inner white plate behind CONTINUOUS LIFECYCLE */}
              <circle cx="180" cy="180" r="90" fill="#FFFFFF" opacity="0.88" />
              <circle cx="180" cy="180" r="88" stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray="3 4" />

              {/* 4 Sculpted Clockwise Directional Ribbon Arrows */}
              <path d={BLUE_ARC_D} fill="url(#ringBlueGrad43)" />
              <path d={TEAL_ARC_D} fill="url(#ringTealGrad43)" />
              <path d={ORANGE_ARC_D} fill="url(#ringOrangeGrad43)" />
              <path d={PURPLE_ARC_D} fill="url(#ringPurpleGrad43)" />

              {/* Continuous Circular Orbit Path for GSAP MotionPath Beacons */}
              <path
                id="vm-ring-orbit-43"
                d="M 180 62 A 118 118 0 1 1 179.9 62 Z"
                stroke="transparent"
                strokeWidth="2"
                fill="none"
              />

              {/* Orbiting GSAP Beacons (Layered BEHIND the 4 Medallions, initialized opacity=0) */}
              {animationsEnabled && (
                <>
                  <circle
                    className="vm-beacon-43"
                    r="5.5"
                    fill="#FEF08A"
                    stroke="#0F172A"
                    strokeWidth="1.8"
                    opacity={0}
                    filter="url(#beaconGlow43)"
                  />
                  <circle
                    className="vm-beacon-43"
                    r="4.5"
                    fill="#FFFFFF"
                    stroke="#0E8A86"
                    strokeWidth="1.6"
                    opacity={0}
                    filter="url(#beaconGlow43)"
                  />
                </>
              )}

              {/* === MEDALLION 1: NW BLUE (IDENTIFY — Target Reticle + Magnifier) === */}
              <g
                transform={`translate(${MEDALLION_NW.x}, ${MEDALLION_NW.y})`}
                onClick={() => onSelectConcept(byId('4.3-scanning-threat-intel'), 0)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label="Open Phase 01 Identify Deep Dive"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectConcept(byId('4.3-scanning-threat-intel'), 0);
                  }
                }}
              >
                <circle r="36" fill="#FFFFFF" filter="url(#medallionDrop43)" />
                <circle r="32.5" fill="#FFFFFF" stroke="#1E64B5" strokeWidth="6" />
                {/* Reticle corners */}
                <path d="M-15 -9V-15H-9M9 -15H15V-9M-15 9V15H-9" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                {/* Target rings + crosshair */}
                <circle cx="-2" cy="-2" r="11" fill="#DBEAFE" stroke="#1E3A5F" strokeWidth="2" />
                <circle cx="-2" cy="-2" r="6" fill="#93C5FD" stroke="#1E64B5" strokeWidth="1.5" />
                <circle cx="-2" cy="-2" r="2.2" fill="#1E3A5F" />
                <path d="M-2 -15V-10M-2 6V11M-15 -2H-10M6 -2H11" stroke="#1E3A5F" strokeWidth="1.7" strokeLinecap="round" />
                {/* Magnifier handle */}
                <path d="M6.5 6.5L17 17" stroke="#1E3A5F" strokeWidth="4.6" strokeLinecap="round" />
                <path d="M7.5 7.5L16.2 16.2" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              {/* === MEDALLION 2: NE TEAL (ANALYZE — CVSS Gauge + Mini Bars) === */}
              <g
                transform={`translate(${MEDALLION_NE.x}, ${MEDALLION_NE.y})`}
                onClick={() => onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 1)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label="Open Phase 02 Analyze & Prioritize Deep Dive"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 1);
                  }
                }}
              >
                <circle r="36" fill="#FFFFFF" filter="url(#medallionDrop43)" />
                <circle r="32.5" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="6" />
                {/* Gauge arc */}
                <path d="M-16 0 A 16 16 0 0 1 -7.5 -13.8" stroke="#5CB85C" strokeWidth="5.2" strokeLinecap="round" />
                <path d="M-5.8 -14.8 A 16 16 0 0 1 1.5 -16" stroke="#EAB308" strokeWidth="5.2" />
                <path d="M3.2 -15.6 A 16 16 0 0 1 10.5 -12" stroke="#F08020" strokeWidth="5.2" />
                <path d="M12 -10.5 A 16 16 0 0 1 16 0" stroke="#D93829" strokeWidth="5.2" strokeLinecap="round" />
                <line x1="0" y1="0" x2="7.5" y2="-9" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" />
                <circle cx="0" cy="0" r="2.8" fill="#1E293B" />
                {/* 4 colorful severity bars underneath */}
                <rect x="-15" y="9" width="5.5" height="8" rx="1" fill="#5CB85C" stroke="#1E293B" strokeWidth="1.2" />
                <rect x="-6.5" y="6" width="5.5" height="11" rx="1" fill="#EAB308" stroke="#1E293B" strokeWidth="1.2" />
                <rect x="2" y="3.5" width="5.5" height="13.5" rx="1" fill="#F08020" stroke="#1E293B" strokeWidth="1.2" />
                <rect x="10.5" y="1" width="5.5" height="16" rx="1" fill="#D93829" stroke="#1E293B" strokeWidth="1.2" />
                <line x1="-17.5" y1="17.5" x2="17.5" y2="17.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              {/* === MEDALLION 3: SE ORANGE (REMEDIATE — Shield + Wrench + Bandage) === */}
              <g
                transform={`translate(${MEDALLION_SE.x}, ${MEDALLION_SE.y})`}
                onClick={() => onSelectConcept(byId('4.3-remediation-compensating'), 0)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label="Open Phase 03 Remediate Deep Dive"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectConcept(byId('4.3-remediation-compensating'), 0);
                  }
                }}
              >
                <circle r="36" fill="#FFFFFF" filter="url(#medallionDrop43)" />
                <circle r="32.5" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="6" />
                {/* Orange shield */}
                <path
                  d="M-3 -17L11 -12V-1C11 7.2 5.2 13.4 -3 16C-11.2 13.4 -17 7.2 -17 -1V-12L-3 -17Z"
                  fill="#FB923C"
                  stroke="#7C2D12"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M-3 -12.5L7 -9V-1.2C7 4.4 3 8.8 -3 11V-12.5Z" fill="#FED7AA" />
                {/* Diagonal Wrench */}
                <path d="M-13 13L7 -7" stroke="#334155" strokeWidth="5.2" strokeLinecap="round" />
                <path d="M-13 13L7 -7" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="9.5" cy="-9.5" r="5.5" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
                <path d="M9.5 -9.5L13.8 -13.8" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
                {/* Bandage patch */}
                <g transform="translate(8, 9) rotate(-42)">
                  <rect x="-8" y="-4" width="16" height="8" rx="3.5" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
                  <rect x="-3" y="-3.5" width="6" height="7" fill="#FFEDD5" stroke="#7C2D12" strokeWidth="1.1" />
                </g>
              </g>

              {/* === MEDALLION 4: SW PURPLE (VALIDATE — Clipboard + Check Badge) === */}
              <g
                transform={`translate(${MEDALLION_SW.x}, ${MEDALLION_SW.y})`}
                onClick={() => onSelectConcept(byId('4.3-validation-metrics-loop'), 0)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label="Open Phase 04 Validate & Report Deep Dive"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectConcept(byId('4.3-validation-metrics-loop'), 0);
                  }
                }}
              >
                <circle r="36" fill="#FFFFFF" filter="url(#medallionDrop43)" />
                <circle r="32.5" fill="#FFFFFF" stroke="#7D3FA0" strokeWidth="6" />
                {/* Clipboard */}
                <rect x="-15" y="-14" width="24" height="30" rx="3" fill="#F3E8FF" stroke="#4C1D95" strokeWidth="1.9" />
                <rect x="-8.5" y="-18" width="11" height="5.5" rx="1.8" fill="#A855F7" stroke="#4C1D95" strokeWidth="1.6" />
                <path d="M-10.5 -6L-8.8 -4.3L-5.8 -7.3M-3 -5.8H4.5" stroke="#4C1D95" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M-10.5 1.2L-8.8 2.9L-5.8 -0.1M-3 1.4H4.5" stroke="#4C1D95" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="-10.5" y="7" width="4" height="4" rx="0.8" stroke="#4C1D95" strokeWidth="1.5" />
                <path d="M-3 9H2.5" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" />
                {/* Verified Purple Circle */}
                <circle cx="10" cy="11" r="8.2" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="2" />
                <path d="M6.4 11.2L8.9 13.7L14 8.5" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* === CENTER LABEL: Animated Two-Arc Refresh Icon + CONTINUOUS LIFECYCLE === */}
              <g transform="translate(180, 152)">
                <g className="vm-center-spin-43">
                  <path
                    d="M -16 -3 A 16.5 16.5 0 0 1 13 -10"
                    stroke="#1B2A3E"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path d="M 9 -15.5 L 15.5 -9.5 L 7.5 -6.5 Z" fill="#1B2A3E" />
                  <path
                    d="M 16 3 A 16.5 16.5 0 0 1 -13 10"
                    stroke="#1B2A3E"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path d="M -9 15.5 L -15.5 9.5 L -7.5 6.5 Z" fill="#1B2A3E" />
                </g>
              </g>
              <text
                x="180"
                y="196"
                textAnchor="middle"
                fill="#111C2D"
                fontSize="16"
                fontWeight="800"
                letterSpacing="0.04em"
                fontFamily="Inter, sans-serif"
              >
                CONTINUOUS
              </text>
              <text
                x="180"
                y="216"
                textAnchor="middle"
                fill="#111C2D"
                fontSize="16"
                fontWeight="800"
                letterSpacing="0.04em"
                fontFamily="Inter, sans-serif"
              >
                LIFECYCLE
              </text>
            </svg>
          </div>
        </div>

        {/* ================================================================
         * RIGHT COLUMN: PHASE 02 • ANALYZE & PRIORITIZE (Teal) + PHASE 03 • REMEDIATE (Orange)
         * ============================================================== */}
        <div className="flex flex-col gap-4">
          {/* PHASE 02 • ANALYZE & PRIORITIZE */}
          <section
            ref={p2Ref}
            className="relative rounded-[14px] border border-slate-200/90 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-visible"
          >
            {renderCornerBadges(['4.3-cve-cvss-false-negatives'], true)}

            <div className="bg-gradient-to-r from-[#0B7774] to-[#119590] px-4 py-2 rounded-t-[13px] flex items-center justify-between text-white">
              <h2 className="text-[14px] font-extrabold tracking-[0.03em] uppercase">
                PHASE 02 • ANALYZE &amp; PRIORITIZE
              </h2>
              <span className="text-[9.5px] font-mono-tech font-bold bg-white/15 px-2 py-0.5 rounded-full tracking-wide">
                CVSS + KEV
              </span>
            </div>

            <div className="px-3.5 py-2.5 flex flex-col">
              {/* Vivid 4-Band CVSS v3/v4 Score (0–10) Bar — Matching 4.3-Vulnerability-Management.jpg 1:1 */}
              <div className="pb-2 mb-1.5 border-b border-slate-100">
                <div className="text-center text-[11.5px] font-extrabold text-[#111C2D] mb-1.5">
                  CVSS v3/v4 Score (0–10)
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {(['low', 'med', 'high', 'crit'] as CvssKey[]).map((key, idx) => {
                    const band = CVSS_BANDS[key];
                    const selected = cvssBand === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCvssBand(key)}
                        className="group flex flex-col items-center cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`w-full h-3 transition-all ${
                            idx === 0 ? 'rounded-l-full' : idx === 3 ? 'rounded-r-full' : ''
                          } ${selected ? 'ring-2 ring-offset-1 ring-[#111C2D] scale-y-110' : 'opacity-90 group-hover:opacity-100'}`}
                          style={{ backgroundColor: band.hex }}
                        />
                        <span
                          className={`mt-1 text-[9.5px] leading-tight tracking-tight ${
                            selected ? 'font-extrabold text-[#111C2D]' : 'font-semibold text-slate-600'
                          }`}
                        >
                          {band.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-[10px] text-slate-600 bg-slate-50 border border-slate-200/70 rounded-md px-2 py-1 leading-tight">
                  <span className="font-extrabold" style={{ color: activeCvss.hex }}>
                    {activeCvss.label} ({activeCvss.range}):
                  </span>{' '}
                  {activeCvss.note}
                </p>
              </div>

              {/* 4 Phase 02 Bullet Items with Duotone Right-Side Icons */}
              <div className="flex flex-col divide-y divide-slate-100">
                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 0)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1 hover:bg-[#E6F7F5]/75 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#0E8A86] leading-snug transition-colors">
                        CVE Identification &amp; Matching
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">
                        CVE IDs, NVD cataloging &amp; severity baseline
                      </div>
                    </div>
                  </div>
                  <MiniCvssGaugeIcon angle={activeCvss.angle} />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 2)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1 hover:bg-[#E6F7F5]/75 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#0E8A86] leading-snug transition-colors">
                        False Positive Filtering
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">
                        Noise reduction &amp; verification · Low/Info ≠ FP
                      </div>
                    </div>
                  </div>
                  <CveTagIcon />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 3)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1 hover:bg-[#E6F7F5]/75 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#0E8A86] leading-snug transition-colors">
                        Asset Criticality &amp; Business Impact
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">
                        Valuable asset weighting &amp; Exposure Factor (EF %)
                      </div>
                    </div>
                  </div>
                  <CriticalityFilterIcon />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 0)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1 hover:bg-[#E6F7F5]/75 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#0E8A86] leading-snug transition-colors">
                        CISA KEV Catalog Context
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">
                        Known Exploited Vulnerabilities prioritization
                      </div>
                    </div>
                  </div>
                  <KevCatalogIcon />
                </motion.button>
              </div>

              {/* Amber Exam-Trap Callout: False Negative > False Positive */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('4.3-cve-cvss-false-negatives'), 2)}
                className={`mt-1.5 w-full rounded-lg px-2.5 py-1.5 text-left border transition-all cursor-pointer flex items-center gap-2 ${
                  showExamTraps
                    ? 'bg-amber-50 border-amber-400 shadow-sm'
                    : 'bg-slate-50 border-slate-200 hover:border-amber-400'
                }`}
              >
                <span className="px-1.5 py-0.5 rounded bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shrink-0">
                  <AlertTriangle className="w-2.5 h-2.5" />
                  <span>TRAP</span>
                </span>
                <span className="text-[10.5px] font-extrabold text-amber-950 leading-tight flex-1">
                  False Negative &gt; False Positive (missed flaw = silent risk)
                </span>
              </motion.button>
            </div>
          </section>

          {/* PHASE 03 • REMEDIATE */}
          <section
            ref={p3Ref}
            className="relative rounded-[14px] border border-slate-200/90 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col overflow-visible"
          >
            {renderCornerBadges(['4.3-remediation-compensating'])}

            <div className="bg-gradient-to-r from-[#D9601E] to-[#EC7629] px-4 py-2 rounded-t-[13px] flex items-center justify-between text-white">
              <h2 className="text-[14px] font-extrabold tracking-[0.03em] uppercase">
                PHASE 03 • REMEDIATE
              </h2>
              <span className="text-[9.5px] font-mono-tech font-bold bg-white/15 px-2 py-0.5 rounded-full tracking-wide">
                MITIGATE
              </span>
            </div>

            <div className="px-3.5 py-2 flex flex-col divide-y divide-slate-100">
              {[
                {
                  title: 'Patching & Software Updates',
                  sub: 'Vendor updates, OS/firmware & out-of-band patches',
                  icon: <PatchGearsIcon />,
                  step: 0,
                },
                {
                  title: 'Compensating Controls',
                  sub: 'Virtual patching via WAF/IPS, firewall rules',
                  icon: <VirtualPatchFirewallIcon />,
                  step: 1,
                },
                {
                  title: 'Network Segmentation',
                  sub: 'Isolating vulnerable assets (VLAN & Air Gap)',
                  icon: <SegmentTreeIcon />,
                  step: 2,
                },
                {
                  title: 'Risk Acceptance & Exemptions',
                  sub: 'Formal sign-off, risk registry & cyber insurance',
                  icon: <RiskExemptionIcon />,
                  step: 3,
                },
              ].map((row) => (
                <motion.button
                  key={row.title}
                  type="button"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.995 }}
                  onClick={() => onSelectConcept(byId('4.3-remediation-compensating'), row.step)}
                  className="group w-full flex items-center justify-between gap-2.5 text-left rounded-lg px-1.5 py-1.5 hover:bg-[#FFF2E4]/75 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#DF6B27] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#DF6B27] leading-snug transition-colors">
                        {row.title}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-tight">{row.sub}</div>
                    </div>
                  </div>
                  {row.icon}
                </motion.button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

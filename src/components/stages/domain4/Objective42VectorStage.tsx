import React, { useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_4_2 } from '../../../data/objectives/domain4/obj_4_2';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_4_2.concepts.find((c) => c.id === id) ?? OBJ_4_2.concepts[0];

/* ============================================================================
   DETERMINISTIC WHEEL GEOMETRY HELPERS (1:1 WITH 4.2-Asset-Management.jpg)
   ============================================================================ */
const degToRad = (deg: number) => (deg * Math.PI) / 180;

const polarPt = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  Number((cx + r * Math.cos(degToRad(deg))).toFixed(2)),
  Number((cy + r * Math.sin(degToRad(deg))).toFixed(2)),
];

const buildCurvedArrowArc = (
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  rHeadIn: number,
  rHeadOut: number,
  startDeg: number,
  shaftEndDeg: number,
  tipDeg: number,
  notchDeg = 11,
): string => {
  const rMid = (rIn + rOut) / 2;
  const [p0x, p0y] = polarPt(cx, cy, rOut, startDeg);
  const [p1x, p1y] = polarPt(cx, cy, rOut, shaftEndDeg);
  const [p2x, p2y] = polarPt(cx, cy, rHeadOut, shaftEndDeg);
  const [p3x, p3y] = polarPt(cx, cy, rMid, tipDeg);
  const [p4x, p4y] = polarPt(cx, cy, rHeadIn, shaftEndDeg);
  const [p5x, p5y] = polarPt(cx, cy, rIn, shaftEndDeg);
  const [p6x, p6y] = polarPt(cx, cy, rIn, startDeg);
  const [p7x, p7y] = polarPt(cx, cy, rMid, startDeg + notchDeg);

  return [
    `M ${p0x} ${p0y}`,
    `A ${rOut} ${rOut} 0 0 1 ${p1x} ${p1y}`,
    `L ${p2x} ${p2y}`,
    `L ${p3x} ${p3y}`,
    `L ${p4x} ${p4y}`,
    `L ${p5x} ${p5y}`,
    `A ${rIn} ${rIn} 0 0 0 ${p6x} ${p6y}`,
    `L ${p7x} ${p7y}`,
    'Z',
  ].join(' ');
};

const buildOrbitArc = (cx: number, cy: number, r: number, startDeg: number, endDeg: number): string => {
  const [x1, y1] = polarPt(cx, cy, r, startDeg);
  const [x2, y2] = polarPt(cx, cy, r, endDeg);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
};

/* ============================================================================
   12 BESPOKE DUOTONE FLAT-VECTOR STUDIO ICONS (1:1 WITH 4.2-Asset-Management.jpg)
   ============================================================================ */

/* --- 01 ACQUISITION & ASSIGNMENT (BLUE) --- */
const ProcurementCartIcon: React.FC = () => (
  <svg viewBox="0 0 58 54" className="w-[54px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M8 6.5C8 5.12 9.12 4 10.5 4H29.5L36.5 11V41.5C36.5 42.88 35.38 44 34 44H10.5C9.12 44 8 42.88 8 41.5V6.5Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M29 4.5V11.5H36" stroke="#1E293B" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M13 15.5H27M13 21.5H24M13 27.5H21M13 33.5H19" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
    {/* Blue Shopping Cart overlapping bottom-right */}
    <path
      d="M23 27H26.5L30 41H46.5L50 31.5H28"
      fill="#DBEAFE"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M28.5 31.5H49.5L46.5 40.5H30.5L28.5 31.5Z" fill="#3B82F6" fillOpacity="0.88" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="33.5" cy="46.2" r="2.6" fill="#1E64B5" stroke="#1E293B" strokeWidth="1.6" />
    <circle cx="44" cy="46.2" r="2.6" fill="#1E64B5" stroke="#1E293B" strokeWidth="1.6" />
  </svg>
);

const OwnerCustodianBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 74 54" className="w-[68px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    <rect x="3" y="9" width="68" height="36" rx="7" fill="#60A5FA" stroke="#1E293B" strokeWidth="2" />
    <rect x="7" y="13" width="60" height="28" rx="4.5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.5" />
    <text
      x="37"
      y="24.5"
      textAnchor="middle"
      fill="#0F172A"
      fontSize="9.8"
      fontWeight="800"
      fontFamily="Inter, sans-serif"
    >
      Owner /
    </text>
    <text
      x="37"
      y="35.8"
      textAnchor="middle"
      fill="#1E40AF"
      fontSize="9.5"
      fontWeight="800"
      fontFamily="Inter, sans-serif"
    >
      Custodian
    </text>
  </svg>
);

const ApprovalStampIcon: React.FC = () => (
  <svg viewBox="0 0 56 54" className="w-[52px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Handle */}
    <path
      d="M28 6C23.5 6 20.5 9.2 20.5 13C20.5 16.4 23 19.2 23.6 22.8L22.2 31.5H33.8L32.4 22.8C33 19.2 35.5 16.4 35.5 13C35.5 9.2 32.5 6 28 6Z"
      fill="#60A5FA"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Stamp Body */}
    <rect x="11" y="31.5" width="34" height="9.5" rx="3" fill="#93C5FD" stroke="#1E293B" strokeWidth="2" />
    {/* Stamp Ink Pad Base */}
    <rect x="14.5" y="41" width="27" height="4.5" rx="1.5" fill="#1E64B5" stroke="#1E293B" strokeWidth="1.8" />
    <path d="M9 48.5H47" stroke="#1E64B5" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.45" />
  </svg>
);

/* --- 02 INVENTORY & TRACKING (TEAL) --- */
const BarcodeScannerIcon: React.FC = () => (
  <svg viewBox="0 0 60 54" className="w-[56px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Scanner Head & Handle */}
    <path
      d="M10 12L31 7C33.2 6.5 35.2 8.2 35.2 10.5V17.5C35.2 19.2 34 20.6 32.3 20.9L22.5 22.6L19.5 41.5C19.2 43.3 17.6 44.5 15.8 44.5H12.5C10.5 44.5 9 42.7 9.4 40.7L12.5 23.5L9.2 21.8C7.6 21 7 19.2 7.4 17.5L8.4 13.8C8.7 12.9 9.2 12.2 10 12Z"
      fill="#99F6E4"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M12.5 23.5L19.8 22.2L17.4 39.5C17.2 41 16 42 14.5 42H12.2L14.5 26" fill="#0E8A86" fillOpacity="0.72" />
    <rect x="31" y="9" width="4" height="10" rx="1.2" fill="#0E8A86" />
    {/* RFID Signal Waves */}
    <path d="M39.5 11.5C41.8 13.5 41.8 17.5 39.5 19.5" stroke="#0E8A86" strokeWidth="2" strokeLinecap="round" />
    <path d="M43.5 8.5C47.2 12.1 47.2 18.9 43.5 22.5" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" />
    {/* Barcode Tag */}
    <rect x="27" y="29" width="24" height="16" rx="2.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.9" />
    <path
      d="M31 32.5V41.5M34.5 32.5V41.5M37 32.5V41.5M40.5 32.5V41.5M43 32.5V41.5M46.5 32.5V41.5"
      stroke="#0F172A"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const DiscoveryRadarIcon: React.FC = () => (
  <svg viewBox="0 0 56 54" className="w-[52px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="28" cy="27" r="20" fill="#CCFBF1" fillOpacity="0.6" stroke="#0E8A86" strokeWidth="2" />
    <circle cx="28" cy="27" r="13.5" stroke="#0E8A86" strokeWidth="1.6" strokeOpacity="0.75" />
    <circle cx="28" cy="27" r="7" stroke="#0E8A86" strokeWidth="1.5" strokeOpacity="0.75" />
    <path d="M28 4.5V49.5M5.5 27H50.5" stroke="#0E8A86" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65" />
    {/* Animated Radar Sweep Wedge */}
    <g className="radar-sweep-42" style={{ transformOrigin: '28px 27px' }}>
      <path d="M28 27L28 8A19 19 0 0 1 43.5 16L28 27Z" fill="#14B8A6" fillOpacity="0.32" />
      <line x1="28" y1="27" x2="42.5" y2="16.5" stroke="#0B7774" strokeWidth="2" strokeLinecap="round" />
    </g>
    <circle cx="35.5" cy="18.5" r="2.6" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.2" />
    <circle cx="20.5" cy="34" r="2.2" fill="#0E8A86" />
    <circle cx="28" cy="27" r="2.5" fill="#1E293B" />
  </svg>
);

const LicenseComplianceIcon: React.FC = () => (
  <svg viewBox="0 0 56 54" className="w-[52px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M9 7.5C9 6.12 10.12 5 11.5 5H31.5L39 12.5V43.5C39 44.88 37.88 46 36.5 46H11.5C10.12 46 9 44.88 9 43.5V7.5Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M31 5.5V13H38.5" stroke="#1E293B" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M14.5 16.5H28.5M14.5 22.5H32.5M14.5 28.5H26.5" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
    {/* Signature Squiggle */}
    <path d="M14.5 37.5C16.5 34 18.5 39 20.5 35.8C22 33.5 23.5 38 25.5 36.5" stroke="#0E8A86" strokeWidth="1.9" strokeLinecap="round" />
    {/* Teal Check Seal */}
    <circle cx="39" cy="37" r="10.5" fill="#0E8A86" stroke="#1E293B" strokeWidth="2" />
    <path d="M34.5 37.2L37.5 40.3L44 33.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* --- 03 LIFECYCLE & MAINTENANCE (ORANGE) --- */
const PatchGearShieldIcon: React.FC = () => (
  <svg viewBox="0 0 58 54" className="w-[54px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Orange Toothed Gear */}
    <path
      d="M23.5 6H29.5L30.8 10.4C32.2 10.8 33.5 11.3 34.7 12.1L38.7 9.8L43 14.1L40.7 18.1C41.4 19.3 42 20.6 42.4 22L46.8 23.3V29.3L42.4 30.6C42 32 41.4 33.3 40.7 34.5L43 38.5L38.7 42.8L34.7 40.5C33.5 41.2 32.2 41.8 30.8 42.2L29.5 46.6H23.5L22.2 42.2C20.8 41.8 19.5 41.2 18.3 40.5L14.3 42.8L10 38.5L12.3 34.5C11.6 33.3 11 32 10.6 30.6L6.2 29.3V23.3L10.6 22C11 20.6 11.6 19.3 12.3 18.1L10 14.1L14.3 9.8L18.3 12.1C19.5 11.3 20.8 10.8 22.2 10.4L23.5 6Z"
      fill="#FDBA74"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="26.5" cy="26.3" r="10.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.9" />
    {/* Wrench Silhouette inside gear */}
    <path
      d="M29.8 21.8C28.4 21 26.6 21.3 25.6 22.5C24.8 23.5 24.7 24.8 25.2 25.9L21.5 29.6L23.7 31.8L27.4 28.1C28.5 28.6 29.8 28.5 30.8 27.7C32 26.7 32.3 24.9 31.5 23.5L29.2 25.8L27.5 24.1L29.8 21.8Z"
      fill="#EA580C"
      stroke="#1E293B"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Overlapping Security Shield */}
    <path
      d="M42.5 28L51.5 31.2V37.8C51.5 42.8 47.8 46.7 42.5 48.5C37.2 46.7 33.5 42.8 33.5 37.8V31.2L42.5 28Z"
      fill="#DF6B27"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M39 38.2L41.4 40.6L46.4 35.4" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EolClockCalendarIcon: React.FC = () => (
  <svg viewBox="0 0 58 54" className="w-[54px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Analog Clock */}
    <circle cx="25" cy="25" r="18.5" fill="#FDBA74" stroke="#1E293B" strokeWidth="2" />
    <circle cx="25" cy="25" r="14.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
    <path d="M25 14V16M25 34V36M14 25H16M34 25H36" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M25 17.5V25L30 28" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="25" cy="25" r="2" fill="#DF6B27" />
    {/* Overlapping Calendar Badge */}
    <rect x="30" y="27.5" width="22" height="19.5" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
    <path d="M30 33.5H52" stroke="#1E293B" strokeWidth="1.8" />
    <rect x="31" y="28.5" width="20" height="4.5" rx="1.5" fill="#DF6B27" />
    <path d="M35.5 25V29.5M46.5 25V29.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <rect x="34.5" y="37" width="3" height="2.8" rx="0.6" fill="#DF6B27" />
    <rect x="39.5" y="37" width="3" height="2.8" rx="0.6" fill="#94A3B8" />
    <rect x="44.5" y="37" width="3" height="2.8" rx="0.6" fill="#94A3B8" />
    <rect x="34.5" y="41.5" width="3" height="2.8" rx="0.6" fill="#94A3B8" />
    <rect x="39.5" y="41.5" width="3" height="2.8" rx="0.6" fill="#DF6B27" />
  </svg>
);

const ReassignWipeMonitorIcon: React.FC = () => (
  <svg viewBox="0 0 60 54" className="w-[56px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Browser / Monitor Window */}
    <rect x="6" y="7" width="40" height="30" rx="3.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
    <path d="M6 13.5H46" stroke="#1E293B" strokeWidth="1.8" />
    <rect x="7" y="8" width="38" height="5" rx="2" fill="#FDBA74" />
    <circle cx="11" cy="10.5" r="1.2" fill="#1E293B" />
    <circle cx="15" cy="10.5" r="1.2" fill="#1E293B" />
    <circle cx="19" cy="10.5" r="1.2" fill="#1E293B" />
    <path d="M21 37V43.5M31 37V43.5M15.5 43.5H36.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    {/* Diagonal Wipe Broom */}
    <path d="M34 17.5L27 24.5" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M25.5 23L30.5 28L23 32.5L19.5 29L25.5 23Z" fill="#FB923C" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Overlapping Circular Refresh Badge */}
    <circle cx="44" cy="37" r="10.2" fill="#DF6B27" stroke="#1E293B" strokeWidth="2" />
    <path
      d="M40.2 35.5A4.8 4.8 0 0 1 48 34.5M47.8 38.5A4.8 4.8 0 0 1 40 39.5"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M46.5 32.8L48.4 34.8L46 35.4" fill="#FFFFFF" />
    <path d="M41.5 41.2L39.6 39.2L42 38.6" fill="#FFFFFF" />
  </svg>
);

/* --- 04 DISPOSAL & SANITIZATION (PURPLE) --- */
const ShredderDegausserIcon: React.FC = () => (
  <svg viewBox="0 0 56 54" className="w-[52px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Horseshoe Degausser Magnet */}
    <path
      d="M22 19L29 12C32.5 8.5 38 8.5 41.5 12C45 15.5 45 21 41.5 24.5L34.5 31.5L30.2 27.2L36.5 20.9C37.8 19.6 37.8 17.5 36.5 16.2C35.2 14.9 33.1 14.9 31.8 16.2L26.2 21.8L22 19Z"
      fill="#A855F7"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M16 14.5C18.5 12 21 12 23 13.5" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" />
    {/* Media Shredder Body */}
    <rect x="8" y="27.5" width="38" height="12.5" rx="3" fill="#C4B5FD" stroke="#1E293B" strokeWidth="2" />
    <path d="M13 33.5H41" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    {/* Shredded Strips */}
    <path
      d="M14 40V48.5M19.5 40V47M25 40V49.5M30.5 40V47.5M36 40V49M40.5 40V46.5"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

const CryptoEraseDriveIcon: React.FC = () => (
  <svg viewBox="0 0 58 54" className="w-[54px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Hard Drive Chassis */}
    <rect x="8" y="6" width="31" height="39" rx="4" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
    <circle cx="23.5" cy="21" r="10.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="23.5" cy="21" r="3.4" fill="#C4B5FD" stroke="#1E293B" strokeWidth="1.7" />
    {/* Actuator Arm */}
    <path d="M15.5 39L21.5 27.5" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" />
    <circle cx="13" cy="10.5" r="1.2" fill="#1E293B" />
    <circle cx="34" cy="10.5" r="1.2" fill="#1E293B" />
    {/* Overlapping Purple Cryptographic Key */}
    <circle cx="43.5" cy="31" r="7.2" fill="#A855F7" stroke="#1E293B" strokeWidth="2" />
    <circle cx="44.8" cy="29.8" r="2.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
    <path
      d="M38.2 36.2L29.5 45L32.8 48.2L35.2 45.8L37 47.5L39.5 45L37.8 43.3L41.8 39.2"
      fill="#C4B5FD"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

const DestructionCertIcon: React.FC = () => (
  <svg viewBox="0 0 56 54" className="w-[52px] h-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* Certificate Document */}
    <path
      d="M9 7.5C9 6.12 10.12 5 11.5 5H32L39 12V43.5C39 44.88 37.88 46 36.5 46H11.5C10.12 46 9 44.88 9 43.5V7.5Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M31.5 5.5V12.5H38.5" stroke="#1E293B" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M14.5 16.5H28.5M14.5 22.5H32M14.5 28.5H26" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M14.5 37.5C16.5 34.5 18.5 38.8 20.5 35.8C22 33.8 23.5 38 25.5 36.5" stroke="#7D3FA0" strokeWidth="1.9" strokeLinecap="round" />
    {/* Purple Ribbon Award Seal */}
    <path d="M35.5 38.5L33 48.5L38 45.8L41 49L40 39.5" fill="#9333EA" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M41.5 38.5L45.5 48.5L41.5 46L39.5 48.8" fill="#A855F7" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="39" cy="34.5" r="7.5" fill="#A855F7" stroke="#1E293B" strokeWidth="2" />
    <circle cx="39" cy="34.5" r="3.4" fill="#F3E8FF" stroke="#1E293B" strokeWidth="1.5" />
  </svg>
);

/* ============================================================================
   STATIC PRECOMPUTED WHEEL GEOMETRY (VIEWBOX 440 x 440)
   ============================================================================ */
const CX = 220;
const CY = 220;

const WHEEL_SEGMENTS = [
  {
    num: '01',
    label: 'Acquisition & Assignment',
    conceptId: '4.2-acquisition-capex-opex',
    gradId: 'wheelBlueGrad42',
    strokeColor: '#1E64B5',
    badgeTextColor: '#1E64B5',
    packetFill: '#93C5FD',
    arcPath: buildCurvedArrowArc(CX, CY, 146, 184, 134, 196, 186, 256, 272, 11),
    flowPathId: 'wheel-flow-42-01',
    flowPath: buildOrbitArc(CX, CY, 165, 195, 265),
    spokeAngle: 225,
    badgePos: polarPt(CX, CY, 165, 225),
    spokeStart: polarPt(CX, CY, 96, 225),
    spokeEnd: polarPt(CX, CY, 146, 225),
    progressOffset: 0.12,
  },
  {
    num: '02',
    label: 'Inventory & Tracking',
    conceptId: '4.2-enumeration-cmdb',
    gradId: 'wheelTealGrad42',
    strokeColor: '#0E8A86',
    badgeTextColor: '#0E8A86',
    packetFill: '#5EEAD4',
    arcPath: buildCurvedArrowArc(CX, CY, 146, 184, 134, 196, 276, 346, 362, 11),
    flowPathId: 'wheel-flow-42-02',
    flowPath: buildOrbitArc(CX, CY, 165, 285, 355),
    spokeAngle: 315,
    badgePos: polarPt(CX, CY, 165, 315),
    spokeStart: polarPt(CX, CY, 96, 315),
    spokeEnd: polarPt(CX, CY, 146, 315),
    progressOffset: 0.37,
  },
  {
    num: '03',
    label: 'Lifecycle & Maintenance',
    conceptId: '4.2-lifecycle-retention',
    gradId: 'wheelOrangeGrad42',
    strokeColor: '#DF6B27',
    badgeTextColor: '#DF6B27',
    packetFill: '#FDBA74',
    arcPath: buildCurvedArrowArc(CX, CY, 146, 184, 134, 196, 6, 76, 92, 11),
    flowPathId: 'wheel-flow-42-03',
    flowPath: buildOrbitArc(CX, CY, 165, 15, 85),
    spokeAngle: 45,
    badgePos: polarPt(CX, CY, 165, 45),
    spokeStart: polarPt(CX, CY, 96, 45),
    spokeEnd: polarPt(CX, CY, 146, 45),
    progressOffset: 0.62,
  },
  {
    num: '04',
    label: 'Disposal & Sanitization',
    conceptId: '4.2-sanitization-degaussing',
    gradId: 'wheelPurpleGrad42',
    strokeColor: '#7D3FA0',
    badgeTextColor: '#7D3FA0',
    packetFill: '#D8B4FE',
    arcPath: buildCurvedArrowArc(CX, CY, 146, 184, 134, 196, 96, 166, 182, 11),
    flowPathId: 'wheel-flow-42-04',
    flowPath: buildOrbitArc(CX, CY, 165, 105, 175),
    spokeAngle: 135,
    badgePos: polarPt(CX, CY, 165, 135),
    spokeStart: polarPt(CX, CY, 96, 135),
    spokeEnd: polarPt(CX, CY, 146, 135),
    progressOffset: 0.87,
  },
] as const;

export const Objective42VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!animationsEnabled) return;

      WHEEL_SEGMENTS.forEach((seg, idx) => {
        const pathSel = `#${seg.flowPathId}`;
        const pathEl = stageRef.current?.querySelector(pathSel);
        if (!pathEl) return;

        const pktSel = `.wheel-packet-42-${idx}`;
        const tween = gsap.to(pktSel, {
          duration: 3.1,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: pathSel,
            align: pathSel,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(seg.progressOffset);
        gsap.set(pktSel, { opacity: 0.96 });
      });

      gsap.to('.wheel-ambient-ring-42', {
        scale: 1.028,
        opacity: 0.58,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        svgOrigin: '220 220',
      });

      gsap.to('.radar-sweep-42', {
        rotation: 360,
        duration: 4.5,
        repeat: -1,
        ease: 'none',
        svgOrigin: '28 27',
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled], revertOnUpdate: true },
  );

  const renderStatusBadges = (conceptIds: string[], forceTrap = false) => {
    const anyMastered = conceptIds.some((id) => masteredIds.includes(id));
    const hasTrap = forceTrap || conceptIds.some((id) => byId(id).isExamTrap);

    if (!anyMastered && !(showExamTraps && hasTrap)) return null;

    return (
      <div className="flex items-center gap-1.5 shrink-0">
        {anyMastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs ring-2 ring-white"
            title="Concept mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showExamTraps && hasTrap && (
          <span
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-xs ring-2 ring-white"
            title="Contains a high-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div ref={stageRef} className="relative w-full max-w-[1340px] mx-auto px-3 sm:px-6 pt-1 pb-10">
      {/* 3-Column Open Studio Stage matching 4.2-Asset-Management.jpg 1:1 */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(300px,1fr)_minmax(350px,410px)_minmax(300px,1fr)] gap-5 xl:gap-7 items-center">
        {/* ==================================================================
            LEFT COLUMN: 01 ACQUISITION (Blue) + 04 DISPOSAL & SANITIZATION (Purple)
           ================================================================== */}
        <div className="flex flex-col justify-between gap-6 lg:gap-8">
          {/* TOP-LEFT — ACQUISITION & ASSIGNMENT (BLUE) */}
          <section className="group/sec relative rounded-2xl px-4 py-3.5 bg-white/55 hover:bg-white/85 backdrop-blur-[2px] border border-slate-200/80 hover:border-[#1E64B5]/45 shadow-[0_4px_18px_rgba(30,100,181,0.05)] transition-all">
            <div className="flex items-center justify-between gap-2 mb-3">
              <button
                type="button"
                onClick={() => onSelectConcept(byId('4.2-acquisition-capex-opex'), 0)}
                className="text-left flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <span className="w-1.5 h-5 rounded-full bg-[#1E64B5] shrink-0" />
                <h2 className="text-[17px] xl:text-[18.5px] font-extrabold tracking-[0.02em] uppercase text-[#1E64B5] leading-none">
                  ACQUISITION &amp; ASSIGNMENT
                </h2>
              </button>
              {renderStatusBadges(['4.2-acquisition-capex-opex'])}
            </div>

            {/* 3 Bespoke Duotone Studio Icons */}
            <div className="flex items-center gap-4 sm:gap-5 mb-3 pl-1">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-acquisition-capex-opex'), 0)}
                className="cursor-pointer focus:outline-none"
                title="Vendor procurement & 5-step approval workflow"
              >
                <ProcurementCartIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-acquisition-capex-opex'), 3)}
                className="cursor-pointer focus:outline-none"
                title="Owner vs. Custodian accountability assignment"
              >
                <OwnerCustodianBadgeIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-acquisition-capex-opex'), 2)}
                className="cursor-pointer focus:outline-none"
                title="Budget sign-off & CapEx vs. OpEx tax classification"
              >
                <ApprovalStampIcon />
              </motion.button>
            </div>

            {/* Crisp Interactive Bullets (Exact wording from 4.2-Asset-Management.jpg) */}
            <ul className="space-y-1.5">
              {[
                {
                  text: 'Vendor procurement & budget approval',
                  tag: '5-Step Sign-Off',
                  step: 0,
                },
                {
                  text: 'Ownership assignment (Owner & Custodian)',
                  tag: 'Risk vs. Daily Ops',
                  step: 3,
                },
                {
                  text: 'Asset classification & accounting',
                  tag: 'CapEx HW · OpEx SaaS',
                  step: 2,
                },
              ].map((item) => (
                <li key={item.text}>
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId('4.2-acquisition-capex-opex'), item.step)}
                    className="group w-full text-left flex items-start gap-2 rounded-lg px-2 py-1 -mx-2 hover:bg-[#EBF4FF]/85 transition-colors cursor-pointer"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#1E64B5] shrink-0" />
                    <span className="flex-1 text-[13.5px] font-medium text-[#1E293B] group-hover:text-[#0F172A] leading-snug">
                      {item.text}
                      <span className="ml-1.5 inline-block align-middle text-[9.5px] font-mono-tech font-bold text-[#1E64B5] bg-[#EBF4FF] border border-blue-200/90 px-1.5 py-[1px] rounded">
                        {item.tag}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 mt-1 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* BOTTOM-LEFT — DISPOSAL & SANITIZATION (PURPLE) */}
          <section className="group/sec relative rounded-2xl px-4 py-3.5 bg-white/55 hover:bg-white/85 backdrop-blur-[2px] border border-slate-200/80 hover:border-[#7D3FA0]/45 shadow-[0_4px_18px_rgba(125,63,160,0.05)] transition-all">
            <div className="flex items-center justify-between gap-2 mb-3">
              <button
                type="button"
                onClick={() => onSelectConcept(byId('4.2-sanitization-degaussing'), 0)}
                className="text-left flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <span className="w-1.5 h-5 rounded-full bg-[#7D3FA0] shrink-0" />
                <h2 className="text-[17px] xl:text-[18.5px] font-extrabold tracking-[0.02em] uppercase text-[#7D3FA0] leading-none">
                  DISPOSAL &amp; SANITIZATION
                </h2>
              </button>
              {renderStatusBadges(['4.2-sanitization-degaussing', '4.2-destruction-certificates'], true)}
            </div>

            {/* 3 Bespoke Duotone Studio Icons */}
            <div className="flex items-center gap-5 sm:gap-6 mb-3 pl-1">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-sanitization-degaussing'), 2)}
                className="cursor-pointer focus:outline-none"
                title="Shredding & Electromagnetic Degaussing (Magnetic HDDs ONLY!)"
              >
                <ShredderDegausserIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-sanitization-degaussing'), 1)}
                className="cursor-pointer focus:outline-none"
                title="Cryptographic Erasure (Crypto-Erase) for SSDs & flash media"
              >
                <CryptoEraseDriveIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-destruction-certificates'), 3)}
                className="cursor-pointer focus:outline-none"
                title="Certificate of Destruction & legal audit chain of custody"
              >
                <DestructionCertIcon />
              </motion.button>
            </div>

            {/* Crisp Interactive Bullets (Exact wording from 4.2-Asset-Management.jpg) */}
            <ul className="space-y-1.5">
              {[
                {
                  text: 'Clearing & purging for internal reuse',
                  conceptId: '4.2-sanitization-degaussing',
                  step: 0,
                },
                {
                  text: 'Physical destruction (shredding / pulverizing / drilling)',
                  conceptId: '4.2-destruction-certificates',
                  step: 0,
                },
                {
                  text: 'Crypto-erasure for SSDs & flash media',
                  conceptId: '4.2-sanitization-degaussing',
                  step: 1,
                },
                {
                  text: 'Certificate of Destruction for retired media',
                  conceptId: '4.2-destruction-certificates',
                  step: 3,
                },
              ].map((item) => (
                <li key={item.text}>
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId(item.conceptId), item.step)}
                    className="group w-full text-left flex items-start gap-2 rounded-lg px-2 py-1 -mx-2 hover:bg-[#F5ECFC]/90 transition-colors cursor-pointer"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#7D3FA0] shrink-0" />
                    <span className="flex-1 text-[13.5px] font-medium text-[#1E293B] group-hover:text-[#0F172A] leading-snug">
                      {item.text}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 mt-1 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Prominent Amber Exam Trap Callout: Degaussing = Magnetic HDD ONLY, NOT SSDs */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('4.2-sanitization-degaussing'), 2)}
              className={`mt-2.5 w-full text-left rounded-xl px-2.5 py-2 border flex items-center gap-2 transition-all cursor-pointer ${
                showExamTraps
                  ? 'bg-amber-50/95 border-amber-400 text-amber-950 shadow-[0_2px_10px_rgba(217,119,6,0.14)]'
                  : 'bg-[#F5ECFC]/80 border-purple-200 text-[#3B0764]'
              }`}
              title="Click to inspect the SY0-701 Degaussing vs. SSD Exam Trap"
            >
              <span className="px-1.5 py-0.5 rounded bg-amber-500 text-white text-[9.5px] font-extrabold tracking-wide flex items-center gap-0.5 shrink-0">
                <AlertTriangle className="w-2.5 h-2.5" />
                <span>TRAP</span>
              </span>
              <span className="text-[11.5px] font-extrabold leading-tight flex-1">
                Degaussing = Magnetic HDD ONLY, NOT SSDs
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            </motion.button>
          </section>
        </div>

        {/* ==================================================================
            CENTER COLUMN: 4-SEGMENT CIRCULAR ASSET LIFECYCLE WHEEL + CMDB HUB
           ================================================================== */}
        <div className="flex flex-col items-center justify-center py-1">
          <div className="relative w-[340px] h-[340px] sm:w-[385px] sm:h-[385px] xl:w-[408px] xl:h-[408px] flex items-center justify-center">
            {/* Inline Vector 4-Segment Curved Arrow Wheel + Layered GSAP MotionPath Packets */}
            <svg
              viewBox="0 0 440 440"
              className="w-full h-full overflow-visible select-none"
              fill="none"
              role="img"
              aria-label="4-Stage Hardware and Software Asset Lifecycle Wheel"
            >
              <defs>
                {/* userSpaceOnUse Gradients (strictly obeying SVG rule) */}
                <linearGradient id="wheelBlueGrad42" x1="55" y1="220" x2="230" y2="50" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1A56A0" />
                  <stop offset="100%" stopColor="#2870C8" />
                </linearGradient>
                <linearGradient id="wheelTealGrad42" x1="220" y1="50" x2="385" y2="225" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0C7C78" />
                  <stop offset="100%" stopColor="#149A95" />
                </linearGradient>
                <linearGradient id="wheelOrangeGrad42" x1="385" y1="220" x2="215" y2="390" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EA7326" />
                  <stop offset="100%" stopColor="#D35D1B" />
                </linearGradient>
                <linearGradient id="wheelPurpleGrad42" x1="220" y1="390" x2="55" y2="215" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#723794" />
                  <stop offset="100%" stopColor="#8C48B3" />
                </linearGradient>

                <filter id="wheelDropShadow42" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.13" />
                </filter>
                <filter id="packetGlow42" x="-90%" y="-90%" width="280%" height="280%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft Ambient Outer Engineering Ring */}
              <circle
                cx={CX}
                cy={CY}
                r="206"
                stroke="#94A3B8"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                opacity="0.35"
                className="wheel-ambient-ring-42"
              />

              {/* LAYER 1: 4 Colored Radial Spokes behind center medallion & badges */}
              <g filter="url(#wheelDropShadow42)">
                {WHEEL_SEGMENTS.map((seg) => (
                  <line
                    key={`spoke-${seg.num}`}
                    x1={seg.spokeStart[0]}
                    y1={seg.spokeStart[1]}
                    x2={seg.spokeEnd[0]}
                    y2={seg.spokeEnd[1]}
                    stroke={seg.strokeColor}
                    strokeWidth="19"
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* LAYER 2: 4 Curved Arrow Segments (01 Blue → 02 Teal → 03 Orange → 04 Purple) */}
              <g filter="url(#wheelDropShadow42)">
                {WHEEL_SEGMENTS.map((seg) => (
                  <g
                    key={`seg-${seg.num}`}
                    onClick={() => onSelectConcept(byId(seg.conceptId), 0)}
                    className="cursor-pointer transition-opacity hover:opacity-90"
                  >
                    <title>{`${seg.num}: ${seg.label} — Click to study`}</title>
                    <path d={seg.arcPath} fill={`url(#${seg.gradId})`} />
                  </g>
                ))}
              </g>

              {/* LAYER 3: Visible Subtle Flow Guides + GSAP MotionPath Packets (BEHIND numbered badges & center hub!) */}
              <g className="pointer-events-none">
                {WHEEL_SEGMENTS.map((seg, idx) => (
                  <g key={`flow-${seg.num}`}>
                    <path
                      id={seg.flowPathId}
                      d={seg.flowPath}
                      stroke="#FFFFFF"
                      strokeOpacity="0.3"
                      strokeWidth="2"
                      strokeDasharray="5 7"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {animationsEnabled && (
                      <circle
                        className={`wheel-packet-42-${idx}`}
                        r="5.2"
                        opacity={0}
                        fill={seg.packetFill}
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                        filter="url(#packetGlow42)"
                      />
                    )}
                  </g>
                ))}
              </g>

              {/* LAYER 4: 4 Elevated White Numbered Quadrant Badges (01, 02, 03, 04) */}
              {WHEEL_SEGMENTS.map((seg) => (
                <g
                  key={`badge-${seg.num}`}
                  transform={`translate(${seg.badgePos[0]}, ${seg.badgePos[1]})`}
                  onClick={() => onSelectConcept(byId(seg.conceptId), 0)}
                  className="cursor-pointer"
                  filter="url(#wheelDropShadow42)"
                >
                  <title>{`${seg.num}: ${seg.label}`}</title>
                  <circle r="31" fill="#FFFFFF" stroke={seg.strokeColor} strokeWidth="7.5" />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={seg.badgeTextColor}
                    fontSize="24"
                    fontWeight="900"
                    fontFamily="Inter, sans-serif"
                  >
                    {seg.num}
                  </text>
                </g>
              ))}
            </svg>

            {/* LAYER 5: Center Elevated White CMDB Medallion (Interactive HTML Button over SVG hub) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('4.2-enumeration-cmdb'), 2)}
              className="group absolute z-20 w-[184px] h-[184px] sm:w-[206px] sm:h-[206px] xl:w-[218px] xl:h-[218px] rounded-full bg-white border-[2.5px] border-[#1B2A3E] ring-[7px] ring-white/95 shadow-[0_14px_34px_rgba(15,23,42,0.18)] flex flex-col items-center justify-center px-3 text-center cursor-pointer focus:outline-none"
              title="Click to inspect CMDB, Component-Level Enumeration & Shadow IT Prevention"
            >
              {/* Cropped Studio Sprite Center from /assets/hero-42-cmdb-wheel.png */}
              <div className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] xl:w-[88px] xl:h-[88px] rounded-full overflow-hidden flex items-center justify-center bg-white mb-0.5 shrink-0">
                <img
                  src="/assets/hero-42-cmdb-wheel.png"
                  alt="CMDB Database and Asset Tracking Hub"
                  className="w-full h-full object-cover scale-[1.54] transition-transform duration-300 group-hover:scale-[1.6]"
                />
              </div>
              <div className="text-[12.5px] sm:text-[13.5px] xl:text-[14.5px] font-black tracking-[0.02em] text-[#111C2D] leading-[1.12] uppercase">
                CMDB &amp; ASSET
                <br />
                TRACKING
              </div>
              <div className="mt-1 text-[10.5px] sm:text-[11px] font-semibold text-[#334155] leading-tight">
                (Prevents Shadow IT)
              </div>
            </motion.button>
          </div>
        </div>

        {/* ==================================================================
            RIGHT COLUMN: 02 INVENTORY & TRACKING (Teal) + 03 LIFECYCLE & MAINTENANCE (Orange)
           ================================================================== */}
        <div className="flex flex-col justify-between gap-6 lg:gap-8">
          {/* TOP-RIGHT — INVENTORY & TRACKING (TEAL) */}
          <section className="group/sec relative rounded-2xl px-4 py-3.5 bg-white/55 hover:bg-white/85 backdrop-blur-[2px] border border-slate-200/80 hover:border-[#0E8A86]/45 shadow-[0_4px_18px_rgba(14,138,134,0.05)] transition-all">
            <div className="flex items-center justify-between gap-2 mb-3">
              <button
                type="button"
                onClick={() => onSelectConcept(byId('4.2-enumeration-cmdb'), 0)}
                className="text-left flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <span className="w-1.5 h-5 rounded-full bg-[#0E8A86] shrink-0" />
                <h2 className="text-[17px] xl:text-[18.5px] font-extrabold tracking-[0.02em] uppercase text-[#0E8A86] leading-none">
                  INVENTORY &amp; TRACKING
                </h2>
              </button>
              {renderStatusBadges(['4.2-enumeration-cmdb'])}
            </div>

            {/* 3 Bespoke Duotone Studio Icons */}
            <div className="flex items-center gap-5 sm:gap-6 mb-3 pl-1">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-enumeration-cmdb'), 1)}
                className="cursor-pointer focus:outline-none"
                title="Physical barcode & RFID asset tagging"
              >
                <BarcodeScannerIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-enumeration-cmdb'), 0)}
                className="cursor-pointer focus:outline-none"
                title="Automated discovery & component-level hardware enumeration"
              >
                <DiscoveryRadarIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-enumeration-cmdb'), 3)}
                className="cursor-pointer focus:outline-none"
                title="Software licensing & compliance tracking"
              >
                <LicenseComplianceIcon />
              </motion.button>
            </div>

            {/* Crisp Interactive Bullets (Exact wording from 4.2-Asset-Management.jpg) */}
            <ul className="space-y-1.5">
              {[
                {
                  text: 'Automated network enumeration & discovery',
                  tag: 'CPU/RAM/Drives',
                  step: 0,
                },
                {
                  text: 'Physical tagging (barcodes / RFID / serials)',
                  tag: 'Custody Tag',
                  step: 1,
                },
                {
                  text: 'Software licensing & compliance tracking',
                  tag: 'CMDB Auto-Fill',
                  step: 3,
                },
              ].map((item) => (
                <li key={item.text}>
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId('4.2-enumeration-cmdb'), item.step)}
                    className="group w-full text-left flex items-start gap-2 rounded-lg px-2 py-1 -mx-2 hover:bg-[#E6F7F5]/90 transition-colors cursor-pointer"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#0E8A86] shrink-0" />
                    <span className="flex-1 text-[13.5px] font-medium text-[#1E293B] group-hover:text-[#0F172A] leading-snug">
                      {item.text}
                      <span className="ml-1.5 inline-block align-middle text-[9.5px] font-mono-tech font-bold text-[#0B7774] bg-[#E6F7F5] border border-teal-200/90 px-1.5 py-[1px] rounded">
                        {item.tag}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 mt-1 text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* BOTTOM-RIGHT — LIFECYCLE & MAINTENANCE (ORANGE) */}
          <section className="group/sec relative rounded-2xl px-4 py-3.5 bg-white/55 hover:bg-white/85 backdrop-blur-[2px] border border-slate-200/80 hover:border-[#DF6B27]/45 shadow-[0_4px_18px_rgba(223,107,39,0.05)] transition-all">
            <div className="flex items-center justify-between gap-2 mb-3">
              <button
                type="button"
                onClick={() => onSelectConcept(byId('4.2-lifecycle-retention'), 0)}
                className="text-left flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <span className="w-1.5 h-5 rounded-full bg-[#DF6B27] shrink-0" />
                <h2 className="text-[17px] xl:text-[18.5px] font-extrabold tracking-[0.02em] uppercase text-[#DF6B27] leading-none">
                  LIFECYCLE &amp; MAINTENANCE
                </h2>
              </button>
              {renderStatusBadges(['4.2-lifecycle-retention'])}
            </div>

            {/* 3 Bespoke Duotone Studio Icons */}
            <div className="flex items-center gap-5 sm:gap-6 mb-3 pl-1">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-lifecycle-retention'), 0)}
                className="cursor-pointer focus:outline-none"
                title="Patching, vulnerability remediation & drift prevention"
              >
                <PatchGearShieldIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-lifecycle-retention'), 1)}
                className="cursor-pointer focus:outline-none"
                title="EOL/EOS tracking & legal Data Retention timelines"
              >
                <EolClockCalendarIcon />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('4.2-lifecycle-retention'), 3)}
                className="cursor-pointer focus:outline-none"
                title="Wiping & updating assets for internal reassignment"
              >
                <ReassignWipeMonitorIcon />
              </motion.button>
            </div>

            {/* Crisp Interactive Bullets (Exact wording from 4.2-Asset-Management.jpg + Messer Data Retention) */}
            <ul className="space-y-1.5">
              {[
                {
                  text: 'Patching & vulnerability remediation',
                  step: 0,
                },
                {
                  text: 'Configuration drift prevention',
                  step: 0,
                },
                {
                  text: 'EOL / EOS (End of Life/Support) tracking',
                  step: 0,
                },
                {
                  text: 'Wiping & updating for reassignment',
                  step: 3,
                },
              ].map((item) => (
                <li key={item.text}>
                  <button
                    type="button"
                    onClick={() => onSelectConcept(byId('4.2-lifecycle-retention'), item.step)}
                    className="group w-full text-left flex items-start gap-2 rounded-lg px-2 py-1 -mx-2 hover:bg-[#FFF2E4]/95 transition-colors cursor-pointer"
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#DF6B27] shrink-0" />
                    <span className="flex-1 text-[13.5px] font-medium text-[#1E293B] group-hover:text-[#0F172A] leading-snug">
                      {item.text}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 mt-1 text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Compact Prof Messer Audit Addition: Data Retention across Originals, Copies & DR */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('4.2-lifecycle-retention'), 2)}
              className="mt-2.5 w-full text-left rounded-xl px-2.5 py-1.5 bg-[#FFF2E4]/90 border border-orange-300/80 hover:border-[#DF6B27] text-[#9A3412] flex items-center justify-between gap-2 transition-colors cursor-pointer"
              title="Click to study Data Retention across Originals, Copies & DR Backups"
            >
              <span className="text-[11px] font-bold leading-tight">
                Data Retention: Originals, Copies &amp; DR Backups
              </span>
              <span className="text-[9.5px] font-mono-tech font-extrabold text-[#DF6B27] shrink-0">3–7+ YR →</span>
            </motion.button>
          </section>
        </div>
      </div>
    </div>
  );
};

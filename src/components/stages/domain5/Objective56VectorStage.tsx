import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_5_6 } from '../../../data/objectives/domain5/obj_5_6';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_5_6.concepts.find((c) => c.id === id) ?? OBJ_5_6.concepts[0];

/* ============================================================================
   BESPOKE HEADER ICONS (White Crisp Vector Chrome matching 5.6 JPG)
   ============================================================================ */

const PhishingHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 26 26" className="w-[22px] h-[22px] shrink-0" fill="none" aria-hidden="true">
    <rect x="3" y="8.5" width="20" height="13.5" rx="2.2" stroke="#FFFFFF" strokeWidth="1.8" fill="rgba(255,255,255,0.14)" />
    <path d="M4 9.5L13 15.5L22 9.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 3V10.5C13 11.9 14.1 13 15.5 13C16.9 13 18 11.9 18 10.5V9.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M16.7 10.6L18 9.2L19.1 10.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AnomaliesHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 26 26" className="w-[22px] h-[22px] shrink-0" fill="none" aria-hidden="true">
    <path d="M3.5 8V5.5C3.5 4.4 4.4 3.5 5.5 3.5H8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18 3.5H20.5C21.6 3.5 22.5 4.4 22.5 5.5V8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M3.5 18V20.5C3.5 21.6 4.4 22.5 5.5 22.5H8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18 22.5H20.5C21.6 22.5 22.5 21.6 22.5 20.5V18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M5.5 13C7.4 9.7 10 8 13 8C16 8 18.6 9.7 20.5 13C18.6 16.3 16 18 13 18C10 18 7.4 16.3 5.5 13Z"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      fill="rgba(255,255,255,0.14)"
    />
    <circle cx="13" cy="13" r="2.5" fill="#FFFFFF" />
  </svg>
);

const HygieneHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 26 26" className="w-[22px] h-[22px] shrink-0" fill="none" aria-hidden="true">
    <path d="M7.5 11V8C7.5 5.5 9.5 3.5 12 3.5C14.5 3.5 16.5 5.5 16.5 8V11" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="4.5" y="11" width="15" height="11" rx="2.4" stroke="#FFFFFF" strokeWidth="1.8" fill="rgba(255,255,255,0.14)" />
    <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
    <path d="M12 16.8V19" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="20.2" cy="18.5" r="2.4" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M18.3 20.2L15.8 22.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const ExecutionHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 26 26" className="w-[22px] h-[22px] shrink-0" fill="none" aria-hidden="true">
    <rect x="5" y="5" width="16" height="18" rx="2.2" stroke="#FFFFFF" strokeWidth="1.8" fill="rgba(255,255,255,0.14)" />
    <rect x="9.5" y="3" width="7" height="3.8" rx="1.2" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M9 18.5V15.5M13 18.5V12.5M17 18.5V10.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   BESPOKE DUOTONE ROW ICONS (16 Custom Studio Vectors matching 5.6 JPG)
   ============================================================================ */

/* Blue — Phishing Campaigns */
const SimulatedLuresIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="12" width="24" height="16" rx="2.5" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.8" />
    <path d="M5 13L16 20.5L27 13" stroke="#1E4E8C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 4V14.5C16 16.2 17.3 17.5 19 17.5C20.7 17.5 22 16.2 22 14.5V13.3" stroke="#1D63B8" strokeWidth="2" strokeLinecap="round" />
    <path d="M20.5 14.3L22 12.6L23.4 14.3" stroke="#1D63B8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const UrgencySpoofingIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M15.6 6.8L4.8 25.5C4.2 26.6 5 28 6.2 28H27.8C29 28 29.8 26.6 29.2 25.5L18.4 6.8C17.8 5.7 16.2 5.7 15.6 6.8Z"
      fill="#3B82F6"
      fillOpacity="0.22"
      stroke="#1E4E8C"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M17 10L8.5 25H25.5L17 10Z"
      fill="#1D63B8"
    />
    <path d="M17 14.5V19.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="17" cy="22.6" r="1.3" fill="#FFFFFF" />
  </svg>
);

const ReportPhishClickIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path d="M13 6V9.2M7.2 8.8L9.6 11M18.8 8.8L16.4 11M5.5 14.5H8.8" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M13.5 13.5L17.8 27L20.6 21.8L26.2 25.2L28 22.8L22.5 19.3L27.2 16.8L13.5 13.5Z"
      fill="#93C5FD"
      stroke="#1E4E8C"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const MicroTrainingIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <circle cx="11.5" cy="14" r="4" fill="#60A5FA" stroke="#1E4E8C" strokeWidth="1.8" />
    <path d="M5 27C5.4 22.5 8 20.2 11.5 20.2C15 20.2 17.6 22.5 18 27" fill="#3B82F6" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="16.5" y="6.5" width="13.5" height="10.5" rx="2.4" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.7" />
    <path d="M19.5 10.2H27M19.5 13.3H24.5" stroke="#1D63B8" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

/* Teal — Spotting Anomalies */
const InsiderThreatIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <circle cx="13.5" cy="11.5" r="4.5" fill="#14B8A6" stroke="#0F5252" strokeWidth="1.8" />
    <path d="M5.5 26.5C6.2 21.5 9.2 19 13.5 19C16.2 19 18.4 20 19.8 21.8" fill="#5EEAD4" stroke="#0F5252" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M23.5 15.5L17.8 26.5H29.2L23.5 15.5Z" fill="#CCFBF1" stroke="#0F5252" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M23.5 19.6V22.5" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="23.5" cy="24.5" r="1" fill="#0E8A86" />
  </svg>
);

const PretextingVishingIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M8.5 11.2C7.4 12.3 7.1 14 7.7 15.6C9.6 20.4 13.6 24.4 18.4 26.3C20 26.9 21.7 26.6 22.8 25.5L24.7 23.6C25.3 23 25.3 22 24.6 21.5L21.5 19.4C20.9 19 20.1 19.1 19.6 19.6L18.4 20.8C16.1 19.6 14.4 17.9 13.2 15.6L14.4 14.4C14.9 13.9 15 13.1 14.6 12.5L12.5 9.4C12 8.7 11 8.7 10.4 9.3L8.5 11.2Z"
      fill="#14B8A6"
      stroke="#0F5252"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <rect x="17.5" y="6" width="12" height="9" rx="4.2" fill="#CCFBF1" stroke="#0F5252" strokeWidth="1.7" />
    <circle cx="20.8" cy="10.5" r="1" fill="#0F5252" />
    <circle cx="23.5" cy="10.5" r="1" fill="#0F5252" />
    <circle cx="26.2" cy="10.5" r="1" fill="#0F5252" />
  </svg>
);

const TailgatingIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="17.5" y="6" width="11" height="21" rx="1.6" fill="#CCFBF1" stroke="#0F5252" strokeWidth="1.8" />
    <circle cx="25.5" cy="16.5" r="1.1" fill="#0F5252" />
    <circle cx="11.5" cy="10.5" r="2.7" fill="#14B8A6" stroke="#0F5252" strokeWidth="1.6" />
    <path d="M11.5 14V20.5M11.5 16L15.8 18.2M11.5 16L7.5 18.5M11.5 20.5L15 26.5M11.5 20.5L8.2 26.5" stroke="#0F5252" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const UnknownUsbIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M17.5 7.5L23.5 13.5L13.5 23.5C12.2 24.8 10 24.8 8.7 23.5L7.5 22.3C6.2 21 6.2 18.8 7.5 17.5L17.5 7.5Z"
      fill="#5EEAD4"
      stroke="#0F5252"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M19.8 9.8L23.5 6.1L27.9 10.5L24.2 14.2" fill="#CCFBF1" stroke="#0F5252" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M24 18L18.8 27.5H29.2L24 18Z" fill="#0E8A86" stroke="#0F5252" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M24 21.5V24" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="24" cy="25.8" r="0.85" fill="#FFFFFF" />
  </svg>
);

/* Orange — Daily Hygiene */
const PasswordMfaIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="10" width="23" height="11" rx="2.5" fill="#FFEDD5" stroke="#9A3412" strokeWidth="1.8" />
    <circle cx="8.8" cy="15.5" r="1.4" fill="#C2410C" />
    <circle cx="13" cy="15.5" r="1.4" fill="#C2410C" />
    <circle cx="17.2" cy="15.5" r="1.4" fill="#C2410C" />
    <circle cx="21.4" cy="15.5" r="1.4" fill="#C2410C" />
    <path d="M22.2 19.5V17.8C22.2 16.5 23.2 15.5 24.5 15.5C25.8 15.5 26.8 16.5 26.8 17.8V19.5" stroke="#9A3412" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="20.2" y="19.5" width="8.6" height="7.5" rx="1.8" fill="#FB923C" stroke="#9A3412" strokeWidth="1.7" />
    <circle cx="24.5" cy="23.2" r="1.1" fill="#FFFFFF" />
  </svg>
);

const CleanDeskIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="8.5" y="6.5" width="15" height="10.5" rx="1.8" fill="#FFEDD5" stroke="#9A3412" strokeWidth="1.8" />
    <path d="M16 17V19.5M12.5 19.5H19.5" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="4.5" y="19.5" width="25" height="3.2" rx="1.2" fill="#FB923C" stroke="#9A3412" strokeWidth="1.7" />
    <path d="M7.5 22.8V28M26.5 22.8V28" stroke="#9A3412" strokeWidth="1.9" strokeLinecap="round" />
    <rect x="21.5" y="14.5" width="5.5" height="5" rx="0.8" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.4" />
  </svg>
);

const RemoteWifiIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path d="M5.5 13.5C10.8 8.8 19.2 8.8 24.5 13.5" stroke="#DF6B27" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M8.8 17C12.3 13.9 17.7 13.9 21.2 17" stroke="#DF6B27" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M12.2 20.5C13.8 19.1 16.2 19.1 17.8 20.5" stroke="#9A3412" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="15" cy="23.5" r="1.6" fill="#9A3412" />
    <path d="M24 16.5L29 18.5V22.8C29 25.5 27 27.6 24 28.8C21 27.6 19 25.5 19 22.8V18.5L24 16.5Z" fill="#FFEDD5" stroke="#9A3412" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M22.2 22.8L23.5 24.1L26 21.3" stroke="#DF6B27" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ScreenPrivacyIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="4.5" y="7" width="21" height="15" rx="2.2" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
    <rect x="7.5" y="10" width="15" height="9" rx="1" fill="#FFF7ED" />
    <path d="M15 22V26M10.5 26H19.5" stroke="#9A3412" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M23.5 18.5V16.8C23.5 15.6 24.4 14.7 25.6 14.7C26.8 14.7 27.7 15.6 27.7 16.8V18.5" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="21.5" y="18.5" width="8.2" height="7.2" rx="1.6" fill="#DF6B27" stroke="#9A3412" strokeWidth="1.6" />
    <circle cx="25.6" cy="22" r="1" fill="#FFFFFF" />
  </svg>
);

/* Purple — Program Execution */
const RoleTrainingIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="13" y="6" width="16" height="11" rx="1.8" fill="#F3E8FF" stroke="#5B21B6" strokeWidth="1.7" />
    <path d="M16 13.5L19.5 10.5L22.5 12.2L26 8.8" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9" cy="11" r="2.7" fill="#A855F7" stroke="#5B21B6" strokeWidth="1.6" />
    <path d="M5.5 22C5.8 18.2 7.2 16.5 9 16.5C11 16.5 12.5 17.5 14 16" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="17.5" cy="22.5" r="2" fill="#D8B4FE" stroke="#5B21B6" strokeWidth="1.5" />
    <circle cx="24.5" cy="22.5" r="2" fill="#D8B4FE" stroke="#5B21B6" strokeWidth="1.5" />
    <path d="M14.5 28C14.8 26 16 25 17.5 25C19 25 20.2 26 20.5 28M21.5 28C21.8 26 23 25 24.5 25C26 25 27.2 26 27.5 28" stroke="#5B21B6" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const OnboardingRefreshIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path d="M26.5 15.5C25.8 10.5 21.8 6.8 16.8 6.8C12.8 6.8 9.4 9.1 7.9 12.5" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M23.8 13.5L26.8 16L29 12.8" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.5 18.5C8.2 23.5 12.2 27.2 17.2 27.2C21.2 27.2 24.6 24.9 26.1 21.5" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M10.2 20.5L7.2 18L5 21.2" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="17" cy="17" r="4.2" fill="#E9D5FF" stroke="#5B21B6" strokeWidth="1.7" />
    <circle cx="17" cy="17" r="1.5" fill="#7D3FA0" />
  </svg>
);

const ClickMetricsIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path d="M6 27.5H28.5M6 27.5V7.5" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="9.5" y="20" width="3.5" height="7.5" rx="0.8" fill="#D8B4FE" stroke="#5B21B6" strokeWidth="1.4" />
    <rect x="15.2" y="16.5" width="3.5" height="11" rx="0.8" fill="#C084FC" stroke="#5B21B6" strokeWidth="1.4" />
    <rect x="21" y="12.5" width="3.5" height="15" rx="0.8" fill="#9333EA" stroke="#5B21B6" strokeWidth="1.4" />
    <path d="M9.5 16L15.5 12.5L20 14L26.5 8" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23.5 8H26.5V11" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AiScamIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path d="M15 9V6.5" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="15" cy="5.8" r="1.4" fill="#9333EA" />
    <rect x="7" y="10.5" width="16" height="14" rx="4" fill="#E9D5FF" stroke="#5B21B6" strokeWidth="1.8" />
    <circle cx="12" cy="16.5" r="1.7" fill="#5B21B6" />
    <circle cx="18" cy="16.5" r="1.7" fill="#5B21B6" />
    <path d="M12.2 21H17.8" stroke="#5B21B6" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="21" y="6.5" width="8.5" height="7" rx="2" fill="#9333EA" stroke="#5B21B6" strokeWidth="1.5" />
    <path d="M23.2 10H27.3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   MEASURED CURVED BRANCH DATA STRUCTURE
   ============================================================================ */

interface BranchGeometry {
  id: 'tl' | 'tr' | 'bl' | 'br';
  pathId: string;
  d: string;
  startX: number;
  startY: number;
  stroke: string;
  pulseFill: string;
  markerId: string;
}

interface MeasuredOverlay {
  width: number;
  height: number;
  branches: BranchGeometry[];
}

const makeSmoothBranch = (x1: number, y1: number, x2: number, y2: number): string => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.abs(dy) < 6) {
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  const midX = x1 + dx * 0.5;
  const dirX = dx >= 0 ? 1 : -1;
  const dirY = dy >= 0 ? 1 : -1;
  const rad = Math.min(20, Math.abs(dy) / 2, Math.abs(midX - x1) * 0.82);

  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `L ${(midX - dirX * rad).toFixed(1)} ${y1.toFixed(1)}`,
    `Q ${midX.toFixed(1)} ${y1.toFixed(1)} ${midX.toFixed(1)} ${(y1 + dirY * rad).toFixed(1)}`,
    `L ${midX.toFixed(1)} ${(y2 - dirY * rad).toFixed(1)}`,
    `Q ${midX.toFixed(1)} ${y2.toFixed(1)} ${(midX + dirX * rad).toFixed(1)} ${y2.toFixed(1)}`,
    `L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
  ].join(' ');
};

/* ============================================================================
   MAIN COMPONENT — OBJECTIVE 5.6 VECTOR STAGE (1:1 FROM 5.6 JPG)
   ============================================================================ */

export const Objective56VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const medallionRef = useRef<HTMLButtonElement>(null);
  const cardTLRef = useRef<HTMLElement>(null);
  const cardTRRef = useRef<HTMLElement>(null);
  const cardBLRef = useRef<HTMLElement>(null);
  const cardBRRef = useRef<HTMLElement>(null);

  const [overlay, setOverlay] = useState<MeasuredOverlay>({
    width: 0,
    height: 0,
    branches: [],
  });

  const recomputeBranches = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setOverlay({ width: 0, height: 0, branches: [] });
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
        cx: r.left - sRect.left + r.width / 2,
        cy: r.top - sRect.top + r.height / 2,
        w: r.width,
        h: r.height,
      };
    };

    const med = rel(medallionRef.current);
    const tl = rel(cardTLRef.current);
    const tr = rel(cardTRRef.current);
    const bl = rel(cardBLRef.current);
    const br = rel(cardBRRef.current);

    if (!med || !tl || !tr || !bl || !br || med.w < 40) return;

    const radius = med.w / 2 + 4;
    const attachDY = radius * 0.32;
    const attachDX = Math.sqrt(Math.max(1, radius * radius - attachDY * attachDY));

    const tlStartX = med.cx - attachDX;
    const tlStartY = med.cy - attachDY;
    const blStartX = med.cx - attachDX;
    const blStartY = med.cy + attachDY;
    const trStartX = med.cx + attachDX;
    const trStartY = med.cy - attachDY;
    const brStartX = med.cx + attachDX;
    const brStartY = med.cy + attachDY;

    const branches: BranchGeometry[] = [
      {
        id: 'tl',
        pathId: 'fw56-branch-tl',
        d: makeSmoothBranch(tlStartX, tlStartY, tl.right + 7, tl.top + tl.h * 0.56),
        startX: tlStartX,
        startY: tlStartY,
        stroke: '#1D63B8',
        pulseFill: '#60A5FA',
        markerId: 'fw56-arrow-blue',
      },
      {
        id: 'tr',
        pathId: 'fw56-branch-tr',
        d: makeSmoothBranch(trStartX, trStartY, tr.left - 7, tr.top + tr.h * 0.56),
        startX: trStartX,
        startY: trStartY,
        stroke: '#0E8A86',
        pulseFill: '#2DD4BF',
        markerId: 'fw56-arrow-teal',
      },
      {
        id: 'bl',
        pathId: 'fw56-branch-bl',
        d: makeSmoothBranch(blStartX, blStartY, bl.right + 7, bl.top + bl.h * 0.44),
        startX: blStartX,
        startY: blStartY,
        stroke: '#DF6B27',
        pulseFill: '#FB923C',
        markerId: 'fw56-arrow-orange',
      },
      {
        id: 'br',
        pathId: 'fw56-branch-br',
        d: makeSmoothBranch(brStartX, brStartY, br.left - 7, br.top + br.h * 0.44),
        startX: brStartX,
        startY: brStartY,
        stroke: '#7D3FA0',
        pulseFill: '#C084FC',
        markerId: 'fw56-arrow-purple',
      },
    ];

    setOverlay({
      width: sRect.width,
      height: sRect.height,
      branches,
    });
  };

  useLayoutEffect(() => {
    recomputeBranches();
    const ro = new ResizeObserver(() => recomputeBranches());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeBranches);
    const t = window.setTimeout(recomputeBranches, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeBranches);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeBranches());
  }, []);

  // GSAP MotionPath glowing pulses + medallion wireless pulse rings
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const scope = stageRef.current;
      if (!scope) return;

      // 1. Animate 2 staggered glowing pulses per measured branch (zero delay, zero stray (0,0) orbs)
      if (overlay.branches.length > 0) {
        overlay.branches.forEach((branch, branchIdx) => {
          const pathEl = scope.querySelector(`#${branch.pathId}`) as SVGPathElement | null;
          if (!pathEl) return;
          const dAttr = pathEl.getAttribute('d');
          const box = pathEl.getBoundingClientRect();
          if (!dAttr || (box.width === 0 && box.height === 0)) return;

          const offsets = [0.05 + branchIdx * 0.08, 0.55 + branchIdx * 0.08];
          offsets.forEach((offset, pIdx) => {
            const orb = scope.querySelector(`.fw56-orb-${branch.id}-${pIdx}`);
            if (!orb) return;

            const tween = gsap.to(orb, {
              duration: 2.6,
              repeat: -1,
              ease: 'power1.inOut',
              motionPath: {
                path: pathEl,
                align: pathEl,
                alignOrigin: [0.5, 0.5],
              },
            });
            tween.progress(offset % 1);
            gsap.set(orb, { opacity: 1 });
          });
        });
      }

      // 2. Concentric wireless pulse rings radiating smoothly from center medallion
      const ring1 = scope.querySelector('.fw56-pulse-ring-1');
      const ring2 = scope.querySelector('.fw56-pulse-ring-2');
      if (ring1) {
        gsap.fromTo(
          ring1,
          { scale: 0.92, opacity: 0.55, transformOrigin: '50% 50%' },
          { scale: 1.15, opacity: 0, duration: 2.8, repeat: -1, ease: 'power1.out' },
        );
      }
      if (ring2) {
        const r2 = gsap.fromTo(
          ring2,
          { scale: 0.92, opacity: 0.55, transformOrigin: '50% 50%' },
          { scale: 1.15, opacity: 0, duration: 2.8, repeat: -1, ease: 'power1.out' },
        );
        r2.progress(0.5);
      }
    },
    { scope: stageRef, dependencies: [overlay, animationsEnabled], revertOnUpdate: true },
  );

  const renderHeaderStatus = (conceptId: string, trapAccent = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    const showTrap = showExamTraps && (concept.isExamTrap || trapAccent);
    if (!mastered && !showTrap) return null;

    return (
      <div className="flex items-center gap-1.5 shrink-0">
        {showTrap && (
          <span
            className="px-1.5 h-5 rounded-full bg-amber-400 text-[#0F172A] text-[9.5px] font-black flex items-center gap-0.5 shadow-xs ring-1 ring-white/70"
            title={concept.examTrap || 'High-yield SY0-701 Exam Trap'}
          >
            <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
            <span>TRAP</span>
          </span>
        )}
        {mastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs ring-2 ring-white/85"
            title="Concept mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1340px] mx-auto px-3 sm:px-5 pt-1 pb-6 select-none"
    >
      {/* DOM-Measured Curved Colored SVG Branches + Glowing GSAP Pulses (Layered behind cards & medallion) */}
      {overlay.width > 0 && overlay.branches.length > 0 && (
        <svg
          width={overlay.width}
          height={overlay.height}
          viewBox={`0 0 ${overlay.width} ${overlay.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-0 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <marker id="fw56-arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#1D63B8" />
            </marker>
            <marker id="fw56-arrow-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
            </marker>
            <marker id="fw56-arrow-orange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#DF6B27" />
            </marker>
            <marker id="fw56-arrow-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#7D3FA0" />
            </marker>
            <filter id="fw56OrbGlow" x="-90%" y="-90%" width="280%" height="280%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {overlay.branches.map((branch) => (
            <g key={branch.id}>
              {/* Subtle white halo for blueprint grid contrast */}
              <path
                d={branch.d}
                stroke="#FFFFFF"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                opacity="0.88"
              />
              {/* Main crisp colored branch */}
              <path
                id={branch.pathId}
                d={branch.d}
                stroke={branch.stroke}
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
                markerEnd={`url(#${branch.markerId})`}
              />
              {/* Solid anchor node on medallion outer rim */}
              <circle
                cx={branch.startX}
                cy={branch.startY}
                r="5.5"
                fill={branch.stroke}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              {/* GSAP MotionPath pulses — initialized hidden (opacity 0), revealed after alignment */}
              {animationsEnabled && (
                <>
                  <circle
                    className={`fw56-orb-${branch.id}-0`}
                    r="4.4"
                    fill={branch.pulseFill}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    filter="url(#fw56OrbGlow)"
                    opacity={0}
                  />
                  <circle
                    className={`fw56-orb-${branch.id}-1`}
                    r="3.8"
                    fill={branch.pulseFill}
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    filter="url(#fw56OrbGlow)"
                    opacity={0}
                  />
                </>
              )}
            </g>
          ))}
        </svg>
      )}

      {/* 3-Column Hub-and-Spoke Architecture matching 5.6-Security-Awareness-Practices.jpg */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_326px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_362px_minmax(0,1fr)] gap-5 lg:gap-11 xl:gap-14 items-center">
        {/* ====================================================================
            LEFT COLUMN: TOP-LEFT BLUE + BOTTOM-LEFT ORANGE
           ==================================================================== */}
        <div className="flex flex-col gap-4">
          {/* TOP-LEFT BLUE CARD — PHISHING CAMPAIGNS */}
          <section
            ref={cardTLRef}
            className="rounded-[15px] bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#1A5DB0] via-[#1E64B5] to-[#2872CA] px-4 py-2.5 flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <PhishingHeaderIcon />
                <h2 className="text-[14.5px] font-extrabold tracking-[0.03em] uppercase leading-none">
                  PHISHING CAMPAIGNS
                </h2>
              </div>
              {renderHeaderStatus('5-6-phishing-telemetry', true)}
            </div>

            <div className="p-2.5 space-y-1">
              {/* Row 1 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-phishing-telemetry'), 0)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#EFF6FF] transition-colors text-left cursor-pointer"
              >
                <SimulatedLuresIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#1D63B8] leading-snug">
                    Simulated Lures
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Regular realistic mock attacks
                  </div>
                </div>
              </motion.button>

              {/* Row 2 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-phishing-telemetry'), 1)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#EFF6FF] transition-colors text-left cursor-pointer"
              >
                <UrgencySpoofingIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#1D63B8] leading-snug">
                    Recognizing Urgency &amp; Spoofing
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Urgent tones, fake domains
                  </div>
                </div>
              </motion.button>

              {/* Row 3 with Highlighted Blue 'Report Phish' Pill */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-phishing-telemetry'), 1)}
                className="group w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-[10px] hover:bg-[#EFF6FF] transition-colors text-left cursor-pointer"
              >
                <ReportPhishClickIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#1D63B8] leading-snug">
                    One-Click &lsquo;Report Phish&rsquo; Button
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    With highlighted [!] Report Phish
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] bg-gradient-to-b from-[#2974CE] to-[#1B5EB0] text-white text-[11px] font-bold shadow-[0_2px_6px_rgba(29,99,184,0.32)] group-hover:brightness-110 transition-all">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Report Phish</span>
                </span>
              </motion.button>

              {/* Row 4 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-phishing-telemetry'), 2)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#EFF6FF] transition-colors text-left cursor-pointer"
              >
                <MicroTrainingIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#1D63B8] leading-snug">
                    Just-in-Time Micro-Training
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Fast bite-sized feedback on missed lures
                  </div>
                </div>
              </motion.button>
            </div>
          </section>

          {/* BOTTOM-LEFT ORANGE CARD — DAILY HYGIENE */}
          <section
            ref={cardBLRef}
            className="rounded-[15px] bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#D45E1C] via-[#DF6B27] to-[#EA7832] px-4 py-2.5 flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <HygieneHeaderIcon />
                <h2 className="text-[14.5px] font-extrabold tracking-[0.03em] uppercase leading-none">
                  DAILY HYGIENE
                </h2>
              </div>
              {renderHeaderStatus('5-6-wfh-gpo-hygiene')}
            </div>

            <div className="p-2.5 space-y-1">
              {/* Row 1 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-wfh-gpo-hygiene'), 2)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FFF7ED] transition-colors text-left cursor-pointer"
              >
                <PasswordMfaIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#C2410C] leading-snug">
                    Password Managers &amp; MFA
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Strong credentials, 2FA enforcement
                  </div>
                </div>
              </motion.button>

              {/* Row 2 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-wfh-gpo-hygiene'), 0)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FFF7ED] transition-colors text-left cursor-pointer"
              >
                <CleanDeskIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#C2410C] leading-snug">
                    Clean Desk Policy
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Locked screens, secure document shredding
                  </div>
                </div>
              </motion.button>

              {/* Row 3 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-wfh-gpo-hygiene'), 1)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FFF7ED] transition-colors text-left cursor-pointer"
              >
                <RemoteWifiIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#C2410C] leading-snug">
                    Hybrid &amp; Remote Wi-Fi
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Secure VPN &amp; zero-trust connections
                  </div>
                </div>
              </motion.button>

              {/* Row 4 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-wfh-gpo-hygiene'), 0)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FFF7ED] transition-colors text-left cursor-pointer"
              >
                <ScreenPrivacyIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#C2410C] leading-snug">
                    Screen Privacy
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Privacy filters, locking devices when away
                  </div>
                </div>
              </motion.button>
            </div>
          </section>
        </div>

        {/* ====================================================================
            CENTER HUB: CIRCULAR MEDALLION — THE HUMAN FIREWALL
           ==================================================================== */}
        <div className="relative flex items-center justify-center py-2">
          {/* Concentric animated wireless pulse rings behind circular medallion */}
          {animationsEnabled && (
            <svg
              viewBox="0 0 400 400"
              className="absolute w-[360px] h-[360px] xl:w-[396px] xl:h-[396px] pointer-events-none overflow-visible"
              aria-hidden="true"
            >
              <circle
                className="fw56-pulse-ring-1"
                cx="200"
                cy="200"
                r="172"
                fill="none"
                stroke="#1E64B5"
                strokeWidth="2.2"
                strokeDasharray="10 7"
              />
              <circle
                className="fw56-pulse-ring-2"
                cx="200"
                cy="200"
                r="172"
                fill="none"
                stroke="#0E8A86"
                strokeWidth="2"
              />
            </svg>
          )}

          {/* True Circular Double-Ring Medallion matching 5.6 JPG */}
          <motion.button
            ref={medallionRef}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onSelectConcept(byId('5-6-opsec-situational'), 0)}
            title="Click to inspect Situational Awareness, OPSEC & Culture of Blameless Reporting"
            className="group relative z-10 w-[312px] h-[312px] xl:w-[348px] xl:h-[348px] rounded-full bg-white border-[2px] border-[#1E293B] p-[8px] shadow-[0_14px_38px_rgba(15,23,42,0.13)] cursor-pointer flex items-center justify-center transition-shadow hover:shadow-[0_18px_46px_rgba(30,100,181,0.20)]"
          >
            {/* Mastery / Exam Trap indicator on top-right rim */}
            {(masteredIds.includes('5-6-opsec-situational') ||
              (showExamTraps && byId('5-6-opsec-situational').isExamTrap)) && (
              <div className="absolute top-3 right-5 z-20 flex items-center gap-1">
                {masteredIds.includes('5-6-opsec-situational') && (
                  <span
                    className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
                    title="Concept mastered"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
              </div>
            )}

            {/* Inner crisp blue structural ring matching 5.6 JPG */}
            <div className="w-full h-full rounded-full border-[4px] border-[#1D63B8] bg-gradient-to-b from-white via-[#F9FBFE] to-[#F1F6FC] flex flex-col items-center justify-center px-5 text-center">
              {/* Hero Graphic */}
              <div className="relative w-[164px] h-[164px] xl:w-[186px] xl:h-[186px] -mt-2 flex items-center justify-center">
                <img
                  src="/assets/hero-56-human-firewall.png"
                  alt="The Human Firewall Shield Emblem"
                  className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(29,99,184,0.22)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Main Medallion Title */}
              <h2 className="mt-1.5 text-[16px] xl:text-[18px] font-black tracking-[0.02em] text-[#0F172A] leading-tight uppercase">
                THE HUMAN FIREWALL
              </h2>

              {/* Culture of Blameless Reporting Pill */}
              <span className="mt-1.5 inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-[#F1F5F9] border border-[#1E64B5]/55 text-[#1E3A5F] text-[11px] xl:text-[11.5px] font-semibold tracking-tight shadow-2xs group-hover:bg-[#EBF4FF] group-hover:border-[#1D63B8] transition-colors">
                (Culture of Blameless Reporting)
              </span>
            </div>
          </motion.button>
        </div>

        {/* ====================================================================
            RIGHT COLUMN: TOP-RIGHT TEAL + BOTTOM-RIGHT PURPLE
           ==================================================================== */}
        <div className="flex flex-col gap-4">
          {/* TOP-RIGHT TEAL CARD — SPOTTING ANOMALIES */}
          <section
            ref={cardTRRef}
            className="rounded-[15px] bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#0C7E7A] via-[#0E8A86] to-[#139994] px-4 py-2.5 flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <AnomaliesHeaderIcon />
                <h2 className="text-[14.5px] font-extrabold tracking-[0.03em] uppercase leading-none">
                  SPOTTING ANOMALIES
                </h2>
              </div>
              {renderHeaderStatus('5-6-anomalous-behaviors', true)}
            </div>

            <div className="p-2.5 space-y-1">
              {/* Row 1 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-anomalous-behaviors'), 3)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#F0FDFA] transition-colors text-left cursor-pointer"
              >
                <InsiderThreatIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#0C7E7A] leading-snug">
                    Insider Threat Signs
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Unusual data access &amp; behavioral shifts
                  </div>
                </div>
              </motion.button>

              {/* Row 2 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-opsec-situational'), 3)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#F0FDFA] transition-colors text-left cursor-pointer"
              >
                <PretextingVishingIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#0C7E7A] leading-snug">
                    Pretexting &amp; Vishing
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Phone fraud, social engineering
                  </div>
                </div>
              </motion.button>

              {/* Row 3 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-anomalous-behaviors'), 1)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#F0FDFA] transition-colors text-left cursor-pointer"
              >
                <TailgatingIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#0C7E7A] leading-snug">
                    Physical Tailgating
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Unauthorized entry &amp; badge-in compliance
                  </div>
                </div>
              </motion.button>

              {/* Row 4 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-opsec-situational'), 2)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#F0FDFA] transition-colors text-left cursor-pointer"
              >
                <UnknownUsbIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#0C7E7A] leading-snug">
                    Unknown USBs &amp; Propped Doors
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Untrusted flash drives, cables &amp; physical lures
                  </div>
                </div>
              </motion.button>
            </div>
          </section>

          {/* BOTTOM-RIGHT PURPLE CARD — PROGRAM EXECUTION */}
          <section
            ref={cardBRRef}
            className="rounded-[15px] bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.08)] overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[#6F3393] via-[#7D3FA0] to-[#8C4CB2] px-4 py-2.5 flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <ExecutionHeaderIcon />
                <h2 className="text-[14.5px] font-extrabold tracking-[0.03em] uppercase leading-none">
                  PROGRAM EXECUTION
                </h2>
              </div>
              {renderHeaderStatus('5-6-role-third-party-training', true)}
            </div>

            <div className="p-2.5 space-y-1">
              {/* Row 1 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-role-third-party-training'), 1)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FAF5FF] transition-colors text-left cursor-pointer"
              >
                <RoleTrainingIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#6F3393] leading-snug">
                    Role-Based Training
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Specialized tracks for Devs, Admins, Execs
                  </div>
                </div>
              </motion.button>

              {/* Row 2 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-role-third-party-training'), 0)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FAF5FF] transition-colors text-left cursor-pointer"
              >
                <OnboardingRefreshIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#6F3393] leading-snug">
                    Onboarding &amp; Annual Refreshers
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Continuous educational cycle
                  </div>
                </div>
              </motion.button>

              {/* Row 3 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-phishing-telemetry'), 2)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FAF5FF] transition-colors text-left cursor-pointer"
              >
                <ClickMetricsIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#6F3393] leading-snug">
                    Click-Rate Metrics &amp; Reporting
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Tracking failure rates &amp; reporting speed
                  </div>
                </div>
              </motion.button>

              {/* Row 4 */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('5-6-role-third-party-training'), 3)}
                className="group w-full flex items-center gap-3 px-2.5 py-1.5 rounded-[10px] hover:bg-[#FAF5FF] transition-colors text-left cursor-pointer"
              >
                <AiScamIcon />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#6F3393] leading-snug">
                    AI-Scam Updates
                  </div>
                  <div className="text-[11.5px] text-[#475569] leading-snug">
                    Awareness of deepfakes and AI-driven phishing
                  </div>
                </div>
              </motion.button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

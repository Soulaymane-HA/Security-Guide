import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_4_7 } from '../../../data/objectives/domain4/obj_4_7';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_4_7.concepts.find((c) => c.id === id) ?? OBJ_4_7.concepts[0];

/* ============================================================================
   BESPOKE STUDIO DUOTONE VECTOR ICONS (Matched 1:1 to 4.7 Reference Diagram)
   ============================================================================ */

const TriggerBellIcon: React.FC = () => (
  <svg viewBox="0 0 40 36" className="w-9 h-8 shrink-0" fill="none" aria-hidden="true">
    {/* Sound waves */}
    <path d="M9.5 6.5C7.6 8.2 6.5 10.6 6.5 13.2" stroke="#BFDBFE" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M24.5 6.5C26.4 8.2 27.5 10.6 27.5 13.2" stroke="#BFDBFE" strokeWidth="1.7" strokeLinecap="round" />
    {/* Bell body */}
    <path
      d="M17 6.5C13 6.5 10.5 9.6 10.5 13.8V19.2L8.2 22.5H25.8L23.5 19.2V13.8C23.5 9.6 21 6.5 17 6.5Z"
      fill="rgba(255,255,255,0.16)"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M17 4.2V6.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M14.4 22.5C14.7 24.1 15.8 25.1 17 25.1C18.2 25.1 19.3 24.1 19.6 22.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    {/* Mini Event/Alert Log Card */}
    <rect x="23" y="16.5" width="12.5" height="14.5" rx="2.4" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M26 21H32.5M26 24.2H32.5M26 27.4H30" stroke="#DBEAFE" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const AutomationGearIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Gear outer profile */}
    <path
      d="M21 5H27L28.2 9.4C29.8 9.9 31.3 10.5 32.7 11.4L36.7 9.1L40.9 13.3L38.6 17.3C39.5 18.7 40.1 20.2 40.6 21.8L45 23V29L40.6 30.2C40.1 31.8 39.5 33.3 38.6 34.7L40.9 38.7L36.7 42.9L32.7 40.6C31.3 41.5 29.8 42.1 28.2 42.6L27 47H21L19.8 42.6C18.2 42.1 16.7 41.5 15.3 40.6L11.3 42.9L7.1 38.7L9.4 34.7C8.5 33.3 7.9 31.8 7.4 30.2L3 29V23L7.4 21.8C7.9 20.2 8.5 18.7 9.4 17.3L7.1 13.3L11.3 9.1L15.3 11.4C16.7 10.5 18.2 9.9 19.8 9.4L21 5Z"
      fill="#DBEAFE"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="26" r="10.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.9" />
    {/* Lightning bolt */}
    <path
      d="M25.5 18.5L19.5 26.8H24L22.5 33.5L28.5 25.2H24L25.5 18.5Z"
      fill="#93C5FD"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const OrchestrationPlaybookIcon: React.FC = () => (
  <svg viewBox="0 0 54 46" className="w-12 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Top-left gear */}
    <circle cx="11.5" cy="11.5" r="5.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.8" />
    <circle cx="11.5" cy="11.5" r="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
    <path d="M11.5 4V5.8M11.5 17.2V19M4 11.5H5.8M17.2 11.5H19" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Top-right node box */}
    <rect x="33" y="6.5" width="10.5" height="9.5" rx="2" fill="#CCFBF1" stroke="#1E293B" strokeWidth="1.8" />
    <path d="M21 11.5H30.5M28 9L30.8 11.5L28 14" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    {/* Center gear */}
    <circle cx="26.5" cy="24.5" r="6" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.8" />
    <circle cx="26.5" cy="24.5" r="2.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
    <path d="M26.5 16.3V18.3M26.5 30.7V32.7M18.3 24.5H20.3M32.7 24.5H34.7" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Bottom-left node box */}
    <rect x="6.5" y="31.5" width="10.5" height="9.5" rx="2" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.8" />
    {/* Bottom-right gear */}
    <circle cx="40.5" cy="35.5" r="5" fill="#CCFBF1" stroke="#1E293B" strokeWidth="1.8" />
    <circle cx="40.5" cy="35.5" r="1.8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
    {/* Connecting arrows */}
    <path d="M18.5 36.2H32.5M30 33.8L32.8 36.2L30 38.6" stroke="#1E64B5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11.5 20V29" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
  </svg>
);

const HostIsolateEdrIcon: React.FC = () => (
  <svg viewBox="0 0 46 38" className="w-10 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="5" width="34" height="22" rx="2.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2" />
    <rect x="9.5" y="8.5" width="27" height="15" rx="1.2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
    {/* Padlock on screen */}
    <path d="M19.8 15V13.2C19.8 11.4 21.2 10 23 10C24.8 10 26.2 11.4 26.2 13.2V15" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="18" y="15" width="10" height="7" rx="1.5" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.7" />
    <circle cx="23" cy="18.3" r="1.1" fill="#1E293B" />
    {/* Base */}
    <path d="M2.5 29.5H43.5L40.5 33.5H5.5L2.5 29.5Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
);

const FirewallBlockIpIcon: React.FC = () => (
  <svg viewBox="0 0 46 40" className="w-10 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Brick shield */}
    <path
      d="M17.5 5L30 9.5V20.5C30 28.2 24.8 33.2 17.5 35.8C10.2 33.2 5 28.2 5 20.5V9.5L17.5 5Z"
      fill="#DBEAFE"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Brick lines inside shield */}
    <path d="M6.2 15.5H28.8M6.5 21.5H28.5M10.5 27.5H24.5" stroke="#1E293B" strokeWidth="1.4" />
    <path d="M17.5 9.5V15.5M12.5 15.5V21.5M22.5 15.5V21.5M17.5 21.5V27.5" stroke="#1E293B" strokeWidth="1.4" />
    {/* Network node */}
    <circle cx="33.5" cy="9.5" r="2.2" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.6" />
    <circle cx="40.5" cy="14" r="2" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.6" />
    <path d="M35.2 10.8L38.8 13" stroke="#0E8A86" strokeWidth="1.5" />
    {/* IP Badge */}
    <circle cx="34" cy="27.5" r="8.2" fill="#CCFBF1" stroke="#1E293B" strokeWidth="1.8" />
    <text
      x="34"
      y="30.8"
      textAnchor="middle"
      fill="#0F172A"
      fontSize="8.8"
      fontWeight="800"
      fontFamily="Inter, sans-serif"
    >
      IP
    </text>
  </svg>
);

const IamUserBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 46 40" className="w-10 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Lanyard clip */}
    <rect x="17" y="3" width="6" height="5" rx="1.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.7" />
    {/* ID Card */}
    <rect x="4" y="8" width="32" height="23" rx="3" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.9" />
    {/* User silhouette */}
    <circle cx="13.5" cy="16.5" r="3.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M8.5 26C9 22.8 11 21.2 13.5 21.2C16 21.2 18 22.8 18.5 26" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Text lines */}
    <path d="M22 15.5H31M22 20H31M22 24.5H27.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Revoke X circle */}
    <circle cx="35.5" cy="29.5" r="7" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.9" />
    <path d="M32.8 26.8L38.2 32.2M38.2 26.8L32.8 32.2" stroke="#0F172A" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const CloudGuardrailsTicketIcon: React.FC = () => (
  <svg viewBox="0 0 48 40" className="w-10 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Cloud */}
    <path
      d="M13 28.5H35.5C39.6 28.5 43 25.3 43 21.2C43 17.5 40.3 14.4 36.7 13.9C35.4 8.8 30.8 5 25.2 5C19.6 5 15 8.9 13.8 14.1C9.5 14.6 6 18.2 6 22.6C6 25.9 9.1 28.5 13 28.5Z"
      fill="#DBEAFE"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Wrench */}
    <path
      d="M16 33L24 25M24 25C25.2 25.6 26.8 25.4 27.8 24.4C28.8 23.4 29 21.8 28.3 20.6L26.2 22.7L24.5 21L26.6 18.9C25.4 18.2 23.8 18.4 22.8 19.4C21.8 20.4 21.6 22 22.2 23.2L14.2 31.2C13.6 31.8 13.6 32.8 14.2 33.4C14.8 34 15.8 34 16 33Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    {/* Mini Ticket */}
    <path
      d="M31.5 23.5L38.5 16.5L43 21L36 28L31.5 23.5Z"
      fill="#CCFBF1"
      stroke="#0E8A86"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

/* Orange Benefits Duotone Icons */
const BenefitSpeedIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path d="M3 12H7.5M2 16H6.5M4 20H8" stroke="#DF6B27" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="17" cy="15.5" r="8" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="1.9" />
    <path d="M14.5 5H19.5M17 5V7.5" stroke="#DF6B27" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M17 15.5L21 12" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
    <circle cx="17" cy="15.5" r="1.4" fill="#DF6B27" />
  </svg>
);

const BenefitConsistencyIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="5" width="16" height="19" rx="2.5" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="1.8" />
    <path d="M10.5 3.5H17.5V6.5H10.5V3.5Z" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9.5 11.2L11 12.6L13.4 10M15.5 11.4H19" stroke="#C2410C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 16.2L11 17.6L13.4 15M15.5 16.4H19" stroke="#C2410C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 21L11 22.3L13.4 19.8M15.5 21.2H18.5" stroke="#C2410C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BenefitFatigueIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M14 4L22.5 7.4V14.4C22.5 19.5 18.8 22.9 14 24.6C9.2 22.9 5.5 19.5 5.5 14.4V7.4L14 4Z"
      fill="#FFEDD5"
      stroke="#DF6B27"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M10.5 14.4L13 17L18 11.5" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BenefitBaselineIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M5.5 18.5L18.5 5.5L22.5 9.5L9.5 22.5L5.5 18.5Z"
      fill="#FFEDD5"
      stroke="#DF6B27"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M15.5 8.5L17.5 10.5M12.5 11.5L14.5 13.5M9.5 14.5L11.5 16.5" stroke="#C2410C" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

/* Purple Risks Duotone Icons */
const RiskCostIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <circle cx="11.5" cy="12" r="7.2" fill="#F3E8FF" stroke="#7D3FA0" strokeWidth="1.8" />
    <text x="11.5" y="15.3" textAnchor="middle" fill="#6B21A8" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
      $
    </text>
    <circle cx="20.5" cy="19.5" r="4.2" fill="#FFFFFF" stroke="#7D3FA0" strokeWidth="1.7" />
    <circle cx="20.5" cy="19.5" r="1.5" fill="#7D3FA0" />
    <path d="M20.5 13.8V15.3M20.5 23.7V25.2M14.8 19.5H16.3M24.7 19.5H26.2" stroke="#7D3FA0" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const RiskSpofIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M11 17L7.8 20.2C6.4 21.6 6.4 23.8 7.8 25.2C9.2 26.6 11.4 26.6 12.8 25.2L16 22"
      stroke="#7D3FA0"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M17 11L20.2 7.8C21.6 6.4 21.6 4.2 20.2 2.8C18.8 1.4 16.6 1.4 15.2 2.8L12 6"
      stroke="#7D3FA0"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M9 11L6.5 9.5M19 17L21.5 18.5M11.5 7.5L10.5 5M16.5 20.5L17.5 23" stroke="#9333EA" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const RiskTechDebtIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="5" width="16" height="13" rx="2.2" fill="#F3E8FF" stroke="#7D3FA0" strokeWidth="1.8" />
    <path d="M8.5 10L6.8 11.6L8.5 13.2M15.5 10L17.2 11.6L15.5 13.2M12.7 9.4L11.3 13.8" stroke="#6B21A8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Stacked DB cylinder */}
    <ellipse cx="20" cy="17.5" rx="5" ry="2" fill="#FFFFFF" stroke="#7D3FA0" strokeWidth="1.6" />
    <path d="M15 17.5V23.2C15 24.3 17.2 25.2 20 25.2C22.8 25.2 25 24.3 25 23.2V17.5" fill="#F3E8FF" stroke="#7D3FA0" strokeWidth="1.6" />
    <path d="M15 20.4C15 21.5 17.2 22.4 20 22.4C22.8 22.4 25 21.5 25 20.4" stroke="#7D3FA0" strokeWidth="1.4" />
  </svg>
);

const RiskSupportIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M7.5 22.5L15.6 14.4C16.9 15 18.6 14.8 19.7 13.7C20.9 12.5 21.1 10.6 20.2 9.2L17.6 11.8L15.5 9.7L18.1 7.1C16.7 6.2 14.8 6.4 13.6 7.6C12.5 8.7 12.3 10.4 12.9 11.7L4.8 19.8C4 20.6 4 21.8 4.8 22.6C5.6 23.4 6.8 23.4 7.5 22.5Z"
      fill="#F3E8FF"
      stroke="#7D3FA0"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* ============================================================================
   STRUCTURED STAGE DATA (Mapped to Valid OBJ_4_7 Concept IDs)
   ============================================================================ */

const ACTION_CARDS = [
  {
    id: 'lane-edr',
    title: 'Isolate Infected Host',
    tag: '(EDR)',
    conceptId: '47-use-case-lanes',
    step: 0,
    Icon: HostIsolateEdrIcon,
  },
  {
    id: 'lane-fw',
    title: 'Block Malicious IP',
    tag: '(Firewall)',
    conceptId: '47-use-case-lanes',
    step: 1,
    Icon: FirewallBlockIpIcon,
  },
  {
    id: 'lane-iam',
    title: 'Provision / Revoke User',
    tag: '(IAM)',
    conceptId: '47-use-case-lanes',
    step: 2,
    Icon: IamUserBadgeIcon,
  },
  {
    id: 'lane-cloud',
    title: 'Auto-Remediate Cloud',
    tag: 'Guardrails & Open Ticket',
    conceptId: '47-guardrails-validation',
    step: 0,
    Icon: CloudGuardrailsTicketIcon,
    isTrapCard: true,
  },
] as const;

const BENEFITS_ROWS = [
  {
    label: 'Speed',
    desc: 'Seconds vs. hours for detection and containment',
    step: 0,
    Icon: BenefitSpeedIcon,
  },
  {
    label: 'Consistency',
    desc: 'Repeatable, standard execution across all alerts',
    step: 0,
    Icon: BenefitConsistencyIcon,
  },
  {
    label: 'Reduced SOC Fatigue',
    desc: 'Frees analysts from repetitive tier-1 triage',
    step: 0,
    Icon: BenefitFatigueIcon,
  },
  {
    label: 'Baseline Enforcement',
    desc: 'Ensures uniform compliance and response policies',
    step: 0,
    Icon: BenefitBaselineIcon,
  },
] as const;

const RISKS_ROWS = [
  {
    label: 'Setup Complexity & Cost',
    desc: 'High upfront investment in tooling and API integrations',
    step: 3,
    Icon: RiskCostIcon,
    isTrapRow: false,
  },
  {
    label: 'Single Point of Failure',
    desc: 'Outage stalls response across connected systems',
    step: 2,
    Icon: RiskSpofIcon,
    isTrapRow: false,
  },
  {
    label: 'Technical Debt',
    desc: 'Scripting around symptoms instead of fixing root causes',
    step: 1,
    Icon: RiskTechDebtIcon,
    isTrapRow: true,
  },
  {
    label: 'Ongoing Engineering Support',
    desc: 'Requires dedicated engineering and playbook tuning',
    step: 3,
    Icon: RiskSupportIcon,
    isTrapRow: false,
  },
] as const;

interface Point {
  x: number;
  y: number;
}

interface ComputedPaths {
  width: number;
  height: number;
  splitLeft: string;
  splitRight: string;
  convLeft: string;
  convRight: string;
  fanPaths: string[];
  checkBadges: Point[];
}

const EMPTY_PATHS: ComputedPaths = {
  width: 0,
  height: 0,
  splitLeft: '',
  splitRight: '',
  convLeft: '',
  convRight: '',
  fanPaths: [],
  checkBadges: [],
};

const makeVerticalBranch = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  elbowY: number,
  radius = 10,
): string => {
  if (Math.abs(x2 - x1) < 3) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }
  const dirX = x2 > x1 ? 1 : -1;
  const r = Math.min(
    radius,
    Math.abs(elbowY - y1) * 0.45,
    Math.abs(y2 - elbowY) * 0.45,
    Math.abs(x2 - x1) * 0.45,
  );
  return `M ${x1} ${y1} L ${x1} ${elbowY - r} Q ${x1} ${elbowY} ${x1 + dirX * r} ${elbowY} L ${x2 - dirX * r} ${elbowY} Q ${x2} ${elbowY} ${x2} ${elbowY + r} L ${x2} ${y2}`;
};

const makeSideDrop = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  radius = 10,
): string => {
  const dirX = x2 > x1 ? 1 : -1;
  const r = Math.min(radius, Math.abs(x2 - x1) * 0.35, Math.abs(y2 - y1) * 0.45);
  return `M ${x1} ${y1} L ${x2 - dirX * r} ${y1} Q ${x2} ${y1} ${x2} ${y1 + r} L ${x2} ${y2}`;
};

export const Objective47VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  // DOM anchor refs for exact ResizeObserver connector measurement
  const triggerRef = useRef<HTMLButtonElement>(null);
  const autoCardRef = useRef<HTMLButtonElement>(null);
  const soarCardRef = useRef<HTMLButtonElement>(null);
  const hubCardRef = useRef<HTMLButtonElement>(null);
  const laneRefs = useRef<(HTMLButtonElement | null)[]>([null, null, null, null]);

  const [paths, setPaths] = useState<ComputedPaths>(EMPTY_PATHS);

  const recomputePaths = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setPaths(EMPTY_PATHS);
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

    const trg = rel(triggerRef.current);
    const auto = rel(autoCardRef.current);
    const soar = rel(soarCardRef.current);
    const hub = rel(hubCardRef.current);
    const lanes = laneRefs.current.map((el) => rel(el));

    if (!trg || !auto || !soar || !hub || lanes.some((l) => !l)) return;
    const [l0, l1, l2, l3] = lanes as NonNullable<(typeof lanes)[number]>[];

    // 1. Trigger Pill → Left Automation & Right Orchestration/SOAR
    const splitY = trg.bottom + (auto.top - trg.bottom) * 0.52;
    const splitLeft = makeVerticalBranch(trg.cx, trg.bottom, auto.cx, auto.top - 4, splitY, 9);
    const splitRight = makeVerticalBranch(trg.cx, trg.bottom, soar.cx, soar.top - 4, splitY, 9);

    // 2. Converging Pipes → Top of SOAR Platform Hub
    const convY = auto.bottom + (hub.top - auto.bottom) * 0.52;
    const convLeft = makeVerticalBranch(auto.cx, auto.bottom, hub.cx - 8, hub.top - 4, convY, 9);
    const convRight = makeVerticalBranch(soar.cx, soar.bottom, hub.cx + 8, hub.top - 4, convY, 9);

    // 3. Fan-out Dashed Checkmark Paths → 4 Action Cards
    // Outer Left & Right from SOAR Hub sides (matching 4.7-Automation-and-Orchestration.jpg!)
    const fan0 = makeSideDrop(hub.left, hub.cy, l0.cx, l0.top - 4, 10);
    const fan3 = makeSideDrop(hub.right, hub.cy, l3.cx, l3.top - 4, 10);

    // Inner Left & Right from SOAR Hub bottom → Lane 1 & Lane 2
    const innerY = hub.bottom + (l1.top - hub.bottom) * 0.5;
    const fan1 = makeVerticalBranch(hub.cx - 4, hub.bottom, l1.cx, l1.top - 4, innerY, 9);
    const fan2 = makeVerticalBranch(hub.cx + 4, hub.bottom, l2.cx, l2.top - 4, innerY, 9);

    // Checkmark Medallions on the outer dashed horizontal rails (1:1 with .jpg)
    const checkBadges: Point[] = [
      { x: (hub.left + l0.cx) / 2, y: hub.cy },
      { x: (hub.right + l3.cx) / 2, y: hub.cy },
    ];

    setPaths({
      width: sRect.width,
      height: sRect.height,
      splitLeft,
      splitRight,
      convLeft,
      convRight,
      fanPaths: [fan0, fan1, fan2, fan3],
      checkBadges,
    });
  };

  useLayoutEffect(() => {
    recomputePaths();
    const ro = new ResizeObserver(() => recomputePaths());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputePaths);
    const t = setTimeout(recomputePaths, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputePaths);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputePaths());
  }, []);

  // GSAP MotionPathPlugin continuous packets (strict zero-stray-orb protocol!)
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const animatePacket = (
        packetSelector: string,
        pathId: string,
        duration: number,
        progressOffset: number,
      ) => {
        const root = stageRef.current;
        if (!root) return;
        const pathEl = root.querySelector<SVGPathElement>(pathId);
        const pktEl = root.querySelector<SVGCircleElement>(packetSelector);
        if (!pathEl || !pktEl) return;

        const dAttr = pathEl.getAttribute('d')?.trim();
        if (!dAttr) return;
        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const tween = gsap.to(pktEl, {
          duration,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(progressOffset);
        gsap.set(pktEl, { opacity: 1 });
      };

      if (paths.width > 0) {
        animatePacket('.pkt-47-split-l', '#beam-47-split-l', 1.9, 0.12);
        animatePacket('.pkt-47-split-r', '#beam-47-split-r', 1.9, 0.58);
        animatePacket('.pkt-47-conv-l', '#beam-47-conv-l', 1.85, 0.32);
        animatePacket('.pkt-47-conv-r', '#beam-47-conv-r', 1.85, 0.76);

        paths.fanPaths.forEach((_, i) => {
          const offsets = [0.08, 0.34, 0.62, 0.84];
          animatePacket(`.pkt-47-fan-${i}`, `#beam-47-fan-${i}`, 2.35, offsets[i] ?? 0.2);
        });

        gsap.to('.soar-dash-beam', {
          strokeDashoffset: -20,
          duration: 1.35,
          repeat: -1,
          ease: 'none',
        });
      }

      gsap.to('.soar-hub-float', {
        y: -3,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: stageRef, dependencies: [paths, animationsEnabled], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, opts?: { trapLabel?: string; hideTrap?: boolean }) => {
    const mastered = masteredIds.includes(conceptId);
    const concept = byId(conceptId);
    const showTrap =
      !opts?.hideTrap &&
      showExamTraps &&
      (Boolean(opts?.trapLabel) || Boolean(concept.isExamTrap));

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
            <span>{opts?.trapLabel ?? 'TRAP'}</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1320px] mx-auto px-3 sm:px-5 pt-1.5 pb-6 flex flex-col items-center"
    >
      {/* ====================================================================
          DOM-MEASURED SVG CONNECTOR LAYER (Layered behind z-10 cards!)
         ==================================================================== */}
      {paths.width > 0 && (
        <svg
          width={paths.width}
          height={paths.height}
          viewBox={`0 0 ${paths.width} ${paths.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-[5] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <marker id="arr47Blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#1E64B5" />
            </marker>
            <marker id="arr47Teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
            </marker>
            <filter id="pktGlow47" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Split Blue Pipes: Trigger → Automation & Orchestration */}
          {paths.splitLeft && (
            <g>
              <path d={paths.splitLeft} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="beam-47-split-l"
                d={paths.splitLeft}
                stroke="#1E64B5"
                strokeWidth="2.3"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr47Blue)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-47-split-l"
                  r="4"
                  opacity={0}
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  filter="url(#pktGlow47)"
                />
              )}
            </g>
          )}

          {paths.splitRight && (
            <g>
              <path d={paths.splitRight} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="beam-47-split-r"
                d={paths.splitRight}
                stroke="#1E64B5"
                strokeWidth="2.3"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr47Blue)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-47-split-r"
                  r="4"
                  opacity={0}
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  filter="url(#pktGlow47)"
                />
              )}
            </g>
          )}

          {/* 2. Converging Pipes: Automation & Orchestration → SOAR Hub */}
          {paths.convLeft && (
            <g>
              <path d={paths.convLeft} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="beam-47-conv-l"
                d={paths.convLeft}
                stroke="#1E64B5"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr47Teal)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-47-conv-l"
                  r="3.8"
                  opacity={0}
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  filter="url(#pktGlow47)"
                />
              )}
            </g>
          )}

          {paths.convRight && (
            <g>
              <path d={paths.convRight} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="beam-47-conv-r"
                d={paths.convRight}
                stroke="#0E8A86"
                strokeWidth="2.3"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arr47Teal)"
              />
              {animationsEnabled && (
                <circle
                  className="pkt-47-conv-r"
                  r="3.8"
                  opacity={0}
                  fill="#2DD4BF"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  filter="url(#pktGlow47)"
                />
              )}
            </g>
          )}

          {/* 3. Fan-Out Dashed Checkmark Pipes → 4 Action Cards */}
          {paths.fanPaths.map((d, i) => {
            const isOuter = i === 0 || i === 3;
            return (
              <g key={`fan-${i}`}>
                <path d={d} stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
                <path
                  id={`beam-47-fan-${i}`}
                  className="soar-dash-beam"
                  d={d}
                  stroke="#0E8A86"
                  strokeWidth={isOuter ? '2.3' : '2.2'}
                  strokeDasharray="6 4"
                  fill="none"
                  strokeLinecap="round"
                  markerEnd="url(#arr47Teal)"
                />
                {animationsEnabled && (
                  <circle
                    className={`pkt-47-fan-${i}`}
                    r="3.8"
                    opacity={0}
                    fill="#2DD4BF"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    filter="url(#pktGlow47)"
                  />
                )}
              </g>
            );
          })}

          {/* Teal Checkmark Medallions on Left & Right Outer Dashed Rails */}
          {paths.checkBadges.map((pt, idx) => (
            <g key={`chk-${idx}`} transform={`translate(${pt.x}, ${pt.y})`}>
              <circle r="11" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2.4" />
              <path
                d="M -4.2 0.4 L -1.2 3.5 L 4.6 -3"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          ROW 1: TOP BLUE TRIGGER PILL — SIEM ALERT / HR EVENT
         ==================================================================== */}
      <motion.button
        ref={triggerRef}
        type="button"
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => onSelectConcept(byId('47-automation-vs-soar'), 0)}
        className="relative z-10 rounded-[12px] bg-gradient-to-b from-[#236EC6] to-[#1A59A6] border border-[#174E92] px-5 py-2.5 text-white shadow-[0_8px_22px_rgba(30,100,181,0.25)] hover:shadow-[0_10px_26px_rgba(30,100,181,0.34)] transition-shadow flex items-center gap-3 cursor-pointer"
      >
        <TriggerBellIcon />
        <div className="text-left">
          <div className="text-[13.5px] font-extrabold tracking-[0.03em] uppercase leading-tight">
            SIEM ALERT / HR EVENT
          </div>
          <div className="text-[11.5px] font-medium text-blue-100 leading-tight mt-0.5">
            Incident Trigger
          </div>
        </div>
      </motion.button>

      {/* ====================================================================
          ROW 2: 2 SIDE-BY-SIDE WHITE STUDIO CARDS (AUTOMATION vs ORCHESTRATION)
         ==================================================================== */}
      <div className="relative z-10 w-full max-w-[1060px] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mt-5 lg:mt-8">
        {/* Left Card — AUTOMATION (SINGLE TASK) */}
        <motion.button
          ref={autoCardRef}
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onSelectConcept(byId('47-automation-vs-soar'), 0)}
          className="relative lg:col-span-5 rounded-[13px] border border-[#CBD5E1] hover:border-[#1E64B5] bg-white px-4 py-3 text-left shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_10px_24px_rgba(30,100,181,0.12)] transition-all cursor-pointer flex items-center gap-3.5"
        >
          {renderCardBadges('47-automation-vs-soar')}
          <AutomationGearIcon />
          <div className="min-w-0">
            <h2 className="text-[13px] font-extrabold text-[#0F172A] tracking-[0.015em] uppercase leading-snug">
              AUTOMATION (SINGLE TASK)
            </h2>
            <p className="text-[11.5px] text-[#334155] leading-snug mt-0.5">
              Targeted, scripted single action
              <span className="block text-[#475569]">(e.g., reset a password, parse a single log)</span>
            </p>
          </div>
        </motion.button>

        {/* Right Card — ORCHESTRATION / SOAR (MULTI-TOOL PLAYBOOK & RUNBOOK) */}
        <motion.button
          ref={soarCardRef}
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onSelectConcept(byId('47-automation-vs-soar'), 1)}
          className="relative lg:col-span-7 rounded-[13px] border border-[#CBD5E1] hover:border-[#0E8A86] bg-white px-4 py-3 text-left shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_10px_24px_rgba(14,138,134,0.12)] transition-all cursor-pointer flex items-center gap-3.5"
        >
          {renderCardBadges('47-automation-vs-soar')}
          <OrchestrationPlaybookIcon />
          <div className="min-w-0">
            <h2 className="text-[13px] font-extrabold text-[#0F172A] tracking-[0.015em] uppercase leading-snug">
              ORCHESTRATION / SOAR (MULTI-TOOL PLAYBOOK &amp; RUNBOOK)
            </h2>
            <p className="text-[11.5px] text-[#334155] leading-snug mt-0.5">
              Coordinated workflow across multiple tools, APIs, and systems
            </p>
          </div>
        </motion.button>
      </div>

      {/* ====================================================================
          ROW 3: CENTERPIECE — SOAR PLATFORM (PLAYBOOK ENGINE)
         ==================================================================== */}
      <motion.button
        ref={hubCardRef}
        type="button"
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => onSelectConcept(byId('47-automation-vs-soar'), 1)}
        className="relative z-10 mt-5 lg:mt-7 rounded-[14px] border-[1.5px] border-[#0E8A86]/50 hover:border-[#0E8A86] bg-white px-5 py-2.5 shadow-[0_8px_24px_rgba(14,138,134,0.12)] hover:shadow-[0_12px_28px_rgba(14,138,134,0.18)] transition-all cursor-pointer flex items-center gap-4"
      >
        {renderCardBadges('47-automation-vs-soar')}
        <div className="relative w-[78px] h-[64px] shrink-0 flex items-center justify-center">
          <div className="absolute inset-1 rounded-full bg-[#0E8A86]/12 blur-md pointer-events-none" />
          <img
            src="/assets/hero-47-soar-hub.png"
            alt="SOAR Playbook Engine"
            className="soar-hub-float relative z-10 w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(14,138,134,0.2)]"
          />
        </div>
        <div className="text-left pr-1">
          <h3 className="text-[14.5px] font-black text-[#0F172A] tracking-[0.025em] uppercase leading-tight">
            SOAR PLATFORM
          </h3>
          <div className="text-[12px] font-semibold text-[#334155] tracking-[0.02em] leading-tight mt-0.5">
            (PLAYBOOK ENGINE)
          </div>
        </div>
      </motion.button>

      {/* ====================================================================
          ROW 4: 4 CRISP HORIZONTAL ACTION CARDS
         ==================================================================== */}
      <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5 lg:mt-9">
        {ACTION_CARDS.map((card, idx) => {
          const { id, title, tag, conceptId, step, Icon } = card;
          const isTrapCard = 'isTrapCard' in card && card.isTrapCard;
          return (
            <motion.button
              key={id}
              ref={(el) => {
                laneRefs.current[idx] = el;
              }}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId(conceptId), step)}
              className="relative rounded-[12px] border border-[#CBD5E1] hover:border-[#0E8A86] bg-white px-3.5 py-2.5 text-left shadow-[0_5px_16px_rgba(15,23,42,0.06)] hover:shadow-[0_9px_22px_rgba(14,138,134,0.12)] transition-all cursor-pointer flex items-center gap-3 min-h-[66px]"
            >
              {renderCardBadges(conceptId, {
                trapLabel: isTrapCard && showExamTraps ? 'TRAP' : undefined,
              })}
              <Icon />
              <div className="min-w-0">
                <div className="text-[12.5px] font-extrabold text-[#0F172A] leading-snug">
                  {title}
                </div>
                <div className="text-[12px] font-bold text-[#1E293B] leading-snug">
                  {tag}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* ====================================================================
          ROW 5: BOTTOM 50/50 SPLIT — BENEFITS (ORANGE) vs RISKS (PURPLE)
         ==================================================================== */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {/* LEFT PANEL — BENEFITS OF AUTOMATION & SOAR (ORANGE) */}
        <section className="relative rounded-[14px] border-[1.75px] border-[#DF6B27] bg-white shadow-[0_6px_20px_rgba(223,107,39,0.09)] overflow-visible flex flex-col">
          {renderCardBadges('47-benefits-vs-techdebt', { hideTrap: true })}
          <div className="bg-gradient-to-r from-[#D8601C] via-[#DF6B27] to-[#E9772D] px-4 py-2 rounded-t-[12px] text-center">
            <h2 className="text-[13px] font-extrabold tracking-[0.04em] uppercase text-white">
              BENEFITS OF AUTOMATION &amp; SOAR
            </h2>
          </div>

          <div className="px-3.5 py-2.5 flex flex-col gap-1">
            {BENEFITS_ROWS.map(({ label, desc, step, Icon }) => (
              <motion.button
                key={label}
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('47-benefits-vs-techdebt'), step)}
                className="w-full rounded-[9px] px-2.5 py-1.5 hover:bg-[#FFF5EB] transition-colors text-left flex items-center gap-3 cursor-pointer"
              >
                <Icon />
                <div className="min-w-0 text-[12px] leading-snug text-[#1E293B]">
                  <span className="font-extrabold text-[#0F172A]">{label}</span>
                  <span className="text-[#475569]"> — {desc}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* RIGHT PANEL — RISKS & CHALLENGES (PURPLE) */}
        <section className="relative rounded-[14px] border-[1.75px] border-[#7D3FA0] bg-white shadow-[0_6px_20px_rgba(125,63,160,0.09)] overflow-visible flex flex-col">
          {renderCardBadges('47-benefits-vs-techdebt')}
          <div className="bg-gradient-to-r from-[#723794] via-[#7D3FA0] to-[#8C4BB2] px-4 py-2 rounded-t-[12px] text-center">
            <h2 className="text-[13px] font-extrabold tracking-[0.04em] uppercase text-white">
              RISKS &amp; CHALLENGES
            </h2>
          </div>

          <div className="px-3.5 py-2.5 flex flex-col gap-1">
            {RISKS_ROWS.map(({ label, desc, step, Icon, isTrapRow }) => (
              <motion.button
                key={label}
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => onSelectConcept(byId('47-benefits-vs-techdebt'), step)}
                className={`w-full rounded-[9px] px-2.5 py-1.5 transition-colors text-left flex items-center gap-3 cursor-pointer ${
                  isTrapRow && showExamTraps
                    ? 'bg-amber-50/75 hover:bg-amber-100/70 ring-1 ring-amber-300/70'
                    : 'hover:bg-[#F7F0FC]'
                }`}
              >
                <Icon />
                <div className="min-w-0 flex-1 text-[12px] leading-snug text-[#1E293B] flex flex-wrap items-center gap-x-1.5">
                  <span>
                    <span className="font-extrabold text-[#0F172A]">{label}</span>
                    <span className="text-[#475569]"> — {desc}</span>
                  </span>
                  {isTrapRow && showExamTraps && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500 text-white px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider shrink-0">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      <span>TRAP</span>
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

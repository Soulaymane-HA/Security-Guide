import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_5_3 } from '../../../data/objectives/domain5/obj_5_3';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_5_3.concepts.find((c) => c.id === id) ?? OBJ_5_3.concepts[0];

/* ==========================================================================
   BESPOKE DUOTONE SVG ICONS — 1:1 with 5.3-Third-Party-Risk-Management.jpg
   ========================================================================== */

const Stage1HeaderBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
    <rect
      x="8.5"
      y="7"
      width="22.5"
      height="29"
      rx="3"
      fill="#DBEAFE"
      stroke="#1D5FBF"
      strokeWidth="2.1"
    />
    <path d="M12.2 13.8L13.6 15.2L15.8 12.8" stroke="#1D5FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 14.2H26.5" stroke="#1D5FBF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12.2 19.8L13.6 21.2L15.8 18.8" stroke="#1D5FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 20.2H24.5" stroke="#1D5FBF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12.2 25.8L13.6 27.2L15.8 24.8" stroke="#1D5FBF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 26.2H21.5" stroke="#1D5FBF" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="29.5" cy="29" r="8.2" fill="#FFFFFF" stroke="#1D5FBF" strokeWidth="2.3" />
    <circle cx="29.5" cy="29" r="5.6" fill="#BFDBFE" opacity="0.65" />
    <path
      d="M26.8 29.1L28.7 31L32.4 27.1"
      stroke="#1D5FBF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M35.6 35.1L40.5 40" stroke="#1D5FBF" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

const Stage3HeaderBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
    <circle cx="22" cy="23" r="14" fill="#F3E8FF" stroke="#7D3FA0" strokeWidth="2.1" />
    <circle cx="22" cy="23" r="9.5" stroke="#7D3FA0" strokeWidth="1.6" strokeOpacity="0.7" />
    <circle cx="22" cy="23" r="4.8" fill="#E9D5FF" stroke="#7D3FA0" strokeWidth="1.6" />
    <path d="M22 8.5V37.5M7.5 23H36.5" stroke="#7D3FA0" strokeWidth="1.4" strokeOpacity="0.55" />
    <g className="radar53-sweep">
      <path d="M22 23L32 13.2A14 14 0 0 1 36 23Z" fill="#9333EA" fillOpacity="0.28" />
      <line x1="22" y1="23" x2="32.2" y2="13.2" stroke="#7D3FA0" strokeWidth="2" strokeLinecap="round" />
    </g>
    <circle cx="22" cy="23" r="2" fill="#7D3FA0" />
    {/* Bottom-right Padlock badge */}
    <rect x="29.5" y="29" width="12.5" height="10.5" rx="2.2" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.6" />
    <path
      d="M32.7 29V26.3C32.7 24.6 34.1 23.2 35.8 23.2C37.5 23.2 38.9 24.6 38.9 26.3V29"
      stroke="#7D3FA0"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <circle cx="35.8" cy="33.8" r="1.3" fill="#FFFFFF" />
    <path d="M35.8 35V37" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const DueDiligenceIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="5" y="4" width="18" height="24" rx="2.5" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.9" />
    <path d="M9 10H19M9 15H16M9 20H14" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="23.5" cy="23.5" r="5.5" fill="#FFFFFF" stroke="#1D63B8" strokeWidth="2" />
    <path d="M21.5 23.5L23 25L25.8 22.1" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M27.6 27.6L31.5 31.5" stroke="#1E4E8C" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const RiskQuestionnairesIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="7" y="6" width="22" height="26" rx="3" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.9" />
    <rect x="13" y="3.5" width="10" height="4.8" rx="1.5" fill="#93C5FD" stroke="#1E4E8C" strokeWidth="1.7" />
    <path d="M11 14L12.5 15.5L15.2 12.6" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 14H24.5" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M11 20L12.5 21.5L15.2 18.6" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 20H24.5" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M11 26L12.5 27.5L15.2 24.6" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 26H23" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const Soc2AuditIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M18 4L29 8.4V17.4C29 24.4 24.4 29.6 18 32C11.6 29.6 7 24.4 7 17.4V8.4L18 4Z"
      fill="#DBEAFE"
      stroke="#1E4E8C"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M18 8L25.5 11V17.2C25.5 22.2 22.3 26.1 18 28C13.7 26.1 10.5 22.2 10.5 17.2V11L18 8Z"
      fill="#93C5FD"
      fillOpacity="0.55"
    />
    <path
      d="M13.8 18.2L16.7 21.1L22.6 14.8"
      stroke="#1E4E8C"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SupplyChainIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <circle cx="18" cy="11.5" r="5" fill="#93C5FD" stroke="#1E4E8C" strokeWidth="1.9" />
    <circle cx="18" cy="11.5" r="2" fill="#FFFFFF" stroke="#1E4E8C" strokeWidth="1.4" />
    <path d="M18 4.5V6.5M18 16.5V21.5M11 11.5H13M23 11.5H25" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M9.5 21.5H26.5M9.5 21.5V25M18 21.5V25M26.5 21.5V25" stroke="#1E4E8C" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="6.5" y="25" width="6" height="5.5" rx="1.2" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.7" />
    <rect x="15" y="25" width="6" height="5.5" rx="1.2" fill="#93C5FD" stroke="#1E4E8C" strokeWidth="1.7" />
    <rect x="23.5" y="25" width="6" height="5.5" rx="1.2" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.7" />
  </svg>
);

const ConflictOfInterestIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="11.5" fill="#DBEAFE" stroke="#1E4E8C" strokeWidth="1.7" strokeDasharray="4 2.5" />
    <path
      d="M8.5 17.5L13.5 13L17.5 15.8L22.2 13L27.5 17.5L23.5 22.8L18 24.5L12.5 22.8L8.5 17.5Z"
      fill="#93C5FD"
      stroke="#1E4E8C"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M14.5 19.5L17.5 21.5L22 17.5" stroke="#1E4E8C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PenTestingRoeIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M24.8 6.8L29.2 11.2L14.5 25.9L8.5 27.5L10.1 21.5L24.8 6.8Z"
      fill="#93C5FD"
      stroke="#1E4E8C"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M21.8 9.8L26.2 14.2" stroke="#1E4E8C" strokeWidth="1.8" />
    <path d="M7.5 8.5L13 14M7.5 8.5H11.5M7.5 8.5V12.5" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28.5 28.5L23 23M28.5 28.5H24.5M28.5 28.5V24.5" stroke="#1D63B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ContinuousBreachIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M16.5 4.5L27 8.6V17C27 23.6 22.7 28.5 16.5 30.8C10.3 28.5 6 23.6 6 17V8.6L16.5 4.5Z"
      fill="#F3E8FF"
      stroke="#6B21A8"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M12.5 16.8L15.2 19.5L20.5 13.8" stroke="#7D3FA0" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M25.5 18.5L31.5 29.2H19.5L25.5 18.5Z"
      fill="#DDD6FE"
      stroke="#6B21A8"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M25.5 22.5V25.2" stroke="#6B21A8" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="25.5" cy="27.2" r="0.95" fill="#6B21A8" />
  </svg>
);

const SlaPerformanceIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <circle cx="16.5" cy="16.5" r="10" fill="#F3E8FF" stroke="#6B21A8" strokeWidth="2" />
    <circle cx="16.5" cy="16.5" r="6.8" fill="#FFFFFF" />
    <path
      d="M11.5 19.5L14.5 16.2L17.2 17.9L21.2 13.2"
      stroke="#7D3FA0"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M18.6 13.2H21.2V15.8" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24 24L30.5 30.5" stroke="#6B21A8" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const ComplianceChecksIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="4.5" width="19" height="24" rx="2.5" fill="#F3E8FF" stroke="#6B21A8" strokeWidth="1.9" />
    <path d="M10 10.5H20.5M10 15.2H20.5M10 19.8H16" stroke="#6B21A8" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="24.5" cy="23.5" r="5" fill="#DDD6FE" stroke="#6B21A8" strokeWidth="1.9" />
    <path d="M22.5 27.6L21.5 32.5L24.5 30.7L27.5 32.5L26.5 27.6" fill="#C4B5FD" stroke="#6B21A8" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22.8 23.5L24.1 24.8L26.5 22.2" stroke="#6B21A8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SecureOffboardingIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="5" width="15" height="25" rx="2" fill="#F3E8FF" stroke="#6B21A8" strokeWidth="1.9" />
    <path d="M6 5L16.5 8V27.5L6 30V5Z" fill="#DDD6FE" stroke="#6B21A8" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="13.5" cy="18" r="1.2" fill="#6B21A8" />
    <rect x="20.5" y="21" width="10" height="8.8" rx="1.8" fill="#7D3FA0" stroke="#6B21A8" strokeWidth="1.6" />
    <path
      d="M23 21V18.6C23 17.2 24.1 16.1 25.5 16.1C26.9 16.1 28 17.2 28 18.6V21"
      stroke="#6B21A8"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="25.5" cy="25.2" r="1.1" fill="#FFFFFF" />
  </svg>
);

/* Classical Fluted Architectural Column Capital (Top) & Plinth (Bottom) */
const ColumnTopCapital: React.FC<{ idKey: string; isTrap: boolean; showExamTraps: boolean }> = ({
  idKey,
  isTrap,
  showExamTraps,
}) => {
  const trapStyle = isTrap && showExamTraps;
  const stroke = trapStyle ? '#B45309' : '#C2410C';
  const light = trapStyle ? '#FEF3C7' : '#FFEDD5';
  const mid = trapStyle ? '#FDE68A' : '#FDBA74';
  const deep = trapStyle ? '#F59E0B' : '#FB923C';
  const gid = `colTopGrad-${idKey}-${trapStyle ? 'trap' : 'bind'}`;

  return (
    <svg viewBox="0 0 96 56" className="w-[72px] sm:w-[80px] h-[42px] sm:h-[46px] shrink-0" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="10" y1="0" x2="86" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={deep} stopOpacity="0.85" />
          <stop offset="32%" stopColor={light} />
          <stop offset="70%" stopColor={mid} />
          <stop offset="100%" stopColor={deep} stopOpacity="0.82" />
        </linearGradient>
      </defs>
      {/* Abacus top slab flush to bridge deck */}
      <rect x="10" y="1" width="76" height="9" rx="2" fill={`url(#${gid})`} stroke={stroke} strokeWidth="2" />
      {/* Stepped Echinus molding */}
      <path d="M16 10H80L73 19H23L16 10Z" fill={`url(#${gid})`} stroke={stroke} strokeWidth="1.9" strokeLinejoin="round" />
      <rect x="21" y="19" width="54" height="5" rx="1.5" fill={mid} stroke={stroke} strokeWidth="1.7" />
      {/* Upper fluted shaft */}
      <rect x="25" y="24" width="46" height="31" fill={`url(#${gid})`} stroke={stroke} strokeWidth="1.9" />
      <line x1="35" y1="25" x2="35" y2="54" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
      <line x1="48" y1="25" x2="48" y2="54" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
      <line x1="61" y1="25" x2="61" y2="54" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
    </svg>
  );
};

const ColumnBottomPlinth: React.FC<{ idKey: string; isTrap: boolean; showExamTraps: boolean }> = ({
  idKey,
  isTrap,
  showExamTraps,
}) => {
  const trapStyle = isTrap && showExamTraps;
  const stroke = trapStyle ? '#B45309' : '#C2410C';
  const light = trapStyle ? '#FEF3C7' : '#FFEDD5';
  const mid = trapStyle ? '#FDE68A' : '#FDBA74';
  const deep = trapStyle ? '#F59E0B' : '#FB923C';
  const gid = `colBotGrad-${idKey}-${trapStyle ? 'trap' : 'bind'}`;

  return (
    <svg viewBox="0 0 96 56" className="w-[72px] sm:w-[80px] h-[42px] sm:h-[46px] shrink-0" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="8" y1="0" x2="88" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={deep} stopOpacity="0.85" />
          <stop offset="32%" stopColor={light} />
          <stop offset="70%" stopColor={mid} />
          <stop offset="100%" stopColor={deep} stopOpacity="0.82" />
        </linearGradient>
      </defs>
      {/* Lower fluted shaft */}
      <rect x="25" y="1" width="46" height="31" fill={`url(#${gid})`} stroke={stroke} strokeWidth="1.9" />
      <line x1="35" y1="2" x2="35" y2="31" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
      <line x1="48" y1="2" x2="48" y2="31" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
      <line x1="61" y1="2" x2="61" y2="31" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.6" />
      {/* Base torus & plinth */}
      <rect x="20" y="32" width="56" height="5.5" rx="1.5" fill={mid} stroke={stroke} strokeWidth="1.7" />
      <path d="M16 38H80L85 46H11L16 38Z" fill={`url(#${gid})`} stroke={stroke} strokeWidth="1.9" strokeLinejoin="round" />
      <rect x="8" y="46" width="80" height="9" rx="2" fill={`url(#${gid})`} stroke={stroke} strokeWidth="2" />
    </svg>
  );
};

/* ==========================================================================
   EXACT CONTENT TABLES — 1:1 with 5.3-Third-Party-Risk-Management.jpg
   ========================================================================== */

const STAGE_1_ROWS = [
  {
    key: 'due-diligence',
    title: 'Due Diligence',
    sub: 'Financial, legal & security background checks',
    conceptId: '5-3-vendor-vetting',
    stepIndex: 0,
    Icon: DueDiligenceIcon,
    isTrapHighlight: false,
  },
  {
    key: 'risk-questionnaires',
    title: 'Risk Questionnaires',
    sub: 'Standardized security & risk assessments',
    conceptId: '5-3-vendor-monitoring',
    stepIndex: 2,
    Icon: RiskQuestionnairesIcon,
    isTrapHighlight: false,
  },
  {
    key: 'soc2-iso',
    title: 'SOC 2 / ISO 27001 Audits',
    sub: 'Reviewing independent security certifications',
    conceptId: '5-3-vendor-vetting',
    stepIndex: 1,
    Icon: Soc2AuditIcon,
    isTrapHighlight: false,
  },
  {
    key: 'supply-chain',
    title: 'Supply Chain (4th-Party) Check',
    sub: 'Assessing subcontractor & downstream risk',
    conceptId: '5-3-supply-chain',
    stepIndex: 0,
    Icon: SupplyChainIcon,
    isTrapHighlight: true,
  },
  {
    key: 'conflict-of-interest',
    title: 'Conflict of Interest',
    sub: 'Evaluating relationships & disclosures',
    conceptId: '5-3-vendor-vetting',
    stepIndex: 0,
    Icon: ConflictOfInterestIcon,
    isTrapHighlight: false,
  },
  {
    key: 'pen-testing-roe',
    title: 'Pen Testing & Rules of Engagement',
    sub: 'Authorized vulnerability verification',
    conceptId: '5-3-vendor-vetting',
    stepIndex: 2,
    Icon: PenTestingRoeIcon,
    isTrapHighlight: false,
  },
] as const;

const BRIDGE_COLUMNS = [
  {
    code: 'SLA',
    name: 'Service Level Agreement',
    sub: 'Uptime, response times, metrics',
    conceptId: '5-3-binding-contracts',
    stepIndex: 1,
    isTrap: false,
  },
  {
    code: 'NDA',
    name: 'Non-Disclosure Agreement',
    sub: 'Confidentiality & data protection',
    conceptId: '5-3-binding-contracts',
    stepIndex: 0,
    isTrap: false,
  },
  {
    code: 'MSA / SOW',
    name: 'Master Service Agmt / Statement of Work',
    sub: 'Master terms vs. project tasks',
    conceptId: '5-3-binding-contracts',
    stepIndex: 2,
    isTrap: false,
  },
  {
    code: 'MOU / MOA',
    name: 'Memo of Understanding / Agreement',
    sub: 'Mutual intent vs. formal terms',
    conceptId: '5-3-mou-moa-trap',
    stepIndex: 0,
    isTrap: true,
  },
  {
    code: 'BPA',
    name: 'Business Partners Agreement',
    sub: 'Partnership terms, joint ventures',
    conceptId: '5-3-binding-contracts',
    stepIndex: 3,
    isTrap: false,
  },
] as const;

const STAGE_3_ROWS = [
  {
    key: 'continuous-breach',
    title: 'Continuous Breach Review',
    sub: 'Threat intelligence, leak detection',
    conceptId: '5-3-vendor-monitoring',
    stepIndex: 1,
    Icon: ContinuousBreachIcon,
    isTrapHighlight: false,
  },
  {
    key: 'sla-audits',
    title: 'SLA Performance Audits',
    sub: 'Monitoring uptime & metric compliance',
    conceptId: '5-3-vendor-monitoring',
    stepIndex: 0,
    Icon: SlaPerformanceIcon,
    isTrapHighlight: false,
  },
  {
    key: 'compliance-checks',
    title: 'Compliance Checks',
    sub: 'Routine certification updates & policy reviews',
    conceptId: '5-3-vendor-monitoring',
    stepIndex: 2,
    Icon: ComplianceChecksIcon,
    isTrapHighlight: false,
  },
  {
    key: 'secure-offboarding',
    title: 'Secure Offboarding',
    sub: 'Revoking logical & physical access, destroying/returning data',
    conceptId: '5-3-vendor-monitoring',
    stepIndex: 3,
    Icon: SecureOffboardingIcon,
    isTrapHighlight: true,
  },
] as const;

export const Objective53VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const deckSvgContainerRef = useRef<HTMLDivElement>(null);
  const [deckWidth, setDeckWidth] = useState<number>(660);

  // Measure bridge deck width dynamically so balusters & GSAP packets remain 1:1 circular
  useLayoutEffect(() => {
    const measure = () => {
      const el = deckSvgContainerRef.current;
      if (!el) return;
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 120) setDeckWidth(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (deckSvgContainerRef.current) ro.observe(deckSvgContainerRef.current);
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => {
      const el = deckSvgContainerRef.current;
      if (!el) return;
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 120) setDeckWidth(w);
    });
  }, []);

  // GSAP MotionPathPlugin continuous bridge-deck traffic + Stage 3 radar sweep
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      const animateOnPath = (
        selector: string,
        pathId: string,
        duration: number,
        initialProgress: number,
      ) => {
        const el = root.querySelector(selector);
        const pathEl = root.querySelector<SVGPathElement>(pathId);
        if (!el || !pathEl) return;
        const d = pathEl.getAttribute('d');
        if (!d || d.trim().length === 0) return;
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
        // Jump straight to offset (zero delay) and reveal only after alignment
        tween.progress(initialProgress);
        gsap.set(el, { opacity: 0.96 });
      };

      animateOnPath('.bridge53-pkt-ltr-1', '#bridge53-deck-ltr', 4.4, 0.08);
      animateOnPath('.bridge53-pkt-ltr-2', '#bridge53-deck-ltr', 4.4, 0.58);
      animateOnPath('.bridge53-pkt-rtl-1', '#bridge53-deck-rtl', 5.2, 0.26);
      animateOnPath('.bridge53-pkt-rtl-2', '#bridge53-deck-rtl', 5.2, 0.76);

      // Subtle continuous radar sweep in Stage 3 badge
      const sweep = root.querySelector('.radar53-sweep');
      if (sweep) {
        gsap.to(sweep, {
          rotation: 360,
          duration: 5.5,
          repeat: -1,
          ease: 'none',
          svgOrigin: '22 23',
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled, deckWidth], revertOnUpdate: true },
  );

  // Baluster post positions calculated evenly across measured deckWidth
  const postCount = Math.max(10, Math.min(20, Math.floor(deckWidth / 36)));
  const postStep = (deckWidth - 28) / (postCount - 1);
  const deckPathLtr = `M 10 18 L ${Math.max(120, deckWidth - 10)} 18`;
  const deckPathRtl = `M ${Math.max(120, deckWidth - 10)} 28 L 10 28`;

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-2 sm:px-4 pt-1 pb-6 select-none"
    >
      {/* ====================================================================
          TOP ARCHITECTURAL BRACKET — 3-STAGE VENDOR BRIDGE DIAGRAM
         ==================================================================== */}
      <div className="flex items-center justify-center gap-3 mb-2 px-6">
        <div className="hidden sm:block flex-1 max-w-[340px] h-3.5 border-t-[1.5px] border-l-[1.5px] border-[#94A3B8]/60 rounded-tl-lg translate-y-1.5" />
        <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.09em] uppercase text-[#1E293B] whitespace-nowrap">
          3-STAGE VENDOR BRIDGE DIAGRAM
        </span>
        <div className="hidden sm:block flex-1 max-w-[340px] h-3.5 border-t-[1.5px] border-r-[1.5px] border-[#94A3B8]/60 rounded-tr-lg translate-y-1.5" />
      </div>

      {/* ====================================================================
          CONNECTED 3-STAGE VENDOR BRIDGE ARCHITECTURE
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-[292px_minmax(0,1fr)_292px] xl:grid-cols-[314px_minmax(0,1fr)_314px] gap-5 lg:gap-0 items-stretch">
        {/* ==================================================================
            STAGE 1 (LEFT BLUE PILLAR): ASSESSMENT & SELECTION
           ================================================================== */}
        <section className="relative z-10 flex flex-col">
          {/* Stage 1 Circular Badge + Title (fixed desktop height for flush bridge alignment) */}
          <div className="flex items-center gap-3 lg:h-[66px] mb-2 px-1 shrink-0">
            <div className="w-[54px] h-[54px] rounded-full border-[2.5px] border-[#1D63B8] bg-[#EFF6FF] shadow-xs flex items-center justify-center shrink-0">
              <Stage1HeaderBadgeIcon />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-black tracking-[0.04em] uppercase text-[#1D63B8]">
                  STAGE 1:
                </span>
                {masteredIds.includes('5-3-vendor-vetting') && (
                  <span
                    className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center shadow-xs"
                    title="Stage 1 Vetting mastered"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                  </span>
                )}
              </div>
              <h2 className="text-[13.5px] font-black tracking-[0.01em] uppercase text-[#0F172A] leading-[1.18]">
                ASSESSMENT &amp;
                <br />
                SELECTION
              </h2>
            </div>
          </div>

          {/* Left Blue Pillar Body + Connected Right Bridge Abutment Arch */}
          <div className="relative flex-1 flex flex-col lg:mt-[34px]">
            {/* Desktop Blue Bridge Abutment Arch + Rising Post */}
            <svg
              viewBox="0 0 34 114"
              className="hidden lg:block absolute -right-[28px] -top-[34px] w-[34px] h-[114px] pointer-events-none z-20"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="abutBlueGrad" x1="0" y1="34" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#174FA3" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              {/* Small vertical blue bridge post rising alongside orange balustrade */}
              <rect x="20" y="1" width="11" height="35" rx="4.5" fill="#1D63B8" stroke="#163F82" strokeWidth="1.8" />
              {/* Blue abutment arch supporting bridge deck */}
              <path
                d="M0 34H33V71C21 73 11 85 3 108L0 114V34Z"
                fill="url(#abutBlueGrad)"
              />
              <path
                d="M33 71C21 73 11 85 3 108"
                stroke="#0F2D5C"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex-1 flex flex-col rounded-[14px] border-2 border-[#1D63B8] bg-white shadow-[0_10px_26px_rgba(29,99,184,0.11)] overflow-hidden">
              {/* Top Blue Structural Cap */}
              <div className="h-[11px] bg-gradient-to-r from-[#164A9A] via-[#1D63B8] to-[#2563EB] shrink-0" />

              {/* 6 Interactive Duotone Assessment Rows */}
              <div className="p-2.5 flex-1 flex flex-col justify-between gap-1.5">
                {STAGE_1_ROWS.map((row) => {
                  const Icon = row.Icon;
                  const mastered = masteredIds.includes(row.conceptId);
                  return (
                    <motion.button
                      key={row.key}
                      type="button"
                      whileHover={{ x: 2, backgroundColor: '#F0F7FF' }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => onSelectConcept(byId(row.conceptId), row.stepIndex)}
                      className={`group relative w-full text-left rounded-[10px] px-2.5 py-1.5 transition-colors flex items-center gap-2.5 cursor-pointer border ${
                        row.isTrapHighlight && showExamTraps
                          ? 'border-blue-300 bg-[#EFF6FF]/85 hover:border-[#1D63B8]'
                          : 'border-transparent hover:border-blue-200 bg-white'
                      }`}
                    >
                      <Icon />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[12px] font-extrabold text-[#0F172A] group-hover:text-[#1D63B8] leading-snug">
                            {row.title}
                          </span>
                          {row.isTrapHighlight && showExamTraps && (
                            <span
                              className="px-1.5 py-[1px] rounded-full bg-amber-500 text-white text-[8.5px] font-black tracking-tight inline-flex items-center gap-0.5 shadow-2xs"
                              title="2020 SolarWinds supply chain exam focus"
                            >
                              <AlertTriangle className="w-2.5 h-2.5" />
                              <span>SOLARWINDS</span>
                            </span>
                          )}
                          {row.isTrapHighlight && mastered && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          )}
                        </div>
                        <div className="text-[10.5px] text-[#475569] leading-[1.25] mt-0.5">
                          {row.sub}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            STAGE 2 (CENTER ILLUSTRATED ORANGE ARCHITECTURAL BRIDGE)
           ================================================================== */}
        <section className="relative z-10 flex flex-col lg:px-[24px]">
          {/* Stage 2 Crown Header + Studio Hero Bridge Asset */}
          <div className="flex items-center justify-center gap-3 lg:h-[66px] mb-2 px-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('5-3-binding-contracts'), 0)}
              title="Open Legally Binding Contracts Deep Dive"
              className="relative w-[76px] h-[60px] rounded-xl bg-gradient-to-b from-white to-[#FFF7ED] border border-[#FDBA74] shadow-[0_4px_12px_rgba(223,107,39,0.14)] flex items-center justify-center p-1 cursor-pointer shrink-0"
            >
              <img
                src="/assets/hero-53-vendor-bridge.png"
                alt="3-Stage Vendor Governance Bridge"
                className="w-full h-full object-contain drop-shadow-[0_3px_6px_rgba(194,65,12,0.22)]"
              />
            </motion.button>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-black tracking-[0.05em] uppercase text-[#D9601E]">
                  STAGE 2:
                </span>
                {masteredIds.includes('5-3-binding-contracts') && (
                  <span
                    className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center shadow-xs"
                    title="Binding Contracts mastered"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                  </span>
                )}
              </div>
              <h2 className="text-[15px] sm:text-[16px] font-black tracking-[0.02em] uppercase text-[#0F172A] leading-tight">
                KEY LEGAL AGREEMENTS
              </h2>
            </div>
          </div>

          {/* ARCHITECTURAL BRIDGE ELEVATION */}
          <div className="relative flex-1 flex flex-col">
            {/* A. Bridge Balustrade Railing + Animated GSAP Governance Flow (layered behind beam text) */}
            <div
              ref={deckSvgContainerRef}
              className="relative w-full h-[34px] z-0 overflow-visible shrink-0"
            >
              <svg
                width={deckWidth}
                height={34}
                viewBox={`0 0 ${deckWidth} 34`}
                className="w-full h-full block overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="bridgeRailGrad"
                    x1={0}
                    y1={0}
                    x2={deckWidth}
                    y2={0}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#EA580C" />
                    <stop offset="50%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                  <linearGradient
                    id="bridgeTrackLtrGrad"
                    x1={0}
                    y1={18}
                    x2={deckWidth}
                    y2={18}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="50%" stopColor="#EA580C" />
                    <stop offset="100%" stopColor="#7D3FA0" />
                  </linearGradient>
                  <linearGradient
                    id="bridgeTrackRtlGrad"
                    x1={0}
                    y1={28}
                    x2={deckWidth}
                    y2={28}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#1D63B8" />
                    <stop offset="50%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#7D3FA0" />
                  </linearGradient>
                  <filter id="bridge53Glow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle recessed balustrade backdrop */}
                <rect x={0} y={9} width={deckWidth} height={25} fill="#FFF7ED" fillOpacity="0.85" />

                {/* Baluster vertical posts */}
                {Array.from({ length: postCount }).map((_, idx) => {
                  const x = Math.round(14 + idx * postStep);
                  return (
                    <rect
                      key={`post-${idx}`}
                      x={x - 3}
                      y={11}
                      width={6}
                      height={22}
                      fill="#FED7AA"
                      stroke="#C2410C"
                      strokeWidth="1.4"
                    />
                  );
                })}

                {/* Upper architectural top railing */}
                <rect
                  x={0}
                  y={3}
                  width={deckWidth}
                  height={8}
                  rx={2}
                  fill="#FED7AA"
                  stroke="url(#bridgeRailGrad)"
                  strokeWidth="2"
                />
                <line x1={2} y1={6} x2={deckWidth - 2} y2={6} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.65" />

                {/* Live GSAP Bridge-Deck Flow Paths */}
                <path
                  id="bridge53-deck-ltr"
                  d={deckPathLtr}
                  stroke="url(#bridgeTrackLtrGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 6"
                  strokeOpacity="0.58"
                  fill="none"
                />
                <path
                  id="bridge53-deck-rtl"
                  d={deckPathRtl}
                  stroke="url(#bridgeTrackRtlGrad)"
                  strokeWidth="1.8"
                  strokeDasharray="5 7"
                  strokeOpacity="0.45"
                  fill="none"
                />

                {/* Animated Glowing Packets — initialized with opacity={0}, revealed ONLY after MotionPath alignment */}
                {animationsEnabled && (
                  <>
                    <circle
                      className="bridge53-pkt-ltr-1"
                      r="4.2"
                      fill="#60A5FA"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      opacity={0}
                      filter="url(#bridge53Glow)"
                    />
                    <circle
                      className="bridge53-pkt-ltr-2"
                      r="4.2"
                      fill="#FB923C"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      opacity={0}
                      filter="url(#bridge53Glow)"
                    />
                    <circle
                      className="bridge53-pkt-rtl-1"
                      r="3.8"
                      fill="#C084FC"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      opacity={0}
                      filter="url(#bridge53Glow)"
                    />
                    <circle
                      className="bridge53-pkt-rtl-2"
                      r="3.8"
                      fill="#FBBF24"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      opacity={0}
                      filter="url(#bridge53Glow)"
                    />
                  </>
                )}
              </svg>
            </div>

            {/* B. Top Deck Beam: CONTRACTUAL FOUNDATION & GOVERNANCE */}
            <motion.button
              type="button"
              whileHover={{ filter: 'brightness(1.03)' }}
              whileTap={{ scale: 0.995 }}
              onClick={() => onSelectConcept(byId('5-3-binding-contracts'), 0)}
              className="relative z-10 w-full border-y-2 border-x-2 border-[#C2410C] bg-gradient-to-b from-[#FFEDD5] via-[#FED7AA] to-[#FDBA74] py-2 px-3 shadow-[0_4px_10px_rgba(194,65,12,0.14)] cursor-pointer text-center shrink-0"
            >
              <span className="text-[12.5px] sm:text-[13.5px] font-black tracking-[0.06em] uppercase text-[#111C2D]">
                CONTRACTUAL FOUNDATION &amp; GOVERNANCE
              </span>
            </motion.button>

            {/* C. 5 Clickable Classical Architectural Columns */}
            <div className="relative z-10 flex-1 grid grid-cols-2 sm:grid-cols-5 gap-1.5 px-2 sm:px-3 bg-gradient-to-b from-[#FFF7ED]/50 via-transparent to-[#FFF7ED]/30">
              {BRIDGE_COLUMNS.map((col, idx) => {
                const mastered = masteredIds.includes(col.conceptId);
                const isTrapHighlighted = col.isTrap && showExamTraps;
                return (
                  <motion.button
                    key={col.code}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => onSelectConcept(byId(col.conceptId), col.stepIndex)}
                    className={`group relative flex flex-col items-center justify-between pt-0 pb-0 rounded-lg transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                      isTrapHighlighted
                        ? 'bg-amber-50/70 ring-1 ring-amber-400/80 ring-inset'
                        : 'hover:bg-orange-50/60'
                    }`}
                  >
                    {/* Mastery badge on column capital */}
                    {mastered && (
                      <span
                        className="absolute top-1.5 right-1 z-20 w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs ring-2 ring-white"
                        title={`${col.code} mastered`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                    )}

                    {/* Upper Classical Capital & Fluted Shaft */}
                    <ColumnTopCapital idKey={`c${idx}`} isTrap={col.isTrap} showExamTraps={showExamTraps} />

                    {/* Center Typography Plate */}
                    <div className="w-full px-1 py-2 text-center flex flex-col items-center justify-center flex-1">
                      {isTrapHighlighted && (
                        <span
                          className="mb-1 px-1.5 py-[2px] rounded-full bg-amber-500 text-white text-[8px] font-black tracking-[0.03em] uppercase inline-flex items-center gap-0.5 shadow-sm ring-1 ring-amber-600/30 whitespace-nowrap"
                          title="SY0-701 Exam Trap: MOU and MOA are NOT legally binding contracts!"
                        >
                          <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
                          <span>NON-BINDING TRAP</span>
                        </span>
                      )}

                      <div
                        className={`text-[13px] sm:text-[14px] font-black tracking-tight leading-tight ${
                          isTrapHighlighted
                            ? 'text-amber-900'
                            : 'text-[#0F172A] group-hover:text-[#C2410C]'
                        }`}
                      >
                        {col.code}
                      </div>
                      <div className="text-[10px] font-bold text-[#1E293B] leading-[1.2] mt-1">
                        {col.name}
                      </div>
                      <div className="text-[9.5px] text-[#475569] leading-[1.22] mt-1">
                        {col.sub}
                      </div>
                    </div>

                    {/* Lower Fluted Shaft & Stepped Plinth */}
                    <ColumnBottomPlinth idKey={`c${idx}`} isTrap={col.isTrap} showExamTraps={showExamTraps} />
                  </motion.button>
                );
              })}
            </div>

            {/* D. Base Foundation Slab: RIGHT-TO-AUDIT CLAUSE */}
            <motion.button
              type="button"
              whileHover={{ y: -1, filter: 'brightness(1.02)' }}
              whileTap={{ scale: 0.995 }}
              onClick={() => onSelectConcept(byId('5-3-vendor-vetting'), 3)}
              className="relative z-10 mx-1 sm:mx-2 rounded-t-[10px] rounded-b-[4px] border-2 border-[#C2410C] bg-gradient-to-b from-[#FFEDD5] via-[#FED7AA] to-[#FDBA74] px-4 py-2.5 shadow-[0_8px_18px_rgba(194,65,12,0.13)] text-center cursor-pointer transition-all shrink-0"
            >
              {showExamTraps && (
                <span
                  className="hidden sm:inline-flex items-center gap-0.5 absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[8.5px] font-black tracking-[0.03em] uppercase shadow-xs ring-2 ring-white"
                  title="SY0-701 Audit Fix: Negotiated per compliance or best practice, not automatically mandatory in every contract"
                >
                  <AlertTriangle className="w-2.5 h-2.5" />
                  <span>NEGOTIATED CLAUSE</span>
                </span>
              )}
              <div className="text-[13px] sm:text-[14px] font-black tracking-[0.05em] uppercase text-[#0F172A]">
                RIGHT-TO-AUDIT CLAUSE
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#334155] leading-snug mt-0.5">
                Negotiated clause authorizing independent compliance verification
              </div>
            </motion.button>
          </div>
        </section>

        {/* ==================================================================
            STAGE 3 (RIGHT PURPLE PILLAR): ONGOING MONITORING & OFFBOARDING
           ================================================================== */}
        <section className="relative z-10 flex flex-col">
          {/* Stage 3 Circular Badge + Title (fixed desktop height for flush bridge alignment) */}
          <div className="flex items-center gap-3 lg:h-[66px] mb-2 px-1 shrink-0">
            <div className="w-[54px] h-[54px] rounded-full border-[2.5px] border-[#7D3FA0] bg-[#F5ECFC] shadow-xs flex items-center justify-center shrink-0">
              <Stage3HeaderBadgeIcon />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[12.5px] font-black tracking-[0.04em] uppercase text-[#7D3FA0]">
                  STAGE 3:
                </span>
                {masteredIds.includes('5-3-vendor-monitoring') && (
                  <span
                    className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center shadow-xs"
                    title="Stage 3 Monitoring mastered"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                  </span>
                )}
              </div>
              <h2 className="text-[13.5px] font-black tracking-[0.01em] uppercase text-[#0F172A] leading-[1.18]">
                ONGOING MONITORING
                <br />
                &amp; OFFBOARDING
              </h2>
            </div>
          </div>

          {/* Right Purple Pillar Body + Connected Left Bridge Abutment Arch */}
          <div className="relative flex-1 flex flex-col lg:mt-[34px]">
            {/* Desktop Purple Bridge Abutment Arch + Rising Post */}
            <svg
              viewBox="0 0 34 114"
              className="hidden lg:block absolute -left-[28px] -top-[34px] w-[34px] h-[114px] pointer-events-none z-20"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="abutPurpleGrad" x1="0" y1="34" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#6D28D9" />
                </linearGradient>
              </defs>
              {/* Small vertical purple bridge post rising alongside orange balustrade */}
              <rect x="3" y="1" width="11" height="35" rx="4.5" fill="#7D3FA0" stroke="#581C87" strokeWidth="1.8" />
              {/* Purple abutment arch supporting bridge deck */}
              <path
                d="M34 34H1V71C13 73 23 85 31 108L34 114V34Z"
                fill="url(#abutPurpleGrad)"
              />
              <path
                d="M1 71C13 73 23 85 31 108"
                stroke="#4C1D95"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex-1 flex flex-col rounded-[14px] border-2 border-[#7D3FA0] bg-white shadow-[0_10px_26px_rgba(125,63,160,0.11)] overflow-hidden">
              {/* Top Purple Structural Cap */}
              <div className="h-[11px] bg-gradient-to-r from-[#8B5CF6] via-[#7D3FA0] to-[#6B21A8] shrink-0" />

              {/* 4 Interactive Duotone Monitoring & Offboarding Rows */}
              <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                {STAGE_3_ROWS.map((row) => {
                  const Icon = row.Icon;
                  const mastered = masteredIds.includes(row.conceptId);
                  return (
                    <motion.button
                      key={row.key}
                      type="button"
                      whileHover={{ x: -2, backgroundColor: '#FAF5FF' }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => onSelectConcept(byId(row.conceptId), row.stepIndex)}
                      className={`group relative w-full flex-1 text-left rounded-[10px] px-2.5 py-2 transition-colors flex items-center gap-2.5 cursor-pointer border ${
                        row.isTrapHighlight && showExamTraps
                          ? 'border-purple-300 bg-[#FAF5FF]/90 hover:border-[#7D3FA0]'
                          : 'border-transparent hover:border-purple-200 bg-white'
                      }`}
                    >
                      <Icon />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[12.5px] font-extrabold text-[#0F172A] group-hover:text-[#7D3FA0] leading-snug">
                            {row.title}
                          </span>
                          {row.isTrapHighlight && showExamTraps && (
                            <span
                              className="px-1.5 py-[1px] rounded-full bg-amber-500 text-white text-[8.5px] font-black tracking-tight inline-flex items-center gap-0.5 shadow-2xs"
                              title="Verify certified data return or destruction at exit"
                            >
                              <AlertTriangle className="w-2.5 h-2.5" />
                              <span>CERTIFY WIPE</span>
                            </span>
                          )}
                          {row.isTrapHighlight && mastered && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          )}
                        </div>
                        <div className="text-[10.5px] text-[#475569] leading-[1.3] mt-0.5">
                          {row.sub}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

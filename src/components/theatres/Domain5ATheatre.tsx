import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain5ATheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

/**
 * Bespoke Level-2 Illustrated Blueprint SVG Theatres (viewBox="0 0 860 300")
 * for EVERY concept in CompTIA Security+ SY0-701 Objectives 5.1, 5.2, and 5.3.
 * One-shot user-paced GSAP DrawSVG + MotionPath choreography (zero setInterval).
 */
export const Domain5ATheatre: React.FC<Domain5ATheatreProps> = ({
  concept,
  activeStep,
  onSelectStep,
  replayNonce,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.scene-draw-path',
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.72, ease: 'power2.out', stagger: 0.08 },
      );

      gsap.fromTo(
        '.scene-pop-node',
        { scale: 0.94, opacity: 0.65, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
      );

      const activePackets = stageRef.current?.querySelectorAll<SVGElement>('[data-packet-path]');
      activePackets?.forEach((el) => {
        const pathSel = el.getAttribute('data-packet-path');
        if (!pathSel) return;
        const targetPath = stageRef.current?.querySelector(pathSel);
        if (!targetPath) return;
        gsap.fromTo(
          el,
          { opacity: 1 },
          {
            duration: 1.05,
            ease: 'power2.inOut',
            motionPath: { path: pathSel, align: pathSel, alignOrigin: [0.5, 0.5] },
          },
        );
      });
    },
    { scope: stageRef, dependencies: [concept.id, activeStep, replayNonce] },
  );

  const dim = (idx: number) => (activeStep === idx ? 1 : 0.46);
  const hi = (idx: number, color: string) => (activeStep === idx ? color : '#CBD5E1');
  const sw = (idx: number) => (activeStep === idx ? 2.8 : 1.5);

  return (
    <div
      ref={stageRef}
      className="relative w-full rounded-2xl border border-slate-200/90 bg-[#F4F7FB] overflow-hidden shadow-inner"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* ====================================================================
          5.1 SCENE 1: GOVERNANCE DOCUMENT PYRAMID (5-1-gov-pyramid)
         ==================================================================== */}
      {concept.id === '5-1-gov-pyramid' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Split UP Authority Arrow */}
          <path
            id="t51-up-path"
            className="scene-draw-path"
            d="M 78 272 L 78 28"
            stroke="#1E64B5"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon points="78,16 69,33 87,33" fill="#1E64B5" />
          <text x="48" y="152" textAnchor="middle" fill="#1E64B5" fontSize="11" fontWeight="900" transform="rotate(-90 48 152)">
            EXECUTIVE AUTHORITY ↑
          </text>
          {activeStep === 0 && (
            <circle data-packet-path="#t51-up-path" r="6" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2" />
          )}

          {/* Split DOWN Specificity Arrow */}
          <path
            id="t51-down-path"
            className="scene-draw-path"
            d="M 480 28 L 480 272"
            stroke="#0E8A86"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon points="480,284 471,267 489,267" fill="#0E8A86" />
          <text x="506" y="152" textAnchor="middle" fill="#0E8A86" fontSize="11" fontWeight="900" transform="rotate(90 506 152)">
            SPECIFICITY &amp; CHANGE FREQ ↓
          </text>
          {activeStep >= 1 && (
            <circle data-packet-path="#t51-down-path" r="6" fill="#2DD4BF" stroke="#115E59" strokeWidth="2" />
          )}

          {/* Step 0: Policies Apex */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <polygon points="279,18 214,88 344,88" fill="#1E64B5" stroke={hi(0, '#0F172A')} strokeWidth={sw(0)} />
            <text x="279" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">1. POLICIES</text>
            <text x="279" y="70" textAnchor="middle" fill="#DBEAFE" fontSize="9.5" fontWeight="700">MANDATORY · WHAT &amp; WHY</text>
            <rect x="534" y="20" width="306" height="58" rx="10" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <text x="550" y="40" fill="#1E64B5" fontSize="11.5" fontWeight="900">1. POLICIES (Executive-Signed)</text>
            <text x="550" y="56" fill="#334155" fontSize="10" fontWeight="600">InfoSec, BCP/DRP &amp; AUP (user rules + legal shield)</text>
            <text x="550" y="70" fill="#64748B" fontSize="9.2" fontWeight="600">Enforced by technical security controls</text>
          </g>

          {/* Step 1: Standards Tier */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <polygon points="208,95 350,95 390,152 168,152" fill="#0E8A86" stroke={hi(1, '#0F172A')} strokeWidth={sw(1)} />
            <text x="279" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">2. STANDARDS</text>
            <text x="279" y="135" textAnchor="middle" fill="#CCFBF1" fontSize="9.5" fontWeight="700">MANDATORY · ISO / NIST BASELINES</text>
            <rect x="534" y="88" width="306" height="58" rx="10" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <text x="550" y="108" fill="#0E8A86" fontSize="11.5" fontWeight="900">2. STANDARDS (Mandatory Technical Rules)</text>
            <text x="550" y="124" fill="#334155" fontSize="10" fontWeight="600">Central LDAP/AD · MAC vs. DAC · Biometric Locks</text>
            <text x="550" y="138" fill="#64748B" fontSize="9.2" fontWeight="600">Salted hashes + Crypto across Rest / Transit / Use</text>
          </g>

          {/* Step 2: Procedures Tier */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <polygon points="162,159 396,159 436,216 122,216" fill="#0D9488" stroke={hi(2, '#0F172A')} strokeWidth={sw(2)} />
            <text x="279" y="182" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">3. PROCEDURES (SOPs)</text>
            <text x="279" y="199" textAnchor="middle" fill="#CCFBF1" fontSize="9.5" fontWeight="700">MANDATORY · STEP-BY-STEP HOW-TO</text>
            <rect x="534" y="156" width="306" height="58" rx="10" fill="#FFFFFF" stroke={hi(2, '#0D9488')} strokeWidth={sw(2)} />
            <text x="550" y="176" fill="#0F766E" fontSize="11.5" fontWeight="900">3. PROCEDURES (Frequent Operational Updates)</text>
            <text x="550" y="192" fill="#334155" fontSize="10" fontWeight="600">CCB Change Flow · Playbooks &amp; SOAR Automation</text>
            <text x="550" y="206" fill="#64748B" fontSize="9.2" fontWeight="600">Onboarding / Offboarding (DISABLE ≠ DELETE)</text>
          </g>

          {/* Step 3: Guidelines Optional Rail */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="112" y="228" width="334" height="54" rx="10" fill="#FFFBEB" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} strokeDasharray="6 4" />
            <text x="279" y="250" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="900">4. GUIDELINES (NON-MANDATORY RAIL)</text>
            <text x="279" y="268" textAnchor="middle" fill="#78350F" fontSize="9.5" fontWeight="700">OPTIONAL · Advisory Best Practices &amp; Suggested Configs</text>
            <rect x="534" y="224" width="306" height="58" rx="10" fill="#FFFBEB" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} />
            <text x="550" y="244" fill="#B45309" fontSize="11.5" fontWeight="900">4. GUIDELINES (ONLY Non-Mandatory Tier!)</text>
            <text x="550" y="260" fill="#334155" fontSize="10" fontWeight="600">Flexible advisory tips when no strict rule exists</text>
            <text x="550" y="274" fill="#B45309" fontSize="9.2" fontWeight="800">Exam Trap: Procedures ARE mandatory; Guidelines are NOT</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.1 SCENE 2: DATA ROLES & ACCOUNTABILITY TREE (5-1-data-roles)
         ==================================================================== */}
      {concept.id === '5-1-data-roles' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Connectors */}
          <path id="dr-p1" className="scene-draw-path" d="M 218 148 L 280 148" stroke="#DF6B27" strokeWidth="3" />
          <polygon points="286,148 276,142 276,154" fill="#DF6B27" />
          <path id="dr-p2" className="scene-draw-path" d="M 464 148 L 526 148" stroke="#EA580C" strokeWidth="3" />
          <polygon points="532,148 522,142 522,154" fill="#EA580C" />
          <path id="dr-p3" className="scene-draw-path" d="M 372 222 L 372 252 L 664 252 L 664 222" stroke="#7D3FA0" strokeWidth="2.5" strokeDasharray="5 4" />

          {activeStep === 1 && <circle data-packet-path="#dr-p1" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />}
          {activeStep === 2 && <circle data-packet-path="#dr-p2" r="6" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 0: Data Owner */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="34" width="196" height="226" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="20" y="34" width="196" height="36" rx="14" fill="#DF6B27" />
            <rect x="20" y="56" width="196" height="14" fill="#DF6B27" />
            <text x="118" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">1. DATA OWNER</text>
            <circle cx="118" cy="108" r="24" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2.2" />
            <circle cx="118" cy="101" r="8" fill="#DF6B27" />
            <path d="M 103 123 C 105 113 131 113 133 123" fill="#DF6B27" />
            <text x="118" y="152" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">Executive Liability</text>
            <text x="118" y="170" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">VP of Sales → CRM Data</text>
            <text x="118" y="186" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">Treasurer → Financials</text>
            <rect x="38" y="206" width="160" height="36" rx="8" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="118" y="222" textAnchor="middle" fill="#9A3412" fontSize="9.2" fontWeight="800">Broad Strategic Oversight</text>
            <text x="118" y="235" textAnchor="middle" fill="#C2410C" fontSize="8.8" fontWeight="700">Ultimately Accountable</text>
          </g>

          {/* Step 1: Data Controller */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="286" y="34" width="178" height="188" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="286" y="34" width="178" height="36" rx="14" fill="#1E64B5" />
            <rect x="286" y="56" width="178" height="14" fill="#1E64B5" />
            <text x="375" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">2. DATA CONTROLLER</text>
            <rect x="330" y="88" width="90" height="44" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
            <text x="375" y="108" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">PAYROLL DEPT</text>
            <text x="375" y="122" textAnchor="middle" fill="#2563EB" fontSize="8.6" fontWeight="700">(Internal Team)</text>
            <text x="375" y="152" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">Decides HOW &amp; WHY</text>
            <text x="375" y="169" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">Issues formal instructions</text>
            <text x="375" y="184" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">to external Processor →</text>
            <text x="375" y="206" textAnchor="middle" fill="#1E64B5" fontSize="9" fontWeight="800">Manages Usage Purpose</text>
          </g>

          {/* Step 2: Data Processor */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="532" y="34" width="150" height="188" rx="14" fill="#FFF7ED" stroke={hi(2, '#EA580C')} strokeWidth={sw(2)} strokeDasharray="5 3" />
            <rect x="532" y="34" width="150" height="36" rx="14" fill="#EA580C" />
            <rect x="532" y="56" width="150" height="14" fill="#EA580C" />
            <text x="607" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">3. PROCESSOR</text>
            <rect x="554" y="88" width="106" height="44" rx="8" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.8" />
            <text x="607" y="108" textAnchor="middle" fill="#9A3412" fontSize="9.8" fontWeight="900">3RD-PARTY</text>
            <text x="607" y="122" textAnchor="middle" fill="#C2410C" fontSize="8.6" fontWeight="700">Payroll Vendor</text>
            <text x="607" y="152" textAnchor="middle" fill="#0F172A" fontSize="10.3" fontWeight="800">Executes Work</text>
            <text x="607" y="169" textAnchor="middle" fill="#475569" fontSize="9.3" fontWeight="600">Uses bank details</text>
            <text x="607" y="184" textAnchor="middle" fill="#475569" fontSize="9.3" fontWeight="600">per controller rules</text>
            <text x="607" y="206" textAnchor="middle" fill="#EA580C" fontSize="9" fontWeight="800">Follows Directives</text>
          </g>

          {/* Step 3: Data Custodian / Data Steward */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="700" y="34" width="144" height="226" rx="14" fill="#FAF5FF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="700" y="34" width="144" height="42" rx="14" fill="#7D3FA0" />
            <rect x="700" y="60" width="144" height="16" fill="#7D3FA0" />
            <text x="772" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">4. CUSTODIAN</text>
            <text x="772" y="68" textAnchor="middle" fill="#F3E8FF" fontSize="9" fontWeight="800">= DATA STEWARD</text>
            <rect x="716" y="90" width="112" height="28" rx="6" fill="#FFFFFF" stroke="#A855F7" />
            <text x="772" y="108" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">Sensitivity Labels</text>
            <rect x="716" y="126" width="112" height="28" rx="6" fill="#FFFFFF" stroke="#A855F7" />
            <text x="772" y="144" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">ACL / User Rights</text>
            <rect x="716" y="162" width="112" height="28" rx="6" fill="#FFFFFF" stroke="#A855F7" />
            <text x="772" y="180" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">Encryption &amp; Backups</text>
            <rect x="716" y="198" width="112" height="44" rx="6" fill="#F3E8FF" stroke="#9333EA" />
            <text x="772" y="216" textAnchor="middle" fill="#581C87" fontSize="9.2" fontWeight="900">Accuracy, Privacy</text>
            <text x="772" y="231" textAnchor="middle" fill="#7E22CE" fontSize="8.8" fontWeight="700">&amp; Law Compliance</text>
          </g>

          <rect x="286" y="236" width="396" height="36" rx="8" fill="#1B2A3E" />
          <text x="484" y="258" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="800">
            EXAM KEY: Internal Payroll = Controller · Outsourced Payroll = Processor · Custodian = Steward
          </text>
        </svg>
      )}

      {/* ====================================================================
          5.1 SCENE 3: GOVERNANCE STRUCTURES & CONTROL MODELS (5-1-org-structures)
         ==================================================================== */}
      {concept.id === '5-1-org-structures' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Boards vs Committees */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="16" width="400" height="126" rx="12" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="20" y="16" width="400" height="28" rx="12" fill="#DF6B27" />
            <rect x="20" y="34" width="400" height="10" fill="#DF6B27" />
            <text x="34" y="34" fill="#FFFFFF" fontSize="11" fontWeight="900">1. BOARDS vs. COMMITTEES (OVERSIGHT LOOP)</text>
            <rect x="38" y="58" width="140" height="66" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.6" />
            <text x="108" y="80" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="900">BOARD</text>
            <text x="108" y="96" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Broad goals, funding</text>
            <text x="108" y="110" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">&amp; risk appetite</text>
            <path id="os-loop-1" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M 182 80 L 254 80" stroke="#DF6B27" strokeWidth="2.4" />
            <polygon points="259,80 250,75 250,85" fill="#DF6B27" />
            <path d="M 254 106 L 182 106" stroke="#1E64B5" strokeWidth="2.4" strokeDasharray="4 3" />
            <polygon points="178,106 187,101 187,111" fill="#1E64B5" />
            <text x="218" y="74" textAnchor="middle" fill="#C2410C" fontSize="8.2" fontWeight="800">DIRECTIVES</text>
            <text x="218" y="119" textAnchor="middle" fill="#1E64B5" fontSize="8.2" fontWeight="800">RESULTS</text>
            <rect x="262" y="58" width="142" height="66" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.6" />
            <text x="333" y="80" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="900">COMMITTEES</text>
            <text x="333" y="96" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">SMEs + Board liaison</text>
            <text x="333" y="110" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Execute &amp; report back</text>
            {activeStep === 0 && <circle data-packet-path="#os-loop-1" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>

          {/* Step 1: Public vs Private Sector */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="440" y="16" width="400" height="126" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="440" y="16" width="400" height="28" rx="12" fill="#1E64B5" />
            <rect x="440" y="34" width="400" height="10" fill="#1E64B5" />
            <text x="454" y="34" fill="#FFFFFF" fontSize="11" fontWeight="900">2. PUBLIC SECTOR vs. PRIVATE SECTOR</text>
            <rect x="458" y="58" width="174" height="68" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="545" y="76" textAnchor="middle" fill="#1E3A8A" fontSize="10.8" fontWeight="900">PUBLIC (Government)</text>
            <text x="545" y="92" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Legal, admin &amp; political</text>
            <text x="545" y="108" textAnchor="middle" fill="#1E64B5" fontSize="9.4" fontWeight="800">Open Public Meetings!</text>
            <rect x="648" y="58" width="174" height="68" rx="8" fill="#F8FAFC" stroke="#64748B" />
            <text x="735" y="76" textAnchor="middle" fill="#0F172A" fontSize="10.8" fontWeight="900">PRIVATE (Enterprise)</text>
            <text x="735" y="92" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Market &amp; shareholder goals</text>
            <text x="735" y="108" textAnchor="middle" fill="#475569" fontSize="9.4" fontWeight="800">Closed Boardrooms</text>
          </g>

          {/* Step 2: Centralized vs Decentralized */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="156" width="400" height="128" rx="12" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="20" y="156" width="400" height="28" rx="12" fill="#0E8A86" />
            <rect x="20" y="174" width="400" height="10" fill="#0E8A86" />
            <text x="34" y="174" fill="#FFFFFF" fontSize="11" fontWeight="900">3. CENTRALIZED vs. DECENTRALIZED GOVERNANCE</text>
            {/* Centralized Hub */}
            <circle cx="110" cy="232" r="20" fill="#0E8A86" />
            <text x="110" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">HQ</text>
            <line x1="90" y1="224" x2="62" y2="206" stroke="#0E8A86" strokeWidth="2" />
            <line x1="130" y1="224" x2="158" y2="206" stroke="#0E8A86" strokeWidth="2" />
            <line x1="90" y1="242" x2="62" y2="260" stroke="#0E8A86" strokeWidth="2" />
            <line x1="130" y1="242" x2="158" y2="260" stroke="#0E8A86" strokeWidth="2" />
            <circle cx="58" cy="204" r="6" fill="#99F6E4" stroke="#0F766E" />
            <circle cx="162" cy="204" r="6" fill="#99F6E4" stroke="#0F766E" />
            <circle cx="58" cy="262" r="6" fill="#99F6E4" stroke="#0F766E" />
            <circle cx="162" cy="262" r="6" fill="#99F6E4" stroke="#0F766E" />
            <text x="110" y="274" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="800">Centralized: Single Authority</text>
            {/* Decentralized Mesh */}
            <circle cx="278" cy="212" r="13" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <circle cx="352" cy="212" r="13" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <circle cx="315" cy="252" r="13" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <line x1="291" y1="212" x2="339" y2="212" stroke="#1E64B5" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="286" y1="223" x2="306" y2="241" stroke="#1E64B5" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="344" y1="223" x2="324" y2="241" stroke="#1E64B5" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="315" y="274" textAnchor="middle" fill="#1E3A8A" fontSize="9.2" fontWeight="800">Decentralized: Local Job Owners</text>
          </g>

          {/* Step 3: Technical Standards (MAC/DAC & LDAP/AD) */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="440" y="156" width="400" height="128" rx="12" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="440" y="156" width="400" height="28" rx="12" fill="#7D3FA0" />
            <rect x="440" y="174" width="400" height="10" fill="#7D3FA0" />
            <text x="454" y="174" fill="#FFFFFF" fontSize="11" fontWeight="900">4. ACCESS &amp; AUTH STANDARDS (MAC/DAC · LDAP/AD)</text>
            <rect x="456" y="198" width="174" height="72" rx="8" fill="#FAF5FF" stroke="#9333EA" />
            <text x="543" y="216" textAnchor="middle" fill="#6B21A8" fontSize="10.5" fontWeight="900">MAC over DAC</text>
            <text x="543" y="233" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Ban user-set DAC;</text>
            <text x="543" y="248" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">enforce system MAC labels</text>
            <text x="543" y="262" textAnchor="middle" fill="#7E22CE" fontSize="8.6" fontWeight="800">+ Badges · Biometrics · Escorts</text>

            <rect x="646" y="198" width="178" height="72" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="735" y="216" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">Central LDAP / AD</text>
            <text x="735" y="233" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">No local router/switch</text>
            <text x="735" y="248" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">or firewall admin accounts</text>
            <text x="735" y="262" textAnchor="middle" fill="#0E8A86" fontSize="8.6" fontWeight="800">Single Audited Identity Store</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.1 SCENE 4: OPERATIONAL POLICIES & OFFBOARDING TRAP (5-1-policies-lifecycle)
         ==================================================================== */}
      {concept.id === '5-1-policies-lifecycle' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: BCP vs DRP */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="18" width="200" height="264" rx="12" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="18" y="18" width="200" height="32" rx="12" fill="#0E8A86" />
            <rect x="18" y="38" width="200" height="12" fill="#0E8A86" />
            <text x="118" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">1. BCP vs. DRP</text>
            <rect x="32" y="66" width="172" height="86" rx="8" fill="#F0FDFA" stroke="#14B8A6" />
            <text x="118" y="85" textAnchor="middle" fill="#0F766E" fontSize="10.8" fontWeight="900">BCP (Continuity)</text>
            <text x="118" y="102" textAnchor="middle" fill="#334155" fontSize="9.3" fontWeight="600">POS credit network fails →</text>
            <text x="118" y="117" textAnchor="middle" fill="#334155" fontSize="9.3" fontWeight="600">manual phone approvals!</text>
            <text x="118" y="138" textAnchor="middle" fill="#0D9488" fontSize="8.8" fontWeight="800">Pre-documented &amp; tested</text>

            <rect x="32" y="166" width="172" height="98" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="118" y="185" textAnchor="middle" fill="#1E3A8A" fontSize="10.8" fontWeight="900">DRP (Widespread)</text>
            <text x="118" y="202" textAnchor="middle" fill="#334155" fontSize="9.3" fontWeight="600">Natural, Tech or Human</text>
            <text x="118" y="217" textAnchor="middle" fill="#334155" fontSize="9.3" fontWeight="600">extended disaster:</text>
            <text x="118" y="236" textAnchor="middle" fill="#1E64B5" fontSize="9.2" fontWeight="800">• Alternate Recovery Site</text>
            <text x="118" y="251" textAnchor="middle" fill="#1E64B5" fontSize="9.2" fontWeight="800">• Data Restore Methods</text>
          </g>

          {/* Step 1: Incident Policies & SOAR */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="230" y="18" width="198" height="264" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="230" y="18" width="198" height="32" rx="12" fill="#1E64B5" />
            <rect x="230" y="38" width="198" height="12" fill="#1E64B5" />
            <text x="329" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">2. IR &amp; SOAR PLAYBOOKS</text>
            <rect x="244" y="66" width="170" height="44" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="329" y="85" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">NIST SP 800-61 Rev 2</text>
            <text x="329" y="101" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">Malware · DDoS · Data Theft</text>
            <text x="329" y="130" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">5 Incident Roles:</text>
            <text x="329" y="147" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">IRT · IT Sec Mgmt · Compliance</text>
            <text x="329" y="162" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Technical Staff · User Community</text>
            <path id="pl-soar" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 329 174 L 329 202" stroke="#1E64B5" strokeWidth="2.6" />
            <polygon points="329,206 323,197 335,197" fill="#1E64B5" />
            <rect x="244" y="210" width="170" height="56" rx="8" fill="#1B2A3E" />
            <text x="329" y="232" textAnchor="middle" fill="#5EEAD4" fontSize="10.8" fontWeight="900">SOAR AUTOMATION</text>
            <text x="329" y="249" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">Turns manual playbooks into</text>
            <text x="329" y="260" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">automated cross-tool workflows</text>
            {activeStep === 1 && <circle data-packet-path="#pl-soar" r="5" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>

          {/* Step 2: SDLC & CCB Fallback */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="440" y="18" width="198" height="264" rx="12" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="440" y="18" width="198" height="32" rx="12" fill="#7D3FA0" />
            <rect x="440" y="38" width="198" height="12" fill="#7D3FA0" />
            <text x="539" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">3. SDLC &amp; CHANGE MGMT</text>
            <rect x="454" y="66" width="170" height="44" rx="8" fill="#FAF5FF" stroke="#A855F7" />
            <text x="539" y="84" textAnchor="middle" fill="#6B21A8" fontSize="10.2" fontWeight="900">WATERFALL (Linear)</text>
            <text x="539" y="99" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="600">Req → Dev → Test → Deploy</text>

            <rect x="454" y="120" width="170" height="44" rx="8" fill="#F0FDFA" stroke="#14B8A6" />
            <text x="539" y="138" textAnchor="middle" fill="#0F766E" fontSize="10.2" fontWeight="900">AGILE (Iterative Loops)</text>
            <text x="539" y="153" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="600">Fast repeat build/test/review</text>

            <rect x="454" y="176" width="170" height="90" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="539" y="196" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">CHANGE CONTROL (CCB)</text>
            <text x="539" y="213" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">• Frequency &amp; Duration</text>
            <text x="539" y="228" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">• Exact Install Steps</text>
            <text x="539" y="248" textAnchor="middle" fill="#C2410C" fontSize="9.8" fontWeight="900">★ FALLBACK PROCEDURE!</text>
          </g>

          {/* Step 3: Offboarding DISABLE ≠ DELETE */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="650" y="18" width="194" height="264" rx="12" fill="#FFFBEB" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} />
            <rect x="650" y="18" width="194" height="32" rx="12" fill="#D97706" />
            <rect x="650" y="38" width="194" height="12" fill="#D97706" />
            <text x="747" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">4. OFFBOARDING TRAP</text>

            {/* GREEN CHECK: DISABLE */}
            <rect x="664" y="64" width="166" height="96" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.2" />
            <text x="747" y="86" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">✓ DISABLE ACCOUNT</text>
            <text x="747" y="106" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">Blocks login immediately</text>
            <text x="747" y="122" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">Preserves encryption keys,</text>
            <text x="747" y="137" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700">encrypted files &amp; audit logs!</text>

            {/* RED X: DELETE */}
            <rect x="664" y="174" width="166" height="90" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.2" />
            <text x="747" y="198" textAnchor="middle" fill="#991B1B" fontSize="12.5" fontWeight="900">✗ NEVER DELETE FIRST</text>
            <text x="747" y="218" textAnchor="middle" fill="#B91C1C" fontSize="9.4" fontWeight="700">Orphans user keys &amp; SIDs!</text>
            <text x="747" y="234" textAnchor="middle" fill="#B91C1C" fontSize="9.4" fontWeight="700">Encrypted corporate data</text>
            <text x="747" y="249" textAnchor="middle" fill="#B91C1C" fontSize="9.4" fontWeight="800">permanently unrecoverable</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.1 SCENE 5: SECURITY CONSIDERATIONS & LEGAL SCOPE (5-1-security-considerations)
         ==================================================================== */}
      {concept.id === '5-1-security-considerations' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: SOX, HIPAA & App Logs */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="18" width="200" height="264" rx="12" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="18" width="200" height="32" rx="12" fill="#1E64B5" />
            <rect x="18" y="38" width="200" height="12" fill="#1E64B5" />
            <text x="118" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">1. SOX · HIPAA · LOGS</text>
            <rect x="32" y="64" width="172" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="118" y="83" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="900">SOX (2002)</text>
            <text x="118" y="99" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Protect financial data &amp;</text>
            <text x="118" y="113" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">authorized availability</text>
            <rect x="32" y="132" width="172" height="62" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="118" y="151" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="900">HIPAA (PHI)</text>
            <text x="118" y="167" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Storage, electronic transfer</text>
            <text x="118" y="181" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">&amp; 3rd-party disclosure</text>
            <rect x="32" y="204" width="172" height="62" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="118" y="224" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="900">RETENTION RULE</text>
            <text x="118" y="240" textAnchor="middle" fill="#78350F" fontSize="9.2" fontWeight="700">Covers App Data AND</text>
            <text x="118" y="254" textAnchor="middle" fill="#B45309" fontSize="9.6" fontWeight="900">Application Log Files!</text>
          </g>

          {/* Step 1: Legal Holds & Breach Disclosure */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="230" y="18" width="198" height="264" rx="12" fill="#FFFFFF" stroke={hi(1, '#D97706')} strokeWidth={sw(1)} />
            <rect x="230" y="18" width="198" height="32" rx="12" fill="#D97706" />
            <rect x="230" y="38" width="198" height="12" fill="#D97706" />
            <text x="329" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">2. LEGAL HOLDS &amp; NOTICE</text>
            <rect x="244" y="64" width="170" height="58" rx="8" fill="#FEF2F2" stroke="#EF4444" />
            <text x="329" y="84" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="900">REPORT ILLEGAL ACTIVITY</text>
            <text x="329" y="102" textAnchor="middle" fill="#7F1D1D" fontSize="9.2" fontWeight="600">Formal escalation procedures</text>
            <rect x="244" y="132" width="170" height="64" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
            <text x="329" y="152" textAnchor="middle" fill="#B45309" fontSize="10.8" fontWeight="900">LEGAL HOLD (FREEZE)</text>
            <text x="329" y="169" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Pauses scheduled deletion to</text>
            <text x="329" y="184" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">preserve litigation evidence</text>
            <rect x="244" y="206" width="170" height="60" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="329" y="226" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">BREACH DISCLOSURE</text>
            <text x="329" y="242" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Mandatory notification timers</text>
            <text x="329" y="256" textAnchor="middle" fill="#1E64B5" fontSize="9.2" fontWeight="700">Vary strictly by geography</text>
          </g>

          {/* Step 2: Cloud Residency & Utilities vs Healthcare */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="440" y="18" width="200" height="264" rx="12" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="440" y="18" width="200" height="32" rx="12" fill="#0E8A86" />
            <rect x="440" y="38" width="200" height="12" fill="#0E8A86" />
            <text x="540" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">3. CLOUD &amp; SECTOR SPLIT</text>
            <rect x="454" y="64" width="172" height="58" rx="8" fill="#F0FDFA" stroke="#0D9488" />
            <text x="540" y="83" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">CLOUD RESIDENCY</text>
            <text x="540" y="99" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Citizen data must physically</text>
            <text x="540" y="113" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">stay within national borders</text>

            <rect x="454" y="134" width="172" height="60" rx="8" fill="#1B2A3E" />
            <text x="540" y="153" textAnchor="middle" fill="#FDE68A" fontSize="10.3" fontWeight="900">POWER UTILITIES</text>
            <text x="540" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">AIR-GAPPED NETWORKS</text>
            <text x="540" y="184" textAnchor="middle" fill="#CBD5E1" fontSize="8.8" fontWeight="600">Physical isolation from internet</text>

            <rect x="454" y="204" width="172" height="62" rx="8" fill="#FAF5FF" stroke="#9333EA" />
            <text x="540" y="223" textAnchor="middle" fill="#6B21A8" fontSize="10.3" fontWeight="900">HEALTHCARE / MEDICINE</text>
            <text x="540" y="239" textAnchor="middle" fill="#7E22CE" fontSize="9.5" fontWeight="800">HEAVY ENCRYPTION</text>
            <text x="540" y="254" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="600">Private yet fast clinical access</text>
          </g>

          {/* Step 3: Local -> National -> Global Concentric Scope */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="652" y="18" width="192" height="264" rx="12" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="652" y="18" width="192" height="32" rx="12" fill="#7D3FA0" />
            <rect x="652" y="38" width="192" height="12" fill="#7D3FA0" />
            <text x="748" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">4. GEOGRAPHIC SCOPE</text>

            <circle cx="748" cy="144" r="76" fill="#FAF5FF" stroke="#9333EA" strokeWidth="2" strokeDasharray="5 3" />
            <circle cx="748" cy="154" r="52" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <circle cx="748" cy="166" r="28" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />

            <text x="748" y="88" textAnchor="middle" fill="#6B21A8" fontSize="10.5" fontWeight="900">GLOBAL</text>
            <text x="748" y="124" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">NATIONAL</text>
            <text x="748" y="170" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="900">LOCAL</text>

            <text x="748" y="236" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="700">Local: City/County/State ops</text>
            <text x="748" y="250" textAnchor="middle" fill="#1E64B5" fontSize="9.2" fontWeight="700">National: Defense + strong crypto</text>
            <text x="748" y="264" textAnchor="middle" fill="#7D3FA0" fontSize="9.2" fontWeight="800">Global: Multi-country laws</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.2 SCENE 6: 5 RISK ASSESSMENT TYPES (5-2-assessment-types)
         ==================================================================== */}
      {concept.id === '5-2-assessment-types' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="at-spine" className="scene-draw-path" d="M 60 150 L 800 150" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 5" />
          <circle data-packet-path="#at-spine" r="6" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="2" />

          {/* Step 0: One-Time */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="24" width="194" height="252" rx="12" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="24" width="194" height="32" rx="12" fill="#1E64B5" />
            <rect x="20" y="44" width="194" height="12" fill="#1E64B5" />
            <text x="117" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">1. ONE-TIME</text>
            <circle cx="117" cy="108" r="28" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2.5" />
            <text x="117" y="114" textAnchor="middle" fill="#1E64B5" fontSize="18" fontWeight="900">1×</text>
            <text x="117" y="160" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">Project-Bounded</text>
            <text x="117" y="180" textAnchor="middle" fill="#475569" fontSize="9.6" fontWeight="600">• Company M&amp;A Acquisition</text>
            <text x="117" y="198" textAnchor="middle" fill="#475569" fontSize="9.6" fontWeight="600">• New Hardware/Software</text>
            <rect x="36" y="220" width="162" height="38" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="117" y="243" textAnchor="middle" fill="#1E3A8A" fontSize="9.4" fontWeight="800">Runs Once Before Go-Live</text>
          </g>

          {/* Step 1: Ongoing */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="228" y="24" width="194" height="252" rx="12" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="228" y="24" width="194" height="32" rx="12" fill="#0E8A86" />
            <rect x="228" y="44" width="194" height="12" fill="#0E8A86" />
            <text x="325" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">2. ONGOING</text>
            <circle cx="325" cy="108" r="28" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2.5" strokeDasharray="10 4" />
            <text x="325" y="114" textAnchor="middle" fill="#0E8A86" fontSize="18" fontWeight="900">∞</text>
            <text x="325" y="160" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">Change Control Gate</text>
            <text x="325" y="180" textAnchor="middle" fill="#475569" fontSize="9.6" fontWeight="600">• Continuous every ticket</text>
            <text x="325" y="198" textAnchor="middle" fill="#475569" fontSize="9.6" fontWeight="600">• Embedded in CCB flow</text>
            <rect x="244" y="220" width="162" height="38" rx="8" fill="#F0FDFA" stroke="#5EEAD4" />
            <text x="325" y="243" textAnchor="middle" fill="#115E59" fontSize="9.4" fontWeight="800">Always-On Risk Check</text>
          </g>

          {/* Step 2: Ad Hoc */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="436" y="24" width="194" height="252" rx="12" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="436" y="24" width="194" height="32" rx="12" fill="#DF6B27" />
            <rect x="436" y="44" width="194" height="12" fill="#DF6B27" />
            <text x="533" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">3. AD HOC (&quot;FOR THIS&quot;)</text>
            <polygon points="533,76 565,132 501,132" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2.4" />
            <text x="533" y="122" textAnchor="middle" fill="#C2410C" fontSize="18" fontWeight="900">!</text>
            <text x="533" y="160" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">Temporary Task Force</text>
            <text x="533" y="180" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">CEO hears peer attack →</text>
            <text x="533" y="198" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">Narrow report → Disbands</text>
            <rect x="452" y="220" width="162" height="38" rx="8" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="533" y="243" textAnchor="middle" fill="#9A3412" fontSize="9.4" fontWeight="800">Single Emerging Threat</text>
          </g>

          {/* Step 3: Scheduled vs Mandate-Driven */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="644" y="24" width="198" height="252" rx="12" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="644" y="24" width="198" height="32" rx="12" fill="#7D3FA0" />
            <rect x="644" y="44" width="198" height="12" fill="#7D3FA0" />
            <text x="743" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">4. SCHEDULED vs. MANDATE</text>

            <rect x="658" y="68" width="170" height="86" rx="8" fill="#FAF5FF" stroke="#A855F7" />
            <text x="743" y="88" textAnchor="middle" fill="#6B21A8" fontSize="10.5" fontWeight="900">SCHEDULED / PERIODIC</text>
            <text x="743" y="106" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">Internal calendar cadence</text>
            <text x="743" y="123" textAnchor="middle" fill="#7D3FA0" fontSize="10" fontWeight="800">Every 3 / 6 / 12 Months</text>
            <text x="743" y="140" textAnchor="middle" fill="#64748B" fontSize="8.8" fontWeight="600">Maintains live risk docs</text>

            <rect x="658" y="168" width="170" height="92" rx="8" fill="#1B2A3E" />
            <text x="743" y="188" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="900">MANDATE-DRIVEN</text>
            <text x="743" y="206" textAnchor="middle" fill="#E2E8F0" fontSize="9.4" fontWeight="600">Required by external rule</text>
            <text x="743" y="224" textAnchor="middle" fill="#5EEAD4" fontSize="10.2" fontWeight="900">Ex: Annual PCI DSS</text>
            <text x="743" y="244" textAnchor="middle" fill="#CBD5E1" fontSize="8.8" fontWeight="600">Credit card storage mandate</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.2 SCENE 7: QUANTITATIVE RISK MATH (5-2-quantitative-math)
         ==================================================================== */}
      {concept.id === '5-2-quantitative-math' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="qm-flow-1" className="scene-draw-path" d="M 218 148 L 252 148" stroke="#0E8A86" strokeWidth="3.2" />
          <polygon points="258,148 248,142 248,154" fill="#0E8A86" />
          <path id="qm-flow-2" className="scene-draw-path" d="M 436 148 L 470 148" stroke="#1E64B5" strokeWidth="3.2" />
          <polygon points="476,148 466,142 466,154" fill="#1E64B5" />
          <path id="qm-flow-3" className="scene-draw-path" d="M 632 148 L 664 148" stroke="#DF6B27" strokeWidth="3.2" />
          <polygon points="670,148 660,142 660,154" fill="#DF6B27" />

          {activeStep === 1 && <circle data-packet-path="#qm-flow-1" r="5.5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.5" />}
          {activeStep === 2 && <circle data-packet-path="#qm-flow-2" r="5.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" />}
          {activeStep === 3 && <circle data-packet-path="#qm-flow-3" r="5.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />}

          {/* Step 0: AV & EF */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="30" width="200" height="240" rx="12" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="18" y="30" width="200" height="32" rx="12" fill="#0E8A86" />
            <rect x="18" y="50" width="200" height="12" fill="#0E8A86" />
            <text x="118" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">1. AV × EF INPUTS</text>
            <rect x="32" y="76" width="172" height="76" rx="8" fill="#F0FDFA" stroke="#14B8A6" />
            <text x="118" y="96" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="900">Asset Value (AV)</text>
            <text x="118" y="115" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="900">$1,000 Laptop</text>
            <text x="118" y="133" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">+ lost sales, fines &amp; data</text>

            <rect x="32" y="168" width="172" height="86" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="118" y="188" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="900">Exposure Factor (EF)</text>
            <text x="118" y="208" textAnchor="middle" fill="#1E64B5" fontSize="13.5" fontWeight="900">1.0 (100% Loss)</text>
            <text x="118" y="226" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Quarter lost = 0.25</text>
            <text x="118" y="241" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Entire laptop stolen = 1.0</text>
          </g>

          {/* Step 1: SLE */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="258" y="56" width="178" height="186" rx="12" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="258" y="56" width="178" height="32" rx="12" fill="#0D9488" />
            <rect x="258" y="76" width="178" height="12" fill="#0D9488" />
            <text x="347" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">2. SLE FORMULA</text>
            <text x="347" y="122" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">SLE = AV × EF</text>
            <rect x="274" y="138" width="146" height="44" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="347" y="157" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="800">$1,000 × 1.0</text>
            <text x="347" y="174" textAnchor="middle" fill="#0E8A86" fontSize="14" fontWeight="900">= $1,000 SLE</text>
            <text x="347" y="206" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">Cost of ONE risk event</text>
            <text x="347" y="222" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="600">Feeds directly into ALE →</text>
          </g>

          {/* Step 2: ARO */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="476" y="56" width="156" height="186" rx="12" fill="#FFFFFF" stroke={hi(2, '#1E64B5')} strokeWidth={sw(2)} />
            <rect x="476" y="56" width="156" height="32" rx="12" fill="#1E64B5" />
            <rect x="476" y="76" width="156" height="12" fill="#1E64B5" />
            <text x="554" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">3. ARO RATE</text>
            <text x="554" y="118" textAnchor="middle" fill="#1E64B5" fontSize="22" fontWeight="900">7 / yr</text>
            <text x="554" y="140" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">Annualized Rate</text>
            <text x="554" y="154" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">of Occurrence</text>
            <rect x="488" y="170" width="132" height="58" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="554" y="188" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="800">Location Matters:</text>
            <text x="554" y="204" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="600">Hurricane ARO:</text>
            <text x="554" y="218" textAnchor="middle" fill="#1E64B5" fontSize="8.8" fontWeight="800">Montana &lt; Florida</text>
          </g>

          {/* Step 3: ALE Result */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="670" y="30" width="174" height="240" rx="12" fill="#1B2A3E" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="670" y="30" width="174" height="32" rx="12" fill="#DF6B27" />
            <rect x="670" y="50" width="174" height="12" fill="#DF6B27" />
            <text x="757" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">4. ALE YEARLY LOSS</text>
            <text x="757" y="102" textAnchor="middle" fill="#FDE68A" fontSize="14.5" fontWeight="900">ALE = SLE × ARO</text>
            <rect x="684" y="118" width="146" height="54" rx="8" fill="#0E8A86" />
            <text x="757" y="139" textAnchor="middle" fill="#CCFBF1" fontSize="10.5" fontWeight="800">$1,000 × 7 / yr</text>
            <text x="757" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">= $7,000 / yr</text>
            <text x="757" y="198" textAnchor="middle" fill="#E2E8F0" fontSize="9.4" fontWeight="700">Cost-Benefit Ceiling:</text>
            <text x="757" y="214" textAnchor="middle" fill="#94A3B8" fontSize="8.9" fontWeight="600">Control spend &lt; ALE</text>
            <text x="757" y="236" textAnchor="middle" fill="#FDBA74" fontSize="8.8" fontWeight="800">Pair with Qualitative</text>
            <text x="757" y="250" textAnchor="middle" fill="#FDBA74" fontSize="8.8" fontWeight="800">for sensitive data!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.2 SCENE 8: QUALITATIVE MATRIX, APPETITE & REGISTER (5-2-qualitative-register)
         ==================================================================== */}
      {concept.id === '5-2-qualitative-register' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Matrix & 4 Impact Priorities */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="16" width="206" height="268" rx="12" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="18" y="16" width="206" height="30" rx="12" fill="#7D3FA0" />
            <rect x="18" y="34" width="206" height="12" fill="#7D3FA0" />
            <text x="121" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">1. MATRIX &amp; 4 IMPACTS</text>
            {/* Mini 3x3 Heat Grid */}
            <rect x="42" y="60" width="38" height="22" rx="4" fill="#FDE68A" />
            <rect x="84" y="60" width="38" height="22" rx="4" fill="#FB923C" />
            <rect x="126" y="60" width="38" height="22" rx="4" fill="#E11D48" />
            <rect x="42" y="86" width="38" height="22" rx="4" fill="#86EFAC" />
            <rect x="84" y="86" width="38" height="22" rx="4" fill="#FDE68A" />
            <rect x="126" y="86" width="38" height="22" rx="4" fill="#FB923C" />
            <text x="172" y="75" fill="#7D3FA0" fontSize="8.5" fontWeight="900">V.High ✓</text>
            <text x="172" y="100" fill="#64748B" fontSize="8.5" fontWeight="700">Med</text>
            <rect x="32" y="118" width="178" height="24" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="121" y="134" textAnchor="middle" fill="#92400E" fontSize="8.8" fontWeight="900">Top Likelihood ≠ Critical!</text>

            <text x="121" y="164" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="900">Impact Priority Order:</text>
            <rect x="34" y="174" width="174" height="24" rx="6" fill="#FEF2F2" stroke="#EF4444" />
            <text x="121" y="190" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">1. LIFE (Always #1!)</text>
            <text x="121" y="214" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">2. Property</text>
            <text x="121" y="232" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">3. Safety</text>
            <text x="121" y="250" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">4. Financial ($)</text>
            <text x="121" y="272" textAnchor="middle" fill="#7D3FA0" fontSize="8.6" fontWeight="800">Likelihood (Qual) vs. Prob (Quant)</text>
          </g>

          {/* Step 1: Inherent vs Residual */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="234" y="16" width="194" height="268" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="234" y="16" width="194" height="30" rx="12" fill="#1E64B5" />
            <rect x="234" y="34" width="194" height="12" fill="#1E64B5" />
            <text x="331" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">2. INHERENT → RESIDUAL</text>

            <rect x="252" y="64" width="158" height="52" rx="8" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
            <text x="331" y="84" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="900">INHERENT RISK</text>
            <text x="331" y="102" textAnchor="middle" fill="#7F1D1D" fontSize="9.2" fontWeight="600">Raw risk BEFORE controls</text>

            <path id="qr-drop" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 331 118 L 331 198" stroke="#1E64B5" strokeWidth="3" />
            <polygon points="331,202 325,193 337,193" fill="#1E64B5" />
            <rect x="262" y="138" width="138" height="38" rx="19" fill="#0E8A86" />
            <text x="331" y="161" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">− CONTROLS APPLIED</text>

            <rect x="252" y="206" width="158" height="60" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
            <text x="331" y="227" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="900">RESIDUAL RISK</text>
            <text x="331" y="244" textAnchor="middle" fill="#047857" fontSize="9.2" fontWeight="600">Remaining exposure</text>
            <text x="331" y="257" textAnchor="middle" fill="#047857" fontSize="8.8" fontWeight="800">(Never truly 0%)</text>
            {activeStep === 1 && <circle data-packet-path="#qr-drop" r="5" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>

          {/* Step 2: Appetite, Tolerance & 3 Postures */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="438" y="16" width="194" height="268" rx="12" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="438" y="16" width="194" height="30" rx="12" fill="#0E8A86" />
            <rect x="438" y="34" width="194" height="12" fill="#0E8A86" />
            <text x="535" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">3. APPETITE &amp; POSTURES</text>

            <rect x="454" y="62" width="162" height="66" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="535" y="81" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">HIGHWAY ANALOGY</text>
            <text x="535" y="98" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">Appetite = 55 mph limit</text>
            <text x="535" y="114" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">Tolerance = rain/ticket buffer</text>

            <text x="535" y="148" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900">3 Risk Appetite Postures:</text>
            <rect x="454" y="158" width="162" height="30" rx="6" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="535" y="177" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">CONSERVATIVE (Low)</text>
            <rect x="454" y="196" width="162" height="30" rx="6" fill="#F8FAFC" stroke="#64748B" />
            <text x="535" y="215" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="900">NEUTRAL (Balanced)</text>
            <rect x="454" y="234" width="162" height="30" rx="6" fill="#FFF7ED" stroke="#DF6B27" />
            <text x="535" y="253" textAnchor="middle" fill="#C2410C" fontSize="10" fontWeight="900">EXPANSIONARY (High)</text>
          </g>

          {/* Step 3: Risk Register, KRI & Reporting */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="642" y="16" width="202" height="268" rx="12" fill="#1B2A3E" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} />
            <rect x="642" y="16" width="202" height="30" rx="12" fill="#D97706" />
            <rect x="642" y="34" width="202" height="12" fill="#D97706" />
            <text x="743" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">4. REGISTER &amp; REPORTING</text>

            <rect x="656" y="60" width="174" height="114" rx="8" fill="#0F172A" stroke="#475569" />
            <text x="743" y="80" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="900">RISK REGISTER FIELDS</text>
            <text x="668" y="100" fill="#E2E8F0" fontSize="9.4" fontWeight="700">• ID, Description &amp; Owner</text>
            <text x="668" y="117" fill="#E2E8F0" fontSize="9.4" fontWeight="700">• Status &amp; Treatment Plan</text>
            <text x="668" y="135" fill="#5EEAD4" fontSize="9.6" fontWeight="900">• KRI (Key Risk Indicator)</text>
            <text x="668" y="153" fill="#FCA5A5" fontSize="9.6" fontWeight="900">• Risk Threshold Limit</text>

            <rect x="656" y="188" width="174" height="80" rx="8" fill="#334155" stroke="#F59E0B" />
            <text x="743" y="208" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="900">EXECUTIVE REPORTING</text>
            <text x="743" y="226" textAnchor="middle" fill="#F8FAFC" fontSize="9.3" fontWeight="600">Consolidates 100s of risks</text>
            <text x="743" y="242" textAnchor="middle" fill="#5EEAD4" fontSize="9.4" fontWeight="800">Critical &amp; Emerging Risks</text>
            <text x="743" y="257" textAnchor="middle" fill="#CBD5E1" fontSize="8.8" fontWeight="600">Guides leadership budget</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.2 SCENE 9: 4 RISK RESPONSES + EXEMPTION vs EXCEPTION (5-2-risk-responses)
         ==================================================================== */}
      {concept.id === '5-2-risk-responses' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Avoid vs Mitigate */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="402" height="124" rx="12" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="20" y="18" width="402" height="28" rx="12" fill="#DF6B27" />
            <rect x="20" y="34" width="402" height="12" fill="#DF6B27" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="11" fontWeight="900">1. AVOID vs. MITIGATE (PROACTIVE REDUCTION)</text>

            <rect x="36" y="58" width="176" height="72" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="124" y="78" textAnchor="middle" fill="#6B21A8" fontSize="11.5" fontWeight="900">AVOID</text>
            <text x="124" y="96" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">Remove risk source completely</text>
            <text x="124" y="114" textAnchor="middle" fill="#7D3FA0" fontSize="9.2" fontWeight="800">Zero ongoing mgmt needed</text>

            <rect x="230" y="58" width="176" height="72" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="318" y="78" textAnchor="middle" fill="#C2410C" fontSize="11.5" fontWeight="900">MITIGATE</text>
            <text x="318" y="96" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">Deploy controls to lower risk</text>
            <text x="318" y="114" textAnchor="middle" fill="#DF6B27" fontSize="9.2" fontWeight="800">Ex: Next-Gen Firewall (NGFW)</text>
          </g>

          {/* Step 1: Transfer vs Accept */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="438" y="18" width="402" height="124" rx="12" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="438" y="18" width="402" height="28" rx="12" fill="#0E8A86" />
            <rect x="438" y="34" width="402" height="12" fill="#0E8A86" />
            <text x="452" y="36" fill="#FFFFFF" fontSize="11" fontWeight="900">2. TRANSFER vs. ACCEPT (SHIFT OR RETAIN)</text>

            <rect x="454" y="58" width="176" height="72" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="542" y="78" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="900">TRANSFER</text>
            <text x="542" y="96" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">Shift financial loss to 3rd party</text>
            <text x="542" y="114" textAnchor="middle" fill="#0E8A86" fontSize="9.2" fontWeight="800">Ex: Cybersecurity Insurance</text>

            <rect x="648" y="58" width="176" height="72" rx="8" fill="#F1F5F9" stroke="#1B2A3E" strokeWidth="1.8" />
            <text x="736" y="78" textAnchor="middle" fill="#1B2A3E" fontSize="11.5" fontWeight="900">ACCEPT (Most Common)</text>
            <text x="736" y="96" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">Acknowledge &amp; retain risk</text>
            <text x="736" y="114" textAnchor="middle" fill="#1E64B5" fontSize="9.2" fontWeight="800">+ Exemptions / Exceptions ↓</text>
          </g>

          {/* Step 2: Policy Exemption */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="156" width="402" height="126" rx="12" fill="#FFFBEB" stroke={hi(2, '#D97706')} strokeWidth={sw(2)} />
            <rect x="20" y="156" width="402" height="28" rx="12" fill="#D97706" />
            <rect x="20" y="172" width="402" height="12" fill="#D97706" />
            <text x="34" y="174" fill="#FFFFFF" fontSize="11" fontWeight="900">3. POLICY EXEMPTION (CANNOT COMPLY AT ALL)</text>
            <rect x="38" y="198" width="124" height="68" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
            <text x="100" y="218" textAnchor="middle" fill="#92400E" fontSize="10.2" fontWeight="900">FACTORY PC</text>
            <text x="100" y="235" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">Vendor forbids</text>
            <text x="100" y="249" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">Windows patches</text>
            <path id="rr-exemp" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 166 232 L 222 232" stroke="#D97706" strokeWidth="2.8" />
            <polygon points="228,232 218,226 218,238" fill="#D97706" />
            <rect x="232" y="198" width="174" height="68" rx="8" fill="#1B2A3E" />
            <text x="319" y="218" textAnchor="middle" fill="#FDE68A" fontSize="10.2" fontWeight="900">PERMANENT WAIVER</text>
            <text x="319" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="9.4" fontWeight="700">Compensating Control:</text>
            <text x="319" y="252" textAnchor="middle" fill="#5EEAD4" fontSize="9.8" fontWeight="900">AIR-GAPPED OFF NETWORK</text>
            {activeStep === 2 && <circle data-packet-path="#rr-exemp" r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>

          {/* Step 3: Policy Exception */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="438" y="156" width="402" height="126" rx="12" fill="#FFF7ED" stroke={hi(3, '#EA580C')} strokeWidth={sw(3)} />
            <rect x="438" y="156" width="402" height="28" rx="12" fill="#EA580C" />
            <rect x="438" y="172" width="402" height="12" fill="#EA580C" />
            <text x="452" y="174" fill="#FFFFFF" fontSize="11" fontWeight="900">4. POLICY EXCEPTION (TEMPORARY / CONDITIONAL)</text>
            <rect x="456" y="198" width="130" height="68" rx="8" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.8" />
            <text x="521" y="218" textAnchor="middle" fill="#9A3412" fontSize="10.2" fontWeight="900">3-DAY PATCH SLA</text>
            <text x="521" y="235" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">QA test shows patch</text>
            <text x="521" y="249" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">crashes critical app</text>
            <path id="rr-excep" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 590 232 L 642 232" stroke="#EA580C" strokeWidth="2.8" />
            <polygon points="648,232 638,226 638,238" fill="#EA580C" />
            <rect x="652" y="198" width="172" height="68" rx="8" fill="#FFFFFF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="738" y="218" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">TEMPORARY DELAY</text>
            <text x="738" y="235" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">Pause 3-day SLA until</text>
            <text x="738" y="251" textAnchor="middle" fill="#1E64B5" fontSize="9.4" fontWeight="800">app vendor ships fix!</text>
            {activeStep === 3 && <circle data-packet-path="#rr-excep" r="5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.2 SCENE 10: BUSINESS IMPACT ANALYSIS (5-2-bia-metrics)
         ==================================================================== */}
      {concept.id === '5-2-bia-metrics' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Dark Blueprint Timeline Header Band */}
          <rect x="18" y="14" width="824" height="128" rx="14" fill="#1B2A3E" stroke="#334155" strokeWidth="2" />
          <line x1="48" y1="84" x2="812" y2="84" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

          {/* Outage Pivot */}
          <line x1="360" y1="26" x2="360" y2="132" stroke="#F43F5E" strokeWidth="2.5" strokeDasharray="4 3" />
          <circle cx="360" cy="84" r="13" fill="#E11D48" stroke="#FFE4E6" strokeWidth="2.5" />
          <text x="360" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">!</text>
          <text x="360" y="126" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontWeight="900">FAILURE EVENT</text>

          {/* RPO Animated Arrow (BACKWARD) */}
          <path id="t-bia-rpo" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M 344 84 L 74 84" stroke="#60A5FA" strokeWidth="4.5" />
          <polygon points="62,84 78,76 78,92" fill="#60A5FA" />
          <text x="208" y="64" textAnchor="middle" fill="#93C5FD" fontSize="12" fontWeight="900">← RPO (DATA LOSS POINT)</text>
          <text x="72" y="110" textAnchor="middle" fill="#93C5FD" fontSize="9.2" fontWeight="800">LAST BACKUP</text>
          {activeStep === 0 && <circle data-packet-path="#t-bia-rpo" r="6" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2" />}

          {/* RTO Animated Arrow (FORWARD) */}
          <path id="t-bia-rto" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 376 84 L 664 84" stroke="#2DD4BF" strokeWidth="4.5" />
          <polygon points="676,84 660,76 660,92" fill="#2DD4BF" />
          <text x="524" y="64" textAnchor="middle" fill="#5EEAD4" fontSize="12" fontWeight="900">RTO (TIME TO RECOVER OPS) →</text>
          <text x="676" y="110" textAnchor="middle" fill="#5EEAD4" fontSize="9.2" fontWeight="800">DB + WEB LIVE</text>
          {activeStep === 1 && <circle data-packet-path="#t-bia-rto" r="6" fill="#5EEAD4" stroke="#115E59" strokeWidth="2" />}

          {/* MTBF Next Uptime Span */}
          <path id="t-bia-mtbf" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 692 84 L 806 84" stroke="#FBBF24" strokeWidth="4" strokeDasharray="6 3" />
          <text x="752" y="64" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="900">MTBF UPTIME →</text>
          {activeStep === 3 && <circle data-packet-path="#t-bia-mtbf" r="5.5" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />}

          {/* 4 Clickable Detail Cards Below Timeline */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="156" width="198" height="128" rx="12" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <text x="117" y="178" textAnchor="middle" fill="#1E64B5" fontSize="11.5" fontWeight="900">1. RPO (LOOKING BACK)</text>
            <text x="117" y="198" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Data Recovery Point</text>
            <text x="117" y="216" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Ex: Must restore ≥12 mo of</text>
            <text x="117" y="231" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">customer data to reopen</text>
            <rect x="32" y="246" width="170" height="24" rx="6" fill="#EFF6FF" />
            <text x="117" y="262" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="800">Drives Backup Frequency</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="226" y="156" width="198" height="128" rx="12" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <text x="325" y="178" textAnchor="middle" fill="#0E8A86" fontSize="11.5" fontWeight="900">2. RTO (LOOKING FWD)</text>
            <text x="325" y="198" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Max Downtime Target</text>
            <text x="325" y="216" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Total time until BOTH DB</text>
            <text x="325" y="231" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">&amp; Web servers are running</text>
            <rect x="240" y="246" width="170" height="24" rx="6" fill="#F0FDFA" />
            <text x="325" y="262" textAnchor="middle" fill="#115E59" fontSize="9" fontWeight="800">#1 Metric Execs Ask For</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="434" y="156" width="198" height="128" rx="12" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <text x="533" y="178" textAnchor="middle" fill="#DF6B27" fontSize="11.5" fontWeight="900">3. MTTR (FIX CYCLE)</text>
            <text x="533" y="198" textAnchor="middle" fill="#0F172A" fontSize="9.6" fontWeight="800">Diagnose→Spare→Install→Cfg</text>
            <text x="533" y="216" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Lower MTTR with on-site</text>
            <text x="533" y="231" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">spares or 2-hr delivery SLA</text>
            <rect x="448" y="246" width="170" height="24" rx="6" fill="#FFF7ED" />
            <text x="533" y="262" textAnchor="middle" fill="#9A3412" fontSize="9" fontWeight="800">Goal: LOWER MTTR ↓</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="642" y="156" width="200" height="128" rx="12" fill="#FFFFFF" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} />
            <text x="742" y="178" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="900">4. MTBF (RELIABILITY)</text>
            <text x="742" y="200" textAnchor="middle" fill="#0F172A" fontSize="10.8" fontWeight="900">Uptime ÷ Breakdowns</text>
            <text x="742" y="218" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Manufacturer spec OR</text>
            <text x="742" y="233" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">historical failure tracking</text>
            <rect x="656" y="246" width="172" height="24" rx="6" fill="#FEF3C7" />
            <text x="742" y="262" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="800">Goal: HIGHER MTBF ↑</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.3 SCENE 11: VENDOR DUE DILIGENCE, AUDITS & ROE (5-3-vendor-vetting)
         ==================================================================== */}
      {concept.id === '5-3-vendor-vetting' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="vv-pipe" className="scene-draw-path" d="M 214 150 L 650 150" stroke="#1E64B5" strokeWidth="3" strokeDasharray="6 4" />
          <circle data-packet-path="#vv-pipe" r="6" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />

          {/* Step 0: Due Diligence & Conflicts */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="20" width="198" height="260" rx="12" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="20" width="198" height="32" rx="12" fill="#1E64B5" />
            <rect x="18" y="40" width="198" height="12" fill="#1E64B5" />
            <text x="117" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">1. DUE DILIGENCE</text>
            <text x="117" y="74" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Verify Before Signing</text>
            <text x="117" y="92" textAnchor="middle" fill="#334155" fontSize="9.3" fontWeight="600">• Confirm revenue &amp; clients</text>
            <text x="117" y="108" textAnchor="middle" fill="#334155" fontSize="9.3" fontWeight="600">• Background checks &amp; Q&amp;A</text>
            <rect x="32" y="128" width="170" height="136" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
            <text x="117" y="148" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">CONFLICT OF INTEREST</text>
            <text x="117" y="170" textAnchor="middle" fill="#7F1D1D" fontSize="9.2" fontWeight="700">✗ Serves top competitor</text>
            <text x="117" y="192" textAnchor="middle" fill="#7F1D1D" fontSize="9.2" fontWeight="700">✗ Employs exec&apos;s relative</text>
            <text x="117" y="214" textAnchor="middle" fill="#7F1D1D" fontSize="9.2" fontWeight="700">✗ Gifts tied to signing</text>
            <text x="117" y="246" textAnchor="middle" fill="#B91C1C" fontSize="8.8" fontWeight="800">Compromises judgment!</text>
          </g>

          {/* Step 1: Independent Assessments */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="228" y="20" width="194" height="260" rx="12" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="228" y="20" width="194" height="32" rx="12" fill="#0E8A86" />
            <rect x="228" y="40" width="194" height="12" fill="#0E8A86" />
            <text x="325" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">2. INDEPENDENT AUDITS</text>
            <circle cx="325" cy="110" r="36" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2.5" />
            <text x="325" y="106" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="900">SOC 2</text>
            <text x="325" y="122" textAnchor="middle" fill="#0D9488" fontSize="10" fontWeight="800">Type II</text>
            <text x="325" y="170" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="900">Outside Perspective</text>
            <text x="325" y="190" textAnchor="middle" fill="#475569" fontSize="9.3" fontWeight="600">Internal staff have narrow</text>
            <text x="325" y="206" textAnchor="middle" fill="#475569" fontSize="9.3" fontWeight="600">tunnel vision; external</text>
            <text x="325" y="222" textAnchor="middle" fill="#475569" fontSize="9.3" fontWeight="600">assessors bring cross-org</text>
            <text x="325" y="238" textAnchor="middle" fill="#0E8A86" fontSize="9.5" fontWeight="800">insight &amp; catch blind spots!</text>
          </g>

          {/* Step 2: Pen Testing & 5 RoE Params */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="434" y="20" width="204" height="260" rx="12" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="434" y="20" width="204" height="32" rx="12" fill="#DF6B27" />
            <rect x="434" y="40" width="204" height="12" fill="#DF6B27" />
            <text x="536" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">3. PEN TEST &amp; 5 RoE PARAMS</text>
            <text x="536" y="72" textAnchor="middle" fill="#C2410C" fontSize="9.6" fontWeight="900">Actively Exploits (≠ Passive Scan)</text>
            {[
              '1. Vector: Physical / Int / Ext',
              '2. Timing: Work vs. After-Hrs',
              '3. Scope: In / Out-of-Scope IPs',
              '4. Emergency Contacts (ICE)',
              '5. Sensitive Data Handling',
            ].map((line, i) => (
              <g key={line} transform={`translate(448, ${86 + i * 36})`}>
                <rect x="0" y="0" width="176" height="28" rx="6" fill="#FFF7ED" stroke="#FDBA74" />
                <text x="10" y="18" fill="#9A3412" fontSize="9.5" fontWeight="800">{line}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Negotiated Right-to-Audit */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="650" y="20" width="194" height="260" rx="12" fill="#1B2A3E" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="650" y="20" width="194" height="32" rx="12" fill="#7D3FA0" />
            <rect x="650" y="40" width="194" height="12" fill="#7D3FA0" />
            <text x="747" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">4. RIGHT-TO-AUDIT</text>
            <rect x="664" y="64" width="166" height="34" rx="6" fill="#FEF3C7" />
            <text x="747" y="80" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="900">NEGOTIATED CLAUSE</text>
            <text x="747" y="92" textAnchor="middle" fill="#B45309" fontSize="8.3" fontWeight="700">Compliance OR Best Practice</text>
            <text x="747" y="122" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="900">4 Core Audit Focus Areas:</text>
            <text x="670" y="146" fill="#F8FAFC" fontSize="9.8" fontWeight="700">✓ Access Management (IAM)</text>
            <text x="670" y="170" fill="#F8FAFC" fontSize="9.8" fontWeight="700">✓ Employee Offboarding</text>
            <text x="670" y="194" fill="#F8FAFC" fontSize="9.8" fontWeight="700">✓ Password Security/Storage</text>
            <text x="670" y="218" fill="#F8FAFC" fontSize="9.8" fontWeight="700">✓ VPN Access Controls</text>
            <text x="747" y="256" textAnchor="middle" fill="#CBD5E1" fontSize="8.8" fontWeight="600">Usually run by neutral 3rd party</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.3 SCENE 12: END-TO-END SUPPLY CHAIN & 2020 SOLARWINDS (5-3-supply-chain)
         ==================================================================== */}
      {concept.id === '5-3-supply-chain' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="sc-chain-path" className="scene-draw-path" d="M 196 146 L 664 146" stroke="#DF6B27" strokeWidth="4" />
          <circle data-packet-path="#sc-chain-path" r="6.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />

          {/* Step 0: Raw Materials -> 4th Party */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="34" width="186" height="232" rx="12" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="34" width="186" height="32" rx="12" fill="#1E64B5" />
            <rect x="18" y="54" width="186" height="12" fill="#1E64B5" />
            <text x="111" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">1. RAW TO FINAL</text>
            <rect x="34" y="84" width="154" height="36" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="111" y="106" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">Raw Materials / Code</text>
            <text x="111" y="135" textAnchor="middle" fill="#1E64B5" fontSize="13" fontWeight="900">↓</text>
            <rect x="34" y="144" width="154" height="36" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="111" y="166" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">4th-Party Subcontractors</text>
            <text x="111" y="195" textAnchor="middle" fill="#1E64B5" fontSize="13" fontWeight="900">↓</text>
            <rect x="34" y="204" width="154" height="44" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="111" y="224" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">Final Customer Delivery</text>
            <text x="111" y="239" textAnchor="middle" fill="#475569" fontSize="8.6" fontWeight="600">Risk exists at EVERY stage</text>
          </g>

          {/* Step 1: Cross-Org Coordination */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="224" y="34" width="192" height="232" rx="12" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="224" y="34" width="192" height="32" rx="12" fill="#0E8A86" />
            <rect x="224" y="54" width="192" height="12" fill="#0E8A86" />
            <text x="320" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">2. HANDOFF ANALYSIS</text>
            {[
              'Track product/service flow',
              'Cross-org team comms',
              'Technical security handoffs',
              'Document process changes',
            ].map((item, i) => (
              <g key={item} transform={`translate(238, ${82 + i * 44})`}>
                <rect x="0" y="0" width="164" height="34" rx="8" fill="#F0FDFA" stroke="#5EEAD4" />
                <text x="82" y="21" textAnchor="middle" fill="#115E59" fontSize="9.6" fontWeight="800">{item}</text>
              </g>
            ))}
          </g>

          {/* Step 2: 2020 SolarWinds Build Injection */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="436" y="34" width="202" height="232" rx="12" fill="#FEF2F2" stroke={hi(2, '#EF4444')} strokeWidth={sw(2)} />
            <rect x="436" y="34" width="202" height="32" rx="12" fill="#DC2626" />
            <rect x="436" y="54" width="202" height="12" fill="#DC2626" />
            <text x="537" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">3. 2020 SOLARWINDS</text>
            <text x="537" y="88" textAnchor="middle" fill="#991B1B" fontSize="10.2" fontWeight="900">Mar–Jun 2020 (Disclosed Dec)</text>
            <rect x="452" y="102" width="170" height="44" rx="8" fill="#FFFFFF" stroke="#EF4444" />
            <text x="537" y="121" textAnchor="middle" fill="#7F1D1D" fontSize="9.8" fontWeight="800">Attacker breaches build net</text>
            <text x="537" y="136" textAnchor="middle" fill="#B91C1C" fontSize="9.2" fontWeight="700">Injects malware into Orion</text>
            <rect x="452" y="160" width="170" height="90" rx="8" fill="#1B2A3E" stroke="#F59E0B" strokeWidth="2" />
            <text x="537" y="182" textAnchor="middle" fill="#FDE68A" fontSize="10.2" fontWeight="900">✓ VALID DIGITAL SIG!</text>
            <text x="537" y="202" textAnchor="middle" fill="#F8FAFC" fontSize="9.4" fontWeight="600">SolarWinds unwittingly</text>
            <text x="537" y="218" textAnchor="middle" fill="#F8FAFC" fontSize="9.4" fontWeight="600">signed &amp; shipped trojanized</text>
            <text x="537" y="234" textAnchor="middle" fill="#FDA4AF" fontSize="9.4" fontWeight="800">official update package</text>
          </g>

          {/* Step 3: 18,000+ Blast Radius & Liability */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="658" y="34" width="186" height="232" rx="12" fill="#1B2A3E" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="658" y="34" width="186" height="32" rx="12" fill="#DF6B27" />
            <rect x="658" y="54" width="186" height="12" fill="#DF6B27" />
            <text x="751" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">4. BLAST RADIUS</text>
            <text x="751" y="106" textAnchor="middle" fill="#FDA4AF" fontSize="24" fontWeight="900">18,000+</text>
            <text x="751" y="126" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="800">Installed Malware</text>
            <text x="751" y="144" textAnchor="middle" fill="#94A3B8" fontSize="9.2" fontWeight="600">(of 300,000 customers)</text>
            <rect x="672" y="168" width="158" height="80" rx="8" fill="#0F172A" stroke="#F59E0B" />
            <text x="751" y="190" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="900">GOLDEN EXAM RULE</text>
            <text x="751" y="212" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="700">Outsource WORK,</text>
            <text x="751" y="230" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="900">NEVER LIABILITY!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.3 SCENE 13: BINDING CONTRACTS (5-3-binding-contracts)
         ==================================================================== */}
      {concept.id === '5-3-binding-contracts' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 3 NDA Variants */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="18" width="200" height="264" rx="12" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="18" y="18" width="200" height="32" rx="12" fill="#0E8A86" />
            <rect x="18" y="38" width="200" height="12" fill="#0E8A86" />
            <text x="118" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">1. NDA (3 VARIANTS)</text>
            <text x="118" y="70" textAnchor="middle" fill="#0F766E" fontSize="9.4" fontWeight="900">SIGN BEFORE DISCLOSURE!</text>
            <rect x="32" y="82" width="172" height="52" rx="8" fill="#F0FDFA" stroke="#14B8A6" />
            <text x="118" y="102" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="900">Unilateral (1-Way)</text>
            <text x="118" y="120" textAnchor="middle" fill="#0E8A86" fontSize="10" fontWeight="800">Party A ──🔒──► Party B</text>

            <rect x="32" y="144" width="172" height="52" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="118" y="164" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="900">Bilateral (Mutual)</text>
            <text x="118" y="182" textAnchor="middle" fill="#1E64B5" fontSize="10" fontWeight="800">Party A ◄──🔒──► Party B</text>

            <rect x="32" y="206" width="172" height="60" rx="8" fill="#FAF5FF" stroke="#9333EA" />
            <text x="118" y="226" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="900">Multilateral (3+ Parties)</text>
            <text x="118" y="246" textAnchor="middle" fill="#7D3FA0" fontSize="9.8" fontWeight="800">A ◄─🔒─► B ◄─🔒─► C</text>
          </g>

          {/* Step 1: SLA */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="230" y="18" width="196" height="264" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="230" y="18" width="196" height="32" rx="12" fill="#1E64B5" />
            <rect x="230" y="38" width="196" height="12" fill="#1E64B5" />
            <text x="328" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">2. SLA (METRICS)</text>
            <circle cx="328" cy="112" r="38" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="3" />
            <text x="328" y="109" textAnchor="middle" fill="#1E3A8A" fontSize="15" fontWeight="900">≤ 4 HRS</text>
            <text x="328" y="125" textAnchor="middle" fill="#3B82F6" fontSize="8.8" fontWeight="800">MAX DOWNTIME</text>
            <text x="328" y="174" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="900">Messer ISP Example:</text>
            <text x="328" y="194" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">• Guaranteed uptime %</text>
            <text x="328" y="212" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">• Technician dispatch SLA</text>
            <text x="328" y="230" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">• On-site spare equipment</text>
            <rect x="246" y="246" width="164" height="24" rx="6" fill="#EFF6FF" />
            <text x="328" y="262" textAnchor="middle" fill="#1E64B5" fontSize="9" fontWeight="800">Enforceable Remedies</text>
          </g>

          {/* Step 2: MSA + SOW / Work Order */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="438" y="18" width="200" height="264" rx="12" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="438" y="18" width="200" height="32" rx="12" fill="#DF6B27" />
            <rect x="438" y="38" width="200" height="12" fill="#DF6B27" />
            <text x="538" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">3. MSA + SOW / WO</text>
            <rect x="452" y="64" width="172" height="72" rx="10" fill="#1B2A3E" />
            <text x="538" y="86" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="900">MSA (UMBRELLA)</text>
            <text x="538" y="104" textAnchor="middle" fill="#E2E8F0" fontSize="9.2" fontWeight="600">Master Service Agreement:</text>
            <text x="538" y="120" textAnchor="middle" fill="#5EEAD4" fontSize="9.2" fontWeight="700">Billing &amp; base terms once!</text>

            <path id="bc-msa-sow" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 538 138 L 538 164" stroke="#DF6B27" strokeWidth="3" />
            <polygon points="538,168 532,159 544,159" fill="#DF6B27" />
            {activeStep === 2 && <circle data-packet-path="#bc-msa-sow" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />}

            <rect x="452" y="170" width="172" height="98" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="538" y="190" textAnchor="middle" fill="#9A3412" fontSize="10.8" fontWeight="900">SOW / WORK ORDER</text>
            <text x="538" y="208" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">• Specific Job Scope</text>
            <text x="538" y="223" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">• Work Location</text>
            <text x="538" y="238" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">• Deliverables Schedule</text>
            <text x="538" y="254" textAnchor="middle" fill="#C2410C" fontSize="9" fontWeight="800">No MSA renegotiation!</text>
          </g>

          {/* Step 3: ISA & BPA */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="650" y="18" width="194" height="264" rx="12" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="650" y="18" width="194" height="32" rx="12" fill="#7D3FA0" />
            <rect x="650" y="38" width="194" height="12" fill="#7D3FA0" />
            <text x="747" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">4. ISA &amp; BPA</text>
            <rect x="664" y="66" width="166" height="92" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="747" y="86" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="900">ISA</text>
            <text x="747" y="102" textAnchor="middle" fill="#0D9488" fontSize="9.2" fontWeight="800">Interconnection Security</text>
            <text x="747" y="120" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Technical controls when</text>
            <text x="747" y="135" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">linking 2 org networks</text>
            <text x="747" y="150" textAnchor="middle" fill="#0F766E" fontSize="8.8" fontWeight="800">Org A ══[TLS/VPN]══ Org B</text>

            <rect x="664" y="172" width="166" height="96" rx="10" fill="#FAF5FF" stroke="#9333EA" strokeWidth="1.8" />
            <text x="747" y="192" textAnchor="middle" fill="#6B21A8" fontSize="11.5" fontWeight="900">BPA</text>
            <text x="747" y="208" textAnchor="middle" fill="#7E22CE" fontSize="9.2" fontWeight="800">Business Partners Agmt</text>
            <text x="747" y="226" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Ownership stakes, finance,</text>
            <text x="747" y="241" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">decision votes &amp; dispute /</text>
            <text x="747" y="256" textAnchor="middle" fill="#6B21A8" fontSize="9" fontWeight="800">disaster contingencies</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.3 SCENE 14: NON-BINDING MOU & MOA EXAM TRAP (5-3-mou-moa-trap)
         ==================================================================== */}
      {concept.id === '5-3-mou-moa-trap' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Enforceability Brick Wall Divider */}
          <rect x="444" y="18" width="16" height="202" rx="4" fill="#DC2626" />
          <text x="452" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900" transform="rotate(-90 452 120)">
            ENFORCEABILITY WALL
          </text>

          {/* Step 0: MOU */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="198" height="202" rx="12" fill="#FFFBEB" stroke={hi(0, '#D97706')} strokeWidth={sw(0)} strokeDasharray="6 4" />
            <rect x="20" y="18" width="198" height="32" rx="12" fill="#D97706" />
            <rect x="20" y="38" width="198" height="12" fill="#D97706" />
            <text x="119" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">1. MOU (INFORMAL)</text>
            <text x="119" y="76" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="900">Memo of Understanding</text>
            <text x="119" y="100" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">• Earliest broad shared goals</text>
            <text x="119" y="118" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">• Optional confidentiality note</text>
            <text x="119" y="136" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">• High-level future vision</text>
            <rect x="34" y="160" width="170" height="44" rx="8" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
            <text x="119" y="180" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="900">✗ NOT A CONTRACT</text>
            <text x="119" y="196" textAnchor="middle" fill="#B91C1C" fontSize="9" fontWeight="700">Non-Binding Statement</text>
          </g>

          {/* Step 1: MOA */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="232" y="18" width="198" height="202" rx="12" fill="#FFFBEB" stroke={hi(1, '#EA580C')} strokeWidth={sw(1)} strokeDasharray="6 4" />
            <rect x="232" y="18" width="198" height="32" rx="12" fill="#EA580C" />
            <rect x="232" y="38" width="198" height="12" fill="#EA580C" />
            <text x="331" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">2. MOA (DETAILED)</text>
            <text x="331" y="76" textAnchor="middle" fill="#9A3412" fontSize="11.5" fontWeight="900">Memo of Agreement</text>
            <text x="331" y="100" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">• One step above MOU</text>
            <text x="331" y="118" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">• Greater operational detail</text>
            <text x="331" y="136" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">• Describes team cooperation</text>
            <rect x="246" y="160" width="170" height="44" rx="8" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
            <text x="331" y="180" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="900">✗ STILL NOT A CONTRACT</text>
            <text x="331" y="196" textAnchor="middle" fill="#B91C1C" fontSize="9" fontWeight="700">Generally Unenforceable!</text>
          </g>

          {/* Step 2: Binding Contracts Side of Wall */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="476" y="18" width="366" height="202" rx="12" fill="#F0FDFA" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="476" y="18" width="366" height="32" rx="12" fill="#0E8A86" />
            <rect x="476" y="38" width="366" height="12" fill="#0E8A86" />
            <text x="659" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">3. LEGALLY ENFORCEABLE CONTRACTS ✓</text>
            {['NDA (×3)', 'SLA', 'MSA', 'SOW / Work Order', 'ISA', 'BPA'].map((code, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              return (
                <g key={code} transform={`translate(${494 + col * 114}, ${66 + row * 52})`}>
                  <rect x="0" y="0" width="104" height="40" rx="8" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="1.8" />
                  <text x="52" y="24" textAnchor="middle" fill="#0F766E" fontSize="10.2" fontWeight="900">{code}</text>
                </g>
              );
            })}
            <rect x="494" y="172" width="330" height="36" rx="8" fill="#1B2A3E" />
            <text x="659" y="194" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="900">
              AUDIT FIX: If court enforceability is needed, NEVER pick MOU or MOA!
            </text>
          </g>

          {/* Step 3: Safe Graduation Flow */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="20" y="232" width="822" height="54" rx="12" fill="#1B2A3E" stroke={hi(3, '#F59E0B')} strokeWidth={sw(3)} />
            <path id="mm-grad" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 180 259 L 760 259" stroke="#F59E0B" strokeWidth="3" />
            {activeStep === 3 && <circle data-packet-path="#mm-grad" r="6" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />}
            <rect x="34" y="243" width="146" height="32" rx="8" fill="#0E8A86" />
            <text x="107" y="263" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">4. SAFE GRADUATION:</text>
            <rect x="206" y="243" width="136" height="32" rx="8" fill="#1E64B5" />
            <text x="274" y="263" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">1. Sign NDA First</text>
            <rect x="382" y="243" width="152" height="32" rx="8" fill="#D97706" />
            <text x="458" y="263" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">2. Align via MOU/MOA</text>
            <rect x="574" y="243" width="252" height="32" rx="8" fill="#059669" />
            <text x="700" y="263" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">3. Execute MSA + SOW + SLA + ISA</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.3 SCENE 15: ONGOING VENDOR MONITORING & OFFBOARDING (5-3-vendor-monitoring)
         ==================================================================== */}
      {concept.id === '5-3-vendor-monitoring' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="vm-loop" className="scene-draw-path" d="M 214 148 L 650 148" stroke="#7D3FA0" strokeWidth="3" strokeDasharray="6 4" />
          <circle data-packet-path="#vm-loop" r="6" fill="#A855F7" stroke="#FFFFFF" strokeWidth="2" />

          {/* Step 0: Quantitative & Qualitative */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="20" width="196" height="260" rx="12" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="18" y="20" width="196" height="32" rx="12" fill="#7D3FA0" />
            <rect x="18" y="40" width="196" height="12" fill="#7D3FA0" />
            <text x="116" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">1. QUANT + QUAL</text>
            <rect x="32" y="68" width="168" height="76" rx="8" fill="#FAF5FF" stroke="#A855F7" />
            <text x="116" y="88" textAnchor="middle" fill="#6B21A8" fontSize="10.5" fontWeight="900">Quantitative Metrics</text>
            <text x="116" y="106" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">SLA uptime %, patch speed,</text>
            <text x="116" y="122" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">measurable audit scores</text>

            <rect x="32" y="158" width="168" height="76" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="116" y="178" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Qualitative Reviews</text>
            <text x="116" y="196" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Security posture maturity &amp;</text>
            <text x="116" y="212" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">responsiveness evaluations</text>
            <text x="116" y="260" textAnchor="middle" fill="#7D3FA0" fontSize="9" fontWeight="800">Assigned Vendor Owner</text>
          </g>

          {/* Step 1: Financial Health & OSINT */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="226" y="20" width="198" height="260" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="226" y="20" width="198" height="32" rx="12" fill="#1E64B5" />
            <rect x="226" y="40" width="198" height="12" fill="#1E64B5" />
            <text x="325" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">2. FINANCE &amp; NEWS WATCH</text>
            <rect x="242" y="68" width="166" height="58" rx="8" fill="#FFFBEB" stroke="#F59E0B" />
            <text x="325" y="88" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="900">Financial Health</text>
            <text x="325" y="106" textAnchor="middle" fill="#78350F" fontSize="9.2" fontWeight="600">Bankruptcy / buyout cuts sec</text>

            <rect x="242" y="138" width="166" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="325" y="158" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">News &amp; Social Media</text>
            <text x="325" y="176" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Catch breach rumors early</text>

            <rect x="242" y="208" width="166" height="56" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="325" y="228" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">IT Security Reviews</text>
            <text x="325" y="246" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Renewed certs &amp; policies</text>
          </g>

          {/* Step 2: Ongoing Questionnaires */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="436" y="20" width="200" height="260" rx="12" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="436" y="20" width="200" height="32" rx="12" fill="#0E8A86" />
            <rect x="436" y="40" width="200" height="12" fill="#0E8A86" />
            <text x="536" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">3. QUESTIONNAIRES</text>
            <text x="536" y="72" textAnchor="middle" fill="#0F766E" fontSize="9.6" fontWeight="900">Continuously Updates Risk Score</text>
            {[
              '✓ Vendor’s own due diligence',
              '✓ Conflict prevention rules',
              '✓ Disaster Recovery (DR) plan',
              '✓ Data storage & encryption',
            ].map((q, i) => (
              <g key={q} transform={`translate(450, ${88 + i * 44})`}>
                <rect x="0" y="0" width="172" height="34" rx="8" fill="#F0FDFA" stroke="#14B8A6" />
                <text x="10" y="21" fill="#115E59" fontSize="9.4" fontWeight="800">{q}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Clean Offboarding Certificate */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="648" y="20" width="196" height="260" rx="12" fill="#1B2A3E" stroke={hi(3, '#10B981')} strokeWidth={sw(3)} />
            <rect x="648" y="20" width="196" height="32" rx="12" fill="#059669" />
            <rect x="648" y="40" width="196" height="12" fill="#059669" />
            <text x="746" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">4. CLEAN OFFBOARDING</text>
            <rect x="662" y="68" width="168" height="92" rx="8" fill="#0F172A" stroke="#34D399" />
            <text x="746" y="88" textAnchor="middle" fill="#6EE7B7" fontSize="10.2" fontWeight="900">ACCESS REVOCATION</text>
            <text x="672" y="108" fill="#E2E8F0" fontSize="9.4" fontWeight="700">• Kill VPN &amp; API keys</text>
            <text x="672" y="126" fill="#E2E8F0" fontSize="9.4" fontWeight="700">• Disable SSO/service accts</text>
            <text x="672" y="144" fill="#E2E8F0" fontSize="9.4" fontWeight="700">• Collect physical badges</text>

            <rect x="662" y="174" width="168" height="90" rx="8" fill="#064E3B" stroke="#10B981" strokeWidth="1.8" />
            <text x="746" y="196" textAnchor="middle" fill="#A7F3D0" fontSize="10.2" fontWeight="900">CERTIFIED DATA EXIT</text>
            <text x="746" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="9.4" fontWeight="700">Return all company data OR</text>
            <text x="746" y="234" textAnchor="middle" fill="#FDE68A" fontSize="9.6" fontWeight="900">Certificate of Destruction</text>
            <text x="746" y="252" textAnchor="middle" fill="#A7F3D0" fontSize="8.8" fontWeight="700">Close SLA &amp; MSA terms</text>
          </g>
        </svg>
      )}
    </div>
  );
};

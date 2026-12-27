import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain5BTheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

export const DOMAIN_5B_CONCEPT_IDS = [
  '5-4-compliance-cco',
  '5-4-consequences-due-care',
  '5-4-privacy-statutes',
  '5-4-pci-dss-contractual',
  '5-4-security-frameworks',
  '5-5-audits-attestation',
  '5-5-soc-remediation',
  '5-5-pentest-environments',
  '5-5-red-blue-purple',
  '5-5-recon-passive-active',
  '5-6-phishing-telemetry',
  '5-6-anomalous-behaviors',
  '5-6-opsec-situational',
  '5-6-wfh-gpo-hygiene',
  '5-6-role-third-party-training',
] as const;

export const Domain5BTheatre: React.FC<Domain5BTheatreProps> = ({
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
        { scale: 0.93, opacity: 0.65, transformOrigin: 'center center' },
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
  const strokeHi = (idx: number, color: string) => (activeStep === idx ? color : '#CBD5E1');
  const strokeW = (idx: number) => (activeStep === idx ? 2.8 : 1.5);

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
          5.4 SCENE 1: INTERNAL vs EXTERNAL COMPLIANCE, CCO & MONITORING
         ==================================================================== */}
      {concept.id === '5-4-compliance-cco' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Connecting Pipeline Paths */}
          <path
            id="cco-p0"
            className={activeStep === 0 || activeStep === 1 ? 'scene-draw-path' : ''}
            d="M210 140 H252"
            stroke="#1E64B5"
            strokeWidth="3"
          />
          <polygon points="258,140 248,134 248,146" fill="#1E64B5" />
          <path
            id="cco-p1"
            className={activeStep === 1 || activeStep === 2 ? 'scene-draw-path' : ''}
            d="M424 140 H466"
            stroke="#0E8A86"
            strokeWidth="3"
          />
          <polygon points="472,140 462,134 462,146" fill="#0E8A86" />
          <path
            id="cco-p2"
            className={activeStep === 2 || activeStep === 3 ? 'scene-draw-path' : ''}
            d="M638 140 H680"
            stroke="#D97706"
            strokeWidth="3"
          />
          <polygon points="686,140 676,134 676,146" fill="#D97706" />

          {/* Feedback Return Loop for Step 3 Automated Monitoring */}
          <path
            id="cco-p3"
            className={activeStep === 3 ? 'scene-draw-path' : ''}
            d="M760 226 V266 H115 V226"
            stroke="#7D3FA0"
            strokeWidth="2.8"
            strokeDasharray={activeStep === 3 ? undefined : '6 4'}
          />
          <polygon points="115,220 109,230 121,230" fill="#7D3FA0" />

          {activeStep === 0 && <circle data-packet-path="#cco-p0" r="5.5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="2" />}
          {activeStep === 1 && <circle data-packet-path="#cco-p1" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2" />}
          {activeStep === 2 && <circle data-packet-path="#cco-p2" r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />}
          {activeStep === 3 && <circle data-packet-path="#cco-p3" r="6" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="2" />}

          {[
            {
              idx: 0,
              x: 24,
              color: '#1E64B5',
              bg: '#EFF6FF',
              tag: '1. INTERNAL CCO',
              title: 'Central Compliance',
              sub1: 'Internal org checks',
              sub2: 'Local · State · Federal',
              sub3: 'Briefs executive team',
            },
            {
              idx: 1,
              x: 258,
              color: '#0E8A86',
              bg: '#F0FDFA',
              tag: '2. EXTERNAL FILINGS',
              title: 'Regulator Deadlines',
              sub1: 'Annual / scheduled',
              sub2: 'Third-party & statutory',
              sub3: 'Missed = sanctions!',
            },
            {
              idx: 2,
              x: 472,
              color: '#D97706',
              bg: '#FFFBEB',
              tag: '3. ATTESTATION',
              title: 'Executive Sign-Off',
              sub1: 'Certifies compliance',
              sub2: 'Good-faith oath',
              sub3: 'Ultimate exec liability',
            },
            {
              idx: 3,
              x: 686,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              tag: '4. AUTOMATION',
              title: '24/7 Monitoring',
              sub1: 'Collects staff & 3rd-party',
              sub2: 'Auto-compiles reports',
              sub3: 'Continuous status feed',
            },
          ].map((box, i) => {
            const w = i === 0 ? 186 : 166;
            const cx = box.x + w / 2;
            return (
              <g
                key={box.tag}
                onClick={() => onSelectStep(box.idx)}
                className={`cursor-pointer ${activeStep === box.idx ? 'scene-pop-node' : ''}`}
                opacity={dim(box.idx)}
              >
                <rect x={box.x} y="44" width={w} height="182" rx="14" fill="#FFFFFF" stroke={strokeHi(box.idx, box.color)} strokeWidth={strokeW(box.idx)} />
                <rect x={box.x} y="44" width={w} height="34" rx="14" fill={box.color} />
                <rect x={box.x} y="64" width={w} height="14" fill={box.color} />
                <text x={cx} y="65" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {box.tag}
                </text>
                <rect x={box.x + 14} y="92" width={w - 28} height="32" rx="8" fill={box.bg} />
                <text x={cx} y="112" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
                  {box.title}
                </text>
                <text x={cx} y="148" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">{box.sub1}</text>
                <text x={cx} y="172" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">{box.sub2}</text>
                <text x={cx} y="198" textAnchor="middle" fill={box.color} fontSize="10" fontWeight="800">{box.sub3}</text>
              </g>
            );
          })}

          <rect x="290" y="252" width="280" height="26" rx="13" fill="#1B2A3E" />
          <text x="430" y="269" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CONTINUOUS EVIDENCE FEEDBACK LOOP
          </text>
        </svg>
      )}

      {/* ====================================================================
          5.4 SCENE 2: NON-COMPLIANCE CONSEQUENCES, UBER $148M & DUE CARE/DILIGENCE
         ==================================================================== */}
      {concept.id === '5-4-consequences-due-care' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: HIPAA Felony Ladder */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="265" height="170" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#C8102E')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="265" height="30" rx="14" fill="#C8102E" />
            <rect x="20" y="36" width="265" height="12" fill="#C8102E" />
            <text x="152" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. HIPAA FELONY & CIVIL TIERS</text>
            <rect x="34" y="60" width="237" height="28" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
            <text x="44" y="78" fill="#991B1B" fontSize="9.8" fontWeight="800">Tier 1: $50K / 1 Yr (Class 6 Felony)</text>
            <rect x="34" y="96" width="237" height="28" rx="6" fill="#FEE2E2" stroke="#F87171" />
            <text x="44" y="114" fill="#991B1B" fontSize="9.8" fontWeight="800">False Pretenses: $100K / 5 Yr (Class 5)</text>
            <rect x="34" y="132" width="237" height="28" rx="6" fill="#991B1B" />
            <text x="44" y="150" fill="#FFFFFF" fontSize="9.8" fontWeight="800">Sell / Harm: $250K / 10 Yrs Prison</text>
            <text x="152" y="178" textAnchor="middle" fill="#64748B" fontSize="8.8" fontWeight="700">Civil: $100/violation ($25K cap)</text>
          </g>

          {/* Step 1: License Loss, Sanctions & B2B Breach */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="298" y="18" width="264" height="170" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <rect x="298" y="18" width="264" height="30" rx="14" fill="#DF6B27" />
            <rect x="298" y="36" width="264" height="12" fill="#DF6B27" />
            <text x="430" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. LICENSE, SANCTIONS & B2B</text>
            <rect x="312" y="60" width="236" height="32" rx="7" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="430" y="75" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="800">Business License Revoked</text>
            <text x="430" y="87" textAnchor="middle" fill="#475569" fontSize="8.8">Halts legal sales · Costly to regain</text>
            <rect x="312" y="100" width="236" height="32" rx="7" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="430" y="115" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="800">Sanctions & Job Loss</text>
            <text x="430" y="127" textAnchor="middle" fill="#475569" fontSize="8.8">Buyers barred from purchasing</text>
            <rect x="312" y="140" width="236" height="34" rx="7" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="430" y="155" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="800">Private B2B Contractual Breach</text>
            <text x="430" y="167" textAnchor="middle" fill="#475569" fontSize="8.8">Often settled between two companies</text>
          </g>

          {/* Step 2: Uber 2016-2023 Timeline */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="575" y="18" width="265" height="170" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#1B2A3E')} strokeWidth={strokeW(2)} />
            <rect x="575" y="18" width="265" height="30" rx="14" fill="#1B2A3E" />
            <rect x="575" y="36" width="265" height="12" fill="#1B2A3E" />
            <text x="707" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">3. UBER BREACH COVER-UP</text>
            <path id="uber-line" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M604 68 V168" stroke="#DF6B27" strokeWidth="3" />
            {activeStep === 2 && <circle data-packet-path="#uber-line" r="5" fill="#C8102E" stroke="#FFFFFF" strokeWidth="1.5" />}
            {[
              { y: 74, txt: '2016: 25.6M records · $100K NDA hush' },
              { y: 106, txt: '2017: Delayed 13 months to disclose' },
              { y: 138, txt: '2018: $148 Million regulatory fine' },
              { y: 168, txt: '2023: Ex-CSO sentenced (3yr + $50K)' },
            ].map((ev) => (
              <g key={ev.txt}>
                <circle cx="604" cy={ev.y - 3} r="4.5" fill="#1B2A3E" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="618" y={ev.y} fill="#0F172A" fontSize="9.6" fontWeight="700">{ev.txt}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Bottom Due Care <-> Due Diligence Good-Faith Balance Bar */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="20" y="204" width="820" height="80" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#1E64B5')} strokeWidth={strokeW(3)} />
            <rect x="34" y="218" width="320" height="52" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="194" y="239" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">4A. DUE CARE (INTERNAL)</text>
            <text x="194" y="257" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Compliance actions inside your own org</text>

            <path id="due-bridge" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M358 244 H502" stroke="#0E8A86" strokeWidth="3.5" />
            <rect x="378" y="230" width="104" height="28" rx="14" fill="#1B2A3E" />
            <text x="430" y="248" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">GOOD FAITH</text>
            {activeStep === 3 && <circle data-packet-path="#due-bridge" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />}

            <rect x="506" y="218" width="320" height="52" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="666" y="239" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="900">4B. DUE DILIGENCE (3RD-PARTY)</text>
            <text x="666" y="257" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Compliance actions performed with third parties</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.4 SCENE 3: PRIVACY STATUTES, JURISDICTIONS & DATA INVENTORY
         ==================================================================== */}
      {concept.id === '5-4-privacy-statutes' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 3 Concentric/Stacked Jurisdictional Rings */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="398" height="132" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#0E8A86')} strokeWidth={strokeW(0)} />
            <text x="36" y="39" fill="#0F766E" fontSize="11" fontWeight="900">1. PRIVACY JURISDICTIONS (LOCAL → GLOBAL)</text>
            <rect x="34" y="50" width="114" height="84" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="91" y="72" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">LOCAL / STATE</text>
            <text x="91" y="92" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="600">Homes, vehicles</text>
            <text x="91" y="108" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="600">Medical licenses</text>

            <rect x="162" y="50" width="114" height="84" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="219" y="72" textAnchor="middle" fill="#0F766E" fontSize="10.2" fontWeight="900">NATIONAL</text>
            <text x="219" y="92" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="800">HIPAA · SOX</text>
            <text x="219" y="108" textAnchor="middle" fill="#0E8A86" fontSize="9.2" fontWeight="900">GLBA (1999)</text>

            <rect x="290" y="50" width="114" height="84" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="347" y="72" textAnchor="middle" fill="#6B21A8" fontSize="10.2" fontWeight="900">MULTI-NATL</text>
            <text x="347" y="92" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="900">EU GDPR</text>
            <text x="347" y="108" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="600">Cross-border</text>
          </g>

          {/* Step 1: GDPR Data Subject & Right to Be Forgotten */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="442" y="18" width="398" height="132" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#7D3FA0')} strokeWidth={strokeW(1)} />
            <text x="458" y="39" fill="#6B21A8" fontSize="11" fontWeight="900">2. GDPR DATA SUBJECT & ERASURE RIGHT</text>
            <circle cx="508" cy="96" r="34" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2.5" />
            <text x="508" y="93" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">DATA</text>
            <text x="508" y="106" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">SUBJECT</text>

            <path id="gdpr-erase" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M544 96 H640" stroke="#7D3FA0" strokeWidth="3" />
            <polygon points="646,96 636,90 636,102" fill="#7D3FA0" />
            {activeStep === 1 && <circle data-packet-path="#gdpr-erase" r="5" fill="#C8102E" stroke="#FFFFFF" strokeWidth="1.5" />}

            <rect x="650" y="54" width="174" height="82" rx="10" fill="#FEF2F2" stroke="#C8102E" strokeWidth="1.8" />
            <text x="737" y="76" textAnchor="middle" fill="#991B1B" fontSize="10.2" fontWeight="900">RIGHT TO BE FORGOTTEN</text>
            <text x="737" y="96" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">Name, photo, bank, social,</text>
            <text x="737" y="110" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">genetics & location erased</text>
            <text x="737" y="126" textAnchor="middle" fill="#C8102E" fontSize="8.8" fontWeight="800">Legally Mandated Delete ✓</text>
          </g>

          {/* Step 2: Payroll Role Chain (Owner -> Controller -> NDA -> Processor) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="166" width="526" height="118" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <text x="36" y="188" fill="#1E64B5" fontSize="11" fontWeight="900">3. DATA ROLES (PAYROLL EXAMPLE + NDA)</text>
            <rect x="34" y="202" width="136" height="68" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="102" y="224" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">DATA OWNER</text>
            <text x="102" y="242" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">VP Sales / Treasurer</text>
            <text x="102" y="256" textAnchor="middle" fill="#1E64B5" fontSize="8.5" fontWeight="800">Overall Responsibility</text>

            <path id="priv-role-flow" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M172 236 H392" stroke="#0E8A86" strokeWidth="2.8" />
            {activeStep === 2 && <circle data-packet-path="#priv-role-flow" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}

            <rect x="196" y="202" width="144" height="68" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="268" y="224" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">DATA CONTROLLER</text>
            <text x="268" y="242" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Internal Payroll Dept</text>
            <text x="268" y="256" textAnchor="middle" fill="#0E8A86" fontSize="8.5" fontWeight="800">Decides How Used</text>

            <rect x="346" y="222" width="44" height="24" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
            <text x="368" y="238" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="900">NDA</text>

            <rect x="396" y="202" width="136" height="68" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="464" y="224" textAnchor="middle" fill="#581C87" fontSize="10.5" fontWeight="900">DATA PROCESSOR</text>
            <text x="464" y="242" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">3rd-Party Pay Firm</text>
            <text x="464" y="256" textAnchor="middle" fill="#7D3FA0" fontSize="8.5" fontWeight="800">Processes Checks</text>
          </g>

          {/* Step 3: Data Inventory & Controlled Sharing */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="562" y="166" width="278" height="118" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <text x="578" y="188" fill="#DF6B27" fontSize="11" fontWeight="900">4. DATA INVENTORY & SHARING</text>
            <rect x="578" y="202" width="246" height="24" rx="6" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="590" y="218" fill="#9A3412" fontSize="9.5" fontWeight="800">Catalog: Owner · Update Rate · Format</text>
            <rect x="578" y="232" width="118" height="38" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="637" y="248" textAnchor="middle" fill="#1E3A8A" fontSize="9.2" fontWeight="800">Internal Use</text>
            <text x="637" y="262" textAnchor="middle" fill="#475569" fontSize="8.2">IT Sec & Quality</text>
            <rect x="706" y="232" width="118" height="38" rx="6" fill="#F0FDFA" stroke="#5EEAD4" />
            <text x="765" y="248" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="800">3rd-Party Share</text>
            <text x="765" y="262" textAnchor="middle" fill="#475569" fontSize="8.2">Privacy Compliant</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.4 SCENE 4: PCI DSS CONTRACTUAL FIX, ISO 27001 & SOC 2
         ==================================================================== */}
      {concept.id === '5-4-pci-dss-contractual' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: CRITICAL SPLIT — Government Law vs PCI DSS Contractual */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="404" height="132" rx="14" fill="#FFFBEB" stroke={strokeHi(0, '#D97706')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="404" height="30" rx="14" fill="#D97706" />
            <rect x="20" y="36" width="404" height="12" fill="#D97706" />
            <text x="222" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">
              1. EXAM TRAP FIX: PCI DSS ≠ GOVERNMENT LAW!
            </text>
            <rect x="34" y="60" width="166" height="76" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.6" />
            <text x="117" y="82" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">STATUTORY LAW</text>
            <text x="117" y="100" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">HIPAA · GDPR · GLBA</text>
            <text x="117" y="118" textAnchor="middle" fill="#C8102E" fontSize="8.8" fontWeight="800">Passed by Government</text>

            <text x="222" y="104" textAnchor="middle" fill="#C8102E" fontSize="16" fontWeight="900">≠</text>

            <rect x="244" y="60" width="166" height="76" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
            <text x="327" y="82" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="900">PCI DSS</text>
            <text x="327" y="100" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">Visa · MC · Amex · JCB</text>
            <text x="327" y="118" textAnchor="middle" fill="#D97706" fontSize="8.8" fontWeight="800">Merchant Contract Only</text>
          </g>

          {/* Step 1: Cardholder Scope & Contractual Penalties */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="440" y="18" width="400" height="132" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <text x="456" y="40" fill="#DF6B27" fontSize="11" fontWeight="900">2. CARDHOLDER SCOPE & PENALTIES</text>
            <rect x="456" y="54" width="152" height="80" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="532" y="76" textAnchor="middle" fill="#9A3412" fontSize="10.2" fontWeight="900">MERCHANT SCOPE</text>
            <text x="532" y="96" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">Store · Process</text>
            <text x="532" y="112" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">or Transmit PAN</text>

            <path id="pci-pen-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M610 94 H656" stroke="#DF6B27" strokeWidth="3" />
            <polygon points="662,94 652,88 652,100" fill="#DF6B27" />
            {activeStep === 1 && <circle data-packet-path="#pci-pen-path" r="5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.5" />}

            <rect x="666" y="54" width="158" height="80" rx="10" fill="#FEF2F2" stroke="#C8102E" strokeWidth="1.8" />
            <text x="745" y="76" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">IF NON-COMPLIANT</text>
            <text x="745" y="96" textAnchor="middle" fill="#334155" fontSize="8.8" fontWeight="700">Acquiring bank fines</text>
            <text x="745" y="112" textAnchor="middle" fill="#C8102E" fontSize="9" fontWeight="800">Card Processing Revoked</text>
            <text x="745" y="126" textAnchor="middle" fill="#64748B" fontSize="8.2">(NOT Criminal Prison)</text>
          </g>

          {/* Step 2: ISO/IEC 27001 ISMS Certification */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="168" width="404" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="36" y="192" fill="#0F766E" fontSize="11.2" fontWeight="900">3. ISO/IEC 27001 — INTERNATIONAL ISMS STANDARD</text>
            <rect x="36" y="206" width="114" height="62" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="93" y="232" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="900">ISO 27001</text>
            <text x="93" y="250" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Certifiable ISMS</text>
            <text x="168" y="224" fill="#0F172A" fontSize="10.2" fontWeight="800">Voluntary Global Certification</text>
            <text x="168" y="242" fill="#475569" fontSize="9.5" fontWeight="600">Establish · Implement · Maintain ISMS</text>
            <text x="168" y="260" fill="#0E8A86" fontSize="9.5" fontWeight="800">Accredited 3rd-party certification seal</text>
          </g>

          {/* Step 3: SOC 2 Trust Services B2B Assurance */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="440" y="168" width="400" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="456" y="192" fill="#6B21A8" fontSize="11.2" fontWeight="900">4. SOC 2 — B2B TRUST SERVICES ASSURANCE</text>
            {['Security', 'Availability', 'Integrity', 'Confidentiality', 'Privacy'].map((pill, i) => (
              <g key={pill}>
                <rect x={456 + (i % 3) * 124} y={i < 3 ? 206 : 240} width="116" height="26" rx="7" fill="#FAF5FF" stroke="#C084FC" />
                <text x={514 + (i % 3) * 124} y={i < 3 ? 223 : 257} textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="800">
                  {pill}
                </text>
              </g>
            ))}
            <rect x="704" y="240" width="116" height="26" rx="7" fill="#7D3FA0" />
            <text x="762" y="257" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">B2B Due Diligence</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.4 SCENE 5: SECURITY FRAMEWORKS (NIST CSF 2.0, SP 800-53, CIS v8)
         ==================================================================== */}
      {concept.id === '5-4-security-frameworks' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: NIST CSF 2.0 6-Function Wheel (+GOVERN) */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="278" height="264" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#7D3FA0')} strokeWidth={strokeW(0)} />
            <text x="159" y="42" textAnchor="middle" fill="#581C87" fontSize="11.2" fontWeight="900">1. NIST CSF 2.0 (6 FUNCTIONS)</text>
            <circle cx="159" cy="154" r="94" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2.5" strokeDasharray="8 5" />
            {[
              { name: 'ID', x: 159, y: 80, c: '#1E64B5' },
              { name: 'PR', x: 229, y: 130, c: '#0E8A86' },
              { name: 'DE', x: 202, y: 212, c: '#D97706' },
              { name: 'RS', x: 116, y: 212, c: '#DF6B27' },
              { name: 'RC', x: 89, y: 130, c: '#7D3FA0' },
            ].map((n) => (
              <g key={n.name}>
                <line x1="159" y1="154" x2={n.x} y2={n.y} stroke={n.c} strokeWidth="2" opacity="0.6" />
                <circle cx={n.x} cy={n.y} r="22" fill="#FFFFFF" stroke={n.c} strokeWidth="2.5" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900">{n.name}</text>
              </g>
            ))}
            <circle cx="159" cy="154" r="34" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="3" />
            <text x="159" y="151" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">GOVERN</text>
            <text x="159" y="164" textAnchor="middle" fill="#E9D5FF" fontSize="8" fontWeight="800">+NEW 2.0</text>
            <text x="159" y="268" textAnchor="middle" fill="#6B21A8" fontSize="9.2" fontWeight="800">Fix: 6 Functions (Not 5!)</text>
          </g>

          {/* Step 1: NIST SP 800-53 Mandatory Federal Catalog */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="316" y="18" width="524" height="82" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="332" y="34" width="146" height="50" rx="10" fill="#1E64B5" />
            <text x="405" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">NIST SP 800-53</text>
            <text x="405" y="72" textAnchor="middle" fill="#BFDBFE" fontSize="8.8" fontWeight="800">FEDERAL MANDATORY</text>
            <text x="496" y="48" fill="#0F172A" fontSize="11.5" fontWeight="900">2. Mandatory for U.S. Federal Systems (FISMA)</text>
            <text x="496" y="68" fill="#334155" fontSize="9.8" fontWeight="600">Comprehensive security & privacy control catalog — NOT purely</text>
            <text x="496" y="84" fill="#1E64B5" fontSize="9.8" fontWeight="800">voluntary! Private industry adopts it optionally.</text>
          </g>

          {/* Step 2: CIS Controls v8 IG1 -> IG2 -> IG3 Ladder */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="316" y="112" width="524" height="84" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="332" y="134" fill="#0F766E" fontSize="11" fontWeight="900">3. CIS CONTROLS v8 (18 CONTROLS · FIX: IG1 / IG2 / IG3)</text>
            <path id="cis-ladder" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M350 166 H806" stroke="#0E8A86" strokeWidth="2.5" />
            {activeStep === 2 && <circle data-packet-path="#cis-ladder" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
            {[
              { x: 332, tag: 'IG1 · Essential Hygiene', sub: 'All small/mid orgs', bg: '#F0FDFA' },
              { x: 504, tag: 'IG2 · Enterprise IT', sub: 'Sensitive operations', bg: '#CCFBF1' },
              { x: 676, tag: 'IG3 · Mature Defense', sub: 'Advanced threats', bg: '#0E8A86' },
            ].map((tier, idx) => (
              <g key={tier.tag}>
                <rect x={tier.x} y="144" width="154" height="42" rx="9" fill={tier.bg} stroke="#0E8A86" strokeWidth="1.6" />
                <text x={tier.x + 77} y="162" textAnchor="middle" fill={idx === 2 ? '#FFFFFF' : '#0F172A'} fontSize="9.8" fontWeight="900">{tier.tag}</text>
                <text x={tier.x + 77} y="177" textAnchor="middle" fill={idx === 2 ? '#CCFBF1' : '#475569'} fontSize="8.8" fontWeight="700">{tier.sub}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Hardening Baselines & Benchmarks */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="316" y="208" width="524" height="74" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <text x="332" y="229" fill="#9A3412" fontSize="11" fontWeight="900">4. DEVICE HARDENING BASELINES & DRIFT AUDITING</text>
            {[
              { x: 332, t: 'CIS Benchmarks', s: 'OS · Cloud · Network' },
              { x: 504, t: 'DISA DoD STIGs', s: 'Defense hardening' },
              { x: 676, t: 'Vendor Guides', s: 'MS · Cisco · AWS' },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="238" width="154" height="34" rx="8" fill="#FFF7ED" stroke="#FDBA74" />
                <text x={b.x + 77} y="253" textAnchor="middle" fill="#9A3412" fontSize="9.8" fontWeight="800">{b.t}</text>
                <text x={b.x + 77} y="266" textAnchor="middle" fill="#475569" fontSize="8.5">{b.s}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.5 SCENE 1: AUDIT INDEPENDENCE LADDER, AUDIT COMMITTEE & ATTESTATION
         ==================================================================== */}
      {concept.id === '5-5-audits-attestation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Left — 4 Cybersecurity Audit Targets */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="214" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="20" width="214" height="32" rx="14" fill="#1E64B5" />
            <rect x="20" y="40" width="214" height="12" fill="#1E64B5" />
            <text x="127" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">1. AUDIT SCOPE TARGETS</text>
            {[
              { y: 68, t: 'IT Infrastructure' },
              { y: 114, t: 'Installed Software' },
              { y: 160, t: 'Network Comm Devices' },
              { y: 206, t: 'Policies & Procedures' },
            ].map((item) => (
              <g key={item.t}>
                <rect x="34" y={item.y} width="186" height="34" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
                <text x="127" y={item.y + 21} textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800">{item.t}</text>
              </g>
            ))}
            <text x="127" y="264" textAnchor="middle" fill="#0E8A86" fontSize="9.2" fontWeight="800">Find flaws before attackers!</text>
          </g>

          {/* Center Ladder: Step 1 (External) & Step 2 (Audit Committee + Internal + Self) */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="252" y="20" width="348" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <text x="270" y="44" fill="#1E64B5" fontSize="11" fontWeight="900">2. EXTERNAL / REGULATORY AUDIT (3RD-PARTY)</text>
            <text x="270" y="66" fill="#0F172A" fontSize="10.2" fontWeight="700">• Mandated by regulations defining type & frequency</text>
            <text x="270" y="88" fill="#334155" fontSize="10" fontWeight="600">• External auditors come on-site (assigned desks)</text>
            <text x="270" y="110" fill="#1E64B5" fontSize="10" fontWeight="800">• Independent compliance score + gap findings</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="252" y="148" width="348" height="132" rx="14" fill="#FFFBEB" stroke={strokeHi(2, '#D97706')} strokeWidth={strokeW(2)} />
            <text x="270" y="172" fill="#92400E" fontSize="10.8" fontWeight="900">3. AUDIT COMMITTEE · INTERNAL & SELF-ASSESSMENT</text>
            <rect x="268" y="184" width="316" height="36" rx="8" fill="#FFFFFF" stroke="#F59E0B" />
            <text x="426" y="200" textAnchor="middle" fill="#92400E" fontSize="9.8" fontWeight="900">FIX: FORMAL AUDITS INCLUDE INTERNAL AUDITS!</text>
            <text x="426" y="213" textAnchor="middle" fill="#475569" fontSize="8.8">Audit Committee manages risk, starts/stops Internal Audits</text>
            <rect x="268" y="228" width="316" height="38" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="426" y="245" textAnchor="middle" fill="#0F766E" fontSize="9.8" fontWeight="800">Self-Assessment Kickoff</text>
            <text x="426" y="259" textAnchor="middle" fill="#475569" fontSize="8.8">Departments self-review → Audit Committee compiles</text>
          </g>

          {/* Animated Arrow to Step 3 Attestation Seal */}
          <path id="aud-attest-arrow" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M602 150 H634" stroke="#7D3FA0" strokeWidth="3.2" />
          <polygon points="640,150 630,144 630,156" fill="#7D3FA0" />
          {activeStep === 3 && <circle data-packet-path="#aud-attest-arrow" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />}

          {/* Step 3: Right — Verbatim Attestation Seal */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="642" y="20" width="198" height="260" rx="14" fill="#162436" stroke={strokeHi(3, '#D97706')} strokeWidth={strokeW(3)} />
            <circle cx="741" cy="96" r="42" fill="#1E3A5F" stroke="#FBBF24" strokeWidth="3" strokeDasharray="6 3" />
            <text x="741" y="92" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="900">ATTEST</text>
            <text x="741" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">✓</text>
            <text x="741" y="160" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace">
              4. ATTESTATION
            </text>
            <text x="741" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">“An opinion of truth</text>
            <text x="741" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">associated with the</text>
            <text x="741" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">results of an audit.”</text>
            <text x="741" y="256" textAnchor="middle" fill="#93C5FD" fontSize="8.8" fontWeight="700">Verbatim Prof Messer 5.5</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.5 SCENE 2: SOC 1 / 2 / 3, TYPE I vs TYPE II & CAP REMEDIATION
         ==================================================================== */}
      {concept.id === '5-5-soc-remediation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: SOC 1 / SOC 2 / SOC 3 Top Row */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="16" width="820" height="86" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <text x="36" y="36" fill="#9A3412" fontSize="10.8" fontWeight="900">1. AICPA SOC REPORT TIERS</text>
            {[
              { x: 36, title: 'SOC 1', sub: 'Financial Reporting (ICFR)', bg: '#FFF7ED', border: '#FDBA74', tc: '#9A3412' },
              { x: 304, title: 'SOC 2 (CORE)', sub: '5 Trust Services Criteria (Restricted)', bg: '#DF6B27', border: '#DF6B27', tc: '#FFFFFF' },
              { x: 572, title: 'SOC 3', sub: 'General-Use Public Summary Seal', bg: '#FFF7ED', border: '#FDBA74', tc: '#9A3412' },
            ].map((s) => (
              <g key={s.title}>
                <rect x={s.x} y="44" width="252" height="46" rx="9" fill={s.bg} stroke={s.border} strokeWidth="1.8" />
                <text x={s.x + 126} y="64" textAnchor="middle" fill={s.tc} fontSize="11.5" fontWeight="900">{s.title}</text>
                <text x={s.x + 126} y="80" textAnchor="middle" fill={s.tc} fontSize="9.2" fontWeight="700" opacity="0.92">{s.sub}</text>
              </g>
            ))}
          </g>

          {/* Step 1: Type I Point-in-Time vs Type II 6+ Months Timeline */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="20" y="114" width="820" height="82" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <text x="36" y="135" fill="#1E64B5" fontSize="10.8" fontWeight="900">2. SOC 2 TIMELINE: TYPE I (POINT-IN-TIME) vs. TYPE II (6+ MONTHS)</text>
            <path id="soc-time" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M60 162 H800" stroke="#94A3B8" strokeWidth="3" />
            <circle cx="190" cy="162" r="8" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="190" y="148" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900">JAN 1 (TYPE I)</text>
            <text x="190" y="185" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="700">Control design on 1 date</text>

            <rect x="420" y="154" width="320" height="16" rx="8" fill="#0E8A86" opacity="0.25" stroke="#0E8A86" strokeWidth="2" />
            {activeStep === 1 && <circle data-packet-path="#soc-time" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
            <text x="580" y="148" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="900">JAN 1 — JUN 30+ (TYPE II · 6+ MONTHS)</text>
            <text x="580" y="185" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="800">Sustained operational effectiveness over time</text>
          </g>

          {/* Step 2 & Step 3: Bottom CAP Remediation & Continuous Auditing */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="208" width="540" height="76" rx="14" fill="#FAF5FF" stroke={strokeHi(2, '#7D3FA0')} strokeWidth={strokeW(2)} />
            <text x="36" y="229" fill="#581C87" fontSize="10.5" fontWeight="900">3. FINDINGS → MANAGEMENT RESPONSE → CAP</text>
            {['Findings & Evidence', 'Mgmt Response + Dates', 'Corrective Action Plan'].map((lbl, idx) => (
              <g key={lbl}>
                <rect x={36 + idx * 174} y="240" width="156" height="32" rx="8" fill="#FFFFFF" stroke="#7D3FA0" strokeWidth="1.5" />
                <text x={114 + idx * 174} y="260" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="800">{lbl}</text>
              </g>
            ))}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="576" y="208" width="264" height="76" rx="14" fill="#F0FDFA" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <text x="708" y="232" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">4. CONTINUOUS AUDITING</text>
            <text x="708" y="252" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">Ongoing monitoring & re-testing</text>
            <text x="708" y="268" textAnchor="middle" fill="#0E8A86" fontSize="9" fontWeight="800">Prevents future compliance drift ✓</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.5 SCENE 3: PEN TEST ENVIRONMENTS & PHYSICAL PENETRATION TESTING
         ==================================================================== */}
      {concept.id === '5-5-pentest-environments' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 20,
              title: '1. KNOWN ENVIRONMENT',
              badge: '100% DISCLOSURE',
              barW: 210,
              color: '#1E64B5',
              bg: '#EFF6FF',
              l1: 'Full IP maps & topology',
              l2: 'Credentials & source info',
              l3: 'Fastest deep coverage',
            },
            {
              idx: 1,
              x: 298,
              title: '2. PARTIALLY KNOWN',
              badge: '50% HYBRID SCOPE',
              barW: 112,
              color: '#0E8A86',
              bg: '#F0FDFA',
              l1: 'Selective target clues',
              l2: 'Guides specific subnets',
              l3: 'Balanced cost & realism',
            },
            {
              idx: 2,
              x: 576,
              title: '3. UNKNOWN (BLIND)',
              badge: '0% PRIOR INTEL',
              barW: 18,
              color: '#DF6B27',
              bg: '#FFF7ED',
              l1: 'Zero advance information',
              l2: 'Self-discovers everything',
              l3: 'Real-world Blue Team test',
            },
          ].map((panel) => (
            <g
              key={panel.title}
              onClick={() => onSelectStep(panel.idx)}
              className={`cursor-pointer ${activeStep === panel.idx ? 'scene-pop-node' : ''}`}
              opacity={dim(panel.idx)}
            >
              <rect x={panel.x} y="18" width="264" height="162" rx="14" fill="#FFFFFF" stroke={strokeHi(panel.idx, panel.color)} strokeWidth={strokeW(panel.idx)} />
              <rect x={panel.x} y="18" width="264" height="30" rx="14" fill={panel.color} />
              <rect x={panel.x} y="36" width="264" height="12" fill={panel.color} />
              <text x={panel.x + 132} y="37" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">{panel.title}</text>
              <text x={panel.x + 132} y="67" textAnchor="middle" fill={panel.color} fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">
                {panel.badge}
              </text>
              <rect x={panel.x + 26} y="76" width="212" height="12" rx="6" fill="#E2E8F0" />
              <rect x={panel.x + 26} y="76" width={panel.barW} height="12" rx="6" fill={panel.color} />
              <rect x={panel.x + 18} y="98" width="228" height="68" rx="9" fill={panel.bg} />
              <text x={panel.x + 132} y="117" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">{panel.l1}</text>
              <text x={panel.x + 132} y="136" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">{panel.l2}</text>
              <text x={panel.x + 132} y="155" textAnchor="middle" fill={panel.color} fontSize="9.5" fontWeight="800">{panel.l3}</text>
            </g>
          ))}

          {/* Step 3: Physical Penetration Testing Boot/OS Bypass Strip */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="20" y="196" width="820" height="88" rx="14" fill="#FEF2F2" stroke={strokeHi(3, '#C8102E')} strokeWidth={strokeW(3)} />
            <rect x="36" y="210" width="218" height="60" rx="10" fill="#FFFFFF" stroke="#C8102E" strokeWidth="1.8" />
            <text x="145" y="233" textAnchor="middle" fill="#991B1B" fontSize="10.8" fontWeight="900">4. PHYSICAL PEN TEST</text>
            <text x="145" y="254" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">Doors · Windows · Elevators</text>

            <path id="phys-bypass-path" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M258 240 H544" stroke="#C8102E" strokeWidth="3.2" />
            <polygon points="550,240 540,234 540,246" fill="#C8102E" />
            {activeStep === 3 && <circle data-packet-path="#phys-bypass-path" r="5.5" fill="#C8102E" stroke="#FFFFFF" strokeWidth="1.8" />}
            <rect x="304" y="220" width="200" height="40" rx="10" fill="#C8102E" />
            <text x="404" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">NO KEY ENTRY → BOOT BYPASS</text>
            <text x="404" y="252" textAnchor="middle" fill="#FEE2E2" fontSize="8.5" fontWeight="700">External media / modify OS files</text>

            <rect x="556" y="210" width="268" height="60" rx="10" fill="#1B2A3E" />
            <text x="690" y="234" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="900">WHY DATA CENTERS LOCK DOORS</text>
            <text x="690" y="253" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="700">Physical access trivially defeats OS security!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.5 SCENE 4: RED (OFFENSIVE) ↔ BLUE (DEFENSIVE) = PURPLE TEAM ARENA
         ==================================================================== */}
      {concept.id === '5-5-red-blue-purple' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Paths */}
          <path id="rbp-red" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M240 112 Q315 58 378 98" stroke="#C8102E" strokeWidth="3.5" />
          <polygon points="384,102 372,102 378,91" fill="#C8102E" />
          <path id="rbp-blue" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M620 112 Q545 58 482 98" stroke="#1E64B5" strokeWidth="3.5" />
          <polygon points="476,102 488,102 482,91" fill="#1E64B5" />
          <path id="rbp-purple" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M134 196 C210 278, 650 278, 726 196" stroke="#7D3FA0" strokeWidth="3.8" />
          <polygon points="731,191 719,195 728,203" fill="#7D3FA0" />
          <path id="rbp-retest" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M430 166 V206" stroke="#0E8A86" strokeWidth="3" />

          {activeStep === 0 && <circle data-packet-path="#rbp-red" r="6" fill="#C8102E" stroke="#FFFFFF" strokeWidth="2" />}
          {activeStep === 1 && <circle data-packet-path="#rbp-blue" r="6" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="2" />}
          {activeStep === 2 && <circle data-packet-path="#rbp-purple" r="6.5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 0: Red Team */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="24" y="34" width="220" height="156" rx="16" fill="#FEF2F2" stroke={strokeHi(0, '#C8102E')} strokeWidth={strokeW(0)} />
            <rect x="24" y="34" width="220" height="34" rx="16" fill="#C8102E" />
            <rect x="24" y="54" width="220" height="14" fill="#C8102E" />
            <text x="134" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11.2" fontWeight="900">1. RED TEAM (OFFENSIVE)</text>
            <text x="134" y="96" textAnchor="middle" fill="#991B1B" fontSize="10.8" fontWeight="800">Simulates Adversary</text>
            <text x="134" y="122" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">• Hunts vulnerabilities</text>
            <text x="134" y="144" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">• Actively exploits openings</text>
            <text x="134" y="166" textAnchor="middle" fill="#C8102E" fontSize="9.5" fontWeight="800">• Reports exact TTPs</text>
          </g>

          {/* Step 3: Center Hardened Target + Re-Test */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <circle cx="430" cy="112" r="54" fill="#FFFFFF" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <text x="430" y="102" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">ENTERPRISE</text>
            <text x="430" y="118" textAnchor="middle" fill="#0E8A86" fontSize="10.2" fontWeight="900">TARGET</text>
            <text x="430" y="135" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">4. Re-Test & Verify</text>
          </g>

          {/* Step 1: Blue Team */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="616" y="34" width="220" height="156" rx="16" fill="#EFF6FF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="616" y="34" width="220" height="34" rx="16" fill="#1E64B5" />
            <rect x="616" y="54" width="220" height="14" fill="#1E64B5" />
            <text x="726" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11.2" fontWeight="900">2. BLUE TEAM (DEFENSIVE)</text>
            <text x="726" y="96" textAnchor="middle" fill="#1E3A8A" fontSize="10.8" fontWeight="800">Real-Time SOC Defense</text>
            <text x="726" y="122" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">• Monitors SIEM & EDR live</text>
            <text x="726" y="144" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">• Blocks incoming attacks</text>
            <text x="726" y="166" textAnchor="middle" fill="#1E64B5" fontSize="9.5" fontWeight="800">• Patches & tunes rules</text>
          </g>

          {/* Step 2: Purple Team Integrated Feedback Banner */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="242" y="206" width="376" height="72" rx="14" fill="#7D3FA0" stroke={strokeHi(2, '#581C87')} strokeWidth={strokeW(2)} />
            <text x="430" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
              3. PURPLE TEAM (INTEGRATED FEEDBACK LOOP)
            </text>
            <text x="430" y="253" textAnchor="middle" fill="#F3E8FF" fontSize="10" fontWeight="700">
              Red shares discovered openings → Blue patches & upgrades alerts
            </text>
            <text x="430" y="269" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CONTINUOUS DEFENSIVE POSTURE UPLIFT
            </text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.5 SCENE 5: PASSIVE (OSINT) vs ACTIVE RECONNAISSANCE PIPELINE
         ==================================================================== */}
      {concept.id === '5-5-recon-passive-active' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0 & Step 1: Passive Recon Lanes */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="278" height="120" rx="14" fill="#F0FDFA" stroke={strokeHi(0, '#0E8A86')} strokeWidth={strokeW(0)} />
            <text x="36" y="42" fill="#0F766E" fontSize="10.8" fontWeight="900">1. PASSIVE DIGITAL OSINT</text>
            <text x="36" y="64" fill="#334155" fontSize="9.8" fontWeight="700">• Employee social media posts</text>
            <text x="36" y="84" fill="#334155" fontSize="9.8" fontWeight="700">• Public corporate website</text>
            <text x="36" y="104" fill="#334155" fontSize="9.8" fontWeight="700">• Reddit & tech forums</text>
            <rect x="36" y="112" width="150" height="18" rx="9" fill="#0E8A86" />
            <text x="111" y="124.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800">0 FIREWALL LOGS ✓</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="314" y="18" width="268" height="120" rx="14" fill="#F0FDFA" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="330" y="42" fill="#0F766E" fontSize="10.8" fontWeight="900">2. PASSIVE HUMAN / PHYSICAL</text>
            <text x="330" y="66" fill="#334155" fontSize="9.8" fontWeight="700">• Social engineering staff</text>
            <text x="330" y="88" fill="#334155" fontSize="9.8" fontWeight="700">• Dumpster diving documents</text>
            <text x="330" y="110" fill="#334155" fontSize="9.8" fontWeight="700">• Talking to 3rd-party vendors</text>
            <text x="330" y="128" fill="#0E8A86" fontSize="8.8" fontWeight="800">Zero direct target network packets</text>
          </g>

          {/* Step 2: Active Recon Lane (Firewall Triggered!) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="156" width="562" height="126" rx="14" fill="#FEF2F2" stroke={strokeHi(2, '#C8102E')} strokeWidth={strokeW(2)} />
            <text x="36" y="180" fill="#991B1B" fontSize="11" fontWeight="900">3. ACTIVE RECON — DIRECT TARGET PROBING (LOGGED!)</text>
            {[
              { x: 36, t: 'Ping & Port Scans' },
              { x: 184, t: 'Corp DNS Queries' },
              { x: 332, t: 'OS Fingerprinting' },
              { x: 468, t: 'Service Scans' },
            ].map((item) => (
              <g key={item.t}>
                <rect x={item.x} y="192" width={item.x === 468 ? 100 : 138} height="34" rx="8" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="1.6" />
                <text x={item.x + (item.x === 468 ? 50 : 69)} y="213" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800">{item.t}</text>
              </g>
            ))}
            <rect x="36" y="238" width="530" height="30" rx="8" fill="#C8102E" />
            <text x="301" y="257" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="900" fontFamily="JetBrains Mono, monospace">
              ALERT: DIRECT PACKETS LEAVE EVIDENCE IN FIREWALL & IDS LOGS!
            </text>
          </g>

          {/* Converging Arrows -> Step 3 Deliverables */}
          <path id="rec-p-out" className={activeStep === 0 || activeStep === 1 || activeStep === 3 ? 'scene-draw-path' : ''} d="M584 78 H634 V134 H646" stroke="#0E8A86" strokeWidth="3" />
          <path id="rec-a-out" className={activeStep === 2 || activeStep === 3 ? 'scene-draw-path' : ''} d="M584 218 H634 V166 H646" stroke="#C8102E" strokeWidth="3" />
          {(activeStep === 0 || activeStep === 1) && <circle data-packet-path="#rec-p-out" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
          {activeStep === 2 && <circle data-packet-path="#rec-a-out" r="5.5" fill="#C8102E" stroke="#FFFFFF" strokeWidth="1.5" />}

          {/* Step 3: Recon Deliverables Blueprint */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="648" y="18" width="192" height="264" rx="14" fill="#162436" stroke={strokeHi(3, '#D97706')} strokeWidth={strokeW(3)} />
            <text x="744" y="46" textAnchor="middle" fill="#FBBF24" fontSize="10.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">
              4. DELIVERABLES
            </text>
            {[
              { y: 66, t: 'Complete Network Map' },
              { y: 114, t: 'IP Address Configs' },
              { y: 162, t: 'Internal Network List' },
              { y: 210, t: 'Remote Site Links & Tools' },
            ].map((d) => (
              <g key={d.t}>
                <rect x="664" y={d.y} width="160" height="36" rx="8" fill="#1E3A5F" stroke="#38BDF8" strokeWidth="1.3" />
                <text x="744" y={d.y + 22} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">{d.t}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.6 SCENE 1: PHISHING SIMULATIONS, TELEMETRY & REPEAT ESCALATION
         ==================================================================== */}
      {concept.id === '5-6-phishing-telemetry' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="ph-flow-1" className={activeStep === 0 || activeStep === 1 ? 'scene-draw-path' : ''} d="M210 118 H246" stroke="#1E64B5" strokeWidth="3" />
          <polygon points="252,118 242,112 242,124" fill="#1E64B5" />
          <path id="ph-flow-2" className={activeStep === 1 || activeStep === 2 ? 'scene-draw-path' : ''} d="M446 118 H482" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="488,118 478,112 478,124" fill="#0E8A86" />
          <path id="ph-flow-3" className={activeStep === 2 || activeStep === 3 ? 'scene-draw-path' : ''} d="M684 118 H706 V228 H676" stroke="#C8102E" strokeWidth="3" />
          {activeStep === 0 && <circle data-packet-path="#ph-flow-1" r="5.5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.5" />}
          {activeStep === 1 && <circle data-packet-path="#ph-flow-2" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
          {activeStep === 3 && <circle data-packet-path="#ph-flow-3" r="5.5" fill="#C8102E" stroke="#FFFFFF" strokeWidth="1.5" />}

          {/* Step 0 */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="190" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="20" width="190" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="38" width="190" height="12" fill="#1E64B5" />
            <text x="115" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">1. SIMULATED LURES</text>
            <text x="115" y="76" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">Internal or 3rd-Party</text>
            <text x="115" y="98" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="600">Validates email filters</text>
            <rect x="32" y="114" width="166" height="62" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
            <text x="115" y="133" textAnchor="middle" fill="#991B1B" fontSize="8.8" fontWeight="900">FILTER CATCH EXAMPLE</text>
            <text x="115" y="150" textAnchor="middle" fill="#334155" fontSize="8.2" fontFamily="JetBrains Mono, monospace">reservebankogindian</text>
            <text x="115" y="164" textAnchor="middle" fill="#334155" fontSize="8.2" fontFamily="JetBrains Mono, monospace">@gmail.com</text>
          </g>

          {/* Step 1 */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="252" y="20" width="194" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <rect x="252" y="20" width="194" height="30" rx="14" fill="#DF6B27" />
            <rect x="252" y="38" width="194" height="12" fill="#DF6B27" />
            <text x="349" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">2. 5 PHISHING RED FLAGS</text>
            {[
              '• Spelling / grammar errors',
              '• Link domain mismatch',
              '• Odd email construction',
              '• Unusual attachments',
              '• Credential / PII requests',
            ].map((flag, i) => (
              <text key={flag} x="268" y={72 + i * 21} fill="#334155" fontSize="9.4" fontWeight="700">{flag}</text>
            ))}
            <rect x="276" y="166" width="146" height="18" rx="9" fill="#1E64B5" />
            <text x="349" y="178.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">[!] REPORT PHISH TO IT</text>
          </g>

          {/* Step 2 */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="488" y="20" width="196" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <rect x="488" y="20" width="196" height="30" rx="14" fill="#0E8A86" />
            <rect x="488" y="38" width="196" height="12" fill="#0E8A86" />
            <text x="586" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">3. DAILY METRICS</text>
            {[
              { y: 66, t: 'Phishing Click Rate ↓', bg: '#F0FDFA' },
              { y: 102, t: 'Password Mgr Adoption ↑', bg: '#EFF6FF' },
              { y: 138, t: 'MFA Usage Adoption ↑', bg: '#FAF5FF' },
            ].map((m) => (
              <g key={m.t}>
                <rect x="502" y={m.y} width="168" height="28" rx="7" fill={m.bg} stroke="#CBD5E1" />
                <text x="586" y={m.y + 18} textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">{m.t}</text>
              </g>
            ))}
            <text x="586" y="182" textAnchor="middle" fill="#0E8A86" fontSize="8.8" fontWeight="800">+ Immediate Click Feedback</text>
          </g>

          {/* Step 3: Repeat Offender Escalation Bar */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="20" y="208" width="820" height="76" rx="14" fill="#FEF2F2" stroke={strokeHi(3, '#C8102E')} strokeWidth={strokeW(3)} />
            <rect x="36" y="222" width="234" height="48" rx="10" fill="#FFFFFF" stroke="#1E64B5" strokeWidth="1.6" />
            <text x="153" y="242" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">1ST CLICK: MICRO-COACHING</text>
            <text x="153" y="259" textAnchor="middle" fill="#475569" fontSize="9">Automated email + quick lesson</text>

            <text x="294" y="250" textAnchor="middle" fill="#C8102E" fontSize="16" fontWeight="900">→</text>

            <rect x="318" y="222" width="506" height="48" rx="10" fill="#C8102E" />
            <text x="571" y="242" textAnchor="middle" fill="#FFFFFF" fontSize="11.2" fontWeight="900">
              4. REPEAT OFFENDER ESCALATION (CONTINUOUS MONITORING)
            </text>
            <text x="571" y="259" textAnchor="middle" fill="#FEE2E2" fontSize="9.6" fontWeight="700">
              Extended Training + Tighter / Modified User Security Configurations!
            </text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.6 SCENE 2: 3 ANOMALOUS BEHAVIOR CATEGORIES & INSIDER MITIGATION
         ==================================================================== */}
      {concept.id === '5-6-anomalous-behaviors' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 20,
              color: '#C8102E',
              bg: '#FEF2F2',
              title: '1. RISKY BEHAVIOR',
              l1: '• Editing local hosts file',
              l2: '• Replacing core OS file',
              l3: '• Uploading sensitive docs',
              foot: 'High-risk direct action',
            },
            {
              idx: 1,
              x: 298,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '2. UNEXPECTED BEHAVIOR',
              l1: '• Login from foreign country',
              l2: '• Sudden data transfer surge',
              l3: '• Breaks normal baseline',
              foot: 'Contextual anomaly',
            },
            {
              idx: 2,
              x: 576,
              color: '#1E64B5',
              bg: '#EFF6FF',
              title: '3. UNINTENTIONAL ERROR',
              l1: '• Mistyping a domain name',
              l2: '• Misplacing a USB drive',
              l3: '• Misconfiguring settings',
              foot: 'Honest human error',
            },
          ].map((col) => (
            <g
              key={col.title}
              onClick={() => onSelectStep(col.idx)}
              className={`cursor-pointer ${activeStep === col.idx ? 'scene-pop-node' : ''}`}
              opacity={dim(col.idx)}
            >
              <rect x={col.x} y="18" width="264" height="162" rx="14" fill="#FFFFFF" stroke={strokeHi(col.idx, col.color)} strokeWidth={strokeW(col.idx)} />
              <rect x={col.x} y="18" width="264" height="32" rx="14" fill={col.color} />
              <rect x={col.x} y="38" width="264" height="12" fill={col.color} />
              <text x={col.x + 132} y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">{col.title}</text>
              <rect x={col.x + 14} y="62" width="236" height="84" rx="9" fill={col.bg} />
              <text x={col.x + 28} y="84" fill="#0F172A" fontSize="10" fontWeight="800">{col.l1}</text>
              <text x={col.x + 28} y="108" fill="#0F172A" fontSize="10" fontWeight="800">{col.l2}</text>
              <text x={col.x + 28} y="132" fill="#0F172A" fontSize="10" fontWeight="800">{col.l3}</text>
              <text x={col.x + 132} y="166" textAnchor="middle" fill={col.color} fontSize="9.2" fontWeight="800">{col.foot}</text>
            </g>
          ))}

          {/* Step 3: Insider Threat Multi-Factored Controls */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="20" y="196" width="820" height="88" rx="14" fill="#FFFBEB" stroke={strokeHi(3, '#D97706')} strokeWidth={strokeW(3)} />
            <text x="40" y="220" fill="#92400E" fontSize="11" fontWeight="900">
              4. INSIDER THREAT MULTI-FACTORED MITIGATION (HARD TO CIRCUMVENT)
            </text>
            <path id="insider-bar" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M60 250 H800" stroke="#D97706" strokeWidth="2.5" />
            {activeStep === 3 && <circle data-packet-path="#insider-bar" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />}
            {[
              { x: 36, t: 'Multiple Approvals', s: 'Required for critical changes' },
              { x: 306, t: 'Active File Monitoring', s: 'Immediate change alerts' },
              { x: 576, t: 'Hard-to-Bypass Workflows', s: 'Layered separation of duties' },
            ].map((box) => (
              <g key={box.t}>
                <rect x={box.x} y="232" width="248" height="40" rx="8" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.6" />
                <text x={box.x + 124} y="249" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="900">{box.t}</text>
                <text x={box.x + 124} y="264" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">{box.s}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.6 SCENE 3: SITUATIONAL AWARENESS, OPSEC & UNTRUSTED CABLES
         ==================================================================== */}
      {concept.id === '5-6-opsec-situational' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* 4-Quadrant Illustrated Blueprint */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="402" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <text x="38" y="42" fill="#9A3412" fontSize="11.2" fontWeight="900">1. SITUATIONAL AWARENESS (24/7 VIGILANCE)</text>
            <rect x="38" y="54" width="176" height="72" rx="9" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="126" y="76" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="900">ELECTRONIC LURES</text>
            <text x="126" y="96" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">Email links · Odd URLs</text>
            <text x="126" y="112" textAnchor="middle" fill="#DF6B27" fontSize="9.2" fontWeight="800">SMS Phishing (Smishing)</text>

            <rect x="228" y="54" width="176" height="72" rx="9" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="316" y="76" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="900">PHYSICAL LURES</text>
            <text x="316" y="96" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">USB drive inside an</text>
            <text x="316" y="112" textAnchor="middle" fill="#C8102E" fontSize="9.2" fontWeight="800">official-looking envelope!</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="438" y="18" width="402" height="124" rx="14" fill="#162436" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="456" y="42" fill="#5EEAD4" fontSize="11.2" fontWeight="900">2. OPERATIONAL SECURITY (OPSEC)</text>
            <circle cx="516" cy="92" r="32" fill="#1E3A5F" stroke="#5EEAD4" strokeWidth="2.5" />
            <text x="516" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">ATTACKER</text>
            <text x="516" y="102" textAnchor="middle" fill="#5EEAD4" fontSize="9" fontWeight="900">LENS</text>
            <path id="opsec-lens" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M552 92 H600" stroke="#5EEAD4" strokeWidth="2.8" />
            {activeStep === 1 && <circle data-packet-path="#opsec-lens" r="5" fill="#5EEAD4" stroke="#FFFFFF" strokeWidth="1.5" />}
            <text x="612" y="78" fill="#FFFFFF" fontSize="10.2" fontWeight="800">Think like an adversary!</text>
            <text x="612" y="98" fill="#CBD5E1" fontSize="9.2" fontWeight="600">Spot sensitive data inside</text>
            <text x="612" y="114" fill="#FBBF24" fontSize="9.2" fontWeight="800">large daily datasets & shield it</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="158" width="402" height="124" rx="14" fill="#FEF2F2" stroke={strokeHi(2, '#C8102E')} strokeWidth={strokeW(2)} />
            <text x="38" y="182" fill="#991B1B" fontSize="11.2" fontWeight="900">3. REMOVABLE MEDIA & UNTRUSTED CABLES</text>
            <rect x="38" y="196" width="166" height="70" rx="9" fill="#FFFFFF" stroke="#FCA5A5" />
            <text x="121" y="220" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">UNKNOWN USB DRIVES</text>
            <text x="121" y="242" textAnchor="middle" fill="#475569" fontSize="9">Drops malware immediately</text>
            <rect x="220" y="196" width="184" height="70" rx="9" fill="#C8102E" />
            <text x="312" y="220" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">UNTRUSTED CABLES</text>
            <text x="312" y="238" textAnchor="middle" fill="#FEE2E2" fontSize="8.8" fontWeight="700">Never use random charging</text>
            <text x="312" y="254" textAnchor="middle" fill="#FDE68A" fontSize="8.8" fontWeight="800">cables while traveling!</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="438" y="158" width="402" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#1E64B5')} strokeWidth={strokeW(3)} />
            <text x="456" y="182" fill="#1E64B5" fontSize="11.2" fontWeight="900">4. SOCIAL ENGINEERING RECOGNITION & REPORT</text>
            <path id="se-rep" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M466 232 H788" stroke="#1E64B5" strokeWidth="2.8" />
            {activeStep === 3 && <circle data-packet-path="#se-rep" r="5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.5" />}
            {['Spot Pretext', 'Refuse Data', 'Report to IT Sec'].map((s, idx) => (
              <g key={s}>
                <rect x={456 + idx * 126} y="206" width="114" height="52" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
                <text x={513 + idx * 126} y="236" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">{s}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.6 SCENE 4: WFH FAMILY LOCKOUT & WINDOWS GPO PASSWORD ENFORCEMENT
         ==================================================================== */}
      {concept.id === '5-6-wfh-gpo-hygiene' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left Half: Step 0 & Step 1 (WFH Security) */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="402" height="124" rx="14" fill="#FFFBEB" stroke={strokeHi(0, '#D97706')} strokeWidth={strokeW(0)} />
            <text x="38" y="42" fill="#92400E" fontSize="11" fontWeight="900">1. WFH: PREVENT FAMILY / FRIENDS ACCESS</text>
            <rect x="38" y="56" width="170" height="70" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
            <text x="123" y="82" textAnchor="middle" fill="#0F172A" fontSize="10.8" fontWeight="900">WORK LAPTOP</text>
            <text x="123" y="104" textAnchor="middle" fill="#0E8A86" fontSize="9.2" fontWeight="800">Authorized Employee Only</text>

            <rect x="228" y="56" width="176" height="70" rx="10" fill="#FEF2F2" stroke="#C8102E" strokeWidth="1.8" />
            <text x="316" y="82" textAnchor="middle" fill="#991B1B" fontSize="10.2" fontWeight="900">✕ FAMILY & FRIENDS</text>
            <text x="316" y="104" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">Zero shared browsing/gaming</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="20" y="158" width="402" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="38" y="182" fill="#0F766E" fontSize="11" fontWeight="900">2. ENHANCED REMOTE ENDPOINT & VPN</text>
            <path id="wfh-vpn" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M180 234 H260" stroke="#0E8A86" strokeWidth="3.5" />
            {activeStep === 1 && <circle data-packet-path="#wfh-vpn" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
            <rect x="38" y="200" width="142" height="66" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.6" />
            <text x="109" y="226" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="900">EXTRA ENDPOINT</text>
            <text x="109" y="246" textAnchor="middle" fill="#475569" fontSize="8.8">EDR · Disk Encrypt</text>
            <rect x="262" y="200" width="142" height="66" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.6" />
            <text x="333" y="226" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">HARDENED VPN</text>
            <text x="333" y="246" textAnchor="middle" fill="#475569" fontSize="8.8">MFA + Encrypted Tunnel</text>
          </g>

          {/* Right Half: Step 2 & Step 3 (Windows GPO Enforcement + PM/MFA) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="440" y="18" width="400" height="150" rx="14" fill="#162436" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <text x="458" y="44" fill="#93C5FD" fontSize="11" fontWeight="900">3. WINDOWS GROUP POLICY (GPO) ENFORCEMENT</text>
            <rect x="458" y="60" width="364" height="90" rx="10" fill="#1E3A5F" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="476" y="84" fill="#FBBF24" fontSize="9.8" fontWeight="900" fontFamily="JetBrains Mono, monospace">
              GPO: Computer Config → Password Policy
            </text>
            <text x="476" y="108" fill="#FFFFFF" fontSize="10" fontWeight="700">✓ Minimum Password Length: Enforced Technically</text>
            <text x="476" y="130" fill="#5EEAD4" fontSize="10" fontWeight="700">✓ Complexity Rules: Never rely on memory alone!</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="440" y="184" width="400" height="98" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="458" y="208" fill="#6B21A8" fontSize="11" fontWeight="900">4. PASSWORD MANAGER & MFA TELEMETRY</text>
            <rect x="458" y="220" width="174" height="48" rx="9" fill="#FAF5FF" stroke="#C084FC" />
            <text x="545" y="241" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">Password Manager</text>
            <text x="545" y="257" textAnchor="middle" fill="#475569" fontSize="8.8">Unique creds · Daily metric</text>
            <rect x="648" y="220" width="174" height="48" rx="9" fill="#F0FDFA" stroke="#5EEAD4" />
            <text x="735" y="241" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="900">Mandatory MFA</text>
            <text x="735" y="257" textAnchor="middle" fill="#475569" fontSize="8.8">Blocks stolen passwords</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          5.6 SCENE 5: PRE-LOGIN THIRD-PARTY GATE, ROLE TRACKS & AWARENESS TEAM
         ==================================================================== */}
      {concept.id === '5-6-role-third-party-training' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Gate Conduit */}
          <path id="gate-conduit" className={activeStep === 0 || activeStep === 1 ? 'scene-draw-path' : ''} d="M232 146 H342" stroke="#7D3FA0" strokeWidth="3.5" />
          <path id="gate-conduit-2" className={activeStep === 2 || activeStep === 3 ? 'scene-draw-path' : ''} d="M518 146 H614" stroke="#0E8A86" strokeWidth="3.5" />
          {(activeStep === 0 || activeStep === 1) && <circle data-packet-path="#gate-conduit" r="5.5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.8" />}
          {(activeStep === 2 || activeStep === 3) && <circle data-packet-path="#gate-conduit-2" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 1: Left — Role-Based & Third-Party Audiences */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="20" y="22" width="212" height="256" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="20" y="22" width="212" height="32" rx="14" fill="#1E64B5" />
            <rect x="20" y="42" width="212" height="12" fill="#1E64B5" />
            <text x="126" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">2. ROLES & 3RD PARTIES</text>

            <rect x="34" y="68" width="184" height="84" rx="9" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="126" y="88" textAnchor="middle" fill="#1E3A8A" fontSize="9.8" fontWeight="900">ROLE-SPECIFIC TRACKS</text>
            <text x="126" y="108" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">• Accounting (Finance)</text>
            <text x="126" y="126" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">• Shipping & Receiving</text>
            <text x="126" y="142" textAnchor="middle" fill="#1E64B5" fontSize="8.5" fontWeight="800">Not one-size-fits-all!</text>

            <rect x="34" y="166" width="184" height="96" rx="9" fill="#FAF5FF" stroke="#C084FC" />
            <text x="126" y="186" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">EXTERNAL 3RD PARTIES</text>
            <text x="126" y="208" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">• Contractors</text>
            <text x="126" y="228" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">• Business Partners</text>
            <text x="126" y="248" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">• Suppliers</text>
          </g>

          {/* Step 0: Center — MANDATORY BEFORE FIRST LOGIN GATE */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="342" y="34" width="176" height="232" rx="16" fill="#162436" stroke={strokeHi(0, '#7D3FA0')} strokeWidth={strokeW(0)} />
            <rect x="358" y="52" width="144" height="32" rx="8" fill="#7D3FA0" />
            <text x="430" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900">1. PRE-LOGIN GATE</text>
            <circle cx="430" cy="134" r="36" fill="#1E3A5F" stroke="#FBBF24" strokeWidth="3" />
            <text x="430" y="130" textAnchor="middle" fill="#FBBF24" fontSize="10.2" fontWeight="900">TRAIN</text>
            <text x="430" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="900">FIRST!</text>
            <text x="430" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">Mandatory BEFORE</text>
            <text x="430" y="214" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="900">First Network Login</text>
            <text x="430" y="244" textAnchor="middle" fill="#CBD5E1" fontSize="8.6">Zero untrained access</text>
          </g>

          {/* Step 2: Top-Right — Completion Tracking & Accessible Policies */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="614" y="22" width="226" height="120" rx="14" fill="#F0FDFA" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="630" y="46" fill="#0F766E" fontSize="10.5" fontWeight="900">3. TRACKING & POLICIES</text>
            <text x="630" y="70" fill="#0F172A" fontSize="9.8" fontWeight="800">✓ Track who completed vs overdue</text>
            <text x="630" y="92" fill="#334155" fontSize="9.5" fontWeight="700">• Publish on Company Intranet</text>
            <text x="630" y="112" fill="#334155" fontSize="9.5" fontWeight="700">• Print in Employee Handbook</text>
            <text x="630" y="130" fill="#0E8A86" fontSize="8.8" fontWeight="800">Universal Security Baseline</text>
          </g>

          {/* Step 3: Bottom-Right — Dedicated Security Awareness Team */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="614" y="158" width="226" height="120" rx="14" fill="#FAF5FF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="630" y="182" fill="#581C87" fontSize="10.5" fontWeight="900">4. SECURITY AWARENESS TEAM</text>
            <text x="630" y="206" fill="#334155" fontSize="9.5" fontWeight="700">• Emails, posters, online & class</text>
            <text x="630" y="226" fill="#334155" fontSize="9.5" fontWeight="700">• Mandated compliance courses</text>
            <text x="630" y="248" fill="#6B21A8" fontSize="9.5" fontWeight="800">• Executive ROI metric reports</text>
            <text x="630" y="266" textAnchor="start" fill="#475569" fontSize="8.5">Proves training lowers org risk</text>
          </g>
        </svg>
      )}
    </div>
  );
};

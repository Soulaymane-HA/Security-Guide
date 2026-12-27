import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain2TheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

/**
 * Bespoke Level-2 Illustrated SVG Blueprint Theatres for every Domain 2 concept (2.1 - 2.5).
 * Uses calm, user-triggered one-shot GSAP DrawSVG + MotionPath choreography (zero auto-stepping / zero setInterval).
 */
export const Domain2Theatre: React.FC<Domain2TheatreProps> = ({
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
        { scale: 0.94, opacity: 0.7, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.5)' },
      );

      const packets = stageRef.current?.querySelectorAll<SVGElement>('[data-packet-path]');
      packets?.forEach((el) => {
        const pathSel = el.getAttribute('data-packet-path');
        if (!pathSel) return;
        const target = stageRef.current?.querySelector(pathSel);
        if (!target) return;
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

  const dim = (idx: number) => (activeStep === idx ? 1 : 0.48);
  const hi = (idx: number, color: string) => (activeStep === idx ? color : '#CBD5E1');
  const sw = (idx: number) => (activeStep === idx ? 2.8 : 1.5);
  const pop = (idx: number) => (activeStep === idx ? 'cursor-pointer scene-pop-node' : 'cursor-pointer');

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
      {/* ===================== 2.1-nation-state-apt ===================== */}
      {concept.id === '2.1-nation-state-apt' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: State Funding */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="20" y="34" width="176" height="232" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="34" width="176" height="32" rx="14" fill="#1E64B5" />
            <rect x="20" y="54" width="176" height="12" fill="#1E64B5" />
            <text x="108" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. STATE RESOURCES</text>
            <circle cx="108" cy="118" r="30" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2.2" />
            <path d="M84 128H132M90 128V110M102 128V110M114 128V110M126 128V110M86 110L108 98L130 110Z" stroke="#1E3A8A" strokeWidth="2" />
            <text x="108" y="174" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Unlimited Budget</text>
            <text x="108" y="194" textAnchor="middle" fill="#475569" fontSize="9.8">Custom Zero-Day R&amp;D</text>
            <rect x="44" y="216" width="128" height="28" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="108" y="234" textAnchor="middle" fill="#1E40AF" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">TOP-RIGHT HIGH/HIGH</text>
          </g>

          {/* Step 1: APT Stealth */}
          <path id="ns-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M198 150 H238" stroke="#1E64B5" strokeWidth="3" />
          <polygon points="244,150 234,144 234,156" fill="#1E64B5" />
          {activeStep === 1 && <circle data-packet-path="#ns-p1" r="5.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="246" y="34" width="176" height="232" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="246" y="34" width="176" height="32" rx="14" fill="#1B2A3E" />
            <rect x="246" y="54" width="176" height="12" fill="#1B2A3E" />
            <text x="334" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. APT PERSISTENCE</text>
            <rect x="272" y="92" width="124" height="58" rx="10" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.6" />
            <path d="M286 126 Q308 102, 334 126 T382 118" stroke="#1E64B5" strokeWidth="2.5" strokeDasharray="4 3" />
            <text x="334" y="174" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Silent Multi-Year Dwell</text>
            <text x="334" y="194" textAnchor="middle" fill="#475569" fontSize="9.8">Avoids Noisy Alerts</text>
            <rect x="270" y="216" width="128" height="28" rx="8" fill="#F1F5F9" stroke="#94A3B8" />
            <text x="334" y="234" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">ADVANCED PERSISTENT</text>
          </g>

          {/* Step 2: Stuxnet / Cyber Warfare */}
          <path id="ns-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M424 150 H464" stroke="#DF6B27" strokeWidth="3" />
          <polygon points="470,150 460,144 460,156" fill="#DF6B27" />
          {activeStep === 2 && <circle data-packet-path="#ns-p2" r="5.5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="2" />}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="472" y="34" width="176" height="232" rx="14" fill="#FFF7ED" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="472" y="34" width="176" height="32" rx="14" fill="#DF6B27" />
            <rect x="472" y="54" width="176" height="12" fill="#DF6B27" />
            <text x="560" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. STUXNET WARFARE</text>
            <circle cx="560" cy="118" r="28" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2.4" />
            <circle cx="560" cy="118" r="10" fill="#DF6B27" />
            <path d="M560 90V104M560 132V146M532 118H546M574 118H588" stroke="#9A3412" strokeWidth="2.4" />
            <text x="560" y="174" textAnchor="middle" fill="#7C2D12" fontSize="11.5" fontWeight="800">Nuclear Centrifuges</text>
            <text x="560" y="194" textAnchor="middle" fill="#9A3412" fontSize="9.8">Air-Gap ICS Sabotage</text>
            <rect x="496" y="216" width="128" height="28" rx="8" fill="#FFFFFF" stroke="#FDBA74" />
            <text x="560" y="234" textAnchor="middle" fill="#C2410C" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">ESPIONAGE &amp; DISRUPT</text>
          </g>

          {/* Step 3: Zero Trust & Hunt Defense */}
          <path id="ns-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M650 150 H686" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="692,150 682,144 682,156" fill="#0E8A86" />
          {activeStep === 3 && <circle data-packet-path="#ns-p3" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2" />}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="694" y="34" width="146" height="232" rx="14" fill="#F0FDFA" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <rect x="694" y="34" width="146" height="32" rx="14" fill="#0E8A86" />
            <rect x="694" y="54" width="146" height="12" fill="#0E8A86" />
            <text x="767" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">4. DEFENSE</text>
            <path d="M767 90 L795 100 V124 C795 140 783 150 767 156 C751 150 739 140 739 124 V100 Z" fill="#0E8A86" />
            <path d="M756 123 L764 131 L779 114" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="767" y="182" textAnchor="middle" fill="#134E4A" fontSize="11" fontWeight="800">Zero Trust</text>
            <text x="767" y="199" textAnchor="middle" fill="#0F766E" fontSize="9.5">Segmentation +</text>
            <text x="767" y="213" textAnchor="middle" fill="#0F766E" fontSize="9.5">Threat Hunting</text>
            <text x="767" y="242" textAnchor="middle" fill="#115E59" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">INTEL SHARING</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.1-organized-crime ===================== */}
      {concept.id === '2.1-organized-crime' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, title: '1. SYNDICATE ORG', sub: 'Devs & Access Brokers', tag: 'HIGH / HIGH', color: '#DF6B27', bg: '#FFF7ED', lines: ['Dedicated Coders', 'Initial Access Team', 'Money Laundering'] },
            { idx: 1, x: 230, title: '2. RaaS SUPPORT DESK', sub: '24/7 Victim Payment Chat', tag: 'CUSTOMER CARE', color: '#C8102E', bg: '#FFF1F2', lines: ['Live Negotiation UI', 'Sample Decryption', 'Crypto Help Guide'] },
            { idx: 2, x: 440, title: '3. DOUBLE EXTORTION', sub: 'Data Brokers & Leaks', tag: 'FINANCIAL GAIN', color: '#7D3FA0', bg: '#FAF5FF', lines: ['Steal PII / Records', 'Sell on Underground', 'Threaten Public Dump'] },
            { idx: 3, x: 650, title: '4. COMPETITORS', sub: 'Corporate IP Theft', tag: 'MARKET EDGE', color: '#1E64B5', bg: '#EFF6FF', lines: ['R&D Blueprints', 'Source Code Theft', 'Contract Bidding Info'] },
          ].map((b, i) => (
            <React.Fragment key={b.idx}>
              {i > 0 && (
                <>
                  <path id={`oc-p-${i}`} className={activeStep === b.idx ? 'scene-draw-path' : ''} d={`M${b.x - 22} 150 H${b.x - 4}`} stroke={b.color} strokeWidth="3" />
                  {activeStep === b.idx && <circle data-packet-path={`#oc-p-${i}`} r="5" fill={b.color} stroke="#FFFFFF" strokeWidth="1.5" />}
                </>
              )}
              <g onClick={() => onSelectStep(b.idx)} className={pop(b.idx)} opacity={dim(b.idx)}>
                <rect x={b.x} y="28" width="190" height="244" rx="14" fill={b.bg} stroke={hi(b.idx, b.color)} strokeWidth={sw(b.idx)} />
                <rect x={b.x} y="28" width="190" height="34" rx="14" fill={b.color} />
                <rect x={b.x} y="50" width="190" height="12" fill={b.color} />
                <text x={b.x + 95} y="49" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">{b.title}</text>
                <text x={b.x + 95} y="84" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">{b.sub}</text>
                {b.lines.map((ln, li) => (
                  <g key={ln}>
                    <rect x={b.x + 16} y={102 + li * 38} width="158" height="28" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
                    <text x={b.x + 95} y={120 + li * 38} textAnchor="middle" fill="#334155" fontSize="10.2" fontWeight="700">{ln}</text>
                  </g>
                ))}
                <rect x={b.x + 28} y="232" width="134" height="24" rx="12" fill={b.color} />
                <text x={b.x + 95} y="247.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">{b.tag}</text>
              </g>
            </React.Fragment>
          ))}
        </svg>
      )}

      {/* ===================== 2.1-hacktivists-unskilled ===================== */}
      {concept.id === '2.1-hacktivists-unskilled' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left Half: Corrected Quadrant Plot (Step 0 + Step 2) */}
          <rect x="22" y="18" width="420" height="264" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="232" y1="30" x2="232" y2="270" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="36" y1="150" x2="428" y2="150" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
          <text x="44" y="36" fill="#7D3FA0" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">HIGH SKILL / LOW $</text>
          <text x="44" y="272" fill="#64748B" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">LOW SKILL / LOW $</text>

          {/* Animated Correction Arc from Bottom-Left -> Top-Left */}
          <path
            id="hack-fix-arc"
            className={activeStep === 0 ? 'scene-draw-path' : ''}
            d="M110 218 C48 188, 48 118, 110 92"
            stroke="#D97706"
            strokeWidth="3.2"
            strokeDasharray="6 3"
          />
          <polygon points="116,90 105,86 108,97" fill="#D97706" />
          {activeStep === 0 && <circle data-packet-path="#hack-fix-arc" r="6" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 0 Box: Hacktivists TOP-LEFT */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="116" y="48" width="294" height="84" rx="12" fill="#FAF5FF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="128" y="60" width="96" height="18" rx="9" fill="#7D3FA0" />
            <text x="176" y="72.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">1. FIXED TOP-LEFT</text>
            <text x="234" y="73" fill="#581C87" fontSize="12.5" fontWeight="900">HACKTIVISTS</text>
            <text x="128" y="98" fill="#334155" fontSize="10.2" fontWeight="700">High Sophistication · Limited Budget</text>
            <text x="128" y="116" fill="#6B21A8" fontSize="9.6" fontWeight="600">Never put Hacktivists in Low Skill!</text>
          </g>

          {/* Step 2 Box: Unskilled BOTTOM-LEFT */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="116" y="168" width="294" height="86" rx="12" fill="#F8FAFC" stroke={hi(2, '#475569')} strokeWidth={sw(2)} />
            <rect x="128" y="180" width="96" height="18" rx="9" fill="#475569" />
            <text x="176" y="192.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">3. BOTTOM-LEFT</text>
            <text x="234" y="193" fill="#0F172A" fontSize="12.5" fontWeight="900">UNSKILLED ACTORS</text>
            <text x="128" y="218" fill="#334155" fontSize="10.2" fontWeight="700">Run pre-made scripts · Seek clout/chaos</text>
            <text x="128" y="236" fill="#B91C1C" fontSize="9.6" fontWeight="700">Cannot troubleshoot when tools fail</text>
          </g>

          {/* Right Half: Step 1 (Tactics) & Step 3 (Location Nuance) */}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="462" y="18" width="376" height="126" rx="14" fill="#FFFFFF" stroke={hi(1, '#7D3FA0')} strokeWidth={sw(1)} />
            <rect x="462" y="18" width="376" height="30" rx="14" fill="#7D3FA0" />
            <rect x="462" y="36" width="376" height="12" fill="#7D3FA0" />
            <text x="480" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. IDEOLOGICAL &amp; PHILOSOPHICAL TACTICS</text>
            {['Web Defacement', 'Document Leaks', 'DDoS / Fundraising'].map((t, ti) => (
              <g key={t}>
                <rect x={478 + ti * 118} y="66" width="110" height="58" rx="10" fill="#FAF5FF" stroke="#D8B4FE" />
                <text x={533 + ti * 118} y="99" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="800">{t}</text>
              </g>
            ))}
          </g>

          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="462" y="158" width="376" height="124" rx="14" fill="#FFFBEB" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} />
            <rect x="462" y="158" width="376" height="30" rx="14" fill="#D97706" />
            <rect x="462" y="176" width="376" height="12" fill="#D97706" />
            <text x="480" y="178" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. LOCATION EDGE CASE (EXTERNAL → INTERNAL)</text>
            <text x="480" y="216" fill="#0F172A" fontSize="11.5" fontWeight="800">Normally External — Can Infiltrate Internally</text>
            <text x="480" y="238" fill="#475569" fontSize="10.2">Hacktivists or unskilled actors may take jobs inside a target firm.</text>
            <text x="480" y="260" fill="#92400E" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">EXAM DEFAULT = EXTERNAL UNLESS ON PAYROLL</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.1-insider-vs-shadow-it ===================== */}
      {concept.id === '2.1-insider-vs-shadow-it' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top Location Header (Step 0) */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="24" y="16" width="812" height="52" rx="12" fill="#162436" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <text x="430" y="38" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              1. INTERNAL LOCATION ATTRIBUTE · BOTH INSIDE PERIMETER — MUST KEEP SEPARATE!
            </text>
            <text x="430" y="56" textAnchor="middle" fill="#E2E8F0" fontSize="10.5">
              Authorized credentials &amp; internal workflow knowledge · Completely different intent &amp; controls
            </text>
          </g>

          {/* Step 1: Malicious Insider (Left) */}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="24" y="84" width="390" height="134" rx="14" fill="#FFF1F2" stroke={hi(1, '#E11D48')} strokeWidth={sw(1)} />
            <rect x="24" y="84" width="390" height="30" rx="14" fill="#E11D48" />
            <rect x="24" y="102" width="390" height="12" fill="#E11D48" />
            <text x="42" y="104" fill="#FFFFFF" fontSize="10.8" fontWeight="800">2. MALICIOUS INSIDER THREAT (INTENTIONAL HARM)</text>
            <text x="42" y="138" fill="#881337" fontSize="12" fontWeight="800">Revenge · Financial Gain · Deliberate Sabotage</text>
            <text x="42" y="160" fill="#475569" fontSize="10.5">• Abuses legitimate credentials &amp; internal knowledge</text>
            <text x="42" y="180" fill="#475569" fontSize="10.5">• Medium sophistication · Explicitly NOT accidental error</text>
            <rect x="42" y="192" width="166" height="18" rx="9" fill="#FFE4E6" />
            <text x="125" y="204.5" textAnchor="middle" fill="#BE123C" fontSize="8.8" fontWeight="800">MALICIOUS INTENT = YES</text>
          </g>

          {/* Step 2: Shadow IT (Right) */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="446" y="84" width="390" height="134" rx="14" fill="#F0FDFA" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="446" y="84" width="390" height="30" rx="14" fill="#0E8A86" />
            <rect x="446" y="102" width="390" height="12" fill="#0E8A86" />
            <text x="464" y="104" fill="#FFFFFF" fontSize="10.8" fontWeight="800">3. SHADOW IT (NON-MALICIOUS POLICY BYPASS)</text>
            <text x="464" y="138" fill="#134E4A" fontSize="12" fontWeight="800">Dept Credit Card → Unapproved Cloud / SaaS</text>
            <text x="464" y="160" fill="#475569" fontSize="10.5">• Business team bypasses IT &amp; change control to move fast</text>
            <text x="464" y="180" fill="#475569" fontSize="10.5">• Low IT sophistication · Zero backups, patching, or audit</text>
            <rect x="464" y="192" width="166" height="18" rx="9" fill="#CCFBF1" />
            <text x="547" y="204.5" textAnchor="middle" fill="#0F766E" fontSize="8.8" fontWeight="800">MALICIOUS INTENT = NO</text>
          </g>

          {/* Step 3: Controls Bar */}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="24" y="232" width="812" height="52" rx="12" fill="#FFFFFF" stroke={hi(3, '#1E64B5')} strokeWidth={sw(3)} />
            <text x="44" y="254" fill="#1E64B5" fontSize="10.5" fontWeight="800">4. TAILORED CONTROLS:</text>
            <text x="195" y="254" fill="#0F172A" fontSize="10.8" fontWeight="700">Insiders → Thorough Hiring Vetting, Least Privilege &amp; File Alerts</text>
            <text x="195" y="272" fill="#0F766E" fontSize="10.8" fontWeight="700">Shadow IT → Approved Cloud Procurement, Governance &amp; SaaS Discovery</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.1-motivations-attributes ===================== */}
      {concept.id === '2.1-motivations-attributes' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 4 Attributes Compass */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="28" width="236" height="244" rx="14" fill="#162436" stroke={hi(0, '#D97706')} strokeWidth={sw(0)} />
            <text x="140" y="54" textAnchor="middle" fill="#FCD34D" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">1. FOUR ATTRIBUTES</text>
            {['Location (Int / Ext)', 'Resources / Funding', 'Sophistication / Skill', 'Core Motivation'].map((a, ai) => (
              <g key={a}>
                <rect x="40" y={72 + ai * 46} width="200" height="34" rx="9" fill="#233750" stroke="#3B82F6" strokeWidth="1.2" />
                <text x="140" y={93 + ai * 46} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">{a}</text>
              </g>
            ))}
          </g>

          {/* Steps 1, 2, 3: Three Motivation Lanes */}
          {[
            { idx: 1, y: 28, title: '2. Data Exfiltration & Financial Gain', sub: 'Stealing PII/IP databases + Ransomware / Fraud revenue', tag: 'MONETIZE', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 2, y: 114, title: '3. Espionage, Disruption & Sabotage', sub: 'Confidential state/R&D secrets vs. Availability downtime & chaos', tag: 'CIA IMPACT', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 3, y: 200, title: '4. Philosophical, Political & Revenge → Defenses', sub: 'Tailor defensive controls directly to your industry’s likely adversaries', tag: 'PRIORITIZE', color: '#7D3FA0', bg: '#FAF5FF' },
          ].map((m, i) => (
            <g key={m.idx} onClick={() => onSelectStep(m.idx)} className={pop(m.idx)} opacity={dim(m.idx)}>
              <path id={`mot-p-${i}`} className={activeStep === m.idx ? 'scene-draw-path' : ''} d={`M260 150 C295 150, 305 ${m.y + 36}, 338 ${m.y + 36}`} stroke={m.color} strokeWidth="3" />
              <polygon points={`344,${m.y + 36} 334,${m.y + 30} 334,${m.y + 42}`} fill={m.color} />
              {activeStep === m.idx && <circle data-packet-path={`#mot-p-${i}`} r="5.5" fill={m.color} stroke="#FFFFFF" strokeWidth="2" />}
              <rect x="348" y={m.y} width="490" height="72" rx="13" fill={m.bg} stroke={hi(m.idx, m.color)} strokeWidth={sw(m.idx)} />
              <rect x="364" y={m.y + 12} width="84" height="19" rx="9" fill={m.color} />
              <text x="406" y={m.y + 25} textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">{m.tag}</text>
              <text x="460" y={m.y + 26} fill="#0F172A" fontSize="12.8" fontWeight="800">{m.title}</text>
              <text x="364" y={m.y + 52} fill="#334155" fontSize="10.6" fontWeight="600">{m.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.2-message-web-vectors ===================== */}
      {concept.id === '2.2-message-web-vectors' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, y: 18, title: '1. Email Phishing, Smishing & IM/DM', sub: 'Direct user links over SMTP, SMS text & chat apps', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 1, y: 86, title: '2. VoIP Spam, War Dialing & Msg DoS', sub: 'Automated VoIP blasts, legacy modem sweeps & floods', color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 2, y: 154, title: '3. Agentless Web Apps (Browser Only)', sub: 'Zero local install — 1 breached server impacts every user', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 3, y: 222, title: '4. Watering Hole → FW + IPS + AV', sub: 'Trusted niche site infected; requires Defense in Depth', color: '#7D3FA0', bg: '#FAF5FF' },
          ].map((v, i) => (
            <g key={v.idx} onClick={() => onSelectStep(v.idx)} className={pop(v.idx)} opacity={dim(v.idx)}>
              <rect x="22" y={v.y} width="470" height="58" rx="12" fill={v.bg} stroke={hi(v.idx, v.color)} strokeWidth={sw(v.idx)} />
              <text x="40" y={v.y + 24} fill="#0F172A" fontSize="12.2" fontWeight="800">{v.title}</text>
              <text x="40" y={v.y + 44} fill="#475569" fontSize="10.4" fontWeight="600">{v.sub}</text>
              <path id={`mw-p-${i}`} className={activeStep === v.idx ? 'scene-draw-path' : ''} d={`M494 ${v.y + 29} C545 ${v.y + 29}, 560 150, 620 150`} stroke={v.color} strokeWidth="2.8" />
              {activeStep === v.idx && <circle data-packet-path={`#mw-p-${i}`} r="5.5" fill={v.color} stroke="#FFFFFF" strokeWidth="2" />}
            </g>
          ))}
          <rect x="626" y="72" width="212" height="156" rx="16" fill="#162436" stroke="#1E64B5" strokeWidth="2.4" />
          <text x="732" y="106" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">ENTERPRISE TARGET</text>
          <text x="732" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900">USER BROWSER</text>
          <text x="732" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900">&amp; INBOX</text>
          <rect x="652" y="176" width="160" height="32" rx="8" fill="#0E8A86" />
          <text x="732" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">LAYER: FW + IPS + AV</text>
        </svg>
      )}

      {/* ===================== 2.2-svg-file-vectors ===================== */}
      {concept.id === '2.2-svg-file-vectors' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, ext: '.SVG', title: '1. SVG (XML + JS)', note: 'XML vector image executes browser scripts', pill: 'NOT FLAT PIXELS', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 1, x: 230, ext: '.PDF / .DOCM', title: '2. PDFs & Macros', note: 'Embedded doc scripts & macro automation', pill: 'DISABLE MACROS', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, x: 440, ext: '.ZIP / .RAR', title: '3. Archives & EXE', note: 'Password-locked zips evade mail filters', pill: 'SCAN / QUARANTINE', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 3, x: 650, ext: 'ADD-IN', title: '4. Browser Add-ins', note: 'Broad perms read cookies & active pages', pill: 'ALLOW-LIST ONLY', color: '#0E8A86', bg: '#F0FDFA' },
          ].map((f, i) => (
            <React.Fragment key={f.idx}>
              <g onClick={() => onSelectStep(f.idx)} className={pop(f.idx)} opacity={dim(f.idx)}>
                <rect x={f.x} y="26" width="190" height="248" rx="14" fill={f.bg} stroke={hi(f.idx, f.color)} strokeWidth={sw(f.idx)} />
                <path d={`M${f.x + 62} 54 H${f.x + 114} L${f.x + 132} 72 V128 H${f.x + 62} Z`} fill="#FFFFFF" stroke={f.color} strokeWidth="2.4" />
                <path d={`M${f.x + 114} 54 V72 H${f.x + 132}`} stroke={f.color} strokeWidth="2.2" />
                <text x={f.x + 97} y="106" textAnchor="middle" fill={f.color} fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace">{f.ext}</text>
                <text x={f.x + 95} y="160" textAnchor="middle" fill="#0F172A" fontSize="12.2" fontWeight="800">{f.title}</text>
                <text x={f.x + 95} y="184" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">{f.note.slice(0, 26)}</text>
                <text x={f.x + 95} y="200" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">{f.note.slice(26)}</text>
                <rect x={f.x + 24} y="226" width="142" height="26" rx="13" fill={f.color} />
                <text x={f.x + 95} y="242.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">{f.pill}</text>
              </g>
              {i < 3 && (
                <path id={`sf-p-${i}`} className={activeStep === i + 1 ? 'scene-draw-path' : ''} d={`M${f.x + 192} 150 H${f.x + 208}`} stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
              )}
            </React.Fragment>
          ))}
        </svg>
      )}

      {/* ===================== 2.2-impersonation-disinfo ===================== */}
      {concept.id === '2.2-impersonation-disinfo' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top Row: Step 0 Brand/Typosquat + Step 1 Spoofing */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="18" width="398" height="106" rx="13" fill="#EFF6FF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <text x="40" y="44" fill="#1E40AF" fontSize="11.5" fontWeight="800">1. BRAND IMPERSONATION &amp; TYPOSQUATTING</text>
            <rect x="40" y="56" width="360" height="26" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="52" y="73" fill="#B91C1C" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">https://professormessor.com (1-letter typo!)</text>
            <text x="40" y="106" fill="#334155" fontSize="10.2" fontWeight="600">Fake brand sites indexed in search pushing prize pop-ups &amp; malware</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="440" y="18" width="398" height="106" rx="13" fill="#FFF7ED" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <text x="458" y="44" fill="#9A3412" fontSize="11.5" fontWeight="800">2. EMAIL SPOOFING &amp; CALLER ID FORGERY</text>
            <text x="458" y="72" fill="#0F172A" fontSize="10.8" fontWeight="700">Forged "From:" headers &amp; spoofed Help Desk phone numbers</text>
            <text x="458" y="96" fill="#475569" fontSize="10.2">Drives fake invoices, crypto scams &amp; executive impersonation</text>
          </g>

          {/* Middle Row: Step 2 — 5-Step Disinformation Lifecycle */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="22" y="138" width="816" height="82" rx="13" fill="#F0FDFA" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <text x="40" y="160" fill="#115E59" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">3. 5-STEP DISINFORMATION / INFLUENCE LIFECYCLE</text>
            {['1. Fake Accts', '2. Initial Post', '3. Algo Boost', '4. Organic Share', '5. Mass Media'].map((s, si) => (
              <g key={s}>
                <rect x={40 + si * 158} y="172" width="138" height="34" rx="8" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="1.6" />
                <text x={109 + si * 158} y="193" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">{s}</text>
                {si < 4 && (
                  <path id={`dis-p-${si}`} className={activeStep === 2 ? 'scene-draw-path' : ''} d={`M${180 + si * 158} 189 H${196 + si * 158}`} stroke="#0E8A86" strokeWidth="2.5" />
                )}
              </g>
            ))}
          </g>

          {/* Bottom Row: Step 3 — Independent Callback Defense */}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="22" y="232" width="816" height="52" rx="12" fill="#162436" stroke={hi(3, '#10B981')} strokeWidth={sw(3)} />
            <text x="430" y="254" textAnchor="middle" fill="#6EE7B7" fontSize="10.8" fontWeight="800">
              4. IDENTITY FRAUD &amp; ELICITING INFO DEFENSE: HANG UP → CALLBACK VIA KNOWN PUBLIC NUMBER
            </text>
            <text x="430" y="272" textAnchor="middle" fill="#CBD5E1" fontSize="10">
              Protects credit cards, loans &amp; tax refunds · Real IT Help Desks NEVER ask for your password
            </text>
          </g>
        </svg>
      )}

      {/* ===================== 2.2-network-forgotten-surface ===================== */}
      {concept.id === '2.2-network-forgotten-surface' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, title: '1. SURFACE VS. VECTOR', sub: 'Exposed Entry vs. Path', body: 'Surface = open ports, defaults, apps. Vector = attacker route.', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 1, x: 230, title: '2. WIRELESS & ROGUE AP', sub: 'Retire WEP / WPA', body: 'Rogue APs open LAN backdoors. Upgrade to WPA3 + 802.1X.', color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 2, x: 440, title: '3. DEFAULT CREDS', sub: 'routerpasswords.com', body: 'Exposed consoles & default logins exploited immediately.', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 3, x: 650, title: '4. FORGOTTEN ASSETS', sub: 'Asset Inventory + Scans', body: 'Old unpatched closet servers uncovered by periodic scans.', color: '#D97706', bg: '#FFFBEB' },
          ].map((c, i) => (
            <g key={c.idx} onClick={() => onSelectStep(c.idx)} className={pop(c.idx)} opacity={dim(c.idx)}>
              <rect x={c.x} y="34" width="190" height="232" rx="14" fill={c.bg} stroke={hi(c.idx, c.color)} strokeWidth={sw(c.idx)} />
              <rect x={c.x} y="34" width="190" height="34" rx="14" fill={c.color} />
              <rect x={c.x} y="56" width="190" height="12" fill={c.color} />
              <text x={c.x + 95} y="55" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">{c.title}</text>
              <circle cx={c.x + 95} cy="116" r="28" fill="#FFFFFF" stroke={c.color} strokeWidth="2.4" />
              <text x={c.x + 95} y="121" textAnchor="middle" fill={c.color} fontSize="14" fontWeight="900">0{i + 1}</text>
              <text x={c.x + 95} y="168" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">{c.sub}</text>
              <foreignObject x={c.x + 14} y="180" width="162" height="74">
                <div className="text-[10.2px] text-slate-600 text-center font-semibold leading-snug">{c.body}</div>
              </foreignObject>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.2-supply-chain-physical ===================== */}
      {concept.id === '2.2-supply-chain-physical' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, y: 20, title: '1. Compromised MSPs & Service Vendors', sub: '2013 Target HVAC vendor pivot into retail POS network', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 1, y: 112, title: '2. Hardware Tampering & Counterfeit Gear', sub: '2020 counterfeit Cisco switches infiltrating supply chain', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 2, y: 204, title: '3. USB Media Crossing Air Gaps (HID Emulation)', sub: 'Dropped USB emulates a keyboard to type commands automatically', color: '#1E64B5', bg: '#EFF6FF' },
          ].map((row, i) => (
            <g key={row.idx} onClick={() => onSelectStep(row.idx)} className={pop(row.idx)} opacity={dim(row.idx)}>
              <rect x="22" y={row.y} width="500" height="74" rx="13" fill={row.bg} stroke={hi(row.idx, row.color)} strokeWidth={sw(row.idx)} />
              <text x="40" y={row.y + 30} fill="#0F172A" fontSize="12.5" fontWeight="800">{row.title}</text>
              <text x="40" y={row.y + 54} fill="#475569" fontSize="10.5" fontWeight="600">{row.sub}</text>
              <path id={`sp-p-${i}`} className={activeStep === row.idx ? 'scene-draw-path' : ''} d={`M524 ${row.y + 37} C570 ${row.y + 37}, 580 150, 628 150`} stroke={row.color} strokeWidth="2.8" />
              {activeStep === row.idx && <circle data-packet-path={`#sp-p-${i}`} r="5.5" fill={row.color} stroke="#FFFFFF" strokeWidth="2" />}
            </g>
          ))}
          {/* Step 3: Defenses */}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="634" y="34" width="204" height="232" rx="16" fill="#162436" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <text x="736" y="66" textAnchor="middle" fill="#5EEAD4" fontSize="10.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">4. MITIGATIONS</text>
            {['Vendor Due Diligence', 'Segmented MSP Portals', 'Authorized Distributors', 'Endpoint USB / HID Block'].map((d, di) => (
              <g key={d}>
                <rect x="652" y={84 + di * 42} width="168" height="32" rx="8" fill="#1E344D" stroke="#0E8A86" strokeWidth="1.2" />
                <text x="736" y={104 + di * 42} textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="700">{d}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ===================== 2.3-memory-dll-injection ===================== */}
      {concept.id === '2.3-memory-dll-injection' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Audit Replacement Banner */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="16" width="816" height="46" rx="11" fill="#7D3FA0" stroke={hi(0, '#F59E0B')} strokeWidth={sw(0)} />
            <text x="430" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="11.2" fontWeight="800">
              1. 2.3 SCOPE FIX: MEMORY &amp; DLL INJECTION REPLACES OUT-OF-SCOPE WEAK CRYPTOGRAPHY
            </text>
          </g>

          {/* Step 1: Memory Injection into Legitimate RAM */}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="22" y="80" width="256" height="200" rx="14" fill="#FFFFFF" stroke={hi(1, '#7D3FA0')} strokeWidth={sw(1)} />
            <text x="150" y="106" textAnchor="middle" fill="#581C87" fontSize="11" fontWeight="800">2. PROCESS RAM INJECTION</text>
            <rect x="42" y="122" width="216" height="92" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" />
            <text x="150" y="142" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">TRUSTED APP PID: 4120</text>
            <rect x="56" y="154" width="188" height="44" rx="7" fill="#F3E8FF" stroke="#7D3FA0" strokeWidth="2" strokeDasharray="4 3" />
            <text x="150" y="180" textAnchor="middle" fill="#6B21A8" fontSize="10.2" fontWeight="800">Injected Code in RAM Space</text>
            <text x="150" y="242" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">Blends into running process</text>
            <text x="150" y="260" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">Evades basic disk-only AV</text>
          </g>

          {/* Step 2: Windows DLL Injection */}
          <path id="md-p1" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M280 180 H310" stroke="#7D3FA0" strokeWidth="3" />
          {activeStep === 2 && <circle data-packet-path="#md-p1" r="5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.5" />}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="312" y="80" width="252" height="200" rx="14" fill="#FAF5FF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <text x="438" y="106" textAnchor="middle" fill="#581C87" fontSize="11" fontWeight="800">3. WINDOWS DLL INJECTION</text>
            <rect x="334" y="126" width="208" height="42" rx="8" fill="#FFFFFF" stroke="#7D3FA0" strokeWidth="2" />
            <text x="438" y="151" textAnchor="middle" fill="#7D3FA0" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace">unapproved_lib.dll</text>
            <path d="M438 170 V198" stroke="#7D3FA0" strokeWidth="2.6" />
            <polygon points="438,204 432,194 444,194" fill="#7D3FA0" />
            <rect x="334" y="206" width="208" height="46" rx="8" fill="#1E293B" />
            <text x="438" y="233" textAnchor="middle" fill="#E9D5FF" fontSize="10.2" fontWeight="800">Loaded into Legitimate Host App</text>
          </g>

          {/* Step 3: Privilege Inheritance & EDR Defense */}
          <path id="md-p2" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M566 180 H596" stroke="#0E8A86" strokeWidth="3" />
          {activeStep === 3 && <circle data-packet-path="#md-p2" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="598" y="80" width="240" height="200" rx="14" fill="#F0FDFA" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <text x="718" y="106" textAnchor="middle" fill="#134E4A" fontSize="11" fontWeight="800">4. PRIVILEGES &amp; DEFENSE</text>
            <rect x="618" y="124" width="200" height="50" rx="9" fill="#FFF1F2" stroke="#FDA4AF" />
            <text x="718" y="145" textAnchor="middle" fill="#9F1239" fontSize="10.2" fontWeight="800">Risk: Inherits Host Privileges</text>
            <text x="718" y="162" textAnchor="middle" fill="#BE123C" fontSize="9.5">(e.g., SYSTEM / Admin)</text>
            <rect x="618" y="190" width="200" height="70" rx="9" fill="#0E8A86" />
            <text x="718" y="214" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">DEFENSE: EDR BEHAVIORAL</text>
            <text x="718" y="234" textAnchor="middle" fill="#CCFBF1" fontSize="9.6">Signed DLLs + Least Privilege</text>
            <text x="718" y="249" textAnchor="middle" fill="#CCFBF1" fontSize="9.6">+ OS Patching</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.3-buffer-race-conditions ===================== */}
      {concept.id === '2.3-buffer-race-conditions' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top Half: Buffer Overflow (Step 0) & Bounds Checking (Step 1) */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="16" width="448" height="126" rx="13" fill="#EFF6FF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <text x="40" y="40" fill="#1E40AF" fontSize="11.2" fontWeight="800">1. BUFFER OVERFLOW (WRITING PAST ALLOCATED BOUNDS)</text>
            <rect x="40" y="54" width="220" height="44" rx="7" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
            <text x="150" y="80" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">ALLOCATED BUFFER (8B)</text>
            <rect x="266" y="54" width="186" height="44" rx="7" fill="#FEE2E2" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 2" />
            <text x="359" y="80" textAnchor="middle" fill="#9F1239" fontSize="10.5" fontWeight="800">OVERWRITTEN ADJACENT RAM!</text>
            <text x="40" y="122" fill="#475569" fontSize="10" fontWeight="600">Excess input spills past fixed memory boundary → crash or unauthorized code</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="486" y="16" width="352" height="126" rx="13" fill="#F0FDFA" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <text x="504" y="40" fill="#115E59" fontSize="11.2" fontWeight="800">2. BOUNDS CHECKING &amp; MEMORY SAFETY</text>
            <rect x="504" y="56" width="316" height="40" rx="8" fill="#0E8A86" />
            <text x="662" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">Validate Length BEFORE Copying to RAM</text>
            <text x="504" y="122" fill="#334155" fontSize="10.2" fontWeight="600">Pair with safe APIs + OS DEP &amp; ASLR mitigations</text>
          </g>

          {/* Bottom Half: TOCTOU (Step 2) & Real-World Cases (Step 3) */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="22" y="158" width="498" height="126" rx="13" fill="#FFF7ED" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <text x="40" y="182" fill="#9A3412" fontSize="11.2" fontWeight="800">3. TOCTOU RACE CONDITION (TIME-OF-CHECK → TIME-OF-USE)</text>
            <rect x="40" y="198" width="126" height="44" rx="8" fill="#FFFFFF" stroke="#1E64B5" strokeWidth="2" />
            <text x="103" y="224" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800">t0: CHECK</text>
            <path id="toc-p" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M168 220 H370" stroke="#DF6B27" strokeWidth="3" strokeDasharray="5 3" />
            {activeStep === 2 && <circle data-packet-path="#toc-p" r="5.5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="2" />}
            <rect x="204" y="200" width="132" height="40" rx="8" fill="#FEE2E2" stroke="#E11D48" strokeWidth="1.8" />
            <text x="270" y="224" textAnchor="middle" fill="#9F1239" fontSize="10" fontWeight="800">GAP: STATE CHANGES!</text>
            <rect x="374" y="198" width="126" height="44" rx="8" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="2" />
            <text x="437" y="224" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="800">t2: USE</text>
            <text x="40" y="266" fill="#475569" fontSize="10" fontWeight="600">Resource changes during tiny window between security check and execution</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="536" y="158" width="302" height="126" rx="13" fill="#162436" stroke={hi(3, '#F59E0B')} strokeWidth={sw(3)} />
            <text x="554" y="182" fill="#FCD34D" fontSize="10.8" fontWeight="800">4. EXAM ANCHOR CASES</text>
            <text x="554" y="210" fill="#FFFFFF" fontSize="11" fontWeight="800">• 2004 Mars Rover Spirit</text>
            <text x="566" y="226" fill="#CBD5E1" fontSize="9.8">Concurrency crash / reboot loop</text>
            <text x="554" y="248" fill="#FFFFFF" fontSize="11" fontWeight="800">• 2023 Tesla Pwn2Own</text>
            <text x="566" y="264" fill="#5EEAD4" fontSize="9.8">Fix: Atomic operations &amp; locking</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.3-web-app-cloud-code ===================== */}
      {concept.id === '2.3-web-app-cloud-code' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, title: '1. SQL & CODE INJ', target: 'Backend Database', fix: 'Parameterized Queries', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 1, x: 230, title: '2. REFLECTED vs STORED XSS', target: 'Victim Browser', fix: 'Input Valid + Encode', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 2, x: 440, title: '3. CLOUD RCE (LOG4J)', target: 'Server Execution', fix: 'Patch CVSS ≥ 7 Libs', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 3, x: 650, title: '4. DIR TRAVERSAL', target: 'Parent Server Files', fix: 'Canonical Path Check', color: '#0E8A86', bg: '#F0FDFA' },
          ].map((item) => (
            <g key={item.idx} onClick={() => onSelectStep(item.idx)} className={pop(item.idx)} opacity={dim(item.idx)}>
              <rect x={item.x} y="28" width="190" height="244" rx="14" fill={item.bg} stroke={hi(item.idx, item.color)} strokeWidth={sw(item.idx)} />
              <rect x={item.x} y="28" width="190" height="34" rx="14" fill={item.color} />
              <rect x={item.x} y="50" width="190" height="12" fill={item.color} />
              <text x={item.x + 95} y="49" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="800">{item.title}</text>
              <rect x={item.x + 16} y="82" width="158" height="58" rx="9" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x={item.x + 95} y="103" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">EXECUTES ON:</text>
              <text x={item.x + 95} y="124" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">{item.target}</text>
              <rect x={item.x + 16} y="160" width="158" height="42" rx="9" fill="#FFFFFF" stroke={item.color} strokeWidth="1.6" />
              <text x={item.x + 95} y="185" textAnchor="middle" fill={item.color} fontSize="10.2" fontWeight="800">{item.fix}</text>
              <text x={item.x + 95} y="240" textAnchor="middle" fill="#475569" fontSize="9.4" fontWeight="700">Root Cause: Untrusted Input</text>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.3-misconfig-virt-os ===================== */}
      {concept.id === '2.3-misconfig-virt-os' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, y: 20, title: '1. NON-CLOUD MISCONFIGS', items: ['Direct root/admin (use su/sudo)', 'Cleartext Telnet / FTP / HTTP', 'Default IoT creds (Mirai botnet)', 'Open ports & firewall errors'], color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 1, x: 440, y: 20, title: '2. CLOUD MISCONFIGS & 76% MFA GAP', items: ['Public storage buckets (Verizon S3)', '76% cloud consoles missing MFA', 'Over-permissive IAM roles', 'Continuous posture auditing'], color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, x: 20, y: 158, title: '3. VIRTUALIZATION & HYPERVISOR', items: ['VM Escape → breaks onto Host OS', 'VM Sprawl → untracked guests', 'Resource Reuse → overcommitted RAM', 'Strict hypervisor patching'], color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 3, x: 440, y: 158, title: '4. OS VULNS & PATCH TUESDAY', items: ['Millions of lines of OS code', 'MSRC: PrivEsc, RCE, Feature Bypass', 'Backup → Sandbox Test → Deploy', 'Schedule reboot to load kernel fix'], color: '#DF6B27', bg: '#FFF7ED' },
          ].map((q) => (
            <g key={q.idx} onClick={() => onSelectStep(q.idx)} className={pop(q.idx)} opacity={dim(q.idx)}>
              <rect x={q.x} y={q.y} width="400" height="124" rx="13" fill={q.bg} stroke={hi(q.idx, q.color)} strokeWidth={sw(q.idx)} />
              <rect x={q.x} y={q.y} width="400" height="28" rx="13" fill={q.color} />
              <rect x={q.x} y={q.y + 16} width="400" height="12" fill={q.color} />
              <text x={q.x + 16} y={q.y + 19} fill="#FFFFFF" fontSize="10.2" fontWeight="800">{q.title}</text>
              {q.items.map((it, ii) => (
                <text key={it} x={q.x + 18} y={q.y + 48 + ii * 19} fill="#1E293B" fontSize="10.4" fontWeight="700">• {it}</text>
              ))}
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.3-supply-chain-eol-mobile ===================== */}
      {concept.id === '2.3-supply-chain-eol-mobile' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 3 Supply Chain Pillars */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="16" width="816" height="84" rx="13" fill="#FAF5FF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <text x="40" y="38" fill="#581C87" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">1. SUPPLY CHAIN 3 PILLARS</text>
            {[
              { t: 'Service Providers', s: '2013 Target HVAC Breach' },
              { t: 'Hardware Supply Chain', s: '2022 $1B Counterfeit Cisco' },
              { t: 'Software Updates', s: '2020 SolarWinds Signed Update' },
            ].map((p, pi) => (
              <g key={p.t}>
                <rect x={40 + pi * 266} y="48" width="248" height="42" rx="8" fill="#FFFFFF" stroke="#C084FC" />
                <text x={164 + pi * 266} y="66" textAnchor="middle" fill="#6B21A8" fontSize="10.5" fontWeight="800">{p.t}</text>
                <text x={164 + pi * 266} y="82" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">{p.s}</text>
              </g>
            ))}
          </g>

          {/* Step 1: EOL vs EOSL Cliff */}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="22" y="112" width="816" height="84" rx="13" fill="#FFF7ED" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <text x="40" y="134" fill="#9A3412" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">2. EXAM TRAP: END-OF-LIFE (EOL) VS. END-OF-SERVICE-LIFE (EOSL)</text>
            <rect x="40" y="144" width="248" height="40" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="164" y="162" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">EOL: No Longer Sold</text>
            <text x="164" y="177" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="700">Security Patches STILL Released</text>
            <path id="eol-arrow" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M292 164 H354" stroke="#E11D48" strokeWidth="3.2" />
            <polygon points="360,164 350,158 350,170" fill="#E11D48" />
            {activeStep === 1 && <circle data-packet-path="#eol-arrow" r="5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="1.5" />}
            <rect x="364" y="144" width="456" height="40" rx="8" fill="#E11D48" />
            <text x="592" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="800">EOSL: ZERO SECURITY PATCHES OR SUPPORT</text>
            <text x="592" y="177" textAnchor="middle" fill="#FFE4E6" fontSize="9.6" fontWeight="700">Replace immediately — or isolate via Firewall / IPS compensating controls</text>
          </g>

          {/* Step 2: Mobile & Firmware + Step 3: Zero-Day CVE */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="22" y="208" width="430" height="76" rx="12" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <text x="40" y="232" fill="#115E59" fontSize="11" fontWeight="800">3. MOBILE &amp; FIRMWARE (BIOS / UEFI / IoT)</text>
            <text x="40" y="252" fill="#0F172A" fontSize="10.4" fontWeight="700">Rooting = Android · Jailbreaking = iOS · Sideloading = non-store apps</text>
            <text x="40" y="270" fill="#475569" fontSize="9.8">Strips OS guardrails, breaks MDM controls &amp; violates AUP</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="468" y="208" width="370" height="76" rx="12" fill="#162436" stroke={hi(3, '#1E64B5')} strokeWidth={sw(3)} />
            <text x="486" y="232" fill="#93C5FD" fontSize="11" fontWeight="800">4. ZERO-DAY EXPLOITS &amp; CVE</text>
            <text x="486" y="252" fill="#FFFFFF" fontSize="10.4" fontWeight="700">0 days of vendor patch time · Cataloged at cve.mitre.org</text>
            <text x="486" y="270" fill="#CBD5E1" fontSize="9.8">Bridge gap with IPS, segmentation &amp; EDR behavioral rules</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.4-malware-fileless ===================== */}
      {concept.id === '2.4-malware-fileless' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, y: 20, title: '1. VIRUS vs. WORM', sub: 'User Click vs. Auto Spread', desc: 'Virus (Boot/Script/Macro/Exec) needs user action. Worm self-propagates (WannaCry / SMBv1).', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 1, x: 440, y: 20, title: '2. FILELESS MALWARE (RAM)', sub: 'PowerShell + Registry Persistence', desc: 'Runs strictly inside volatile RAM—no binary on disk—evading signature file-based AV.', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 2, x: 20, y: 158, title: '3. RATs, KEYLOGGERS & BLOATWARE', sub: 'Pre-Encryption Capture', desc: 'Keyloggers capture plaintext before VPN/disk encryption; RATs give full control; bloatware adds surface.', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 3, x: 440, y: 158, title: '4. ROOTKITS, RANSOMWARE & LOGIC BOMBS', sub: 'UEFI Secure Boot Defense', desc: 'Rootkits hide inside the kernel (blocked by UEFI Secure Boot); logic bombs wait for a trigger.', color: '#0E8A86', bg: '#F0FDFA' },
          ].map((c) => (
            <g key={c.idx} onClick={() => onSelectStep(c.idx)} className={pop(c.idx)} opacity={dim(c.idx)}>
              <rect x={c.x} y={c.y} width="400" height="124" rx="14" fill={c.bg} stroke={hi(c.idx, c.color)} strokeWidth={sw(c.idx)} />
              <rect x={c.x} y={c.y} width="400" height="28" rx="14" fill={c.color} />
              <rect x={c.x} y={c.y + 16} width="400" height="12" fill={c.color} />
              <text x={c.x + 16} y={c.y + 19} fill="#FFFFFF" fontSize="10.2" fontWeight="800">{c.title}</text>
              <text x={c.x + 16} y={c.y + 52} fill="#0F172A" fontSize="12" fontWeight="800">{c.sub}</text>
              <foreignObject x={c.x + 16} y={c.y + 60} width="368" height="54">
                <div className="text-[10.8px] text-slate-600 font-semibold leading-snug">{c.desc}</div>
              </foreignObject>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.4-wireless-physical-env ===================== */}
      {concept.id === '2.4-wireless-physical-env' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Audit Scope Fix */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="14" width="816" height="42" rx="10" fill="#0E8A86" stroke={hi(0, '#F59E0B')} strokeWidth={sw(0)} />
            <text x="430" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
              1. 2.4 WIRELESS FIX: 802.11 DEAUTHENTICATION &amp; RF JAMMING REPLACE EVIL TWIN
            </text>
          </g>

          {/* Step 1: Deauth */}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="22" y="68" width="260" height="214" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <text x="152" y="94" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="800">2. 802.11 DEAUTH ATTACK</text>
            <rect x="40" y="108" width="224" height="54" rx="9" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="152" y="130" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">Spoofed Cleartext Mgmt Frame</text>
            <text x="152" y="148" textAnchor="middle" fill="#B91C1C" fontSize="9.6" fontWeight="700">Repeatedly Boots Wi-Fi Clients</text>
            <rect x="40" y="178" width="224" height="84" rx="9" fill="#1E64B5" />
            <text x="152" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="800">DEFENSE: 802.11ac+ / WPA3</text>
            <text x="152" y="226" textAnchor="middle" fill="#DBEAFE" fontSize="9.8">Encrypts Management Frames</text>
            <text x="152" y="244" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">(Protected Mgmt Frames)</text>
          </g>

          {/* Step 2: RF Jamming & Fox Hunt */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="298" y="68" width="264" height="214" rx="14" fill="#0F1E2E" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <text x="430" y="94" textAnchor="middle" fill="#5EEAD4" fontSize="11" fontWeight="800">3. RF JAMMING &amp; FOX HUNT</text>
            <path
              id="rf-jam-p"
              className={activeStep === 2 ? 'scene-draw-path' : ''}
              d="M318 164 L334 156 L346 118 L360 166 L376 114 L394 162 L412 110 L430 164 L448 112 L466 164 L486 118 L508 162 L542 122"
              stroke="#2DD4BF"
              strokeWidth="2.6"
            />
            <text x="430" y="192" textAnchor="middle" fill="#FFFFFF" fontSize="10.4" fontWeight="800">Constant · Random · Reactive Noise</text>
            <text x="430" y="212" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">Crushes Signal-to-Noise Ratio (SNR)</text>
            <rect x="326" y="228" width="208" height="36" rx="8" fill="#0E8A86" />
            <text x="430" y="250" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">LOCATE VIA DIRECTIONAL FOX HUNT</text>
          </g>

          {/* Step 3: Physical & Environmental */}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="578" y="68" width="260" height="214" rx="14" fill="#FFF7ED" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <text x="708" y="94" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="800">4. PHYSICAL &amp; ENVIRONMENTAL</text>
            <rect x="596" y="110" width="224" height="68" rx="9" fill="#FFFFFF" stroke="#FDBA74" />
            <text x="708" y="132" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">RFID Cloner (&lt;$50) &amp; Brute Force</text>
            <text x="708" y="152" textAnchor="middle" fill="#0F766E" fontSize="9.8" fontWeight="700">Fix: Badge + PIN / Biometric MFA</text>
            <rect x="596" y="192" width="224" height="72" rx="9" fill="#FEE2E2" stroke="#FDA4AF" />
            <text x="708" y="214" textAnchor="middle" fill="#9F1239" fontSize="10.5" fontWeight="800">Environmental Availability DoS</text>
            <text x="708" y="234" textAnchor="middle" fill="#7F1D1D" fontSize="9.6">Power Cutoff · HVAC Overheat</text>
            <text x="708" y="250" textAnchor="middle" fill="#7F1D1D" fontSize="9.6">False Fire Suppression Trigger</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.4-network-ddos-onpath ===================== */}
      {concept.id === '2.4-network-ddos-onpath' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, y: 20, title: '1. BOTNET DDoS & AMPLIFICATION', sub: 'Spoofed IP → DNS / NTP / ICMP → 50× Flood', color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 1, x: 440, y: 20, title: '2. DNS POISONING & HOSTS TAMPERING', sub: 'Domain Hijack · Cache Poison · Single-PC hosts File', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, x: 20, y: 158, title: '3. ARP SPOOFING (LAYER 2 ON-PATH)', sub: 'Forged Gateway MAC Redirects Local Subnet Frames', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 3, x: 440, y: 158, title: '4. MAN-IN-THE-BROWSER & SIDE-JACKING', sub: 'Browser Malware Alters HTTPS · Stolen Session Cookies', color: '#7D3FA0', bg: '#FAF5FF' },
          ].map((n, i) => (
            <g key={n.idx} onClick={() => onSelectStep(n.idx)} className={pop(n.idx)} opacity={dim(n.idx)}>
              <rect x={n.x} y={n.y} width="400" height="124" rx="14" fill={n.bg} stroke={hi(n.idx, n.color)} strokeWidth={sw(n.idx)} />
              <rect x={n.x} y={n.y} width="400" height="28" rx="14" fill={n.color} />
              <rect x={n.x} y={n.y + 16} width="400" height="12" fill={n.color} />
              <text x={n.x + 16} y={n.y + 19} fill="#FFFFFF" fontSize="10.2" fontWeight="800">{n.title}</text>
              <path id={`nd-l-${i}`} className={activeStep === n.idx ? 'scene-draw-path' : ''} d={`M${n.x + 36} ${n.y + 72} H${n.x + 364}`} stroke={n.color} strokeWidth="3" strokeDasharray="6 4" />
              {activeStep === n.idx && <circle data-packet-path={`#nd-l-${i}`} r="5.5" fill={n.color} stroke="#FFFFFF" strokeWidth="2" />}
              <text x={n.x + 200} y={n.y + 106} textAnchor="middle" fill="#1E293B" fontSize="10.8" fontWeight="800">{n.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.4-app-password-crypto ===================== */}
      {concept.id === '2.4-app-password-crypto' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, title: '1. SPRAY & PTH', badge: '1 PWD × MANY', line1: 'Password Spraying evades lockouts', line2: 'Pass-the-Hash → Salt + MFA', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 1, x: 230, title: '2. CSRF & PRIVESC', badge: 'APP / OS LAYER', line1: 'CSRF → Anti-Forgery Tokens', line2: 'Vertical/Horizontal · DEP + ASLR', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, x: 440, title: '3. SSL STRIPPING', badge: 'HTTPS → HTTP', line1: 'Downgrades encrypted session', line2: 'Intercepts cleartext HTTP · HSTS', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 3, x: 650, title: '4. MD5 COLLISION', badge: 'BIRTHDAY MATH', line1: '2 inputs → identical MD5 hash', line2: 'Use SHA-256 · Algo vs Impl', color: '#0E8A86', bg: '#F0FDFA' },
          ].map((c) => (
            <g key={c.idx} onClick={() => onSelectStep(c.idx)} className={pop(c.idx)} opacity={dim(c.idx)}>
              <rect x={c.x} y="28" width="190" height="244" rx="14" fill={c.bg} stroke={hi(c.idx, c.color)} strokeWidth={sw(c.idx)} />
              <rect x={c.x} y="28" width="190" height="34" rx="14" fill={c.color} />
              <rect x={c.x} y="50" width="190" height="12" fill={c.color} />
              <text x={c.x + 95} y="49" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{c.title}</text>
              <rect x={c.x + 28} y="82" width="134" height="26" rx="13" fill="#FFFFFF" stroke={c.color} strokeWidth="1.6" />
              <text x={c.x + 95} y="99" textAnchor="middle" fill={c.color} fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">{c.badge}</text>
              <rect x={c.x + 14} y="128" width="162" height="52" rx="9" fill="#FFFFFF" stroke="#E2E8F0" />
              <foreignObject x={c.x + 20} y="136" width="150" height="38">
                <div className="text-[10.2px] text-slate-800 font-bold text-center leading-snug">{c.line1}</div>
              </foreignObject>
              <rect x={c.x + 14} y="196" width="162" height="52" rx="9" fill="#162436" />
              <foreignObject x={c.x + 20} y="204" width="150" height="38">
                <div className="text-[10px] text-teal-200 font-bold text-center leading-snug">{c.line2}</div>
              </foreignObject>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.4-ioc-correlation ===================== */}
      {concept.id === '2.4-ioc-correlation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <rect x="20" y="26" width="196" height="248" rx="14" fill="#162436" stroke="#7D3FA0" strokeWidth="2" />
          <text x="118" y="64" textAnchor="middle" fill="#E9D5FF" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">SOC SIEM TRIAGE</text>
          <text x="118" y="134" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">CORRELATE</text>
          <text x="118" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">MULTI-SIGNAL</text>
          <text x="118" y="178" textAnchor="middle" fill="#5EEAD4" fontSize="13.5" fontWeight="900">IoCs</text>
          <text x="118" y="236" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Filter benign service logins</text>

          {[
            { idx: 0, y: 20, title: '1. Account Anomalies & Admin-Disabled Accounts', sub: 'Impossible travel · Lockouts · Unexpected concurrent logins', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 1, y: 88, title: '2. Resource Spikes & International Traffic', sub: 'Abnormal CPU/RAM/disk I/O · Unexpected overseas exfil', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, y: 156, title: '3. Missing Logs, File Hash Changes & DNS Edits', sub: 'Cleared trails · FIM binary hash shifts · Rogue DNS records', color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 3, y: 224, title: '4. Blocked AV/Updates & Published Private Data', sub: 'Malware blocks security sites/updates · Double-extortion leak', color: '#E11D48', bg: '#FFF1F2' },
          ].map((r, i) => (
            <g key={r.idx} onClick={() => onSelectStep(r.idx)} className={pop(r.idx)} opacity={dim(r.idx)}>
              <path id={`ioc-p-${i}`} className={activeStep === r.idx ? 'scene-draw-path' : ''} d={`M218 150 C252 150, 260 ${r.y + 28}, 296 ${r.y + 28}`} stroke={r.color} strokeWidth="2.8" />
              {activeStep === r.idx && <circle data-packet-path={`#ioc-p-${i}`} r="5.5" fill={r.color} stroke="#FFFFFF" strokeWidth="2" />}
              <rect x="302" y={r.y} width="536" height="56" rx="12" fill={r.bg} stroke={hi(r.idx, r.color)} strokeWidth={sw(r.idx)} />
              <text x="320" y={r.y + 23} fill="#0F172A" fontSize="12" fontWeight="800">{r.title}</text>
              <text x="320" y={r.y + 43} fill="#475569" fontSize="10.4" fontWeight="600">{r.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.5-segmentation-nac-posture ===================== */}
      {concept.id === '2.5-segmentation-nac-posture' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 3 Segmentation Modes */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="20" y="24" width="194" height="252" rx="14" fill="#EFF6FF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <text x="117" y="50" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800">1. SEGMENTATION</text>
            {['Physical (Air Gap)', 'Logical (VLANs)', 'Virtual (Cloud/VM)'].map((s, si) => (
              <g key={s}>
                <rect x="36" y={68 + si * 46} width="162" height="34" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
                <text x="117" y={89 + si * 46} textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">{s}</text>
              </g>
            ))}
            <text x="117" y="232" textAnchor="middle" fill="#1E3A8A" fontSize="9.8" fontWeight="800">Perf · Tiered · PCI</text>
            <text x="117" y="250" textAnchor="middle" fill="#475569" fontSize="9.2">Users → App → DB</text>
          </g>

          {/* Step 1: ACLs & IP Filtering */}
          <path id="sn-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M216 150 H242" stroke="#1E64B5" strokeWidth="3" />
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="244" y="62" width="164" height="176" rx="14" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <text x="326" y="88" textAnchor="middle" fill="#115E59" fontSize="10.2" fontWeight="800">2. ACL &amp; IP FILTER</text>
            <rect x="260" y="106" width="132" height="36" rx="8" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="326" y="128" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">Allow Approved IPs</text>
            <rect x="260" y="154" width="132" height="58" rx="8" fill="#FFFBEB" stroke="#F59E0B" />
            <text x="326" y="177" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="800">CAUTION:</text>
            <text x="326" y="196" textAnchor="middle" fill="#B45309" fontSize="9.2" fontWeight="700">Avoid Admin Lockout</text>
          </g>

          {/* Step 2: NAC Posture Gate */}
          <path id="sn-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M410 150 H436" stroke="#0E8A86" strokeWidth="3" />
          {activeStep === 2 && <circle data-packet-path="#sn-p2" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.5" />}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="438" y="42" width="186" height="216" rx="14" fill="#162436" stroke={hi(2, '#3B82F6')} strokeWidth={sw(2)} />
            <text x="531" y="68" textAnchor="middle" fill="#93C5FD" fontSize="10.2" fontWeight="800">3. NAC POSTURE CHECK</text>
            {['OS Patch Level', 'AV / EDR Updated', 'Host Firewall ON', 'Valid Device Cert'].map((chk, ci) => (
              <g key={chk}>
                <rect x="454" y={84 + ci * 38} width="154" height="28" rx="7" fill="#233750" stroke="#38BDF8" strokeWidth="1.1" />
                <text x="531" y={102 + ci * 38} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">✓ {chk}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Pass vs Quarantine VLAN */}
          <path id="sn-pass" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M626 116 H666" stroke="#10B981" strokeWidth="3" />
          <path id="sn-quar" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M626 196 H666" stroke="#E11D48" strokeWidth="3" />
          {activeStep === 3 && <circle data-packet-path="#sn-quar" r="5.5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />}
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="670" y="54" width="170" height="90" rx="12" fill="#ECFDF5" stroke={hi(3, '#10B981')} strokeWidth={sw(3)} />
            <text x="755" y="84" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">COMPLIANT (PASS)</text>
            <text x="755" y="106" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Production LAN Access</text>

            <rect x="670" y="160" width="170" height="100" rx="12" fill="#FFF1F2" stroke={hi(3, '#E11D48')} strokeWidth={sw(3)} />
            <text x="755" y="186" textAnchor="middle" fill="#9F1239" fontSize="10.5" fontWeight="800">4. QUARANTINE VLAN</text>
            <text x="755" y="208" textAnchor="middle" fill="#BE123C" fontSize="9.8" fontWeight="700">Isolated Patch / AV Only</text>
            <text x="755" y="228" textAnchor="middle" fill="#881337" fontSize="9.4">Remediate → Re-Check</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.5-hardening-consoles ===================== */}
      {concept.id === '2.5-hardening-consoles' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, title: '1. CLOSE PORTS', sub: '0–65,535 via Nmap & NGFW', lines: ['Close Telnet (23) / FTP (21)', 'Keep only needed HTTPS (443)', 'Disable host daemon directly'], color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 1, x: 230, title: '2. DEFAULTS & MFA', sub: 'Secure Mgmt Consoles', lines: ['Wipe vendor defaults', 'Require Console MFA', 'Restrict via IP filtering'], color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, x: 440, title: '3. SOFTWARE & PWD', sub: 'Least Functionality', lines: ['Uninstall unused apps', 'Remove vendor bloatware', 'Min length + complexity'], color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 3, x: 650, title: '4. PATCH CADENCE', sub: 'Scheduled + Out-of-Band', lines: ['Monthly planned rollout', 'OOB emergency zero-day', 'Test + backup + reboot'], color: '#DF6B27', bg: '#FFF7ED' },
          ].map((h) => (
            <g key={h.idx} onClick={() => onSelectStep(h.idx)} className={pop(h.idx)} opacity={dim(h.idx)}>
              <rect x={h.x} y="26" width="190" height="248" rx="14" fill={h.bg} stroke={hi(h.idx, h.color)} strokeWidth={sw(h.idx)} />
              <rect x={h.x} y="26" width="190" height="34" rx="14" fill={h.color} />
              <rect x={h.x} y="48" width="190" height="12" fill={h.color} />
              <text x={h.x + 95} y="47" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">{h.title}</text>
              <text x={h.x + 95} y="82" textAnchor="middle" fill="#0F172A" fontSize="10.8" fontWeight="800">{h.sub}</text>
              {h.lines.map((l, li) => (
                <g key={l}>
                  <rect x={h.x + 14} y={102 + li * 48} width="162" height="36" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
                  <text x={h.x + 95} y={124 + li * 48} textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">{l}</text>
                </g>
              ))}
            </g>
          ))}
        </svg>
      )}

      {/* ===================== 2.5-host-firewall-edr-access ===================== */}
      {concept.id === '2.5-host-firewall-edr-access' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="22" y="14" width="816" height="42" rx="10" fill="#7D3FA0" stroke={hi(0, '#F59E0B')} strokeWidth={sw(0)} />
            <text x="430" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
              1. LAYER FIX: HOST FIREWALL/HIPS, EDR &amp; LEAST PRIVILEGE BELONG IN SYSTEM &amp; HOST / ACCESS CONTROL
            </text>
          </g>

          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="22" y="70" width="262" height="212" rx="14" fill="#EFF6FF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <text x="153" y="96" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="800">2. HOST FIREWALL &amp; HIPS</text>
            <rect x="40" y="112" width="226" height="66" rx="9" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="153" y="135" textAnchor="middle" fill="#0F172A" fontSize="10.4" fontWeight="800">Host Firewall Plaintext View</text>
            <text x="153" y="155" textAnchor="middle" fill="#1E40AF" fontSize="9.6" fontWeight="700">Before Encryption / After Decrypt</text>
            <rect x="40" y="192" width="226" height="72" rx="9" fill="#1E64B5" />
            <text x="153" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="10.4" fontWeight="800">HIPS Active Host Protection</text>
            <text x="153" y="236" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">Buffer Overflows · Registry</text>
            <text x="153" y="252" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">Protected Core Windows Folders</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="300" y="70" width="262" height="212" rx="14" fill="#FAF5FF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <text x="431" y="96" textAnchor="middle" fill="#581C87" fontSize="11" fontWeight="800">3. EDR ENDPOINT TELEMETRY</text>
            {['Behavioral ML Analytics', 'Process Root-Cause Tree', 'Auto-Quarantine & Rollback', 'API Playbook Automation'].map((e, ei) => (
              <g key={e}>
                <rect x="320" y={112 + ei * 39} width="222" height="30" rx="8" fill="#FFFFFF" stroke="#D8B4FE" />
                <text x="431" y={131 + ei * 39} textAnchor="middle" fill="#581C87" fontSize="10.2" fontWeight="800">{e}</text>
              </g>
            ))}
          </g>

          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="578" y="70" width="260" height="212" rx="14" fill="#F0FDFA" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <text x="708" y="96" textAnchor="middle" fill="#115E59" fontSize="11" fontWeight="800">4. LEAST PRIVILEGE &amp; ACLs</text>
            <rect x="598" y="114" width="220" height="68" rx="9" fill="#FFFFFF" stroke="#5EEAD4" />
            <text x="708" y="138" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">Standard User Daily Rights</text>
            <text x="708" y="158" textAnchor="middle" fill="#0F766E" fontSize="9.6" fontWeight="700">+ Temporary Privilege Elevation</text>
            <rect x="598" y="196" width="220" height="68" rx="9" fill="#0E8A86" />
            <text x="708" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">OS File &amp; Folder ACLs</text>
            <text x="708" y="242" textAnchor="middle" fill="#CCFBF1" fontSize="9.5">Block Unauthorized OS Edits</text>
          </g>
        </svg>
      )}

      {/* ===================== 2.5-encryption-scopes ===================== */}
      {concept.id === '2.5-encryption-scopes' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, scope: '1. FILE-LEVEL', tech: 'Windows EFS', use: 'Selective encrypted files & folders on shared PCs', state: 'DATA AT REST', color: '#DF6B27', bg: '#FFF7ED' },
            { idx: 1, x: 230, scope: '2. FULL DISK (FDE)', tech: 'BitLocker / FileVault', use: 'Protects entire drive if laptop is lost or stolen', state: 'VOLUME AT REST', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 2, x: 440, scope: '3. APPLICATION', tech: 'HTTPS (TLS)', use: 'Encrypts browser ↔ web server login & form sessions', state: 'APP IN TRANSIT', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 3, x: 650, scope: '4. NETWORK', tech: 'VPN Tunnel', use: 'Encrypts ALL remote/branch traffic over untrusted links', state: 'DEFENSE IN DEPTH', color: '#0E8A86', bg: '#F0FDFA' },
          ].map((e, i) => (
            <React.Fragment key={e.idx}>
              <g onClick={() => onSelectStep(e.idx)} className={pop(e.idx)} opacity={dim(e.idx)}>
                <rect x={e.x} y="26" width="190" height="248" rx="14" fill={e.bg} stroke={hi(e.idx, e.color)} strokeWidth={sw(e.idx)} />
                <rect x={e.x} y="26" width="190" height="34" rx="14" fill={e.color} />
                <rect x={e.x} y="48" width="190" height="12" fill={e.color} />
                <text x={e.x + 95} y="47" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{e.scope}</text>
                <rect x={e.x + 58} y="76" width="74" height="54" rx="10" fill="#FFFFFF" stroke={e.color} strokeWidth="2.2" />
                <path d={`M${e.x + 81} 98 V90 C${e.x + 81} 82 ${e.x + 109} 82 ${e.x + 109} 90 V98`} stroke={e.color} strokeWidth="2.6" />
                <rect x={e.x + 76} y="98" width="38" height="22" rx="4" fill={e.color} />
                <text x={e.x + 95} y="154" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="900">{e.tech}</text>
                <foreignObject x={e.x + 14} y="164" width="162" height="56">
                  <div className="text-[10.2px] text-slate-600 font-semibold text-center leading-snug">{e.use}</div>
                </foreignObject>
                <rect x={e.x + 24} y="232" width="142" height="24" rx="12" fill="#162436" />
                <text x={e.x + 95} y="247.5" textAnchor="middle" fill="#5EEAD4" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">{e.state}</text>
              </g>
              {i < 3 && (
                <path id={`enc-p-${i}`} className={activeStep === i + 1 ? 'scene-draw-path' : ''} d={`M${e.x + 192} 150 H${e.x + 208}`} stroke={e.color} strokeWidth="2.8" />
              )}
            </React.Fragment>
          ))}
        </svg>
      )}

      {/* ===================== 2.5-allowlist-decommissioning ===================== */}
      {concept.id === '2.5-allowlist-decommissioning' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Allow vs Deny */}
          <g onClick={() => onSelectStep(0)} className={pop(0)} opacity={dim(0)}>
            <rect x="20" y="18" width="402" height="122" rx="13" fill="#FFFBEB" stroke={hi(0, '#D97706')} strokeWidth={sw(0)} />
            <text x="38" y="42" fill="#92400E" fontSize="11" fontWeight="800">1. ALLOW LIST vs. DENY LIST</text>
            <rect x="38" y="54" width="176" height="70" rx="9" fill="#0E8A86" />
            <text x="126" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">ALLOW LIST</text>
            <text x="126" y="96" textAnchor="middle" fill="#CCFBF1" fontSize="9.4">Default-Deny · Blocks</text>
            <text x="126" y="111" textAnchor="middle" fill="#CCFBF1" fontSize="9.4">Unknown Zero-Days</text>
            <rect x="228" y="54" width="176" height="70" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
            <text x="316" y="78" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">DENY LIST (AV)</text>
            <text x="316" y="96" textAnchor="middle" fill="#475569" fontSize="9.4">Default-Allow · Blocks</text>
            <text x="316" y="111" textAnchor="middle" fill="#475569" fontSize="9.4">Known Bad Signatures</text>
          </g>

          {/* Step 1: 4 Windows App Control Rules */}
          <g onClick={() => onSelectStep(1)} className={pop(1)} opacity={dim(1)}>
            <rect x="20" y="156" width="402" height="126" rx="13" fill="#EFF6FF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <text x="38" y="180" fill="#1E40AF" fontSize="11" fontWeight="800">2. FOUR WINDOWS APP CONTROL RULES</text>
            {[
              { x: 38, y: 194, t: '1. File Hash', s: 'Exact binary digest' },
              { x: 226, y: 194, t: '2. Digital Cert', s: 'Survives vendor patches!' },
              { x: 38, y: 238, t: '3. Directory Path', s: 'Approved install folder' },
              { x: 226, y: 238, t: '4. Network Zone', s: 'Intranet / trusted zone' },
            ].map((r) => (
              <g key={r.t}>
                <rect x={r.x} y={r.y} width="178" height="36" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
                <text x={r.x + 89} y={r.y + 16} textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">{r.t}</text>
                <text x={r.x + 89} y={r.y + 30} textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="600">{r.s}</text>
              </g>
            ))}
          </g>

          {/* Step 2: EOL/EOSL Decommissioning */}
          <g onClick={() => onSelectStep(2)} className={pop(2)} opacity={dim(2)}>
            <rect x="440" y="18" width="400" height="106" rx="13" fill="#162436" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <text x="458" y="44" fill="#FDBA74" fontSize="11" fontWeight="800">3. DECOMMISSIONING EOSL ASSETS</text>
            <text x="458" y="72" fill="#FFFFFF" fontSize="11" fontWeight="700">Retire unsupported hardware &amp; OSes permanently</text>
            <text x="458" y="96" fill="#CBD5E1" fontSize="10">Eliminates unpatchable attack surface from production LANs</text>
          </g>

          {/* Step 3: Sanitization Branch (Wipe vs Physical Destruction) */}
          <path id="san-p" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M640 126 V154" stroke="#E11D48" strokeWidth="3" />
          <g onClick={() => onSelectStep(3)} className={pop(3)} opacity={dim(3)}>
            <rect x="440" y="156" width="400" height="126" rx="13" fill="#FFFFFF" stroke={hi(3, '#E11D48')} strokeWidth={sw(3)} />
            <text x="458" y="180" fill="#9F1239" fontSize="11" fontWeight="800">4. SANITIZATION: REUSE vs. RETIREMENT</text>
            <rect x="458" y="196" width="176" height="72" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="546" y="220" textAnchor="middle" fill="#115E59" fontSize="10.5" fontWeight="800">INTERNAL REUSE</text>
            <text x="546" y="240" textAnchor="middle" fill="#0F766E" fontSize="9.8" fontWeight="700">Secure Wipe / Format</text>
            <text x="546" y="256" textAnchor="middle" fill="#475569" fontSize="9">Clears prior user data</text>

            <rect x="648" y="196" width="176" height="72" rx="10" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.8" />
            <text x="736" y="220" textAnchor="middle" fill="#9F1239" fontSize="10.5" fontWeight="800">SENSITIVE RETIRE</text>
            <text x="736" y="240" textAnchor="middle" fill="#BE123C" fontSize="9.8" fontWeight="700">Physical Destruction</text>
            <text x="736" y="256" textAnchor="middle" fill="#881337" fontSize="9">Shred · Crush · Incinerate</text>
          </g>
        </svg>
      )}
    </div>
  );
};

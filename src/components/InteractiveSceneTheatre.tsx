import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../data/types';
import { Domain1Theatre } from './theatres/Domain1Theatre';
import { Domain2Theatre } from './theatres/Domain2Theatre';
import { Domain3Theatre } from './theatres/Domain3Theatre';
import { Domain4ATheatre } from './theatres/Domain4ATheatre';
import { Domain4BTheatre } from './theatres/Domain4BTheatre';
import { Domain5ATheatre } from './theatres/Domain5ATheatre';
import { Domain5BTheatre } from './theatres/Domain5BTheatre';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

interface InteractiveSceneTheatreProps {
  objectiveCode?: string;
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

/**
 * Rich, bespoke, handcrafted interactive SVG + Nano Banana visual theatres
 * for EVERY Objective 4.4 concept. Zero generic text-card grids.
 * All step transitions play cleanly on user click / step selection (no auto-stepping).
 */
export const InteractiveSceneTheatre: React.FC<InteractiveSceneTheatreProps> = ({
  objectiveCode = '4.4',
  concept,
  activeStep,
  onSelectStep,
  replayNonce,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  // User-triggered crisp one-shot GSAP choreography whenever step changes or user hits Replay
  useGSAP(
    () => {
      if (objectiveCode !== '4.4') return;
      gsap.fromTo(
        '.scene-draw-path',
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.7, ease: 'power2.out', stagger: 0.08 },
      );

      gsap.fromTo(
        '.scene-pop-node',
        { scale: 0.92, opacity: 0.65, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
      );

      // Move active packet cleanly along its designated path once (calm, user-paced—no distracting loops)
      const activePaths = stageRef.current?.querySelectorAll<SVGElement>('[data-packet-path]');
      activePaths?.forEach((el) => {
        const pathSel = el.getAttribute('data-packet-path');
        if (!pathSel) return;
        const targetPath = stageRef.current?.querySelector(pathSel);
        if (!targetPath) return;
        gsap.fromTo(
          el,
          { opacity: 1 },
          {
            duration: 1.1,
            ease: 'power2.inOut',
            motionPath: { path: pathSel, align: pathSel, alignOrigin: [0.5, 0.5] },
          },
        );
      });
    },
    { scope: stageRef, dependencies: [objectiveCode, concept.id, activeStep, replayNonce] },
  );

  // Dispatch non-4.4 objectives to their dedicated Domain Bespoke Illustrated Theatres
  const theatreProps = { concept, activeStep, onSelectStep, replayNonce };
  if (objectiveCode.startsWith('1.')) return <Domain1Theatre {...theatreProps} />;
  if (objectiveCode.startsWith('2.')) return <Domain2Theatre {...theatreProps} />;
  if (objectiveCode.startsWith('3.')) return <Domain3Theatre {...theatreProps} />;
  if (['4.1', '4.2', '4.3', '4.5'].includes(objectiveCode)) return <Domain4ATheatre {...theatreProps} />;
  if (['4.6', '4.7', '4.8', '4.9'].includes(objectiveCode)) return <Domain4BTheatre {...theatreProps} />;
  if (['5.1', '5.2', '5.3'].includes(objectiveCode)) return <Domain5ATheatre {...theatreProps} />;
  if (['5.4', '5.5', '5.6'].includes(objectiveCode)) return <Domain5BTheatre {...theatreProps} />;

  const dim = (stepIdx: number) => (activeStep === stepIdx ? 1 : 0.48);
  const strokeHi = (stepIdx: number, color: string) => (activeStep === stepIdx ? color : '#CBD5E1');
  const strokeW = (stepIdx: number) => (activeStep === stepIdx ? 2.8 : 1.5);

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
          SCENE 1: ENDPOINTS & COMPLIANCE CHECKS (Agent-Based vs. Agentless)
         ==================================================================== */}
      {concept.id === 'endpoints' && (
        <svg viewBox="0 0 860 315" className="w-full h-auto block select-none" fill="none">
          {/* Top-Left Illustrated Scene: Step 0 — Agent-Based 24/7 */}
          <g
            onClick={() => onSelectStep(0)}
            className={`cursor-pointer transition-opacity duration-300 ${activeStep === 0 ? 'scene-pop-node' : ''}`}
            opacity={dim(0)}
          >
            <rect x="20" y="16" width="398" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="16" width="398" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="34" width="398" height="12" fill="#1E64B5" />
            <text x="36" y="36" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
              1. AGENT-BASED COMPLIANCE (24/7 ALWAYS ON)
            </text>

            {/* Illustrated Managed Laptop + Installed Blue Shield Agent */}
            <g transform="translate(46, 68)">
              <rect x="6" y="8" width="84" height="54" rx="5" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="2.4" />
              <rect x="13" y="15" width="70" height="40" rx="2" fill="#FFFFFF" />
              <path d="M22 28H52M22 36H44M22 44H58" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M0 66H96L90 76H6L0 66Z" fill="#60A5FA" stroke="#1E40AF" strokeWidth="2.2" strokeLinejoin="round" />
              {/* Installed Shield Agent */}
              <path d="M84 26L104 33V50C104 62 96 70 84 74C72 70 64 62 64 50V33L84 26Z" fill="#1E64B5" stroke="#0F172A" strokeWidth="2" />
              <path d="M76 50L82 56L93 43" stroke="#5EEAD4" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="48" y="96" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="700">Installed Agent</text>
            </g>

            {/* Continuous Telemetry Stream Arrow -> Compliance Server */}
            <path
              id="ep-agent-path"
              className={activeStep === 0 ? 'scene-draw-path' : ''}
              d="M164 114 H276"
              stroke="#1E64B5"
              strokeWidth="3"
              strokeDasharray={activeStep === 0 ? undefined : '5 4'}
            />
            <polygon points="282,114 272,108 272,120" fill="#1E64B5" />
            <rect x="184" y="90" width="76" height="18" rx="9" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="222" y="102" textAnchor="middle" fill="#1E40AF" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              24/7 HEARTBEAT
            </text>
            {activeStep === 0 && (
              <circle data-packet-path="#ep-agent-path" r="6" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2" />
            )}

            {/* Compliance Server Rack */}
            <g transform="translate(292, 66)">
              <rect x="0" y="0" width="96" height="86" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
              <rect x="12" y="12" width="72" height="16" rx="4" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.5" />
              <circle cx="22" cy="20" r="3.2" fill="#10B981" />
              <text x="32" y="23" fill="#0F172A" fontSize="8.5" fontWeight="700">OS Patches</text>
              <rect x="12" y="34" width="72" height="16" rx="4" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.5" />
              <circle cx="22" cy="42" r="3.2" fill="#10B981" />
              <text x="32" y="45" fill="#0F172A" fontSize="8.5" fontWeight="700">EDR Active</text>
              <rect x="12" y="56" width="72" height="18" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.3" />
              <text x="48" y="68" textAnchor="middle" fill="#92400E" fontSize="8.2" fontWeight="800">Needs Upkeep</text>
            </g>
          </g>

          {/* Top-Right Illustrated Scene: Step 1 — Agentless Dissolvable VPN Check */}
          <g
            onClick={() => onSelectStep(1)}
            className={`cursor-pointer transition-opacity duration-300 ${activeStep === 1 ? 'scene-pop-node' : ''}`}
            opacity={dim(1)}
          >
            <rect x="442" y="16" width="398" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="442" y="16" width="398" height="30" rx="14" fill="#0E8A86" />
            <rect x="442" y="34" width="398" height="12" fill="#0E8A86" />
            <text x="458" y="36" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
              2. AGENTLESS CHECK (ON-DEMAND IN RAM)
            </text>

            {/* Roaming Laptop + Ephemeral RAM Chip */}
            <g transform="translate(466, 68)">
              <rect x="6" y="8" width="84" height="54" rx="5" fill="#CCFBF1" stroke="#0F5C5A" strokeWidth="2.4" />
              <rect x="13" y="15" width="70" height="40" rx="2" fill="#FFFFFF" />
              {/* RAM Chip executing temporary check */}
              <rect x="27" y="21" width="42" height="28" rx="4" fill="#0E8A86" stroke="#0F172A" strokeWidth="1.6" />
              <text x="48" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">RAM</text>
              <path d="M0 66H96L90 76H6L0 66Z" fill="#2DD4BF" stroke="#0F5C5A" strokeWidth="2.2" strokeLinejoin="round" />
              <text x="48" y="96" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="700">Zero Permanent App</text>
            </g>

            {/* VPN Tunnel Arrow */}
            <path
              id="ep-vpn-path"
              className={activeStep === 1 ? 'scene-draw-path' : ''}
              d="M578 114 H690"
              stroke="#0E8A86"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            <polygon points="696,114 686,108 686,120" fill="#0E8A86" />
            <rect x="594" y="88" width="84" height="18" rx="9" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.2" />
            <text x="636" y="100" textAnchor="middle" fill="#0F5C5A" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              VPN LOGIN SCAN
            </text>
            {activeStep === 1 && (
              <circle data-packet-path="#ep-vpn-path" r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
            )}

            {/* VPN Concentrator + Self-Remove Result */}
            <g transform="translate(706, 66)">
              <rect x="0" y="0" width="112" height="86" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
              <text x="56" y="20" textAnchor="middle" fill="#0F5C5A" fontSize="9.5" fontWeight="800">VPN CONCENTRATOR</text>
              <rect x="12" y="28" width="88" height="20" rx="5" fill="#D1FAE5" stroke="#10B981" strokeWidth="1.4" />
              <text x="56" y="41" textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="800">1. Verify Posture ✓</text>
              <rect x="12" y="54" width="88" height="20" rx="5" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="1.3" strokeDasharray="3 2" />
              <text x="56" y="67" textAnchor="middle" fill="#0F5C5A" fontSize="8.6" fontWeight="700">2. Auto-Remove</text>
            </g>
          </g>

          {/* Bottom-Left Illustrated Scene: Step 2 — Continuous Roaming Fleet */}
          <g
            onClick={() => onSelectStep(2)}
            className={`cursor-pointer transition-opacity duration-300 ${activeStep === 2 ? 'scene-pop-node' : ''}`}
            opacity={dim(2)}
          >
            <rect x="20" y="202" width="398" height="98" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#2563EB')} strokeWidth={strokeW(2)} />
            <text x="36" y="224" fill="#1E40AF" fontSize="11" fontWeight="800">3. CONTINUOUS ROAMING FLEET SCANNING</text>
            {/* Mobile + Tablet + Laptop silhouettes flowing to Central DB */}
            <g transform="translate(38, 236)">
              <rect x="0" y="6" width="24" height="38" rx="4" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
              <circle cx="12" cy="39" r="1.8" fill="#1E64B5" />
              <rect x="34" y="2" width="40" height="44" rx="4" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
              <rect x="84" y="10" width="48" height="30" rx="3" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
              <path d="M80 42H136" stroke="#1E64B5" strokeWidth="3" strokeLinecap="round" />
            </g>
            <path id="ep-roam-path" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M186 258 H274" stroke="#2563EB" strokeWidth="2.8" />
            <polygon points="280,258 270,252 270,264" fill="#2563EB" />
            {activeStep === 2 && <circle data-packet-path="#ep-roam-path" r="5.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.8" />}
            <g transform="translate(288, 234)">
              <rect x="0" y="0" width="114" height="50" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
              <text x="57" y="19" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800">CENTRAL ASSET DB</text>
              <text x="57" y="36" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">OS · Drivers · Apps · Logs</text>
            </g>
          </g>

          {/* Bottom-Right Illustrated Scene: Step 3 — AV & Anti-Malware Shield */}
          <g
            onClick={() => onSelectStep(3)}
            className={`cursor-pointer transition-opacity duration-300 ${activeStep === 3 ? 'scene-pop-node' : ''}`}
            opacity={dim(3)}
          >
            <rect x="442" y="202" width="398" height="98" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="458" y="224" fill="#6B21A8" fontSize="11" fontWeight="800">4. ANTIVIRUS / ANTI-MALWARE (INTERCHANGEABLE)</text>
            {/* Malware threat pills hitting a purple/blue OS Shield */}
            <g transform="translate(458, 236)">
              {[
                { label: 'Trojans', y: 0 },
                { label: 'Ransomware', y: 19 },
                { label: 'Fileless', y: 38 },
              ].map((t) => (
                <g key={t.label} transform={`translate(0, ${t.y})`}>
                  <rect x="0" y="0" width="76" height="15" rx="7.5" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.2" />
                  <text x="38" y="10.5" textAnchor="middle" fill="#991B1B" fontSize="8.5" fontWeight="800">{t.label}</text>
                </g>
              ))}
              <path d="M84 26 H142" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
              <polygon points="148,26 139,21 139,31" fill="#EF4444" />
              {/* Blocking Shield */}
              <path d="M174 2L198 10V26C198 39 188 47 174 52C160 47 150 39 150 26V10L174 2Z" fill="#7D3FA0" stroke="#4C1D95" strokeWidth="2" />
              <path d="M166 27L172 33L184 20" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="278" y="22" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Built Into Modern OS</text>
              <text x="278" y="38" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="600">Detects Viruses, Worms, Spyware</text>
            </g>
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 2: NETWORK DEVICES — SNMP (161/162) & NETFLOW / SPAN / TAP
         ==================================================================== */}
      {concept.id === 'network-devices' && (
        <svg viewBox="0 0 860 315" className="w-full h-auto block select-none" fill="none">
          {/* TOP LANE: SNMP MIB/OID + Polling UDP 161 vs Trap UDP 162 */}
          <rect x="20" y="14" width="820" height="142" rx="14" fill="#FFFFFF" stroke={activeStep <= 1 ? '#1E64B5' : '#CBD5E1'} strokeWidth={activeStep <= 1 ? 2.4 : 1.5} />
          <text x="36" y="34" fill="#1E40AF" fontSize="11" fontWeight="800">LANE A — SNMP: LOW-LEVEL DEVICE METRICS (MIB / OID · UDP 161 POLL vs. UDP 162 TRAP)</text>

          {/* Left: Switch + MIB/OID Table (Step 0) */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer" opacity={activeStep <= 1 ? 1 : 0.45}>
            <rect x="38" y="48" width="218" height="92" rx="10" fill="#EFF6FF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            {/* Switch Graphic */}
            <rect x="52" y="58" width="88" height="26" rx="5" fill="#1E64B5" stroke="#0F172A" strokeWidth="1.6" />
            {[0, 1, 2, 3, 4].map((p) => (
              <rect key={p} x={60 + p * 15} y="66" width="9" height="10" rx="1.5" fill="#93C5FD" />
            ))}
            <text x="150" y="75" fill="#1E3A8A" fontSize="10" fontWeight="800">SNMP Agent</text>
            {/* MIB / OID mini table */}
            <rect x="52" y="92" width="190" height="38" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
            <text x="60" y="106" fill="#0F172A" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">MIB OID .1.3.6.1.2.1</text>
            <text x="60" y="121" fill="#475569" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Bytes · Packets · CRC Errors</text>
          </g>

          {/* Center Bidirectional Pipes: Polling UDP 161 (top) & Proactive Trap UDP 162 (bottom) (Step 1) */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={activeStep <= 1 ? 1 : 0.45}>
            {/* Poll UDP 161 (Manager -> Device) */}
            <path id="snmp-poll-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M604 74 H268" stroke="#1E64B5" strokeWidth="2.8" />
            <polygon points="262,74 272,68 272,80" fill="#1E64B5" />
            <rect x="348" y="50" width="174" height="20" rx="10" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="435" y="63.5" textAnchor="middle" fill="#1E40AF" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              POLL · UDP 161 (Every 5–10m)
            </text>

            {/* Proactive Trap UDP 162 (Device -> Manager) */}
            <path id="snmp-trap-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M266 116 H600" stroke="#DC2626" strokeWidth="3.2" />
            <polygon points="608,116 597,110 597,122" fill="#DC2626" />
            <rect x="334" y="122" width="204" height="20" rx="10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.4" />
            <text x="436" y="135.5" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              PROACTIVE TRAP · UDP 162 (CRC +5!)
            </text>

            {activeStep === 1 && (
              <>
                <circle data-packet-path="#snmp-poll-path" r="5.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.8" />
                <circle data-packet-path="#snmp-trap-path" r="6.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
              </>
            )}
          </g>

          {/* Right: Network Management Station */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={activeStep <= 1 ? 1 : 0.45}>
            <rect x="614" y="48" width="206" height="92" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <text x="717" y="68" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">MANAGEMENT STATION</text>
            {/* Trend sparkline */}
            <rect x="630" y="78" width="174" height="48" rx="6" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.3" />
            <path d="M640 116 L668 106 L696 110 L724 94 L752 99 L788 86" stroke="#1E64B5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="788" cy="86" r="4" fill="#EF4444" />
            <text x="717" y="122" textAnchor="middle" fill="#64748B" fontSize="8.2" fontWeight="700">Graphs + SMS / Email Alerts</text>
          </g>

          {/* BOTTOM LANE: NETFLOW (SPAN / Physical TAP -> Probe -> Collector Top-10) */}
          <rect x="20" y="168" width="820" height="134" rx="14" fill="#FFFFFF" stroke={activeStep >= 2 ? '#0E8A86' : '#CBD5E1'} strokeWidth={activeStep >= 2 ? 2.4 : 1.5} />
          <text x="36" y="188" fill="#0F5C5A" fontSize="11" fontWeight="800">LANE B — NETFLOW: FULL APPLICATION TRAFFIC FLOWS (SPAN / PHYSICAL TAP → PROBE → COLLECTOR)</text>

          {/* Step 2: Live Wire + SPAN / Physical TAP -> NetFlow Probe */}
          <g onClick={() => onSelectStep(2)} className="cursor-pointer" opacity={activeStep >= 2 ? 1 : 0.45}>
            <rect x="38" y="202" width="186" height="84" rx="10" fill="#F0FDFA" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="131" y="222" textAnchor="middle" fill="#0F5C5A" fontSize="10.5" fontWeight="800">SPAN / PHYSICAL TAP</text>
            <path d="M54 246 H208" stroke="#0F172A" strokeWidth="3.5" />
            <rect x="104" y="234" width="54" height="24" rx="5" fill="#0E8A86" />
            <text x="131" y="249" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">MIRROR</text>
            <text x="131" y="276" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">Passive Copy of Wire Traffic</text>

            <path id="nf-probe-path" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M226 244 H322" stroke="#0E8A86" strokeWidth="3" />
            <polygon points="328,244 318,238 318,250" fill="#0E8A86" />
            {activeStep === 2 && <circle data-packet-path="#nf-probe-path" r="6" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />}

            <rect x="332" y="206" width="166" height="76" rx="10" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="2" />
            <text x="415" y="232" textAnchor="middle" fill="#0F5C5A" fontSize="11" fontWeight="800">NETFLOW PROBE</text>
            <text x="415" y="250" textAnchor="middle" fill="#134E4A" fontSize="8.8" fontWeight="600">Embedded in Switch</text>
            <text x="415" y="264" textAnchor="middle" fill="#134E4A" fontSize="8.8" fontWeight="600">or External Hardware</text>
          </g>

          {/* Step 3: Probe -> Collector Top-10 Talkers */}
          <g onClick={() => onSelectStep(3)} className="cursor-pointer" opacity={activeStep >= 2 ? 1 : 0.45}>
            <path id="nf-collect-path" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M500 244 H582" stroke="#0E8A86" strokeWidth="3" />
            <polygon points="588,244 578,238 578,250" fill="#0E8A86" />
            {activeStep === 3 && <circle data-packet-path="#nf-collect-path" r="6" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2" />}

            <rect x="594" y="200" width="226" height="88" rx="10" fill="#F0FDFA" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <text x="707" y="218" textAnchor="middle" fill="#0F5C5A" fontSize="10.5" fontWeight="800">NETFLOW COLLECTOR (TOP 10)</text>
            {/* Visual Top-10 Talker Horizontal Bars */}
            {[
              { label: '10.0.4.22 → Ext', w: 120, color: '#EF4444', y: 228 },
              { label: 'db01.corp → app', w: 86, color: '#0E8A86', y: 247 },
              { label: 'vpn-gw → files', w: 58, color: '#3B82F6', y: 266 },
            ].map((bar) => (
              <g key={bar.label} transform={`translate(608, ${bar.y})`}>
                <text x="0" y="10" fill="#334155" fontSize="8.2" fontWeight="700" fontFamily="JetBrains Mono, monospace">{bar.label}</text>
                <rect x="86" y="2" width={bar.w} height="9" rx="4.5" fill={bar.color} />
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 3: CLOUD SERVICES, DLP (3 LAYERS) & CIS BENCHMARKS
         ==================================================================== */}
      {concept.id === 'cloud-services' && (
        <svg viewBox="0 0 860 315" className="w-full h-auto block select-none" fill="none">
          {/* Left: Sensitive Data Attempting Exfiltration */}
          <g transform="translate(24, 24)">
            <rect x="0" y="0" width="166" height="268" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
            <text x="83" y="26" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">SENSITIVE DATA</text>
            <text x="83" y="42" textAnchor="middle" fill="#64748B" fontSize="9">Outbound Attempt</text>
            {[
              { label: 'SSN Records', sub: '123-45-6789', y: 62 },
              { label: 'Medical PHI', sub: 'Patient Charts', y: 126 },
              { label: 'Credit Cards', sub: 'PCI PAN Data', y: 190 },
            ].map((d) => (
              <g key={d.label} transform={`translate(16, ${d.y})`}>
                <rect x="0" y="0" width="134" height="48" rx="9" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.6" />
                <text x="67" y="21" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">{d.label}</text>
                <text x="67" y="37" textAnchor="middle" fill="#B91C1C" fontSize="8.8" fontFamily="JetBrains Mono, monospace">{d.sub}</text>
              </g>
            ))}
          </g>

          {/* Center: 3 Interactive DLP Laser Shields (Steps 0, 1, 2) */}
          {[
            { idx: 0, y: 24, title: '1. CLOUD DLP', sub: 'Monitors SaaS, Buckets & Cloud Sharing', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 1, y: 118, title: '2. NETWORK DLP APPLIANCE', sub: 'Inspects Live Outbound Perimeter Traffic', color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 2, y: 212, title: '3. ENDPOINT DLP SOFTWARE', sub: 'Blocks USB Copies & Local App Uploads', color: '#7D3FA0', bg: '#FAF5FF' },
          ].map((layer) => (
            <g
              key={layer.idx}
              onClick={() => onSelectStep(layer.idx)}
              className={`cursor-pointer transition-opacity duration-300 ${activeStep === layer.idx ? 'scene-pop-node' : ''}`}
              opacity={dim(layer.idx)}
            >
              <path
                id={`dlp-path-${layer.idx}`}
                className={activeStep === layer.idx ? 'scene-draw-path' : ''}
                d={`M194 ${layer.y + 40} H258`}
                stroke="#EF4444"
                strokeWidth="2.8"
                strokeDasharray="5 3"
              />
              {activeStep === layer.idx && (
                <circle data-packet-path={`#dlp-path-${layer.idx}`} r="5.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />
              )}
              {/* Laser Shield Barrier */}
              <rect x="262" y={layer.y} width="14" height="80" rx="7" fill={layer.color} />
              <rect x="284" y={layer.y} width="290" height="80" rx="12" fill={layer.bg} stroke={strokeHi(layer.idx, layer.color)} strokeWidth={strokeW(layer.idx)} />
              <text x="302" y={layer.y + 30} fill={layer.color} fontSize="12" fontWeight="800">{layer.title}</text>
              <text x="302" y={layer.y + 50} fill="#334155" fontSize="10.2" fontWeight="600">{layer.sub}</text>
              <rect x="488" y={layer.y + 24} width="72" height="24" rx="12" fill="#DC2626" />
              <text x="524" y={layer.y + 39.5} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">BLOCKED ✕</text>
            </g>
          ))}

          {/* Right: Step 3 — CIS Benchmarks Mobile & Cloud Hardening Visual */}
          <g
            onClick={() => onSelectStep(3)}
            className={`cursor-pointer transition-opacity duration-300 ${activeStep === 3 ? 'scene-pop-node' : ''}`}
            opacity={dim(3)}
          >
            <rect x="602" y="24" width="234" height="268" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <rect x="602" y="24" width="234" height="36" rx="14" fill="#0E8A86" />
            <rect x="602" y="46" width="234" height="14" fill="#0E8A86" />
            <text x="719" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">4. CIS BENCHMARKS</text>
            <text x="719" y="76" textAnchor="middle" fill="#0F5C5A" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">cissecurity.org</text>

            {/* Illustrated Hardened Smartphone Mockup */}
            <rect x="646" y="88" width="146" height="186" rx="18" fill="#1B2A3E" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="656" y="102" width="126" height="156" rx="10" fill="#F8FAFC" />
            <rect x="700" y="93" width="38" height="4" rx="2" fill="#475569" />
            {[
              { label: 'No Screenshots', y: 114 },
              { label: 'No Screen Record', y: 146 },
              { label: 'Block Lock Calls', y: 178 },
              { label: 'Encrypted Backups', y: 210 },
            ].map((rule) => (
              <g key={rule.label} transform={`translate(664, ${rule.y})`}>
                <rect x="0" y="0" width="110" height="24" rx="6" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.2" />
                <text x="55" y="15.5" textAnchor="middle" fill="#0F5C5A" fontSize="9" fontWeight="800">✓ {rule.label}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 4: SERVERS, APPS & VULNERABILITY SCANNERS (Dual Radar View)
         ==================================================================== */}
      {concept.id === 'servers-apps' && (
        <svg viewBox="0 0 860 315" className="w-full h-auto block select-none" fill="none">
          {/* Left: External Attacker-View Scanner (Step 1) */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={activeStep === 1 || activeStep === 0 ? 1 : 0.45}>
            <rect x="20" y="24" width="210" height="154" rx="14" fill="#FFF7ED" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <text x="125" y="48" textAnchor="middle" fill="#C2410C" fontSize="11" fontWeight="800">EXTERNAL SCANNER</text>
            <text x="125" y="64" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="600">Attacker Perimeter View</text>
            <circle cx="125" cy="120" r="36" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2" />
            <circle cx="125" cy="120" r="22" fill="none" stroke="#F97316" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="125" cy="120" r="7" fill="#DF6B27" />
            <path d="M125 120 L150 95" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
            <path id="vs-ext-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M232 106 H328" stroke="#DF6B27" strokeWidth="3" strokeDasharray="6 4" />
            <polygon points="335,106 325,100 325,112" fill="#DF6B27" />
            {activeStep === 1 && <circle data-packet-path="#vs-ext-path" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />}
          </g>

          {/* Center: Enterprise Server Rack (Step 0 — Minimally Invasive) */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer" opacity={activeStep === 0 || activeStep === 1 ? 1 : 0.55}>
            <rect x="338" y="20" width="184" height="162" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <text x="430" y="42" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">ENTERPRISE SERVERS</text>
            <text x="430" y="56" textAnchor="middle" fill="#1E64B5" fontSize="9" fontWeight="700">Port &amp; IP-Range Discovery</text>
            {[0, 1, 2].map((u) => (
              <g key={u} transform={`translate(362, ${68 + u * 30})`}>
                <rect x="0" y="0" width="136" height="23" rx="5" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
                <circle cx="14" cy="11.5" r="3.5" fill={u === 1 ? '#EF4444' : '#10B981'} />
                <text x="26" y="14.5" fill="#1E293B" fontSize="8.8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {u === 0 ? 'WEB:443  OK' : u === 1 ? 'UNIX EOL CRIT!' : 'DB:5432  MED'}
                </text>
              </g>
            ))}
            <rect x="368" y="160" width="124" height="16" rx="8" fill="#DBEAFE" />
            <text x="430" y="171" textAnchor="middle" fill="#1E40AF" fontSize="8.3" fontWeight="800">NO ACTIVE EXPLOITS</text>
          </g>

          {/* Right: Internal Scanner (Step 1) */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={activeStep === 1 || activeStep === 0 ? 1 : 0.45}>
            <rect x="630" y="24" width="210" height="154" rx="14" fill="#EFF6FF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <text x="735" y="48" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="800">INTERNAL SCANNER</text>
            <text x="735" y="64" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="600">Deep Inside Coverage</text>
            <circle cx="735" cy="120" r="36" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
            <circle cx="735" cy="120" r="22" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="735" cy="120" r="7" fill="#1E64B5" />
            <path d="M735 120 L710 95" stroke="#1E40AF" strokeWidth="2.5" strokeLinecap="round" />
            <path id="vs-int-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M628 106 H532" stroke="#1E64B5" strokeWidth="3" strokeDasharray="6 4" />
            <polygon points="525,106 535,100 535,112" fill="#1E64B5" />
            {activeStep === 1 && <circle data-packet-path="#vs-int-path" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />}
          </g>

          {/* Bottom-Left: Step 2 — Severity Ranking & Human Verification */}
          <g onClick={() => onSelectStep(2)} className="cursor-pointer" opacity={dim(2)}>
            <rect x="20" y="196" width="460" height="104" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#DC2626')} strokeWidth={strokeW(2)} />
            <text x="38" y="218" fill="#0F172A" fontSize="11" fontWeight="800">3. SEVERITY RANKING &amp; HUMAN VERIFICATION</text>
            {[
              { label: 'CRITICAL', desc: 'Weak RNG -> Shell', bg: '#FEE2E2', border: '#EF4444', tx: '#991B1B', x: 38 },
              { label: 'HIGH/MIX', desc: 'EOL Unix OS', bg: '#FFEDD5', border: '#F97316', tx: '#9A3412', x: 152 },
              { label: 'MEDIUM', desc: 'TLS Cipher', bg: '#FEF3C7', border: '#F59E0B', tx: '#92400E', x: 266 },
              { label: 'LOW/INFO', desc: 'Banner Info', bg: '#E0F2FE', border: '#0EA5E9', tx: '#075985', x: 374 },
            ].map((s) => (
              <g key={s.label} transform={`translate(${s.x}, 230)`}>
                <rect x="0" y="0" width="98" height="54" rx="8" fill={s.bg} stroke={s.border} strokeWidth="1.5" />
                <text x="49" y="22" textAnchor="middle" fill={s.tx} fontSize="9.5" fontWeight="800">{s.label}</text>
                <text x="49" y="40" textAnchor="middle" fill="#334155" fontSize="8.2" fontWeight="600">{s.desc}</text>
              </g>
            ))}
          </g>

          {/* Bottom-Right: Step 3 — Availability & Vendor Advisories */}
          <g onClick={() => onSelectStep(3)} className="cursor-pointer" opacity={dim(3)}>
            <rect x="500" y="196" width="340" height="104" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <text x="518" y="218" fill="#0F5C5A" fontSize="11" fontWeight="800">4. UPTIME, BACKUPS &amp; VENDOR CHANNELS</text>
            <rect x="518" y="232" width="144" height="52" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.5" />
            <text x="590" y="253" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="800">99.99% Uptime</text>
            <text x="590" y="270" textAnchor="middle" fill="#475569" fontSize="8.5">Services + Backups OK</text>
            <rect x="676" y="232" width="146" height="52" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.5" />
            <text x="749" y="253" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="800">Vendor Advisories</text>
            <text x="749" y="270" textAnchor="middle" fill="#475569" fontSize="8.5">Instant Software Match</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 5: LOG AGGREGATION, NTP & 9-MONTH DWELL TIME (Nano Banana Funnel!)
         ==================================================================== */}
      {concept.id === 'ingestion-ntp' && (
        <div className="p-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-3 bg-white/90 rounded-xl border border-teal-200 p-3">
            <img
              src="/assets/ingestion-funnel.png"
              alt="NTP Ingestion Funnel"
              className="w-[108px] h-[82px] object-contain shrink-0 drop-shadow-sm"
            />
            <div className="flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-100 text-[#0F5C5A] text-[10px] font-mono-tech font-extrabold">
                NTP UDP 123 · SYNCHRONIZED TIMELINE · 2022 IBM DWELL TIME REALITY
              </div>
              <div className="mt-1 text-[13px] font-bold text-[#0F172A]">
                Why Movies Are Wrong: Attackers Hide for an Average of <span className="text-[#DC2626]">~9 Months</span> Before Containment
              </div>
            </div>
          </div>

          <svg viewBox="0 0 840 185" className="w-full h-auto block select-none" fill="none">
            {/* Background timeline track */}
            <rect x="34" y="42" width="772" height="10" rx="5" fill="#E2E8F0" />
            <rect
              x="34"
              y="42"
              width={Math.max(40, (activeStep / 3) * 772)}
              height="10"
              rx="5"
              fill="url(#dwellGrad)"
            />
            <defs>
              <linearGradient id="dwellGrad" x1="34" y1="0" x2="806" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0E8A86" />
                <stop offset="55%" stopColor="#DF6B27" />
                <stop offset="100%" stopColor="#DC2626" />
              </linearGradient>
            </defs>

            {[
              { idx: 0, x: 112, tag: 'DAY 0', title: 'Silent VPN Entry', sub: 'NTP UDP 123 Stamps Log', color: '#0E8A86' },
              { idx: 1, x: 318, tag: 'MONTHS 1–6', title: 'Hidden Dwell Time', sub: '30-Day Logs Overwritten!', color: '#DF6B27' },
              { idx: 2, x: 524, tag: 'MONTH 9 (~277d)', title: 'Anomaly Detected', sub: 'Exfil Spike / Bad Geo', color: '#DC2626' },
              { idx: 3, x: 730, tag: 'ARCHIVE REWIND', title: 'SIEM Forensics', sub: 'Mandated Multi-Yr Retention', color: '#1E64B5' },
            ].map((m) => {
              const active = activeStep === m.idx;
              return (
                <g key={m.idx} onClick={() => onSelectStep(m.idx)} className="cursor-pointer" opacity={activeStep >= m.idx ? 1 : 0.55}>
                  <circle cx={m.x} cy="47" r={active ? 13 : 9} fill="#FFFFFF" stroke={m.color} strokeWidth={active ? 4 : 2.5} />
                  <circle cx={m.x} cy="47" r={active ? 5 : 3.5} fill={m.color} />
                  <rect
                    x={m.x - 92}
                    y="74"
                    width="184"
                    height="96"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={active ? m.color : '#CBD5E1'}
                    strokeWidth={active ? 2.6 : 1.5}
                  />
                  <rect x={m.x - 76} y="86" width="152" height="20" rx="10" fill={active ? m.color : '#F1F5F9'} />
                  <text x={m.x} y="99.5" textAnchor="middle" fill={active ? '#FFFFFF' : '#475569'} fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    {m.tag}
                  </text>
                  <text x={m.x} y="128" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{m.title}</text>
                  <text x={m.x} y="148" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">{m.sub}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* ====================================================================
          SCENE 6: SIEM CROSS-SYSTEM CORRELATION (Nano Banana Neural Brain!)
         ==================================================================== */}
      {concept.id === 'siem-correlation' && (
        <div className="relative p-3">
          <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
            {/* 3 Left Diverse Log Sources */}
            {[
              { idx: 0, y: 20, title: '1. VPN Concentrator', meta: 'jdoe · Remote Vendor IP', color: '#1E64B5', bg: '#EFF6FF' },
              { idx: 1, y: 112, title: '2. Application Server', meta: 'Bulk DB Export Process', color: '#0E8A86', bg: '#F0FDFA' },
              { idx: 2, y: 204, title: '3. Edge Firewall', meta: 'Rule Hit + 40GB Outbound', color: '#DF6B27', bg: '#FFF7ED' },
            ].map((src) => (
              <g key={src.idx} onClick={() => onSelectStep(src.idx)} className="cursor-pointer" opacity={activeStep === src.idx || activeStep === 3 ? 1 : 0.45}>
                <rect x="20" y={src.y} width="224" height="72" rx="12" fill={src.bg} stroke={strokeHi(src.idx, src.color)} strokeWidth={strokeW(src.idx)} />
                <text x="36" y={src.y + 28} fill={src.color} fontSize="12" fontWeight="800">{src.title}</text>
                <text x="36" y={src.y + 49} fill="#334155" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">{src.meta}</text>
                <path
                  id={`siem-src-${src.idx}`}
                  className={activeStep === src.idx || activeStep === 3 ? 'scene-draw-path' : ''}
                  d={`M246 ${src.y + 36} C305 ${src.y + 36}, 315 150, 368 150`}
                  stroke={src.color}
                  strokeWidth="3"
                />
                {(activeStep === src.idx || activeStep === 3) && (
                  <circle data-packet-path={`#siem-src-${src.idx}`} r="6" fill={src.color} stroke="#FFFFFF" strokeWidth="2" />
                )}
              </g>
            ))}

            {/* Center: SIEM Correlation Hub framing Nano Banana Neural Brain */}
            <g onClick={() => onSelectStep(3)} className="cursor-pointer">
              <rect x="372" y="42" width="196" height="216" rx="16" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2.6" />
              <rect x="372" y="42" width="196" height="28" rx="16" fill="#DF6B27" />
              <rect x="372" y="58" width="196" height="12" fill="#DF6B27" />
              <text x="470" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">SIEM CORRELATION HUB</text>
              <image href="/assets/siem-brain.png" x="415" y="84" width="110" height="122" />
              <rect x="394" y="218" width="152" height="24" rx="12" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.4" />
              <text x="470" y="233.5" textAnchor="middle" fill="#C2410C" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                CORRELATE: USER=jdoe
              </text>
            </g>

            {/* Right: Unified Story & Forensics (Step 3) */}
            <g onClick={() => onSelectStep(3)} className="cursor-pointer" opacity={dim(3)}>
              <path id="siem-out-path" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M570 150 H630" stroke="#7D3FA0" strokeWidth="3.2" />
              <polygon points="636,150 626,144 626,156" fill="#7D3FA0" />
              {activeStep === 3 && <circle data-packet-path="#siem-out-path" r="6" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="2" />}
              <rect x="640" y="42" width="200" height="216" rx="16" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
              <text x="740" y="70" textAnchor="middle" fill="#6B21A8" fontSize="11.5" fontWeight="800">4. UNIFIED BREACH STORY</text>
              <rect x="656" y="86" width="168" height="70" rx="10" fill="#FAF5FF" stroke="#C084FC" strokeWidth="1.4" />
              <text x="740" y="108" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Live Posture Dashboard</text>
              <text x="740" y="126" textAnchor="middle" fill="#475569" fontSize="9">VPN → App → Firewall</text>
              <text x="740" y="142" textAnchor="middle" fill="#7D3FA0" fontSize="9" fontWeight="700">Linked in 1 Console</text>
              <rect x="656" y="170" width="168" height="70" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
              <text x="740" y="193" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="800">Historical Forensics</text>
              <text x="740" y="212" textAnchor="middle" fill="#475569" fontSize="9">Multi-Month DB Archive</text>
              <text x="740" y="228" textAnchor="middle" fill="#1E64B5" fontSize="9" fontWeight="700">Traces Pre-Breach Trail</text>
            </g>
          </svg>
        </div>
      )}

      {/* ====================================================================
          SCENE 7: RULE-BASED ANALYSIS & NIST SCAP UNIVERSAL TRANSLATOR
         ==================================================================== */}
      {concept.id === 'rule-based' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Mismatched Multi-Vendor Descriptions */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer" opacity={activeStep === 0 || activeStep === 1 ? 1 : 0.45}>
            <text x="122" y="28" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="800">1. BEFORE SCAP (BABEL)</text>
            {[
              { tool: 'NGFW', tag: '"Alert-X99"', y: 42 },
              { tool: 'IPS Sensor', tag: '"Sig #4081"', y: 120 },
              { tool: 'Vuln Scanner', tag: '"Warn-7B"', y: 198 },
            ].map((v, i) => (
              <g key={v.tool}>
                <rect x="24" y={v.y} width="196" height="64" rx="10" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
                <text x="40" y={v.y + 26} fill="#0F172A" fontSize="11.5" fontWeight="800">{v.tool}</text>
                <rect x="40" y={v.y + 34} width="110" height="20" rx="5" fill="#FEE2E2" />
                <text x="95" y={v.y + 47.5} textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="700" fontFamily="JetBrains Mono, monospace">{v.tag}</text>
                <path
                  id={`scap-in-${i}`}
                  className={activeStep <= 1 ? 'scene-draw-path' : ''}
                  d={`M222 ${v.y + 32} C268 ${v.y + 32}, 275 152, 316 152`}
                  stroke="#DF6B27"
                  strokeWidth="2.6"
                  strokeDasharray="5 3"
                />
                {activeStep === 1 && <circle data-packet-path={`#scap-in-${i}`} r="5.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.6" />}
              </g>
            ))}
          </g>

          {/* Step 1: NIST SCAP Universal Prism */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={dim(1) + 0.35}>
            <polygon
              points="405,54 492,152 405,250 318,152"
              fill="#FFF7ED"
              stroke={strokeHi(1, '#DF6B27')}
              strokeWidth={activeStep === 1 ? 3.5 : 2.2}
            />
            <text x="405" y="138" textAnchor="middle" fill="#C2410C" fontSize="16" fontWeight="900">SCAP</text>
            <text x="405" y="156" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">NIST Common</text>
            <text x="405" y="170" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Language</text>
            <text x="405" y="190" textAnchor="middle" fill="#DF6B27" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">scap.nist.gov</text>
          </g>

          {/* Step 2 & 3: Unified ID -> Mgmt Console -> Auto-Patch Multi-OS Fleet */}
          <g onClick={() => onSelectStep(2)} className="cursor-pointer" opacity={activeStep >= 2 ? 1 : 0.45}>
            <path id="scap-mid-path" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M494 152 H566" stroke="#0E8A86" strokeWidth="3.2" />
            <polygon points="572,152 562,146 562,158" fill="#0E8A86" />
            <rect x="498" y="126" width="66" height="18" rx="9" fill="#0E8A86" />
            <text x="531" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">SAME ID</text>
            {activeStep === 2 && <circle data-packet-path="#scap-mid-path" r="6" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />}

            <rect x="576" y="102" width="118" height="100" rx="12" fill="#F0FDFA" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="635" y="134" textAnchor="middle" fill="#0F5C5A" fontSize="10.5" fontWeight="800">3. PATCH MGMT</text>
            <text x="635" y="152" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="600">Zero Manual</text>
            <text x="635" y="166" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="600">Translation</text>
            <rect x="594" y="176" width="82" height="16" rx="8" fill="#10B981" />
            <text x="635" y="187" textAnchor="middle" fill="#FFFFFF" fontSize="8.2" fontWeight="800">AUTO-PUSH</text>
          </g>

          <g onClick={() => onSelectStep(3)} className="cursor-pointer" opacity={dim(3)}>
            {[
              { os: 'Windows Fleet', y: 46 },
              { os: 'Linux Servers', y: 126 },
              { os: 'macOS Laptops', y: 206 },
            ].map((f, i) => (
              <g key={f.os}>
                <path id={`scap-os-${i}`} className={activeStep === 3 ? 'scene-draw-path' : ''} d={`M696 152 L734 ${f.y + 24}`} stroke="#10B981" strokeWidth="2.6" />
                {activeStep === 3 && <circle data-packet-path={`#scap-os-${i}`} r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.6" />}
                <rect x="736" y={f.y} width="104" height="48" rx="10" fill="#FFFFFF" stroke={strokeHi(3, '#10B981')} strokeWidth={strokeW(3)} />
                <text x="788" y={f.y + 21} textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">{f.os}</text>
                <text x="788" y={f.y + 37} textAnchor="middle" fill="#059669" fontSize="8.8" fontWeight="800">Patched ✓</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 8: ANOMALY DETECTION — FALSE POSITIVES vs. FALSE NEGATIVES TRAP
         ==================================================================== */}
      {concept.id === 'anomaly-detection' && (
        <svg viewBox="0 0 860 315" className="w-full h-auto block select-none" fill="none">
          {/* Top-Left: Step 0 — False Positive (Benign Trips Noisy Alarm) */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer" opacity={dim(0)}>
            <rect x="20" y="16" width="398" height="156" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#F59E0B')} strokeWidth={strokeW(0)} />
            <text x="36" y="38" fill="#B45309" fontSize="11.5" fontWeight="800">1. FALSE POSITIVE (NOISY ALERT FATIGUE)</text>
            {/* Benign green packet hits overly sensitive yellow wall */}
            <rect x="38" y="64" width="98" height="44" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
            <text x="87" y="84" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="800">BENIGN USER</text>
            <text x="87" y="99" textAnchor="middle" fill="#15803D" fontSize="8.5">Normal Login</text>
            <path id="fp-path" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M138 86 H232" stroke="#16A34A" strokeWidth="2.8" />
            {activeStep === 0 && <circle data-packet-path="#fp-path" r="5.5" fill="#16A34A" stroke="#FFFFFF" strokeWidth="1.8" />}
            {/* Sensitive Gate */}
            <rect x="236" y="54" width="14" height="66" rx="6" fill="#F59E0B" />
            <rect x="266" y="60" width="134" height="54" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="333" y="82" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">FALSE ALARM!</text>
            <text x="333" y="100" textAnchor="middle" fill="#B45309" fontSize="8.8">Wastes SOC Time</text>
            <text x="219" y="152" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="600">Base image mentions this, but only HALF the exam story</text>
          </g>

          {/* Top-Right: Step 1 — FALSE NEGATIVE (CRITICAL EXAM TRAP!) */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={dim(1)}>
            <rect x="442" y="16" width="398" height="156" rx="14" fill="#FEF2F2" stroke={strokeHi(1, '#DC2626')} strokeWidth={activeStep === 1 ? 3 : 1.8} />
            <rect x="442" y="16" width="398" height="28" rx="14" fill="#DC2626" />
            <rect x="442" y="32" width="398" height="12" fill="#DC2626" />
            <text x="458" y="34" fill="#FFFFFF" fontSize="11" fontWeight="800">2. FALSE NEGATIVE — CRITICAL EXAM TRAP (WORSE!)</text>

            <rect x="460" y="64" width="98" height="44" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <text x="509" y="84" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="800">REAL ATTACK</text>
            <text x="509" y="99" textAnchor="middle" fill="#B91C1C" fontSize="8.5">40GB Exfil</text>

            {/* Gate raised too high — attacker sneaks right underneath! */}
            <rect x="640" y="50" width="14" height="36" rx="6" fill="#94A3B8" />
            <path id="fn-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M560 98 H700" stroke="#DC2626" strokeWidth="3.2" strokeDasharray="6 3" />
            <polygon points="706,98 696,92 696,104" fill="#DC2626" />
            {activeStep === 1 && <circle data-packet-path="#fn-path" r="6.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />}

            <rect x="710" y="62" width="114" height="58" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="767" y="86" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">ZERO ALERT</text>
            <text x="767" y="104" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="700">Undetected Breach</text>
            <text x="641" y="152" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800">Prof Messer: False Negatives are WORSE than False Positives!</text>
          </g>

          {/* Bottom-Left: Step 2 — Auth Spray & Impossible Geo Login */}
          <g onClick={() => onSelectStep(2)} className="cursor-pointer" opacity={dim(2)}>
            <rect x="20" y="188" width="398" height="112" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <text x="36" y="210" fill="#C2410C" fontSize="11" fontWeight="800">3. IMPOSSIBLE GEOGRAPHY &amp; PASSWORD SPRAYING</text>
            <rect x="36" y="224" width="110" height="58" rx="9" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="91" y="248" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="800">HQ Office (US)</text>
            <text x="91" y="266" textAnchor="middle" fill="#475569" fontSize="8.5">09:00 AM Login</text>
            <path id="geo-arc" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M150 250 Q218 206 286 250" stroke="#EF4444" strokeWidth="2.8" strokeDasharray="5 3" />
            {activeStep === 2 && <circle data-packet-path="#geo-arc" r="5.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />}
            <rect x="290" y="224" width="112" height="58" rx="9" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
            <text x="346" y="248" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="800">No-Staff Country</text>
            <text x="346" y="266" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="700">09:04 AM + 90 Fails</text>
          </g>

          {/* Bottom-Right: Step 3 — Outbound Baseline Exfiltration Spike */}
          <g onClick={() => onSelectStep(3)} className="cursor-pointer" opacity={dim(3)}>
            <rect x="442" y="188" width="398" height="112" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <text x="458" y="210" fill="#C2410C" fontSize="11" fontWeight="800">4. OUTBOUND DATA EXFILTRATION BASELINE SPIKE</text>
            {/* Baseline dashed line + sudden red spike */}
            <path d="M462 270 H816" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="772" y="265" fill="#64748B" fontSize="8.2" fontWeight="700">Normal Baseline</text>
            {[
              { x: 472, h: 14, c: '#93C5FD' },
              { x: 504, h: 18, c: '#93C5FD' },
              { x: 536, h: 12, c: '#93C5FD' },
              { x: 568, h: 16, c: '#93C5FD' },
              { x: 600, h: 15, c: '#93C5FD' },
              { x: 638, h: 64, c: '#DC2626' },
              { x: 676, h: 52, c: '#EF4444' },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={288 - b.h} width="22" height={b.h} rx="4" fill={b.c} />
            ))}
            <rect x="712" y="226" width="110" height="28" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
            <text x="767" y="244" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800">EXFIL ALERT!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 9: ACTIONABLE REPORTS vs. AD HOC ("WHAT-IF") REPORTING
         ==================================================================== */}
      {concept.id === 'threat-intel' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top-Left: Actionable Report Console (Step 0) */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer" opacity={dim(0)}>
            <rect x="20" y="18" width="398" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="398" height="30" rx="14" fill="#DF6B27" />
            <rect x="20" y="36" width="398" height="12" fill="#DF6B27" />
            <text x="36" y="37" fill="#FFFFFF" fontSize="11.5" fontWeight="800">1. ACTIONABLE REPORT — ACT RIGHT NOW</text>
            <rect x="38" y="62" width="166" height="54" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.6" />
            <text x="121" y="86" textAnchor="middle" fill="#DC2626" fontSize="20" fontWeight="900" fontFamily="JetBrains Mono, monospace">47 HOSTS</text>
            <text x="121" y="104" textAnchor="middle" fill="#991B1B" fontSize="8.8" fontWeight="700">Exposed to Today's Zero-Day</text>
            <rect x="218" y="62" width="182" height="54" rx="10" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.5" />
            <text x="309" y="84" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="800">Patch Non-Compliance</text>
            <text x="309" y="102" textAnchor="middle" fill="#C2410C" fontSize="9" fontWeight="600">Action: Push Patch Tonight</text>
            <rect x="38" y="128" width="362" height="46" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="219" y="155" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Answers: "Which exact machines must we fix TODAY?"</text>
          </g>

          {/* Top-Right: Ad Hoc "What-If" Report Simulator (Step 1) */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer" opacity={dim(1)}>
            <rect x="442" y="18" width="398" height="172" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="442" y="18" width="398" height="30" rx="14" fill="#1E64B5" />
            <rect x="442" y="36" width="398" height="12" fill="#1E64B5" />
            <text x="458" y="37" fill="#FFFFFF" fontSize="11.5" fontWeight="800">2. AD HOC ("WHAT-IF") — FUTURE MODELING</text>
            {/* Visual +6 Month EOL Timeline Shift */}
            <rect x="460" y="64" width="144" height="52" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.6" />
            <text x="532" y="86" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">TODAY</text>
            <text x="532" y="103" textAnchor="middle" fill="#047857" fontSize="9">OS Supported ✓</text>

            <path id="adhoc-path" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M608 90 H672" stroke="#1E64B5" strokeWidth="3" />
            <polygon points="678,90 668,84 668,96" fill="#1E64B5" />
            <text x="640" y="79" textAnchor="middle" fill="#1E40AF" fontSize="8.8" fontWeight="800">+6 MOS</text>
            {activeStep === 1 && <circle data-packet-path="#adhoc-path" r="5.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.8" />}

            <rect x="682" y="64" width="140" height="52" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="752" y="86" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="900">138 EOL PCs</text>
            <text x="752" y="103" textAnchor="middle" fill="#B45309" fontSize="8.8" fontWeight="700">Budget Refresh Now</text>

            <rect x="460" y="128" width="362" height="46" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
            <text x="641" y="155" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Answers: "What happens if this OS hits EOL in 6 months?"</text>
          </g>

          {/* Bottom Strip: Step 2 (Dashboards) & Step 3 (Vendor Advisory Channels) */}
          <g onClick={() => onSelectStep(2)} className="cursor-pointer" opacity={dim(2)}>
            <rect x="20" y="206" width="398" height="78" rx="12" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="38" y="232" fill="#0F5C5A" fontSize="11.5" fontWeight="800">3. LIVE SECURITY DASHBOARDS</text>
            <text x="38" y="256" fill="#475569" fontSize="10.2" fontWeight="600">SOC wallboard showing real-time firewall spikes, VPN users &amp; posture at a glance.</text>
          </g>
          <g onClick={() => onSelectStep(3)} className="cursor-pointer" opacity={dim(3)}>
            <rect x="442" y="206" width="398" height="78" rx="12" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="460" y="232" fill="#6B21A8" fontSize="11.5" fontWeight="800">4. VENDOR SECURITY ADVISORY CHANNELS</text>
            <text x="460" y="256" fill="#475569" fontSize="10.2" fontWeight="600">Open channels with software &amp; hardware devs trigger instant DB exposure checks.</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          SCENE 10: AUTOMATED QUARANTINE — LATERAL MOVEMENT CONTAINMENT
         ==================================================================== */}
      {concept.id === 'automated-quarantine' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Production Subnet Box */}
          <rect x="24" y="20" width="520" height="260" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <text x="42" y="44" fill="#0F172A" fontSize="11.5" fontWeight="800">CORPORATE PRODUCTION SUBNET</text>

          {/* 3 Healthy Hosts */}
          {[
            { id: 'WS-01', x: 54, y: 72 },
            { id: 'FILE-SRV', x: 374, y: 72 },
            { id: 'DB-01', x: 374, y: 184 },
          ].map((h) => (
            <g key={h.id}>
              <rect x={h.x} y={h.y} width="134" height="68" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x={h.x + 67} y={h.y + 30} textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="800">{h.id}</text>
              <text x={h.x + 67} y={h.y + 49} textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700">Protected ✓</text>
            </g>
          ))}

          {/* Infected Host WS-02 + Purple Quarantine VLAN Cage snapping shut on Step >= 1 */}
          <g onClick={() => onSelectStep(activeStep === 0 ? 1 : 0)} className="cursor-pointer">
            <rect x="54" y="184" width="134" height="68" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.4" />
            <text x="121" y="212" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="900">WS-02 INFECTED</text>
            <text x="121" y="232" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">Ransomware / Spray</text>

            {/* Blocked Lateral Movement Arrows */}
            <path d="M121 180 V146" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="5 3" />
            <path d="M192 218 H368" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="5 3" />

            {activeStep >= 1 && (
              <g className="scene-pop-node">
                <rect x="40" y="170" width="162" height="96" rx="14" fill="rgba(125,63,160,0.12)" stroke="#7D3FA0" strokeWidth="3.2" strokeDasharray="8 4" />
                <rect x="54" y="158" width="134" height="20" rx="10" fill="#7D3FA0" />
                <text x="121" y="171.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">QUARANTINE VLAN</text>
                {/* Red X blockers on lateral paths */}
                <circle cx="121" cy="156" r="9" fill="#DC2626" />
                <text x="121" y="159.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">✕</text>
                <circle cx="242" cy="218" r="9" fill="#DC2626" />
                <text x="242" y="221.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">✕</text>
              </g>
            )}
          </g>

          {/* Right Panel: Interactive 4-Step Containment Progression */}
          {[
            { idx: 0, y: 20, title: '1. SIEM High-Severity Alarm', sub: 'Real-time anomaly verified' },
            { idx: 1, y: 88, title: '2. Snap Quarantine VLAN', sub: 'Cuts attacker + east-west pivot' },
            { idx: 2, y: 156, title: '3. Inspect, Wipe & Restore', sub: 'Audit rules & clean backup' },
            { idx: 3, y: 224, title: '4. Re-Verify Compliance', sub: 'Pass check before re-entry' },
          ].map((s) => (
            <g key={s.idx} onClick={() => onSelectStep(s.idx)} className="cursor-pointer" opacity={dim(s.idx)}>
              <rect x="568" y={s.y} width="268" height="56" rx="11" fill="#FFFFFF" stroke={strokeHi(s.idx, '#7D3FA0')} strokeWidth={strokeW(s.idx)} />
              <text x="584" y={s.y + 24} fill="#581C87" fontSize="11.5" fontWeight="800">{s.title}</text>
              <text x="584" y={s.y + 42} fill="#475569" fontSize="9.8" fontWeight="600">{s.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          SCENE 11: SOC ESCALATION, SMS/EMAIL & INCIDENT TICKETING
         ==================================================================== */}
      {concept.id === 'soc-ticketing' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left: Verified High-Confidence SIEM Alert (Step 0) */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer" opacity={activeStep === 0 ? 1 : 0.65}>
            <rect x="24" y="84" width="188" height="132" rx="14" fill="#FAF5FF" stroke={strokeHi(0, '#7D3FA0')} strokeWidth={strokeW(0)} />
            <text x="118" y="114" textAnchor="middle" fill="#6B21A8" fontSize="11.5" fontWeight="800">1. VERIFIED ALERT</text>
            <rect x="44" y="128" width="148" height="44" rx="9" fill="#7D3FA0" />
            <text x="118" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">REAL-TIME PUSH</text>
            <text x="118" y="163" textAnchor="middle" fill="#E9D5FF" fontSize="8.8">Never Wait Til Morning</text>
            <text x="118" y="198" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">Actionable Signal Only</text>
          </g>

          {/* Center-Right: 3 Dispatch Channels (Step 1 SMS/Email, Step 2 SOC Queue, Step 3 Ticket+Tune) */}
          {[
            { idx: 1, y: 20, title: '2. Immediate SMS & Detailed Email', sub: 'On-call text (<60s) + full host/IP/rule context', tag: 'SMS + EMAIL', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, y: 112, title: '3. Security Operations Center (SOC)', sub: 'Dedicated 24/7 analyst queue (typo fixed from "Operation")', tag: 'SOC QUEUE', color: '#7D3FA0', bg: '#FAF5FF' },
            { idx: 3, y: 204, title: '4. Incident Ticket & Tuning Loop', sub: 'Audit trail feeds back to cut future FP & FN', tag: 'CLOSED LOOP', color: '#0E8A86', bg: '#F0FDFA' },
          ].map((ch, i) => (
            <g key={ch.idx} onClick={() => onSelectStep(ch.idx)} className="cursor-pointer" opacity={activeStep === ch.idx || activeStep === 0 ? 1 : 0.45}>
              <path
                id={`soc-ch-${i}`}
                className={activeStep === ch.idx ? 'scene-draw-path' : ''}
                d={`M214 150 C268 150, 272 ${ch.y + 38}, 332 ${ch.y + 38}`}
                stroke={ch.color}
                strokeWidth="3"
              />
              <polygon points={`338,${ch.y + 38} 328,${ch.y + 32} 328,${ch.y + 44}`} fill={ch.color} />
              {activeStep === ch.idx && <circle data-packet-path={`#soc-ch-${i}`} r="6" fill={ch.color} stroke="#FFFFFF" strokeWidth="2" />}

              <rect x="342" y={ch.y} width="494" height="76" rx="13" fill={ch.bg} stroke={strokeHi(ch.idx, ch.color)} strokeWidth={strokeW(ch.idx)} />
              <rect x="358" y={ch.y + 14} width="94" height="20" rx="10" fill={ch.color} />
              <text x="405" y={ch.y + 27.5} textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">{ch.tag}</text>
              <text x="464" y={ch.y + 29} fill="#0F172A" fontSize="13" fontWeight="800">{ch.title}</text>
              <text x="358" y={ch.y + 56} fill="#334155" fontSize="10.8" fontWeight="600">{ch.sub}</text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

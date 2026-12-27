import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain4ATheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

export const DOMAIN_4A_CONCEPT_IDS = new Set<string>([
  '4.1-baselines-gpo',
  '4.1-hardening-targets',
  '4.1-wireless-wpa3-8021x',
  '4.1-mobile-mdm-models',
  '4.1-app-cloud-security',
  '4.2-acquisition-capex-opex',
  '4.2-enumeration-cmdb',
  '4.2-lifecycle-retention',
  '4.2-sanitization-degaussing',
  '4.2-destruction-certificates',
  '4.3-scanning-threat-intel',
  '4.3-pentest-bug-bounty',
  '4.3-cve-cvss-false-negatives',
  '4.3-remediation-compensating',
  '4.3-validation-metrics-loop',
  '4.5-secure-protocols-firewalls',
  '4.5-email-dns-auth',
  '4.5-dlp-three-states',
  '4.5-fim-selinux-ad',
  '4.5-xdr-uba-nac-models',
]);

/**
 * Bespoke Level-2 Illustrated Blueprint Theatres for ALL Domain 4A concepts
 * (Objectives 4.1, 4.2, 4.3, and 4.5). One-shot GSAP DrawSVG + MotionPath
 * transitions triggered cleanly on user step clicks or Replay.
 */
export const Domain4ATheatre: React.FC<Domain4ATheatreProps> = ({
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
        { scale: 0.93, opacity: 0.7, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
      );

      const packetEls = stageRef.current?.querySelectorAll<SVGElement>('[data-packet-path]');
      packetEls?.forEach((el) => {
        const sel = el.getAttribute('data-packet-path');
        if (!sel || !stageRef.current?.querySelector(sel)) return;
        gsap.fromTo(
          el,
          { opacity: 1 },
          {
            duration: 1.05,
            ease: 'power2.inOut',
            motionPath: { path: sel, align: sel, alignOrigin: [0.5, 0.5] },
          },
        );
      });
    },
    { scope: stageRef, dependencies: [concept.id, activeStep, replayNonce] },
  );

  if (!DOMAIN_4A_CONCEPT_IDS.has(concept.id)) return null;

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
          4.1 — SCENE 1: SECURE BASELINES, MICROSOFT SCT & AD GPO
         ==================================================================== */}
      {concept.id === '4.1-baselines-gpo' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: CIS / STIG Benchmarks */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="34" width="176" height="218" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="34" width="176" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="52" width="176" height="12" fill="#1E64B5" />
            <text x="108" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. BENCHMARKS</text>
            <rect x="38" y="82" width="140" height="38" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="108" y="99" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800">CIS Benchmarks</text>
            <text x="108" y="113" textAnchor="middle" fill="#475569" fontSize="8.5">OS, Cloud &amp; App Guides</text>
            <rect x="38" y="132" width="140" height="38" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="108" y="149" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800">DISA STIGs</text>
            <text x="108" y="163" textAnchor="middle" fill="#475569" fontSize="8.5">Hardened Templates</text>
            <rect x="38" y="184" width="140" height="48" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.3" />
            <text x="108" y="203" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="700">Disable Unused Ports</text>
            <text x="108" y="219" textAnchor="middle" fill="#475569" fontSize="8.5">Remove Default Creds</text>
          </g>

          <path id="b41-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M198 144 H238" stroke="#1E64B5" strokeWidth="3" />
          <polygon points="244,144 234,138 234,150" fill="#1E64B5" />
          {activeStep === 1 && <circle data-packet-path="#b41-p1" r="5.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 1: Microsoft SCT & AD GPO */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="246" y="34" width="186" height="218" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="246" y="34" width="186" height="30" rx="14" fill="#18293D" />
            <rect x="246" y="52" width="186" height="12" fill="#18293D" />
            <text x="339" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. MS SCT + AD GPO</text>
            <rect x="262" y="82" width="154" height="58" rx="10" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="339" y="102" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Microsoft SCT</text>
            <text x="339" y="117" textAnchor="middle" fill="#1E40AF" fontSize="8.6">Compare &amp; Edit Baselines</text>
            <text x="339" y="131" textAnchor="middle" fill="#475569" fontSize="8.2">Official Windows Packs</text>
            <rect x="262" y="156" width="154" height="76" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="339" y="178" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="900">AD Group Policy</text>
            <rect x="284" y="188" width="110" height="20" rx="10" fill="#1E64B5" />
            <text x="339" y="201.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">3,000+ SETTINGS</text>
            <text x="339" y="222" textAnchor="middle" fill="#475569" fontSize="8.2">Enterprise Domain Push</text>
          </g>

          <path id="b41-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M434 144 H472" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="478,144 468,138 468,150" fill="#0E8A86" />
          {activeStep === 2 && <circle data-packet-path="#b41-p2" r="5.5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 2: Reconcile Conflicts & Pilot */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="480" y="34" width="170" height="218" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="480" y="34" width="170" height="30" rx="14" fill="#0E8A86" />
            <rect x="480" y="52" width="170" height="12" fill="#0E8A86" />
            <text x="565" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. PILOT &amp; RESOLVE</text>
            <rect x="496" y="84" width="138" height="58" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            <text x="565" y="104" textAnchor="middle" fill="#92400E" fontSize="9.8" fontWeight="800">Vendor vs. Reg Conflict</text>
            <text x="565" y="120" textAnchor="middle" fill="#78350F" fontSize="8.4">Customize Before Rollout</text>
            <text x="565" y="134" textAnchor="middle" fill="#92400E" fontSize="8" fontWeight="700">Avoid Breaking Apps</text>
            <rect x="496" y="158" width="138" height="74" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="565" y="182" textAnchor="middle" fill="#115E59" fontSize="10.5" fontWeight="800">Test Lab Pilot Group</text>
            <text x="565" y="200" textAnchor="middle" fill="#475569" fontSize="8.5">Verify GPO Stability</text>
            <text x="565" y="218" textAnchor="middle" fill="#0E8A86" fontSize="9" fontWeight="800">✓ APPROVED GOLDEN</text>
          </g>

          <path id="b41-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M652 144 H684" stroke="#DF6B27" strokeWidth="3" />
          <polygon points="690,144 680,138 680,150" fill="#DF6B27" />
          {activeStep === 3 && <circle data-packet-path="#b41-p3" r="5.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 3: Continuous Drift Detection */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="692" y="34" width="148" height="218" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="692" y="34" width="148" height="30" rx="14" fill="#DF6B27" />
            <rect x="692" y="52" width="148" height="12" fill="#DF6B27" />
            <text x="766" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. DRIFT GUARD</text>
            <circle cx="766" cy="130" r="44" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2.5" strokeDasharray="6 4" />
            <circle cx="766" cy="130" r="24" fill="#DF6B27" />
            <text x="766" y="134" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">DIFF</text>
            <text x="766" y="196" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="800">Detect Config Drift</text>
            <text x="766" y="213" textAnchor="middle" fill="#475569" fontSize="8.4">Alert &amp; Auto-Revert</text>
            <text x="766" y="229" textAnchor="middle" fill="#475569" fontSize="8.4">to Golden Baseline</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.1 — SCENE 2: ENDPOINTS, CLOUD & 5 SPECIALTY HARDENING TARGETS
         ==================================================================== */}
      {concept.id === '4.1-hardening-targets' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Workstations, Servers & Cloud */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="248" height="124" rx="13" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="18" width="248" height="28" rx="13" fill="#1E64B5" />
            <rect x="20" y="34" width="248" height="12" fill="#1E64B5" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. WORKSTATIONS &amp; CLOUD</text>
            <text x="34" y="66" fill="#1E3A8A" fontSize="10" fontWeight="800">• EDR / HIPS / BitLocker &amp; FileVault</text>
            <text x="34" y="86" fill="#334155" fontSize="9.5" fontWeight="600">• Harden Cloud Admin Workstations</text>
            <text x="34" y="104" fill="#334155" fontSize="9.5" fontWeight="600">• IAM Least Privilege + Cloud EDR</text>
            <text x="34" y="122" fill="#1E64B5" fontSize="9.5" fontWeight="700">• Cross-Provider Cloud Backups</text>
          </g>

          {/* Step 1: Network Infrastructure */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="20" y="156" width="248" height="124" rx="13" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="20" y="156" width="248" height="28" rx="13" fill="#0E8A86" />
            <rect x="20" y="172" width="248" height="12" fill="#0E8A86" />
            <text x="34" y="174" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. NETWORK INFRASTRUCTURE</text>
            <text x="34" y="204" fill="#115E59" fontSize="10" fontWeight="800">Switches • Routers • Firewalls</text>
            <text x="34" y="224" fill="#334155" fontSize="9.5" fontWeight="600">• Remove Default Credentials Immediately</text>
            <text x="34" y="242" fill="#334155" fontSize="9.5" fontWeight="600">• Disable Unused Ports &amp; Cleartext Mgmt</text>
            <text x="34" y="260" fill="#0E8A86" fontSize="9.5" fontWeight="700">• Rare Firmware Patches → Strict ACLs</text>
          </g>

          {/* Center Firewall Divider */}
          <rect x="292" y="22" width="38" height="256" rx="10" fill="#18293D" />
          <text x="311" y="150" textAnchor="middle" fill="#FDBA74" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" transform="rotate(-90 311 150)">
            OT / SEGMENTATION FIREWALL
          </text>

          <path id="t41-p1" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M270 80 H290 M270 218 H290 M332 82 H356 M332 214 H356" stroke="#DF6B27" strokeWidth="2.8" />

          {/* Step 2: SCADA / ICS & DCS Air-Gapped Enclave */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="358" y="18" width="482" height="114" rx="13" fill="#FFF7ED" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} strokeDasharray="7 4" />
            <rect x="372" y="30" width="166" height="22" rx="11" fill="#DF6B27" />
            <text x="455" y="44.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">3. SCADA / ICS / DCS (AIR GAP)</text>
            <text x="374" y="74" fill="#9A3412" fontSize="11" fontWeight="800">Physical Machinery: Power Grids, Water Plants, Manufacturing</text>
            <text x="374" y="94" fill="#334155" fontSize="9.8" fontWeight="600">• Safety &amp; operational continuity outweigh rapid OS auto-patching</text>
            <text x="374" y="112" fill="#9A3412" fontSize="9.8" fontWeight="700">• Primary Defense: Air-gapped networks &amp; strict OT/IT separation</text>
          </g>

          {/* Step 3: Embedded, RTOS & IoT Trio */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="358" y="148" width="482" height="132" rx="13" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="358" y="148" width="482" height="28" rx="13" fill="#7D3FA0" />
            <rect x="358" y="164" width="482" height="12" fill="#7D3FA0" />
            <text x="374" y="166" fill="#FFFFFF" fontSize="10.2" fontWeight="800">4. EMBEDDED SYSTEMS, RTOS &amp; IOT TARGETS</text>

            {[
              { x: 372, title: 'EMBEDDED', l1: 'Appliances & Wearables', l2: 'Behind Segmented FW', bg: '#FAF5FF' },
              { x: 528, title: 'RTOS', l1: 'Deterministic Timing', l2: 'Isolated + Min Services', bg: '#FEF3C7' },
              { x: 684, title: 'IoT DEVICES', l1: 'Dedicated IoT VLAN', l2: 'Prioritized Patching', bg: '#EFF6FF' },
            ].map((b) => (
              <g key={b.title}>
                <rect x={b.x} y="188" width="144" height="78" rx="10" fill={b.bg} stroke="#9333EA" strokeWidth="1.5" />
                <text x={b.x + 72} y="209" textAnchor="middle" fill="#581C87" fontSize="10.5" fontWeight="900">{b.title}</text>
                <text x={b.x + 72} y="230" textAnchor="middle" fill="#1E293B" fontSize="9.2" fontWeight="700">{b.l1}</text>
                <text x={b.x + 72} y="248" textAnchor="middle" fill="#475569" fontSize="8.8">{b.l2}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.1 — SCENE 3: WIRELESS WPA3 (SAE / GCMP) & 802.1X + SPECTRUM
         ==================================================================== */}
      {concept.id === '4.1-wireless-wpa3-8021x' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: WPA2 Offline Crack vs WPA3 Dragonfly SAE */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="16" width="400" height="126" rx="13" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="20" y="16" width="400" height="28" rx="13" fill="#DF6B27" />
            <rect x="20" y="32" width="400" height="12" fill="#DF6B27" />
            <text x="34" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. WPA2 4-WAY CRACK VS. WPA3 DRAGONFLY SAE</text>
            <rect x="34" y="56" width="174" height="72" rx="9" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
            <text x="121" y="75" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">WPA2-PSK RISK</text>
            <text x="121" y="93" textAnchor="middle" fill="#7F1D1D" fontSize="8.8">4-Way Handshake Captured</text>
            <text x="121" y="110" textAnchor="middle" fill="#DC2626" fontSize="8.8" fontWeight="800">→ Offline Brute-Force!</text>

            <rect x="226" y="56" width="180" height="72" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
            <text x="316" y="75" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="900">WPA3 DRAGONFLY SAE</text>
            <text x="316" y="93" textAnchor="middle" fill="#047857" fontSize="8.8">Forward Secrecy Exchange</text>
            <text x="316" y="110" textAnchor="middle" fill="#059669" fontSize="8.8" fontWeight="800">✓ Stops Offline Cracking</text>
          </g>

          {/* Step 1: WPA3 GCMP & GMAC Cipher */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="440" y="16" width="400" height="126" rx="13" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="440" y="16" width="400" height="28" rx="13" fill="#1E64B5" />
            <rect x="440" y="32" width="400" height="12" fill="#1E64B5" />
            <text x="454" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. WPA3 ENCRYPTION: GCMP + GMAC (MIC)</text>
            <rect x="458" y="60" width="112" height="58" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="514" y="82" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">SAE</text>
            <text x="514" y="99" textAnchor="middle" fill="#475569" fontSize="8.6">Key Exchange</text>
            <path id="w41-gcmp" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M572 89 H614" stroke="#1E64B5" strokeWidth="3" />
            <polygon points="620,89 610,83 610,95" fill="#1E64B5" />
            {activeStep === 1 && <circle data-packet-path="#w41-gcmp" r="5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />}
            <rect x="622" y="60" width="202" height="58" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <text x="723" y="81" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">GCMP Cipher + GMAC MIC</text>
            <text x="723" y="98" textAnchor="middle" fill="#334155" fontSize="8.6">Galois Counter Mode Payload</text>
            <text x="723" y="111" textAnchor="middle" fill="#1E64B5" fontSize="8.2" fontWeight="700">Replaces WPA2 CCMP</text>
          </g>

          {/* Step 2: 802.1X 3-Role AAA Flow */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="156" width="466" height="128" rx="13" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="20" y="156" width="466" height="28" rx="13" fill="#0E8A86" />
            <rect x="20" y="172" width="466" height="12" fill="#0E8A86" />
            <text x="34" y="174" fill="#FFFFFF" fontSize="10.2" fontWeight="800">3. 802.1X / NAC 3 ROLES (WIRED &amp; WIRELESS)</text>

            <rect x="34" y="200" width="112" height="58" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="90" y="222" textAnchor="middle" fill="#115E59" fontSize="10" fontWeight="900">SUPPLICANT</text>
            <text x="90" y="240" textAnchor="middle" fill="#475569" fontSize="8.5">Client + EAP</text>

            <path id="w41-8021x" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M148 229 H354" stroke="#0E8A86" strokeWidth="2.8" />
            {activeStep === 2 && <circle data-packet-path="#w41-8021x" r="5.5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />}

            <rect x="188" y="200" width="126" height="58" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="251" y="222" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">AUTHENTICATOR</text>
            <text x="251" y="240" textAnchor="middle" fill="#475569" fontSize="8.5">Wi-Fi AP / Switch</text>

            <rect x="356" y="200" width="116" height="58" rx="9" fill="#18293D" stroke="#0F172A" strokeWidth="1.8" />
            <text x="414" y="221" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">AUTH SERVER</text>
            <text x="414" y="238" textAnchor="middle" fill="#5EEAD4" fontSize="8.2">RADIUS / LDAP</text>
            <text x="414" y="250" textAnchor="middle" fill="#CBD5E1" fontSize="8">TACACS+ (AAA)</text>
          </g>

          {/* Step 3: Spectrum Analyzer & WPS/Guest Fix */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="502" y="156" width="338" height="128" rx="13" fill="#FFFFFF" stroke={hi(3, '#D97706')} strokeWidth={sw(3)} />
            <rect x="502" y="156" width="338" height="28" rx="13" fill="#18293D" />
            <rect x="502" y="172" width="338" height="12" fill="#18293D" />
            <text x="516" y="174" fill="#FDBA74" fontSize="10.2" fontWeight="800">4. SPECTRUM ANALYZER &amp; HARDENING FIX</text>
            <rect x="516" y="194" width="146" height="78" rx="9" fill="#0F172A" />
            <text x="589" y="209" textAnchor="middle" fill="#38BDF8" fontSize="8" fontWeight="800" fontFamily="JetBrains Mono, monospace">NON-WI-FI RF SPIKE</text>
            <path d="M524 256 L540 254 L554 234 L568 254 L586 220 L602 254 L622 224 L638 256 L654 254" stroke="#38BDF8" strokeWidth="2.2" />
            <circle cx="586" cy="220" r="3.5" fill="#F97316" />
            <rect x="674" y="196" width="152" height="32" rx="7" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
            <text x="750" y="216" textAnchor="middle" fill="#991B1B" fontSize="9.8" fontWeight="900">✕ DISABLE WPS</text>
            <rect x="674" y="238" width="152" height="32" rx="7" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <text x="750" y="258" textAnchor="middle" fill="#065F46" fontSize="9.2" fontWeight="900">✓ ENABLE GUEST ISOL.</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.1 — SCENE 4: MOBILE DEPLOYMENT, MDM/MAM & WIRELESS PAN
         ==================================================================== */}
      {concept.id === '4.1-mobile-mdm-models' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 4 Ownership Models */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="236" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="236" height="30" rx="14" fill="#0E8A86" />
            <rect x="20" y="38" width="236" height="12" fill="#0E8A86" />
            <text x="138" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. DEPLOYMENT MODELS</text>
            {[
              { y: 62, t: 'BYOD', d: 'User-owned • MAM Container' },
              { y: 114, t: 'COPE', d: 'Corp-owned • Corp-Only Wipe' },
              { y: 166, t: 'CYOD', d: 'Choose from Approved List' },
              { y: 218, t: 'COBO', d: 'Strictly Business Only' },
            ].map((m) => (
              <g key={m.t}>
                <rect x="34" y={m.y} width="208" height="42" rx="8" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="1.4" />
                <text x="48" y={m.y + 18} fill="#0F766E" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace">{m.t}</text>
                <text x="48" y={m.y + 33} fill="#334155" fontSize="9.2" fontWeight="600">{m.d}</text>
              </g>
            ))}
          </g>

          {/* Step 1: Containerized Smartphone + Geofencing */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="274" y="20" width="246" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="274" y="20" width="246" height="30" rx="14" fill="#1E64B5" />
            <rect x="274" y="38" width="246" height="12" fill="#1E64B5" />
            <text x="397" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. MDM CONTAINERIZATION</text>

            {/* Illustrated Smartphone Chassis */}
            <rect x="330" y="64" width="134" height="202" rx="18" fill="#18293D" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="378" y="72" width="38" height="4" rx="2" fill="#475569" />
            <rect x="342" y="86" width="110" height="84" rx="10" fill="#0E8A86" />
            <text x="397" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">WORK VAULT</text>
            <text x="397" y="122" textAnchor="middle" fill="#CCFBF1" fontSize="8.3">MDM / MAM Policy</text>
            <text x="397" y="138" textAnchor="middle" fill="#CCFBF1" fontSize="8.3">Remote Corp Wipe</text>
            <text x="397" y="156" textAnchor="middle" fill="#FDE68A" fontSize="8.3" fontWeight="800">Geofence: Cam OFF</text>

            <rect x="342" y="180" width="110" height="72" rx="10" fill="#334155" stroke="#94A3B8" strokeDasharray="4 3" />
            <text x="397" y="208" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="800">PERSONAL SPACE</text>
            <text x="397" y="226" textAnchor="middle" fill="#CBD5E1" fontSize="8.2">Photos &amp; Apps Safe</text>
          </g>

          {/* Step 2: Cellular 4G/5G & Public Wi-Fi VPN */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="538" y="20" width="302" height="122" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="538" y="20" width="302" height="28" rx="14" fill="#DF6B27" />
            <rect x="538" y="36" width="302" height="12" fill="#DF6B27" />
            <text x="552" y="38" fill="#FFFFFF" fontSize="10.2" fontWeight="800">3. CELLULAR (4G/5G) &amp; PUBLIC WI-FI</text>
            <text x="554" y="70" fill="#9A3412" fontSize="10" fontWeight="800">4G / 5G: Carrier Location Tracking &amp; Monitoring</text>
            <text x="554" y="90" fill="#334155" fontSize="9.4" fontWeight="600">Public Wi-Fi: On-Path Interception &amp; RF DoS</text>
            <rect x="554" y="102" width="270" height="26" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.5" />
            <text x="689" y="119" textAnchor="middle" fill="#9A3412" fontSize="9.8" fontWeight="900">DEFENSE: ENFORCE ALWAYS-ON VPN TUNNEL</text>
          </g>

          {/* Step 3: Bluetooth / PAN */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="538" y="158" width="302" height="122" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="538" y="158" width="302" height="28" rx="14" fill="#7D3FA0" />
            <rect x="538" y="174" width="302" height="12" fill="#7D3FA0" />
            <text x="552" y="176" fill="#FFFFFF" fontSize="10.2" fontWeight="800">4. BLUETOOTH &amp; PERSONAL AREA NETWORK</text>
            <path id="m41-bt" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M564 232 H812" stroke="#7D3FA0" strokeWidth="2.5" strokeDasharray="5 4" />
            {activeStep === 3 && <circle data-packet-path="#m41-bt" r="5" fill="#9333EA" stroke="#FFFFFF" strokeWidth="2" />}
            <rect x="556" y="204" width="110" height="54" rx="9" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="611" y="226" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Discoverable OFF</text>
            <text x="611" y="244" textAnchor="middle" fill="#475569" fontSize="8.3">Prevent Unsolicited</text>
            <rect x="706" y="204" width="118" height="54" rx="9" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="765" y="226" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Encrypted Pairing</text>
            <text x="765" y="244" textAnchor="middle" fill="#475569" fontSize="8.3">Remove Stale PANs</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.1 — SCENE 5: APPLICATION SECURITY, FUZZING & CODE SIGNING
         ==================================================================== */}
      {concept.id === '4.1-app-cloud-security' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* 4-Stage Secure App Pipeline */}
          {[
            {
              idx: 0,
              x: 20,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              head: '1. INPUT & COOKIES',
              l1: 'Server Input Validation',
              l2: 'fgets() over unsafe gets()',
              l3: 'Cookie: HttpOnly + Secure',
              tag: 'DEFENSIVE CODE',
            },
            {
              idx: 1,
              x: 228,
              color: '#1E64B5',
              bg: '#EFF6FF',
              head: '2. CODE SIGN & SANDBOX',
              l1: 'CA Digital Signature',
              l2: 'Integrity + Authenticity',
              l3: 'Container / Sandbox Isolate',
              tag: 'PKI VERIFIED',
            },
            {
              idx: 2,
              x: 436,
              color: '#DF6B27',
              bg: '#FFF7ED',
              head: '3. SAST / DAST / FUZZ',
              l1: 'SAST misses broken crypto!',
              l2: 'DAST + Fault Fuzzing',
              l3: 'QA Security Verification',
              tag: 'PRE-RELEASE LAB',
            },
            {
              idx: 3,
              x: 644,
              color: '#0E8A86',
              bg: '#F0FDFA',
              head: '4. RUNTIME MONITOR',
              l1: 'App Security Logging',
              l2: 'Alert Exceptions & Auth',
              l3: 'Cloud IAM Least Privilege',
              tag: '24/7 PROD GUARD',
            },
          ].map((c, i) => (
            <g key={c.head}>
              {i > 0 && (
                <>
                  <path
                    id={`app41-p${i}`}
                    className={activeStep === i ? 'scene-draw-path' : ''}
                    d={`M${c.x - 16} 148 H${c.x - 2}`}
                    stroke={c.color}
                    strokeWidth="3"
                  />
                  {activeStep === i && (
                    <circle data-packet-path={`#app41-p${i}`} r="4.8" fill={c.color} stroke="#FFFFFF" strokeWidth="1.5" />
                  )}
                </>
              )}
              <g onClick={() => onSelectStep(c.idx)} className={`cursor-pointer ${activeStep === c.idx ? 'scene-pop-node' : ''}`} opacity={dim(c.idx)}>
                <rect x={c.x} y="30" width="194" height="236" rx="14" fill="#FFFFFF" stroke={hi(c.idx, c.color)} strokeWidth={sw(c.idx)} />
                <rect x={c.x} y="30" width="194" height="32" rx="14" fill={c.color} />
                <rect x={c.x} y="50" width="194" height="12" fill={c.color} />
                <text x={c.x + 97} y="51" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">{c.head}</text>
                <rect x={c.x + 14} y="78" width="166" height="126" rx="10" fill={c.bg} stroke={c.color} strokeWidth="1.3" />
                <text x={c.x + 97} y="106" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">{c.l1}</text>
                <text x={c.x + 97} y="136" textAnchor="middle" fill="#334155" fontSize="9.6" fontWeight="600">{c.l2}</text>
                <text x={c.x + 97} y="166" textAnchor="middle" fill={c.color} fontSize="9.5" fontWeight="800">{c.l3}</text>
                <rect x={c.x + 32} y="220" width="130" height="26" rx="13" fill="#18293D" />
                <text x={c.x + 97} y="236.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">{c.tag}</text>
              </g>
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.2 — SCENE 6: ACQUISITION, PROCUREMENT & CAPEX VS OPEX
         ==================================================================== */}
      {concept.id === '4.2-acquisition-capex-opex' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0 & Step 1: Top Procurement Flow */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="262" height="114" rx="13" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="18" width="262" height="28" rx="13" fill="#1E64B5" />
            <rect x="20" y="34" width="262" height="12" fill="#1E64B5" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. INITIATION &amp; SIGN-OFF</text>
            <text x="36" y="70" fill="#1E3A8A" fontSize="10.5" fontWeight="800">End-User Request → Multi-Dept Gate</text>
            <text x="36" y="92" fill="#334155" fontSize="9.4" fontWeight="600">• IT Security • Purchasing • Management</text>
            <text x="36" y="112" fill="#1E64B5" fontSize="9.2" fontWeight="700">Stops Unauthorized Shadow IT Early</text>
          </g>

          <path id="acq42-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M284 74 H322" stroke="#1E64B5" strokeWidth="3" />
          <polygon points="328,74 318,68 318,80" fill="#1E64B5" />
          {activeStep === 1 && <circle data-packet-path="#acq42-p1" r="5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />}

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="330" y="18" width="260" height="114" rx="13" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="330" y="18" width="260" height="28" rx="13" fill="#0E8A86" />
            <rect x="330" y="34" width="260" height="12" fill="#0E8A86" />
            <text x="344" y="36" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. NEGOTIATION &amp; INVOICING</text>
            <text x="346" y="70" fill="#115E59" fontSize="10.5" fontWeight="800">Pricing • Licensing • Contracts</text>
            <text x="346" y="92" fill="#334155" fontSize="9.4" fontWeight="600">• Verify Delivery Against PO</text>
            <text x="346" y="112" fill="#0E8A86" fontSize="9.4" fontWeight="700">• Payment Terms: Immediate / 30 / 60 Days</text>
          </g>

          <path id="acq42-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M592 74 H622" stroke="#7D3FA0" strokeWidth="3" />
          <polygon points="628,74 618,68 618,80" fill="#7D3FA0" />
          {activeStep === 3 && <circle data-packet-path="#acq42-p3" r="5" fill="#9333EA" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 3: Owner & Custodian */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="630" y="18" width="210" height="114" rx="13" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="630" y="18" width="210" height="28" rx="13" fill="#7D3FA0" />
            <rect x="630" y="34" width="210" height="12" fill="#7D3FA0" />
            <text x="644" y="36" fill="#FFFFFF" fontSize="10.2" fontWeight="800">4. OWNER &amp; CUSTODIAN</text>
            <text x="646" y="70" fill="#581C87" fontSize="10" fontWeight="800">Owner: Executive Risk Lead</text>
            <text x="646" y="92" fill="#334155" fontSize="9.5" fontWeight="600">Custodian: Daily IT Care</text>
            <text x="646" y="114" fill="#7D3FA0" fontSize="9.2" fontWeight="700">+ Sensitivity Classification</text>
          </g>

          {/* Step 2: Bottom Full-Width CapEx vs OpEx Comparator */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="150" width="820" height="132" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="20" y="150" width="820" height="28" rx="14" fill="#18293D" />
            <rect x="20" y="166" width="820" height="12" fill="#18293D" />
            <text x="36" y="168" fill="#FDBA74" fontSize="10.5" fontWeight="800">3. TAX &amp; ACCOUNTING CLASSIFICATION: CAPEX VS. OPEX</text>

            <rect x="38" y="190" width="380" height="78" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <text x="54" y="212" fill="#1E3A8A" fontSize="11.5" fontWeight="900">CapEx — Capital Expenditure (HARDWARE)</text>
            <text x="54" y="232" fill="#334155" fontSize="9.8" fontWeight="600">Physical servers, laptops, switches — DEPRECIATES over time</text>
            <path d="M56 256 L160 250 L260 242 L380 256" stroke="#1E64B5" strokeWidth="2.5" />

            <rect x="442" y="190" width="380" height="78" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="458" y="212" fill="#115E59" fontSize="11.5" fontWeight="900">OpEx — Operating Expense (SOFTWARE / CLOUD)</text>
            <text x="458" y="232" fill="#334155" fontSize="9.8" fontWeight="600">SaaS, subscriptions &amp; cloud bills — NO depreciation, taxed differently</text>
            <line x1="460" y1="252" x2="790" y2="252" stroke="#0E8A86" strokeWidth="2.5" strokeDasharray="8 5" />
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.2 — SCENE 7: COMPONENT-LEVEL ENUMERATION, TAGGING & CMDB
         ==================================================================== */}
      {concept.id === '4.2-enumeration-cmdb' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Exploded Workstation Sub-Components */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="272" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="272" height="30" rx="14" fill="#0E8A86" />
            <rect x="20" y="38" width="272" height="12" fill="#0E8A86" />
            <text x="156" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. COMPONENT-LEVEL ENUMERATION</text>
            <text x="156" y="70" textAnchor="middle" fill="#115E59" fontSize="9.6" fontWeight="800">One Workstation Broken Into Parts:</text>
            {[
              { x: 36, y: 86, label: 'CPU', sub: 'Model & Serial' },
              { x: 162, y: 86, label: 'RAM', sub: 'DIMM Capacity' },
              { x: 36, y: 152, label: 'NVMe / HDD', sub: 'Drive Serial #' },
              { x: 162, y: 152, label: 'NIC / Periph', sub: 'MAC & Monitors' },
            ].map((p) => (
              <g key={p.label}>
                <rect x={p.x} y={p.y} width="114" height="52" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.6" />
                <text x={p.x + 57} y={p.y + 23} textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace">{p.label}</text>
                <text x={p.x + 57} y={p.y + 40} textAnchor="middle" fill="#475569" fontSize="8.6">{p.sub}</text>
              </g>
            ))}
            <rect x="36" y="220" width="240" height="44" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="156" y="239" textAnchor="middle" fill="#92400E" fontSize="9.2" fontWeight="800">EXAM DISTINCTION</text>
            <text x="156" y="254" textAnchor="middle" fill="#78350F" fontSize="8.5">Hardware parts—not just network IP scan!</text>
          </g>

          <path id="enum42-p1" className={activeStep >= 1 ? 'scene-draw-path' : ''} d="M294 150 H334" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="340,150 330,144 330,156" fill="#0E8A86" />
          {activeStep === 1 && <circle data-packet-path="#enum42-p1" r="5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 1: Physical Barcode / RFID Tagging */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="342" y="20" width="188" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="342" y="20" width="188" height="30" rx="14" fill="#1E64B5" />
            <rect x="342" y="38" width="188" height="12" fill="#1E64B5" />
            <text x="436" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. ASSET TAGS</text>
            {/* Barcode Graphic */}
            <rect x="366" y="76" width="140" height="68" rx="9" fill="#F8FAFC" stroke="#1E64B5" strokeWidth="1.8" />
            {[380, 388, 394, 404, 412, 418, 428, 438, 444, 454, 464, 472, 482, 490].map((bx, i) => (
              <rect key={bx} x={bx} y="88" width={i % 3 === 0 ? 4 : 2} height="34" fill="#0F172A" />
            ))}
            <text x="436" y="135" textAnchor="middle" fill="#1E3A8A" fontSize="8.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">TAG-SY0701-8842</text>
            <text x="436" y="176" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">Barcodes • RFID • Serials</text>
            <text x="436" y="200" textAnchor="middle" fill="#475569" fontSize="9">Physical Security Control</text>
            <text x="436" y="220" textAnchor="middle" fill="#1E64B5" fontSize="9.2" fontWeight="700">Aids Lost / Stolen Recovery</text>
          </g>

          <path id="enum42-p2" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M532 150 H566" stroke="#1E64B5" strokeWidth="3" />
          <polygon points="572,150 562,144 562,156" fill="#1E64B5" />
          {activeStep === 2 && <circle data-packet-path="#enum42-p2" r="5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 2 & Step 3: CMDB Hub & Software License Compliance */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="574" y="20" width="266" height="122" rx="14" fill="#18293D" stroke={hi(2, '#14B8A6')} strokeWidth={sw(2)} />
            <text x="707" y="48" textAnchor="middle" fill="#5EEAD4" fontSize="11.5" fontWeight="900">3. CENTRAL CMDB HUB</text>
            <text x="707" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="700">Help Desk Ticket Auto-Population</text>
            <text x="707" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="9">Displays user’s exact CPU/RAM/SSD</text>
            <text x="707" y="118" textAnchor="middle" fill="#FDE68A" fontSize="9.2" fontWeight="800">✓ Detects Unmanaged Shadow IT</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="574" y="158" width="266" height="122" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="574" y="158" width="266" height="28" rx="14" fill="#7D3FA0" />
            <rect x="574" y="174" width="266" height="12" fill="#7D3FA0" />
            <text x="707" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">4. LICENSE &amp; SAM COMPLIANCE</text>
            <text x="707" y="212" textAnchor="middle" fill="#581C87" fontSize="10.5" fontWeight="800">Track Seat Counts &amp; Versions</text>
            <text x="707" y="234" textAnchor="middle" fill="#475569" fontSize="9.2">Prevent Vendor True-Up Penalties</text>
            <text x="707" y="256" textAnchor="middle" fill="#7D3FA0" fontSize="9.2" fontWeight="700">Reclaim Seats on Offboarding</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.2 — SCENE 8: LIFECYCLE MAINTENANCE & DATA RETENTION POLICIES
         ==================================================================== */}
      {concept.id === '4.2-lifecycle-retention' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Maintenance & EOL/EOS */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="20" y="24" width="194" height="30" rx="14" fill="#DF6B27" />
            <rect x="20" y="42" width="194" height="12" fill="#DF6B27" />
            <text x="117" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. ACTIVE CARE &amp; EOL</text>
            <text x="117" y="84" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="800">Patch &amp; Drift Control</text>
            <rect x="36" y="102" width="162" height="58" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.6" />
            <text x="117" y="124" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">EOL / EOS Watch</text>
            <text x="117" y="144" textAnchor="middle" fill="#475569" fontSize="8.6">Replace Before Patches Stop</text>
            <text x="117" y="198" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Prevent Permanent</text>
            <text x="117" y="216" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Unpatched Legacy Risk</text>
          </g>

          {/* Step 1: Center Retention Clock */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="234" y="24" width="214" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="234" y="24" width="214" height="30" rx="14" fill="#1E64B5" />
            <rect x="234" y="42" width="214" height="12" fill="#1E64B5" />
            <text x="341" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. LEGAL RETENTION CLOCK</text>
            <circle cx="341" cy="134" r="46" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="3" />
            <line x1="341" y1="134" x2="341" y2="102" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="341" y1="134" x2="368" y2="146" stroke="#DF6B27" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="341" cy="134" r="4.5" fill="#1E3A8A" />
            <text x="341" y="206" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800">Emails • Financial • Logs</text>
            <text x="341" y="226" textAnchor="middle" fill="#475569" fontSize="8.8">Preserve per Regulatory Law;</text>
            <text x="341" y="243" textAnchor="middle" fill="#475569" fontSize="8.8">Purge Safely When Expired</text>
          </g>

          {/* Step 2: Originals, Copies & DR Backups Fan-Out */}
          {[
            { y: 66, label: 'ORIGINALS', sub: 'Primary Live Servers' },
            { y: 146, label: 'USER COPIES', sub: 'Shares & Cloud Replicas' },
            { y: 226, label: 'DR BACKUPS', sub: 'Off-Site & Deletion Recovery' },
          ].map((b, i) => (
            <g key={b.label} onClick={() => onSelectStep(2)} className="cursor-pointer" opacity={dim(2)}>
              <path
                id={`ret42-p${i}`}
                className={activeStep === 2 ? 'scene-draw-path' : ''}
                d={`M450 146 C474 146, 474 ${b.y}, 498 ${b.y}`}
                stroke="#0E8A86"
                strokeWidth="2.6"
              />
              {activeStep === 2 && <circle data-packet-path={`#ret42-p${i}`} r="4.5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.5" />}
              <rect x="502" y={b.y - 26} width="166" height="52" rx="10" fill="#F0FDFA" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
              <text x="585" y={b.y - 4} textAnchor="middle" fill="#115E59" fontSize="10.2" fontWeight="900">{b.label}</text>
              <text x="585" y={b.y + 14} textAnchor="middle" fill="#475569" fontSize="8.5">{b.sub}</text>
            </g>
          ))}

          {/* Step 3: Classification & Reassignment Wipe */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="688" y="24" width="152" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="688" y="24" width="152" height="30" rx="14" fill="#7D3FA0" />
            <rect x="688" y="42" width="152" height="12" fill="#7D3FA0" />
            <text x="764" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">4. REASSIGN WIPE</text>
            <text x="764" y="88" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="800">Classification</text>
            <text x="764" y="106" textAnchor="middle" fill="#475569" fontSize="8.8">Sets Retention Years</text>
            <rect x="702" y="130" width="124" height="72" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="764" y="154" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Partial Wipe</text>
            <text x="764" y="172" textAnchor="middle" fill="#475569" fontSize="8.5">Sanitize Prior User</text>
            <text x="764" y="188" textAnchor="middle" fill="#7D3FA0" fontSize="8.5" fontWeight="800">+ Update CMDB</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.2 — SCENE 9: SANITIZATION VS. ELECTROMAGNETIC DEGAUSSING
         ==================================================================== */}
      {concept.id === '4.2-sanitization-degaussing' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Clearing / Wiping */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="194" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="194" height="30" rx="14" fill="#0E8A86" />
            <rect x="20" y="38" width="194" height="12" fill="#0E8A86" />
            <text x="117" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. CLEARING / WIPE</text>
            <text x="117" y="88" textAnchor="middle" fill="#115E59" fontSize="11" fontWeight="900">Overwrite 0s / 1s</text>
            <rect x="38" y="106" width="158" height="44" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.5" />
            <text x="117" y="126" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">0000 0000 0000</text>
            <text x="117" y="142" textAnchor="middle" fill="#475569" fontSize="8.2">Magnetic Sectors Cleared</text>
            <text x="117" y="186" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="900">✓ DRIVE REUSABLE</text>
            <text x="117" y="208" textAnchor="middle" fill="#475569" fontSize="8.8">Internal Reassignment</text>
          </g>

          {/* Step 1: Crypto-Erase for SSDs */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="228" y="20" width="196" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="228" y="20" width="196" height="30" rx="14" fill="#1E64B5" />
            <rect x="228" y="38" width="196" height="12" fill="#1E64B5" />
            <text x="326" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. CRYPTO-ERASE (SSD)</text>
            <rect x="246" y="72" width="160" height="58" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="326" y="95" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Destroy AES Key</text>
            <text x="326" y="114" textAnchor="middle" fill="#475569" fontSize="8.5">Ciphertext Instantly Useless</text>
            <text x="326" y="164" textAnchor="middle" fill="#1E64B5" fontSize="10" fontWeight="900">BEST FOR SSD / FLASH</text>
            <text x="326" y="186" textAnchor="middle" fill="#475569" fontSize="8.6">Bypasses Wear-Leveling</text>
            <text x="326" y="206" textAnchor="middle" fill="#475569" fontSize="8.6">&amp; Works on Cloud Volumes</text>
          </g>

          {/* Step 2: Electromagnetic Degaussing EXAM TRAP */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="438" y="20" width="222" height="260" rx="14" fill="#FFFBEB" stroke={hi(2, '#D97706')} strokeWidth={sw(2)} />
            <rect x="438" y="20" width="222" height="30" rx="14" fill="#D97706" />
            <rect x="438" y="38" width="222" height="12" fill="#D97706" />
            <text x="549" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. DEGAUSSING (MAGNETIC)</text>
            {/* Horseshoe Magnet Illustration */}
            <path d="M518 76 V110 A31 31 0 0 0 580 110 V76" stroke="#DC2626" strokeWidth="12" strokeLinecap="butt" />
            <rect x="512" y="68" width="12" height="12" fill="#94A3B8" />
            <rect x="574" y="68" width="12" height="12" fill="#94A3B8" />
            <text x="549" y="166" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="900">✓ Spinning HDD &amp; Tape</text>
            <text x="549" y="184" textAnchor="middle" fill="#78350F" fontSize="8.6">Destroys Drive Servo Tracks</text>
            <rect x="454" y="202" width="190" height="58" rx="9" fill="#DC2626" />
            <text x="549" y="224" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">✕ INEFFECTIVE ON SSDs!</text>
            <text x="549" y="244" textAnchor="middle" fill="#FEE2E2" fontSize="8.5">Flash cells are non-magnetic</text>
          </g>

          {/* Step 3: Sensitivity Decision Gate */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="674" y="20" width="166" height="260" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="674" y="20" width="166" height="30" rx="14" fill="#7D3FA0" />
            <rect x="674" y="38" width="166" height="12" fill="#7D3FA0" />
            <text x="757" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. POLICY GATE</text>
            <text x="757" y="84" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">Stop Data Remanence</text>
            <rect x="688" y="102" width="138" height="56" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.4" />
            <text x="757" y="124" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="800">Internal Reuse?</text>
            <text x="757" y="142" textAnchor="middle" fill="#475569" fontSize="8.3">Wipe / Crypto-Erase</text>
            <rect x="688" y="172" width="138" height="66" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.4" />
            <text x="757" y="195" textAnchor="middle" fill="#581C87" fontSize="9.2" fontWeight="800">Leaving Custody?</text>
            <text x="757" y="213" textAnchor="middle" fill="#475569" fontSize="8.3">Escalate to Physical</text>
            <text x="757" y="227" textAnchor="middle" fill="#7D3FA0" fontSize="8.3" fontWeight="800">Destruction + Cert</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.2 — SCENE 10: PHYSICAL DESTRUCTION, VENDORS & CERTIFICATES
         ==================================================================== */}
      {concept.id === '4.2-destruction-certificates' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Shredding & Pulverizing */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="24" width="192" height="250" rx="14" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="20" y="24" width="192" height="30" rx="14" fill="#7D3FA0" />
            <rect x="20" y="42" width="192" height="12" fill="#7D3FA0" />
            <text x="116" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. SHRED &amp; PULVERIZE</text>
            <rect x="44" y="78" width="144" height="58" rx="9" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="116" y="102" textAnchor="middle" fill="#581C87" fontSize="10.5" fontWeight="900">Industrial Shredder</text>
            <text x="116" y="120" textAnchor="middle" fill="#475569" fontSize="8.6">Slices Platters &amp; NAND</text>
            <rect x="44" y="150" width="144" height="58" rx="9" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="116" y="174" textAnchor="middle" fill="#581C87" fontSize="10.5" fontWeight="900">Pulverizer</text>
            <text x="116" y="192" textAnchor="middle" fill="#475569" fontSize="8.6">Crushes to Fine Particles</text>
            <text x="116" y="244" textAnchor="middle" fill="#059669" fontSize="9.8" fontWeight="900">✓ WORKS ON HDD + SSD</text>
          </g>

          {/* Step 1: Drill, Hammer & Incineration */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="228" y="24" width="192" height="250" rx="14" fill="#FFFFFF" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <rect x="228" y="24" width="192" height="30" rx="14" fill="#DF6B27" />
            <rect x="228" y="42" width="192" height="12" fill="#DF6B27" />
            <text x="324" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. DRILL &amp; INCINERATE</text>
            <rect x="248" y="78" width="152" height="64" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.6" />
            <text x="324" y="102" textAnchor="middle" fill="#9A3412" fontSize="10.2" fontWeight="900">Drilling / Hammering</text>
            <text x="324" y="122" textAnchor="middle" fill="#475569" fontSize="8.5">Small-Batch Platter Puncture</text>
            <rect x="248" y="156" width="152" height="64" rx="9" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
            <text x="324" y="180" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="900">Incineration</text>
            <text x="324" y="200" textAnchor="middle" fill="#7F1D1D" fontSize="8.5">Melts Classified Media</text>
          </g>

          <path id="des42-p2" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M422 150 H452" stroke="#1E64B5" strokeWidth="3" />
          <polygon points="458,150 448,144 448,156" fill="#1E64B5" />
          {activeStep === 2 && <circle data-packet-path="#des42-p2" r="5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 2: Bonded 3rd-Party Vendor */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="460" y="24" width="174" height="250" rx="14" fill="#FFFFFF" stroke={hi(2, '#1E64B5')} strokeWidth={sw(2)} />
            <rect x="460" y="24" width="174" height="30" rx="14" fill="#1E64B5" />
            <rect x="460" y="42" width="174" height="12" fill="#1E64B5" />
            <text x="547" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. 3RD-PARTY VENDOR</text>
            <rect x="478" y="84" width="138" height="66" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="547" y="108" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">On-Site Shred Truck</text>
            <text x="547" y="128" textAnchor="middle" fill="#475569" fontSize="8.5">Bulk Enterprise Scale</text>
            <text x="547" y="182" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">Chain of Custody</text>
            <text x="547" y="202" textAnchor="middle" fill="#475569" fontSize="8.8">Witnessed Serial Check</text>
            <text x="547" y="220" textAnchor="middle" fill="#1E64B5" fontSize="8.8" fontWeight="700">Zero Transit Exposure</text>
          </g>

          <path id="des42-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M636 150 H662" stroke="#D97706" strokeWidth="3" />
          <polygon points="668,150 658,144 658,156" fill="#D97706" />
          {activeStep === 3 && <circle data-packet-path="#des42-p3" r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 3: Certificate of Destruction */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="670" y="24" width="170" height="250" rx="14" fill="#18293D" stroke={hi(3, '#F59E0B')} strokeWidth={sw(3)} />
            <text x="755" y="54" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="900">4. CERTIFICATE OF</text>
            <text x="755" y="70" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="900">DESTRUCTION</text>
            <rect x="688" y="88" width="134" height="104" rx="10" fill="#FFFFFF" />
            <text x="755" y="110" textAnchor="middle" fill="#18293D" fontSize="9.2" fontWeight="900">OFFICIAL AUDIT LOG</text>
            <text x="702" y="130" fill="#475569" fontSize="8.2">• Serial Numbers List</text>
            <text x="702" y="146" fill="#475569" fontSize="8.2">• Method &amp; Timestamp</text>
            <text x="702" y="162" fill="#475569" fontSize="8.2">• Witness Signature</text>
            <circle cx="792" cy="174" r="13" fill="#D97706" />
            <text x="792" y="177.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">✓</text>
            <text x="755" y="220" textAnchor="middle" fill="#5EEAD4" fontSize="9.2" fontWeight="800">CMDB → Decommissioned</text>
            <text x="755" y="240" textAnchor="middle" fill="#CBD5E1" fontSize="8.4">HIPAA / PCI / GDPR Proof</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.3 — SCENE 11: SCANNING AXES, FUZZING & THREAT INTELLIGENCE
         ==================================================================== */}
      {concept.id === '4.3-scanning-threat-intel' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 2x2 Independent Scan Matrix */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="388" height="156" rx="13" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="18" width="388" height="28" rx="13" fill="#1E64B5" />
            <rect x="20" y="34" width="388" height="12" fill="#1E64B5" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. CRED/NON-CRED × INTERNAL/EXTERNAL (INDEPENDENT!)</text>
            <rect x="34" y="56" width="174" height="48" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
            <text x="121" y="75" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900">Internal + Credentialed</text>
            <text x="121" y="92" textAnchor="middle" fill="#475569" fontSize="8.2">Deep local patch &amp; registry check</text>
            <rect x="220" y="56" width="174" height="48" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
            <text x="307" y="75" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="900">Internal + Non-Cred</text>
            <text x="307" y="92" textAnchor="middle" fill="#78350F" fontSize="8.2">Valid! Unauth insider view</text>
            <rect x="34" y="114" width="174" height="48" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
            <text x="121" y="133" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="900">External + Credentialed</text>
            <text x="121" y="150" textAnchor="middle" fill="#78350F" fontSize="8.2">Valid! Auth cloud/SSH scan</text>
            <rect x="220" y="114" width="174" height="48" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
            <text x="307" y="133" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900">External + Non-Cred</text>
            <text x="307" y="150" textAnchor="middle" fill="#475569" fontSize="8.2">Internet perimeter banners</text>
          </g>

          {/* Step 1: Signature Updates & Package Verification */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="20" y="186" width="190" height="96" rx="13" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="20" y="186" width="190" height="26" rx="13" fill="#0E8A86" />
            <rect x="20" y="200" width="190" height="12" fill="#0E8A86" />
            <text x="115" y="203" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="800">2. SIGNATURES &amp; PACKAGES</text>
            <text x="115" y="234" textAnchor="middle" fill="#115E59" fontSize="9.6" fontWeight="800">Update Plugins Pre-Scan</text>
            <text x="115" y="252" textAnchor="middle" fill="#475569" fontSize="8.5">Port Scans + Lab Package Check</text>
            <text x="115" y="269" textAnchor="middle" fill="#0E8A86" fontSize="8.4" fontWeight="700">Flags Unsupported / EOL OS</text>
          </g>

          {/* Step 2: SAST / DAST & CERT BFF Fuzzing */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="220" y="186" width="188" height="96" rx="13" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="220" y="186" width="188" height="26" rx="13" fill="#7D3FA0" />
            <rect x="220" y="200" width="188" height="12" fill="#7D3FA0" />
            <text x="314" y="203" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="800">3. FUZZING &amp; CODE TESTS</text>
            <text x="314" y="234" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="800">SAST + DAST + Fuzzing</text>
            <text x="314" y="252" textAnchor="middle" fill="#475569" fontSize="8.5">Fault Injection (CERT BFF)</text>
            <text x="314" y="269" textAnchor="middle" fill="#7D3FA0" fontSize="8.4" fontWeight="700">Surfaces Runtime Crashes</text>
          </g>

          {/* Step 3: Threat Intelligence 4-Feed Panel */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="430" y="18" width="410" height="264" rx="14" fill="#18293D" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <text x="635" y="48" textAnchor="middle" fill="#FDBA74" fontSize="11.5" fontWeight="900">4. THREAT INTELLIGENCE SOURCES</text>
            {[
              { y: 66, t: 'OSINT & Vendor Bulletins', d: 'Public advisories, CVE feeds, security blogs' },
              { y: 118, t: 'Commercial / Proprietary Feeds', d: 'Curated enterprise IOCs & adversary tracking' },
              { y: 170, t: 'Threat Sharing (Cyber Threat Alliance)', d: 'Industry CTA peer intelligence exchange' },
              { y: 222, t: 'Dark Web Overlay Monitoring', d: 'Forums, TTPs, credential markets, brand abuse' },
            ].map((f, i) => (
              <g key={f.t}>
                <path
                  id={`ti43-p${i}`}
                  className={activeStep === 3 ? 'scene-draw-path' : ''}
                  d={`M430 ${f.y + 20} H452`}
                  stroke="#F97316"
                  strokeWidth="2.5"
                />
                <rect x="454" y={f.y} width="366" height="42" rx="9" fill="#233852" stroke="#3B82F6" strokeWidth="1.2" />
                <text x="470" y={f.y + 18} fill="#FFFFFF" fontSize="10.2" fontWeight="800">{f.t}</text>
                <text x="470" y={f.y + 34} fill="#CBD5E1" fontSize="8.8">{f.d}</text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.3 — SCENE 12: PEN TESTING, ROE, POST-EXPLOITATION & BUG BOUNTY
         ==================================================================== */}
      {concept.id === '4.3-pentest-bug-bounty' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Signed RoE & NIST SP 800-115 */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="24" width="194" height="250" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="42" width="194" height="12" fill="#1E64B5" />
            <text x="117" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. RULES OF ENGAGEMENT</text>
            <rect x="36" y="70" width="162" height="26" rx="13" fill="#18293D" />
            <text x="117" y="86.5" textAnchor="middle" fill="#5EEAD4" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">NIST SP 800-115</text>
            <text x="36" y="122" fill="#0F172A" fontSize="9.5" fontWeight="700">• In/Out-of-Scope IP Ranges</text>
            <text x="36" y="144" fill="#0F172A" fontSize="9.5" fontWeight="700">• Permitted Test Types &amp; Hours</text>
            <text x="36" y="166" fill="#0F172A" fontSize="9.5" fontWeight="700">• Emergency Contact Escalation</text>
            <text x="36" y="188" fill="#0F172A" fontSize="9.5" fontWeight="700">• Sensitive Data Handling Rules</text>
            <rect x="36" y="216" width="162" height="38" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.5" />
            <text x="117" y="239" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900">SIGNED AUTH FIRST!</text>
          </g>

          <path id="pen43-p1" className={activeStep >= 1 ? 'scene-draw-path' : ''} d="M216 148 H246" stroke="#7D3FA0" strokeWidth="3" />
          <polygon points="252,148 242,142 242,154" fill="#7D3FA0" />
          {activeStep === 1 && <circle data-packet-path="#pen43-p1" r="5" fill="#9333EA" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 1: Active Validation & Stability Risk */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="254" y="24" width="166" height="250" rx="14" fill="#FFFFFF" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <rect x="254" y="24" width="166" height="30" rx="14" fill="#DF6B27" />
            <rect x="254" y="42" width="166" height="12" fill="#DF6B27" />
            <text x="337" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. ACTIVE VALIDATION</text>
            <text x="337" y="92" textAnchor="middle" fill="#9A3412" fontSize="10.2" fontWeight="900">Beyond Passive Scan</text>
            <text x="337" y="116" textAnchor="middle" fill="#334155" fontSize="9">Confirms real control</text>
            <text x="337" y="132" textAnchor="middle" fill="#334155" fontSize="9">bypass feasibility</text>
            <rect x="270" y="160" width="134" height="86" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
            <text x="337" y="186" textAnchor="middle" fill="#991B1B" fontSize="9.8" fontWeight="900">STABILITY RISK</text>
            <text x="337" y="206" textAnchor="middle" fill="#7F1D1D" fontSize="8.6">Can crash fragile</text>
            <text x="337" y="222" textAnchor="middle" fill="#7F1D1D" fontSize="8.6">production services!</text>
          </g>

          <path id="pen43-p2" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M422 148 H448" stroke="#7D3FA0" strokeWidth="3" />
          <polygon points="454,148 444,142 444,154" fill="#7D3FA0" />
          {activeStep === 2 && <circle data-packet-path="#pen43-p2" r="5" fill="#9333EA" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 2: Conceptual Post-Exploitation Concepts */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="456" y="24" width="212" height="250" rx="14" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="456" y="24" width="212" height="30" rx="14" fill="#7D3FA0" />
            <rect x="456" y="42" width="212" height="12" fill="#7D3FA0" />
            <text x="562" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. ASSESSMENT CONCEPTS</text>
            {[
              { y: 72, t: 'Lateral Movement', d: 'Testing east-west subnet reach' },
              { y: 138, t: 'Persistence', d: 'Detecting unauthorized re-entry' },
              { y: 204, t: 'Pivoting', d: 'Using relay host to reach deeper VLAN' },
            ].map((c) => (
              <g key={c.t}>
                <rect x="470" y={c.y} width="184" height="54" rx="9" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.5" />
                <text x="562" y={c.y + 22} textAnchor="middle" fill="#581C87" fontSize="10.2" fontWeight="900">{c.t}</text>
                <text x="562" y={c.y + 40} textAnchor="middle" fill="#475569" fontSize="8.6">{c.d}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Bug Bounty & Responsible Disclosure */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="684" y="24" width="156" height="250" rx="14" fill="#FFFFFF" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <rect x="684" y="24" width="156" height="30" rx="14" fill="#0E8A86" />
            <rect x="684" y="42" width="156" height="12" fill="#0E8A86" />
            <text x="762" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">4. BUG BOUNTY / VDP</text>
            <rect x="698" y="76" width="128" height="72" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.6" />
            <text x="762" y="100" textAnchor="middle" fill="#115E59" fontSize="10" fontWeight="900">Bug Bounty</text>
            <text x="762" y="119" textAnchor="middle" fill="#475569" fontSize="8.4">Scoped Crowdsourced</text>
            <text x="762" y="134" textAnchor="middle" fill="#475569" fontSize="8.4">Researcher Rewards</text>
            <rect x="698" y="166" width="128" height="86" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.6" />
            <text x="762" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="9.6" fontWeight="900">Responsible</text>
            <text x="762" y="205" textAnchor="middle" fill="#1E3A8A" fontSize="9.6" fontWeight="900">Disclosure</text>
            <text x="762" y="226" textAnchor="middle" fill="#475569" fontSize="8.2">Private Vendor Fix</text>
            <text x="762" y="240" textAnchor="middle" fill="#475569" fontSize="8.2">Before Public Release</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.3 — SCENE 13: CVE, CVSS GAUGE & FALSE NEGATIVE TRAP
         ==================================================================== */}
      {concept.id === '4.3-cve-cvss-false-negatives' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: CVE + NVD + CISA KEV */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="186" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="186" height="30" rx="14" fill="#0E8A86" />
            <rect x="20" y="38" width="186" height="12" fill="#0E8A86" />
            <text x="113" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. CVE / NVD / KEV</text>
            <rect x="36" y="72" width="154" height="52" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.5" />
            <text x="113" y="94" textAnchor="middle" fill="#115E59" fontSize="10.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">CVE-ID + NVD</text>
            <text x="113" y="112" textAnchor="middle" fill="#475569" fontSize="8.4">Universal Vuln Catalog</text>
            <rect x="36" y="140" width="154" height="72" rx="9" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.8" />
            <text x="113" y="164" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="900">CISA KEV</text>
            <text x="113" y="183" textAnchor="middle" fill="#7F1D1D" fontSize="8.5">Known Exploited in Wild</text>
            <text x="113" y="200" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="800">Fast-Track Priority!</text>
          </g>

          {/* Step 1: CVSS 0-10 Scale */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="220" y="20" width="204" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="220" y="20" width="204" height="30" rx="14" fill="#1E64B5" />
            <rect x="220" y="38" width="204" height="12" fill="#1E64B5" />
            <text x="322" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. CVSS SCALE (0 – 10)</text>
            {[
              { y: 74, w: 72, c: '#16A34A', t: 'Low 0.1–3.9' },
              { y: 112, w: 112, c: '#D97706', t: 'Med 4.0–6.9' },
              { y: 150, w: 144, c: '#EA580C', t: 'High 7.0–8.9' },
              { y: 188, w: 170, c: '#DC2626', t: 'Crit 9.0–10.0' },
            ].map((b) => (
              <g key={b.t}>
                <rect x="236" y={b.y} width={b.w} height="24" rx="6" fill={b.c} />
                <text x="244" y={b.y + 15.5} fill="#FFFFFF" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">{b.t}</text>
              </g>
            ))}
            <text x="322" y="246" textAnchor="middle" fill="#1E3A8A" fontSize="9.2" fontWeight="800">CVSS v2.0 → v3.x / v4</text>
            <text x="322" y="264" textAnchor="middle" fill="#475569" fontSize="8.4">Adjust for Asset Criticality</text>
          </g>

          {/* Step 2: False Positive vs False Negative TRAP */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="438" y="20" width="218" height="260" rx="14" fill="#FFFBEB" stroke={hi(2, '#D97706')} strokeWidth={sw(2)} />
            <rect x="438" y="20" width="218" height="30" rx="14" fill="#D97706" />
            <rect x="438" y="38" width="218" height="12" fill="#D97706" />
            <text x="547" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. FN VS. FP EXAM TRAP</text>
            <rect x="454" y="66" width="186" height="62" rx="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="547" y="88" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="900">False Positive (Noise)</text>
            <text x="547" y="106" textAnchor="middle" fill="#64748B" fontSize="8.5">Reports flaw that isn’t real</text>
            <text x="547" y="120" textAnchor="middle" fill="#64748B" fontSize="8.2">Wastes analyst time</text>

            <rect x="454" y="140" width="186" height="72" rx="9" fill="#DC2626" />
            <text x="547" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">FALSE NEGATIVE (WORSE!)</text>
            <text x="547" y="182" textAnchor="middle" fill="#FEE2E2" fontSize="8.6">Real flaw completely missed!</text>
            <text x="547" y="198" textAnchor="middle" fill="#FDE68A" fontSize="8.6" fontWeight="800">Silent Exposure → Breach</text>

            <rect x="454" y="224" width="186" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="547" y="248" textAnchor="middle" fill="#92400E" fontSize="9.4" fontWeight="900">LOW / INFO ≠ FALSE POS!</text>
          </g>

          {/* Step 3: Exposure Factor & Risk Tolerance */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="670" y="20" width="170" height="260" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="670" y="20" width="170" height="30" rx="14" fill="#7D3FA0" />
            <rect x="670" y="38" width="170" height="12" fill="#7D3FA0" />
            <text x="755" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">4. EXPOSURE &amp; RISK</text>
            <text x="755" y="84" textAnchor="middle" fill="#581C87" fontSize="10.2" fontWeight="900">Exposure Factor (EF)</text>
            <rect x="688" y="98" width="134" height="44" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.5" />
            <text x="755" y="118" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace">50% vs. 100%</text>
            <text x="755" y="134" textAnchor="middle" fill="#475569" fontSize="8.2">Asset Loss Percentage</text>
            <text x="755" y="176" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Public Cloud vs. Lab</text>
            <text x="755" y="198" textAnchor="middle" fill="#475569" fontSize="8.6">Revenue Impact &amp;</text>
            <text x="755" y="214" textAnchor="middle" fill="#475569" fontSize="8.6">Patch Speed vs. Testing</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.3 — SCENE 14: REMEDIATION, SEGMENTATION & CYBER INSURANCE
         ==================================================================== */}
      {concept.id === '4.3-remediation-compensating' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 20,
              color: '#DF6B27',
              bg: '#FFF7ED',
              head: '1. PATCHING VELOCITY',
              t1: 'Scheduled Windows',
              t2: 'vs. Out-of-Band Emergency',
              t3: 'Urgent zero-days bypass normal cycle',
            },
            {
              idx: 1,
              x: 228,
              color: '#1E64B5',
              bg: '#EFF6FF',
              head: '2. VIRTUAL PATCHING',
              t1: 'WAF / IPS / NGFW Rules',
              t2: 'Compensating Control',
              t3: 'Shields unpatchable legacy apps inline',
            },
            {
              idx: 2,
              x: 436,
              color: '#0E8A86',
              bg: '#F0FDFA',
              head: '3. SEGMENTATION',
              t1: 'Physical: Air Gap',
              t2: 'Logical: VLAN + NGFW',
              t3: 'Isolates EOL / high-risk hosts',
            },
            {
              idx: 3,
              x: 644,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              head: '4. EXEMPT & INSURE',
              t1: 'Committee Governance',
              t2: 'Cyber Insurance (Transfer)',
              t3: 'Check exclusions: intentional / wires',
            },
          ].map((b, i) => (
            <g key={b.head}>
              {i > 0 && (
                <path
                  id={`rem43-p${i}`}
                  className={activeStep === i ? 'scene-draw-path' : ''}
                  d={`M${b.x - 16} 148 H${b.x - 2}`}
                  stroke={b.color}
                  strokeWidth="3"
                />
              )}
              <g onClick={() => onSelectStep(b.idx)} className={`cursor-pointer ${activeStep === b.idx ? 'scene-pop-node' : ''}`} opacity={dim(b.idx)}>
                <rect x={b.x} y="26" width="194" height="248" rx="14" fill="#FFFFFF" stroke={hi(b.idx, b.color)} strokeWidth={sw(b.idx)} />
                <rect x={b.x} y="26" width="194" height="32" rx="14" fill={b.color} />
                <rect x={b.x} y="46" width="194" height="12" fill={b.color} />
                <text x={b.x + 97} y="47" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{b.head}</text>
                <rect x={b.x + 14} y="78" width="166" height="168" rx="10" fill={b.bg} stroke={b.color} strokeWidth="1.4" />
                <text x={b.x + 97} y="114" textAnchor="middle" fill="#0F172A" fontSize="10.8" fontWeight="900">{b.t1}</text>
                <text x={b.x + 97} y="150" textAnchor="middle" fill={b.color} fontSize="10" fontWeight="800">{b.t2}</text>
                <text x={b.x + 97} y="196" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="600">{b.t3}</text>
              </g>
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.3 — SCENE 15: VALIDATION RESCANNING, AUDITS & PATCH METRICS
         ==================================================================== */}
      {concept.id === '4.3-validation-metrics-loop' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Verification Rescan */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="24" width="186" height="210" rx="14" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="20" y="24" width="186" height="30" rx="14" fill="#7D3FA0" />
            <rect x="20" y="42" width="186" height="12" fill="#7D3FA0" />
            <text x="113" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. VERIFY RESCAN</text>
            <circle cx="113" cy="118" r="34" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
            <path d="M98 118 L109 129 L130 106" stroke="#059669" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="113" y="178" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="900">Confirm CVE Closed</text>
            <text x="113" y="198" textAnchor="middle" fill="#475569" fontSize="8.6">Catches Missed Reboots</text>
            <text x="113" y="214" textAnchor="middle" fill="#475569" fontSize="8.6">&amp; Failed Installs</text>
          </g>

          <path id="val43-p1" className={activeStep >= 1 ? 'scene-draw-path' : ''} d="M208 130 H236" stroke="#1E64B5" strokeWidth="3" />
          {activeStep === 1 && <circle data-packet-path="#val43-p1" r="4.8" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 1: Independent Audit */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="238" y="24" width="186" height="210" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="238" y="24" width="186" height="30" rx="14" fill="#1E64B5" />
            <rect x="238" y="42" width="186" height="12" fill="#1E64B5" />
            <text x="331" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. THIRD-PARTY AUDIT</text>
            <text x="331" y="106" textAnchor="middle" fill="#1E3A8A" fontSize="10.8" fontWeight="900">Independent Verify</text>
            <text x="331" y="132" textAnchor="middle" fill="#334155" fontSize="9.2">Objective Pen Tests &amp;</text>
            <text x="331" y="150" textAnchor="middle" fill="#334155" fontSize="9.2">Exemption Validation</text>
            <rect x="256" y="176" width="150" height="34" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.5" />
            <text x="331" y="197" textAnchor="middle" fill="#1E3A8A" fontSize="9.2" fontWeight="800">Zero Internal Bias</text>
          </g>

          <path id="val43-p2" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M426 130 H452" stroke="#0E8A86" strokeWidth="3" />
          {activeStep === 2 && <circle data-packet-path="#val43-p2" r="4.8" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 2: Patch Management Report KPIs */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="454" y="24" width="206" height="210" rx="14" fill="#18293D" stroke={hi(2, '#14B8A6')} strokeWidth={sw(2)} />
            <text x="557" y="50" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="900">3. PATCH REPORT KPIs</text>
            <text x="470" y="84" fill="#FFFFFF" fontSize="9.5" fontWeight="700">Patched / Unpatched Ratio</text>
            <rect x="470" y="92" width="174" height="10" rx="5" fill="#334155" />
            <rect x="470" y="92" width="152" height="10" rx="5" fill="#14B8A6" />
            <text x="470" y="130" fill="#FFFFFF" fontSize="9.5" fontWeight="700">Install Errors &amp; Exemptions</text>
            <rect x="470" y="138" width="174" height="10" rx="5" fill="#334155" />
            <rect x="470" y="138" width="38" height="10" rx="5" fill="#F97316" />
            <text x="470" y="176" fill="#FFFFFF" fontSize="9.5" fontWeight="700">MTTR &amp; SLA Adherence</text>
            <rect x="470" y="184" width="174" height="10" rx="5" fill="#334155" />
            <rect x="470" y="184" width="136" height="10" rx="5" fill="#60A5FA" />
          </g>

          {/* Step 3: Feedback Loop Back to Phase 1 */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="676" y="24" width="164" height="210" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="676" y="24" width="164" height="30" rx="14" fill="#DF6B27" />
            <rect x="676" y="42" width="164" height="12" fill="#DF6B27" />
            <text x="758" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. FEEDBACK LOOP</text>
            <text x="758" y="102" textAnchor="middle" fill="#9A3412" fontSize="10.2" fontWeight="900">Harden Golden Images</text>
            <text x="758" y="128" textAnchor="middle" fill="#475569" fontSize="8.8">Update CI/CD SAST &amp;</text>
            <text x="758" y="146" textAnchor="middle" fill="#475569" fontSize="8.8">Scanner Baselines</text>
            <text x="758" y="190" textAnchor="middle" fill="#DF6B27" fontSize="9.5" fontWeight="900">↺ BACK TO PHASE 1</text>
          </g>

          {/* Return Feedback Conduit Along Bottom */}
          <path
            id="val43-loop"
            className={activeStep === 3 ? 'scene-draw-path' : ''}
            d="M758 236 V274 H113 V240"
            stroke="#DF6B27"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <polygon points="113,234 107,244 119,244" fill="#DF6B27" />
          {activeStep === 3 && <circle data-packet-path="#val43-loop" r="5.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />}
        </svg>
      )}

      {/* ====================================================================
          4.5 — SCENE 16: SECURE PROTOCOLS, NGFW/IPS, PROXIES & DNS DEFENSE
         ==================================================================== */}
      {concept.id === '4.5-secure-protocols-firewalls' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Cleartext -> Encrypted Upgrade + Port ≠ Encryption */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="218" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="218" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="38" width="218" height="12" fill="#1E64B5" />
            <text x="129" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. PROTOCOL UPGRADES</text>
            {[
              { y: 66, oldP: 'Telnet', newP: 'SSH (22)' },
              { y: 102, oldP: 'HTTP (80)', newP: 'HTTPS (443)' },
              { y: 138, oldP: 'FTP', newP: 'SFTP' },
              { y: 174, oldP: 'IMAP', newP: 'IMAPS' },
            ].map((p) => (
              <g key={p.oldP}>
                <rect x="34" y={p.y} width="190" height="28" rx="7" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.2" />
                <text x="48" y={p.y + 18} fill="#DC2626" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">{p.oldP}</text>
                <text x="112" y={p.y + 18} fill="#475569" fontSize="10" fontWeight="900">→</text>
                <text x="132" y={p.y + 18} fill="#1E3A8A" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">{p.newP}</text>
              </g>
            ))}
            <rect x="34" y="216" width="190" height="50" rx="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            <text x="129" y="236" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="900">PORT # ≠ ENCRYPTION!</text>
            <text x="129" y="253" textAnchor="middle" fill="#78350F" fontSize="8.3">Verify Config or PCAP!</text>
          </g>

          {/* Step 1: NGFW / IPS / DMZ */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="252" y="20" width="188" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <rect x="252" y="20" width="188" height="30" rx="14" fill="#DF6B27" />
            <rect x="252" y="38" width="188" height="12" fill="#DF6B27" />
            <text x="346" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. NGFW, IPS &amp; DMZ</text>
            <rect x="266" y="68" width="160" height="72" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.5" />
            <text x="346" y="88" textAnchor="middle" fill="#9A3412" fontSize="9.8" fontWeight="900">Top-Down Rule Order</text>
            <text x="346" y="106" textAnchor="middle" fill="#334155" fontSize="8.5">1. Specific Allow / Deny</text>
            <text x="346" y="124" textAnchor="middle" fill="#DC2626" fontSize="8.8" fontWeight="900">Bottom: IMPLICIT DENY</text>
            <text x="346" y="168" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">NGFW App-Aware DPI</text>
            <text x="346" y="190" textAnchor="middle" fill="#475569" fontSize="8.8">IPS: Signature + Anomaly</text>
            <text x="346" y="214" textAnchor="middle" fill="#DF6B27" fontSize="9.4" fontWeight="800">Screened Subnet (DMZ)</text>
          </g>

          {/* Step 2: Explicit / Transparent Proxy & 5-Tier Reputation */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="454" y="20" width="190" height="260" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="454" y="20" width="190" height="30" rx="14" fill="#0E8A86" />
            <rect x="454" y="38" width="190" height="12" fill="#0E8A86" />
            <text x="549" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. WEB PROXIES &amp; REP</text>
            <rect x="468" y="68" width="162" height="58" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.4" />
            <text x="549" y="90" textAnchor="middle" fill="#115E59" fontSize="9.8" fontWeight="900">Explicit vs. Transparent</text>
            <text x="549" y="108" textAnchor="middle" fill="#475569" fontSize="8.3">Caching • URL/URI Filter</text>
            <rect x="468" y="140" width="162" height="46" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.4" />
            <text x="549" y="160" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800">Agent-Based WFH</text>
            <text x="549" y="176" textAnchor="middle" fill="#475569" fontSize="8.2">Protects Off-VPN Laptops</text>
            <text x="549" y="216" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="900">5-Tier Site Reputation</text>
            <rect x="472" y="228" width="28" height="14" rx="3" fill="#16A34A" />
            <rect x="504" y="228" width="28" height="14" rx="3" fill="#65A30D" />
            <rect x="536" y="228" width="28" height="14" rx="3" fill="#D97706" />
            <rect x="568" y="228" width="28" height="14" rx="3" fill="#EA580C" />
            <rect x="600" y="228" width="28" height="14" rx="3" fill="#DC2626" />
          </g>

          {/* Step 3: DNS Sinkhole, DNSSEC, DoH/DoT */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="658" y="20" width="182" height="260" rx="14" fill="#18293D" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <text x="749" y="50" textAnchor="middle" fill="#D8B4FE" fontSize="10.5" fontWeight="900">4. DNS SECURITY</text>
            <rect x="674" y="72" width="150" height="54" rx="9" fill="#233852" stroke="#F97316" strokeWidth="1.5" />
            <text x="749" y="94" textAnchor="middle" fill="#FDBA74" fontSize="10" fontWeight="900">DNS Sinkholing</text>
            <text x="749" y="112" textAnchor="middle" fill="#CBD5E1" fontSize="8.3">Redirects Malware C2</text>
            <rect x="674" y="140" width="150" height="54" rx="9" fill="#233852" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="749" y="162" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="900">DNSSEC</text>
            <text x="749" y="180" textAnchor="middle" fill="#CBD5E1" fontSize="8.3">Authenticates Records</text>
            <rect x="674" y="208" width="150" height="54" rx="9" fill="#233852" stroke="#14B8A6" strokeWidth="1.5" />
            <text x="749" y="230" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="900">DoH &amp; DoT</text>
            <text x="749" y="248" textAnchor="middle" fill="#CBD5E1" fontSize="8.3">Encrypts DNS Queries</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.5 — SCENE 17: EMAIL AUTH DNS TXT (SPF → DKIM → DMARC)
         ==================================================================== */}
      {concept.id === '4.5-email-dns-auth' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top DNS TXT Banner */}
          <rect x="236" y="14" width="604" height="32" rx="10" fill="#18293D" />
          <text x="538" y="34" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">
            DNS ZONE — ALL THREE CONTROLS PUBLISHED AS DNS TXT RECORDS
          </text>

          {/* Step 0: Mail Gateway */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="64" width="184" height="214" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="20" y="64" width="184" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="82" width="184" height="12" fill="#1E64B5" />
            <text x="112" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. MAIL GATEWAY</text>
            <rect x="46" y="114" width="132" height="58" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="112" y="138" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">On-Prem / Cloud</text>
            <text x="112" y="156" textAnchor="middle" fill="#475569" fontSize="8.6">SMTP Entry Checkpoint</text>
            <text x="112" y="202" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">Spam + Malware Scan</text>
            <text x="112" y="224" textAnchor="middle" fill="#1E64B5" fontSize="9" fontWeight="800">Triggers DNS TXT Checks</text>
          </g>

          <path id="mail45-p1" className={activeStep >= 1 ? 'scene-draw-path' : ''} d="M206 170 H234" stroke="#0E8A86" strokeWidth="3" />
          {activeStep === 1 && <circle data-packet-path="#mail45-p1" r="4.8" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 1: SPF */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="236" y="64" width="184" height="214" rx="14" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="236" y="64" width="184" height="30" rx="14" fill="#0E8A86" />
            <rect x="236" y="82" width="184" height="12" fill="#0E8A86" />
            <text x="328" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. SPF (TXT)</text>
            <rect x="252" y="112" width="152" height="36" rx="7" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.5" />
            <text x="328" y="134" textAnchor="middle" fill="#115E59" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">v=spf1 include:...</text>
            <text x="328" y="176" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Authorized Senders</text>
            <text x="328" y="198" textAnchor="middle" fill="#475569" fontSize="8.8">Mail Servers &amp; Domains</text>
            <text x="328" y="218" textAnchor="middle" fill="#0E8A86" fontSize="8.6" fontWeight="700">(Broader than raw IPs)</text>
          </g>

          <path id="mail45-p2" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M422 170 H448" stroke="#1E64B5" strokeWidth="3" />
          {activeStep === 2 && <circle data-packet-path="#mail45-p2" r="4.8" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 2: DKIM */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="450" y="64" width="184" height="214" rx="14" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="450" y="64" width="184" height="30" rx="14" fill="#7D3FA0" />
            <rect x="450" y="82" width="184" height="12" fill="#7D3FA0" />
            <text x="542" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. DKIM (TXT)</text>
            <rect x="466" y="112" width="152" height="50" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.5" />
            <text x="542" y="133" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Private Key Signs</text>
            <text x="542" y="150" textAnchor="middle" fill="#475569" fontSize="8.5">Headers + Body Hash</text>
            <text x="542" y="190" textAnchor="middle" fill="#0F172A" fontSize="9.6" fontWeight="800">DNS Public Key</text>
            <text x="542" y="210" textAnchor="middle" fill="#475569" fontSize="8.8">Verifies Integrity &amp;</text>
            <text x="542" y="226" textAnchor="middle" fill="#7D3FA0" fontSize="8.8" fontWeight="800">Detects Tampering</text>
          </g>

          <path id="mail45-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M636 170 H658" stroke="#DF6B27" strokeWidth="3" />
          {activeStep === 3 && <circle data-packet-path="#mail45-p3" r="4.8" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 3: DMARC 3 Actions + Reporting */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="660" y="64" width="180" height="214" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="660" y="64" width="180" height="30" rx="14" fill="#DF6B27" />
            <rect x="660" y="82" width="180" height="12" fill="#DF6B27" />
            <text x="750" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. DMARC (TXT)</text>
            <rect x="676" y="106" width="148" height="26" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <text x="750" y="123" textAnchor="middle" fill="#065F46" fontSize="9.2" fontWeight="900" fontFamily="JetBrains Mono, monospace">p=none (Accept/Log)</text>
            <rect x="676" y="140" width="148" height="26" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <text x="750" y="157" textAnchor="middle" fill="#92400E" fontSize="9.2" fontWeight="900" fontFamily="JetBrains Mono, monospace">p=quarantine (Spam)</text>
            <rect x="676" y="174" width="148" height="26" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.4" />
            <text x="750" y="191" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="900" fontFamily="JetBrains Mono, monospace">p=reject (Drop)</text>
            <rect x="676" y="214" width="148" height="48" rx="8" fill="#18293D" />
            <text x="750" y="234" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="800">+ Compliance Reports</text>
            <text x="750" y="250" textAnchor="middle" fill="#CBD5E1" fontSize="8.2">Sent Back to Admins</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.5 — SCENE 18: 3-STATE DLP (IN USE, IN MOTION, AT REST)
         ==================================================================== */}
      {concept.id === '4.5-dlp-three-states' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top 3 Data States */}
          {[
            {
              idx: 0,
              x: 20,
              color: '#DF6B27',
              bg: '#FFF7ED',
              title: '1. DATA IN USE',
              engine: 'Endpoint DLP Agent',
              caseT: '2008 DoD agent.btz',
              caseD: 'Blocks USB writes, clipboard & prints',
            },
            {
              idx: 1,
              x: 300,
              color: '#1E64B5',
              bg: '#EFF6FF',
              title: '2. DATA IN MOTION',
              engine: 'Network & Email DLP',
              caseT: '2016 Boeing SSN Leak',
              caseD: 'Stops hidden-column SSN spreadsheet',
            },
            {
              idx: 2,
              x: 580,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '3. DATA AT REST',
              engine: 'Storage & Cloud DLP',
              caseT: 'DBs, Shares & SaaS',
              caseD: 'Finds unencrypted PII / PHI / PCI',
            },
          ].map((s) => (
            <g key={s.title} onClick={() => onSelectStep(s.idx)} className={`cursor-pointer ${activeStep === s.idx ? 'scene-pop-node' : ''}`} opacity={dim(s.idx)}>
              <rect x={s.x} y="18" width="260" height="174" rx="14" fill="#FFFFFF" stroke={hi(s.idx, s.color)} strokeWidth={sw(s.idx)} />
              <rect x={s.x} y="18" width="260" height="30" rx="14" fill={s.color} />
              <rect x={s.x} y="36" width="260" height="12" fill={s.color} />
              <text x={s.x + 130} y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">{s.title}</text>
              <text x={s.x + 130} y="74" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">{s.engine}</text>
              <rect x={s.x + 16} y="92" width="228" height="82" rx="10" fill={s.bg} stroke={s.color} strokeWidth="1.5" />
              <text x={s.x + 130} y="118" textAnchor="middle" fill={s.color} fontSize="10.2" fontWeight="900">{s.caseT}</text>
              <text x={s.x + 130} y="144" textAnchor="middle" fill="#334155" fontSize="9.4" fontWeight="600">{s.caseD}</text>
            </g>
          ))}

          {/* Step 3: Unified DLP Policy Inspection Bar */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <path id="dlp45-c" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M150 194 V216 M430 194 V216 M710 194 V216" stroke="#7D3FA0" strokeWidth="2.8" />
            <rect x="20" y="218" width="820" height="66" rx="14" fill="#18293D" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <text x="430" y="244" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="900">
              4. CENTRAL DLP POLICY ENGINE — REGEX, CLASSIFICATION TAGS &amp; FINGERPRINTING
            </text>
            <text x="430" y="266" textAnchor="middle" fill="#CBD5E1" fontSize="9.6" fontWeight="600">
              Detects SSNs, Credit Cards &amp; Medical Records → Real-Time Alert • Encrypt • Quarantine • Block
            </text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.5 — SCENE 19: FIM (SFC / TRIPWIRE / HIPS), SELINUX MAC & AD GPO
         ==================================================================== */}
      {concept.id === '4.5-fim-selinux-ad' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: FIM Hash Baseline */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="196" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="196" height="30" rx="14" fill="#7D3FA0" />
            <rect x="20" y="38" width="196" height="12" fill="#7D3FA0" />
            <text x="118" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. FIM HASH CHECK</text>
            <rect x="34" y="70" width="168" height="50" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="118" y="90" textAnchor="middle" fill="#065F46" fontSize="9.2" fontWeight="800">Known-Good Hash</text>
            <text x="118" y="108" textAnchor="middle" fill="#047857" fontSize="8.6" fontFamily="JetBrains Mono, monospace">a9f4...c81e ✓</text>
            <rect x="34" y="138" width="168" height="58" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.8" />
            <text x="118" y="159" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="900">1-Byte File Tamper!</text>
            <text x="118" y="177" textAnchor="middle" fill="#DC2626" fontSize="8.6" fontFamily="JetBrains Mono, monospace">7b20...ff09 ✕</text>
            <text x="118" y="232" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">INSTANT INTEGRITY ALERT</text>
          </g>

          {/* Step 1: Windows SFC, Linux Tripwire & HIPS */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="230" y="20" width="196" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="230" y="20" width="196" height="30" rx="14" fill="#1E64B5" />
            <rect x="230" y="38" width="196" height="12" fill="#1E64B5" />
            <text x="328" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. FIM TOOLKIT</text>
            {[
              { y: 68, t: 'Windows SFC', d: 'Verifies & repairs core OS files' },
              { y: 134, t: 'Linux Tripwire', d: 'Monitors hashes vs. baseline DB' },
              { y: 200, t: 'HIPS (Host IPS)', d: 'Detects & blocks tampering live' },
            ].map((item) => (
              <g key={item.t}>
                <rect x="244" y={item.y} width="168" height="54" rx="9" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
                <text x="328" y={item.y + 22} textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">{item.t}</text>
                <text x="328" y={item.y + 40} textAnchor="middle" fill="#475569" fontSize="8.5">{item.d}</text>
              </g>
            ))}
          </g>

          {/* Step 2: SELinux MAC over Linux DAC */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="440" y="20" width="210" height="260" rx="14" fill="#18293D" stroke={hi(2, '#14B8A6')} strokeWidth={sw(2)} />
            <text x="545" y="48" textAnchor="middle" fill="#5EEAD4" fontSize="11" fontWeight="900">3. SELINUX KERNEL</text>
            <rect x="458" y="68" width="174" height="66" rx="9" fill="#334155" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="545" y="92" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="800">Default Linux: DAC</text>
            <text x="545" y="112" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Owner controls file chmod</text>
            <path id="sel45-up" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M545 138 V164" stroke="#14B8A6" strokeWidth="3" />
            <polygon points="545,170 539,160 551,160" fill="#14B8A6" />
            <rect x="458" y="172" width="174" height="86" rx="9" fill="#0E8A86" />
            <text x="545" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="900">SELinux Adds MAC</text>
            <text x="545" y="218" textAnchor="middle" fill="#CCFBF1" fontSize="8.8">Mandatory Access Control</text>
            <text x="545" y="236" textAnchor="middle" fill="#FDE68A" fontSize="8.8" fontWeight="800">&amp; Kernel Least Privilege</text>
          </g>

          {/* Step 3: Active Directory & GPO */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="664" y="20" width="176" height="260" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="664" y="20" width="176" height="30" rx="14" fill="#DF6B27" />
            <rect x="664" y="38" width="176" height="12" fill="#DF6B27" />
            <text x="752" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. AD &amp; GPO FLEET</text>
            <rect x="680" y="76" width="144" height="64" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.6" />
            <text x="752" y="100" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">Active Directory</text>
            <text x="752" y="120" textAnchor="middle" fill="#475569" fontSize="8.5">Enterprise Identity Core</text>
            <path id="ad45-push" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M752 142 V174" stroke="#DF6B27" strokeWidth="3" />
            {activeStep === 3 && <circle data-packet-path="#ad45-push" r="4.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />}
            <rect x="680" y="178" width="144" height="76" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.6" />
            <text x="752" y="202" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">Group Policy (GPO)</text>
            <text x="752" y="222" textAnchor="middle" fill="#475569" fontSize="8.5">Uniform Windows Fleet</text>
            <text x="752" y="238" textAnchor="middle" fill="#1E64B5" fontSize="8.5" fontWeight="800">Hardening Enforcement</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.5 — SCENE 20: XDR, UBA, EDR ROLLBACK & 3 NAC AGENT MODELS
         ==================================================================== */}
      {concept.id === '4.5-xdr-uba-nac-models' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: EDR Behavioral + Rollback */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="18" width="246" height="122" rx="13" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="20" y="18" width="246" height="28" rx="13" fill="#7D3FA0" />
            <rect x="20" y="34" width="246" height="12" fill="#7D3FA0" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. EDR BEHAVIOR &amp; ROLLBACK</text>
            <text x="36" y="70" fill="#581C87" fontSize="10.2" fontWeight="900">Beyond Static AV Signatures</text>
            <text x="36" y="92" fill="#334155" fontSize="9.2" fontWeight="600">• Halts malicious process chains</text>
            <text x="36" y="114" fill="#7D3FA0" fontSize="9.4" fontWeight="800">• Automated File Rollback Recovery</text>
          </g>

          {/* Step 1: XDR & UBA */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="20" y="156" width="246" height="126" rx="13" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="20" y="156" width="246" height="28" rx="13" fill="#1E64B5" />
            <rect x="20" y="172" width="246" height="12" fill="#1E64B5" />
            <text x="34" y="174" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. XDR &amp; UBA CORRELATION</text>
            <text x="36" y="208" fill="#1E3A8A" fontSize="10" fontWeight="900">XDR: Endpoint + Network + Cloud</text>
            <text x="36" y="230" fill="#334155" fontSize="9.2" fontWeight="600">UBA: Profiles Normal User Habits</text>
            <text x="36" y="252" fill="#1E64B5" fontSize="9.2" fontWeight="700">Flags Off-Hours Bulk Exfil Spikes</text>
          </g>

          {/* Step 2: 3 NAC Posture Check Models */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="284" y="18" width="322" height="264" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="284" y="18" width="322" height="30" rx="14" fill="#DF6B27" />
            <rect x="284" y="36" width="322" height="12" fill="#DF6B27" />
            <text x="445" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">3. THREE NAC POSTURE MODELS</text>
            {[
              { y: 64, tag: 'PERSISTENT', d: 'Always installed on corporate fleet' },
              { y: 134, tag: 'DISSOLVABLE', d: 'Runs on login/VPN then vanishes (Guests)' },
              { y: 204, tag: 'AGENTLESS', d: 'AD & switch checks — zero install (IoT)' },
            ].map((m) => (
              <g key={m.tag}>
                <rect x="300" y={m.y} width="290" height="58" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.6" />
                <text x="316" y={m.y + 24} fill="#9A3412" fontSize="10.5" fontWeight="900" fontFamily="JetBrains Mono, monospace">{m.tag} AGENT</text>
                <text x="316" y={m.y + 44} fill="#334155" fontSize="9.2" fontWeight="600">{m.d}</text>
              </g>
            ))}
          </g>

          <path id="nac45-q" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M608 150 H640" stroke="#DC2626" strokeWidth="3" />
          <polygon points="646,150 636,144 636,156" fill="#DC2626" />
          {activeStep === 3 && <circle data-packet-path="#nac45-q" r="5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 3: 802.1X Auth vs NAC Quarantine VLAN */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="648" y="18" width="192" height="264" rx="14" fill="#18293D" stroke={hi(3, '#DC2626')} strokeWidth={sw(3)} />
            <text x="744" y="48" textAnchor="middle" fill="#FDE68A" fontSize="10.2" fontWeight="900">4. AUTH ≠ POSTURE</text>
            <rect x="664" y="66" width="160" height="56" rx="9" fill="#065F46" />
            <text x="744" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="900">802.1X Auth PASS</text>
            <text x="744" y="106" textAnchor="middle" fill="#A7F3D0" fontSize="8.4">Valid User Credentials</text>

            <rect x="664" y="138" width="160" height="124" rx="10" fill="rgba(220,38,38,0.18)" stroke="#EF4444" strokeWidth="2.2" strokeDasharray="6 4" />
            <text x="744" y="164" textAnchor="middle" fill="#FCA5A5" fontSize="9.8" fontWeight="900">NAC Posture FAIL!</text>
            <text x="744" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">QUARANTINE VLAN</text>
            <text x="744" y="208" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Dynamic ACLs restrict</text>
            <text x="744" y="224" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">host to patch/AV servers</text>
            <text x="744" y="244" textAnchor="middle" fill="#5EEAD4" fontSize="8.5" fontWeight="800">Until Re-Check Passes</text>
          </g>
        </svg>
      )}
    </div>
  );
};

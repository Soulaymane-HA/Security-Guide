import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain1TheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

/**
 * Bespoke handcrafted Level-2 Illustrated Blueprint Theatres for ALL 20 concepts
 * across Domain 1 (Objectives 1.1, 1.2, 1.3, 1.4).
 * - viewBox="0 0 860 300" on crisp 22px engineering blueprint grid
 * - One-shot GSAP DrawSVGPlugin + MotionPathPlugin transitions on [concept.id, activeStep, replayNonce]
 * - Every diagram zone is clickable -> calls onSelectStep(idx)
 */
export const Domain1Theatre: React.FC<Domain1TheatreProps> = ({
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
        { scale: 0.94, opacity: 0.68, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
      );

      const activePackets = stageRef.current?.querySelectorAll<SVGElement>('[data-packet-path]');
      activePackets?.forEach((el) => {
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

  const dim = (idx: number) => (activeStep === idx ? 1 : 0.46);
  const strokeHi = (idx: number, hex: string) => (activeStep === idx ? hex : '#CBD5E1');
  const strokeW = (idx: number) => (activeStep === idx ? 2.6 : 1.5);
  const pop = (idx: number) => (activeStep === idx ? 'scene-pop-node' : '');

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
          1.1.1 — 4 SECURITY CONTROL CATEGORIES
         ==================================================================== */}
      {concept.id === 'd1-1-categories' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Central Asset Hub */}
          <rect x="352" y="114" width="156" height="72" rx="14" fill="#18293D" stroke="#60A5FA" strokeWidth="2.2" />
          <text x="430" y="143" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">PROTECTED ASSETS</text>
          <text x="430" y="160" textAnchor="middle" fill="#93C5FD" fontSize="9" fontWeight="700">Data · Systems · Site · People</text>
          <text x="430" y="174" textAnchor="middle" fill="#5EEAD4" fontSize="8.5" fontWeight="700">Multi-Classification Applies</text>

          {/* Paths to Hub */}
          <path id="c11-p0" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M 300 76 L 368 118" stroke="#1E64B5" strokeWidth="3" strokeDasharray={activeStep === 0 ? undefined : '5 4'} />
          <path id="c11-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 560 76 L 492 118" stroke="#0E8A86" strokeWidth="3" strokeDasharray={activeStep === 1 ? undefined : '5 4'} />
          <path id="c11-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 300 224 L 368 182" stroke="#DF6B27" strokeWidth="3" strokeDasharray={activeStep === 2 ? undefined : '5 4'} />
          <path id="c11-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 560 224 L 492 182" stroke="#7D3FA0" strokeWidth="3" strokeDasharray={activeStep === 3 ? undefined : '5 4'} />

          {/* Step 0: Technical */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="22" y="20" width="280" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="22" y="20" width="280" height="28" rx="14" fill="#1E64B5" />
            <rect x="22" y="36" width="280" height="12" fill="#1E64B5" />
            <text x="36" y="38" fill="#FFFFFF" fontSize="11" fontWeight="800">1. TECHNICAL (HARDWARE / SOFTWARE)</text>
            <rect x="40" y="62" width="44" height="44" rx="8" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
            <rect x="52" y="74" width="20" height="20" rx="3" fill="#1E64B5" />
            <text x="98" y="78" fill="#18293D" fontSize="11" fontWeight="800">OS · Firewall · MFA · GPO/MDM</text>
            <text x="98" y="95" fill="#475569" fontSize="9.5" fontWeight="600">Automated digital rule enforcement</text>
            <text x="98" y="111" fill="#1E64B5" fontSize="9" fontWeight="800">Also includes automated Backups!</text>
          </g>
          {activeStep === 0 && <circle data-packet-path="#c11-p0" r="6" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 1: Managerial */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="558" y="20" width="280" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="558" y="20" width="280" height="28" rx="14" fill="#0E8A86" />
            <rect x="558" y="36" width="280" height="12" fill="#0E8A86" />
            <text x="572" y="38" fill="#FFFFFF" fontSize="11" fontWeight="800">2. MANAGERIAL (WRITTEN POLICIES)</text>
            <rect x="576" y="60" width="38" height="48" rx="6" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="2" />
            <path d="M584 74H606M584 84H606M584 94H598" stroke="#0E8A86" strokeWidth="2.2" strokeLinecap="round" />
            <text x="628" y="78" fill="#18293D" fontSize="11" fontWeight="800">SOPs · AUP · Risk · Onboarding</text>
            <text x="628" y="95" fill="#475569" fontSize="9.5" fontWeight="600">Administrative design & governance</text>
            <text x="628" y="111" fill="#0E8A86" fontSize="9" fontWeight="800">Audit Fix: Written SOPs = Managerial</text>
          </g>
          {activeStep === 1 && <circle data-packet-path="#c11-p1" r="6" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 2: Operational */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="22" y="166" width="280" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <rect x="22" y="166" width="280" height="28" rx="14" fill="#DF6B27" />
            <rect x="22" y="182" width="280" height="12" fill="#DF6B27" />
            <text x="36" y="184" fill="#FFFFFF" fontSize="11" fontWeight="800">3. OPERATIONAL (PEOPLE-IMPLEMENTED)</text>
            <circle cx="62" cy="222" r="11" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2" />
            <path d="M44 254 C44 238 80 238 80 254" fill="#DF6B27" />
            <text x="98" y="224" fill="#18293D" fontSize="11" fontWeight="800">Guards · Reception · Patrols · Staff</text>
            <text x="98" y="241" fill="#475569" fontSize="9.5" fontWeight="600">Humans actively carrying out tasks</text>
            <text x="98" y="257" fill="#DF6B27" fontSize="9" fontWeight="800">Exam Shortcut: Operational = People</text>
          </g>
          {activeStep === 2 && <circle data-packet-path="#c11-p2" r="6" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="2" />}

          {/* Step 3: Physical */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="558" y="166" width="280" height="114" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="558" y="166" width="280" height="28" rx="14" fill="#7D3FA0" />
            <rect x="558" y="182" width="280" height="12" fill="#7D3FA0" />
            <text x="572" y="184" fill="#FFFFFF" fontSize="11" fontWeight="800">4. PHYSICAL (TANGIBLE BARRIERS)</text>
            <rect x="578" y="218" width="34" height="28" rx="5" fill="#7D3FA0" />
            <path d="M585 218 V210 C585 202 605 202 605 210 V218" stroke="#7D3FA0" strokeWidth="3.2" fill="none" />
            <text x="628" y="224" fill="#18293D" fontSize="11" fontWeight="800">Locks · Bollards · Motion · Fire Supp.</text>
            <text x="628" y="241" fill="#475569" fontSize="9.5" fontWeight="600">Real-world site & hardware controls</text>
            <text x="628" y="257" fill="#7D3FA0" fontSize="9" fontWeight="800">Generators, signs, fences, badges</text>
          </g>
          {activeStep === 3 && <circle data-packet-path="#c11-p3" r="6" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="2" />}
        </svg>
      )}

      {/* ====================================================================
          1.1.2 — PREVENTIVE & DETERRENT CONTROLS
         ==================================================================== */}
      {concept.id === 'd1-1-preventive-deterrent' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left Half: PREVENTIVE HARD WALL */}
          <rect x="18" y="14" width="404" height="272" rx="14" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="34" y="34" fill="#1E64B5" fontSize="11.5" fontWeight="800">PREVENTIVE = HARD BLOCK (STOPS ACCESS OUTRIGHT)</text>

          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="30" y="46" width="380" height="106" rx="12" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <path id="pd-p0" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M 52 104 H 176" stroke="#DC2626" strokeWidth="3" />
            <rect x="180" y="64" width="14" height="72" rx="4" fill="#1E64B5" />
            <text x="114" y="92" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="800">BLOCKED!</text>
            <text x="210" y="80" fill="#18293D" fontSize="11" fontWeight="800">1. Tech & Managerial Preventive</text>
            <text x="210" y="98" fill="#1E64B5" fontSize="9.5" fontWeight="700">Tech: Firewall · MFA · GPO/MDM (Fix!)</text>
            <text x="210" y="114" fill="#0E8A86" fontSize="9.5" fontWeight="700">Mgr: Onboarding Policies · Risk Review</text>
            <text x="210" y="132" fill="#64748B" fontSize="8.5" fontWeight="600">Enforces hard denial before breach starts</text>
            {activeStep === 0 && <circle data-packet-path="#pd-p0" r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="30" y="166" width="380" height="106" rx="12" fill="#FFFFFF" stroke={strokeHi(1, '#7D3FA0')} strokeWidth={strokeW(1)} />
            <path id="pd-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 52 222 H 164" stroke="#7D3FA0" strokeWidth="3" />
            <rect x="168" y="190" width="26" height="58" rx="5" fill="#7D3FA0" />
            <text x="181" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">GATE</text>
            <text x="210" y="198" fill="#18293D" fontSize="11" fontWeight="800">2. Operational & Physical Preventive</text>
            <text x="210" y="216" fill="#DF6B27" fontSize="9.5" fontWeight="700">Ops: Guard Shack verifying photo IDs</text>
            <text x="210" y="232" fill="#7D3FA0" fontSize="9.5" fontWeight="700">Phys: Door Locks · Badge Readers · Bollards</text>
            <text x="210" y="250" fill="#B45309" fontSize="8.5" fontWeight="800">Trap: Training is Directive, NOT Preventive</text>
            {activeStep === 1 && <circle data-packet-path="#pd-p1" r="5.5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          {/* Right Half: DETERRENT PSYCHOLOGICAL U-TURN */}
          <rect x="438" y="14" width="404" height="272" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
          <text x="454" y="34" fill="#DF6B27" fontSize="11.5" fontWeight="800">DETERRENT = DISCOURAGE ONLY (NO HARD BARRIER)</text>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="450" y="46" width="380" height="106" rx="12" fill="#FFFFFF" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <path id="pd-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 472 114 C 520 114 548 82 480 80" stroke="#D97706" strokeWidth="3" strokeDasharray="5 3" />
            <polygon points="562,68 588,118 536,118" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
            <text x="562" y="109" textAnchor="middle" fill="#B45309" fontSize="18" fontWeight="900">!</text>
            <text x="604" y="80" fill="#18293D" fontSize="11" fontWeight="800">3. Tech & Managerial Deterrent</text>
            <text x="604" y="98" fill="#1E64B5" fontSize="9.5" fontWeight="700">Tech: App Login Splash Screen</text>
            <text x="604" y="114" fill="#0E8A86" fontSize="9.5" fontWeight="700">Mgr: Threat of Demotion / Dismissal</text>
            <text x="604" y="132" fill="#64748B" fontSize="8.5" fontWeight="600">Warns attackers away—cannot physically stop</text>
            {activeStep === 2 && <circle data-packet-path="#pd-p2" r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="450" y="166" width="380" height="106" rx="12" fill="#FFFFFF" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <path id="pd-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 472 234 C 522 234 546 202 480 198" stroke="#0E8A86" strokeWidth="3" strokeDasharray="5 3" />
            <rect x="538" y="192" width="52" height="44" rx="8" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="2" />
            <text x="564" y="218" textAnchor="middle" fill="#0F5C5A" fontSize="9" fontWeight="800">CCTV</text>
            <text x="604" y="198" fill="#18293D" fontSize="11" fontWeight="800">4. Operational & Physical Deterrent</text>
            <text x="604" y="216" fill="#DF6B27" fontSize="9.5" fontWeight="700">Ops: Front Reception Desk presence</text>
            <text x="604" y="232" fill="#7D3FA0" fontSize="9.5" fontWeight="700">Phys: Consequence Warning Signs & CCTV</text>
            <text x="604" y="250" fill="#64748B" fontSize="8.5" fontWeight="600">Visible oversight lowers attack motivation</text>
            {activeStep === 3 && <circle data-packet-path="#pd-p3" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.1.3 — DETECTIVE & CORRECTIVE CONTROLS
         ==================================================================== */}
      {concept.id === 'd1-1-detective-corrective' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="dc-bridge" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M 408 150 H 452" stroke="#DF6B27" strokeWidth="4" />
          <polygon points="456,150 446,143 446,157" fill="#DF6B27" />

          {/* Left Column: DETECTIVE */}
          <rect x="18" y="14" width="390" height="272" rx="14" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.5" />
          <text x="34" y="34" fill="#0E8A86" fontSize="11.5" fontWeight="800">DETECTIVE (SPOT & LOG INCIDENTS)</text>

          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="30" y="48" width="366" height="106" rx="12" fill="#FFFFFF" stroke={strokeHi(0, '#0E8A86')} strokeWidth={strokeW(0)} />
            <circle cx="72" cy="100" r="24" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="2.4" />
            <line x1="89" y1="117" x2="104" y2="132" stroke="#0E8A86" strokeWidth="4" strokeLinecap="round" />
            <text x="118" y="80" fill="#18293D" fontSize="11" fontWeight="800">1. Tech & Managerial Detective</text>
            <text x="118" y="98" fill="#1E64B5" fontSize="9.5" fontWeight="700">Tech: System Logs · SIEM · Passive IDS</text>
            <text x="118" y="114" fill="#0E8A86" fontSize="9.5" fontWeight="700">Mgr: Daily / Weekly Login Report Review</text>
            <text x="118" y="132" fill="#64748B" fontSize="8.5" fontWeight="600">Generates visibility without blocking live traffic</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="30" y="168" width="366" height="104" rx="12" fill="#FFFFFF" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <circle cx="72" cy="220" r="22" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <circle cx="72" cy="220" r="10" fill="#DF6B27" />
            <text x="118" y="198" fill="#18293D" fontSize="11" fontWeight="800">2. Operational & Physical Detective</text>
            <text x="118" y="216" fill="#DF6B27" fontSize="9.5" fontWeight="700">Ops: Security Guard Property Patrols</text>
            <text x="118" y="232" fill="#7D3FA0" fontSize="9.5" fontWeight="700">Phys: Motion Detectors & Alerting Sensors</text>
            <text x="118" y="250" fill="#64748B" fontSize="8.5" fontWeight="600">Alerts responders once perimeter is crossed</text>
          </g>

          {/* Right Column: CORRECTIVE */}
          <rect x="456" y="14" width="386" height="272" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
          <text x="472" y="34" fill="#DF6B27" fontSize="11.5" fontWeight="800">CORRECTIVE (REPAIR & RESTORE POST-EVENT)</text>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="468" y="48" width="362" height="106" rx="12" fill="#FFFFFF" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <path id="dc-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 488 124 H 556" stroke="#1E64B5" strokeWidth="3" />
            <rect x="488" y="68" width="68" height="42" rx="8" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="2" />
            <text x="522" y="92" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800">BACKUP</text>
            <text x="570" y="78" fill="#18293D" fontSize="11" fontWeight="800">3. Tech & Managerial Corrective</text>
            <text x="570" y="96" fill="#1E64B5" fontSize="9.5" fontWeight="700">Tech: Wipe Ransomware + Restore Backups</text>
            <text x="570" y="112" fill="#0E8A86" fontSize="9.5" fontWeight="700">Mgr: Incident Reporting & Escalation Policies</text>
            <text x="570" y="132" fill="#B45309" fontSize="8.5" fontWeight="800">Audit Fix: Backups = Technical Corrective!</text>
            {activeStep === 2 && <circle data-packet-path="#dc-p2" r="5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.6" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="468" y="168" width="362" height="104" rx="12" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="498" y="190" width="36" height="54" rx="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
            <text x="516" y="220" textAnchor="middle" fill="#B91C1C" fontSize="9" fontWeight="800">CO2</text>
            <text x="554" y="198" fill="#18293D" fontSize="11" fontWeight="800">4. Operational & Physical Corrective</text>
            <text x="554" y="216" fill="#DF6B27" fontSize="9.5" fontWeight="700">Ops: Contacting Law Enforcement</text>
            <text x="554" y="232" fill="#7D3FA0" fontSize="9.5" fontWeight="700">Phys: Fire Extinguisher / Clean Suppression</text>
            <text x="554" y="250" fill="#64748B" fontSize="8.5" fontWeight="600">Limits active physical & operational damage</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.1.4 — COMPENSATING CONTROLS & SEPARATION OF DUTIES
         ==================================================================== */}
      {concept.id === 'd1-1-compensating-sod' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Chasm Background representing Missing Primary Control */}
          <rect x="330" y="16" width="200" height="268" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.6" strokeDasharray="6 4" />
          <text x="430" y="34" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="800">PRIMARY CONTROL GAP</text>
          <text x="430" y="48" textAnchor="middle" fill="#991B1B" fontSize="8" fontWeight="700">(No Patch / Broken Lock / Power Out)</text>

          {[
            { idx: 0, y: 60, hex: '#1E64B5', title: '1. Technical Compensating', left: 'Unpatched Legacy App', bridge: 'Temp FW / VLAN Rule', right: 'Exploit Blocked' },
            { idx: 1, y: 118, hex: '#0E8A86', title: '2. Managerial: Separation of Duties', left: 'User A Initiates Wire', bridge: 'Dual-Role Approval', right: 'User B Approves' },
            { idx: 2, y: 176, hex: '#DF6B27', title: '3. Operational Compensating', left: 'Broken Badge Reader', bridge: 'Multiple Guards Post', right: 'Entry Verified' },
            { idx: 3, y: 234, hex: '#7D3FA0', title: '4. Physical Compensating', left: 'Utility Grid Failure', bridge: 'Backup Generator', right: 'Data Center Live' },
          ].map((lane) => (
            <g key={lane.idx} onClick={() => onSelectStep(lane.idx)} className={`cursor-pointer ${pop(lane.idx)}`} opacity={dim(lane.idx)}>
              <rect x="22" y={lane.y} width="268" height="46" rx="10" fill="#FFFFFF" stroke={strokeHi(lane.idx, lane.hex)} strokeWidth={strokeW(lane.idx)} />
              <text x="36" y={lane.y + 18} fill={lane.hex} fontSize="10" fontWeight="800">{lane.title}</text>
              <text x="36" y={lane.y + 34} fill="#475569" fontSize="9.5" fontWeight="600">{lane.left}</text>

              <path id={`comp-p-${lane.idx}`} className={activeStep === lane.idx ? 'scene-draw-path' : ''} d={`M 290 ${lane.y + 23} H 570`} stroke={lane.hex} strokeWidth="4" />
              <rect x="350" y={lane.y + 7} width="160" height="32" rx="16" fill={lane.hex} />
              <text x="430" y={lane.y + 27} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">{lane.bridge}</text>

              <rect x="572" y={lane.y} width="266" height="46" rx="10" fill="#FFFFFF" stroke={strokeHi(lane.idx, lane.hex)} strokeWidth={strokeW(lane.idx)} />
              <text x="705" y={lane.y + 27} textAnchor="middle" fill="#18293D" fontSize="10.5" fontWeight="800">{lane.right}</text>

              {activeStep === lane.idx && (
                <circle data-packet-path={`#comp-p-${lane.idx}`} r="5.5" fill="#FDE68A" stroke="#18293D" strokeWidth="1.8" />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          1.1.5 — DIRECTIVE CONTROLS & AUDIT CORRECTIONS
         ==================================================================== */}
      {concept.id === 'd1-1-directive-audit-fixes' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top Row: Directive Examples */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="16" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="16" width="400" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="32" width="400" height="12" fill="#1E64B5" />
            <text x="34" y="34" fill="#FFFFFF" fontSize="11" fontWeight="800">1. TECH & MANAGERIAL DIRECTIVE (COMPLIANCE GUIDE)</text>
            <text x="36" y="70" fill="#18293D" fontSize="10.5" fontWeight="800">Tech Directive: Save sensitive files in Encrypted Folder</text>
            <text x="36" y="90" fill="#0E8A86" fontSize="10.5" fontWeight="800">Mgr Directive: Compliance Policies · AUP · Written SOPs</text>
            <text x="36" y="114" fill="#64748B" fontSize="9.5" fontWeight="600">Instructs user behavior—weakest standalone control if ignored</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="440" y="16" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <rect x="440" y="16" width="400" height="28" rx="14" fill="#DF6B27" />
            <rect x="440" y="32" width="400" height="12" fill="#DF6B27" />
            <text x="454" y="34" fill="#FFFFFF" fontSize="11" fontWeight="800">2. OPERATIONAL & PHYSICAL DIRECTIVE</text>
            <text x="456" y="70" fill="#18293D" fontSize="10.5" fontWeight="800">Ops Directive: Security Policy Training Courses</text>
            <text x="456" y="90" fill="#7D3FA0" fontSize="10.5" fontWeight="800">Phys Directive: “Authorized Only” Sign on UNLOCKED Door</text>
            <text x="456" y="114" fill="#B45309" fontSize="9.5" fontWeight="700">Relies 100% on human obedience (door is NOT locked!)</text>
          </g>

          {/* Bottom Row: 4 Infographic Audit Migrations */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="156" width="400" height="126" rx="14" fill="#FFFBEB" stroke={strokeHi(2, '#D97706')} strokeWidth={strokeW(2)} />
            <text x="36" y="178" fill="#92400E" fontSize="11" fontWeight="800">3. AUDIT FIX: GPO/MDM & WRITTEN SOPs</text>
            <path id="da-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 164 206 H 246" stroke="#1E64B5" strokeWidth="3" />
            <rect x="36" y="190" width="126" height="32" rx="8" fill="#FEE2E2" stroke="#EF4444" />
            <text x="99" y="210" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800">GPO/MDM (Old: Dir)</text>
            <rect x="248" y="190" width="154" height="32" rx="8" fill="#DBEAFE" stroke="#1E64B5" />
            <text x="325" y="210" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="800">Technical Preventive</text>

            <rect x="36" y="234" width="126" height="32" rx="8" fill="#FEE2E2" stroke="#EF4444" />
            <text x="99" y="254" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800">SOPs (Old: Ops)</text>
            <path d="M 164 250 H 246" stroke="#0E8A86" strokeWidth="3" />
            <rect x="248" y="234" width="154" height="32" rx="8" fill="#CCFBF1" stroke="#0E8A86" />
            <text x="325" y="254" textAnchor="middle" fill="#0F5C5A" fontSize="9" fontWeight="800">Managerial Control</text>
            {activeStep === 2 && <circle data-packet-path="#da-p2" r="5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="440" y="156" width="400" height="126" rx="14" fill="#FFFBEB" stroke={strokeHi(3, '#D97706')} strokeWidth={strokeW(3)} />
            <text x="456" y="178" fill="#92400E" fontSize="11" fontWeight="800">4. AUDIT FIX: BACKUPS & SECURITY TRAINING</text>
            <path id="da-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 584 206 H 666" stroke="#DF6B27" strokeWidth="3" />
            <rect x="456" y="190" width="126" height="32" rx="8" fill="#FEE2E2" stroke="#EF4444" />
            <text x="519" y="210" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800">Backups (Old: Ops)</text>
            <rect x="668" y="190" width="154" height="32" rx="8" fill="#DBEAFE" stroke="#1E64B5" />
            <text x="745" y="210" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="800">Technical Corrective</text>

            <rect x="456" y="234" width="126" height="32" rx="8" fill="#FEE2E2" stroke="#EF4444" />
            <text x="519" y="254" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800">Training (Old: Prev)</text>
            <path d="M 584 250 H 666" stroke="#DF6B27" strokeWidth="3" />
            <rect x="668" y="234" width="154" height="32" rx="8" fill="#FFEDD5" stroke="#DF6B27" />
            <text x="745" y="254" textAnchor="middle" fill="#9A3412" fontSize="9" fontWeight="800">Operational Directive</text>
            {activeStep === 3 && <circle data-packet-path="#da-p3" r="5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.2.1 — CIA TRIAD (AIC) & NON-REPUDIATION
         ==================================================================== */}
      {concept.id === 'd1-2-cia-nonrepudiation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left: CIA Triad */}
          <polygon points="196,64 78,228 314,228" stroke="#0E8A86" strokeWidth="4" fill="#FFFFFF" />
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="122" y="22" width="148" height="50" rx="12" fill="#1E64B5" stroke={strokeHi(0, '#18293D')} strokeWidth={strokeW(0)} />
            <text x="196" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">1. Confidentiality</text>
            <text x="196" y="60" textAnchor="middle" fill="#DBEAFE" fontSize="9" fontWeight="700">Encryption · MFA · ACLs</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="18" y="216" width="146" height="56" rx="12" fill="#0E8A86" stroke={strokeHi(1, '#18293D')} strokeWidth={strokeW(1)} />
            <text x="91" y="240" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">2. Integrity</text>
            <text x="91" y="256" textAnchor="middle" fill="#CCFBF1" fontSize="9" fontWeight="700">SHA-256 · Signatures</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="228" y="216" width="146" height="56" rx="12" fill="#18293D" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <text x="301" y="240" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">3. Availability</text>
            <text x="301" y="256" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontWeight="700">Redundancy · Patching</text>
          </g>

          <circle cx="196" cy="166" r="34" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2.2" />
          <text x="196" y="164" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="800">AIC / CIA</text>
          <text x="196" y="177" textAnchor="middle" fill="#1E64B5" fontSize="8" fontWeight="700">CORE TRIAD</text>

          {/* Right: Step 3 Non-Repudiation Pipeline */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="404" y="22" width="436" height="252" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <rect x="404" y="22" width="436" height="32" rx="14" fill="#DF6B27" />
            <rect x="404" y="40" width="436" height="14" fill="#DF6B27" />
            <text x="420" y="42" fill="#FFFFFF" fontSize="11.5" fontWeight="800">4. NON-REPUDIATION = PROOF OF INTEGRITY + ORIGIN</text>

            <path id="nr-flow" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 468 118 H 776" stroke="#DF6B27" strokeWidth="3" />
            <rect x="424" y="92" width="84" height="52" rx="9" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="466" y="114" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="800">Message</text>
            <text x="466" y="130" textAnchor="middle" fill="#1E64B5" fontSize="8.5" fontWeight="700">SHA-256 Hash</text>

            <rect x="536" y="88" width="124" height="60" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="598" y="110" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="800">Encrypt Hash w/</text>
            <text x="598" y="126" textAnchor="middle" fill="#DF6B27" fontSize="9.5" fontWeight="800">SENDER PRIVATE</text>
            <text x="598" y="140" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="700">Creates Signature</text>

            <rect x="688" y="88" width="134" height="60" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="755" y="110" textAnchor="middle" fill="#0F5C5A" fontSize="9.5" fontWeight="800">Verify Hash w/</text>
            <text x="755" y="126" textAnchor="middle" fill="#0E8A86" fontSize="9.5" fontWeight="800">SENDER PUBLIC</text>
            <text x="755" y="140" textAnchor="middle" fill="#047857" fontSize="8" fontWeight="700">Undeniable Origin!</text>

            <rect x="424" y="176" width="398" height="78" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="440" y="198" fill="#92400E" fontSize="10.5" fontWeight="800">EXAM TRAP CHECK:</text>
            <text x="440" y="218" fill="#78350F" fontSize="9.5" fontWeight="700">• Digital signatures prove Integrity + Authentication + Non-Repudiation.</text>
            <text x="440" y="236" fill="#78350F" fontSize="9.5" fontWeight="700">• They do NOT encrypt the message body for Confidentiality!</text>
            {activeStep === 3 && <circle data-packet-path="#nr-flow" r="6" fill="#18293D" stroke="#FFFFFF" strokeWidth="2" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.2.2 — AAA FRAMEWORK & DEVICE CERTIFICATES
         ==================================================================== */}
      {concept.id === 'd1-2-aaa-device-auth' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="aaa-main" className="scene-draw-path" d="M 196 150 H 670" stroke="#0E8A86" strokeWidth="3.5" />

          {[
            { idx: 0, x: 20, hex: '#1E64B5', badge: 'STEP 1', title: 'Identification & AuthN', l1: 'Claim Username First', l2: 'VPN Concentrator ->', l3: 'Centralized AAA + MFA' },
            { idx: 1, x: 230, hex: '#7D3FA0', badge: 'STEP 2', title: 'Device Auth (X.509)', l1: 'Corporate Device Cert', l2: 'Signed by Internal CA', l3: 'Blocks Unmanaged BYOD' },
            { idx: 2, x: 440, hex: '#0E8A86', badge: 'STEP 3', title: 'Authorization Models', l1: 'Scalable Abstraction', l2: 'Roles / Groups / Attrs', l3: 'Grants Least Privilege' },
            { idx: 3, x: 650, hex: '#DF6B27', badge: 'STEP 4', title: 'Accounting & Logs', l1: 'Login & Logout Times', l2: 'IP · Resources · Bytes', l3: 'Feeds SIEM Forensics' },
          ].map((col) => (
            <g key={col.idx} onClick={() => onSelectStep(col.idx)} className={`cursor-pointer ${pop(col.idx)}`} opacity={dim(col.idx)}>
              <rect x={col.x} y="36" width="190" height="228" rx="14" fill="#FFFFFF" stroke={strokeHi(col.idx, col.hex)} strokeWidth={strokeW(col.idx)} />
              <rect x={col.x} y="36" width="190" height="34" rx="14" fill={col.hex} />
              <rect x={col.x} y="56" width="190" height="14" fill={col.hex} />
              <text x={col.x + 95} y="57" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">{col.badge} · {col.title.split(' ')[0]}</text>
              <text x={col.x + 95} y="96" textAnchor="middle" fill="#18293D" fontSize="11.5" fontWeight="800">{col.title}</text>
              <rect x={col.x + 14} y="114" width="162" height="34" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x={col.x + 95} y="135" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="700">{col.l1}</text>
              <rect x={col.x + 14} y="158" width="162" height="34" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x={col.x + 95} y="179" textAnchor="middle" fill={col.hex} fontSize="9.5" fontWeight="800">{col.l2}</text>
              <rect x={col.x + 14} y="202" width="162" height="42" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x={col.x + 95} y="227" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="700">{col.l3}</text>
            </g>
          ))}
          <circle data-packet-path="#aaa-main" r="6" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      )}

      {/* ====================================================================
          1.2.3 — ZERO TRUST ARCHITECTURE (CONTROL PLANE PDP vs DATA PLANE PEP)
         ==================================================================== */}
      {concept.id === 'd1-2-zero-trust' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Control Plane Box */}
          <rect x="20" y="14" width="820" height="122" rx="14" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
          <text x="36" y="34" fill="#9A3412" fontSize="11" fontWeight="800">CONTROL PLANE — Policy Decision Point (PDP = Bidirectional PE ↔ PA)</text>

          {/* Step 1: Adaptive Identity */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="36" y="46" width="212" height="76" rx="10" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="142" y="68" textAnchor="middle" fill="#0E8A86" fontSize="10.5" fontWeight="800">2. Adaptive Identity</text>
            <text x="142" y="86" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">Geo · IP · Employee/Contractor</text>
            <text x="142" y="104" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600">Connection Type · Policy-Driven</text>
          </g>

          {/* Step 2: Bidirectional PE <-> PA (Audit Fix!) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="284" y="46" width="210" height="76" rx="10" fill="#FFFFFF" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <text x="389" y="68" textAnchor="middle" fill="#1E64B5" fontSize="11" fontWeight="800">3. Policy Engine (PE)</text>
            <text x="389" y="86" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">Grants / Denies / Revokes</text>
            <text x="389" y="104" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600">Evaluates Trust Policy</text>

            <path id="zt-t-pepa" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 496 76 H 612" stroke="#DF6B27" strokeWidth="3" />
            <path d="M 612 92 H 496" stroke="#1E64B5" strokeWidth="3" />
            <text x="554" y="68" textAnchor="middle" fill="#9A3412" fontSize="8.5" fontWeight="800">BIDIRECTIONAL</text>

            <rect x="614" y="46" width="210" height="76" rx="10" fill="#FFFFFF" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <text x="719" y="68" textAnchor="middle" fill="#DF6B27" fontSize="11" fontWeight="800">Policy Admin (PA)</text>
            <text x="719" y="86" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">Issues Session Tokens</text>
            <text x="719" y="104" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600">Opens / Closes PEP Gate</text>
            {activeStep === 2 && <circle data-packet-path="#zt-t-pepa" r="5.5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          {/* Divider */}
          <line x1="24" y1="150" x2="836" y2="150" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 5" />

          {/* Data Plane Box */}
          <rect x="20" y="164" width="820" height="122" rx="14" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.8" />
          <text x="36" y="184" fill="#1E3A8A" fontSize="11" fontWeight="800">DATA PLANE — Untrusted Zone → PEP Enforcement → Micro-Segmented Trusted Resources</text>

          {/* Step 0: Untrusted Zone */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="36" y="196" width="224" height="76" rx="10" fill="#FFFFFF" stroke={strokeHi(0, '#DC2626')} strokeWidth={strokeW(0)} />
            <text x="148" y="218" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="800">1. Untrusted Security Zone</text>
            <text x="148" y="236" textAnchor="middle" fill="#18293D" fontSize="9.2" fontWeight="700">Eliminate Implicit Trust</text>
            <text x="148" y="254" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600">Limit Entry: In-Building / VPN Only</text>
          </g>

          {/* Step 3: PEP & Trusted Resources */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <path id="zt-t-dp" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 262 234 H 604" stroke="#0E8A86" strokeWidth="3.5" />
            <path d="M 719 122 V 176 H 430 V 196" stroke="#DF6B27" strokeWidth="2.4" strokeDasharray="4 3" />

            <rect x="330" y="196" width="200" height="76" rx="12" fill="#DF6B27" stroke={strokeHi(3, '#18293D')} strokeWidth={strokeW(3)} />
            <text x="430" y="220" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">4. PEP (Enforcement)</text>
            <text x="430" y="238" textAnchor="middle" fill="#FFEDD5" fontSize="9" fontWeight="700">Verifies PA Session Token</text>
            <text x="430" y="256" textAnchor="middle" fill="#FEF3C7" fontSize="8.5" fontWeight="700">Allow / Terminate Traffic</text>

            <rect x="606" y="196" width="218" height="76" rx="10" fill="#FFFFFF" stroke={strokeHi(3, '#1E64B5')} strokeWidth={strokeW(3)} />
            <text x="715" y="218" textAnchor="middle" fill="#0E8A86" fontSize="10.5" fontWeight="800">Trusted Resources</text>
            <text x="715" y="238" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="700">Data · Apps · Cloud · Network</text>
            <text x="715" y="256" textAnchor="middle" fill="#64748B" fontSize="8.5" fontWeight="600">Micro-Segmented Per Session</text>
            {activeStep === 3 && <circle data-packet-path="#zt-t-dp" r="6" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="2" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.2.4 — PHYSICAL SECURITY, 4 SENSORS & DECEPTION DEFENSE
         ==================================================================== */}
      {concept.id === 'd1-2-physical-deception' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Perimeter */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="18" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="400" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="34" width="400" height="12" fill="#1E64B5" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. PERIMETER: BOLLARDS, FENCING, CCTV & 2-PERSON</text>
            {/* Bollard icons */}
            <rect x="38" y="68" width="12" height="44" rx="5" fill="#64748B" />
            <rect x="58" y="68" width="12" height="44" rx="5" fill="#64748B" />
            <rect x="78" y="68" width="12" height="44" rx="5" fill="#64748B" />
            <text x="108" y="74" fill="#18293D" fontSize="10" fontWeight="800">Bollards + Transparent/Opaque Fence</text>
            <text x="108" y="92" fill="#475569" fontSize="9" fontWeight="600">CCTV (Motion/Facial/License Plate) + Lighting</text>
            <text x="108" y="110" fill="#1E64B5" fontSize="9" fontWeight="800">ID Badges (Visual+Log) & Two-Person Integrity</text>
          </g>

          {/* Step 1: Interlocking Access Vestibule (Audit Fix!) */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="440" y="18" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#7D3FA0')} strokeWidth={strokeW(1)} />
            <rect x="440" y="18" width="400" height="28" rx="14" fill="#7D3FA0" />
            <rect x="440" y="34" width="400" height="12" fill="#7D3FA0" />
            <text x="454" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. ACCESS VESTIBULE (AUDIT FIX: 1 DOOR OPEN ONLY)</text>
            <rect x="510" y="58" width="132" height="68" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2.2" />
            {/* Outer closed/locked */}
            <rect x="506" y="66" width="8" height="52" rx="2" fill="#DC2626" />
            <text x="480" y="96" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="800">LOCKED</text>
            {/* Inner open */}
            <rect x="638" y="66" width="8" height="14" rx="2" fill="#10B981" />
            <text x="676" y="96" textAnchor="middle" fill="#047857" fontSize="8.5" fontWeight="800">OPEN</text>
            <path id="vest-t-p" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 556 92 H 684" stroke="#7D3FA0" strokeWidth="2.6" />
            <text x="576" y="84" textAnchor="middle" fill="#6B21A8" fontSize="8.5" fontWeight="800">CHAMBER</text>
            <text x="748" y="84" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="800">Stops</text>
            <text x="748" y="100" textAnchor="middle" fill="#7D3FA0" fontSize="9.5" fontWeight="800">Tailgating</text>
            {activeStep === 1 && <circle data-packet-path="#vest-t-p" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.6" />}
          </g>

          {/* Step 2: 4 Physical Sensors */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="158" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <rect x="20" y="158" width="400" height="28" rx="14" fill="#0E8A86" />
            <rect x="20" y="174" width="400" height="12" fill="#0E8A86" />
            <text x="34" y="176" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. 4 PHYSICAL SENSORS (IR · PRESSURE · MW · ULTRASONIC)</text>
            {[
              { x: 32, t: 'Infrared (IR)', d: 'Body Heat' },
              { x: 126, t: 'Pressure', d: 'Floor Weight' },
              { x: 220, t: 'Microwave', d: 'RF Doppler' },
              { x: 314, t: 'Ultrasonic', d: 'Sound Wave' },
            ].map((s) => (
              <g key={s.t}>
                <rect x={s.x} y="198" width="88" height="68" rx="9" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.6" />
                <text x={s.x + 44} y="224" textAnchor="middle" fill="#0F5C5A" fontSize="9.5" fontWeight="800">{s.t}</text>
                <text x={s.x + 44} y="244" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">{s.d}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Deception Defense */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="440" y="158" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <rect x="440" y="158" width="400" height="28" rx="14" fill="#DF6B27" />
            <rect x="440" y="174" width="400" height="12" fill="#DF6B27" />
            <text x="454" y="176" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. DECEPTION: HONEYPOT / NET / FILE / TOKEN</text>
            <rect x="454" y="198" width="118" height="68" rx="9" fill="#FFF7ED" stroke="#FDBA74" />
            <text x="513" y="220" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="800">Honeypot / Net</text>
            <text x="513" y="238" textAnchor="middle" fill="#475569" fontSize="8.2" fontWeight="600">Decoy host / LAN</text>
            <text x="513" y="252" textAnchor="middle" fill="#DF6B27" fontSize="7.5" fontWeight="700">projecthoneypot.org</text>

            <rect x="582" y="198" width="118" height="68" rx="9" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="641" y="220" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="800">Honeyfile</text>
            <text x="641" y="238" textAnchor="middle" fill="#18293D" fontSize="8.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">passwords.txt</text>
            <text x="641" y="253" textAnchor="middle" fill="#78350F" fontSize="7.8" fontWeight="600">Alerts when opened</text>

            <rect x="710" y="198" width="118" height="68" rx="9" fill="#FAF5FF" stroke="#C084FC" />
            <text x="769" y="220" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">Honeytoken</text>
            <text x="769" y="238" textAnchor="middle" fill="#475569" fontSize="8.2" fontWeight="700">Fake API Key / Pixel</text>
            <text x="769" y="253" textAnchor="middle" fill="#7D3FA0" fontSize="7.8" fontWeight="700">Falsified DB row</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.2.5 — GAP ANALYSIS & SECURITY BASELINES
         ==================================================================== */}
      {concept.id === 'd1-2-gap-analysis' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="gap-flow" className="scene-draw-path" d="M 198 150 H 670" stroke="#D97706" strokeWidth="3.5" />

          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="34" width="190" height="232" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="34" width="190" height="32" rx="14" fill="#1E64B5" />
            <rect x="20" y="52" width="190" height="14" fill="#1E64B5" />
            <text x="115" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. TARGET BASELINE</text>
            <rect x="34" y="84" width="162" height="44" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="115" y="103" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">NIST SP 800-171 Rev 2</text>
            <text x="115" y="118" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">CUI Federal Baseline</text>
            <rect x="34" y="140" width="162" height="44" rx="8" fill="#F0FDFA" stroke="#5EEAD4" />
            <text x="115" y="159" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="800">ISO / IEC 27001</text>
            <text x="115" y="174" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">Global ISMS Standard</text>
            <rect x="34" y="196" width="162" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="115" y="222" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="700">Custom Org Baseline</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="230" y="34" width="190" height="232" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="230" y="34" width="190" height="32" rx="14" fill="#0E8A86" />
            <rect x="230" y="52" width="190" height="14" fill="#0E8A86" />
            <text x="325" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">2. CURRENT STATE</text>
            {['People (Skills / Staffing)', 'Policies (SOPs / Rules)', 'Systems (Tech / Patching)'].map((p, idx) => (
              <g key={p}>
                <rect x="244" y={86 + idx * 54} width="162" height="42" rx="8" fill="#F0FDFA" stroke="#5EEAD4" />
                <text x="325" y={111 + idx * 54} textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="800">{p}</text>
              </g>
            ))}
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="440" y="34" width="190" height="232" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#D97706')} strokeWidth={strokeW(2)} />
            <rect x="440" y="34" width="190" height="32" rx="14" fill="#D97706" />
            <rect x="440" y="52" width="190" height="14" fill="#D97706" />
            <text x="535" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. R / Y / G MATRIX</text>
            <rect x="456" y="86" width="158" height="44" rx="8" fill="#DC2626" />
            <text x="535" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">RED — Severe Gap</text>
            <text x="535" y="121" textAnchor="middle" fill="#FEE2E2" fontSize="8.5" fontWeight="600">Fix Immediately</text>
            <rect x="456" y="140" width="158" height="44" rx="8" fill="#F59E0B" />
            <text x="535" y="160" textAnchor="middle" fill="#18293D" fontSize="10" fontWeight="800">YELLOW — Partial</text>
            <text x="535" y="175" textAnchor="middle" fill="#451A03" fontSize="8.5" fontWeight="700">Complete Controls</text>
            <rect x="456" y="194" width="158" height="44" rx="8" fill="#10B981" />
            <text x="535" y="214" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">GREEN — Baseline Met</text>
            <text x="535" y="229" textAnchor="middle" fill="#D1FAE5" fontSize="8.5" fontWeight="600">Monitor & Maintain</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="650" y="34" width="190" height="232" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#18293D')} strokeWidth={strokeW(3)} />
            <rect x="650" y="34" width="190" height="32" rx="14" fill="#18293D" />
            <rect x="650" y="52" width="190" height="14" fill="#18293D" />
            <text x="745" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. GAP REPORT</text>
            {['Estimated Time', 'Budget / Cost', 'Required Equipment', 'Change Control Plan'].map((r, idx) => (
              <g key={r}>
                <rect x="664" y={84 + idx * 42} width="162" height="32" rx="7" fill="#FEF3C7" stroke="#F59E0B" />
                <text x="745" y={104 + idx * 42} textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="800">{r}</text>
              </g>
            ))}
          </g>
          <circle data-packet-path="#gap-flow" r="6" fill="#18293D" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      )}

      {/* ====================================================================
          1.3.1 — CHANGE REQUEST, STAKEHOLDERS & DUAL RISK ANALYSIS
         ==================================================================== */}
      {concept.id === 'd1-3-request-dual-risk' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="20" width="250" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="20" width="250" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="36" width="250" height="14" fill="#1E64B5" />
            <text x="34" y="39" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. CHANGE CONTROL FORM</text>
            {['Reason for Change', 'Exact Technical Scope', 'Proposed Date / Time', 'Affected Systems', 'Expected Impact'].map((f, i) => (
              <g key={f}>
                <rect x="34" y={66 + i * 39} width="222" height="30" rx="7" fill="#EFF6FF" stroke="#BFDBFE" />
                <text x="46" y={85 + i * 39} fill="#18293D" fontSize="9.5" fontWeight="800">✓ {f}</text>
              </g>
            ))}
          </g>

          {/* Step 1: Dual Risk Scale */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="290" y="20" width="550" height="136" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <rect x="290" y="20" width="550" height="30" rx="14" fill="#DF6B27" />
            <rect x="290" y="36" width="550" height="14" fill="#DF6B27" />
            <text x="306" y="39" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. DUAL RISK ANALYSIS (HIGH / MEDIUM / LOW)</text>

            <rect x="310" y="66" width="214" height="72" rx="10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.8" />
            <text x="417" y="88" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">RISK OF MAKING CHANGE</text>
            <text x="417" y="106" textAnchor="middle" fill="#7F1D1D" fontSize="9" fontWeight="700">App Breakage · OS Crash</text>
            <text x="417" y="122" textAnchor="middle" fill="#7F1D1D" fontSize="9" fontWeight="700">Data Corruption · Outage</text>

            <text x="565" y="108" textAnchor="middle" fill="#18293D" fontSize="14" fontWeight="900">VS</text>

            <rect x="606" y="66" width="214" height="72" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            <text x="713" y="88" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">RISK OF NOT CHANGING</text>
            <text x="713" y="106" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="700">Unpatched Critical CVEs</text>
            <text x="713" y="122" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="700">Breach or Future Downtime</text>
          </g>

          {/* Step 2: Owners */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="290" y="170" width="265" height="110" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <text x="306" y="194" fill="#0E8A86" fontSize="10.5" fontWeight="800">3. STAKEHOLDERS & OWNERS</text>
            <text x="306" y="218" fill="#18293D" fontSize="10" fontWeight="700">• Business & Application Owners</text>
            <text x="306" y="238" fill="#18293D" fontSize="10" fontWeight="700">• Data Owners & End Users</text>
            <text x="306" y="258" fill="#0E8A86" fontSize="9" fontWeight="800">Accountable for sign-off & verification</text>
          </g>

          {/* Step 3: Dependencies & Legacy */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="575" y="170" width="265" height="110" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="591" y="194" fill="#7D3FA0" fontSize="10.5" fontWeight="800">4. DEPENDENCIES & LEGACY APPS</text>
            <text x="591" y="218" fill="#18293D" fontSize="10" fontWeight="700">• Upstream / Downstream DB & Auth</text>
            <text x="591" y="238" fill="#DC2626" fontSize="10" fontWeight="800">• Fragile “Do Not Touch” Legacy Apps</text>
            <text x="591" y="258" fill="#64748B" fontSize="9" fontWeight="700">Document upfront to avoid surprise outages</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.3.2 — CCB / CAB APPROVAL & STRICT SCOPE GOVERNANCE
         ==================================================================== */}
      {concept.id === 'd1-3-ccb-scope' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="20" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#0E8A86')} strokeWidth={strokeW(0)} />
            <rect x="20" y="20" width="400" height="28" rx="14" fill="#0E8A86" />
            <rect x="20" y="36" width="400" height="12" fill="#0E8A86" />
            <text x="36" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. CCB / CAB QUORUM APPROVAL</text>
            <text x="36" y="72" fill="#18293D" fontSize="10.5" fontWeight="800">Change Control Board (CCB) / Advisory Board (CAB)</text>
            <text x="36" y="92" fill="#475569" fontSize="9.5" fontWeight="600">Cross-functional review: Security · NetOps · SysOps · Business</text>
            <text x="36" y="114" fill="#0E8A86" fontSize="9.5" fontWeight="800">Validates sandbox results, risk score & tested backout plan</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="440" y="20" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="440" y="20" width="400" height="28" rx="14" fill="#1E64B5" />
            <rect x="440" y="36" width="400" height="12" fill="#1E64B5" />
            <text x="456" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. PROACTIVE DOWNTIME COMMUNICATION</text>
            <text x="456" y="72" fill="#18293D" fontSize="10.5" fontWeight="800">Centralized Change Calendar + Email Broadcasts</text>
            <text x="456" y="92" fill="#475569" fontSize="9.5" fontWeight="600">Alerts end users, help desk, and SOC before maintenance begins</text>
            <text x="456" y="114" fill="#1E64B5" fontSize="9.5" fontWeight="800">SOC distinguishes planned work from active cyberattacks</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="160" width="400" height="122" rx="14" fill="#FFFBEB" stroke={strokeHi(2, '#D97706')} strokeWidth={strokeW(2)} />
            <text x="36" y="186" fill="#92400E" fontSize="11" fontWeight="800">3. STRICT SCOPE RESTRICTIONS (ZERO CREEP)</text>
            <path id="sc-block" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 38 232 H 158" stroke="#DC2626" strokeWidth="3" />
            <rect x="164" y="204" width="12" height="56" rx="4" fill="#DC2626" />
            <text x="98" y="220" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontWeight="800">“While I’m in here”</text>
            <text x="192" y="222" fill="#18293D" fontSize="10" fontWeight="800">Unapproved Tweaks FORBIDDEN</text>
            <text x="192" y="242" fill="#78350F" fontSize="9" fontWeight="700">Extra changes invalidate tested backouts</text>
            <text x="192" y="258" fill="#78350F" fontSize="9" fontWeight="700">and obscure outage root cause.</text>
            {activeStep === 2 && <circle data-packet-path="#sc-block" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="440" y="160" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="456" y="186" fill="#7D3FA0" fontSize="11" fontWeight="800">4. FORMAL SCOPE EXPANSION POLICY</text>
            <path id="sc-exp" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 456 232 H 796" stroke="#7D3FA0" strokeWidth="3" strokeDasharray="5 3" />
            <rect x="456" y="210" width="106" height="44" rx="8" fill="#FAF5FF" stroke="#C084FC" />
            <text x="509" y="236" textAnchor="middle" fill="#6B21A8" fontSize="9" fontWeight="800">New Prerequisite</text>
            <rect x="588" y="210" width="106" height="44" rx="8" fill="#7D3FA0" />
            <text x="641" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">Policy Escalation</text>
            <rect x="720" y="210" width="106" height="44" rx="8" fill="#CCFBF1" stroke="#0E8A86" />
            <text x="773" y="236" textAnchor="middle" fill="#0F5C5A" fontSize="9" fontWeight="800">Approved / Halt</text>
            {activeStep === 3 && <circle data-packet-path="#sc-exp" r="5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.5" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.3.3 — SANDBOX TESTING, FULL BACKUP & BACKOUT PLAN
         ==================================================================== */}
      {concept.id === 'd1-3-sandbox-backup-backout' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <path id="sbx-loop" className="scene-draw-path" d="M 206 106 H 644" stroke="#DF6B27" strokeWidth="3" />

          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="24" width="256" height="148" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <rect x="20" y="24" width="256" height="28" rx="14" fill="#DF6B27" />
            <rect x="20" y="38" width="256" height="14" fill="#DF6B27" />
            <text x="34" y="42" fill="#FFFFFF" fontSize="10" fontWeight="800">1. SANDBOX MIRROR (PRE-PROD)</text>
            <text x="36" y="76" fill="#18293D" fontSize="10.5" fontWeight="800">Test BEFORE Final Approval</text>
            <text x="36" y="96" fill="#475569" fontSize="9.2" fontWeight="600">Isolated clone matching Prod OS/apps</text>
            <text x="36" y="116" fill="#DF6B27" fontSize="9" fontWeight="800">Record test evidence for CCB review</text>
            <text x="36" y="144" fill="#B45309" fontSize="8.5" fontWeight="700">Fix: Allow/Deny lists are NOT a sandbox step</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="302" y="24" width="256" height="148" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#D97706')} strokeWidth={strokeW(1)} />
            <rect x="302" y="24" width="256" height="28" rx="14" fill="#D97706" />
            <rect x="302" y="38" width="256" height="14" fill="#D97706" />
            <text x="316" y="42" fill="#FFFFFF" fontSize="10" fontWeight="800">2. TEST BACKOUT IN SANDBOX</text>
            <text x="318" y="76" fill="#18293D" fontSize="10.5" fontWeight="800">Even When Change Passes!</text>
            <text x="318" y="96" fill="#475569" fontSize="9.2" fontWeight="600">Proves rollback script cleanly undoes</text>
            <text x="318" y="112" fill="#475569" fontSize="9.2" fontWeight="600">schema/config edits before prod night.</text>
            <rect x="318" y="128" width="224" height="28" rx="7" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="430" y="146" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="800">Untested Backout = 3 AM Disaster</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="584" y="24" width="256" height="148" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <rect x="584" y="24" width="256" height="28" rx="14" fill="#1E64B5" />
            <rect x="584" y="38" width="256" height="14" fill="#1E64B5" />
            <text x="598" y="42" fill="#FFFFFF" fontSize="10" fontWeight="800">3. PRE-CHANGE FULL BACKUP</text>
            <text x="600" y="76" fill="#18293D" fontSize="10.5" fontWeight="800">Last-Resort Production Net</text>
            <text x="600" y="96" fill="#475569" fontSize="9.2" fontWeight="600">Captured right before touching Prod.</text>
            <text x="600" y="116" fill="#1E64B5" fontSize="9.2" fontWeight="800">Recovers if BOTH change AND</text>
            <text x="600" y="132" fill="#1E64B5" fontSize="9.2" fontWeight="800">backout script fail mid-rollout!</text>
          </g>

          {/* Step 3: Version Control & Direct Production Reversion Bar */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="20" y="190" width="820" height="92" rx="14" fill="#18293D" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <text x="40" y="218" fill="#FDE68A" fontSize="11" fontWeight="800">4. VERSION CONTROL & DIRECT PRODUCTION REVERSION (AUDIT FIX)</text>
            <path id="sbx-rev" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 760 250 H 320" stroke="#FB923C" strokeWidth="3.5" strokeDasharray="6 4" />
            <rect x="40" y="232" width="268" height="36" rx="8" fill="#253A54" stroke="#5EEAD4" />
            <text x="174" y="254" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">Code · Router Configs · Windows Registry</text>
            <rect x="708" y="232" width="112" height="36" rx="8" fill="#DF6B27" />
            <text x="764" y="254" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">PROD REVERT</text>
            <text x="515" y="242" textAnchor="middle" fill="#FED7AA" fontSize="9" fontWeight="800">Reverts Prod directly to Last Known Good (NOT Step 1!)</text>
            {activeStep === 3 && <circle data-packet-path="#sbx-rev" r="6" fill="#5EEAD4" stroke="#18293D" strokeWidth="2" />}
          </g>
          {activeStep < 3 && <circle data-packet-path="#sbx-loop" r="5.5" fill="#18293D" stroke="#FFFFFF" strokeWidth="1.8" />}
        </svg>
      )}

      {/* ====================================================================
          1.3.4 — MAINTENANCE WINDOWS, CHANGE FREEZES & 24/7 FAILOVER
         ==================================================================== */}
      {concept.id === 'd1-3-windows-freezes-failover' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="18" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="400" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="34" width="400" height="12" fill="#1E64B5" />
            <text x="36" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. SCHEDULED MAINTENANCE WINDOWS</text>
            <rect x="36" y="64" width="368" height="28" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <rect x="176" y="66" width="110" height="24" rx="6" fill="#1E64B5" />
            <text x="231" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">SUN 02:00–05:00</text>
            <text x="36" y="116" fill="#475569" fontSize="9.5" fontWeight="700">Off-peak slot sized with buffer time to execute Backout Plan</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="440" y="18" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="440" y="18" width="400" height="28" rx="14" fill="#0E8A86" />
            <rect x="440" y="34" width="400" height="12" fill="#0E8A86" />
            <text x="456" y="36" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. SEASONAL CHANGE FREEZES</text>
            <rect x="456" y="62" width="368" height="34" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
            <text x="640" y="83" textAnchor="middle" fill="#0369A1" fontSize="10.5" fontWeight="800">RETAIL FREEZE: THANKSGIVING → NEW YEAR’S</text>
            <text x="456" y="116" fill="#475569" fontSize="9.5" fontWeight="700">Halts all routine changes (Emergency CVE path still exists)</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="158" width="510" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#7D3FA0')} strokeWidth={strokeW(2)} />
            <rect x="20" y="158" width="510" height="28" rx="14" fill="#7D3FA0" />
            <rect x="20" y="174" width="510" height="12" fill="#7D3FA0" />
            <text x="36" y="176" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. 24/7 PRIMARY / SECONDARY FAILOVER UPDATES</text>
            <path id="fo-path" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 110 234 L 265 212 L 424 234" stroke="#7D3FA0" strokeWidth="3" />
            <rect x="36" y="206" width="136" height="58" rx="9" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="104" y="228" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">1. Shift Users</text>
            <text x="104" y="246" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">To Secondary</text>

            <rect x="198" y="206" width="142" height="58" rx="9" fill="#7D3FA0" />
            <text x="269" y="228" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">2. Patch Primary</text>
            <text x="269" y="246" textAnchor="middle" fill="#E9D5FF" fontSize="8.5" fontWeight="700">Monitor Stability</text>

            <rect x="366" y="206" width="146" height="58" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="439" y="228" textAnchor="middle" fill="#0F5C5A" fontSize="9.5" fontWeight="800">3. Fail Back Live</text>
            <text x="439" y="246" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">Zero Downtime SLA</text>
            {activeStep === 2 && <circle data-packet-path="#fo-path" r="5.5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="548" y="158" width="292" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#18293D')} strokeWidth={strokeW(3)} />
            <rect x="548" y="158" width="292" height="28" rx="14" fill="#18293D" />
            <rect x="548" y="174" width="292" height="12" fill="#18293D" />
            <text x="562" y="176" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. SOP-DRIVEN EXECUTION</text>
            <text x="564" y="214" fill="#18293D" fontSize="10" fontWeight="800">• Follow Approved Runbook</text>
            <text x="564" y="236" fill="#475569" fontSize="9.5" fontWeight="700">• Log Every Step & Timestamp</text>
            <text x="564" y="258" fill="#0E8A86" fontSize="9.5" fontWeight="800">• Stay Strictly In Scope</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.3.5 — 3 RESTART LEVELS, ALLOW/DENY LISTS & OWNER VERIFICATION
         ==================================================================== */}
      {concept.id === 'd1-3-restarts-allowlists-verify' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 3 Restart Levels Pyramid */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="18" width="278" height="264" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="278" height="30" rx="14" fill="#DF6B27" />
            <rect x="20" y="34" width="278" height="14" fill="#DF6B27" />
            <text x="34" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. 3 RESTART LEVELS (BLAST RADIUS)</text>

            <rect x="58" y="68" width="202" height="52" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
            <text x="159" y="90" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">Level 1: Application Restart</text>
            <text x="159" y="107" textAnchor="middle" fill="#047857" fontSize="8.8" fontWeight="700">Lowest Impact (Single App)</text>

            <rect x="44" y="134" width="230" height="56" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
            <text x="159" y="158" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">Level 2: Service / Linux Daemon</text>
            <text x="159" y="175" textAnchor="middle" fill="#B45309" fontSize="8.8" fontWeight="700">Medium Impact (e.g. httpd / sshd)</text>

            <rect x="32" y="204" width="254" height="60" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2" />
            <text x="159" y="229" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">Level 3: Full OS Reboot / Power Cycle</text>
            <text x="159" y="247" textAnchor="middle" fill="#B91C1C" fontSize="8.8" fontWeight="700">Highest Impact (Kernel / Firmware)</text>
          </g>

          {/* Step 1: Allow Lists vs Deny Lists */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="316" y="18" width="252" height="264" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="316" y="18" width="252" height="30" rx="14" fill="#1E64B5" />
            <rect x="316" y="34" width="252" height="14" fill="#1E64B5" />
            <text x="330" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. ALLOW VS. DENY LISTS</text>

            <rect x="332" y="66" width="220" height="90" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="442" y="88" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800">ALLOW LIST (Default-Deny)</text>
            <text x="442" y="108" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">Only explicitly approved apps run;</text>
            <text x="442" y="124" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">everything else is BLOCKED.</text>
            <text x="442" y="142" textAnchor="middle" fill="#0E8A86" fontSize="8.5" fontWeight="800">Highest Security Posture</text>

            <rect x="332" y="172" width="220" height="92" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="442" y="194" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="800">DENY LIST (Default-Allow)</text>
            <text x="442" y="214" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">Known bad items blocked (e.g. AV);</text>
            <text x="442" y="230" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="700">unknown items allowed by default.</text>
            <text x="442" y="248" textAnchor="middle" fill="#B45309" fontSize="8.2" fontWeight="800">Audit Fix: Technical Change Example</text>
          </g>

          {/* Step 2 & Step 3: Owner Verify + Living Docs */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="586" y="18" width="254" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <rect x="586" y="18" width="254" height="28" rx="14" fill="#0E8A86" />
            <rect x="586" y="34" width="254" height="12" fill="#0E8A86" />
            <text x="600" y="36" fill="#FFFFFF" fontSize="10" fontWeight="800">3. OWNER & USER VERIFICATION</text>
            <text x="602" y="74" fill="#18293D" fontSize="10.5" fontWeight="800">Formal Business Confirmation</text>
            <text x="602" y="94" fill="#475569" fontSize="9.2" fontWeight="600">App/Data Owner + end users test</text>
            <text x="602" y="110" fill="#475569" fontSize="9.2" fontWeight="600">live workflows before ticket closure.</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="586" y="158" width="254" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#18293D')} strokeWidth={strokeW(3)} />
            <rect x="586" y="158" width="254" height="28" rx="14" fill="#18293D" />
            <rect x="586" y="174" width="254" height="12" fill="#18293D" />
            <text x="600" y="176" fill="#FFFFFF" fontSize="10" fontWeight="800">4. UPDATE DIAGRAMS & AUDIT</text>
            <text x="602" y="212" fill="#18293D" fontSize="10" fontWeight="800">• Network Topology Diagrams</text>
            <text x="602" y="232" fill="#18293D" fontSize="10" fontWeight="800">• Updated SOPs & Policies</text>
            <text x="602" y="252" fill="#0E8A86" fontSize="9.5" fontWeight="800">• Permanent Audit Trails Closed</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.4.1 — ENCRYPTING DATA (AT REST, DB, IN TRANSIT, KEY STRENGTH)
         ==================================================================== */}
      {concept.id === 'd1-4-data-encryption-scopes' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="16" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="16" width="400" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="32" width="400" height="12" fill="#1E64B5" />
            <text x="36" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. DATA AT REST: FDE (BITLOCKER) & FILE (EFS)</text>
            <rect x="36" y="58" width="176" height="68" rx="9" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="124" y="80" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">Full-Disk (FDE)</text>
            <text x="124" y="98" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">BitLocker · FileVault</text>
            <text x="124" y="114" textAnchor="middle" fill="#1E64B5" fontSize="8" fontWeight="700">Protects stolen laptops</text>

            <rect x="228" y="58" width="176" height="68" rx="9" fill="#F0FDFA" stroke="#5EEAD4" />
            <text x="316" y="80" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="800">File-Level (EFS)</text>
            <text x="316" y="98" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Windows EFS Folders</text>
            <text x="316" y="114" textAnchor="middle" fill="#0E8A86" fontSize="8" fontWeight="700">Per-user file protection</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="440" y="16" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="440" y="16" width="400" height="28" rx="14" fill="#0E8A86" />
            <rect x="440" y="32" width="400" height="12" fill="#0E8A86" />
            <text x="456" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. DATABASE: TDE VS. COLUMN-LEVEL</text>
            <rect x="456" y="58" width="176" height="68" rx="9" fill="#F0FDFA" stroke="#0E8A86" />
            <text x="544" y="80" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="800">Transparent (TDE)</text>
            <text x="544" y="98" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Entire DB File on Disk</text>
            <text x="544" y="114" textAnchor="middle" fill="#0E8A86" fontSize="8" fontWeight="700">Seamless to applications</text>

            <rect x="648" y="58" width="176" height="68" rx="9" fill="#FAF5FF" stroke="#C084FC" />
            <text x="736" y="80" textAnchor="middle" fill="#6B21A8" fontSize="10" fontWeight="800">Column-Level</text>
            <text x="736" y="98" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Selective SSN / CC Cols</text>
            <text x="736" y="114" textAnchor="middle" fill="#7D3FA0" fontSize="8" fontWeight="700">Lower query overhead</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="158" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <rect x="20" y="158" width="400" height="28" rx="14" fill="#DF6B27" />
            <rect x="20" y="174" width="400" height="12" fill="#DF6B27" />
            <text x="36" y="176" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. DATA IN TRANSIT: HTTPS · TLS VPN · IPSEC</text>
            <path id="enc-tr" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 52 230 H 384" stroke="#DF6B27" strokeWidth="4" />
            <rect x="134" y="206" width="172" height="48" rx="24" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="220" y="226" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="800">Encrypted Tunnel</text>
            <text x="220" y="242" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">HTTPS · Client TLS · IPsec</text>
            {activeStep === 2 && <circle data-packet-path="#enc-tr" r="5.5" fill="#18293D" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="440" y="158" width="400" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="440" y="158" width="400" height="28" rx="14" fill="#7D3FA0" />
            <rect x="440" y="174" width="400" height="12" fill="#7D3FA0" />
            <text x="456" y="176" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. KEY LENGTHS, SAME-KEY AES & STRETCHING</text>
            <text x="456" y="210" fill="#18293D" fontSize="10" fontWeight="800">• Symmetric ≥128-bit (Fast, Same Key Dec, ~10-user limit)</text>
            <text x="456" y="232" fill="#7D3FA0" fontSize="10" fontWeight="800">• Asymmetric ≥3072-bit · Public Algo + Secret Key</text>
            <text x="456" y="254" fill="#0E8A86" fontSize="10" fontWeight="800">• Key Stretching: Slows brute force via 1000s of rounds</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.4.2 — KEY EXCHANGE, HARDWARE VAULTS & KEY ESCROW
         ==================================================================== */}
      {concept.id === 'd1-4-key-exchange-hardware' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top Row: Step 0 Key Exchange */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="16" width="820" height="120" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="16" width="820" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="32" width="820" height="12" fill="#1E64B5" />
            <text x="36" y="34" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. KEY EXCHANGE: IN-BAND (ECDHE / EPHEMERAL) VS. OUT-OF-BAND (COURIER / PHONE)</text>

            <rect x="38" y="56" width="236" height="66" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="156" y="76" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">Alice: Own Priv + Bob Pub</text>
            <text x="156" y="96" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="800">= Derived Shared AES Key</text>
            <text x="156" y="112" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="600">Shared key NEVER crosses wire!</text>

            <path id="kx-t-p" className={activeStep === 0 ? 'scene-draw-path' : ''} d="M 276 89 H 584" stroke="#1E64B5" strokeWidth="3" strokeDasharray="5 3" />
            <rect x="352" y="69" width="156" height="40" rx="20" fill="#18293D" />
            <text x="430" y="87" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="800">PUBLIC KEYS ONLY</text>
            <text x="430" y="100" textAnchor="middle" fill="#CBD5E1" fontSize="7.8" fontWeight="700">In-Band ECDHE / PGP</text>

            <rect x="586" y="56" width="236" height="66" rx="10" fill="#F0FDFA" stroke="#5EEAD4" />
            <text x="704" y="76" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="800">Bob: Own Priv + Alice Pub</text>
            <text x="704" y="96" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="800">= Identical Shared Key!</text>
            <text x="704" y="112" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="600">Or Out-of-Band (Courier/Phone)</text>
            {activeStep === 0 && <circle data-packet-path="#kx-t-p" r="5.5" fill="#FDE68A" stroke="#18293D" strokeWidth="1.8" />}
          </g>

          {/* Bottom Row: Hardware Vaults & Key Escrow */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="20" y="154" width="260" height="128" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#7D3FA0')} strokeWidth={strokeW(1)} />
            <rect x="20" y="154" width="260" height="28" rx="14" fill="#7D3FA0" />
            <rect x="20" y="170" width="260" height="12" fill="#7D3FA0" />
            <text x="34" y="172" fill="#FFFFFF" fontSize="10" fontWeight="800">2. TPM VS. HSM</text>
            <text x="34" y="206" fill="#6B21A8" fontSize="10" fontWeight="800">TPM (Motherboard Chip)</text>
            <text x="34" y="222" fill="#475569" fontSize="8.8" fontWeight="600">Endpoint BitLocker keys & boot hash</text>
            <text x="34" y="246" fill="#1E64B5" fontSize="10" fontWeight="800">HSM (Enterprise Appliance)</text>
            <text x="34" y="262" fill="#475569" fontSize="8.8" fontWeight="600">CA/Server keys + crypto accelerators</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="300" y="154" width="260" height="128" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <rect x="300" y="154" width="260" height="28" rx="14" fill="#0E8A86" />
            <rect x="300" y="170" width="260" height="12" fill="#0E8A86" />
            <text x="314" y="172" fill="#FFFFFF" fontSize="10" fontWeight="800">3. SECURE ENCLAVE</text>
            <text x="314" y="208" fill="#0F5C5A" fontSize="10" fontWeight="800">Isolated Silicon Co-Processor</text>
            <text x="314" y="228" fill="#475569" fontSize="9" fontWeight="700">• Own Secure Boot ROM</text>
            <text x="314" y="246" fill="#475569" fontSize="9" fontWeight="700">• Hardware True RNG (TRNG)</text>
            <text x="314" y="264" fill="#0E8A86" fontSize="9" fontWeight="800">• Immutable Root Keys (OS-isolated)</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="580" y="154" width="260" height="128" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#DF6B27')} strokeWidth={strokeW(3)} />
            <rect x="580" y="154" width="260" height="28" rx="14" fill="#DF6B27" />
            <rect x="580" y="170" width="260" height="12" fill="#DF6B27" />
            <text x="594" y="172" fill="#FFFFFF" fontSize="10" fontWeight="800">4. KEY ESCROW & KMS</text>
            <text x="594" y="208" fill="#9A3412" fontSize="10" fontWeight="800">Key Escrow Recovery Vault</text>
            <text x="594" y="226" fill="#475569" fontSize="8.8" fontWeight="600">Decrypts departed employee files</text>
            <text x="594" y="248" fill="#18293D" fontSize="10" fontWeight="800">Centralized Key Management</text>
            <text x="594" y="264" fill="#0E8A86" fontSize="8.8" fontWeight="700">Separates keys from data + Auto Rotate</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.4.3 — HASHING, PASSWORD SALTING & DIGITAL SIGNATURES
         ==================================================================== */}
      {concept.id === 'd1-4-hashing-signatures' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: SHA-256 64 Hex */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="16" width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#0E8A86')} strokeWidth={strokeW(0)} />
            <rect x="20" y="16" width="400" height="28" rx="14" fill="#0E8A86" />
            <rect x="20" y="32" width="400" height="12" fill="#0E8A86" />
            <text x="34" y="34" fill="#FFFFFF" fontSize="10.2" fontWeight="800">1. SHA-256 = 64 HEX CHARS (NOT DECIMAL!)</text>
            <rect x="34" y="58" width="372" height="32" rx="8" fill="#18293D" />
            <text x="220" y="78" textAnchor="middle" fill="#5EEAD4" fontSize="9.2" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              9f86d081884c7d659a2feaa0c55ad015...a0f5c41b
            </text>
            <text x="36" y="110" fill="#18293D" fontSize="9.5" fontWeight="700">• 1-bit change alters whole digest (Avalanche Effect)</text>
            <text x="36" y="126" fill="#DC2626" fontSize="9.2" fontWeight="800">• MD5 deprecated due to Hash Collisions</text>
          </g>

          {/* Step 1: Password + Unique Salt */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="440" y="16" width="400" height="122" rx="14" fill="#FFFBEB" stroke={strokeHi(1, '#D97706')} strokeWidth={strokeW(1)} />
            <rect x="440" y="16" width="400" height="28" rx="14" fill="#D97706" />
            <rect x="440" y="32" width="400" height="12" fill="#D97706" />
            <text x="454" y="34" fill="#FFFFFF" fontSize="10.2" fontWeight="800">2. SALTS PROTECT PASSWORDS (DEFEAT RAINBOW)</text>
            <path id="hs-salt" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 468 82 H 790" stroke="#D97706" strokeWidth="3" />
            <rect x="456" y="64" width="90" height="36" rx="8" fill="#FFFFFF" stroke="#F59E0B" />
            <text x="501" y="86" textAnchor="middle" fill="#18293D" fontSize="9" fontWeight="800">Pwd + Salt</text>
            <rect x="576" y="64" width="96" height="36" rx="8" fill="#D97706" />
            <text x="624" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">Hash + Stretch</text>
            <rect x="700" y="64" width="124" height="36" rx="8" fill="#ECFDF5" stroke="#10B981" />
            <text x="762" y="86" textAnchor="middle" fill="#065F46" fontSize="8.8" fontWeight="800">No Rainbow Match</text>
            <text x="456" y="122" fill="#92400E" fontSize="9" fontWeight="800">Audit Fix: Separate Password Salting from Document Integrity!</text>
            {activeStep === 1 && <circle data-packet-path="#hs-salt" r="5" fill="#18293D" stroke="#FFFFFF" strokeWidth="1.6" />}
          </g>

          {/* Step 2 & Step 3: Reversed Digital Signature Keys */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="156" width="510" height="126" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <rect x="20" y="156" width="510" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="172" width="510" height="12" fill="#1E64B5" />
            <text x="36" y="174" fill="#FFFFFF" fontSize="10.2" fontWeight="800">3. DIGITAL SIGNATURES: REVERSED ASYMMETRIC KEYS!</text>
            <path id="hs-sig" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M 106 232 H 460" stroke="#1E64B5" strokeWidth="3" />
            <rect x="36" y="204" width="110" height="56" rx="9" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="91" y="226" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="800">1. Hash Doc</text>
            <text x="91" y="244" textAnchor="middle" fill="#1E64B5" fontSize="8.5" fontWeight="700">SHA-256 Digest</text>

            <rect x="176" y="204" width="154" height="56" rx="9" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="253" y="226" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="800">2. SENDER PRIVATE</text>
            <text x="253" y="244" textAnchor="middle" fill="#DF6B27" fontSize="8.5" fontWeight="700">Signs / Encrypts Hash</text>

            <rect x="358" y="204" width="154" height="56" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="435" y="226" textAnchor="middle" fill="#0F5C5A" fontSize="9.5" fontWeight="800">3. SENDER PUBLIC</text>
            <text x="435" y="244" textAnchor="middle" fill="#0E8A86" fontSize="8.5" fontWeight="700">Anyone Verifies Match</text>
            {activeStep === 2 && <circle data-packet-path="#hs-sig" r="5.5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.8" />}
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="548" y="156" width="292" height="126" rx="14" fill="#18293D" stroke={strokeHi(3, '#5EEAD4')} strokeWidth={strokeW(3)} />
            <text x="564" y="184" fill="#FDE68A" fontSize="10.5" fontWeight="800">4. THREE PROVEN GUARANTEES</text>
            <text x="564" y="210" fill="#FFFFFF" fontSize="10" fontWeight="800">✓ Integrity (Hash unchanged)</text>
            <text x="564" y="232" fill="#FFFFFF" fontSize="10" fontWeight="800">✓ Authentication (Verified signer)</text>
            <text x="564" y="254" fill="#FFFFFF" fontSize="10" fontWeight="800">✓ Non-Repudiation (Can’t deny)</text>
            <text x="564" y="272" fill="#FCA5A5" fontSize="8.8" fontWeight="700">✗ Does NOT provide Confidentiality</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.4.4 — PKI HIERARCHY, CSR, SAN/WILDCARD & OCSP STAPLING
         ==================================================================== */}
      {concept.id === 'd1-4-pki-certificates' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Trust Hierarchy */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="18" width="254" height="264" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <rect x="20" y="18" width="254" height="28" rx="14" fill="#DF6B27" />
            <rect x="20" y="34" width="254" height="12" fill="#DF6B27" />
            <text x="34" y="36" fill="#FFFFFF" fontSize="10" fontWeight="800">1. ROOT OF TRUST CHAIN</text>
            <rect x="52" y="62" width="190" height="44" rx="9" fill="#18293D" />
            <text x="147" y="82" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="800">Offline Root CA</text>
            <text x="147" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontWeight="600">Public CA / Internal CA</text>
            <line x1="147" y1="106" x2="147" y2="128" stroke="#DF6B27" strokeWidth="2.5" />
            <rect x="52" y="128" width="190" height="44" rx="9" fill="#DF6B27" />
            <text x="147" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">Online Intermediate CA</text>
            <text x="147" y="162" textAnchor="middle" fill="#FFEDD5" fontSize="8" fontWeight="600">Signs leaf certs daily</text>
            <line x1="147" y1="172" x2="147" y2="196" stroke="#DF6B27" strokeWidth="2.5" />
            <rect x="42" y="196" width="210" height="68" rx="9" fill="#FFF7ED" stroke="#FB923C" />
            <text x="147" y="218" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="800">Leaf X.509 Certificates</text>
            <text x="147" y="236" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">Web · Email · Code Signing</text>
            <text x="147" y="252" textAnchor="middle" fill="#7D3FA0" fontSize="8.2" fontWeight="700">(PGP uses Web of Trust)</text>
          </g>

          {/* Step 1: CSR Flow */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="292" y="18" width="268" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="292" y="18" width="268" height="28" rx="14" fill="#1E64B5" />
            <rect x="292" y="34" width="268" height="12" fill="#1E64B5" />
            <text x="306" y="36" fill="#FFFFFF" fontSize="10" fontWeight="800">2. CSR WORKFLOW</text>
            <path id="pki-csr-p" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M 314 96 H 532" stroke="#1E64B5" strokeWidth="2.8" />
            <text x="426" y="72" textAnchor="middle" fill="#18293D" fontSize="9.5" fontWeight="800">Send PUBLIC Key + FQDN → CA Signs</text>
            <rect x="314" y="106" width="224" height="24" rx="6" fill="#FEE2E2" stroke="#EF4444" />
            <text x="426" y="122" textAnchor="middle" fill="#991B1B" fontSize="8.8" fontWeight="800">PRIVATE KEY NEVER LEAVES SERVER!</text>
            {activeStep === 1 && <circle data-packet-path="#pki-csr-p" r="5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.6" />}
          </g>

          {/* Step 2: SAN vs Wildcard */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="292" y="158" width="268" height="124" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#7D3FA0')} strokeWidth={strokeW(2)} />
            <rect x="292" y="158" width="268" height="28" rx="14" fill="#7D3FA0" />
            <rect x="292" y="174" width="268" height="12" fill="#7D3FA0" />
            <text x="306" y="176" fill="#FFFFFF" fontSize="10" fontWeight="800">3. SAN VS. WILDCARD CERTS</text>
            <text x="308" y="210" fill="#6B21A8" fontSize="9.8" fontWeight="800">SAN (Subject Alternative Name):</text>
            <text x="308" y="226" fill="#475569" fontSize="8.8" fontWeight="700">Multiple distinct domains (a.com, b.net)</text>
            <text x="308" y="248" fill="#DF6B27" fontSize="9.8" fontWeight="800">Wildcard (*.domain.com):</text>
            <text x="308" y="264" fill="#475569" fontSize="8.8" fontWeight="700">First-level subdomains of ONE domain</text>
          </g>

          {/* Step 3: CRL vs OCSP Stapling */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="578" y="18" width="262" height="264" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <rect x="578" y="18" width="262" height="28" rx="14" fill="#0E8A86" />
            <rect x="578" y="34" width="262" height="12" fill="#0E8A86" />
            <text x="592" y="36" fill="#FFFFFF" fontSize="10" fontWeight="800">4. CRL VS. OCSP STAPLING</text>
            <rect x="594" y="60" width="230" height="58" rx="9" fill="#FEF2F2" stroke="#FCA5A5" />
            <text x="709" y="80" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800">CRL (Distribution Points)</text>
            <text x="709" y="98" textAnchor="middle" fill="#7F1D1D" fontSize="8.5" fontWeight="600">Batch file — grows huge & lags</text>
            <text x="709" y="111" textAnchor="middle" fill="#B91C1C" fontSize="8" fontWeight="700">(Heartbleed 2014 mass revocation)</text>

            <rect x="594" y="132" width="230" height="134" rx="9" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="709" y="154" textAnchor="middle" fill="#0F5C5A" fontSize="10" fontWeight="800">OCSP Stapling (Best Practice)</text>
            <path id="pki-ocsp-t" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 616 196 H 800" stroke="#0E8A86" strokeWidth="3" />
            <text x="709" y="184" textAnchor="middle" fill="#18293D" fontSize="8.6" fontWeight="700">Web Server staples CA-signed</text>
            <text x="709" y="218" textAnchor="middle" fill="#0E8A86" fontSize="8.8" fontWeight="800">timestamp into TLS handshake!</text>
            <text x="709" y="242" textAnchor="middle" fill="#047857" fontSize="8.6" fontWeight="700">✓ Faster · ✓ Protects Client Privacy</text>
            {activeStep === 3 && <circle data-packet-path="#pki-ocsp-t" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.6" />}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1.4.5 — TOKENIZATION, DATA MASKING, STEGANOGRAPHY & BLOCKCHAIN
         ==================================================================== */}
      {concept.id === 'd1-4-obfuscation-blockchain' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top 3 Obfuscation Cards */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="16" width="260" height="130" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#D97706')} strokeWidth={strokeW(0)} />
            <rect x="20" y="16" width="260" height="28" rx="14" fill="#D97706" />
            <rect x="20" y="32" width="260" height="12" fill="#D97706" />
            <text x="34" y="34" fill="#FFFFFF" fontSize="10" fontWeight="800">1. TOKENIZATION (ZERO CRYPTO!)</text>
            <text x="34" y="68" fill="#18293D" fontSize="10" fontWeight="800">NFC Mobile Pay · Token Vault</text>
            <text x="34" y="88" fill="#475569" fontSize="8.8" fontWeight="600">Random 1-time token mapped in</text>
            <text x="34" y="102" fill="#475569" fontSize="8.8" fontWeight="600">Token Service Server.</text>
            <rect x="34" y="114" width="232" height="22" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
            <text x="150" y="129" textAnchor="middle" fill="#92400E" fontSize="8.5" fontWeight="800">NO Encryption & NO Hashing!</text>
          </g>

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="300" y="16" width="260" height="130" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#1E64B5')} strokeWidth={strokeW(1)} />
            <rect x="300" y="16" width="260" height="28" rx="14" fill="#1E64B5" />
            <rect x="300" y="32" width="260" height="12" fill="#1E64B5" />
            <text x="314" y="34" fill="#FFFFFF" fontSize="10" fontWeight="800">2. DATA MASKING</text>
            <rect x="322" y="60" width="216" height="34" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="430" y="82" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ****-****-****-2512
            </text>
            <text x="316" y="116" fill="#475569" fontSize="9" fontWeight="700">Hides sensitive digits on receipts</text>
            <text x="316" y="132" fill="#1E64B5" fontSize="8.8" fontWeight="700">or substitutes dev/test datasets</text>
          </g>

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="580" y="16" width="260" height="130" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#7D3FA0')} strokeWidth={strokeW(2)} />
            <rect x="580" y="16" width="260" height="28" rx="14" fill="#7D3FA0" />
            <rect x="580" y="32" width="260" height="12" fill="#7D3FA0" />
            <text x="594" y="34" fill="#FFFFFF" fontSize="10" fontWeight="800">3. STEGANOGRAPHY & OBSCURITY</text>
            <text x="594" y="68" fill="#6B21A8" fontSize="9.8" fontWeight="800">Covertext + Printer MIC Dots</text>
            <text x="594" y="88" fill="#475569" fontSize="8.8" fontWeight="600">Hides payload inside image/audio</text>
            <text x="594" y="104" fill="#475569" fontSize="8.8" fontWeight="600">or color-laser yellow tracking dots.</text>
            <text x="594" y="128" fill="#DC2626" fontSize="8.5" fontWeight="800">Caveat: Obscurity alone is WEAK!</text>
          </g>

          {/* Bottom Full-Width: Step 3 Blockchain Hash Chain */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="20" y="164" width="820" height="120" rx="14" fill="#18293D" stroke={strokeHi(3, '#F59E0B')} strokeWidth={strokeW(3)} />
            <text x="38" y="188" fill="#FDE68A" fontSize="10.5" fontWeight="800">
              4. BLOCKCHAIN DISTRIBUTED LEDGER (HASH-CHAINED TAMPER REJECTION)
            </text>
            <path id="bc-t-p" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M 110 232 H 750" stroke="#F59E0B" strokeWidth="3" />
            {[
              { x: 38, b: 'BLK #101', h: 'a4f9...3c10', u: 'Payments' },
              { x: 240, b: 'BLK #102', h: '7e2b...91d4', u: 'Digital ID' },
              { x: 442, b: 'BLK #103', h: 'c108...44fe', u: 'Supply Chain' },
              { x: 644, b: 'BLK #104', h: '5d91...b7a2', u: 'Voting / Titles' },
            ].map((blk) => (
              <g key={blk.b}>
                <rect x={blk.x} y="202" width="178" height="64" rx="9" fill="#243852" stroke="#F59E0B" strokeWidth="1.6" />
                <text x={blk.x + 10} y="220" fill="#FDE68A" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">{blk.b}</text>
                <text x={blk.x + 168} y="220" textAnchor="end" fill="#5EEAD4" fontSize="8.2" fontWeight="700">{blk.u}</text>
                <text x={blk.x + 10} y="238" fill="#CBD5E1" fontSize="8" fontFamily="JetBrains Mono, monospace">Hash: {blk.h}</text>
                <text x={blk.x + 10} y="254" fill="#FFFFFF" fontSize="8" fontWeight="700">Tamper breaks chain!</text>
              </g>
            ))}
            {activeStep === 3 && <circle data-packet-path="#bc-t-p" r="6" fill="#5EEAD4" stroke="#18293D" strokeWidth="2" />}
          </g>
        </svg>
      )}
    </div>
  );
};

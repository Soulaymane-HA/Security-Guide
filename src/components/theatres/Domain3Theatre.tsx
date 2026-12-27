import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain3TheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

/**
 * Bespoke Level-2 Illustrated SVG Blueprint Theatres for ALL 19 Domain 3 concepts
 * (Objectives 3.1, 3.2, 3.3, 3.4). Every scene uses viewBox="0 0 860 300",
 * one-shot GSAP DrawSVGPlugin + MotionPathPlugin choreography, and 4 clickable step zones.
 */
export const Domain3Theatre: React.FC<Domain3TheatreProps> = ({
  concept,
  activeStep,
  onSelectStep,
  replayNonce,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.d3-draw-path',
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.72, ease: 'power2.out', stagger: 0.08 },
      );

      gsap.fromTo(
        '.d3-pop-node',
        { scale: 0.94, opacity: 0.7, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.6)' },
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

  const dim = (idx: number) => (activeStep === idx ? 1 : 0.45);
  const hi = (idx: number, hex: string) => (activeStep === idx ? hex : '#CBD5E1');
  const sw = (idx: number) => (activeStep === idx ? 2.8 : 1.5);
  const pop = (idx: number) => (activeStep === idx ? 'd3-pop-node' : '');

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
          3.1 — SCENE 1: CLOUD SHARED RESPONSIBILITY & MULTI-CLOUD
         ==================================================================== */}
      {concept.id === '31-cloud-shared-resp' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Always-Customer Top Rule Banner */}
          <rect x="20" y="12" width="820" height="28" rx="8" fill="#1E64B5" />
          <text x="430" y="30" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="900">
            ALWAYS CUSTOMER ACROSS ALL MODELS: DATA GOVERNANCE · ACCOUNTS / IDENTITIES · ENDPOINTS
          </text>

          {/* Step 0: On-Prem */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="24" y="54" width="166" height="228" rx="12" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="38" y="70" width="138" height="170" rx="8" fill="#1E64B5" />
            <text x="107" y="138" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="900">100%</text>
            <text x="107" y="156" textAnchor="middle" fill="#DBEAFE" fontSize="10.5" fontWeight="800">CUSTOMER</text>
            <text x="107" y="176" textAnchor="middle" fill="#BFDBFE" fontSize="9">Data · IAM · Apps</text>
            <text x="107" y="191" textAnchor="middle" fill="#BFDBFE" fontSize="9">OS · HW · Facility</text>
            <text x="107" y="264" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">1. On-Premises</text>
          </g>

          {/* Step 1: IaaS */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="206" y="54" width="166" height="228" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="220" y="70" width="138" height="84" rx="6" fill="#1E64B5" />
            <text x="289" y="106" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">Customer: Data, IAM</text>
            <text x="289" y="122" textAnchor="middle" fill="#DBEAFE" fontSize="9.5" fontWeight="700">Apps + Guest OS Patch</text>
            <rect x="220" y="156" width="138" height="22" fill="#F59E0B" />
            <text x="289" y="171" textAnchor="middle" fill="#1B2A3E" fontSize="8.8" fontWeight="900">SHARED: Net / IAM</text>
            <rect x="220" y="180" width="138" height="60" rx="6" fill="#CBD5E1" />
            <text x="289" y="206" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="800">Provider: Hypervisor</text>
            <text x="289" y="222" textAnchor="middle" fill="#475569" fontSize="9">Servers · Storage · Power</text>
            <text x="289" y="264" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">2. IaaS (EC2 / VMs)</text>
          </g>

          {/* Step 2: PaaS + Shared Band */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="388" y="54" width="166" height="228" rx="12" fill="#FFFFFF" stroke={hi(2, '#D97706')} strokeWidth={sw(2)} />
            <rect x="402" y="70" width="138" height="56" rx="6" fill="#1E64B5" />
            <text x="471" y="96" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">Customer: Code</text>
            <text x="471" y="112" textAnchor="middle" fill="#DBEAFE" fontSize="9.5" fontWeight="700">Data &amp; Accounts</text>
            <rect x="402" y="128" width="138" height="30" fill="#F59E0B" />
            <text x="471" y="147" textAnchor="middle" fill="#1B2A3E" fontSize="9" fontWeight="900">SHARED BAND (TLS/IAM)</text>
            <rect x="402" y="160" width="138" height="80" rx="6" fill="#CBD5E1" />
            <text x="471" y="196" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="800">Provider: Runtime</text>
            <text x="471" y="212" textAnchor="middle" fill="#475569" fontSize="9">OS · Hypervisor · HW</text>
            <text x="471" y="264" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">3. PaaS &amp; Shared Zone</text>
          </g>

          {/* Step 3: SaaS + Multi-Cloud Public Internet Reality */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="570" y="54" width="270" height="228" rx="12" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <text x="705" y="75" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">4. SaaS &amp; Multi-Cloud Reality</text>

            {/* Mini SaaS bar */}
            <rect x="586" y="86" width="238" height="24" rx="5" fill="#1E64B5" />
            <text x="705" y="102" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="800">Customer: Accounts · MFA · Data</text>
            <rect x="586" y="114" width="238" height="26" rx="5" fill="#CBD5E1" />
            <text x="705" y="131" textAnchor="middle" fill="#1E293B" fontSize="9.2" fontWeight="800">Provider: Full SaaS App &amp; Infra</text>

            {/* Multi-cloud warning graphic */}
            <rect x="586" y="152" width="66" height="36" rx="8" fill="#1E64B5" />
            <text x="619" y="174" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">AWS</text>
            <rect x="758" y="152" width="66" height="36" rx="8" fill="#0E8A86" />
            <text x="791" y="174" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">Azure</text>
            <path
              id="d3-31-mc"
              className={activeStep === 3 ? 'd3-draw-path' : ''}
              d="M 652 170 Q 705 144 758 170"
              stroke="#DF6B27"
              strokeWidth="2.8"
              strokeDasharray="5 3"
            />
            {activeStep === 3 && (
              <circle data-packet-path="#d3-31-mc" r="5" fill="#DF6B27" stroke="#FFF" strokeWidth="1.5" />
            )}
            <rect x="656" y="182" width="98" height="22" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <text x="705" y="196" textAnchor="middle" fill="#92400E" fontSize="8.8" fontWeight="900">Public Internet!</text>
            <text x="705" y="224" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="800">
              No native link · Incompatible logs
            </text>
            <text x="705" y="240" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="600">
              Config drift &amp; 3rd-party vendor risk
            </text>
            <text x="705" y="264" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">SaaS + Multi-Cloud</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.1 — SCENE 2: IaC, CONTAINERS, SERVERLESS & MICROSERVICES
         ==================================================================== */}
      {concept.id === '31-modern-compute' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: IaC */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="34" width="186" height="230" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="18" y="34" width="186" height="30" rx="14" fill="#0E8A86" />
            <text x="111" y="54" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">1. IaC &amp; ORCHESTRATION</text>
            <rect x="34" y="80" width="154" height="90" rx="8" fill="#0F172A" />
            <text x="44" y="100" fill="#5EEAD4" fontSize="9.5" fontFamily="monospace">vpc: &quot;prod-10.0/16&quot;</text>
            <text x="44" y="116" fill="#93C5FD" fontSize="9.5" fontFamily="monospace">fw_rule: deny_any</text>
            <text x="44" y="132" fill="#FCD34D" fontSize="9.5" fontFamily="monospace">replicas: auto(2..20)</text>
            <text x="44" y="148" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">deploy: repeatable</text>
            <text x="111" y="198" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Versioned Code Stack</text>
            <text x="111" y="216" textAnchor="middle" fill="#475569" fontSize="9">Zero config drift across</text>
            <text x="111" y="230" textAnchor="middle" fill="#475569" fontSize="9">dev / staging / prod</text>
          </g>

          <path id="d3-31-mc1" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 204 148 H 232" stroke="#0E8A86" strokeWidth="3" />
          {activeStep === 1 && <circle data-packet-path="#d3-31-mc1" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 1: VM vs Containers */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="234" y="34" width="190" height="230" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="234" y="34" width="190" height="30" rx="14" fill="#1E64B5" />
            <text x="329" y="54" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">2. VMs vs. CONTAINERS</text>
            {/* VM Box */}
            <rect x="248" y="76" width="76" height="106" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="286" y="92" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900">VM</text>
            <rect x="256" y="100" width="60" height="22" rx="4" fill="#60A5FA" />
            <text x="286" y="114" textAnchor="middle" fill="#FFF" fontSize="8.5" fontWeight="800">App + Libs</text>
            <rect x="256" y="126" width="60" height="22" rx="4" fill="#1E64B5" />
            <text x="286" y="140" textAnchor="middle" fill="#FFF" fontSize="8.5" fontWeight="800">Guest OS</text>
            <rect x="256" y="152" width="60" height="22" rx="4" fill="#334155" />
            <text x="286" y="166" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="800">Hypervisor</text>

            {/* Docker Container Box */}
            <rect x="334" y="76" width="76" height="106" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="372" y="92" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="900">Docker</text>
            <rect x="342" y="100" width="28" height="36" rx="4" fill="#14B8A6" />
            <rect x="374" y="100" width="28" height="36" rx="4" fill="#0E8A86" />
            <text x="372" y="122" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="800">C1 | C2</text>
            <rect x="342" y="142" width="60" height="32" rx="4" fill="#1B2A3E" />
            <text x="372" y="157" textAnchor="middle" fill="#5EEAD4" fontSize="7.8" fontWeight="800">SHARED</text>
            <text x="372" y="168" textAnchor="middle" fill="#FFF" fontSize="7.8" fontWeight="800">HOST OS</text>

            <text x="329" y="206" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Linux-on-Linux · Win-on-Win</text>
            <text x="329" y="222" textAnchor="middle" fill="#475569" fontSize="8.8">Fast boot · Shared kernel risk</text>
          </g>

          <path id="d3-31-mc2" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 424 148 H 450" stroke="#0E8A86" strokeWidth="3" />
          {activeStep === 2 && <circle data-packet-path="#d3-31-mc2" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 2: Serverless & Bidirectional Elasticity */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="452" y="34" width="182" height="230" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="452" y="34" width="182" height="30" rx="14" fill="#DF6B27" />
            <text x="543" y="54" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">3. SERVERLESS / ELASTIC</text>
            {/* Wave Graph showing scale UP & DOWN */}
            <path
              id="d3-31-elastic"
              className={activeStep === 2 ? 'd3-draw-path' : ''}
              d="M 472 162 C 492 162, 504 94, 536 94 C 566 94, 578 164, 614 164"
              stroke="#DF6B27"
              strokeWidth="3.5"
            />
            <text x="536" y="84" textAnchor="middle" fill="#C2410C" fontSize="9" fontWeight="900">↑ SCALE UP (Peak)</text>
            <text x="580" y="182" textAnchor="middle" fill="#0E8A86" fontSize="9" fontWeight="900">↓ SCALE DOWN</text>
            <rect x="472" y="198" width="142" height="48" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.4" />
            <text x="543" y="216" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="800">Event-Driven FaaS</text>
            <text x="543" y="232" textAnchor="middle" fill="#475569" fontSize="8.8">Auto-monitoring · Pay/exec</text>
          </g>

          <path id="d3-31-mc3" className={activeStep === 3 ? 'd3-draw-path' : ''} d="M 634 148 H 658" stroke="#7D3FA0" strokeWidth="3" />
          {activeStep === 3 && <circle data-packet-path="#d3-31-mc3" r="4.5" fill="#A855F7" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 3: Monolithic vs Microservices API Gateway */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="660" y="34" width="182" height="230" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="660" y="34" width="182" height="30" rx="14" fill="#7D3FA0" />
            <text x="751" y="54" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">4. MICROSERVICES API</text>
            <rect x="676" y="78" width="150" height="34" rx="8" fill="#1B2A3E" />
            <text x="751" y="99" textAnchor="middle" fill="#E9D5FF" fontSize="10" fontWeight="900">API GATEWAY</text>
            <path d="M 751 112 L 702 142 M 751 112 L 751 142 M 751 112 L 800 142" stroke="#7D3FA0" strokeWidth="2" />
            <rect x="674" y="142" width="48" height="34" rx="6" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="698" y="163" textAnchor="middle" fill="#581C87" fontSize="8.8" fontWeight="900">Auth</text>
            <rect x="728" y="142" width="48" height="34" rx="6" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="752" y="163" textAnchor="middle" fill="#581C87" fontSize="8.8" fontWeight="900">Pay</text>
            <rect x="782" y="142" width="48" height="34" rx="6" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="806" y="163" textAnchor="middle" fill="#581C87" fontSize="8.8" fontWeight="900">Cart</text>

            <rect x="676" y="192" width="150" height="54" rx="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="751" y="212" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">vs. Monolithic App</text>
            <text x="751" y="228" textAnchor="middle" fill="#475569" fontSize="8.5">1 giant binary = 1 crash</text>
            <text x="751" y="240" textAnchor="middle" fill="#475569" fontSize="8.5">breaks entire system</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.1 — SCENE 3: AIR GAP, VLANS, SDN 3 PLANES & CONSOLE SPOF
         ==================================================================== */}
      {concept.id === '31-network-sdn' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Physical Air Gap */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="20" width="218" height="122" rx="12" fill="#FFFFFF" stroke={hi(0, '#1B2A3E')} strokeWidth={sw(0)} />
            <rect x="18" y="20" width="218" height="28" rx="12" fill="#1B2A3E" />
            <text x="127" y="38" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">1. PHYSICAL AIR GAP</text>
            <rect x="34" y="62" width="66" height="44" rx="8" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
            <text x="67" y="88" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="900">LAN</text>
            <line x1="114" y1="62" x2="114" y2="106" stroke="#C8102E" strokeWidth="3" strokeDasharray="4 4" />
            <text x="127" y="88" textAnchor="middle" fill="#C8102E" fontSize="14" fontWeight="900">✕</text>
            <rect x="148" y="62" width="72" height="44" rx="8" fill="#FEF2F2" stroke="#C8102E" strokeWidth="1.8" />
            <text x="184" y="88" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="900">VAULT</text>
            <text x="127" y="128" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">0 wires · 0 Wi-Fi · Block USBs</text>
          </g>

          {/* Step 1: Logical VLANs */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="18" y="158" width="218" height="122" rx="12" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="18" y="158" width="218" height="28" rx="12" fill="#1E64B5" />
            <text x="127" y="176" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. LOGICAL VLANS (802.1Q)</text>
            <rect x="32" y="200" width="58" height="38" rx="6" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.5" />
            <text x="61" y="223" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="900">HR V10</text>
            <rect x="98" y="200" width="58" height="38" rx="6" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.5" />
            <text x="127" y="223" textAnchor="middle" fill="#115E59" fontSize="9" fontWeight="900">FIN V20</text>
            <rect x="164" y="200" width="58" height="38" rx="6" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="1.5" />
            <text x="193" y="223" textAnchor="middle" fill="#9A3412" fontSize="9" fontWeight="900">ICS V30</text>
            <text x="127" y="264" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">1 physical switch · Router ACLs</text>
          </g>

          {/* Step 2: SDN 3-Plane Architecture (Center Hero) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="252" y="20" width="372" height="260" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="252" y="20" width="372" height="30" rx="14" fill="#0E8A86" />
            <text x="438" y="40" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">
              3. SDN 3-PLANE ARCHITECTURE
            </text>

            {/* Management Plane */}
            <rect x="270" y="64" width="336" height="54" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2" />
            <text x="438" y="86" textAnchor="middle" fill="#581C87" fontSize="11" fontWeight="900">MANAGEMENT PLANE</text>
            <text x="438" y="104" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="700">Admin Config: SSH · SNMP · REST APIs</text>

            {/* Control Plane */}
            <rect x="270" y="134" width="336" height="54" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <text x="438" y="156" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="900">CONTROL PLANE</text>
            <text x="438" y="174" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontWeight="700">SDN Controller: Routing Decisions &amp; Policy Brain</text>

            {/* Data Plane */}
            <rect x="270" y="204" width="336" height="58" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="438" y="226" textAnchor="middle" fill="#115E59" fontSize="11" fontWeight="900">DATA / INFRASTRUCTURE PLANE</text>
            <path
              id="d3-31-sdnfwd"
              className={activeStep === 2 ? 'd3-draw-path' : ''}
              d="M 296 246 H 580"
              stroke="#0E8A86"
              strokeWidth="3"
            />
            {activeStep === 2 && <circle data-packet-path="#d3-31-sdnfwd" r="4.8" fill="#14B8A6" stroke="#FFF" strokeWidth="1.5" />}

            {/* Downward policy arrow */}
            <path id="d3-31-sdnpull" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 594 118 V 204" stroke="#1E64B5" strokeWidth="2.5" />
          </g>

          {/* Step 3: Consolidated Management Console SPOF */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="640" y="20" width="202" height="260" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="640" y="20" width="202" height="30" rx="14" fill="#DF6B27" />
            <text x="741" y="40" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. MGMT CONSOLE SPOF</text>
            <rect x="668" y="70" width="146" height="58" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="741" y="95" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">Consolidated</text>
            <text x="741" y="112" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">Mgmt Console</text>
            <path
              id="d3-31-spof"
              className={activeStep === 3 ? 'd3-draw-path' : ''}
              d="M 741 128 L 682 174 M 741 128 L 741 174 M 741 128 L 800 174"
              stroke="#DF6B27"
              strokeWidth="2.2"
            />
            <circle cx="682" cy="184" r="12" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
            <circle cx="741" cy="184" r="12" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
            <circle cx="800" cy="184" r="12" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
            <rect x="656" y="212" width="170" height="52" rx="8" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.4" />
            <text x="741" y="232" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="900">Centralized = SPOF Risk!</text>
            <text x="741" y="248" textAnchor="middle" fill="#7F1D1D" fontSize="8.5">Harden w/ MFA &amp; Jump Box</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.1 — SCENE 4: ICS/SCADA, IoT, RTOS & COMPENSATING CONTROLS
         ==================================================================== */}
      {concept.id === '31-specialized-systems' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: ICS/SCADA */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="22" width="200" height="256" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="20" y="22" width="200" height="30" rx="14" fill="#DF6B27" />
            <text x="120" y="42" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">1. ICS / SCADA OT</text>
            <rect x="52" y="88" width="136" height="68" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="120" y="114" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="900">Power · Water · PLC</text>
            <text x="120" y="134" textAnchor="middle" fill="#C2410C" fontSize="9.2" fontWeight="700">24/7 Physical Safety</text>
            <text x="120" y="192" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">No Monthly Auto-Reboots</text>
            <text x="120" y="212" textAnchor="middle" fill="#475569" fontSize="9">Legacy 15–30 yr lifespans</text>
            <text x="120" y="232" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800">Cannot patch live → Isolate!</text>
          </g>

          {/* Step 1: IoT & Embedded */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="234" y="22" width="194" height="256" rx="14" fill="#FFFFFF" stroke={hi(1, '#D97706')} strokeWidth={sw(1)} />
            <rect x="234" y="22" width="194" height="30" rx="14" fill="#D97706" />
            <text x="331" y="42" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">2. IoT &amp; EMBEDDED</text>
            <rect x="278" y="80" width="106" height="74" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="331" y="112" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="900">Microchip</text>
            <text x="331" y="130" textAnchor="middle" fill="#B45309" fontSize="9" fontWeight="700">Firmware Only</text>
            <text x="331" y="186" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">Constrained Power / CPU</text>
            <text x="331" y="206" textAnchor="middle" fill="#475569" fontSize="9">Cameras · Medical Pumps</text>
            <text x="331" y="226" textAnchor="middle" fill="#475569" fontSize="9">No EDR · Rare Vendor Fixes</text>
          </g>

          {/* Step 2: RTOS Deterministic vs Non-Deterministic */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="442" y="22" width="196" height="256" rx="14" fill="#FFFFFF" stroke={hi(2, '#1E64B5')} strokeWidth={sw(2)} />
            <rect x="442" y="22" width="196" height="30" rx="14" fill="#1E64B5" />
            <text x="540" y="42" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">3. RTOS DETERMINISM</text>
            <text x="540" y="76" textAnchor="middle" fill="#0E8A86" fontSize="9.5" fontWeight="900">RTOS: Exact Fixed Pulse</text>
            <path
              id="d3-31-rtos"
              className={activeStep === 2 ? 'd3-draw-path' : ''}
              d="M 462 114 H 484 V 88 H 508 V 114 H 532 V 88 H 556 V 114 H 580 V 88 H 604 V 114 H 618"
              stroke="#0E8A86"
              strokeWidth="2.6"
            />
            {activeStep === 2 && <circle data-packet-path="#d3-31-rtos" r="4" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}

            <text x="540" y="152" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="800">Win/Linux: Non-Deterministic</text>
            <path d="M 462 184 Q 490 162 518 190 T 580 176 T 618 194" stroke="#94A3B8" strokeWidth="2.4" strokeDasharray="4 3" />
            <text x="540" y="228" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800">Airbags · Avionics · Robots</text>
            <text x="540" y="246" textAnchor="middle" fill="#475569" fontSize="8.8">Zero timing jitter allowed</text>
          </g>

          {/* Step 3: Compensating Control Firewall Wall */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="652" y="22" width="188" height="256" rx="14" fill="#FFFFFF" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <rect x="652" y="22" width="188" height="30" rx="14" fill="#0E8A86" />
            <text x="746" y="42" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. SEGMENTATION WRAP</text>
            <rect x="676" y="76" width="140" height="106" rx="12" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2.6" strokeDasharray="6 3" />
            <rect x="698" y="102" width="96" height="54" rx="8" fill="#1B2A3E" />
            <text x="746" y="126" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="900">Unpatchable</text>
            <text x="746" y="142" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="700">OT / RTOS</text>
            <text x="746" y="212" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="900">Compensating Controls</text>
            <text x="746" y="232" textAnchor="middle" fill="#475569" fontSize="8.8">Isolated VLAN · Strict ACL</text>
            <text x="746" y="248" textAnchor="middle" fill="#475569" fontSize="8.8">Air Gap · Passive TAP</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.1 — SCENE 5: HA vs COLD SPARES, MTTR, IMAGE BACKUPS & INSURANCE
         ==================================================================== */}
      {concept.id === '31-ha-mttr-insurance' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: HA vs Cold Spares */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="200" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="200" height="30" rx="14" fill="#7D3FA0" />
            <text x="118" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. HA vs. COLD SPARES</text>
            <rect x="34" y="70" width="168" height="74" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="118" y="92" textAnchor="middle" fill="#581C87" fontSize="10.5" fontWeight="900">Active-Active HA</text>
            <text x="118" y="110" textAnchor="middle" fill="#7D3FA0" fontSize="12" fontWeight="900">99.999% (5.26m/yr)</text>
            <text x="118" y="130" textAnchor="middle" fill="#475569" fontSize="8.5">Auto-failover · High cost</text>

            <rect x="34" y="160" width="168" height="94" rx="10" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.6" />
            <text x="118" y="186" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="900">Cold Spare on Shelf</text>
            <text x="118" y="206" textAnchor="middle" fill="#475569" fontSize="9">Unpowered backup box</text>
            <text x="118" y="224" textAnchor="middle" fill="#B45309" fontSize="9" fontWeight="800">Manual swap ↑ MTTR</text>
          </g>

          {/* Step 1: Responsiveness, MTTR & CapEx/OpEx */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="232" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="232" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="329" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. MTTR &amp; CapEx/OpEx</text>
            <path
              id="d3-31-mttr"
              className={activeStep === 1 ? 'd3-draw-path' : ''}
              d="M 262 150 A 66 66 0 0 1 396 150"
              stroke="#1E64B5"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {activeStep === 1 && <circle data-packet-path="#d3-31-mttr" r="5" fill="#60A5FA" stroke="#FFF" strokeWidth="1.5" />}
            <text x="329" y="138" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="900">LOW MTTR</text>
            <text x="329" y="156" textAnchor="middle" fill="#475569" fontSize="9">Mean Time to Repair</text>
            <rect x="248" y="180" width="162" height="74" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
            <text x="329" y="202" textAnchor="middle" fill="#1E3A8A" fontSize="9.8" fontWeight="800">CapEx vs. OpEx Balance</text>
            <text x="329" y="220" textAnchor="middle" fill="#475569" fontSize="8.8">Upfront HW vs. Cloud sub</text>
            <text x="329" y="236" textAnchor="middle" fill="#475569" fontSize="8.8">+ Latency responsiveness</text>
          </g>

          {/* Step 2: Fast Image Backups */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="440" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="440" y="24" width="194" height="30" rx="14" fill="#0E8A86" />
            <text x="537" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. IMAGE BACKUPS</text>
            <rect x="462" y="76" width="150" height="58" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="537" y="100" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="900">Full Disk / VM Image</text>
            <text x="537" y="118" textAnchor="middle" fill="#0E8A86" fontSize="9.5" fontWeight="800">Restores in MINUTES</text>
            <path id="d3-31-img" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 537 134 V 176" stroke="#0E8A86" strokeWidth="3" />
            {activeStep === 2 && <circle data-packet-path="#d3-31-img" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="462" y="180" width="150" height="72" rx="10" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.5" />
            <text x="537" y="204" textAnchor="middle" fill="#991B1B" fontSize="9.8" fontWeight="800">vs. Manual OS Reinstall</text>
            <text x="537" y="222" textAnchor="middle" fill="#7F1D1D" fontSize="8.8">Hours of patching &amp; setup</text>
            <text x="537" y="238" textAnchor="middle" fill="#7F1D1D" fontSize="8.8">Drastically slower MTTR</text>
          </g>

          {/* Step 3: Risk Transfer / Cyber Insurance */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="648" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="648" y="24" width="194" height="30" rx="14" fill="#DF6B27" />
            <text x="745" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. CYBER INSURANCE</text>
            <path
              d="M 745 74 L 792 92 V 134 C 792 162 772 180 745 190 C 718 180 698 162 698 134 V 92 L 745 74 Z"
              fill="#FFF7ED"
              stroke="#DF6B27"
              strokeWidth="2.6"
            />
            <text x="745" y="128" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="900">RISK</text>
            <text x="745" y="144" textAnchor="middle" fill="#C2410C" fontSize="10" fontWeight="900">TRANSFER</text>
            <text x="745" y="218" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">Covers Residual Losses</text>
            <text x="745" y="236" textAnchor="middle" fill="#475569" fontSize="8.8">Forensics · Legal · Downtime</text>
            <text x="745" y="252" textAnchor="middle" fill="#9A3412" fontSize="8.5" fontWeight="700">Still requires MFA &amp; backups</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.2 — SCENE 6: L4 STATEFUL, L7 NGFW DPI, WAF & UTM
         ==================================================================== */}
      {concept.id === '32-firewalls-waf-utm' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Stateful L4 */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="26" width="194" height="248" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="26" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="115" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. STATEFUL LAYER 4</text>
            <rect x="34" y="74" width="162" height="82" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
            <text x="115" y="96" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">Session State Table</text>
            <text x="115" y="114" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="monospace">SRC IP → DST :443</text>
            <text x="115" y="132" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="800">STATE: ESTABLISHED ✓</text>
            <text x="115" y="186" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">IPs &amp; TCP/UDP Ports Only</text>
            <text x="115" y="206" textAnchor="middle" fill="#B45309" fontSize="9" fontWeight="700">Blind to payload content!</text>
          </g>

          {/* Step 1: L7 NGFW DPI */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="26" width="198" height="248" rx="14" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="226" y="26" width="198" height="30" rx="14" fill="#0E8A86" />
            <text x="325" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. L7 NGFW &amp; DPI</text>
            <rect x="242" y="74" width="166" height="90" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="325" y="96" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="900">Deep Packet Inspection</text>
            <text x="325" y="116" textAnchor="middle" fill="#059669" fontSize="9.2" fontWeight="800">✓ Allow Slack Chat (:443)</text>
            <text x="325" y="134" textAnchor="middle" fill="#C8102E" fontSize="9.2" fontWeight="800">✕ Block Slack Upload (:443)</text>
            <text x="325" y="152" textAnchor="middle" fill="#475569" fontSize="8.5">Application Layer Gateway</text>
            <path id="d3-32-dpi" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 248 202 H 402" stroke="#0E8A86" strokeWidth="2.8" />
            {activeStep === 1 && <circle data-packet-path="#d3-32-dpi" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <text x="325" y="232" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Identifies Apps Inside TLS</text>
          </g>

          {/* Step 2: WAF (PCI DSS) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="438" y="26" width="198" height="248" rx="14" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="438" y="26" width="198" height="30" rx="14" fill="#7D3FA0" />
            <text x="537" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. WAF (PCI DSS REQ.)</text>
            <rect x="454" y="74" width="166" height="58" rx="8" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.6" />
            <text x="537" y="96" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontFamily="monospace">&apos; OR 1=1 --  &lt;script&gt;</text>
            <text x="537" y="116" textAnchor="middle" fill="#C8102E" fontSize="9.5" fontWeight="900">BLOCKED BY WAF!</text>
            <rect x="454" y="148" width="166" height="54" rx="8" fill="#FAF5FF" stroke="#A855F7" strokeWidth="1.6" />
            <text x="537" y="170" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">HTTP / HTTPS Parser</text>
            <text x="537" y="188" textAnchor="middle" fill="#6B21A8" fontSize="9">Stops SQLi · XSS · Cookies</text>
            <text x="537" y="232" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Mandated by PCI DSS</text>
          </g>

          {/* Step 3: UTM All-in-One */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="650" y="26" width="192" height="248" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="650" y="26" width="192" height="30" rx="14" fill="#DF6B27" />
            <text x="746" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. UTM ALL-IN-ONE</text>
            <rect x="668" y="72" width="156" height="96" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="746" y="93" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="900">URL Filter · AV · Spam</text>
            <text x="746" y="112" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="900">VPN · WAN · QoS · IPS</text>
            <rect x="684" y="128" width="124" height="26" rx="6" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.2" />
            <text x="746" y="145" textAnchor="middle" fill="#991B1B" fontSize="8.8" fontWeight="900">CPU 98% PERF HIT!</text>
            <text x="746" y="198" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">SMB Convenience Box</text>
            <text x="746" y="216" textAnchor="middle" fill="#475569" fontSize="8.8">Often Layer 4 limit +</text>
            <text x="746" y="232" textAnchor="middle" fill="#991B1B" fontSize="8.8" fontWeight="700">Single Point of Failure</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.2 — SCENE 7: INLINE ACTIVE IPS vs. PASSIVE OUT-OF-BAND IDS (SPAN/TAP)
         ==================================================================== */}
      {concept.id === '32-ips-ids-tap' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Inline Active IPS */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="20" y="20" width="402" height="122" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="20" y="20" width="402" height="28" rx="14" fill="#0E8A86" />
            <text x="221" y="38" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">
              1. INLINE ACTIVE IPS (IN-PATH PREVENTION)
            </text>
            <rect x="38" y="68" width="76" height="44" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="76" y="94" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">WAN</text>
            <path id="d3-32-ips1" className={activeStep === 0 ? 'd3-draw-path' : ''} d="M 114 90 H 168" stroke="#0E8A86" strokeWidth="3.5" />
            {activeStep === 0 && <circle data-packet-path="#d3-32-ips1" r="4.5" fill="#EF4444" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="170" y="62" width="106" height="56" rx="10" fill="#0E8A86" />
            <text x="223" y="86" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">INLINE IPS</text>
            <text x="223" y="104" textAnchor="middle" fill="#CCFBF1" fontSize="8.8" fontWeight="700">Drops / Resets</text>
            <path d="M 276 90 H 330" stroke="#0E8A86" strokeWidth="3.5" />
            <rect x="332" y="68" width="76" height="44" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="370" y="94" textAnchor="middle" fill="#115E59" fontSize="10" fontWeight="900">LAN</text>
          </g>

          {/* Step 1: Fail-Open vs Fail-Closed */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="438" y="20" width="402" height="122" rx="14" fill="#FFFFFF" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <rect x="438" y="20" width="402" height="28" rx="14" fill="#DF6B27" />
            <text x="639" y="38" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">
              2. INLINE FAILURE MODE: FAIL-OPEN vs. FAIL-CLOSED
            </text>
            <rect x="456" y="62" width="174" height="66" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            <text x="543" y="84" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="900">FAIL-OPEN</text>
            <text x="543" y="100" textAnchor="middle" fill="#78350F" fontSize="8.8">Passes UNINSPECTED traffic</text>
            <text x="543" y="116" textAnchor="middle" fill="#B45309" fontSize="8.5" fontWeight="800">Prioritizes Availability</text>

            <rect x="648" y="62" width="174" height="66" rx="10" fill="#FEE2E2" stroke="#C8102E" strokeWidth="1.8" />
            <text x="735" y="84" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="900">FAIL-CLOSED</text>
            <text x="735" y="100" textAnchor="middle" fill="#7F1D1D" fontSize="8.8">Blocks ALL traffic on crash</text>
            <text x="735" y="116" textAnchor="middle" fill="#C8102E" fontSize="8.5" fontWeight="800">Prioritizes Confidentiality</text>
          </g>

          {/* Step 2: Passive Out-of-Band IDS */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="20" y="160" width="402" height="122" rx="14" fill="#FFFFFF" stroke={hi(2, '#1E64B5')} strokeWidth={sw(2)} />
            <rect x="20" y="160" width="402" height="28" rx="14" fill="#1E64B5" />
            <text x="221" y="178" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">
              3. PASSIVE OUT-OF-BAND IDS + SIEM + HONEYPOTS
            </text>
            <line x1="42" y1="210" x2="400" y2="210" stroke="#64748B" strokeWidth="3.5" />
            <circle cx="150" cy="210" r="6" fill="#1E64B5" />
            <path id="d3-32-ids" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 150 216 V 252 H 212" stroke="#1E64B5" strokeWidth="2.5" strokeDasharray="4 3" />
            {activeStep === 2 && <circle data-packet-path="#d3-32-ids" r="4.2" fill="#3B82F6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="216" y="226" width="186" height="44" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="309" y="246" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">Passive IDS → SIEM Alerts</text>
            <text x="309" y="262" textAnchor="middle" fill="#475569" fontSize="8.5">Zero latency · Cannot block live</text>
          </g>

          {/* Step 3: SPAN vs Physical TAP */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="438" y="160" width="402" height="122" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="438" y="160" width="402" height="28" rx="14" fill="#7D3FA0" />
            <text x="639" y="178" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">
              4. SWITCH SPAN (MIRROR) vs. PHYSICAL TAP
            </text>
            <rect x="456" y="200" width="174" height="68" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
            <text x="543" y="220" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900">Switch SPAN / Mirror</text>
            <text x="543" y="238" textAnchor="middle" fill="#475569" fontSize="8.8">Software port copy (free)</text>
            <text x="543" y="254" textAnchor="middle" fill="#B45309" fontSize="8.5" fontWeight="800">May drop packets under load</text>

            <rect x="648" y="200" width="174" height="68" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2" />
            <text x="735" y="220" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">Physical Network TAP</text>
            <text x="735" y="238" textAnchor="middle" fill="#6B21A8" fontSize="8.8">Hardware optical/copper split</text>
            <text x="735" y="254" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="800">100% Lossless Wire Speed!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.2 — SCENE 8: SSL/TLS & IPsec VPNS, SD-WAN & SASE
         ==================================================================== */}
      {concept.id === '32-vpn-sdwan-sase' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: SSL/TLS Client VPN */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. SSL/TLS CLIENT VPN</text>
            <rect x="44" y="76" width="142" height="44" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="115" y="102" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Remote Laptop</text>
            <path id="d3-32-ssl" className={activeStep === 0 ? 'd3-draw-path' : ''} d="M 115 120 V 172" stroke="#1E64B5" strokeWidth="3.2" />
            {activeStep === 0 && <circle data-packet-path="#d3-32-ssl" r="4.5" fill="#60A5FA" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="54" y="136" width="122" height="20" rx="10" fill="#DBEAFE" />
            <text x="115" y="150" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="900">HTTPS TCP 443</text>
            <rect x="44" y="176" width="142" height="48" rx="8" fill="#1B2A3E" />
            <text x="115" y="198" textAnchor="middle" fill="#FFF" fontSize="9.8" fontWeight="900">VPN Concentrator</text>
            <text x="115" y="214" textAnchor="middle" fill="#93C5FD" fontSize="8.5">Passes hotel firewalls</text>
          </g>

          {/* Step 1: IPsec Site-to-Site Encapsulation */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="198" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="198" height="30" rx="14" fill="#0E8A86" />
            <text x="325" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. IPsec SITE-TO-SITE</text>
            <rect x="242" y="74" width="166" height="84" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="325" y="94" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="900">IPsec Tunnel Encapsulation</text>
            <rect x="252" y="106" width="146" height="38" rx="6" fill="#0E8A86" />
            <text x="278" y="129" textAnchor="middle" fill="#CCFBF1" fontSize="8" fontWeight="800">New IP</text>
            <rect x="304" y="112" width="88" height="26" rx="4" fill="#1B2A3E" />
            <text x="348" y="129" textAnchor="middle" fill="#5EEAD4" fontSize="8.2" fontWeight="900">ESP [Orig IP+Data]</text>
            <path id="d3-32-ipsec" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 248 198 H 402" stroke="#0E8A86" strokeWidth="3" />
            {activeStep === 1 && <circle data-packet-path="#d3-32-ipsec" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <text x="325" y="226" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">Branch ↔ HQ Permanent Link</text>
            <text x="325" y="244" textAnchor="middle" fill="#475569" fontSize="8.8">OSI Layer 3 Gateway Tunnel</text>
          </g>

          {/* Step 2: SD-WAN No Hairpinning */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="438" y="24" width="198" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="438" y="24" width="198" height="30" rx="14" fill="#DF6B27" />
            <text x="537" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. SD-WAN ROUTING</text>
            <rect x="454" y="84" width="60" height="36" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.8" />
            <text x="484" y="106" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="900">Branch</text>
            <rect x="560" y="84" width="60" height="36" rx="8" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.8" />
            <text x="590" y="106" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="900">SaaS</text>
            <path id="d3-32-sdwan" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 514 102 H 558" stroke="#059669" strokeWidth="3.5" />
            {activeStep === 2 && <circle data-packet-path="#d3-32-sdwan" r="4.5" fill="#10B981" stroke="#FFF" strokeWidth="1.2" />}

            <rect x="498" y="158" width="78" height="32" rx="8" fill="#F1F5F9" stroke="#94A3B8" strokeDasharray="4 3" />
            <text x="537" y="178" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="800">HQ (Skip!)</text>
            <text x="537" y="220" textAnchor="middle" fill="#059669" fontSize="9.8" fontWeight="900">Zero HQ Hairpinning!</text>
            <text x="537" y="238" textAnchor="middle" fill="#475569" fontSize="8.8">Balances MPLS · Fiber · 5G</text>
          </g>

          {/* Step 3: SASE Cloud Edge */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="650" y="24" width="192" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="650" y="24" width="192" height="30" rx="14" fill="#7D3FA0" />
            <text x="746" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. SASE CLOUD EDGE</text>
            <rect x="668" y="76" width="156" height="106" rx="14" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2.2" />
            <text x="746" y="102" textAnchor="middle" fill="#581C87" fontSize="11.5" fontWeight="900">SASE Cloud PoP</text>
            <text x="746" y="124" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">SD-WAN + ZTNA</text>
            <text x="746" y="142" textAnchor="middle" fill="#6B21A8" fontSize="9.5" fontWeight="800">FWaaS + SWG + CASB</text>
            <text x="746" y="164" textAnchor="middle" fill="#0E8A86" fontSize="9" fontWeight="800">Closest to Every User</text>
            <text x="746" y="216" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">Unified Network + Security</text>
            <text x="746" y="234" textAnchor="middle" fill="#475569" fontSize="8.8">Built for remote &amp; hybrid</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.2 — SCENE 9: DMZ LOAD BALANCER, REVERSE vs. FORWARD PROXY & JUMP SERVER
         ==================================================================== */}
      {concept.id === '32-proxies-dmz-jump' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: DMZ & Load Balancer */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">1. DMZ &amp; LOAD BALANCER</text>
            <rect x="44" y="72" width="142" height="44" rx="8" fill="#1E64B5" />
            <text x="115" y="92" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">Load Balancer</text>
            <text x="115" y="106" textAnchor="middle" fill="#DBEAFE" fontSize="8.5">TCP / SSL Offload</text>
            <path id="d3-32-lb" className={activeStep === 0 ? 'd3-draw-path' : ''} d="M 115 116 L 66 156 M 115 116 L 164 156" stroke="#1E64B5" strokeWidth="2.4" />
            <rect x="34" y="158" width="66" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="67" y="180" textAnchor="middle" fill="#1E3A8A" fontSize="9.2" fontWeight="800">Web #1</text>
            <rect x="130" y="158" width="66" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="163" y="180" textAnchor="middle" fill="#1E3A8A" fontSize="9.2" fontWeight="800">Web #2</text>
            <text x="115" y="224" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Active-Active / Passive</text>
            <text x="115" y="242" textAnchor="middle" fill="#475569" fontSize="8.6">L7 Content Switching</text>
          </g>

          {/* Step 1: Reverse Proxy (Inbound) */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="198" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#7D3FA0')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="198" height="30" rx="14" fill="#7D3FA0" />
            <text x="325" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. REVERSE PROXY (IN)</text>
            <text x="256" y="96" fill="#475569" fontSize="9.2" fontWeight="800">Client</text>
            <path id="d3-32-rev" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 246 112 H 314" stroke="#7D3FA0" strokeWidth="3" />
            {activeStep === 1 && <circle data-packet-path="#d3-32-rev" r="4.5" fill="#A855F7" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="316" y="84" width="92" height="56" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2" />
            <text x="362" y="108" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">Reverse</text>
            <text x="362" y="124" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">Proxy</text>
            <rect x="248" y="164" width="154" height="44" rx="8" fill="#1B2A3E" />
            <text x="325" y="185" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="900">Protected Internal Servers</text>
            <text x="325" y="200" textAnchor="middle" fill="#E9D5FF" fontSize="8.3">Real IPs hidden from Internet</text>
            <text x="325" y="236" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="800">Protects SERVERS Inbound</text>
          </g>

          {/* Step 2: Forward, Explicit, Transparent & Open Proxy */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="438" y="24" width="198" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="438" y="24" width="198" height="30" rx="14" fill="#DF6B27" />
            <text x="537" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">3. FORWARD PROXY (OUT)</text>
            <rect x="454" y="76" width="60" height="42" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="1.6" />
            <text x="484" y="101" textAnchor="middle" fill="#9A3412" fontSize="9" fontWeight="900">LAN PC</text>
            <path id="d3-32-fwd" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 514 97 H 566" stroke="#DF6B27" strokeWidth="3" />
            {activeStep === 2 && <circle data-packet-path="#d3-32-fwd" r="4.5" fill="#F97316" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="568" y="76" width="54" height="42" rx="8" fill="#DF6B27" />
            <text x="595" y="101" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">Web</text>
            <text x="537" y="146" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Explicit vs. Transparent</text>
            <text x="537" y="164" textAnchor="middle" fill="#475569" fontSize="8.8">URL Filtering · Caching · NAT</text>
            <rect x="454" y="186" width="166" height="66" rx="8" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.6" />
            <text x="537" y="208" textAnchor="middle" fill="#991B1B" fontSize="9.8" fontWeight="900">⚠ OPEN PROXY RISK!</text>
            <text x="537" y="226" textAnchor="middle" fill="#7F1D1D" fontSize="8.5">Anyone on Internet abuses it</text>
            <text x="537" y="240" textAnchor="middle" fill="#7F1D1D" fontSize="8.5">to anonymize attacks</text>
          </g>

          {/* Step 3: Hardened Jump Server (Admins Fixed!) */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="650" y="24" width="192" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#0E8A86')} strokeWidth={sw(3)} />
            <rect x="650" y="24" width="192" height="30" rx="14" fill="#0E8A86" />
            <text x="746" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. HARDENED JUMP BOX</text>
            <rect x="676" y="70" width="140" height="36" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="746" y="92" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">✓ Admins (MFA)</text>
            <path id="d3-32-jmp" className={activeStep === 3 ? 'd3-draw-path' : ''} d="M 746 106 V 144" stroke="#0E8A86" strokeWidth="3" />
            {activeStep === 3 && <circle data-packet-path="#d3-32-jmp" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="670" y="148" width="152" height="52" rx="10" fill="#1B2A3E" />
            <text x="746" y="170" textAnchor="middle" fill="#5EEAD4" fontSize="10.2" fontWeight="900">Jump Server / Bastion</text>
            <text x="746" y="188" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">Audited SSH/RDP Hop</text>
            <text x="746" y="228" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="800">Fixed &quot;Admns&quot; → &quot;Admins&quot;</text>
            <text x="746" y="246" textAnchor="middle" fill="#475569" fontSize="8.6">Attack surface reduction</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.2 — SCENE 10: 802.1X EAP 3 ROLES & PHYSICAL CABLING
         ==================================================================== */}
      {concept.id === '32-8021x-cabling' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Supplicant */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="30" width="186" height="240" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="18" y="30" width="186" height="30" rx="14" fill="#DF6B27" />
            <text x="111" y="50" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">1. SUPPLICANT</text>
            <rect x="52" y="88" width="118" height="72" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="111" y="120" textAnchor="middle" fill="#9A3412" fontSize="11.5" fontWeight="900">Endpoint</text>
            <text x="111" y="140" textAnchor="middle" fill="#C2410C" fontSize="9" fontWeight="700">Laptop / Phone</text>
            <text x="111" y="196" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">Sends EAP Credentials</text>
            <text x="111" y="216" textAnchor="middle" fill="#475569" fontSize="8.8">or X.509 Device Cert</text>
          </g>

          <path id="d3-32-eap1" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 204 124 H 234" stroke="#DF6B27" strokeWidth="3.2" />
          {activeStep === 1 && <circle data-packet-path="#d3-32-eap1" r="4.5" fill="#F97316" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 1: Authenticator */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="236" y="30" width="194" height="240" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="236" y="30" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="333" y="50" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">2. AUTHENTICATOR</text>
            <rect x="260" y="88" width="146" height="72" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2.2" />
            <text x="333" y="118" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="900">Switch / WAP</text>
            <text x="333" y="138" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontWeight="800">PORT GATEKEEPER</text>
            <text x="333" y="196" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="800">Blocks LAN Until Verified</text>
            <text x="333" y="216" textAnchor="middle" fill="#475569" fontSize="8.8">Passes ONLY EAP frames</text>
          </g>

          <path id="d3-32-eap2" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 430 124 H 460" stroke="#1E64B5" strokeWidth="3.2" />
          {activeStep === 2 && <circle data-packet-path="#d3-32-eap2" r="4.5" fill="#60A5FA" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 2: Authentication Server */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="462" y="30" width="190" height="240" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="462" y="30" width="190" height="30" rx="14" fill="#0E8A86" />
            <text x="557" y="50" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. AUTH SERVER</text>
            <rect x="482" y="84" width="150" height="84" rx="10" fill="#1B2A3E" />
            <text x="557" y="108" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="900">RADIUS · LDAP</text>
            <text x="557" y="128" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="800">TACACS+ · Kerberos</text>
            <text x="557" y="148" textAnchor="middle" fill="#93C5FD" fontSize="9">Active Directory</text>
            <text x="557" y="198" textAnchor="middle" fill="#059669" fontSize="9.8" fontWeight="900">ACCEPT → Assign VLAN</text>
            <text x="557" y="218" textAnchor="middle" fill="#C8102E" fontSize="9" fontWeight="800">FAIL → Quarantine VLAN</text>
          </g>

          {/* Step 3: Physical Cabling & Conference Drops */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="666" y="30" width="176" height="240" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="666" y="30" width="176" height="30" rx="14" fill="#7D3FA0" />
            <text x="754" y="50" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. CABLING &amp; DROPS</text>
            <rect x="686" y="84" width="136" height="72" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
            <text x="754" y="110" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="900">Conference-Room</text>
            <text x="754" y="128" textAnchor="middle" fill="#C8102E" fontSize="9.5" fontWeight="900">Wall Jacks = SHUT</text>
            <text x="754" y="146" textAnchor="middle" fill="#7F1D1D" fontSize="8.3">Blocks rogue laptops</text>
            <text x="754" y="196" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Disable Unused Ports</text>
            <text x="754" y="216" textAnchor="middle" fill="#475569" fontSize="8.6">Pair NAC + Air-Gap Vault</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.3 — SCENE 11: 3 STATES OF DATA + 2013 TARGET POS RAM BREACH
         ==================================================================== */}
      {concept.id === '33-data-states' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Data at Rest */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="26" width="194" height="248" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="18" y="26" width="194" height="30" rx="14" fill="#0E8A86" />
            <text x="115" y="46" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="900">1. DATA AT REST</text>
            <rect x="46" y="76" width="138" height="74" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="115" y="106" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="900">AES-256 / FDE</text>
            <text x="115" y="126" textAnchor="middle" fill="#0E8A86" fontSize="9" fontWeight="800">Ciphertext on Disk</text>
            <text x="115" y="182" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Selective DB · OS · PGP</text>
            <text x="115" y="202" textAnchor="middle" fill="#475569" fontSize="8.8">BitLocker / FileVault</text>
            <text x="115" y="222" textAnchor="middle" fill="#475569" fontSize="8.8">Split DB Segmentation</text>
          </g>

          <path id="d3-33-st1" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 212 150 H 236" stroke="#0E8A86" strokeWidth="3.5" />
          {activeStep === 1 && <circle data-packet-path="#d3-33-st1" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 1: Data in Transit / Motion */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="238" y="26" width="192" height="248" rx="14" fill="#FFFFFF" stroke={hi(1, '#DF6B27')} strokeWidth={sw(1)} />
            <rect x="238" y="26" width="192" height="30" rx="14" fill="#DF6B27" />
            <text x="334" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. IN TRANSIT (MOTION)</text>
            <rect x="258" y="84" width="152" height="58" rx="29" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2.4" />
            <path id="d3-33-pipe" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 272 113 H 396" stroke="#DF6B27" strokeWidth="3" strokeDasharray="5 3" />
            <text x="334" y="106" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="900">TLS 1.3 · IPsec</text>
            <text x="334" y="132" textAnchor="middle" fill="#C2410C" fontSize="8.8" fontWeight="800">Encrypted Wire Pipe</text>
            <text x="334" y="182" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Firewalls · Inline IPS</text>
            <text x="334" y="202" textAnchor="middle" fill="#7D3FA0" fontSize="9" fontWeight="800">+ NFC Payment Tokens</text>
            <text x="334" y="222" textAnchor="middle" fill="#475569" fontSize="8.6">Alias: Data in Motion</text>
          </g>

          <path id="d3-33-st2" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 430 150 H 454" stroke="#DF6B27" strokeWidth="3.5" />
          {activeStep === 2 && <circle data-packet-path="#d3-33-st2" r="4.5" fill="#F97316" stroke="#FFF" strokeWidth="1.2" />}

          {/* Step 2: Data in Use (CPU / RAM Plaintext) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="456" y="26" width="186" height="248" rx="14" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="456" y="26" width="186" height="30" rx="14" fill="#7D3FA0" />
            <text x="549" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. DATA IN USE (RAM)</text>
            <rect x="480" y="76" width="138" height="74" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="2" />
            <text x="549" y="104" textAnchor="middle" fill="#581C87" fontSize="11" fontWeight="900">CPU + RAM</text>
            <rect x="492" y="116" width="114" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
            <text x="549" y="131" textAnchor="middle" fill="#92400E" fontSize="8.8" fontWeight="900">DECRYPTED PLAINTEXT</text>
            <text x="549" y="182" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Must Decrypt to Compute</text>
            <text x="549" y="202" textAnchor="middle" fill="#6B21A8" fontSize="8.8" fontWeight="700">Secure Hardware Enclaves</text>
            <text x="549" y="222" textAnchor="middle" fill="#475569" fontSize="8.6">+ Endpoint Hardening</text>
          </g>

          {/* Step 3: 2013 Target POS Breach */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="656" y="26" width="186" height="248" rx="14" fill="#FEF2F2" stroke={hi(3, '#C8102E')} strokeWidth={sw(3)} />
            <rect x="656" y="26" width="186" height="30" rx="14" fill="#C8102E" />
            <text x="749" y="46" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. 2013 TARGET POS</text>
            <text x="749" y="96" textAnchor="middle" fill="#991B1B" fontSize="22" fontWeight="900">110M</text>
            <text x="749" y="116" textAnchor="middle" fill="#C8102E" fontSize="10" fontWeight="900">CARDS SCRAPED</text>
            <rect x="672" y="134" width="154" height="72" rx="8" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="1.5" />
            <text x="749" y="154" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="800">Disk AES ✓ · TLS ✓</text>
            <text x="749" y="172" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="900">POS RAM Malware ✕</text>
            <text x="749" y="192" textAnchor="middle" fill="#475569" fontSize="8.4">Harvested in split-sec RAM</text>
            <text x="749" y="236" textAnchor="middle" fill="#7F1D1D" fontSize="9" fontWeight="800">Classic In-Use Exam Trap!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.3 — SCENE 12: 5-TIER CLASSIFICATION LADDER & DATA TYPES
         ==================================================================== */}
      {concept.id === '33-classification-types' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Data Types */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. DATA TYPES</text>
            {['PII (Identity)', 'PHI (HIPAA)', 'PCI (Cards)', 'Trade Secrets', 'Proprietary / IP', 'Legal & Financial'].map((lbl, i) => (
              <g key={lbl}>
                <rect x="34" y={68 + i * 31} width="162" height="24" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.2" />
                <text x="115" y={84 + i * 31} textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800">{lbl}</text>
              </g>
            ))}
          </g>

          {/* Step 1: Human vs Non-Human Readable */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="190" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="190" height="30" rx="14" fill="#0E8A86" />
            <text x="321" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. HUMAN vs. MACHINE</text>
            <rect x="242" y="72" width="158" height="66" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="321" y="96" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900">Human-Readable</text>
            <text x="321" y="116" textAnchor="middle" fill="#475569" fontSize="8.8">Docs · PDFs · Emails</text>

            <rect x="242" y="156" width="158" height="98" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="321" y="178" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="900">Non-Human Readable</text>
            {/* Barcode bars */}
            {[0, 8, 13, 22, 28, 34, 43, 49, 58, 66, 72].map((dx, i) => (
              <rect key={dx} x={282 + dx} y="190" width={i % 2 === 0 ? 4 : 2} height="28" fill="#0F172A" />
            ))}
            <text x="321" y="238" textAnchor="middle" fill="#C8102E" fontSize="8.5" fontWeight="900">Barcodes ≠ Encrypted!</text>
          </g>

          {/* Step 2: 5-Tier Classification Pyramid */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="430" y="24" width="212" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#DF6B27')} strokeWidth={sw(2)} />
            <rect x="430" y="24" width="212" height="30" rx="14" fill="#DF6B27" />
            <text x="536" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">3. 5-TIER LADDER</text>
            {[
              { t: '5. CRITICAL', w: 96, c: '#991B1B' },
              { t: '4. PRIVATE / NDA', w: 122, c: '#DF6B27' },
              { t: '3. CONFIDENTIAL', w: 146, c: '#7D3FA0' },
              { t: '2. SENSITIVE', w: 168, c: '#1E64B5' },
              { t: '1. PUBLIC / UNCLASS', w: 186, c: '#0E8A86' },
            ].map((tier, idx) => (
              <g key={tier.t}>
                <rect x={536 - tier.w / 2} y={72 + idx * 36} width={tier.w} height="28" rx="6" fill={tier.c} />
                <text x="536" y={90 + idx * 36} textAnchor="middle" fill="#FFF" fontSize="9.2" fontWeight="900">{tier.t}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Permission Restrictions */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="656" y="24" width="186" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="656" y="24" width="186" height="30" rx="14" fill="#7D3FA0" />
            <text x="749" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. PERMISSIONS</text>
            <rect x="674" y="76" width="150" height="72" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="749" y="102" textAnchor="middle" fill="#581C87" fontSize="10.2" fontWeight="900">AuthN (Identity)</text>
            <text x="749" y="122" textAnchor="middle" fill="#6B21A8" fontSize="9">Passwords + MFA</text>

            <rect x="674" y="168" width="150" height="82" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="749" y="194" textAnchor="middle" fill="#0F766E" fontSize="10.2" fontWeight="900">AuthZ (Access)</text>
            <text x="749" y="214" textAnchor="middle" fill="#115E59" fontSize="9">Security Groups</text>
            <text x="749" y="232" textAnchor="middle" fill="#115E59" fontSize="9">OS File/Folder ACLs</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.3 — SCENE 13: DATA SOVEREIGNTY, GEOLOCATION & GEOFENCING
         ==================================================================== */}
      {concept.id === '33-sovereignty-geo' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Ongoing Data Sovereignty */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="212" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="212" height="30" rx="14" fill="#DF6B27" />
            <text x="124" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. DATA SOVEREIGNTY</text>
            <circle cx="124" cy="124" r="46" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2.4" />
            <ellipse cx="124" cy="124" rx="22" ry="46" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="78" y1="124" x2="170" y2="124" stroke="#93C5FD" strokeWidth="1.5" />
            <rect x="92" y="112" width="64" height="24" rx="6" fill="#1E64B5" />
            <text x="124" y="128" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="900">EU GDPR</text>
            <rect x="34" y="190" width="180" height="68" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="124" y="210" textAnchor="middle" fill="#92400E" fontSize="9.8" fontWeight="900">ONGOING JURISDICTION!</text>
            <text x="124" y="228" textAnchor="middle" fill="#78350F" fontSize="8.6">Storage · Processing · Backups</text>
            <text x="124" y="244" textAnchor="middle" fill="#C8102E" fontSize="8.6" fontWeight="800">(NOT an Exit Disposal step!)</text>
          </g>

          {/* Step 1: 3 Geolocation Methods */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="244" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="244" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="341" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. GEOLOCATION (3)</text>
            {[
              { t: 'IP / Subnet Lookup', s: 'Country & city registry' },
              { t: 'GPS Satellites', s: 'Precise outdoor coords' },
              { t: '802.11 Wi-Fi SSID DB', s: 'Accurate indoor positioning' },
            ].map((g, idx) => (
              <g key={g.t}>
                <rect x="260" y={74 + idx * 62} width="162" height="50" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
                <text x="341" y={95 + idx * 62} textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">{g.t}</text>
                <text x="341" y={112 + idx * 62} textAnchor="middle" fill="#475569" fontSize="8.8">{g.s}</text>
              </g>
            ))}
          </g>

          {/* Step 2: Geofencing */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="452" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="452" y="24" width="194" height="30" rx="14" fill="#0E8A86" />
            <text x="549" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. GEOFENCING</text>
            <circle
              id="d3-33-fence"
              className={activeStep === 2 ? 'd3-draw-path' : ''}
              cx="549"
              cy="132"
              r="58"
              fill="#F0FDFA"
              stroke="#0E8A86"
              strokeWidth="2.8"
              strokeDasharray="6 4"
            />
            {activeStep === 2 && <circle data-packet-path="#d3-33-fence" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="518" y="108" width="62" height="48" rx="6" fill="#1B2A3E" />
            <text x="549" y="130" textAnchor="middle" fill="#5EEAD4" fontSize="9.2" fontWeight="900">OFFICE</text>
            <text x="549" y="144" textAnchor="middle" fill="#FFF" fontSize="8.2">ALLOW ✓</text>
            <text x="549" y="216" textAnchor="middle" fill="#0F766E" fontSize="9.8" fontWeight="900">Virtual Building Perimeter</text>
            <text x="549" y="236" textAnchor="middle" fill="#C8102E" fontSize="8.8" fontWeight="800">Leaves campus → Data Locked!</text>
          </g>

          {/* Step 3: Regional Blocks */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="660" y="24" width="182" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="660" y="24" width="182" height="30" rx="14" fill="#7D3FA0" />
            <text x="751" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. GEO-RESTRICTIONS</text>
            <rect x="678" y="78" width="146" height="68" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="751" y="106" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">Country Login Blocks</text>
            <text x="751" y="126" textAnchor="middle" fill="#6B21A8" fontSize="8.8">Block unapproved nations</text>
            <rect x="678" y="164" width="146" height="72" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="751" y="192" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900">Regional Licensing</text>
            <text x="751" y="212" textAnchor="middle" fill="#475569" fontSize="8.8">Streaming rights &amp; borders</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.3 — SCENE 14: HASHING (SHA-256), TOKENIZATION, MASKING & OBFUSCATION
         ==================================================================== */}
      {concept.id === '33-hashing-token-mask' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Hashing SHA-256 */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. HASHING (SHA-256)</text>
            <rect x="34" y="72" width="162" height="32" rx="6" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
            <text x="115" y="92" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontFamily="monospace">Linux.iso (4 GB)</text>
            <path id="d3-33-h" className={activeStep === 0 ? 'd3-draw-path' : ''} d="M 115 104 V 142" stroke="#1E64B5" strokeWidth="3" />
            {activeStep === 0 && <circle data-packet-path="#d3-33-h" r="4.5" fill="#60A5FA" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="34" y="146" width="162" height="44" rx="6" fill="#1B2A3E" />
            <text x="115" y="164" textAnchor="middle" fill="#5EEAD4" fontSize="9" fontFamily="monospace">e3b0c44298fc1c14</text>
            <text x="115" y="180" textAnchor="middle" fill="#93C5FD" fontSize="8.5" fontWeight="800">ONE-WAY DIGEST (256b)</text>
            <text x="115" y="218" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="800">Avalanche Effect · Sigs</text>
            <text x="115" y="236" textAnchor="middle" fill="#B45309" fontSize="8.6" fontWeight="700">2 inputs = same hash: Collision</text>
          </g>

          {/* Step 1: Tokenization (NO Encryption or Hashing!) */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="202" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#7D3FA0')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="202" height="30" rx="14" fill="#7D3FA0" />
            <text x="327" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. TOKENIZATION (NFC)</text>
            <rect x="244" y="70" width="166" height="30" rx="6" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.4" />
            <text x="327" y="89" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="900">0% ENCRYPTION · 0% HASH!</text>
            <rect x="244" y="114" width="166" height="46" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="327" y="134" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">Token Service Server</text>
            <text x="327" y="150" textAnchor="middle" fill="#6B21A8" fontSize="8.5">Swaps PAN ↔ Random Token</text>
            <path id="d3-33-tok" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 327 160 V 196" stroke="#7D3FA0" strokeWidth="3" />
            {activeStep === 1 && <circle data-packet-path="#d3-33-tok" r="4.5" fill="#A855F7" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="244" y="200" width="166" height="46" rx="8" fill="#1B2A3E" />
            <text x="327" y="220" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontWeight="900">1-Time NFC Token</text>
            <text x="327" y="236" textAnchor="middle" fill="#CBD5E1" fontSize="8.4">Protects Payments IN TRANSIT</text>
          </g>

          {/* Step 2: Data Masking */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="442" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="442" y="24" width="194" height="30" rx="14" fill="#0E8A86" />
            <text x="539" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. DATA MASKING</text>
            <rect x="460" y="84" width="158" height="36" rx="6" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="539" y="106" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="monospace">4532-8910-3321-4242</text>
            <path d="M 539 122 V 148" stroke="#0E8A86" strokeWidth="2.8" />
            <rect x="460" y="152" width="158" height="42" rx="6" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="539" y="178" textAnchor="middle" fill="#0F766E" fontSize="11" fontFamily="monospace" fontWeight="900">****-****-****-4242</text>
            <text x="539" y="224" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Receipts · Call Center</text>
            <text x="539" y="242" textAnchor="middle" fill="#475569" fontSize="8.6">Dev/Test DB Redaction</text>
          </g>

          {/* Step 3: Code Obfuscation */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="650" y="24" width="192" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="650" y="24" width="192" height="30" rx="14" fill="#DF6B27" />
            <text x="746" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. CODE OBFUSCATION</text>
            <rect x="666" y="76" width="160" height="44" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="746" y="102" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontFamily="monospace">$price = $qty * 9;</text>
            <path d="M 746 122 V 146" stroke="#DF6B27" strokeWidth="2.8" />
            <rect x="666" y="150" width="160" height="52" rx="6" fill="#0F172A" />
            <text x="746" y="172" textAnchor="middle" fill="#FDBA74" fontSize="8.8" fontFamily="monospace">$_0x9f=eval(b64(&quot;...&quot;));</text>
            <text x="746" y="190" textAnchor="middle" fill="#5EEAD4" fontSize="8.2" fontWeight="800">Still executes 100%!</text>
            <text x="746" y="226" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Unreadable to Humans</text>
            <text x="746" y="244" textAnchor="middle" fill="#9A3412" fontSize="8.6" fontWeight="700">Protects IP or hides malware</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.4 — SCENE 15: LOAD BALANCING vs. CLUSTERING, DIVERSITY & SITES
         ==================================================================== */}
      {concept.id === '34-ha-cluster-sites' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: LB vs Clustering */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="20" width="240" height="260" rx="14" fill="#FFFFFF" stroke={hi(0, '#1E64B5')} strokeWidth={sw(0)} />
            <rect x="18" y="20" width="240" height="30" rx="14" fill="#1E64B5" />
            <text x="138" y="40" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. LB vs. CLUSTERING</text>
            <rect x="34" y="64" width="208" height="90" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
            <text x="138" y="84" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">Load Balancing (Unaware)</text>
            <text x="138" y="104" textAnchor="middle" fill="#1D4ED8" fontSize="9">Win + Linux mixed OS OK</text>
            <text x="138" y="122" textAnchor="middle" fill="#475569" fontSize="8.6">LB auto-drops dead nodes</text>
            <text x="138" y="140" textAnchor="middle" fill="#059669" fontSize="8.6" fontWeight="800">Independent local disks</text>

            <rect x="34" y="168" width="208" height="96" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="138" y="188" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="900">Server Clustering (Aware)</text>
            <text x="138" y="208" textAnchor="middle" fill="#115E59" fontSize="9" fontWeight="800">Same OS · Mutual Heartbeat</text>
            <rect x="66" y="222" width="144" height="28" rx="6" fill="#0E8A86" />
            <text x="138" y="240" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">SHARED SAN STORAGE</text>
          </g>

          {/* Step 1: Geo Dispersion, Multi-Cloud & Platform Diversity */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="272" y="20" width="186" height="260" rx="14" fill="#FFFFFF" stroke={hi(1, '#0E8A86')} strokeWidth={sw(1)} />
            <rect x="272" y="20" width="186" height="30" rx="14" fill="#0E8A86" />
            <text x="365" y="40" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. DIVERSITY &amp; GEO</text>
            <rect x="288" y="68" width="154" height="58" rx="8" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="1.5" />
            <text x="365" y="90" textAnchor="middle" fill="#0F766E" fontSize="9.8" fontWeight="900">Geographic Dispersion</text>
            <text x="365" y="108" textAnchor="middle" fill="#475569" fontSize="8.6">Separate regions &amp; grids</text>

            <rect x="288" y="138" width="154" height="50" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
            <text x="365" y="159" textAnchor="middle" fill="#1E3A8A" fontSize="9.8" fontWeight="900">Multi-Cloud Resilience</text>
            <text x="365" y="176" textAnchor="middle" fill="#475569" fontSize="8.6">Survives 1 vendor outage</text>

            <rect x="288" y="200" width="154" height="64" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="365" y="220" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Platform Diversity</text>
            <text x="365" y="236" textAnchor="middle" fill="#6B21A8" fontSize="8.6">Win + Linux + macOS</text>
            <text x="365" y="252" textAnchor="middle" fill="#C8102E" fontSize="8.2" fontWeight="800">(NOT a Power control!)</text>
          </g>

          {/* Step 2: Cold vs Warm Site */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="472" y="20" width="182" height="260" rx="14" fill="#FFFFFF" stroke={hi(2, '#64748B')} strokeWidth={sw(2)} />
            <rect x="472" y="20" width="182" height="30" rx="14" fill="#475569" />
            <text x="563" y="40" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">3. COLD vs. WARM</text>
            <rect x="490" y="72" width="146" height="82" rx="10" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.6" />
            <text x="563" y="96" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="900">Cold Site</text>
            <text x="563" y="114" textAnchor="middle" fill="#475569" fontSize="8.8">Empty building + HVAC</text>
            <text x="563" y="134" textAnchor="middle" fill="#64748B" fontSize="8.8" fontWeight="800">Cheap · Weeks/Days</text>

            <rect x="490" y="172" width="146" height="88" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
            <text x="563" y="196" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Warm Site</text>
            <text x="563" y="214" textAnchor="middle" fill="#1D4ED8" fontSize="8.8">Racks &amp; servers installed</text>
            <text x="563" y="232" textAnchor="middle" fill="#475569" fontSize="8.8">Restore backups · Hours</text>
          </g>

          {/* Step 3: Hot Site (Synced Live Replica) */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="668" y="20" width="174" height="260" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="668" y="20" width="174" height="30" rx="14" fill="#DF6B27" />
            <text x="755" y="40" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. HOT SITE REPLICA</text>
            <rect x="684" y="74" width="142" height="104" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2.2" />
            <text x="755" y="102" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="900">Synced Live</text>
            <text x="755" y="120" textAnchor="middle" fill="#C2410C" fontSize="11" fontWeight="900">Duplicate Site</text>
            <path id="d3-34-hot" className={activeStep === 3 ? 'd3-draw-path' : ''} d="M 704 146 H 806" stroke="#DF6B27" strokeWidth="3" />
            {activeStep === 3 && <circle data-packet-path="#d3-34-hot" r="4.5" fill="#F97316" stroke="#FFF" strokeWidth="1.2" />}
            <text x="755" y="166" textAnchor="middle" fill="#9A3412" fontSize="8.5" fontWeight="800">Near-Real-Time Sync</text>
            <text x="755" y="212" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="900">Rapid Cutover (Min)</text>
            <text x="755" y="232" textAnchor="middle" fill="#475569" fontSize="8.6">Highest OpEx / CapEx</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.4 — SCENE 16: ENCRYPTED BACKUPS, SNAPSHOTS, REPLICATION & JOURNALING
         ==================================================================== */}
      {concept.id === '34-backups-snapshots' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: On-Site / Off-Site / Cloud Encrypted */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#0E8A86')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#0E8A86" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">1. ENCRYPTED SETS</text>
            {['On-Site (Fast Local)', 'Off-Site Vault (Fire Safe)', 'Cloud Region (Scale)'].map((b, i) => (
              <g key={b}>
                <rect x="34" y={70 + i * 42} width="162" height="32" rx="7" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="1.4" />
                <text x="115" y={90 + i * 42} textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="800">{b}</text>
              </g>
            ))}
            <rect x="34" y="204" width="162" height="52" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="115" y="224" textAnchor="middle" fill="#92400E" fontSize="9.2" fontWeight="900">Encrypt Before Transit!</text>
            <text x="115" y="242" textAnchor="middle" fill="#78350F" fontSize="8.4">Protects stolen backup tapes</text>
          </g>

          {/* Step 1: VM Snapshots */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="196" height="30" rx="14" fill="#1E64B5" />
            <text x="324" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. VM SNAPSHOTS</text>
            <rect x="252" y="74" width="144" height="34" rx="8" fill="#1E64B5" />
            <text x="324" y="95" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="900">Base VM State</text>
            <path id="d3-34-snap" className={activeStep === 1 ? 'd3-draw-path' : ''} d="M 324 108 V 188" stroke="#1E64B5" strokeWidth="2.8" />
            {activeStep === 1 && <circle data-packet-path="#d3-34-snap" r="4.5" fill="#60A5FA" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="268" y="128" width="112" height="24" rx="5" fill="#DBEAFE" />
            <text x="324" y="144" textAnchor="middle" fill="#1E3A8A" fontSize="8.8" fontWeight="800">+ Day 1 Delta</text>
            <rect x="268" y="162" width="112" height="24" rx="5" fill="#DBEAFE" />
            <text x="324" y="178" textAnchor="middle" fill="#1E3A8A" fontSize="8.8" fontWeight="800">+ Day 2 Delta</text>
            <text x="324" y="220" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="900">1-Click Patch Rollback</text>
            <text x="324" y="238" textAnchor="middle" fill="#475569" fontSize="8.5">Not a replacement for off-site</text>
          </g>

          {/* Step 2: Continuous Replication */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="436" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#7D3FA0')} strokeWidth={sw(2)} />
            <rect x="436" y="24" width="196" height="30" rx="14" fill="#7D3FA0" />
            <text x="534" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. REPLICATION</text>
            <rect x="454" y="96" width="54" height="54" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.8" />
            <text x="481" y="127" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">Prod</text>
            <path id="d3-34-rep" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 508 123 H 560" stroke="#7D3FA0" strokeWidth="3.5" />
            {activeStep === 2 && <circle data-packet-path="#d3-34-rep" r="4.8" fill="#A855F7" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="562" y="96" width="54" height="54" rx="8" fill="#7D3FA0" />
            <text x="589" y="127" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="900">Hot</text>
            <text x="534" y="192" textAnchor="middle" fill="#581C87" fontSize="9.8" fontWeight="900">Near-Real-Time Sync</text>
            <text x="534" y="212" textAnchor="middle" fill="#475569" fontSize="8.8">Drives RPO down to secs</text>
            <text x="534" y="232" textAnchor="middle" fill="#C8102E" fontSize="8.5" fontWeight="800">Pair w/ offline backups!</text>
          </g>

          {/* Step 3: Journaling & Restore Testing */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="646" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="646" y="24" width="196" height="30" rx="14" fill="#DF6B27" />
            <text x="744" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. JOURNALING &amp; TEST</text>
            <rect x="664" y="72" width="160" height="82" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="744" y="94" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="900">Write-Ahead Journal</text>
            <text x="744" y="114" textAnchor="middle" fill="#C2410C" fontSize="8.8">Logs write BEFORE commit</text>
            <text x="744" y="134" textAnchor="middle" fill="#059669" fontSize="8.8" fontWeight="800">Zero power-cut corruption</text>

            <rect x="664" y="172" width="160" height="82" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
            <text x="744" y="198" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="900">Restore Testing ✓</text>
            <text x="744" y="218" textAnchor="middle" fill="#047857" fontSize="8.8">Prove backups actually boot</text>
            <text x="744" y="236" textAnchor="middle" fill="#047857" fontSize="8.5">before disaster hits!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.4 — SCENE 17: CAPACITY PLANNING (SUPPLY/DEMAND, PEOPLE, TECH, RIGHTSIZING)
         ==================================================================== */}
      {concept.id === '34-capacity-planning' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Supply vs Demand */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#7D3FA0')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#7D3FA0" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. SUPPLY vs. DEMAND</text>
            <line x1="42" y1="154" x2="188" y2="122" stroke="#7D3FA0" strokeWidth="4" strokeLinecap="round" />
            <polygon points="115,138 98,176 132,176" fill="#1B2A3E" />
            <rect x="34" y="102" width="58" height="28" rx="6" fill="#0E8A86" />
            <text x="63" y="120" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">Supply</text>
            <rect x="138" y="84" width="60" height="28" rx="6" fill="#DF6B27" />
            <text x="168" y="102" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">Demand</text>
            <text x="115" y="210" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">CPU · RAM · WAN · IOPS</text>
            <text x="115" y="230" textAnchor="middle" fill="#475569" fontSize="8.6">Avoid starvation &amp; waste</text>
          </g>

          {/* Step 1: People / HR Capacity */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="323" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">2. PEOPLE (HR)</text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${264 + i * 44}, 84)`}>
                <circle cx="15" cy="14" r="12" fill="#1E64B5" />
                <path d="M 0 48 C 0 32 30 32 30 48 Z" fill="#60A5FA" />
              </g>
            ))}
            <text x="323" y="172" textAnchor="middle" fill="#1E3A8A" fontSize="10.2" fontWeight="900">24/7 Shift Coverage</text>
            <text x="323" y="194" textAnchor="middle" fill="#475569" fontSize="9">Cross-trained backup staff</text>
            <text x="323" y="214" textAnchor="middle" fill="#475569" fontSize="9">Incident surge escalation</text>
            <text x="323" y="240" textAnchor="middle" fill="#B45309" fontSize="8.8" fontWeight="800">Human bottleneck kills HA!</text>
          </g>

          {/* Step 2: Scalable Tech */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="434" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="434" y="24" width="196" height="30" rx="14" fill="#0E8A86" />
            <text x="532" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. SCALABLE TECH</text>
            <rect x="462" y="72" width="140" height="32" rx="7" fill="#0E8A86" />
            <text x="532" y="92" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="900">Load-Balanced Web</text>
            <path id="d3-34-cap" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 532 104 V 150" stroke="#0E8A86" strokeWidth="3" />
            {activeStep === 2 && <circle data-packet-path="#d3-34-cap" r="4.5" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="454" y="152" width="72" height="44" rx="7" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.6" />
            <text x="490" y="178" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="900">SQL #1</text>
            <rect x="538" y="152" width="72" height="44" rx="7" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.6" />
            <text x="574" y="178" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="900">SQL #2</text>
            <text x="532" y="226" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Horizontal Scale-Out</text>
            <text x="532" y="244" textAnchor="middle" fill="#475569" fontSize="8.6">Add nodes seamlessly</text>
          </g>

          {/* Step 3: Physical vs Cloud Rightsizing */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="644" y="24" width="198" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#DF6B27')} strokeWidth={sw(3)} />
            <rect x="644" y="24" width="198" height="30" rx="14" fill="#DF6B27" />
            <text x="743" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. CLOUD RIGHTSIZING</text>
            <rect x="662" y="72" width="162" height="68" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="743" y="96" textAnchor="middle" fill="#0F172A" fontSize="9.8" fontWeight="900">Physical Data Center</text>
            <text x="743" y="114" textAnchor="middle" fill="#475569" fontSize="8.6">Months of rack/HW lead time</text>
            <text x="743" y="130" textAnchor="middle" fill="#64748B" fontSize="8.4">Upfront CapEx lock-in</text>

            <rect x="662" y="158" width="162" height="96" rx="8" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="743" y="182" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="900">Elastic Cloud Rightsizing</text>
            <text x="743" y="202" textAnchor="middle" fill="#C2410C" fontSize="8.8">Match VM tier to real CPU</text>
            <text x="743" y="220" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="900">Scales in minutes · Cuts waste</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.4 — SCENE 18: COOP, TABLETOP/SIMS, FAILOVER & PARALLEL / RTO-RPO
         ==================================================================== */}
      {concept.id === '34-coop-testing' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: COOP */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#DF6B27" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">1. COOP FALLBACK</text>
            <rect x="44" y="76" width="142" height="84" rx="10" fill="#FFF7ED" stroke="#DF6B27" strokeWidth="2" />
            <text x="115" y="106" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="900">IT 100% OFFLINE</text>
            <text x="115" y="128" textAnchor="middle" fill="#C2410C" fontSize="9.2" fontWeight="800">Paper Forms · Radios</text>
            <text x="115" y="146" textAnchor="middle" fill="#C2410C" fontSize="9.2" fontWeight="800">Phone Trees</text>
            <text x="115" y="198" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Continuity of Operations</text>
            <text x="115" y="218" textAnchor="middle" fill="#475569" fontSize="8.6">Core business keeps running</text>
          </g>

          {/* Step 1: Tabletop & Phishing Sims */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#1E64B5')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="196" height="30" rx="14" fill="#1E64B5" />
            <text x="324" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. TABLETOP &amp; SIMS</text>
            <rect x="244" y="74" width="160" height="72" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
            <text x="324" y="98" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="900">Tabletop Walkthrough</text>
            <text x="324" y="118" textAnchor="middle" fill="#475569" fontSize="8.8">Low-cost discussion · 0 impact</text>

            <rect x="244" y="164" width="160" height="82" rx="10" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="324" y="190" textAnchor="middle" fill="#581C87" fontSize="10" fontWeight="900">Phishing Simulations</text>
            <text x="324" y="210" textAnchor="middle" fill="#6B21A8" fontSize="8.8">Tracks employee click rates</text>
            <text x="324" y="228" textAnchor="middle" fill="#6B21A8" fontSize="8.8">+ tests email filter detection</text>
          </g>

          {/* Step 2: Failover Testing */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="436" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="436" y="24" width="196" height="30" rx="14" fill="#0E8A86" />
            <text x="534" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">3. FAILOVER TESTING</text>
            <rect x="454" y="74" width="160" height="40" rx="8" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.6" />
            <text x="534" y="99" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="900">Primary ISP / FW: CUT ✕</text>
            <path id="d3-34-fo" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 534 114 V 160" stroke="#0E8A86" strokeWidth="3.2" />
            {activeStep === 2 && <circle data-packet-path="#d3-34-fo" r="4.8" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="454" y="164" width="160" height="44" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
            <text x="534" y="190" textAnchor="middle" fill="#065F46" fontSize="9.5" fontWeight="900">Backup Path Active ✓</text>
            <text x="534" y="236" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="800">Proves live cutover works</text>
          </g>

          {/* Step 3: Parallel Processing & RTO/RPO */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="646" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#7D3FA0')} strokeWidth={sw(3)} />
            <rect x="646" y="24" width="196" height="30" rx="14" fill="#7D3FA0" />
            <text x="744" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">4. PARALLEL &amp; RPO/RTO</text>
            <rect x="664" y="74" width="74" height="46" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="701" y="101" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">CPU #1</text>
            <rect x="750" y="74" width="74" height="46" rx="8" fill="#FAF5FF" stroke="#7D3FA0" strokeWidth="1.6" />
            <text x="787" y="101" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">CPU #2</text>
            <text x="744" y="146" textAnchor="middle" fill="#581C87" fontSize="9.5" fontWeight="900">Parallel Processing</text>
            <rect x="664" y="168" width="160" height="84" rx="8" fill="#1B2A3E" />
            <text x="744" y="192" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontWeight="900">← RPO: Max Data Loss</text>
            <text x="744" y="216" textAnchor="middle" fill="#E9D5FF" fontSize="9.5" fontWeight="900">RTO: Max Downtime →</text>
            <text x="744" y="238" textAnchor="middle" fill="#94A3B8" fontSize="8.4">Measured during live drills</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          3.4 — SCENE 19: POWER ANOMALIES, 3 UPS TYPES & GENERATORS
         ==================================================================== */}
      {concept.id === '34-power-ups-gen' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Power Anomalies & Dual PSUs */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${pop(0)}`} opacity={dim(0)}>
            <rect x="18" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(0, '#DF6B27')} strokeWidth={sw(0)} />
            <rect x="18" y="24" width="194" height="30" rx="14" fill="#DF6B27" />
            <text x="115" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">1. ANOMALIES &amp; PSU</text>
            <rect x="34" y="70" width="162" height="34" rx="6" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.4" />
            <text x="115" y="91" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="900">Blackout = Total 0V Loss</text>
            <rect x="34" y="114" width="162" height="34" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <text x="115" y="135" textAnchor="middle" fill="#92400E" fontSize="9.2" fontWeight="900">Brownout = Voltage Sag</text>
            <rect x="34" y="158" width="162" height="34" rx="6" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="1.4" />
            <text x="115" y="179" textAnchor="middle" fill="#9A3412" fontSize="9.2" fontWeight="900">Surge = High-Volt Spike</text>
            <rect x="34" y="206" width="162" height="48" rx="8" fill="#1B2A3E" />
            <text x="115" y="226" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontWeight="900">Dual PSUs (Feed A + B)</text>
            <text x="115" y="244" textAnchor="middle" fill="#CBD5E1" fontSize="8.3">Separate circuits per server</text>
          </g>

          {/* Step 1: Offline vs Line-Interactive UPS */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${pop(1)}`} opacity={dim(1)}>
            <rect x="226" y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={hi(1, '#D97706')} strokeWidth={sw(1)} />
            <rect x="226" y="24" width="196" height="30" rx="14" fill="#D97706" />
            <text x="324" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">2. OFFLINE &amp; LINE-INT</text>
            <rect x="242" y="72" width="164" height="78" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
            <text x="324" y="94" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="900">Offline / Standby UPS</text>
            <text x="324" y="114" textAnchor="middle" fill="#475569" fontSize="8.8">Wall power → switch on fail</text>
            <text x="324" y="134" textAnchor="middle" fill="#C8102E" fontSize="8.8" fontWeight="800">~4–10ms delay (Desktop)</text>

            <rect x="242" y="168" width="164" height="86" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="324" y="192" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="900">Line-Interactive UPS</text>
            <text x="324" y="212" textAnchor="middle" fill="#78350F" fontSize="8.8">AVR boosts low brownouts</text>
            <text x="324" y="232" textAnchor="middle" fill="#059669" fontSize="8.8" fontWeight="900">Saves battery during sags!</text>
          </g>

          {/* Step 2: Online Double-Conversion UPS (0ms!) */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${pop(2)}`} opacity={dim(2)}>
            <rect x="436" y="24" width="198" height="252" rx="14" fill="#FFFFFF" stroke={hi(2, '#0E8A86')} strokeWidth={sw(2)} />
            <rect x="436" y="24" width="198" height="30" rx="14" fill="#0E8A86" />
            <text x="535" y="44" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">3. ONLINE (0ms!)</text>
            <rect x="454" y="74" width="162" height="50" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="2" />
            <text x="535" y="96" textAnchor="middle" fill="#0F766E" fontSize="10.2" fontWeight="900">Double-Conversion</text>
            <text x="535" y="114" textAnchor="middle" fill="#0E8A86" fontSize="9.5" fontWeight="900">AC → DC Batt → AC</text>
            <path id="d3-34-onl" className={activeStep === 2 ? 'd3-draw-path' : ''} d="M 462 152 H 608" stroke="#0E8A86" strokeWidth="3.5" />
            {activeStep === 2 && <circle data-packet-path="#d3-34-onl" r="4.8" fill="#14B8A6" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="466" y="172" width="138" height="44" rx="8" fill="#0E8A86" />
            <text x="535" y="198" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="900">0 ms TRANSFER</text>
            <text x="535" y="242" textAnchor="middle" fill="#0F172A" fontSize="9.2" fontWeight="800">Critical Datacenter Racks</text>
          </g>

          {/* Step 3: Fuel Generators & Partial Power Outlets */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${pop(3)}`} opacity={dim(3)}>
            <rect x="648" y="24" width="194" height="252" rx="14" fill="#FFFFFF" stroke={hi(3, '#1E64B5')} strokeWidth={sw(3)} />
            <rect x="648" y="24" width="194" height="30" rx="14" fill="#1E64B5" />
            <text x="745" y="44" textAnchor="middle" fill="#FFF" fontSize="10.2" fontWeight="900">4. FUEL GENERATOR</text>
            <rect x="668" y="76" width="154" height="74" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2" />
            <text x="745" y="104" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="900">Diesel / Natural Gas</text>
            <text x="745" y="124" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontWeight="800">~1-Min Crank Ramp-Up</text>
            <text x="745" y="140" textAnchor="middle" fill="#0E8A86" fontSize="8.5" fontWeight="800">Bridged by UPS Battery</text>
            <path id="d3-34-gen" className={activeStep === 3 ? 'd3-draw-path' : ''} d="M 745 150 V 188" stroke="#1E64B5" strokeWidth="3" />
            {activeStep === 3 && <circle data-packet-path="#d3-34-gen" r="4.5" fill="#60A5FA" stroke="#FFF" strokeWidth="1.2" />}
            <rect x="668" y="192" width="154" height="62" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
            <text x="745" y="214" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="900">Long-Term Power</text>
            <text x="745" y="232" textAnchor="middle" fill="#78350F" fontSize="8.5">Racks + Marked Partial-Power</text>
            <text x="745" y="246" textAnchor="middle" fill="#78350F" fontSize="8.5">Emergency Wall Outlets</text>
          </g>
        </svg>
      )}
    </div>
  );
};

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { OBJECTIVE_44_CONCEPTS } from '../data/objective44';
import { DeepDiveConcept } from '../data/types';
import {
  DataSourcesHeaderIcon,
  IngestionHeaderIcon,
  CorrelationHeaderIcon,
  TunedOutputsHeaderIcon,
  EndpointsIcon,
  NetworkDevicesIcon,
  CloudServicesIcon,
  ServersAppsIcon,
  RuleBasedIcon,
  AnomalyDetectionIcon,
  ThreatIntelIcon,
  AutomatedQuarantineIcon,
  SocEscalationIcon,
  IncidentTicketingIcon,
} from './MockupIcons';

gsap.registerPlugin(MotionPathPlugin);

interface Objective44VectorStageProps {
  onSelectConcept: (concept: DeepDiveConcept) => void;
  animationsEnabled: boolean;
  showExamTraps: boolean;
  masteredIds: string[];
}

interface ComputedPaths {
  width: number;
  height: number;
  blueInputs: string[];
  tealStreams: string[];
  orangeOutputs: string[];
}

const byId = (id: string) => OBJECTIVE_44_CONCEPTS.find((c) => c.id === id)!;

export const Objective44VectorStage: React.FC<Objective44VectorStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  // Anchor refs for Magic-UI-style dynamically measured SVG beams
  const srcEndpointsRef = useRef<HTMLButtonElement>(null);
  const srcNetworkRef = useRef<HTMLButtonElement>(null);
  const srcCloudRef = useRef<HTMLButtonElement>(null);
  const srcServersRef = useRef<HTMLButtonElement>(null);
  const funnelBoxRef = useRef<HTMLButtonElement>(null);
  const siemWindowRef = useRef<HTMLButtonElement>(null);
  const outQuarantineRef = useRef<HTMLButtonElement>(null);
  const outSocRef = useRef<HTMLButtonElement>(null);
  const outTicketingRef = useRef<HTMLButtonElement>(null);

  const [paths, setPaths] = useState<ComputedPaths>({
    width: 1200,
    height: 520,
    blueInputs: [],
    tealStreams: [],
    orangeOutputs: [],
  });

  // Compute exact pixel-aligned orthogonal stepped paths matching PLATFORME/mock Up.jpeg
  const recomputePaths = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setPaths({ width: 0, height: 0, blueInputs: [], tealStreams: [], orangeOutputs: [] });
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
        cy: r.top - sRect.top + r.height / 2,
        w: r.width,
        h: r.height,
      };
    };

    const ep = rel(srcEndpointsRef.current);
    const net = rel(srcNetworkRef.current);
    const cld = rel(srcCloudRef.current);
    const srv = rel(srcServersRef.current);
    const fnl = rel(funnelBoxRef.current);
    const siem = rel(siemWindowRef.current);
    const qr = rel(outQuarantineRef.current);
    const soc = rel(outSocRef.current);
    const tkt = rel(outTicketingRef.current);

    if (!ep || !net || !cld || !srv || !fnl || !siem || !qr || !soc || !tkt) return;

    // 1. Blue stepped orthogonal pipes from 4 Data Source cards -> Teal Funnel left intake
    const fnlIntakeX = fnl.left + fnl.w * 0.14;
    const fnlMidY = fnl.top + fnl.h * 0.5;
    const elbowBlueX = ep.right + (fnlIntakeX - ep.right) * 0.44;
    const r = 10;

    const makeStepped = (x1: number, y1: number, x2: number, y2: number, midX: number) => {
      if (Math.abs(y2 - y1) < 6) {
        return `M ${x1} ${y1} L ${x2} ${y2}`;
      }
      const dir = y2 > y1 ? 1 : -1;
      const rad = Math.min(r, Math.abs(y2 - y1) / 2, Math.abs(midX - x1) / 2);
      return `M ${x1} ${y1} L ${midX - rad} ${y1} Q ${midX} ${y1} ${midX} ${y1 + dir * rad} L ${midX} ${y2 - dir * rad} Q ${midX} ${y2} ${midX + rad} ${y2} L ${x2} ${y2}`;
    };

    const blueInputs = [
      makeStepped(ep.right - 1, ep.cy, fnlIntakeX, fnlMidY - 30, elbowBlueX),
      makeStepped(net.right - 1, net.cy, fnlIntakeX, fnlMidY - 10, elbowBlueX + 8),
      makeStepped(cld.right - 1, cld.cy, fnlIntakeX, fnlMidY + 12, elbowBlueX + 8),
      makeStepped(srv.right - 1, srv.cy, fnlIntakeX, fnlMidY + 32, elbowBlueX),
    ];

    // 2. Three parallel Teal streams from Funnel spout -> SIEM Browser left edge
    const fnlSpoutX = fnl.right - fnl.w * 0.05;
    const siemLeftX = siem.left - 3;
    const siemStreamCenterY = fnlMidY;
    const tealStreams = [-14, 0, 14].map(
      (offset) => `M ${fnlSpoutX} ${siemStreamCenterY + offset} L ${siemLeftX} ${siemStreamCenterY + offset}`,
    );

    // 3. Three Orange stepped alert arrows from SIEM right edge -> Tuned Output cards
    const siemRightX = siem.right + 1;
    const siemMidY = siem.top + siem.h * 0.54;
    const elbowOrangeX = siemRightX + (qr.left - siemRightX) * 0.48;
    const orangeOutputs = [
      makeStepped(siemRightX, siemMidY - 16, qr.left - 4, qr.cy, elbowOrangeX),
      makeStepped(siemRightX, siemMidY, soc.left - 4, soc.cy, elbowOrangeX),
      makeStepped(siemRightX, siemMidY + 16, tkt.left - 4, tkt.cy, elbowOrangeX),
    ];

    setPaths({
      width: sRect.width,
      height: sRect.height,
      blueInputs,
      tealStreams,
      orangeOutputs,
    });
  };

  useLayoutEffect(() => {
    recomputePaths();
    const ro = new ResizeObserver(() => recomputePaths());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputePaths);
    const t = setTimeout(recomputePaths, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputePaths);
      clearTimeout(t);
    };
  }, []);

  // GSAP MotionPathPlugin continuous glowing packet flows along all 10 measured paths!
  useGSAP(
    () => {
      if (!animationsEnabled || paths.blueInputs.length === 0) return;

      paths.blueInputs.forEach((_, i) => {
        gsap.to(`.packet-blue-${i}`, {
          duration: 2.3 + i * 0.22,
          delay: i * 0.42,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: `#beam-blue-${i}`,
            align: `#beam-blue-${i}`,
            alignOrigin: [0.5, 0.5],
          },
        });
      });

      paths.tealStreams.forEach((_, i) => {
        gsap.to(`.packet-teal-${i}`, {
          duration: 1.6 + i * 0.18,
          delay: i * 0.35,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: `#beam-teal-${i}`,
            align: `#beam-teal-${i}`,
            alignOrigin: [0.5, 0.5],
          },
        });
      });

      paths.orangeOutputs.forEach((_, i) => {
        gsap.to(`.packet-orange-${i}`, {
          duration: 2.0 + i * 0.25,
          delay: 0.4 + i * 0.48,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: `#beam-orange-${i}`,
            align: `#beam-orange-${i}`,
            alignOrigin: [0.5, 0.5],
          },
        });
      });

      // Live SIEM ECG waveform sweep animation
      gsap.fromTo(
        '.siem-ecg-line',
        { strokeDashoffset: 180 },
        { strokeDashoffset: 0, duration: 2.6, repeat: -1, ease: 'none' },
      );
    },
    { scope: stageRef, dependencies: [paths, animationsEnabled] },
  );

  // Clean up subtle card mastery badge helper
  const renderCardBadges = (conceptId: string, trapAccent = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    return (
      <div className="absolute -top-2 -right-2 flex items-center gap-1 z-20">
        {mastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
            title="Quiz mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showExamTraps && (concept.isExamTrap || trapAccent) && (
          <span
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title="Contains a high-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  useEffect(() => {
    // Re-measure after fonts settle
    document.fonts?.ready.then(() => recomputePaths());
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-2 pb-16"
    >
      {/* Dynamic Measured GSAP Animated Connector Overlay (Desktop 4-column layout) */}
      {paths.width > 0 && (
        <svg
          width={paths.width}
          height={paths.height}
          viewBox={`0 0 ${paths.width} ${paths.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-20 overflow-visible"
        >
          <defs>
            <marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#1E64B5" />
            </marker>
            <marker id="arrowTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
            </marker>
            <marker id="arrowOrange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#DF6B27" />
            </marker>
            <filter id="packetGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Blue Input Pipes + Glowing Packets */}
          {paths.blueInputs.map((d, i) => (
            <g key={`b-${i}`}>
              <path d={d} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id={`beam-blue-${i}`}
                d={d}
                stroke="#1E64B5"
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arrowBlue)"
              />
              {animationsEnabled && (
                <circle
                  className={`packet-blue-${i}`}
                  r="4.2"
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  filter="url(#packetGlow)"
                />
              )}
            </g>
          ))}

          {/* Teal Normalized Log Pipes + Glowing Packets */}
          {paths.tealStreams.map((d, i) => (
            <g key={`t-${i}`}>
              <path d={d} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id={`beam-teal-${i}`}
                d={d}
                stroke="#0E8A86"
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arrowTeal)"
              />
              {animationsEnabled && (
                <circle
                  className={`packet-teal-${i}`}
                  r="4"
                  fill="#2DD4BF"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  filter="url(#packetGlow)"
                />
              )}
            </g>
          ))}

          {/* Orange Correlated Alert Pipes + Glowing Packets */}
          {paths.orangeOutputs.map((d, i) => (
            <g key={`o-${i}`}>
              <path d={d} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id={`beam-orange-${i}`}
                d={d}
                stroke="#DF6B27"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#arrowOrange)"
              />
              {animationsEnabled && (
                <circle
                  className={`packet-orange-${i}`}
                  r="4.5"
                  fill="#FDBA74"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  filter="url(#packetGlow)"
                />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* 4-Column Exact Architecture Grid matching PLATFORME/mock Up.jpeg */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[21.5%_25%_28%_21.5%] justify-between gap-4 lg:gap-[1.33%] items-stretch">
        {/* ================================================================
            COLUMN 1 — DATA SOURCES (PRIMARY BLUE)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#2563EB] bg-[#EBF4FF]/95 shadow-[0_6px_22px_rgba(30,100,181,0.09)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#1D5FBF] to-[#2563EB] px-3.5 py-2.5 flex items-center gap-2.5 text-white shrink-0">
            <DataSourcesHeaderIcon />
            <h2 className="text-[14px] font-extrabold tracking-[0.04em] uppercase">DATA SOURCES</h2>
          </div>

          <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
            {/* Endpoints Card */}
            <motion.button
              ref={srcEndpointsRef}
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('endpoints'))}
              className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#3B82F6] px-3 py-2.5 shadow-xs hover:shadow-md hover:border-[#1E40AF] transition-all flex items-center gap-2.5 cursor-pointer"
            >
              {renderCardBadges('endpoints')}
              <EndpointsIcon />
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] transition-colors leading-snug">
                  Endpoints
                </div>
                <div className="text-[10.8px] text-[#475569] leading-tight mt-0.5">
                  Workstations, Laptops &amp; Mobile Devices
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-[#1E64B5] opacity-80 group-hover:opacity-100">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                  <span>Agent vs. Agentless</span>
                </div>
              </div>
            </motion.button>

            {/* Network Devices Card */}
            <motion.button
              ref={srcNetworkRef}
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('network-devices'))}
              className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#3B82F6] px-3 py-2.5 shadow-xs hover:shadow-md hover:border-[#1E40AF] transition-all flex items-center gap-2.5 cursor-pointer"
            >
              {renderCardBadges('network-devices')}
              <NetworkDevicesIcon />
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] transition-colors leading-snug">
                  Network Devices
                </div>
                <div className="text-[10.8px] text-[#475569] leading-tight mt-0.5">
                  Firewalls, Routers, Switches &amp; VPNs
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-[#1E64B5] opacity-80 group-hover:opacity-100">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                  <span>SNMP 161/162 &amp; NetFlow</span>
                </div>
              </div>
            </motion.button>

            {/* Cloud Services Card */}
            <motion.button
              ref={srcCloudRef}
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('cloud-services'))}
              className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#3B82F6] px-3 py-2.5 shadow-xs hover:shadow-md hover:border-[#1E40AF] transition-all flex items-center gap-2.5 cursor-pointer"
            >
              {renderCardBadges('cloud-services')}
              <CloudServicesIcon />
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] transition-colors leading-snug">
                  Cloud Services
                </div>
                <div className="text-[10.8px] text-[#475569] leading-tight mt-0.5">
                  SaaS, IaaS, PaaS &amp; Cloud Storage
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-[#1E64B5] opacity-80 group-hover:opacity-100">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                  <span>DLP &amp; CIS Benchmarks</span>
                </div>
              </div>
            </motion.button>

            {/* Servers & Applications Card */}
            <motion.button
              ref={srcServersRef}
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('servers-apps'))}
              className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#3B82F6] px-3 py-2.5 shadow-xs hover:shadow-md hover:border-[#1E40AF] transition-all flex items-center gap-2.5 cursor-pointer"
            >
              {renderCardBadges('servers-apps')}
              <ServersAppsIcon />
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1E64B5] transition-colors leading-snug">
                  Servers &amp; Applications
                </div>
                <div className="text-[10.8px] text-[#475569] leading-tight mt-0.5">
                  OS, Databases &amp; Enterprise Applications
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[9.5px] font-bold text-[#1E64B5] opacity-80 group-hover:opacity-100">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                  <span>Vuln Scanners &amp; AV</span>
                </div>
              </div>
            </motion.button>
          </div>
        </section>

        {/* ================================================================
            COLUMN 2 — INGESTION GATE (ACCENT TEAL)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#0E8A86] bg-[#E6F7F5]/95 shadow-[0_6px_22px_rgba(14,138,134,0.09)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#0C7D7A] to-[#0E948F] px-3.5 py-2.5 flex items-center gap-2.5 text-white shrink-0">
            <IngestionHeaderIcon />
            <h2 className="text-[14px] font-extrabold tracking-[0.04em] uppercase">INGESTION GATE</h2>
          </div>

          <div className="relative p-3.5 flex-1 flex flex-col items-center justify-between">
            {/* Column 2 Subheading */}
            <div className="text-center pt-1">
              <div className="text-[13.5px] font-extrabold tracking-[0.02em] text-[#0F172A] leading-tight uppercase">
                LOG AGGREGATION
              </div>
              <div className="text-[13.5px] font-extrabold tracking-[0.02em] text-[#0F172A] leading-tight uppercase">
                &amp; NTP TIME SYNC
              </div>
            </div>

            {/* Interactive Nano Banana Funnel + Live Ticking NTP Overlay + Callout Leader Lines */}
            <motion.button
              ref={funnelBoxRef}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('ingestion-ntp'))}
              className="group relative w-full my-2 flex flex-col items-center justify-center cursor-pointer focus:outline-none"
              title="Click to launch Animated NTP & ~9-Month Dwell Time Timeline"
            >
              {renderCardBadges('ingestion-ntp')}

              {/* Top-Right Callout Label (exact mockup leader line) */}
              <div className="w-full flex justify-end pr-1 mb-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0F4C4A] group-hover:text-[#0E8A86]">
                  <span className="w-5 h-[1.5px] bg-[#0E8A86] inline-block" />
                  <span className="leading-tight text-left">
                    Tamper-Proof
                    <br />
                    Retention
                  </span>
                </div>
              </div>

              {/* Transparent Nano Banana Teal Funnel Hero Illustration */}
              <div className="relative w-full max-w-[270px] aspect-[702/532] flex items-center justify-center">
                <img
                  src="/assets/ingestion-funnel.png"
                  alt="Teal Log Aggregation Funnel with NTP Stopwatch"
                  className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(14,138,134,0.22)] transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Live Animated Ticking Second Hand + Sync Halo directly on the Stopwatch Face */}
                {animationsEnabled && (
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute pointer-events-none"
                    style={{ left: '37.4%', top: '33.8%', width: '25.5%', height: '33.5%' }}
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#14B8A6"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      className="opacity-45 spin-slow"
                      style={{ transformOrigin: '50px 50px' }}
                    />
                    <line
                      x1="50"
                      y1="50"
                      x2="50"
                      y2="20"
                      stroke="#DC2626"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      className="ntp-second-hand"
                      style={{ transformOrigin: '50px 50px' }}
                    />
                    <circle cx="50" cy="50" r="3.8" fill="#0F5C5A" />
                  </svg>
                )}

                {/* Subtle Interactive Hover Hint */}
                <span className="absolute -bottom-1 right-2 px-2 py-0.5 rounded-full bg-[#0E8A86] text-white text-[9.5px] font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  9-Month Dwell Timeline →
                </span>
              </div>

              {/* Bottom Callouts matching mockup leader annotations */}
              <div className="w-full mt-2 space-y-2 px-1">
                <div className="flex items-start justify-end gap-1.5 text-[11px] font-semibold text-[#0F4C4A]">
                  <span className="w-2 h-2 rounded-full bg-[#0E8A86] mt-1 shrink-0" />
                  <span className="leading-tight text-left">
                    Accurate Timeline
                    <br />
                    Synchronization (NTP)
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#0F4C4A] pt-0.5">
                  <span className="w-5 h-[1.5px] bg-[#0E8A86]" />
                  <span>Centralized Collection</span>
                </div>
              </div>
            </motion.button>

            <div className="text-[10px] font-mono-tech font-semibold text-[#0E8A86] bg-white/75 border border-teal-200 px-2.5 py-1 rounded-full">
              UDP 123 Sync · ~9-Mo Avg Dwell Time
            </div>
          </div>
        </section>

        {/* ================================================================
            COLUMN 3 — CORRELATION ENGINE (ACCENT ORANGE)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#EA580C] bg-[#FFF2E4]/95 shadow-[0_6px_22px_rgba(223,107,39,0.10)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#D9601E] to-[#EE7324] px-3.5 py-2.5 flex items-center gap-2.5 text-white shrink-0">
            <CorrelationHeaderIcon />
            <h2 className="text-[14px] font-extrabold tracking-[0.04em] uppercase">CORRELATION ENGINE</h2>
          </div>

          <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
            {/* SIEM Title */}
            <div className="text-center pt-0.5">
              <div className="text-[16px] font-black tracking-[0.04em] text-[#0F172A] leading-tight">SIEM</div>
              <div className="text-[12.5px] font-extrabold tracking-[0.03em] text-[#1E293B] uppercase">
                CORRELATION ENGINE
              </div>
            </div>

            {/* Interactive SIEM Dashboard Widget with Nano Banana Neural Brain + Live GSAP ECG & Charts */}
            <motion.button
              ref={siemWindowRef}
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('siem-correlation'))}
              className="group relative w-full rounded-[12px] border-2 border-[#EA580C] bg-white shadow-sm hover:shadow-md transition-all overflow-hidden cursor-pointer text-left"
              title="Click to launch SIEM Cross-System Correlation & Forensics Flow"
            >
              {renderCardBadges('siem-correlation')}

              {/* Orange Window Titlebar with 3 dots (exact mockup match) */}
              <div className="h-5 bg-gradient-to-r from-[#DF6B27] to-[#F97316] px-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-white/90" />
                  <span className="w-2 h-2 rounded-full bg-white/75" />
                  <span className="w-2 h-2 rounded-full bg-white/60" />
                </div>
                <span className="text-[8.5px] font-mono-tech font-bold text-white/95 tracking-wider uppercase">
                  LIVE CORRELATOR
                </span>
              </div>

              {/* SIEM Visual Interior: Left ECG + Center Nano Banana Brain + Right Charts & Spinning Gear */}
              <div className="p-2.5 grid grid-cols-[1fr_1.45fr_1fr] items-center gap-1.5 bg-gradient-to-b from-white to-[#FFF8F1]">
                {/* Left: Mini Log Rows + Live Animated ECG Waveform */}
                <div className="flex flex-col gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
                      <span className="h-1.5 flex-1 rounded-full bg-orange-200" />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span className="h-1.5 w-3/4 rounded-full bg-orange-200" />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
                      <span className="h-1.5 w-5/6 rounded-full bg-orange-200" />
                    </div>
                  </div>
                  <svg viewBox="0 0 80 34" className="w-full h-9" fill="none">
                    <path
                      d="M2 18H16L22 10L28 28L35 5L42 26L48 15L54 20H78"
                      stroke="#FDBA74"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      className="siem-ecg-line"
                      d="M2 18H16L22 10L28 28L35 5L42 26L48 15L54 20H78"
                      stroke="#DF6B27"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="180"
                    />
                  </svg>
                </div>

                {/* Center: Transparent Nano Banana Neural Brain + Pulsing Glowing Synapse Nodes */}
                <div className="relative flex items-center justify-center py-0.5">
                  <img
                    src="/assets/siem-brain.png"
                    alt="SIEM Correlation Neural Brain"
                    className="w-[86px] h-[95px] sm:w-[94px] sm:h-[104px] object-contain drop-shadow-[0_4px_10px_rgba(223,107,39,0.28)] transition-transform duration-300 group-hover:scale-105"
                  />
                  {animationsEnabled && (
                    <svg viewBox="0 0 100 110" className="absolute inset-0 w-full h-full pointer-events-none">
                      {[
                        { cx: 33, cy: 30, delay: '0s' },
                        { cx: 67, cy: 32, delay: '0.5s' },
                        { cx: 26, cy: 56, delay: '1.0s' },
                        { cx: 74, cy: 58, delay: '1.4s' },
                        { cx: 36, cy: 82, delay: '0.8s' },
                        { cx: 64, cy: 80, delay: '1.9s' },
                      ].map((n, idx) => (
                        <circle
                          key={idx}
                          cx={n.cx}
                          cy={n.cy}
                          r="3.2"
                          fill="#F59E0B"
                          stroke="#FFFFFF"
                          strokeWidth="1"
                          className="synapse-dot"
                          style={{ animationDelay: n.delay }}
                        />
                      ))}
                    </svg>
                  )}
                </div>

                {/* Right: Live Mini Bar Chart + Rotating Gear + Sparkline */}
                <div className="flex flex-col items-end gap-2">
                  {/* Breathing Bar Chart */}
                  <svg viewBox="0 0 64 28" className="w-full h-7" fill="none">
                    <path d="M4 26H60" stroke="#EA580C" strokeWidth="1.5" />
                    <rect x="8" y="14" width="6" height="12" rx="1" fill="#FDBA74" className={animationsEnabled ? 'siem-bar' : ''} />
                    <rect x="18" y="9" width="6" height="17" rx="1" fill="#FB923C" className={animationsEnabled ? 'siem-bar' : ''} style={{ animationDelay: '0.4s' }} />
                    <rect x="28" y="12" width="6" height="14" rx="1" fill="#FDBA74" className={animationsEnabled ? 'siem-bar' : ''} style={{ animationDelay: '0.8s' }} />
                    <rect x="38" y="6" width="6" height="20" rx="1" fill="#EA580C" className={animationsEnabled ? 'siem-bar' : ''} style={{ animationDelay: '1.2s' }} />
                    <rect x="48" y="3" width="6" height="23" rx="1" fill="#C2410C" className={animationsEnabled ? 'siem-bar' : ''} style={{ animationDelay: '1.6s' }} />
                  </svg>

                  {/* Rotating Gear */}
                  <div className="flex items-center justify-center w-full">
                    <svg
                      viewBox="0 0 36 36"
                      className={`w-8 h-8 ${animationsEnabled ? 'spin-slow' : ''}`}
                      fill="none"
                    >
                      <circle cx="18" cy="18" r="8.5" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2.4" />
                      <circle cx="18" cy="18" r="3.5" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
                      <path
                        d="M18 4V9M18 27V32M4 18H9M27 18H32M8.1 8.1L11.6 11.6M24.4 24.4L27.9 27.9M27.9 8.1L24.4 11.6M11.6 24.4L8.1 27.9"
                        stroke="#DF6B27"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Mini Line Trend */}
                  <svg viewBox="0 0 64 20" className="w-full h-5" fill="none">
                    <path d="M4 16L18 11L32 14L46 6L60 3" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="18" cy="11" r="2.2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.6" />
                    <circle cx="32" cy="14" r="2.2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.6" />
                    <circle cx="46" cy="6" r="2.2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.6" />
                    <circle cx="60" cy="3" r="2.2" fill="#EA580C" />
                  </svg>
                </div>
              </div>
            </motion.button>

            {/* Bottom 3 Clickable Analysis Pillars matching PLATFORME/mock Up.jpeg */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('rule-based'))}
                className="group relative flex flex-col items-center text-center p-2 rounded-xl bg-white/70 hover:bg-white border border-orange-200/80 hover:border-[#DF6B27] transition-all cursor-pointer"
              >
                {renderCardBadges('rule-based')}
                <RuleBasedIcon />
                <span className="mt-1.5 text-[11px] font-bold text-[#1E293B] leading-tight group-hover:text-[#C2410C]">
                  Rule-Based
                  <br />
                  Analysis
                </span>
                <span className="mt-0.5 text-[9px] font-mono-tech font-semibold text-[#DF6B27]">+SCAP</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('anomaly-detection'))}
                className="group relative flex flex-col items-center text-center p-2 rounded-xl bg-white/70 hover:bg-white border border-orange-200/80 hover:border-[#DF6B27] transition-all cursor-pointer"
              >
                {renderCardBadges('anomaly-detection', true)}
                <AnomalyDetectionIcon />
                <span className="mt-1.5 text-[11px] font-bold text-[#1E293B] leading-tight group-hover:text-[#C2410C]">
                  Anomaly
                  <br />
                  Detection
                </span>
                <span className="mt-0.5 text-[9px] font-mono-tech font-semibold text-amber-700">FP vs FN</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelectConcept(byId('threat-intel'))}
                className="group relative flex flex-col items-center text-center p-2 rounded-xl bg-white/70 hover:bg-white border border-orange-200/80 hover:border-[#DF6B27] transition-all cursor-pointer"
              >
                {renderCardBadges('threat-intel')}
                <ThreatIntelIcon />
                <span className="mt-1.5 text-[11px] font-bold text-[#1E293B] leading-tight group-hover:text-[#C2410C]">
                  Threat
                  <br />
                  Intelligence
                </span>
                <span className="mt-0.5 text-[9px] font-mono-tech font-semibold text-[#DF6B27]">Reports</span>
              </motion.button>
            </div>
          </div>
        </section>

        {/* ================================================================
            COLUMN 4 — TUNED OUTPUTS (ACCENT PURPLE)
           ================================================================ */}
        <section className="rounded-[15px] border-2 border-[#7D3FA0] bg-[#F5ECFC]/95 shadow-[0_6px_22px_rgba(125,63,160,0.09)] flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#733696] to-[#8B44B3] px-3.5 py-2.5 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-2">
              <TunedOutputsHeaderIcon />
              <h2 className="text-[14px] font-extrabold tracking-[0.04em] uppercase">TUNED OUTPUTS</h2>
            </div>
          </div>

          <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
            <div className="text-center text-[11.5px] font-semibold text-[#3B0764] pt-0.5">
              Filter Alerts &amp; Reduce Alert Fatigue
            </div>

            <div className="flex-1 flex flex-col justify-center gap-3">
              {/* Automated Quarantine */}
              <motion.button
                ref={outQuarantineRef}
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('automated-quarantine'))}
                className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#9333EA] px-3 py-3 shadow-xs hover:shadow-md hover:border-[#6B21A8] transition-all flex items-center gap-2.5 cursor-pointer"
              >
                {renderCardBadges('automated-quarantine')}
                <AutomatedQuarantineIcon />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#7D3FA0] leading-tight">
                    Automated
                    <br />
                    Quarantine
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold text-[#7D3FA0]">Stop Lateral Movement</div>
                </div>
              </motion.button>

              {/* SOC Escalation (Typo Corrected to Security Operations Center) */}
              <motion.button
                ref={outSocRef}
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('soc-ticketing'))}
                className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#9333EA] px-3 py-3 shadow-xs hover:shadow-md hover:border-[#6B21A8] transition-all flex items-center gap-2.5 cursor-pointer"
              >
                {renderCardBadges('soc-ticketing')}
                <SocEscalationIcon />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#7D3FA0] leading-tight">
                    SOC Escalation
                  </div>
                  <div className="text-[10.3px] text-[#475569] leading-tight mt-0.5">
                    Security Operations Center
                  </div>
                  <div className="mt-0.5 text-[9.5px] font-semibold text-[#7D3FA0]">SMS · Email · Queue</div>
                </div>
              </motion.button>

              {/* Incident Ticketing */}
              <motion.button
                ref={outTicketingRef}
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('soc-ticketing'))}
                className="group relative w-full text-left bg-white rounded-[12px] border-[1.7px] border-[#9333EA] px-3 py-3 shadow-xs hover:shadow-md hover:border-[#6B21A8] transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <IncidentTicketingIcon />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#7D3FA0] leading-tight">
                    Incident Ticketing
                  </div>
                  <div className="text-[10.3px] text-[#475569] leading-tight mt-0.5">
                    Tracked Audit &amp; Rule Tuning
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Bottom L-bracket callout matching mockup + clickable False Negative trap trigger */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('anomaly-detection'))}
              className="group mt-1 pt-1 flex items-center justify-center gap-2 text-[11px] font-semibold text-[#4C1D95] hover:text-amber-700 transition-colors cursor-pointer"
              title="Click to study False Positives vs. False Negatives (SY0-701 Exam Trap)"
            >
              <span className="w-3.5 h-3.5 border-l-2 border-b-2 border-[#9333EA] rounded-bl-xs -mt-2" />
              <span>Reduced False Positives</span>
              {showExamTraps && (
                <span className="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-400 text-amber-800 text-[9px] font-extrabold">
                  +FN Trap
                </span>
              )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

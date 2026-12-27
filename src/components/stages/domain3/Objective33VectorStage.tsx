import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2, ArrowUpRight, ChevronDown } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_3_3 } from '../../../data/objectives/domain3/obj_3_3';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_3_3.concepts.find((c) => c.id === id) ?? OBJ_3_3.concepts[0];

interface ConnectorGeometry {
  width: number;
  height: number;
  flow1: { d: string; x1: number; y1: number; x2: number; y2: number } | null;
  flow2: { d: string; x1: number; y1: number; x2: number; y2: number } | null;
  exitCurve: { d: string; x1: number; y1: number; x2: number; y2: number } | null;
}

/* ============================================================================
   STUDIO DUOTONE SVG ILLUSTRATIONS — 1:1 with 3.3-Data-Protection-Strategies.jpg
   ============================================================================ */

const BannerDocShieldIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M9 6H23L30 13V34C30 35.1 29.1 36 28 36H9C7.9 36 7 35.1 7 34V8C7 6.9 7.9 6 9 6Z"
      fill="rgba(255,255,255,0.14)"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M23 6V13H30" stroke="#FFFFFF" strokeWidth="1.7" strokeLinejoin="round" />
    <line x1="12" y1="17" x2="24" y2="17" stroke="#DCEBFF" strokeWidth="1.7" strokeLinecap="round" />
    <line x1="12" y1="22" x2="21" y2="22" stroke="#DCEBFF" strokeWidth="1.7" strokeLinecap="round" />
    <line x1="12" y1="27" x2="18" y2="27" stroke="#DCEBFF" strokeWidth="1.7" strokeLinecap="round" />
    <path
      d="M28.5 21L35.5 23.6V28.8C35.5 32.8 32.6 35.9 28.5 37.5C24.4 35.9 21.5 32.8 21.5 28.8V23.6L28.5 21Z"
      fill="#1E60B1"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M25.6 29.2L27.6 31.2L31.7 27.1"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const BannerPyramidIcon: React.FC = () => (
  <svg viewBox="0 0 46 40" className="w-10 h-9 shrink-0" fill="none" aria-hidden="true">
    <polygon
      points="23,4 30,15 16,15"
      fill="rgba(255,255,255,0.28)"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <polygon
      points="16,15 30,15 35.5,24.5 10.5,24.5"
      fill="rgba(255,255,255,0.16)"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <polygon
      points="10.5,24.5 35.5,24.5 41,34 5,34"
      fill="rgba(255,255,255,0.08)"
      stroke="#FFFFFF"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="23" cy="11.2" r="1.2" fill="#FFFFFF" />
    <circle cx="20.5" cy="20" r="1.1" fill="#E0F2FE" />
    <circle cx="25.5" cy="20" r="1.1" fill="#E0F2FE" />
    <circle cx="18" cy="29.5" r="1.1" fill="#BAE6FD" />
    <circle cx="23" cy="29.5" r="1.1" fill="#BAE6FD" />
    <circle cx="28" cy="29.5" r="1.1" fill="#BAE6FD" />
  </svg>
);

const BannerRolesIcon: React.FC = () => (
  <svg viewBox="0 0 46 40" className="w-10 h-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="27" cy="12" r="4.5" fill="rgba(255,255,255,0.14)" stroke="#DCEBFF" strokeWidth="1.6" />
    <path
      d="M21 25C21.8 21.4 24.4 19.5 27.6 19.5C30.4 19.5 32.7 20.9 33.8 23.4"
      stroke="#DCEBFF"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="16.5" cy="13.5" r="5.2" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="1.8" />
    <path
      d="M7.5 30.5C7.5 25.1 11.4 21.8 16.5 21.8C20.2 21.8 23.2 23.5 24.7 26.4"
      fill="rgba(255,255,255,0.14)"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="31.5" cy="24.5" r="4.2" fill="#1E60B1" stroke="#FFFFFF" strokeWidth="1.7" />
    <circle cx="31.5" cy="24.5" r="1.4" fill="#FFFFFF" />
    <path d="M28.5 27.5L22.5 33.5M25.2 30.8L27.4 33M23.5 32.5L25.4 34.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const DataAtRestHero: React.FC = () => (
  <svg viewBox="0 0 184 78" className="h-[74px] w-[176px] shrink-0" fill="none" aria-hidden="true">
    {/* Hard Drive Unit */}
    <rect x="14" y="9" width="52" height="58" rx="6" fill="#D4E3EC" stroke="#183046" strokeWidth="2.1" />
    <rect x="19" y="14" width="42" height="48" rx="3.5" fill="#EAF4F6" stroke="#94B5C4" strokeWidth="1.1" />
    {/* Corner Screws */}
    {[
      [20.5, 15.5],
      [59.5, 15.5],
      [20.5, 60.5],
      [59.5, 60.5],
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r="1.7" fill="#64748B" />
    ))}
    {/* HDD Platter */}
    <circle cx="40" cy="34" r="16.5" fill="#F8FAFC" stroke="#183046" strokeWidth="1.9" />
    <circle className="o33-hdd-ring" cx="40" cy="34" r="11" stroke="#0E8A86" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.7" />
    <circle cx="40" cy="34" r="4.6" fill="#99D8D4" stroke="#183046" strokeWidth="1.7" />
    {/* Actuator Arm */}
    <path d="M24 56L35 42" stroke="#183046" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="24" cy="56" r="2.6" fill="#475569" stroke="#183046" strokeWidth="1.4" />
    {/* HDD Padlock */}
    <path d="M55 47V41.5A6.5 6.5 0 0 1 68 41.5V47" stroke="#183046" strokeWidth="2.3" strokeLinecap="round" />
    <rect x="51" y="46.5" width="21" height="19.5" rx="3.5" fill="#13948E" stroke="#183046" strokeWidth="2" />
    <circle cx="61.5" cy="54.2" r="2.1" fill="#E6FFFA" />
    <line x1="61.5" y1="56.2" x2="61.5" y2="60.2" stroke="#E6FFFA" strokeWidth="1.8" strokeLinecap="round" />

    {/* Cloud Storage + Lock */}
    <path
      d="M104 54H156C163.5 54 169 48.6 169 41.8C169 35.6 164.3 30.5 158.1 29.8C156.2 19.6 147.2 12 136.4 12C126.7 12 118.4 18.2 115.6 26.8C114.2 26.4 112.7 26.2 111.1 26.2C102.6 26.2 95.8 32.8 95.8 40.9C95.8 48.3 99.2 54 104 54Z"
      fill="#A5DDE0"
      stroke="#183046"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M127.5 41.5V36A6 6 0 0 1 139.5 36V41.5" stroke="#183046" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="123.5" y="41" width="20" height="18.5" rx="3.2" fill="#0E8A86" stroke="#183046" strokeWidth="2" />
    <circle cx="133.5" cy="48.5" r="2" fill="#E6FFFA" />
    <line x1="133.5" y1="50.5" x2="133.5" y2="54.2" stroke="#E6FFFA" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const DataInTransitHero: React.FC = () => (
  <svg viewBox="0 0 206 78" className="h-[74px] w-[196px] shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="o33TunnelGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FCD3B1" />
        <stop offset="55%" stopColor="#F7A773" />
        <stop offset="100%" stopColor="#EA854C" />
      </linearGradient>
    </defs>

    {/* Incoming Plain/Flow Arrows (Left) */}
    <g stroke="#183046" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <line x1="16" y1="27" x2="46" y2="27" />
      <path d="M41.5 23.5L46.5 27L41.5 30.5" />
      <line x1="8" y1="39" x2="42" y2="39" />
      <path d="M37.5 35.5L42.5 39L37.5 42.5" />
      <line x1="16" y1="51" x2="46" y2="51" />
      <path d="M41.5 47.5L46.5 51L41.5 54.5" />
    </g>

    {/* Encrypted 3D Tunnel Body */}
    <path
      d="M54 15H150C156.5 15 161.5 25.7 161.5 39C161.5 52.3 156.5 63 150 63H54"
      fill="url(#o33TunnelGrad)"
      stroke="#183046"
      strokeWidth="2.2"
    />
    {/* Left Elliptical Tunnel Opening */}
    <ellipse cx="54" cy="39" rx="11" ry="24" fill="#FFEDD5" stroke="#183046" strokeWidth="2.2" />
    <ellipse cx="55.5" cy="39" rx="6.5" ry="17" fill="#FDBA8C" opacity="0.55" />

    {/* Inner Animated Dashed Tunnel Lanes */}
    <line className="o33-tunnel-dash" x1="66" y1="27" x2="152" y2="27" stroke="#9A3412" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.65" />
    <line className="o33-tunnel-dash" x1="66" y1="39" x2="152" y2="39" stroke="#9A3412" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.65" />
    <line className="o33-tunnel-dash" x1="66" y1="51" x2="152" y2="51" stroke="#9A3412" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.65" />

    {/* Centered Tunnel Padlock */}
    <path d="M98 35V28.5A8 8 0 0 1 114 28.5V35" stroke="#183046" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="93" y="34.5" width="26" height="22" rx="4" fill="#E36A25" stroke="#183046" strokeWidth="2.1" />
    <circle cx="106" cy="43.2" r="2.4" fill="#FFF7ED" />
    <line x1="106" y1="45.6" x2="106" y2="50.4" stroke="#FFF7ED" strokeWidth="2" strokeLinecap="round" />

    {/* Outgoing Encrypted Arrows (Right) */}
    <g stroke="#183046" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <line x1="163" y1="27" x2="190" y2="27" />
      <path d="M185.5 23.5L190.5 27L185.5 30.5" />
      <line x1="165" y1="39" x2="198" y2="39" />
      <path d="M193.5 35.5L198.5 39L193.5 42.5" />
      <line x1="163" y1="51" x2="190" y2="51" />
      <path d="M185.5 47.5L190.5 51L185.5 54.5" />
    </g>
  </svg>
);

const DataInUseHero: React.FC = () => (
  <svg viewBox="0 0 206 78" className="h-[74px] w-[196px] shrink-0" fill="none" aria-hidden="true">
    {/* CPU Pins on all 4 sides */}
    <g stroke="#183046" strokeWidth="2" strokeLinecap="round">
      {[31, 41, 51, 61].map((x) => (
        <React.Fragment key={`v-${x}`}>
          <line x1={x} y1="7" x2={x} y2="14" />
          <line x1={x} y1="64" x2={x} y2="71" />
        </React.Fragment>
      ))}
      {[24, 34, 44, 54].map((y) => (
        <React.Fragment key={`h-${y}`}>
          <line x1="14" y1={y} x2="21" y2={y} />
          <line x1="71" y1={y} x2="78" y2={y} />
        </React.Fragment>
      ))}
    </g>

    {/* CPU Package + Die + Enclave Shield */}
    <rect x="21" y="14" width="50" height="50" rx="6" fill="#C4A0DF" stroke="#183046" strokeWidth="2.1" />
    <rect x="27.5" y="20.5" width="37" height="37" rx="3.5" fill="#E9D5FF" stroke="#6B3FA0" strokeWidth="1.5" />
    <path
      className="o33-enclave-pulse"
      d="M46 25L57.5 29.4V37.8C57.5 44.5 52.7 49.4 46 52C39.3 49.4 34.5 44.5 34.5 37.8V29.4L46 25Z"
      fill="#8E4CB8"
      stroke="#183046"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M41.5 38.6L44.6 41.7L50.9 35.4"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* RAM DIMM Module */}
    <path
      d="M97 22H190V32C187.5 32 186 33.8 186 36C186 38.2 187.5 40 190 40V52H150L148 49H139L137 52H97V40C99.5 40 101 38.2 101 36C101 33.8 99.5 32 97 32V22Z"
      fill="#B88FD8"
      stroke="#183046"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    {/* 4 Memory IC Chips */}
    {[106, 127, 148, 169].map((x) => (
      <rect key={x} x={x} y="27" width="14" height="17" rx="2" fill="#6E3B96" stroke="#183046" strokeWidth="1.6" />
    ))}
    {/* Bottom Edge Connector Pins */}
    {[103, 109, 115, 121, 127, 133, 154, 160, 166, 172, 178, 184].map((x) => (
      <line key={x} x1={x} y1="52" x2={x} y2="58.5" stroke="#183046" strokeWidth="2.1" strokeLinecap="round" />
    ))}
  </svg>
);

const SovereigntyGlobeIcon: React.FC = () => (
  <svg viewBox="0 0 68 54" className="h-[46px] w-[58px] shrink-0" fill="none" aria-hidden="true">
    {/* Dashed Orbital / Jurisdiction Perimeter Ring */}
    <ellipse cx="33" cy="36" rx="25" ry="10.5" stroke="#183046" strokeWidth="1.7" strokeDasharray="3.5 3.5" opacity="0.8" />
    {/* Globe */}
    <circle cx="33" cy="27" r="15.5" fill="#BBD4E6" stroke="#183046" strokeWidth="1.9" />
    <ellipse cx="33" cy="27" rx="7.5" ry="15.5" stroke="#183046" strokeWidth="1.4" />
    <line x1="17.8" y1="27" x2="48.2" y2="27" stroke="#183046" strokeWidth="1.4" />
    <path d="M20.5 19.5C24.5 21.5 41.5 21.5 45.5 19.5" stroke="#183046" strokeWidth="1.3" />
    <path d="M20.5 34.5C24.5 32.5 41.5 32.5 45.5 34.5" stroke="#183046" strokeWidth="1.3" />
    {/* Geolocation Pin */}
    <path
      d="M46 6.5C41.8 6.5 38.5 9.8 38.5 14C38.5 19.2 46 26 46 26C46 26 53.5 19.2 53.5 14C53.5 9.8 50.2 6.5 46 6.5Z"
      fill="#6A93B2"
      stroke="#183046"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="46" cy="13.8" r="2.7" fill="#FFFFFF" stroke="#183046" strokeWidth="1.4" />
  </svg>
);

const SecureDisposalIcon: React.FC = () => (
  <svg viewBox="0 0 92 54" className="h-[46px] w-[78px] shrink-0" fill="none" aria-hidden="true">
    {/* Paper Shredder */}
    <rect x="14" y="6" width="18" height="14" rx="1.5" fill="#FFFFFF" stroke="#183046" strokeWidth="1.8" />
    <line x1="18" y1="11" x2="28" y2="11" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="18" y1="15" x2="26" y2="15" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
    <rect x="8" y="19" width="30" height="16" rx="3" fill="#BBD0E2" stroke="#183046" strokeWidth="1.9" />
    <line x1="12" y1="24" x2="34" y2="24" stroke="#183046" strokeWidth="1.7" strokeLinecap="round" />
    {/* Shredded Strips */}
    <path d="M12 35V46M16.5 35V44M21 35V47M25.5 35V44M30 35V46M34 35V43" stroke="#183046" strokeWidth="1.8" strokeLinecap="round" />

    {/* Optical / Storage Disc Being Wiped/Destroyed */}
    <circle cx="66" cy="29" r="15.5" fill="#CBDCEB" stroke="#183046" strokeWidth="1.9" />
    <path d="M55 20L63 26M69 32L77 38" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
    <circle cx="66" cy="29" r="4.8" fill="#FFFFFF" stroke="#183046" strokeWidth="1.7" />
    {/* Crisp Geometric Wipe Marks */}
    <path d="M81 10V17M77.5 13.5H84.5" stroke="#183046" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M84 22V26M82 24H86" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M52 10V14M50 12H54" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const Objective33VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLButtonElement>(null);
  const card2Ref = useRef<HTMLButtonElement>(null);
  const card3Ref = useRef<HTMLButtonElement>(null);
  const exitGateRef = useRef<HTMLDivElement>(null);

  const [geo, setGeo] = useState<ConnectorGeometry>({
    width: 0,
    height: 0,
    flow1: null,
    flow2: null,
    exitCurve: null,
  });

  const recomputeConnectors = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setGeo({ width: 0, height: 0, flow1: null, flow2: null, exitCurve: null });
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

    const c1 = rel(card1Ref.current);
    const c2 = rel(card2Ref.current);
    const c3 = rel(card3Ref.current);
    const ex = rel(exitGateRef.current);

    if (!c1 || !c2 || !c3 || !ex || sRect.width <= 0 || sRect.height <= 0) return;

    const midY = (c1.cy + c2.cy + c3.cy) / 3;

    // Arrow 1: Card 1 right → Card 2 left
    const f1x1 = c1.right + 2;
    const f1x2 = c2.left - 8;
    const flow1 =
      f1x2 > f1x1 + 8
        ? {
            d: `M ${f1x1} ${midY} L ${f1x2} ${midY}`,
            x1: f1x1,
            y1: midY,
            x2: f1x2,
            y2: midY,
          }
        : null;

    // Arrow 2: Card 2 right → Card 3 left
    const f2x1 = c2.right + 2;
    const f2x2 = c3.left - 8;
    const flow2 =
      f2x2 > f2x1 + 8
        ? {
            d: `M ${f2x1} ${midY} L ${f2x2} ${midY}`,
            x1: f2x1,
            y1: midY,
            x2: f2x2,
            y2: midY,
          }
        : null;

    // Curved Exit Arrow: Card 3 right → curves 90° down → top-right of EXIT GATE box
    const exStartX = c3.right + 2;
    const exCornerX = Math.min(ex.right - 22, Math.max(c3.right + 32, ex.right - 34));
    const exEndY = ex.top - 8;
    const horizRoom = Math.max(8, exCornerX - exStartX - 4);
    const vertRoom = Math.max(8, (exEndY - midY) * 0.42);
    const rad = Math.min(24, horizRoom, vertRoom);

    const exitCurve =
      exEndY > midY + 24 && exCornerX > exStartX + 12
        ? {
            d: `M ${exStartX} ${midY} L ${exCornerX - rad} ${midY} Q ${exCornerX} ${midY} ${exCornerX} ${midY + rad} L ${exCornerX} ${exEndY}`,
            x1: exStartX,
            y1: midY,
            x2: exCornerX,
            y2: exEndY,
          }
        : null;

    setGeo({
      width: sRect.width,
      height: sRect.height,
      flow1,
      flow2,
      exitCurve,
    });
  };

  useLayoutEffect(() => {
    recomputeConnectors();
    const ro = new ResizeObserver(() => recomputeConnectors());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeConnectors);
    const timer = window.setTimeout(recomputeConnectors, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeConnectors);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeConnectors());
  }, []);

  useLayoutEffect(() => {
    recomputeConnectors();
  }, [showExamTraps]);

  // GSAP MotionPathPlugin continuous glowing packets + subtle hero telemetry animations
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const scopeEl = stageRef.current;
      if (!scopeEl) return;

      const animateOrbAlong = (
        dotSelector: string,
        pathId: string,
        duration: number,
        startProgress: number,
      ) => {
        const pathEl = scopeEl.querySelector<SVGPathElement>(`#${pathId}`);
        const dotEl = scopeEl.querySelector<SVGCircleElement>(dotSelector);
        if (!pathEl || !dotEl) return;

        const dAttr = pathEl.getAttribute('d')?.trim();
        const rect = pathEl.getBoundingClientRect();
        if (!dAttr || (rect.width === 0 && rect.height === 0)) return;

        const tween = gsap.to(dotEl, {
          duration,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(startProgress);
        gsap.to(dotEl, { opacity: 0.96, duration: 0.25, ease: 'power1.out' });
      };

      if (geo.width > 0) {
        if (geo.flow1) animateOrbAlong('.o33-orb-1', 'o33-flow-1', 1.55, 0.12);
        if (geo.flow2) animateOrbAlong('.o33-orb-2', 'o33-flow-2', 1.55, 0.56);
        if (geo.exitCurve) animateOrbAlong('.o33-orb-exit', 'o33-exit-curve', 2.25, 0.24);
      }

      // Subtle HDD platter spin, tunnel flow dashes, and enclave shield pulse
      gsap.to('.o33-hdd-ring', {
        rotation: 360,
        transformOrigin: '40px 34px',
        duration: 9,
        repeat: -1,
        ease: 'none',
      });

      gsap.fromTo(
        '.o33-tunnel-dash',
        { strokeDashoffset: 20 },
        { strokeDashoffset: 0, duration: 1.4, repeat: -1, ease: 'none' },
      );

      gsap.to('.o33-enclave-pulse', {
        scale: 1.04,
        transformOrigin: '46px 38px',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: stageRef, dependencies: [geo, animationsEnabled], revertOnUpdate: true },
  );

  const renderBadges = (
    conceptId: string,
    trapLabel = 'EXAM TRAP',
    forceTrap = false,
    positionClass = '-top-2.5 right-2.5',
  ) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    return (
      <div className={`absolute ${positionClass} flex items-center gap-1 z-30 pointer-events-none`}>
        {mastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
            title="Quiz mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showExamTraps && (concept.isExamTrap || forceTrap) && (
          <span
            className="px-2 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold tracking-[0.02em] flex items-center gap-1 shadow-sm ring-2 ring-white whitespace-nowrap"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
            <span>{trapLabel}</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1320px] mx-auto px-3 sm:px-6 pt-1 pb-8"
    >
      {/* ====================================================================
          DOM-MEASURED STUDIO GRADIENT CONNECTOR OVERLAY (Desktop lg+)
         ==================================================================== */}
      {geo.width > 0 && (
        <svg
          width={geo.width}
          height={geo.height}
          viewBox={`0 0 ${geo.width} ${geo.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-20 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {geo.flow1 && (
              <linearGradient
                id="o33GradFlow1"
                gradientUnits="userSpaceOnUse"
                x1={geo.flow1.x1}
                y1={geo.flow1.y1}
                x2={geo.flow1.x2}
                y2={geo.flow1.y2}
              >
                <stop offset="0%" stopColor="#0E8A86" />
                <stop offset="55%" stopColor="#7C9468" />
                <stop offset="100%" stopColor="#DF6B27" />
              </linearGradient>
            )}
            {geo.flow2 && (
              <linearGradient
                id="o33GradFlow2"
                gradientUnits="userSpaceOnUse"
                x1={geo.flow2.x1}
                y1={geo.flow2.y1}
                x2={geo.flow2.x2}
                y2={geo.flow2.y2}
              >
                <stop offset="0%" stopColor="#DF6B27" />
                <stop offset="52%" stopColor="#B85662" />
                <stop offset="100%" stopColor="#7D3FA0" />
              </linearGradient>
            )}
            {geo.exitCurve && (
              <linearGradient
                id="o33GradExit"
                gradientUnits="userSpaceOnUse"
                x1={geo.exitCurve.x1}
                y1={geo.exitCurve.y1}
                x2={geo.exitCurve.x2}
                y2={geo.exitCurve.y2}
              >
                <stop offset="0%" stopColor="#7D3FA0" />
                <stop offset="48%" stopColor="#74639A" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
            )}

            <marker
              id="o33HeadOrange"
              markerUnits="userSpaceOnUse"
              viewBox="0 0 22 22"
              refX="14"
              refY="11"
              markerWidth="22"
              markerHeight="22"
              orient="auto"
            >
              <path d="M 2 2 L 20 11 L 2 20 Z" fill="#DF6B27" />
            </marker>
            <marker
              id="o33HeadPurple"
              markerUnits="userSpaceOnUse"
              viewBox="0 0 22 22"
              refX="14"
              refY="11"
              markerWidth="22"
              markerHeight="22"
              orient="auto"
            >
              <path d="M 2 2 L 20 11 L 2 20 Z" fill="#7D3FA0" />
            </marker>
            <marker
              id="o33HeadSlate"
              markerUnits="userSpaceOnUse"
              viewBox="0 0 22 22"
              refX="14"
              refY="11"
              markerWidth="22"
              markerHeight="22"
              orient="auto"
            >
              <path d="M 2 2 L 20 11 L 2 20 Z" fill="#64748B" />
            </marker>

            <filter id="o33OrbGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Arrow 1: Data at Rest → Data in Transit */}
          {geo.flow1 && (
            <g>
              <path
                d={geo.flow1.d}
                stroke="#FFFFFF"
                strokeWidth="13"
                fill="none"
                strokeLinecap="butt"
                opacity="0.7"
              />
              <path
                id="o33-flow-1"
                d={geo.flow1.d}
                stroke="url(#o33GradFlow1)"
                strokeWidth="9.5"
                fill="none"
                strokeLinecap="butt"
                markerEnd="url(#o33HeadOrange)"
              />
              {animationsEnabled && (
                <circle
                  className="o33-orb-1"
                  r="4.4"
                  opacity={0}
                  fill="#FDE68A"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  filter="url(#o33OrbGlow)"
                />
              )}
            </g>
          )}

          {/* Arrow 2: Data in Transit → Data in Use */}
          {geo.flow2 && (
            <g>
              <path
                d={geo.flow2.d}
                stroke="#FFFFFF"
                strokeWidth="13"
                fill="none"
                strokeLinecap="butt"
                opacity="0.7"
              />
              <path
                id="o33-flow-2"
                d={geo.flow2.d}
                stroke="url(#o33GradFlow2)"
                strokeWidth="9.5"
                fill="none"
                strokeLinecap="butt"
                markerEnd="url(#o33HeadPurple)"
              />
              {animationsEnabled && (
                <circle
                  className="o33-orb-2"
                  r="4.4"
                  opacity={0}
                  fill="#E9D5FF"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  filter="url(#o33OrbGlow)"
                />
              )}
            </g>
          )}

          {/* Curved Exit Arrow: Card 3 Right Edge → EXIT GATE Top-Right */}
          {geo.exitCurve && (
            <g>
              <path
                d={geo.exitCurve.d}
                stroke="#FFFFFF"
                strokeWidth="13.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                id="o33-exit-curve"
                d={geo.exitCurve.d}
                stroke="url(#o33GradExit)"
                strokeWidth="9.5"
                fill="none"
                strokeLinecap="butt"
                strokeLinejoin="round"
                markerEnd="url(#o33HeadSlate)"
              />
              {animationsEnabled && (
                <circle
                  className="o33-orb-exit"
                  r="4.5"
                  opacity={0}
                  fill="#DDD6FE"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  filter="url(#o33OrbGlow)"
                />
              )}
            </g>
          )}
        </svg>
      )}

      {/* ====================================================================
          1. TOP FULL-WIDTH BLUE STUDIO BANNER — DATA CLASSIFICATION & ROLES
         ==================================================================== */}
      <section className="relative z-10 rounded-[14px] bg-gradient-to-r from-[#1C5CAE] via-[#1E64B5] to-[#236BC0] px-3.5 py-2.5 shadow-[0_8px_22px_rgba(30,100,181,0.18)] border border-[#1A56A2]">
        {renderBadges('33-classification-types', 'NON-HUMAN DATA TRAP')}

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5 lg:gap-0">
          {/* Left Dark-Navy Pill Header */}
          <div className="shrink-0 rounded-[9px] bg-[#13253D] px-4 py-2 text-white shadow-inner flex items-center justify-center lg:mr-3">
            <span className="text-[12.5px] font-extrabold uppercase tracking-[0.05em] whitespace-nowrap">
              DATA CLASSIFICATION &amp; ROLES
            </span>
          </div>

          {/* 3 Inline Illustrated Segments Matching 3.3 .jpg 1:1 */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 items-center divide-y sm:divide-y-0 sm:divide-x divide-white/25">
            {[
              {
                label: 'PII, PHI, PCI, IP',
                hint: 'Regulated & Non-Human Data',
                Icon: BannerDocShieldIcon,
                step: 0,
              },
              {
                label: 'Public → Critical',
                hint: '5-Tier Sensitivity Pyramid',
                Icon: BannerPyramidIcon,
                step: 2,
              },
              {
                label: 'Owner vs. Custodian',
                hint: 'Governance vs. Daily ACLs',
                Icon: BannerRolesIcon,
                step: 3,
              },
            ].map((seg) => {
              const IconComp = seg.Icon;
              return (
                <motion.button
                  key={seg.label}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectConcept(byId('33-classification-types'), seg.step)}
                  className="group px-3.5 py-1.5 rounded-[10px] hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <IconComp />
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-bold text-white leading-tight tracking-[0.01em] whitespace-nowrap">
                      {seg.label}
                    </div>
                    <div className="text-[10px] font-medium text-blue-100/85 leading-tight mt-0.5 flex items-center gap-1">
                      <span className="truncate">{seg.hint}</span>
                      <ArrowUpRight className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. CENTERED PILL — 3-STATE DATA JOURNEY FLOWCHART
         ==================================================================== */}
      <div className="relative z-10 flex justify-center mt-4 mb-3.5">
        <div className="inline-flex items-center rounded-[10px] border-[1.8px] border-[#1B2B40] bg-white px-5 py-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
          <span className="text-[13px] font-extrabold uppercase tracking-[0.05em] text-[#111C2D]">
            3-STATE DATA JOURNEY FLOWCHART
          </span>
        </div>
      </div>

      {/* ====================================================================
          3. THREE CONNECTED STUDIO STATE CARDS (Inset right for curved exit arrow)
         ==================================================================== */}
      <div className="relative z-10 lg:pl-6 lg:pr-[74px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-[52px] items-stretch">
          {/* CARD 1: 1. DATA AT REST (TEAL) */}
          <motion.button
            ref={card1Ref}
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('33-data-states'), 0)}
            className="group relative rounded-[14px] border-2 border-[#0E8A86] bg-white shadow-[0_8px_24px_rgba(14,138,134,0.12)] hover:shadow-[0_12px_28px_rgba(14,138,134,0.19)] transition-shadow overflow-visible text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A86]"
          >
            <div className="w-full rounded-t-[11.5px] bg-gradient-to-r from-[#0B7D79] via-[#0E8A86] to-[#119792] px-4 py-2.5 text-center">
              <span className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-white">
                1. DATA AT REST
              </span>
            </div>

            <div className="p-4 pt-3.5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white via-white to-[#F2FBFA] rounded-b-[12px]">
              <div className="flex items-center justify-center py-1">
                <DataAtRestHero />
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-teal-100/90">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12.5px] font-extrabold text-[#111C2D]">Controls</span>
                  <span className="text-[9.5px] font-bold text-[#0E8A86] opacity-75 group-hover:opacity-100 inline-flex items-center gap-0.5 transition-opacity">
                    <span>Stored Media</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
                <ul className="space-y-1 text-[12.5px] font-medium text-[#1E293B] leading-snug">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>AES / FDE Encryption</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>Segmentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>Retention Policies</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.button>

          {/* Mobile flow cue */}
          <div className="flex lg:hidden justify-center -my-2 text-[#DF6B27]" aria-hidden="true">
            <ChevronDown className="w-5 h-5" />
          </div>

          {/* CARD 2: 2. DATA IN TRANSIT (ORANGE) */}
          <motion.button
            ref={card2Ref}
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('33-data-states'), 1)}
            className="group relative rounded-[14px] border-2 border-[#DF6B27] bg-white shadow-[0_8px_24px_rgba(223,107,39,0.12)] hover:shadow-[0_12px_28px_rgba(223,107,39,0.20)] transition-shadow overflow-visible text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF6B27]"
          >
            <div className="w-full rounded-t-[11.5px] bg-gradient-to-r from-[#D55F1E] via-[#DF6B27] to-[#EA7831] px-4 py-2.5 text-center">
              <span className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-white">
                2. DATA IN TRANSIT
              </span>
            </div>

            <div className="p-4 pt-3.5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white via-white to-[#FFF8F2] rounded-b-[12px]">
              <div className="flex items-center justify-center py-1">
                <DataInTransitHero />
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-orange-100/90">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12.5px] font-extrabold text-[#111C2D]">Controls</span>
                  <span className="text-[9.5px] font-bold text-[#C2410C] opacity-75 group-hover:opacity-100 inline-flex items-center gap-0.5 transition-opacity">
                    <span>In Motion</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
                <ul className="space-y-1 text-[12.5px] font-medium text-[#1E293B] leading-snug">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>TLS, IPsec, SSH</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>DLP (Blocking Email, Web, USB Exfiltration)</span>
                  </li>
                  {showExamTraps && (
                    <li className="flex items-start gap-2 text-[#B45309] font-semibold text-[11.5px]">
                      <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-500" />
                      <span>NFC Tokenization also protects Data in Transit!</span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </motion.button>

          {/* Mobile flow cue */}
          <div className="flex lg:hidden justify-center -my-2 text-[#7D3FA0]" aria-hidden="true">
            <ChevronDown className="w-5 h-5" />
          </div>

          {/* CARD 3: 3. DATA IN USE (PURPLE) */}
          <motion.button
            ref={card3Ref}
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('33-data-states'), 2)}
            className="group relative rounded-[14px] border-2 border-[#7D3FA0] bg-white shadow-[0_8px_24px_rgba(125,63,160,0.12)] hover:shadow-[0_12px_28px_rgba(125,63,160,0.20)] transition-shadow overflow-visible text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0]"
          >
            {renderBadges('33-data-states', 'RAM PLAINTEXT TRAP')}

            <div className="w-full rounded-t-[11.5px] bg-gradient-to-r from-[#6E3491] via-[#7D3FA0] to-[#8C4CB0] px-4 py-2.5 text-center">
              <span className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-white">
                3. DATA IN USE
              </span>
            </div>

            <div className="p-4 pt-3.5 flex-1 flex flex-col justify-between bg-gradient-to-b from-white via-white to-[#F9F4FC] rounded-b-[12px]">
              <div className="flex items-center justify-center py-1">
                <DataInUseHero />
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-purple-100/90">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12.5px] font-extrabold text-[#111C2D]">Controls</span>
                  <span className="text-[9.5px] font-bold text-[#7D3FA0] opacity-75 group-hover:opacity-100 inline-flex items-center gap-0.5 transition-opacity">
                    <span>CPU &amp; RAM</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
                <ul className="space-y-1 text-[12.5px] font-medium text-[#1E293B] leading-snug">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>Secure Enclaves</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>Homomorphic Encryption</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111C2D] mt-[6px] shrink-0" />
                    <span>Masking &amp; Tokenization</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Mobile vertical exit cue */}
      <div className="flex lg:hidden justify-center my-2 text-slate-500" aria-hidden="true">
        <ChevronDown className="w-5 h-5" />
      </div>

      {/* ====================================================================
          4. BOTTOM-RIGHT EXIT GATE BOX (Aligned right under Card 3 + curved arrow)
         ==================================================================== */}
      <div className="relative z-10 mt-5 lg:mt-8">
        <div
          ref={exitGateRef}
          className="relative lg:ml-auto lg:w-[50%] rounded-[14px] border-2 border-[#1B2B40] bg-white/95 px-3.5 pt-6 pb-3.5 shadow-[0_8px_22px_rgba(15,23,42,0.08)]"
        >
          {/* Straddling Dark-Navy EXIT GATE Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-[8px] bg-[#18293D] text-white px-4 py-1 text-[12px] font-extrabold uppercase tracking-[0.07em] shadow-sm whitespace-nowrap">
            EXIT GATE
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Left Box: Data Sovereignty (Ongoing Jurisdiction TRAP!) */}
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('33-sovereignty-geo'), 0)}
              className={`group relative rounded-[11px] border-[1.7px] ${
                showExamTraps
                  ? 'border-amber-400 bg-amber-50/35 hover:border-amber-500'
                  : 'border-[#1B2B40]/75 bg-white hover:border-[#1E64B5]'
              } px-3 py-3 text-center shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E64B5]`}
            >
              {renderBadges('33-sovereignty-geo', 'TRAP: ONGOING JURISDICTION', true, '-top-2.5 left-2.5')}
              <SovereigntyGlobeIcon />
              <div className="text-[13px] font-extrabold text-[#111C2D] leading-tight group-hover:text-[#1E64B5] transition-colors">
                Data Sovereignty
              </div>
              <div className="text-[10px] font-semibold text-[#475569] leading-tight">
                {showExamTraps
                  ? 'Ongoing EU GDPR · Geolocation · Geofencing (Not Disposal!)'
                  : 'GDPR Residency · Geolocation · Geofencing'}
              </div>
            </motion.button>

            {/* Right Box: Secure Disposal & Obfuscation */}
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('33-hashing-token-mask'), 0)}
              className="group relative rounded-[11px] border-[1.7px] border-[#1B2B40]/75 hover:border-[#7D3FA0] bg-white px-3 py-3 text-center shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0]"
            >
              {renderBadges('33-hashing-token-mask', 'ZERO-CRYPTO TOKEN TRAP', false, '-top-2.5 left-2.5')}
              <SecureDisposalIcon />
              <div className="text-[13px] font-extrabold text-[#111C2D] leading-tight group-hover:text-[#7D3FA0] transition-colors">
                Secure Disposal &amp; Obfuscation
              </div>
              <div className="text-[10px] font-semibold text-[#475569] leading-tight space-y-0.5">
                <div>Wiping · Crypto-Erasure · Shredding</div>
                <div className="text-[#6B3FA0] font-bold">Hashing · Tokenization · Masking</div>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

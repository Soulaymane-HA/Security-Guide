import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_2_4 } from '../../../data/objectives/domain2/obj_2_4';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_2_4.concepts.find((c) => c.id === id) ?? OBJ_2_4.concepts[0];

/* ============================================================================
   CUSTOM STUDIO DUOTONE SVG ICONS (1:1 WITH 2.4-Indicators-of-Malicious-Activity.jpg)
   ============================================================================ */

const AttackTagIcon: React.FC = () => (
  <span
    className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-[5px] bg-[#E2E8F0]/90 text-[#64748B]"
    aria-hidden="true"
  >
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none">
      <path
        d="M3.5 5.2C3.5 4.26 4.26 3.5 5.2 3.5H9.3C9.75 3.5 10.18 3.68 10.5 4L16.1 9.6C16.76 10.26 16.76 11.34 16.1 12L12 16.1C11.34 16.76 10.26 16.76 9.6 16.1L4 10.5C3.68 10.18 3.5 9.75 3.5 9.3V5.2Z"
        fill="#64748B"
      />
      <circle cx="7" cy="7" r="1.2" fill="#F8FAFC" />
    </svg>
  </span>
);

const MalwareBugIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-[26px] w-[26px] shrink-0" fill="none" aria-hidden="true">
    {/* Antennae */}
    <path d="M11 7.2L8.8 4.2M17 7.2L19.2 4.2" stroke="#1E64B5" strokeWidth="1.9" strokeLinecap="round" />
    {/* Head */}
    <path d="M10.5 10.2C10.5 8.1 12.1 6.7 14 6.7C15.9 6.7 17.5 8.1 17.5 10.2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.9" />
    {/* Shell */}
    <rect x="8.5" y="10" width="11" height="12.5" rx="5.5" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.9" />
    <path d="M14 10.5V22.2M8.8 14.5H19.2" stroke="#1E64B5" strokeWidth="1.7" strokeLinecap="round" />
    {/* 6 Legs */}
    <path
      d="M8.5 12.2L5 10.5M8.2 16H4.4M8.8 19.6L5.4 21.5M19.5 12.2L23 10.5M19.8 16H23.6M19.2 19.6L22.6 21.5"
      stroke="#1E64B5"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const NetworkAntennaIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-[26px] w-[26px] shrink-0" fill="none" aria-hidden="true">
    {/* Outer signal waves */}
    <path d="M6.4 7.5C3.9 10.2 3.9 14.6 6.4 17.3" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M21.6 7.5C24.1 10.2 24.1 14.6 21.6 17.3" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    {/* Inner signal waves */}
    <path d="M9.4 9.7C7.9 11.2 7.9 13.6 9.4 15.1" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18.6 9.7C20.1 11.2 20.1 13.6 18.6 15.1" stroke="#0E8A86" strokeWidth="1.8" strokeLinecap="round" />
    {/* Emitter node + mast */}
    <circle cx="14" cy="12.4" r="2.4" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.9" />
    <path d="M14 14.8V23.2M10.4 23.2H17.6M11.6 23.2L14 17.6L16.4 23.2" stroke="#0E8A86" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AppWindowIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-[26px] w-[26px] shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="5.5" width="20" height="17" rx="3" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="1.9" />
    <path d="M4 10.5H24" stroke="#DF6B27" strokeWidth="1.8" />
    <circle cx="7.4" cy="8" r="0.95" fill="#DF6B27" />
    <circle cx="10.2" cy="8" r="0.95" fill="#DF6B27" />
    <circle cx="13" cy="8" r="0.95" fill="#DF6B27" />
    {/* Key / credential lock glyph inside window */}
    <rect x="7.5" y="13.8" width="6.2" height="5.2" rx="1.2" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.5" />
    <path d="M16.2 15H20.6M16.2 17.8H19.4" stroke="#DF6B27" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const IoCGlobeIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="h-[42px] w-[42px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="21" cy="21" r="19" fill="#F3E8FC" />
    <circle cx="21" cy="21" r="13.5" fill="#E5CEF8" stroke="#6E3296" strokeWidth="1.8" />
    <ellipse cx="21" cy="21" rx="6.2" ry="13.5" stroke="#6E3296" strokeWidth="1.6" />
    <path d="M7.8 21H34.2M9.5 14.8H32.5M9.5 27.2H32.5M21 7.5V34.5" stroke="#6E3296" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const IoCGaugeIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="h-[42px] w-[42px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="21" cy="21" r="19" fill="#F3E8FC" />
    <path
      d="M10.2 26.8A12.4 12.4 0 1 1 31.8 26.8"
      fill="#E5CEF8"
      stroke="#6E3296"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Gauge ticks */}
    <path
      d="M21 10.6V13.2M13.6 14.1L15.4 15.9M28.4 14.1L26.6 15.9M10.8 21.5H13.3M31.2 21.5H28.7"
      stroke="#6E3296"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Needle */}
    <path d="M21 24.4L27.5 16.5" stroke="#6E3296" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="21" cy="24.4" r="2.4" fill="#6E3296" />
  </svg>
);

const IoCMagnifierIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="h-[42px] w-[42px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="21" cy="21" r="19" fill="#F3E8FC" />
    <circle cx="19" cy="19" r="9.2" fill="#E5CEF8" stroke="#6E3296" strokeWidth="2" />
    <path d="M14.8 15.5C16.2 13.9 18.4 13.4 20.5 14" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M25.8 25.8L32.4 32.4" stroke="#6E3296" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const IoCShieldBanIcon: React.FC = () => (
  <svg viewBox="0 0 42 42" className="h-[42px] w-[42px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="21" cy="21" r="19" fill="#F3E8FC" />
    <path
      d="M21 8.5L31.5 12.6V20.5C31.5 27.1 26.8 31.8 21 34C15.2 31.8 10.5 27.1 10.5 20.5V12.6L21 8.5Z"
      fill="#E5CEF8"
      stroke="#6E3296"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <circle cx="21" cy="21.2" r="5.6" fill="#FFFFFF" stroke="#6E3296" strokeWidth="1.8" />
    <path d="M17.2 17.4L24.8 25" stroke="#6E3296" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   DATA CONFIG (EXACT 1:1 CONTENT + SY0-701 DEEP-DIVE CONCEPT MAPPINGS)
   ============================================================================ */

interface AttackChip {
  label: string;
  conceptId: string;
  stepIndex: number;
  isTrapChip?: boolean;
  trapOnly?: boolean;
}

interface AttackCategoryCard {
  key: 'malware' | 'network' | 'app';
  title: string;
  mainId: string;
  colorHex: string;
  titleColorHex: string;
  hoverRing: string;
  trapTooltip?: string;
  Icon: React.FC;
  chips: AttackChip[];
}

const ATTACK_CATEGORIES: AttackCategoryCard[] = [
  {
    key: 'malware',
    title: 'Malware',
    mainId: '2.4-malware-fileless',
    colorHex: '#1E64B5',
    titleColorHex: '#1E5DA8',
    hoverRing: 'hover:ring-[#1E64B5]/20',
    Icon: MalwareBugIcon,
    chips: [
      { label: 'Ransomware', conceptId: '2.4-malware-fileless', stepIndex: 3 },
      { label: 'Trojans', conceptId: '2.4-malware-fileless', stepIndex: 2 },
      { label: 'Worms', conceptId: '2.4-malware-fileless', stepIndex: 0 },
      { label: 'Rootkits', conceptId: '2.4-malware-fileless', stepIndex: 3 },
      { label: 'Logic Bombs', conceptId: '2.4-malware-fileless', stepIndex: 3 },
      { label: 'Spyware', conceptId: '2.4-malware-fileless', stepIndex: 2 },
      { label: 'Fileless (RAM)', conceptId: '2.4-malware-fileless', stepIndex: 1, trapOnly: true },
    ],
  },
  {
    key: 'network',
    title: 'Network & Physical',
    mainId: '2.4-network-ddos-onpath',
    colorHex: '#0E8A86',
    titleColorHex: '#0C7D79',
    hoverRing: 'hover:ring-[#0E8A86]/20',
    trapTooltip: '2.4 Exam Trap: Wireless Deauth & RF Jamming replace Evil Twin in Messer 2.4',
    Icon: NetworkAntennaIcon,
    chips: [
      { label: 'DDoS', conceptId: '2.4-network-ddos-onpath', stepIndex: 0 },
      { label: 'On-Path (MitM)', conceptId: '2.4-network-ddos-onpath', stepIndex: 2 },
      { label: 'DNS Poisoning', conceptId: '2.4-network-ddos-onpath', stepIndex: 1 },
      { label: 'Evil Twin Wi-Fi', conceptId: '2.4-wireless-physical-env', stepIndex: 0, isTrapChip: true },
      { label: 'Deauth / RF Jamming', conceptId: '2.4-wireless-physical-env', stepIndex: 1, isTrapChip: true, trapOnly: true },
      { label: 'RFID Cloning', conceptId: '2.4-wireless-physical-env', stepIndex: 3 },
    ],
  },
  {
    key: 'app',
    title: 'App, Password & Crypto',
    mainId: '2.4-app-password-crypto',
    colorHex: '#DF6B27',
    titleColorHex: '#D15D1B',
    hoverRing: 'hover:ring-[#DF6B27]/20',
    Icon: AppWindowIcon,
    chips: [
      { label: 'Injection', conceptId: '2.4-app-password-crypto', stepIndex: 1 },
      { label: 'Privilege Escalation', conceptId: '2.4-app-password-crypto', stepIndex: 1 },
      { label: 'Replay', conceptId: '2.4-app-password-crypto', stepIndex: 0 },
      { label: 'Password Spraying', conceptId: '2.4-app-password-crypto', stepIndex: 0 },
      { label: 'Downgrade/Collision', conceptId: '2.4-app-password-crypto', stepIndex: 2 },
    ],
  },
];

interface IoCCardSpec {
  key: 'account' | 'resource' | 'logging' | 'access';
  title: string;
  detail: string;
  stepIndex: number;
  Icon: React.FC;
}

const IOC_CARDS: IoCCardSpec[] = [
  {
    key: 'account',
    title: 'Account Anomalies',
    detail: 'Impossible travel, lockouts, concurrent sessions',
    stepIndex: 0,
    Icon: IoCGlobeIcon,
  },
  {
    key: 'resource',
    title: 'Resource Spikes',
    detail: 'Abnormal CPU, memory, or network traffic',
    stepIndex: 1,
    Icon: IoCGaugeIcon,
  },
  {
    key: 'logging',
    title: 'Logging Red Flags',
    detail: 'Missing logs, cleared trails, out-of-cycle entries',
    stepIndex: 2,
    Icon: IoCMagnifierIcon,
  },
  {
    key: 'access',
    title: 'Access Issues',
    detail: 'Unexpectedly blocked content & unavailable resources',
    stepIndex: 3,
    Icon: IoCShieldBanIcon,
  },
];

interface WireSpec {
  id: string;
  d: string;
  stroke: string;
  glow: string;
  marker: string;
  duration: number;
  offset: number;
  sourceKey: AttackCategoryCard['key'];
  targetKey: IoCCardSpec['key'];
}

interface AnchorDot {
  key: string;
  cx: number;
  cy: number;
  color: string;
}

interface MeasuredStage {
  width: number;
  height: number;
  wires: WireSpec[];
  anchors: AnchorDot[];
  badgePos: { x: number; y: number } | null;
}

/* ============================================================================
   MAIN COMPONENT
   ============================================================================ */

export const Objective24VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const malwareCardRef = useRef<HTMLElement>(null);
  const networkCardRef = useRef<HTMLElement>(null);
  const appCardRef = useRef<HTMLElement>(null);
  const iocContainerRef = useRef<HTMLElement>(null);
  const iocCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [hoveredSource, setHoveredSource] = useState<AttackCategoryCard['key'] | null>(null);
  const [hoveredTarget, setHoveredTarget] = useState<IoCCardSpec['key'] | null>(null);

  const [measured, setMeasured] = useState<MeasuredStage>({
    width: 0,
    height: 0,
    wires: [],
    anchors: [],
    badgePos: null,
  });

  // Dynamically measure exact DOM card edges for pixel-accurate crossing bezier connectors
  const recomputeGeometry = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setMeasured({ width: 0, height: 0, wires: [], anchors: [], badgePos: null });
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
      };
    };

    const mal = rel(malwareCardRef.current);
    const net = rel(networkCardRef.current);
    const app = rel(appCardRef.current);
    const iocBox = rel(iocContainerRef.current);
    const ioc0 = rel(iocCardRefs.current[0]);
    const ioc1 = rel(iocCardRefs.current[1]);
    const ioc2 = rel(iocCardRefs.current[2]);
    const ioc3 = rel(iocCardRefs.current[3]);

    if (!mal || !net || !app || !iocBox || !ioc0 || !ioc1 || !ioc2 || !ioc3) return;

    const sx = mal.right - 1;
    const tx = iocBox.left - 3;
    const dx = Math.max(80, tx - sx);

    // Smooth lead-out -> cubic S-bend -> lead-in matching 2.4-Indicators-of-Malicious-Activity.jpg
    const makeCrossingBezier = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      leadOutFrac: number,
      leadInFrac: number,
    ) => {
      const span = x2 - x1;
      const lx1 = x1 + span * leadOutFrac;
      const lx2 = x2 - span * leadInFrac;
      const midSpan = lx2 - lx1;
      const c1x = lx1 + midSpan * 0.42;
      const c2x = lx2 - midSpan * 0.42;
      return `M ${x1} ${y1} L ${lx1} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${lx2} ${y2} L ${x2} ${y2}`;
    };

    const wires: WireSpec[] = [
      // Blue: Malware -> Resource Spikes (IoC #2)
      {
        id: 'o24-beam-blue',
        d: makeCrossingBezier(sx, mal.cy, tx, ioc1.cy, 0.25, 0.22),
        stroke: '#1E64B5',
        glow: '#60A5FA',
        marker: 'o24ArrowBlue',
        duration: 2.5,
        offset: 0.08,
        sourceKey: 'malware',
        targetKey: 'resource',
      },
      // Teal-Up (blends teal -> blue like the JPG): Network & Physical -> Account Anomalies (IoC #1)
      {
        id: 'o24-beam-teal-up',
        d: makeCrossingBezier(net.right - 1, net.cy, tx, ioc0.cy, 0.25, 0.22),
        stroke: 'url(#o24TealToBlue)',
        glow: '#38BDF8',
        marker: 'o24ArrowBlue',
        duration: 2.75,
        offset: 0.34,
        sourceKey: 'network',
        targetKey: 'account',
      },
      // Teal-Down: Network & Physical -> Access Issues (IoC #4)
      {
        id: 'o24-beam-teal-down',
        d: makeCrossingBezier(net.right - 1, net.cy, tx, ioc3.cy, 0.25, 0.22),
        stroke: '#0E8A86',
        glow: '#2DD4BF',
        marker: 'o24ArrowTeal',
        duration: 2.85,
        offset: 0.66,
        sourceKey: 'network',
        targetKey: 'access',
      },
      // Orange: App, Password & Crypto -> Logging Red Flags (IoC #3)
      {
        id: 'o24-beam-orange',
        d: makeCrossingBezier(app.right - 1, app.cy, tx, ioc2.cy, 0.25, 0.22),
        stroke: '#DF6B27',
        glow: '#FDBA74',
        marker: 'o24ArrowOrange',
        duration: 2.4,
        offset: 0.5,
        sourceKey: 'app',
        targetKey: 'logging',
      },
    ];

    const anchors: AnchorDot[] = [
      { key: 'malware', cx: mal.right - 1, cy: mal.cy, color: '#1E64B5' },
      { key: 'network', cx: net.right - 1, cy: net.cy, color: '#0E8A86' },
      { key: 'app', cx: app.right - 1, cy: app.cy, color: '#DF6B27' },
    ];

    // Place the crisp white "Correlate Activity to Clues" badge cleanly inside the middle pocket
    const badgePos = {
      x: sx + dx * 0.64,
      y: (ioc1.cy + ioc2.cy) / 2,
    };

    setMeasured({
      width: sRect.width,
      height: sRect.height,
      wires,
      anchors,
      badgePos,
    });
  };

  useLayoutEffect(() => {
    recomputeGeometry();
    const ro = new ResizeObserver(() => recomputeGeometry());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeGeometry);
    const timer = window.setTimeout(recomputeGeometry, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeGeometry);
      window.clearTimeout(timer);
    };
  }, [showExamTraps]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeGeometry());
  }, []);

  // GSAP MotionPathPlugin packet animation + subtle radar sweep
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      // Animate glowing packets along verified, visible measured SVG paths (zero stray (0,0) orbs)
      measured.wires.forEach((wire, idx) => {
        const pathEl = root.querySelector<SVGPathElement>(`#${wire.id}`);
        const dotEl = root.querySelector<SVGCircleElement>(`.o24-packet-${idx}`);
        if (!pathEl || !dotEl) return;

        const dAttr = pathEl.getAttribute('d');
        const rect = pathEl.getBoundingClientRect();
        if (!dAttr || (rect.width === 0 && rect.height === 0)) return;

        const tween = gsap.to(dotEl, {
          duration: wire.duration,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(wire.offset);
        gsap.set(dotEl, { opacity: 1 });
      });

      // Subtle purple radar wedge rotation in top-right of IoCs container
      const sweepEl = root.querySelector('.o24-radar-sweep');
      if (sweepEl) {
        gsap.to(sweepEl, {
          rotation: 360,
          duration: 10,
          repeat: -1,
          ease: 'none',
          svgOrigin: '105 42',
        });
      }
    },
    { scope: stageRef, dependencies: [measured, animationsEnabled], revertOnUpdate: true },
  );

  const isWireHighlighted = (wire: WireSpec) => {
    if (!hoveredSource && !hoveredTarget) return true;
    return wire.sourceKey === hoveredSource || wire.targetKey === hoveredTarget;
  };

  const iocMastered = masteredIds.includes('2.4-ioc-correlation');

  const getCardRef = (key: AttackCategoryCard['key']) => {
    if (key === 'malware') return malwareCardRef;
    if (key === 'network') return networkCardRef;
    return appCardRef;
  };

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-[1360px] px-3 pt-1 pb-6 sm:px-6">
      {/* ====================================================================
          DOM-MEASURED CROSSING CUBIC BEZIER SVG OVERLAY (DESKTOP >= 1024px)
         ==================================================================== */}
      {measured.width > 0 && measured.wires.length > 0 && (
        <svg
          width={measured.width}
          height={measured.height}
          viewBox={`0 0 ${measured.width} ${measured.height}`}
          className="pointer-events-none absolute inset-0 z-20 hidden overflow-visible lg:block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="o24TealToBlue" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0E8A86" />
              <stop offset="52%" stopColor="#14779C" />
              <stop offset="100%" stopColor="#1E64B5" />
            </linearGradient>
            <marker
              id="o24ArrowBlue"
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 8.8 5 L 0 8.8 z" fill="#1E64B5" />
            </marker>
            <marker
              id="o24ArrowTeal"
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 8.8 5 L 0 8.8 z" fill="#0E8A86" />
            </marker>
            <marker
              id="o24ArrowOrange"
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto"
            >
              <path d="M 0 1.2 L 8.8 5 L 0 8.8 z" fill="#DF6B27" />
            </marker>
            <filter id="o24PacketGlow" x="-90%" y="-90%" width="280%" height="280%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Crossing Cubic Bezier Wires */}
          {measured.wires.map((wire, idx) => {
            const active = isWireHighlighted(wire);
            return (
              <g
                key={wire.id}
                style={{
                  opacity: active ? 1 : 0.25,
                  transition: 'opacity 180ms ease',
                }}
              >
                {/* Crisp white halo for clean wire crossings */}
                <path
                  d={wire.d}
                  stroke="#F3F7FB"
                  strokeWidth="6.2"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.92"
                />
                <path
                  id={wire.id}
                  d={wire.d}
                  stroke={wire.stroke}
                  strokeWidth={hoveredSource || hoveredTarget ? '3.1' : '2.6'}
                  fill="none"
                  strokeLinecap="round"
                  markerEnd={`url(#${wire.marker})`}
                />
                {animationsEnabled && (
                  <circle
                    className={`o24-packet-${idx}`}
                    r="4.3"
                    opacity={0}
                    fill={wire.glow}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    filter="url(#o24PacketGlow)"
                  />
                )}
              </g>
            );
          })}

          {/* Terminal Anchor Dots straddling right borders of the 3 Attack Category Cards */}
          {measured.anchors.map((dot) => (
            <circle
              key={dot.key}
              cx={dot.cx}
              cy={dot.cy}
              r="5.2"
              fill={dot.color}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
          ))}
        </svg>
      )}

      {/* Centered White Correlation Badge (Desktop pixel-positioned in the open center pocket) */}
      {measured.badgePos && (
        <button
          type="button"
          onClick={() => onSelectConcept(byId('2.4-ioc-correlation'), 0)}
          style={{
            left: `${measured.badgePos.x}px`,
            top: `${measured.badgePos.y}px`,
          }}
          className="absolute z-30 hidden -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-[11px] border border-[#CBD5E1] bg-white/95 px-3.5 py-2.5 text-center shadow-[0_6px_18px_rgba(17,28,45,0.11)] backdrop-blur-xs transition-all hover:scale-[1.04] hover:border-[#7D3FA0] hover:shadow-[0_8px_22px_rgba(125,63,160,0.18)] lg:block"
          title="Open Attack-to-IoC Behavioral Correlation Deep Dive"
        >
          <span className="block text-[12px] font-semibold leading-[1.3] text-[#1E293B]">
            Correlate
            <br />
            Activity
            <br />
            to Clues
          </span>
        </button>
      )}

      {/* ====================================================================
          3-ZONE STAGE LAYOUT (LEFT 38.5% · CENTER 22% · RIGHT 39.5%)
         ==================================================================== */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[38.5%_22%_39.5%] lg:gap-0">
        {/* ================================================================
            LEFT COLUMN — ATTACK CATEGORIES (3 STACKED WHITE STUDIO CARDS)
           ================================================================ */}
        <div className="flex flex-col justify-between gap-3.5">
          <div className="flex items-center gap-2 pl-0.5">
            <h2 className="text-[14px] font-black uppercase tracking-[0.06em] text-[#111C2D]">
              ATTACK CATEGORIES
            </h2>
            <AttackTagIcon />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3.5">
            {ATTACK_CATEGORIES.map((cat) => {
              const Icon = cat.Icon;
              const isCardMastered =
                masteredIds.includes(cat.mainId) ||
                (cat.key === 'network' && masteredIds.includes('2.4-wireless-physical-env'));
              const showTrap = showExamTraps && Boolean(cat.trapTooltip);
              const visibleChips = cat.chips.filter((chip) => !chip.trapOnly || showExamTraps);

              return (
                <section
                  key={cat.key}
                  ref={getCardRef(cat.key)}
                  onMouseEnter={() => setHoveredSource(cat.key)}
                  onMouseLeave={() => setHoveredSource(null)}
                  className={`relative flex flex-1 flex-col rounded-[14px] border-2 bg-white shadow-[0_5px_18px_rgba(17,28,45,0.07)] ring-0 transition-all hover:shadow-[0_9px_24px_rgba(17,28,45,0.11)] hover:ring-4 ${cat.hoverRing}`}
                  style={{ borderColor: cat.colorHex }}
                >
                  {/* Mastery + Exam Trap Corner Badges */}
                  {(isCardMastered || showTrap) && (
                    <div className="absolute -top-2.5 -right-2 z-30 flex items-center gap-1">
                      {isCardMastered && (
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
                          title="Quiz mastered"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      )}
                      {showTrap && (
                        <span
                          className="flex h-5 items-center gap-0.5 rounded-full bg-[#D97706] px-1.5 text-[9.5px] font-extrabold tracking-wide text-white shadow-sm ring-2 ring-white"
                          title={cat.trapTooltip}
                        >
                          <AlertTriangle className="h-2.5 w-2.5" />
                          <span>TRAP</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Solid Colored Top Cap Bar (1:1 signature detail from 2.4 JPG) */}
                  <div
                    className="h-[10px] w-full shrink-0 rounded-t-[11px]"
                    style={{ backgroundColor: cat.colorHex }}
                  />

                  {/* White Studio Card Interior */}
                  <div className="flex flex-1 flex-col justify-between px-4 pt-2.5 pb-3.5">
                    {/* Clickable Colored Title Row */}
                    <button
                      type="button"
                      onClick={() => onSelectConcept(byId(cat.mainId), 0)}
                      className="group mb-2.5 flex w-full cursor-pointer items-center justify-between text-left focus:outline-none focus-visible:underline"
                    >
                      <div className="flex items-center gap-2">
                        <Icon />
                        <span
                          className="text-[17px] font-extrabold tracking-[-0.01em]"
                          style={{ color: cat.titleColorHex }}
                        >
                          {cat.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        style={{ color: cat.colorHex }}
                      />
                    </button>

                    {/* Crisp Rounded Pill Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {visibleChips.map((chip) => {
                        const highlightTrap = showExamTraps && Boolean(chip.isTrapChip);
                        const isEvilTwinReplacement =
                          showExamTraps && chip.label === 'Evil Twin Wi-Fi';
                        const isCorrectionChip = showExamTraps && Boolean(chip.trapOnly);

                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => onSelectConcept(byId(chip.conceptId), chip.stepIndex)}
                            title={
                              isEvilTwinReplacement
                                ? 'SY0-701 2.4 Exam Trap: Messer 2.4 tests Deauth & RF Jamming (not Evil Twin)'
                                : `Inspect ${chip.label}`
                            }
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-[4px] text-[12px] font-semibold transition-all hover:-translate-y-0.5 hover:shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
                              highlightTrap
                                ? 'border-[#D97706]/70 bg-[#FFFBEB] text-[#92400E] hover:border-[#D97706]'
                                : isCorrectionChip
                                  ? 'border-[#1E64B5]/45 bg-[#EFF6FF] text-[#1E40AF] hover:border-[#1E64B5]'
                                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#1E293B] hover:border-[#94A3B8] hover:bg-white'
                            }`}
                          >
                            <span
                              className="h-[5.5px] w-[5.5px] shrink-0 rounded-full"
                              style={{
                                backgroundColor: highlightTrap ? '#D97706' : cat.colorHex,
                              }}
                            />
                            <span className={isEvilTwinReplacement ? 'decoration-[#D97706]/70 underline decoration-wavy underline-offset-2' : ''}>
                              {chip.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            CENTER CONNECTOR SPACER (Desktop SVG renders across this channel;
            Mobile renders a compact centered Correlation badge)
           ================================================================ */}
        <div className="flex items-center justify-center lg:min-h-[480px]">
          <button
            type="button"
            onClick={() => onSelectConcept(byId('2.4-ioc-correlation'), 0)}
            className="cursor-pointer rounded-[11px] border border-[#CBD5E1] bg-white px-4 py-2 text-center text-[12px] font-bold text-[#1E293B] shadow-sm transition-all hover:border-[#7D3FA0] lg:hidden"
          >
            Correlate Activity to Clues →
          </button>
        </div>

        {/* ================================================================
            RIGHT COLUMN — INDICATORS OF COMPROMISE (IoCs) PURPLE CONTAINER
           ================================================================ */}
        <section
          ref={iocContainerRef}
          className="relative flex flex-col overflow-hidden rounded-[16px] border-2 border-[#7D3FA0] bg-gradient-to-b from-[#F5EEFB] via-[#F6F0FC] to-[#F1E6FA] shadow-[0_8px_26px_rgba(125,63,160,0.13)]"
        >
          {/* Solid Purple Top Cap Bar (matches 2.4 JPG) */}
          <div className="h-[11px] w-full shrink-0 bg-[#7D3FA0]" />

          {/* Subtle Top-Right Concentric Radar Background Motif (1:1 with JPG) */}
          <svg
            viewBox="0 0 150 150"
            className="pointer-events-none absolute top-2 right-0 h-40 w-40 opacity-50"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="o24RadarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#9333EA" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="105" cy="42" r="24" fill="none" stroke="#B794D4" strokeWidth="1.2" />
            <circle cx="105" cy="42" r="44" fill="none" stroke="#B794D4" strokeWidth="1.1" />
            <circle cx="105" cy="42" r="64" fill="none" stroke="#C7A8E0" strokeWidth="1" />
            <circle cx="105" cy="42" r="84" fill="none" stroke="#D5BCE8" strokeWidth="0.9" />
            <line x1="20" y1="42" x2="150" y2="42" stroke="#C7A8E0" strokeWidth="0.9" />
            <line x1="105" y1="0" x2="105" y2="128" stroke="#C7A8E0" strokeWidth="0.9" />
            {/* Radar sweep sector (45° wedge matching 2.4 JPG) */}
            <g className="o24-radar-sweep">
              <path
                d="M 105 42 L 105 -22 A 64 64 0 0 1 150.25 -3.25 Z"
                fill="url(#o24RadarGlow)"
              />
              <line x1="105" y1="42" x2="150.25" y2="-3.25" stroke="#9B6AC2" strokeWidth="1.5" opacity="0.65" />
            </g>
          </svg>

          {/* Header inside Lavender Container */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-4 pb-3">
            <button
              type="button"
              onClick={() => onSelectConcept(byId('2.4-ioc-correlation'), 0)}
              className="group flex cursor-pointer items-center gap-2 text-left focus:outline-none focus-visible:underline"
            >
              <h2 className="text-[19px] font-extrabold tracking-[-0.015em] text-[#3B1954] sm:text-[20px]">
                Indicators of Compromise (IoCs)
              </h2>
              <ArrowUpRight className="h-4 w-4 text-[#7D3FA0] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </button>

            <div className="flex items-center gap-1.5">
              {iocMastered && (
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
                  title="Quiz mastered"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
              )}
              {showExamTraps && (
                <span
                  className="flex h-5 items-center gap-0.5 rounded-full bg-[#D97706] px-1.5 text-[9.5px] font-extrabold tracking-wide text-white shadow-sm ring-2 ring-white"
                  title="SY0-701 Trap: Real SOC triage correlates Many-to-Many IoCs, and blocked content often means malware killing AV/updates"
                >
                  <AlertTriangle className="h-2.5 w-2.5" />
                  <span>TRAP</span>
                </span>
              )}
            </div>
          </div>

          {/* 4 Crisp White Horizontal IoC Cards */}
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 px-4 pb-4">
            {IOC_CARDS.map((ioc, index) => {
              const Icon = ioc.Icon;
              const isRelatedHover =
                hoveredTarget === ioc.key ||
                (hoveredSource !== null &&
                  measured.wires.some(
                    (w) => w.sourceKey === hoveredSource && w.targetKey === ioc.key,
                  ));

              return (
                <button
                  key={ioc.key}
                  ref={(el) => {
                    iocCardRefs.current[index] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setHoveredTarget(ioc.key)}
                  onMouseLeave={() => setHoveredTarget(null)}
                  onClick={() => onSelectConcept(byId('2.4-ioc-correlation'), ioc.stepIndex)}
                  className={`group flex w-full flex-1 cursor-pointer items-center gap-3.5 rounded-[12px] border-[1.75px] bg-white px-4 py-3 text-left shadow-[0_3px_10px_rgba(125,63,160,0.08)] transition-all hover:-translate-y-0.5 hover:border-[#7D3FA0] hover:shadow-[0_7px_18px_rgba(125,63,160,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0] ${
                    isRelatedHover
                      ? 'border-[#7D3FA0] ring-2 ring-[#7D3FA0]/20'
                      : 'border-[#8B52B0]/70'
                  }`}
                >
                  <span className="transition-transform duration-200 group-hover:scale-105">
                    <Icon />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15.5px] font-extrabold leading-snug text-[#111C2D]">
                        {ioc.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7D3FA0] opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="mt-0.5 text-[12.5px] font-medium leading-snug text-[#475569]">
                      {ioc.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

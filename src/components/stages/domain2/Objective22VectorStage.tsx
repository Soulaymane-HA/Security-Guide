import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2, FileCode2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_2_2 } from '../../../data/objectives/domain2/obj_2_2';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_2_2.concepts.find((c) => c.id === id) ?? OBJ_2_2.concepts[0];

/* ============================================================================
   Studio Duotone Header Icons (1:1 with 2.2-Threat-Vectors-and-Attack-Surfaces.jpg)
   ============================================================================ */

const MessageWebHeaderIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    {/* Envelope */}
    <rect x="2.5" y="4.5" width="18" height="13.5" rx="2.4" fill="white" fillOpacity="0.16" stroke="white" strokeWidth="1.8" />
    <path d="M3.5 6.2L11.5 12L19.5 6.2" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* QR Code Badge in Bottom-Right */}
    <rect x="15.5" y="14.5" width="10" height="10" rx="1.8" fill="#1D5FBF" stroke="white" strokeWidth="1.6" />
    <rect x="17.6" y="16.6" width="2.3" height="2.3" rx="0.4" fill="white" />
    <rect x="21.1" y="16.6" width="2.3" height="2.3" rx="0.4" fill="white" />
    <rect x="17.6" y="20.1" width="2.3" height="2.3" rx="0.4" fill="white" />
    <rect x="21.4" y="20.4" width="1.9" height="1.9" rx="0.3" fill="white" fillOpacity="0.9" />
  </svg>
);

const SocialEngHeaderIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    {/* Back Person Silhouette */}
    <circle cx="9.2" cy="8.2" r="2.8" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.6" />
    <path d="M4 18.8C4 15.6 6.2 13.8 9.2 13.8C10.9 13.8 12.2 14.4 13.1 15.4" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    {/* Right Person Head */}
    <circle cx="19.2" cy="7.6" r="2.3" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" />
    {/* Impersonation Theater Mask */}
    <path
      d="M13.2 12.2H23.8V16.8C23.8 20.5 21.3 23.2 18.5 24.2C15.7 23.2 13.2 20.5 13.2 16.8V12.2Z"
      fill="white"
      fillOpacity="0.92"
      stroke="white"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M15.8 16.2C16.2 15.6 17.1 15.6 17.5 16.2" stroke="#0C7D7A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M19.5 16.2C19.9 15.6 20.8 15.6 21.2 16.2" stroke="#0C7D7A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16.2 19.4C17.2 20.8 19.8 20.8 20.8 19.4" stroke="#0C7D7A" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const NetworkSystemHeaderIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    {/* Wi-Fi Arcs */}
    <path d="M4.5 9.8C7.8 6.5 13.2 6.5 16.5 9.8" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M7.2 12.6C9 10.8 12 10.8 13.8 12.6" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="10.5" cy="15.2" r="1.4" fill="white" />
    {/* Connected Network Nodes */}
    <rect x="16.5" y="12.5" width="4.5" height="3.5" rx="0.9" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.5" />
    <path d="M18.75 16V18.5M14.2 18.5H23.3M14.2 18.5V20.5M23.3 18.5V20.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="12" y="20.5" width="4.4" height="3.2" rx="0.8" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.4" />
    <rect x="21.1" y="20.5" width="4.4" height="3.2" rx="0.8" fill="white" fillOpacity="0.22" stroke="white" strokeWidth="1.4" />
  </svg>
);

const SupplyPhysicalHeaderIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    {/* Tilted USB Flash Drive */}
    <g transform="rotate(-42 13 13)">
      <rect x="5" y="8.5" width="12.5" height="8" rx="2" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.7" />
      <rect x="17.5" y="10" width="4.8" height="5" rx="0.8" fill="white" fillOpacity="0.88" stroke="white" strokeWidth="1.3" />
      <line x1="19.3" y1="11.5" x2="20.8" y2="11.5" stroke="#6C3291" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="19.3" y1="13.5" x2="20.8" y2="13.5" stroke="#6C3291" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M8.8 12.5H13.6M11.6 10.9L13.6 12.5L11.6 14.1" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* Supply Chain Nodes */}
    <circle cx="20.5" cy="21.8" r="1.7" fill="white" />
    <circle cx="15.2" cy="23.2" r="1.4" fill="white" fillOpacity="0.85" />
    <circle cx="24.4" cy="18.2" r="1.4" fill="white" fillOpacity="0.85" />
    <path d="M16.5 22.8L19 22.1M21.8 20.7L23.4 19.2" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   Vector Card Configuration (Exact copy & colors from 2.2 .jpg + obj_2_2.ts)
   ============================================================================ */

interface CardBullet {
  label: string;
  stepIndex: number;
}

interface VectorCardSpec {
  key: 'tl' | 'tr' | 'bl' | 'br';
  conceptId: string;
  title: string;
  accentHex: string;
  glowHex: string;
  borderTint: string;
  hoverBg: string;
  headerGradient: string;
  HeaderIcon: React.FC;
  bullets: CardBullet[];
  hasSvgChip?: boolean;
}

const CARD_SPECS: Record<'tl' | 'tr' | 'bl' | 'br', VectorCardSpec> = {
  tl: {
    key: 'tl',
    conceptId: '2.2-message-web-vectors',
    title: 'Message & Web',
    accentHex: '#1E64B5',
    glowHex: '#60A5FA',
    borderTint: 'border-[#1E64B5]/25 hover:border-[#1E64B5]/60',
    hoverBg: 'hover:bg-[#EBF4FF]/85',
    headerGradient: 'from-[#1A5AA8] via-[#1E64B5] to-[#256EC7]',
    HeaderIcon: MessageWebHeaderIcon,
    bullets: [
      { label: 'Phishing emails', stepIndex: 0 },
      { label: 'Smishing / Vishing', stepIndex: 1 },
      { label: 'Quishing (QR codes)', stepIndex: 0 },
      { label: 'Watering holes', stepIndex: 3 },
    ],
    hasSvgChip: true,
  },
  tr: {
    key: 'tr',
    conceptId: '2.2-impersonation-disinfo',
    title: 'Social Engineering',
    accentHex: '#0E8A86',
    glowHex: '#2DD4BF',
    borderTint: 'border-[#0E8A86]/25 hover:border-[#0E8A86]/60',
    hoverBg: 'hover:bg-[#E6F7F5]/85',
    headerGradient: 'from-[#0C7D7A] via-[#0E8A86] to-[#129B96]',
    HeaderIcon: SocialEngHeaderIcon,
    bullets: [
      { label: 'Pretexting', stepIndex: 1 },
      { label: 'Impersonation', stepIndex: 0 },
      { label: 'Urgency / Scarcity', stepIndex: 3 },
      { label: 'Misinformation', stepIndex: 2 },
    ],
  },
  bl: {
    key: 'bl',
    conceptId: '2.2-network-forgotten-surface',
    title: 'Network & System',
    accentHex: '#DF6B27',
    glowHex: '#FDBA74',
    borderTint: 'border-[#DF6B27]/25 hover:border-[#DF6B27]/60',
    hoverBg: 'hover:bg-[#FFF2E4]/85',
    headerGradient: 'from-[#D65D1B] via-[#DF6B27] to-[#EA7A34]',
    HeaderIcon: NetworkSystemHeaderIcon,
    bullets: [
      { label: 'Unsecured Wi-Fi / Bluetooth', stepIndex: 1 },
      { label: 'Exposed services', stepIndex: 2 },
      { label: 'Unpatched apps', stepIndex: 3 },
    ],
  },
  br: {
    key: 'br',
    conceptId: '2.2-supply-chain-physical',
    title: 'Supply Chain & Physical',
    accentHex: '#7D3FA0',
    glowHex: '#C084FC',
    borderTint: 'border-[#7D3FA0]/25 hover:border-[#7D3FA0]/60',
    hoverBg: 'hover:bg-[#F5ECFC]/85',
    headerGradient: 'from-[#6C3291] via-[#7D3FA0] to-[#8E4CB5]',
    HeaderIcon: SupplyPhysicalHeaderIcon,
    bullets: [
      { label: 'Compromised MSPs / vendors', stepIndex: 0 },
      { label: 'Infected USBs', stepIndex: 2 },
      { label: 'Human policy bypasses', stepIndex: 3 },
    ],
  },
};

interface MeasuredArrow {
  id: string;
  key: 'tl' | 'tr' | 'bl' | 'br';
  color: string;
  glow: string;
  shaftPath: string;
  headPoints: string;
  headHaloPoints: string;
}

interface ComputedOverlay {
  width: number;
  height: number;
  arrows: MeasuredArrow[];
}

const PACKET_OFFSETS = [0.06, 0.56];

export const Objective22VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardTLRef = useRef<HTMLElement>(null);
  const cardTRRef = useRef<HTMLElement>(null);
  const cardBLRef = useRef<HTMLElement>(null);
  const cardBRRef = useRef<HTMLElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  const [overlay, setOverlay] = useState<ComputedOverlay>({
    width: 0,
    height: 0,
    arrows: [],
  });

  // Measure DOM rects to draw pixel-exact bold inward-pointing colored arrows into the target bullseye
  const recomputePaths = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setOverlay({ width: 0, height: 0, arrows: [] });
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
        w: r.width,
        h: r.height,
        cx: r.left - sRect.left + r.width / 2,
        cy: r.top - sRect.top + r.height / 2,
      };
    };

    const tl = rel(cardTLRef.current);
    const tr = rel(cardTRRef.current);
    const bl = rel(cardBLRef.current);
    const br = rel(cardBRRef.current);
    const tgt = rel(targetRef.current);

    if (!tl || !tr || !bl || !br || !tgt || tgt.w < 60) return;

    // Outer solid slate ring sits at r=182 in a 400x400 viewBox
    const outerRingRadius = (tgt.w / 2) * (182 / 200);
    const tipStopRadius = outerRingRadius + 4;
    const headLen = 22;
    const headHalfW = 14.5;

    const buildArrow = (
      key: 'tl' | 'tr' | 'bl' | 'br',
      x1: number,
      y1: number,
      color: string,
      glow: string,
    ): MeasuredArrow | null => {
      const dx = tgt.cx - x1;
      const dy = tgt.cy - y1;
      const dist = Math.hypot(dx, dy);
      if (dist <= tipStopRadius + headLen + 10) return null;

      const ux = dx / dist;
      const uy = dy / dist;
      const px = -uy;
      const py = ux;

      const tipX = tgt.cx - ux * tipStopRadius;
      const tipY = tgt.cy - uy * tipStopRadius;
      const baseX = tipX - ux * headLen;
      const baseY = tipY - uy * headLen;

      // Extend shaft 2px inside head base so there is never an anti-aliasing seam
      const shaftEndX = baseX + ux * 2;
      const shaftEndY = baseY + uy * 2;

      const p1x = baseX + px * headHalfW;
      const p1y = baseY + py * headHalfW;
      const p2x = baseX - px * headHalfW;
      const p2y = baseY - py * headHalfW;

      // Slightly larger white halo polygon for crisp separation on the blueprint grid
      const hTipX = tipX + ux * 3.5;
      const hTipY = tipY + uy * 3.5;
      const hBaseX = baseX - ux * 2.5;
      const hBaseY = baseY - uy * 2.5;
      const hp1x = hBaseX + px * (headHalfW + 3.2);
      const hp1y = hBaseY + py * (headHalfW + 3.2);
      const hp2x = hBaseX - px * (headHalfW + 3.2);
      const hp2y = hBaseY - py * (headHalfW + 3.2);

      return {
        id: `o22-beam-${key}`,
        key,
        color,
        glow,
        shaftPath: `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${shaftEndX.toFixed(1)} ${shaftEndY.toFixed(1)}`,
        headPoints: `${tipX.toFixed(1)},${tipY.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`,
        headHaloPoints: `${hTipX.toFixed(1)},${hTipY.toFixed(1)} ${hp1x.toFixed(1)},${hp1y.toFixed(1)} ${hp2x.toFixed(1)},${hp2y.toFixed(1)}`,
      };
    };

    const rawArrows = [
      buildArrow('tl', tl.right - 2, tl.top + tl.h * 0.56, CARD_SPECS.tl.accentHex, CARD_SPECS.tl.glowHex),
      buildArrow('tr', tr.left + 2, tr.top + tr.h * 0.56, CARD_SPECS.tr.accentHex, CARD_SPECS.tr.glowHex),
      buildArrow('bl', bl.right - 2, bl.top + bl.h * 0.44, CARD_SPECS.bl.accentHex, CARD_SPECS.bl.glowHex),
      buildArrow('br', br.left + 2, br.top + br.h * 0.44, CARD_SPECS.br.accentHex, CARD_SPECS.br.glowHex),
    ].filter((a): a is MeasuredArrow => a !== null);

    setOverlay({
      width: sRect.width,
      height: sRect.height,
      arrows: rawArrows,
    });
  }, []);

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
  }, [recomputePaths]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputePaths());
  }, [recomputePaths]);

  // GSAP Reticle + MotionPath Glowing Packet Choreography (ZERO delay, ZERO stray (0,0) orbs)
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const scopeEl = stageRef.current;
      if (!scopeEl) return;

      // 1. Center target crisp rotating reticle + radar sweep + subtle halo pulse
      gsap.to('.o22-outer-ring', {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
        svgOrigin: '200 200',
      });

      gsap.to('.o22-radar-sweep', {
        rotation: 360,
        duration: 7.2,
        repeat: -1,
        ease: 'none',
        svgOrigin: '200 200',
      });

      gsap.to('.o22-target-pulse', {
        scale: 1.028,
        opacity: 0.22,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        svgOrigin: '200 200',
      });

      // 2. DOM-measured inward arrow glowing packets (validated visible path + .progress() stagger)
      overlay.arrows.forEach((arrow, arrowIdx) => {
        const pathEl = scopeEl.querySelector<SVGPathElement>(`#${arrow.id}`);
        if (!pathEl) return;

        const dAttr = pathEl.getAttribute('d');
        if (!dAttr || dAttr.trim().length === 0) return;

        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const bbox = pathEl.getBBox();
        if (bbox.width === 0 && bbox.height === 0) return;

        PACKET_OFFSETS.forEach((baseOffset, pIdx) => {
          const packetEl = scopeEl.querySelector<SVGCircleElement>(
            `.o22-packet-${arrow.key}-${pIdx}`,
          );
          if (!packetEl) return;

          // Keep invisible until MotionPathPlugin aligns element cleanly on path
          gsap.set(packetEl, { opacity: 0 });

          const offset = (baseOffset + arrowIdx * 0.14) % 1;
          const tween = gsap.to(packetEl, {
            duration: 2.05 + arrowIdx * 0.12,
            repeat: -1,
            ease: 'power1.in',
            motionPath: {
              path: pathEl,
              align: pathEl,
              alignOrigin: [0.5, 0.5],
            },
          });

          // Immediately position along path with .progress() instead of delay (zero (0,0) orbs)
          tween.progress(offset);

          // Reveal opacity only after alignment is complete
          gsap.to(packetEl, {
            opacity: 0.96,
            duration: 0.24,
            ease: 'power1.out',
          });
        });
      });
    },
    { scope: stageRef, dependencies: [overlay, animationsEnabled], revertOnUpdate: true },
  );

  const svgConcept = byId('2.2-svg-file-vectors');
  const svgMastered = masteredIds.includes(svgConcept.id);
  const surfaceConcept = byId('2.2-network-forgotten-surface');
  const surfaceMastered = masteredIds.includes(surfaceConcept.id);

  const renderCornerCard = (
    spec: VectorCardSpec,
    cardRef: React.RefObject<HTMLElement | null>,
  ) => {
    const concept = byId(spec.conceptId);
    const mastered = masteredIds.includes(spec.conceptId);
    const HeaderIcon = spec.HeaderIcon;

    return (
      <motion.section
        ref={cardRef}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className={`relative z-20 flex flex-col rounded-[15px] border-[1.6px] bg-white/95 shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-colors ${spec.borderTint}`}
      >
        {/* Vivid Colored Gradient Header */}
        <button
          type="button"
          onClick={() => onSelectConcept(concept, 0)}
          className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-t-[13.5px] bg-gradient-to-r ${spec.headerGradient} px-4 py-2.5 text-left text-white transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-slate-900`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <HeaderIcon />
            <h2 className="truncate text-[15px] font-bold tracking-[0.01em] text-white">
              {spec.title}
            </h2>
          </div>

          {/* Inline Right Status Badges — Zero Overlap / Zero Clipping */}
          <div className="flex shrink-0 items-center gap-1.5">
            {mastered && (
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs ring-1 ring-white/80"
                title="Quiz mastered"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
            )}
            {showExamTraps && concept.isExamTrap && (
              <span
                className="inline-flex h-5 items-center gap-0.5 rounded-full bg-amber-400 px-1.5 text-[9.5px] font-extrabold text-[#111C2D] shadow-xs ring-1 ring-white/70"
                title="High-yield SY0-701 Exam Trap"
              >
                <AlertTriangle className="h-2.5 w-2.5" />
                <span>TRAP</span>
              </span>
            )}
            <ArrowUpRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </div>
        </button>

        {/* Clean White Bullet List matching 2.2 .jpg */}
        <div className="flex flex-1 flex-col justify-between px-3.5 py-3">
          <ul className="flex flex-col gap-0.5">
            {spec.bullets.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => onSelectConcept(concept, item.stepIndex)}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-[9px] px-2 py-1.5 text-left transition-colors ${spec.hoverBg} focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-[7px] w-[7px] shrink-0 rounded-full"
                      style={{ backgroundColor: spec.accentHex }}
                    />
                    <span className="truncate text-[13.5px] font-semibold text-[#1E293B] group-hover:text-[#0F172A]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ color: spec.accentHex }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Clickable SVG / File Vectors Deep-Dive Chip (Message & Web Blue Card) */}
          {spec.hasSvgChip && (
            <div className="mt-2 border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={() => onSelectConcept(svgConcept, 0)}
                className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border border-[#1E64B5]/30 bg-[#EBF4FF]/90 px-2.5 py-1.5 text-left transition-all hover:border-[#1E64B5] hover:bg-[#DCEBFF] hover:shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E64B5]"
                title="Inspect SVG (XML/JS), PDFs, Macros, ZIP/RAR & Browser Add-ins"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1E64B5] text-white shadow-2xs">
                    <FileCode2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[11.5px] font-bold text-[#143D73] leading-tight">
                      SVG / File Vectors
                    </div>
                    <div className="truncate font-mono text-[9.5px] font-semibold text-[#1E64B5]/85 leading-tight">
                      XML/JS · PDF · Macros · ZIP
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {svgMastered && (
                    <span
                      className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500 text-white"
                      title="SVG / File Vectors mastered"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                    </span>
                  )}
                  {showExamTraps && (
                    <span
                      className="inline-flex items-center gap-0.5 rounded-full bg-amber-500 px-1.5 py-0.5 text-[8.5px] font-extrabold text-white"
                      title="SY0-701 Exam Trap: SVG images are XML files that can run JS"
                    >
                      <AlertTriangle className="h-2.5 w-2.5" />
                      <span>TRAP</span>
                    </span>
                  )}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#1E64B5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            </div>
          )}
        </div>
      </motion.section>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[1300px] px-3 pt-1 pb-12 sm:px-5"
    >
      {/* =====================================================================
          DOM-MEASURED BOLD INWARD COLORED ARROWS + GLOWING GSAP PACKETS (z-10)
          Strictly behind cards & labels (z-20)
         ===================================================================== */}
      {overlay.width > 0 && overlay.arrows.length > 0 && (
        <svg
          width={overlay.width}
          height={overlay.height}
          viewBox={`0 0 ${overlay.width} ${overlay.height}`}
          className="pointer-events-none absolute inset-0 z-10 hidden overflow-visible lg:block"
          aria-hidden="true"
        >
          <defs>
            <filter id="o22PacketGlow" x="-90%" y="-90%" width="280%" height="280%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {overlay.arrows.map((arrow) => (
            <g key={arrow.id}>
              {/* Crisp White Blueprint Halo under Arrow Shaft & Head */}
              <path
                d={arrow.shaftPath}
                stroke="#FFFFFF"
                strokeWidth="15"
                strokeLinecap="butt"
                fill="none"
                opacity="0.88"
              />
              <polygon points={arrow.headHaloPoints} fill="#FFFFFF" opacity="0.88" />

              {/* Bold Colored Vector Arrow Shaft (also serves as visible MotionPath) & Head */}
              <path
                id={arrow.id}
                d={arrow.shaftPath}
                stroke={arrow.color}
                strokeWidth="9.5"
                strokeLinecap="butt"
                fill="none"
              />
              <polygon points={arrow.headPoints} fill={arrow.color} />

              {/* Staggered Glowing GSAP Energy Packets (Initialized opacity=0, aligned via .progress()) */}
              {animationsEnabled &&
                PACKET_OFFSETS.map((_, pIdx) => (
                  <circle
                    key={`${arrow.id}-p-${pIdx}`}
                    className={`o22-packet-${arrow.key}-${pIdx}`}
                    r="4.6"
                    opacity={0}
                    fill={arrow.glow}
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    filter="url(#o22PacketGlow)"
                  />
                ))}
            </g>
          ))}
        </svg>
      )}

      {/* =====================================================================
          3-COLUMN RADIAL HUB-AND-SPOKE STAGE (4 Corner Cards + Center Bullseye)
         ===================================================================== */}
      <div className="relative z-20 grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(285px,340px)_1fr_minmax(285px,340px)] lg:gap-4">
        {/* LEFT COLUMN — Message & Web (Blue) + Network & System (Orange) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:flex-col lg:justify-between lg:gap-8">
          {renderCornerCard(CARD_SPECS.tl, cardTLRef)}
          {renderCornerCard(CARD_SPECS.bl, cardBLRef)}
        </div>

        {/* CENTER COLUMN — Circular Crosshair Target Bullseye (ATTACK SURFACE) */}
        <div className="flex items-center justify-center py-1">
          <div
            ref={targetRef}
            className="relative z-20 flex h-[328px] w-[328px] items-center justify-center sm:h-[364px] sm:w-[364px] xl:h-[388px] xl:w-[388px]"
          >
            {/* Outer Concentric Bullseye Rings + Rotating Tactical Reticle + N/S/E/W Crosshairs */}
            <svg
              viewBox="0 0 400 400"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="o22BandGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="85%" stopColor="#E2E8F0" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#F1F5F9" stopOpacity="0.82" />
                </radialGradient>
                <radialGradient id="o22RadarSweepGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="55%" stopColor="#1E64B5" stopOpacity="0" />
                  <stop offset="84%" stopColor="#1E64B5" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#1E64B5" stopOpacity="0.06" />
                </radialGradient>
                <filter id="o22TargetDrop" x="-12%" y="-12%" width="124%" height="124%">
                  <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0F172A" floodOpacity="0.11" />
                </filter>
              </defs>

              {/* Soft Ambient Pulse Halo */}
              <circle
                className="o22-target-pulse"
                cx="200"
                cy="200"
                r="192"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.5"
                opacity="0.45"
              />

              {/* Outer Pale Grey Ring Band (1:1 with 2.2 .jpg) */}
              <circle
                cx="200"
                cy="200"
                r="182"
                fill="url(#o22BandGrad)"
                stroke="#CBD5E1"
                strokeWidth="2.4"
                filter="url(#o22TargetDrop)"
              />

              {/* Subtle Rotating Radar Sweep on Outer Band */}
              {animationsEnabled && (
                <g className="o22-radar-sweep">
                  <path
                    d="M 200 200 L 200 18 A 182 182 0 0 1 329 71 Z"
                    fill="url(#o22RadarSweepGrad)"
                  />
                  <line
                    x1="200"
                    y1="52"
                    x2="200"
                    y2="19"
                    stroke="#1E64B5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </g>
              )}

              {/* Rotating Dashed Tactical Ring */}
              <circle
                className="o22-outer-ring"
                cx="200"
                cy="200"
                r="164"
                fill="none"
                stroke="#64748B"
                strokeWidth="2.4"
                strokeDasharray="11 8"
                opacity="0.72"
              />

              {/* Bold Dark-Navy Inner Target Ring + Pure White Center Face */}
              <circle
                cx="200"
                cy="200"
                r="146"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="3.6"
              />
              {/* Subtle Inner Depth Ring */}
              <circle
                cx="200"
                cy="200"
                r="138"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.2"
              />

              {/* 4 Crisp Cardinal Crosshair Ticks (North, South, East, West) */}
              <g stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round">
                <line x1="200" y1="12" x2="200" y2="68" />
                <line x1="200" y1="332" x2="200" y2="388" />
                <line x1="12" y1="200" x2="68" y2="200" />
                <line x1="332" y1="200" x2="388" y2="200" />
              </g>
            </svg>

            {/* Interactive Bullseye Core Content (1:1 with 2.2 .jpg) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(surfaceConcept, 0)}
              className="group relative z-10 flex h-[70%] w-[70%] cursor-pointer flex-col items-center justify-center rounded-full px-4 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E64B5]"
              title="Inspect Attack Surface vs. Threat Vector & Forgotten Systems"
            >
              {/* Studio Hero Asset Centered Above Title */}
              <img
                src="/assets/hero-22-attack-target.png"
                alt="Enterprise Attack Surface Target"
                className="h-[104px] w-[104px] object-contain drop-shadow-[0_6px_14px_rgba(15,23,42,0.14)] transition-transform duration-300 group-hover:scale-105 sm:h-[116px] sm:w-[116px] xl:h-[124px] xl:w-[124px]"
              />

              {/* Exact ATTACK SURFACE Typography from 2.2 .jpg */}
              <div className="mt-1.5 flex items-center justify-center gap-1.5">
                <span className="text-[16px] font-black uppercase tracking-[0.03em] text-[#111C2D] leading-tight sm:text-[17.5px]">
                  ATTACK SURFACE
                </span>
                {surfaceMastered && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-500"
                    aria-label="Mastered"
                  />
                )}
              </div>

              <p className="mt-1 max-w-[196px] text-[11px] font-medium leading-[1.35] text-[#475569] sm:max-w-[210px] sm:text-[11.8px]">
                Entry Points: Open Ports, Default Creds, Legacy OS, Vendors
              </p>

              {/* Subtle Hover Action Hint */}
              <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-bold text-[#1E64B5] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span>Inspect Surface</span>
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </motion.button>
          </div>
        </div>

        {/* RIGHT COLUMN — Social Engineering (Teal) + Supply Chain & Physical (Purple) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:flex-col lg:justify-between lg:gap-8">
          {renderCornerCard(CARD_SPECS.tr, cardTRRef)}
          {renderCornerCard(CARD_SPECS.br, cardBRRef)}
        </div>
      </div>
    </div>
  );
};

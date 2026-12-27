import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldAlert, Wrench } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_2_5 } from '../../../data/objectives/domain2/obj_2_5';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_2_5.concepts.find((c) => c.id === id) ?? OBJ_2_5.concepts[0];

type LayerKey = 'gov' | 'net' | 'sys' | 'app';
type HoverTarget = LayerKey | 'core' | null;

interface BulletItem {
  label: string;
  conceptId: string;
  stepIndex: number;
  trapBadge?: string;
  trapTitle?: string;
}

interface LayerCardConfig {
  key: LayerKey;
  title: string;
  mainId: string;
  accentHex: string;
  hoverBg: string;
  glowHex: string;
  masteryIds: string[];
  trapTooltip?: string;
  bullets: BulletItem[];
}

/* ============================================================================
   Bespoke Duotone Studio Icons (1:1 with 2.5-Mitigation-Techniques.jpg)
   ============================================================================ */

const GovernanceDuotoneIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    <rect x="4" y="4" width="16" height="20" rx="2.5" fill="#F3E8FF" stroke="#7D3FA0" strokeWidth="1.7" />
    <path d="M9 4.5V3.5C9 2.67 9.67 2 10.5 2H13.5C14.33 2 15 2.67 15 3.5V4.5" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="8.5" y="3.2" width="7" height="3" rx="1" fill="#DDD6FE" stroke="#7D3FA0" strokeWidth="1.3" />
    <path d="M8 10.5H15.5M8 14.2H13.2M8 17.9H11.8" stroke="#7D3FA0" strokeWidth="1.6" strokeLinecap="round" />
    <path
      d="M19.5 13.5L24.5 15.3V19C24.5 21.8 22.4 24.1 19.5 25C16.6 24.1 14.5 21.8 14.5 19V15.3L19.5 13.5Z"
      fill="#7D3FA0"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M17.5 19.2L18.9 20.6L21.7 17.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NetworkDuotoneIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    <path d="M6.5 7.5L11 11.2M21.5 7.5L17 11.2M6.5 20.5L11 16.8M21.5 20.5L17 16.8" stroke="#1E64B5" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="5.5" cy="6.8" r="2.2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.5" />
    <circle cx="22.5" cy="6.8" r="2.2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.5" />
    <circle cx="5.5" cy="21.2" r="2.2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.5" />
    <circle cx="22.5" cy="21.2" r="2.2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.5" />
    <path
      d="M14 7.5L19.5 9.6V14.1C19.5 17.4 17.1 20.1 14 21.2C10.9 20.1 8.5 17.4 8.5 14.1V9.6L14 7.5Z"
      fill="#DBEAFE"
      stroke="#1E64B5"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M12.2 14.3L13.5 15.6L16.1 12.8" stroke="#1E64B5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SystemHostDuotoneIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    <rect x="3.5" y="4.5" width="21" height="7" rx="2" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.7" />
    <rect x="3.5" y="13.5" width="21" height="7" rx="2" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.7" />
    <circle cx="7.5" cy="8" r="1.2" fill="#0E8A86" />
    <circle cx="11" cy="8" r="1.2" fill="#0E8A86" />
    <path d="M15.5 8H21" stroke="#0E8A86" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="7.5" cy="17" r="1.2" fill="#0E8A86" />
    <circle cx="11" cy="17" r="1.2" fill="#0E8A86" />
    <path d="M15.5 17H21" stroke="#0E8A86" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M14 20.5V24M9.5 24H18.5" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const AppDataDuotoneIcon: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0" aria-hidden="true">
    <rect x="3.5" y="4.5" width="19" height="14.5" rx="2.5" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="1.7" />
    <path d="M3.5 9H22.5" stroke="#DF6B27" strokeWidth="1.5" />
    <circle cx="6.8" cy="6.8" r="0.95" fill="#DF6B27" />
    <circle cx="9.6" cy="6.8" r="0.95" fill="#DF6B27" />
    <circle cx="12.4" cy="6.8" r="0.95" fill="#DF6B27" />
    <circle cx="14.5" cy="19.8" r="3.4" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.7" />
    <path d="M17.5 20.2H24.5M21.8 20.2V22.8M24.2 20.2V22.2" stroke="#DF6B27" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const CARD_ICONS: Record<LayerKey, React.FC> = {
  gov: GovernanceDuotoneIcon,
  net: NetworkDuotoneIcon,
  sys: SystemHostDuotoneIcon,
  app: AppDataDuotoneIcon,
};

/* ============================================================================
   Layer Card Data (Exact 2.5-Mitigation-Techniques.jpg Copy + obj_2_5.ts IDs)
   ============================================================================ */

const LEFT_CARDS: LayerCardConfig[] = [
  {
    key: 'gov',
    title: 'Governance & Monitoring',
    mainId: '2.5-host-firewall-edr-access',
    accentHex: '#7D3FA0',
    hoverBg: 'hover:bg-purple-50/85',
    glowHex: '#D8B4FE',
    masteryIds: ['2.5-host-firewall-edr-access'],
    trapTooltip: 'SY0-701 Layer Fix: EDR is a System & Host endpoint control, not Governance',
    bullets: [
      {
        label: 'Continuous SIEM/EDR monitoring',
        conceptId: '2.5-host-firewall-edr-access',
        stepIndex: 2,
        trapBadge: 'HOST LAYER',
        trapTitle: 'Exam Trap: EDR belongs at System & Host layer (behavioral ML & rollback)',
      },
      {
        label: 'Change Management (CAB)',
        conceptId: '2.5-hardening-consoles',
        stepIndex: 3,
      },
      {
        label: 'Security Awareness',
        conceptId: '2.5-host-firewall-edr-access',
        stepIndex: 0,
      },
      {
        label: 'Immutable Backups',
        conceptId: '2.5-allowlist-decommissioning',
        stepIndex: 3,
      },
    ],
  },
  {
    key: 'net',
    title: 'Network & Perimeter',
    mainId: '2.5-segmentation-nac-posture',
    accentHex: '#1E64B5',
    hoverBg: 'hover:bg-blue-50/85',
    glowHex: '#93C5FD',
    masteryIds: ['2.5-segmentation-nac-posture'],
    trapTooltip: 'SY0-701 Exam Trap: NAC Posture Quarantine vs 802.1X + Least Privilege Layer Fix',
    bullets: [
      {
        label: 'Network Segmentation (VLANs)',
        conceptId: '2.5-segmentation-nac-posture',
        stepIndex: 0,
      },
      {
        label: 'Isolation / Quarantine',
        conceptId: '2.5-segmentation-nac-posture',
        stepIndex: 3,
      },
      {
        label: 'ACLs',
        conceptId: '2.5-segmentation-nac-posture',
        stepIndex: 1,
      },
      {
        label: 'Least Privilege',
        conceptId: '2.5-host-firewall-edr-access',
        stepIndex: 3,
        trapBadge: 'ACCESS LAYER',
        trapTitle: 'Exam Trap: Least Privilege & OS ACLs belong at Access Control / Host layer',
      },
    ],
  },
];

const RIGHT_CARDS: LayerCardConfig[] = [
  {
    key: 'sys',
    title: 'System & Host',
    mainId: '2.5-hardening-consoles',
    accentHex: '#0E8A86',
    hoverBg: 'hover:bg-teal-50/85',
    glowHex: '#5EEAD4',
    masteryIds: ['2.5-hardening-consoles', '2.5-host-firewall-edr-access'],
    trapTooltip: 'SY0-701 Layer Fix: Host Firewall/HIPS & EDR live here alongside Concrete Hardening',
    bullets: [
      {
        label: 'Patch Management',
        conceptId: '2.5-hardening-consoles',
        stepIndex: 3,
      },
      {
        label: 'Secure Baselines (GPOs)',
        conceptId: '2.5-hardening-consoles',
        stepIndex: 1,
      },
      {
        label: 'System Hardening',
        conceptId: '2.5-hardening-consoles',
        stepIndex: 0,
      },
      {
        label: 'Decommissioning EOL systems',
        conceptId: '2.5-allowlist-decommissioning',
        stepIndex: 2,
      },
    ],
  },
  {
    key: 'app',
    title: 'App & Data',
    mainId: '2.5-encryption-scopes',
    accentHex: '#DF6B27',
    hoverBg: 'hover:bg-orange-50/85',
    glowHex: '#FDBA74',
    masteryIds: ['2.5-encryption-scopes', '2.5-allowlist-decommissioning'],
    trapTooltip: 'SY0-701 Layer Fix: Host Firewall / HIPS operates at the System & Host layer',
    bullets: [
      {
        label: 'Application Allowlisting',
        conceptId: '2.5-allowlist-decommissioning',
        stepIndex: 0,
      },
      {
        label: 'Host Firewall / HIPS',
        conceptId: '2.5-host-firewall-edr-access',
        stepIndex: 1,
        trapBadge: 'HOST LAYER',
        trapTitle: 'Exam Trap: Host Firewall / HIPS belongs in System & Host (sees pre-encryption traffic)',
      },
      {
        label: 'Input Validation (stop SQLi/XSS)',
        conceptId: '2.5-allowlist-decommissioning',
        stepIndex: 1,
      },
      {
        label: 'Encryption (AES/TLS)',
        conceptId: '2.5-encryption-scopes',
        stepIndex: 0,
      },
    ],
  },
];

/* ============================================================================
   Exact Polar Targets on the 500x500 Concentric Rings SVG
   ============================================================================ */

interface RingTarget {
  key: LayerKey;
  id: string;
  side: 'left' | 'right';
  svgX: number;
  svgY: number;
  color: string;
  glow: string;
  phaseOffset: number;
}

const RING_TARGETS: RingTarget[] = [
  {
    key: 'gov',
    id: 'o25-beam-gov',
    side: 'left',
    svgX: 51.7,
    svgY: 177.8,
    color: '#7D3FA0',
    glow: '#E9D5FF',
    phaseOffset: 0.0,
  },
  {
    key: 'net',
    id: 'o25-beam-net',
    side: 'left',
    svgX: 93.3,
    svgY: 313.3,
    color: '#1E64B5',
    glow: '#BFDBFE',
    phaseOffset: 0.25,
  },
  {
    key: 'sys',
    id: 'o25-beam-sys',
    side: 'right',
    svgX: 369.3,
    svgY: 206.6,
    color: '#0E8A86',
    glow: '#99F6E4',
    phaseOffset: 0.5,
  },
  {
    key: 'app',
    id: 'o25-beam-app',
    side: 'right',
    svgX: 329.7,
    svgY: 282.2,
    color: '#DF6B27',
    glow: '#FED7AA',
    phaseOffset: 0.75,
  },
];

interface ComputedBeam {
  key: LayerKey;
  id: string;
  d: string;
  dotX: number;
  dotY: number;
  color: string;
  glow: string;
  phaseOffset: number;
}

interface OverlayLayout {
  width: number;
  height: number;
  beams: ComputedBeam[];
}

export const Objective25VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringsSvgRef = useRef<SVGSVGElement>(null);
  const cardGovRef = useRef<HTMLElement>(null);
  const cardNetRef = useRef<HTMLElement>(null);
  const cardSysRef = useRef<HTMLElement>(null);
  const cardAppRef = useRef<HTMLElement>(null);

  const [hoveredLayer, setHoveredLayer] = useState<HoverTarget>(null);
  const [overlay, setOverlay] = useState<OverlayLayout>({
    width: 0,
    height: 0,
    beams: [],
  });

  const recomputeOverlay = () => {
    const stage = stageRef.current;
    const ringsSvg = ringsSvgRef.current;
    if (!stage || !ringsSvg || window.innerWidth < 1024) {
      setOverlay({ width: 0, height: 0, beams: [] });
      return;
    }

    const sRect = stage.getBoundingClientRect();
    const rRect = ringsSvg.getBoundingClientRect();
    if (sRect.width === 0 || rRect.width === 0 || rRect.height === 0) return;

    const cardRefs: Record<LayerKey, HTMLElement | null> = {
      gov: cardGovRef.current,
      net: cardNetRef.current,
      sys: cardSysRef.current,
      app: cardAppRef.current,
    };

    const beams: ComputedBeam[] = [];

    for (const target of RING_TARGETS) {
      const cardEl = cardRefs[target.key];
      if (!cardEl) return;
      const cRect = cardEl.getBoundingClientRect();

      const targetX = rRect.left - sRect.left + (target.svgX / 500) * rRect.width;
      const targetY = rRect.top - sRect.top + (target.svgY / 500) * rRect.height;

      const startY = cRect.top - sRect.top + cRect.height * 0.46;

      if (target.side === 'left') {
        const startX = cRect.right - sRect.left;
        const ringOuterLeft = rRect.left - sRect.left + (18 / 500) * rRect.width;
        const gap = Math.max(24, ringOuterLeft - startX);
        const kneeX = startX + Math.min(44, Math.max(18, gap * 0.62));
        const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${kneeX.toFixed(1)} ${startY.toFixed(1)} L ${targetX.toFixed(1)} ${targetY.toFixed(1)}`;
        beams.push({
          key: target.key,
          id: target.id,
          d,
          dotX: targetX,
          dotY: targetY,
          color: target.color,
          glow: target.glow,
          phaseOffset: target.phaseOffset,
        });
      } else {
        const startX = cRect.left - sRect.left;
        const ringOuterRight = rRect.left - sRect.left + (482 / 500) * rRect.width;
        const gap = Math.max(24, startX - ringOuterRight);
        const kneeX = startX - Math.min(44, Math.max(18, gap * 0.62));
        const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${kneeX.toFixed(1)} ${startY.toFixed(1)} L ${targetX.toFixed(1)} ${targetY.toFixed(1)}`;
        beams.push({
          key: target.key,
          id: target.id,
          d,
          dotX: targetX,
          dotY: targetY,
          color: target.color,
          glow: target.glow,
          phaseOffset: target.phaseOffset,
        });
      }
    }

    setOverlay({
      width: sRect.width,
      height: sRect.height,
      beams,
    });
  };

  useLayoutEffect(() => {
    recomputeOverlay();
    const ro = new ResizeObserver(() => recomputeOverlay());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeOverlay);
    const t = window.setTimeout(recomputeOverlay, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeOverlay);
      window.clearTimeout(t);
    };
  }, [showExamTraps]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeOverlay());
  }, []);

  /* ==========================================================================
     GSAP Animations — Guarded, Verified Paths, Zero Stray (0,0) Orbs
     ========================================================================== */
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      // Subtle shield orbits around the concentric Defense-in-Depth rings
      gsap.to('.o25-orbit-outer', {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
        svgOrigin: '250 250',
      });

      gsap.to('.o25-orbit-inner', {
        rotation: -360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        svgOrigin: '250 250',
      });

      gsap.to('.o25-core-pulse', {
        scale: 1.07,
        opacity: 0.42,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        svgOrigin: '250 250',
      });

      gsap.to('.o25-core-float', {
        y: -2.5,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // MotionPath pulses along DOM-anchored colored leader lines
      if (overlay.beams.length === 0 || !stageRef.current) return;

      overlay.beams.forEach((beam) => {
        const pathEl = stageRef.current?.querySelector<SVGPathElement>(`#${beam.id}`);
        const orbEl = stageRef.current?.querySelector<SVGCircleElement>(`.o25-orb-${beam.key}`);
        if (!pathEl || !orbEl) return;

        const dAttr = pathEl.getAttribute('d');
        if (!dAttr || dAttr.trim().length === 0) return;

        const bbox = pathEl.getBBox();
        if (bbox.width === 0 && bbox.height === 0) return;

        const tween = gsap.to(orbEl, {
          duration: 2.35,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });

        tween.progress(beam.phaseOffset);
        gsap.set(orbEl, { opacity: 1 });
      });
    },
    { scope: stageRef, dependencies: [overlay, animationsEnabled], revertOnUpdate: true },
  );

  const getCardRef = (key: LayerKey) => {
    switch (key) {
      case 'gov':
        return cardGovRef;
      case 'net':
        return cardNetRef;
      case 'sys':
        return cardSysRef;
      case 'app':
        return cardAppRef;
    }
  };

  const renderCard = (card: LayerCardConfig) => {
    const IconComp = CARD_ICONS[card.key];
    const isCardMastered = card.masteryIds.every((id) => masteredIds.includes(id));
    const hasCardTrap =
      showExamTraps && (Boolean(card.trapTooltip) || card.bullets.some((b) => Boolean(b.trapBadge)));
    const isHighlighted = hoveredLayer === card.key;

    return (
      <section
        key={card.key}
        ref={getCardRef(card.key)}
        onMouseEnter={() => setHoveredLayer(card.key)}
        onMouseLeave={() => setHoveredLayer(null)}
        className={`relative flex flex-col rounded-[14px] border bg-white/95 backdrop-blur-xs transition-all duration-200 ${
          isHighlighted
            ? 'border-slate-300 shadow-[0_14px_34px_rgba(15,23,42,0.13)] -translate-y-0.5'
            : 'border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.075)]'
        }`}
      >
        {/* Top Colored Accent Bar (1:1 with 2.5-Mitigation-Techniques.jpg) */}
        <div
          className="h-[7px] w-full rounded-t-[13px]"
          style={{ backgroundColor: card.accentHex }}
        />

        {/* Mastery & Exam Trap Corner Badges */}
        {(isCardMastered || hasCardTrap) && (
          <div className="absolute -top-2.5 -right-2 z-20 flex items-center gap-1">
            {isCardMastered && (
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
                title="Concept mastered"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
            )}
            {hasCardTrap && (
              <span
                className="flex h-5 items-center gap-0.5 rounded-full bg-amber-500 px-1.5 text-[9.5px] font-extrabold text-white shadow-sm ring-2 ring-white"
                title={card.trapTooltip}
              >
                <AlertTriangle className="h-2.5 w-2.5" />
                <span>TRAP</span>
              </span>
            )}
          </div>
        )}

        {/* Card Header (Clickable Primary Layer Trigger) */}
        <button
          type="button"
          onClick={() => onSelectConcept(byId(card.mainId), 0)}
          className="group flex w-full cursor-pointer items-center justify-between gap-2 px-4 pt-3.5 pb-2 text-left focus:outline-none"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <IconComp />
            <h2 className="truncate text-[15px] font-extrabold tracking-[-0.01em] text-[#111C2D] group-hover:text-slate-950">
              {card.title}
            </h2>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 opacity-45 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            style={{ color: card.accentHex }}
          />
        </button>

        {/* Clean Interactive Bullet List (1:1 with 2.5-Mitigation-Techniques.jpg) */}
        <div className="flex flex-col gap-0.5 px-2.5 pb-3">
          {card.bullets.map((bullet) => {
            const bulletMastered = masteredIds.includes(bullet.conceptId);
            const showTrapPill = showExamTraps && Boolean(bullet.trapBadge);

            return (
              <button
                key={bullet.label}
                type="button"
                onClick={() => onSelectConcept(byId(bullet.conceptId), bullet.stepIndex)}
                title={showTrapPill ? bullet.trapTitle : `Inspect ${bullet.label}`}
                className={`group flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-left transition-colors ${
                  showTrapPill ? 'bg-amber-50/80 hover:bg-amber-100/80' : card.hoverBg
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-[5.5px] w-[5.5px] shrink-0 rounded-full transition-transform group-hover:scale-125"
                    style={{ backgroundColor: showTrapPill ? '#D97706' : card.accentHex }}
                  />
                  <span className="text-[12.5px] leading-snug font-medium text-[#1E293B] group-hover:font-semibold group-hover:text-[#0F172A]">
                    {bullet.label}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {showTrapPill && (
                    <span className="whitespace-nowrap rounded bg-amber-100 px-1 py-0.5 text-[8.5px] font-extrabold tracking-[0.02em] text-amber-800 ring-1 ring-amber-300/80">
                      {bullet.trapBadge}
                    </span>
                  )}
                  {bulletMastered && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  )}
                  <ArrowUpRight
                    className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ color: card.accentHex }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* System & Host Dual Deep-Dive Split Bar (Hardening vs Host Firewall/EDR) */}
        {card.key === 'sys' && (
          <div className="grid grid-cols-2 gap-1.5 border-t border-slate-100 bg-slate-50/75 px-3 py-2 rounded-b-[13px]">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('2.5-hardening-consoles'), 0)}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-teal-200/90 bg-white px-2 py-1 text-[10.5px] font-bold text-[#0E8A86] shadow-2xs transition-colors hover:border-[#0E8A86] hover:bg-teal-50/60"
            >
              <Wrench className="h-3 w-3 shrink-0" />
              <span className="truncate">Hardening &amp; Ports</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('2.5-host-firewall-edr-access'), 0)}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1 text-[10.5px] font-bold shadow-2xs transition-colors ${
                showExamTraps
                  ? 'border-amber-300 bg-amber-50/90 text-amber-900 hover:border-amber-500'
                  : 'border-purple-200/90 bg-white text-[#7D3FA0] hover:border-[#7D3FA0] hover:bg-purple-50/60'
              }`}
            >
              <ShieldAlert className="h-3 w-3 shrink-0" />
              <span className="truncate">Host FW / HIPS &amp; EDR</span>
            </motion.button>
          </div>
        )}
      </section>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[1360px] px-3 pt-1 pb-6 sm:px-5"
    >
      {/* Dynamic DOM-Anchored Colored Leader Lines + GSAP Glowing Pulses (Desktop) */}
      {overlay.width > 0 && overlay.beams.length > 0 && (
        <svg
          width={overlay.width}
          height={overlay.height}
          viewBox={`0 0 ${overlay.width} ${overlay.height}`}
          className="pointer-events-none absolute inset-0 z-20 hidden overflow-visible lg:block"
          aria-hidden="true"
        >
          <defs>
            <filter id="o25BeamGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {overlay.beams.map((beam) => {
            const active = hoveredLayer === beam.key;
            const dimmed = hoveredLayer !== null && hoveredLayer !== beam.key && hoveredLayer !== 'core';

            return (
              <g
                key={beam.id}
                style={{
                  opacity: dimmed ? 0.35 : 1,
                  transition: 'opacity 180ms ease',
                }}
              >
                {/* Crisp white separation halo where lines cross adjacent colored rings */}
                <path
                  d={beam.d}
                  stroke="#FFFFFF"
                  strokeWidth={active ? '5.6' : '4.6'}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.72"
                />
                {/* Primary colored leader line */}
                <path
                  id={beam.id}
                  d={beam.d}
                  stroke={beam.color}
                  strokeWidth={active ? '3.2' : '2.4'}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Ring anchor dot inside each concentric layer */}
                <circle
                  cx={beam.dotX}
                  cy={beam.dotY}
                  r={active ? '6.2' : '5.2'}
                  fill={beam.color}
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                {/* Glowing GSAP pulse orb — initialized at opacity=0, revealed only after MotionPath alignment */}
                {animationsEnabled && (
                  <circle
                    className={`o25-orb-${beam.key}`}
                    r="4.2"
                    fill={beam.glow}
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    opacity={0}
                    filter="url(#o25BeamGlow)"
                  />
                )}
              </g>
            );
          })}
        </svg>
      )}

      {/* Main 3-Column Defense-in-Depth Stage (1:1 with 2.5-Mitigation-Techniques.jpg) */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-[28%_44%_28%] lg:gap-0">
        {/* LEFT COLUMN — Governance & Monitoring (Purple) + Network & Perimeter (Blue) */}
        <div className="flex flex-col justify-center gap-6 lg:gap-10">
          {LEFT_CARDS.map((card) => renderCard(card))}
        </div>

        {/* CENTER — 4-LAYER CONCENTRIC DEFENSE-IN-DEPTH RINGS + CRITICAL DATA HERO CORE */}
        <div className="relative flex items-center justify-center px-2 lg:px-6">
          <div className="relative w-full max-w-[475px]">
            <svg
              ref={ringsSvgRef}
              viewBox="0 0 500 500"
              className="h-auto w-full overflow-visible drop-shadow-[0_14px_30px_rgba(15,23,42,0.12)]"
              role="img"
              aria-label="Defense in Depth 4-Layer Concentric Mitigation Rings"
            >
              <defs>
                {/* Rich Studio Radial Ring Gradients */}
                <radialGradient id="o25GradGov" cx="42%" cy="35%" r="68%">
                  <stop offset="0%" stopColor="#8D4DB3" />
                  <stop offset="100%" stopColor="#723694" />
                </radialGradient>
                <radialGradient id="o25GradNet" cx="42%" cy="35%" r="68%">
                  <stop offset="0%" stopColor="#2673C9" />
                  <stop offset="100%" stopColor="#1859A3" />
                </radialGradient>
                <radialGradient id="o25GradSys" cx="42%" cy="35%" r="68%">
                  <stop offset="0%" stopColor="#149D98" />
                  <stop offset="100%" stopColor="#0B7B77" />
                </radialGradient>
                <radialGradient id="o25GradApp" cx="42%" cy="35%" r="68%">
                  <stop offset="0%" stopColor="#EC7B32" />
                  <stop offset="100%" stopColor="#D3611B" />
                </radialGradient>
                <radialGradient id="o25GradCore" cx="50%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#20344F" />
                  <stop offset="100%" stopColor="#122033" />
                </radialGradient>

                {/* Curved Top Semicircle Arcs for Concentric Ring Labels */}
                <path id="o25ArcGov" d="M 44 250 A 206 206 0 0 1 456 250" />
                <path id="o25ArcNet" d="M 86 250 A 164 164 0 0 1 414 250" />
                <path id="o25ArcSys" d="M 128 250 A 122 122 0 0 1 372 250" />
                <path id="o25ArcApp" d="M 169 250 A 81 81 0 0 1 331 250" />
              </defs>

              {/* Subtle Animated Outer Shield Orbit */}
              <circle
                className="o25-orbit-outer pointer-events-none"
                cx="250"
                cy="250"
                r="242"
                fill="none"
                stroke="#7D3FA0"
                strokeWidth="1.6"
                strokeDasharray="10 10 3 10"
                opacity="0.38"
              />

              {/* LAYER 1 (OUTER): Purple — Governance & Monitoring */}
              <g
                className="cursor-pointer transition-opacity duration-200"
                style={{
                  opacity: hoveredLayer && hoveredLayer !== 'gov' && hoveredLayer !== 'core' ? 0.86 : 1,
                }}
                onMouseEnter={() => setHoveredLayer('gov')}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => onSelectConcept(byId('2.5-host-firewall-edr-access'), 0)}
              >
                <circle
                  cx="250"
                  cy="250"
                  r="232"
                  fill="url(#o25GradGov)"
                  stroke="#FFFFFF"
                  strokeWidth={hoveredLayer === 'gov' ? '5.5' : '4.5'}
                />
                {/* Curved Mini Clipboard-Shield Icon inside Purple Ring */}
                <g transform="translate(169.6, 54.9) rotate(-22.4) translate(-9, -9)">
                  <rect x="2" y="2.5" width="11" height="13.5" rx="1.8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
                  <path d="M5.5 2.5V1.6H9.5V2.5" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
                  <path d="M4.8 7H10.2M4.8 10H8.8" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                  <circle cx="13.2" cy="13.2" r="3.2" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.2" />
                  <path d="M12 13.2L12.9 14.1L14.6 12.2" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <text fill="#FFFFFF" fontSize="14.5" fontWeight="700" letterSpacing="0.01em">
                  <textPath href="#o25ArcGov" startOffset="53%" textAnchor="middle">
                    Governance &amp; Monitoring
                  </textPath>
                </text>
              </g>

              {/* LAYER 2: Blue — Network & Perimeter */}
              <g
                className="cursor-pointer transition-opacity duration-200"
                style={{
                  opacity: hoveredLayer && hoveredLayer !== 'net' && hoveredLayer !== 'core' ? 0.86 : 1,
                }}
                onMouseEnter={() => setHoveredLayer('net')}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => onSelectConcept(byId('2.5-segmentation-nac-posture'), 0)}
              >
                <circle
                  cx="250"
                  cy="250"
                  r="190"
                  fill="url(#o25GradNet)"
                  stroke="#FFFFFF"
                  strokeWidth={hoveredLayer === 'net' ? '5.5' : '4.5'}
                />
                {/* Curved Mini Network-Shield Icon inside Blue Ring */}
                <g transform="translate(184.8, 94.1) rotate(-22.7) translate(-9, -9)">
                  <path d="M3.5 4L6.8 6.8M14.5 4L11.2 6.8M3.5 14L6.8 11.2M14.5 14L11.2 11.2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                  <circle cx="3" cy="3.5" r="1.4" fill="#FFFFFF" />
                  <circle cx="15" cy="3.5" r="1.4" fill="#FFFFFF" />
                  <circle cx="3" cy="14.5" r="1.4" fill="#FFFFFF" />
                  <circle cx="15" cy="14.5" r="1.4" fill="#FFFFFF" />
                  <path d="M9 5L12.4 6.3V9.3C12.4 11.3 10.9 12.9 9 13.6C7.1 12.9 5.6 11.3 5.6 9.3V6.3L9 5Z" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.25" />
                </g>
                <text fill="#FFFFFF" fontSize="14" fontWeight="700" letterSpacing="0.01em">
                  <textPath href="#o25ArcNet" startOffset="53.5%" textAnchor="middle">
                    Network &amp; Perimeter
                  </textPath>
                </text>
              </g>

              {/* LAYER 3: Teal — System & Host */}
              <g
                className="cursor-pointer transition-opacity duration-200"
                style={{
                  opacity: hoveredLayer && hoveredLayer !== 'sys' && hoveredLayer !== 'core' ? 0.86 : 1,
                }}
                onMouseEnter={() => setHoveredLayer('sys')}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => onSelectConcept(byId('2.5-hardening-consoles'), 0)}
              >
                <circle
                  cx="250"
                  cy="250"
                  r="148"
                  fill="url(#o25GradSys)"
                  stroke="#FFFFFF"
                  strokeWidth={hoveredLayer === 'sys' ? '5.5' : '4.5'}
                />
                {/* Curved Mini Server-Rack Icon inside Teal Ring */}
                <g transform="translate(203.2, 131.9) rotate(-21.6) translate(-8.5, -8.5)">
                  <rect x="2" y="2.5" width="13" height="4.5" rx="1.2" fill="none" stroke="#FFFFFF" strokeWidth="1.25" />
                  <rect x="2" y="8.5" width="13" height="4.5" rx="1.2" fill="none" stroke="#FFFFFF" strokeWidth="1.25" />
                  <circle cx="4.5" cy="4.75" r="0.8" fill="#FFFFFF" />
                  <circle cx="4.5" cy="10.75" r="0.8" fill="#FFFFFF" />
                  <path d="M8.5 13V15.2M5.5 15.2H11.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                </g>
                <text fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.01em">
                  <textPath href="#o25ArcSys" startOffset="54.5%" textAnchor="middle">
                    System &amp; Host
                  </textPath>
                </text>
              </g>

              {/* LAYER 4 (INNER): Orange — App & Data */}
              <g
                className="cursor-pointer transition-opacity duration-200"
                style={{
                  opacity: hoveredLayer && hoveredLayer !== 'app' && hoveredLayer !== 'core' ? 0.86 : 1,
                }}
                onMouseEnter={() => setHoveredLayer('app')}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => onSelectConcept(byId('2.5-allowlist-decommissioning'), 0)}
              >
                <circle
                  cx="250"
                  cy="250"
                  r="106"
                  fill="url(#o25GradApp)"
                  stroke="#FFFFFF"
                  strokeWidth={hoveredLayer === 'app' ? '5.5' : '4.5'}
                />
                {/* Curved Mini Browser-Key Icon inside Orange Ring */}
                <g transform="translate(216.3, 170.9) rotate(-23.1) translate(-8, -8)">
                  <rect x="2" y="2.5" width="11.5" height="8.8" rx="1.4" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
                  <path d="M2 5.4H13.5" stroke="#FFFFFF" strokeWidth="1.1" />
                  <circle cx="8.8" cy="12" r="2" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.2" />
                  <path d="M10.7 12H14.8M13.6 12V13.6" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                </g>
                <text fill="#FFFFFF" fontSize="12.5" fontWeight="700" letterSpacing="0.01em">
                  <textPath href="#o25ArcApp" startOffset="56.5%" textAnchor="middle">
                    App &amp; Data
                  </textPath>
                </text>
              </g>

              {/* Subtle Animated Inner Shield Orbit Around Core */}
              <circle
                className="o25-orbit-inner pointer-events-none"
                cx="250"
                cy="250"
                r="73"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeDasharray="6 7"
                opacity="0.48"
              />

              {/* Subtle Core Halo Pulse */}
              <circle
                className="o25-core-pulse pointer-events-none"
                cx="250"
                cy="250"
                r="67"
                fill="none"
                stroke="#FDBA74"
                strokeWidth="2.5"
                opacity="0.22"
              />

              {/* CENTER CORE: Dark Navy CRITICAL DATA Disc */}
              <circle
                cx="250"
                cy="250"
                r="66"
                fill="url(#o25GradCore)"
                stroke="#FFFFFF"
                strokeWidth="5"
                className="pointer-events-none"
              />
            </svg>

            {/* Interactive Dark Navy CRITICAL DATA Core with /assets/hero-25-defense-core.png */}
            <button
              type="button"
              onMouseEnter={() => setHoveredLayer('core')}
              onMouseLeave={() => setHoveredLayer(null)}
              onClick={() => onSelectConcept(byId('2.5-encryption-scopes'), 0)}
              className="group absolute left-1/2 top-1/2 z-20 flex h-[25.5%] w-[25.5%] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full p-1.5 text-center focus:outline-none"
              title="Inspect Critical Data & 4 Defense-in-Depth Encryption Scopes"
            >
              <img
                src="/assets/hero-25-defense-core.png"
                alt="Critical Data Shielded Database Core"
                className="o25-core-float h-[56%] w-auto object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110"
              />
              <span className="mt-0.5 text-[10.5px] font-extrabold leading-[1.08] tracking-[0.06em] text-white sm:text-[11.5px]">
                CRITICAL
                <br />
                DATA
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN — System & Host (Teal) + App & Data (Orange) */}
        <div className="flex flex-col justify-center gap-6 lg:gap-10">
          {RIGHT_CARDS.map((card) => renderCard(card))}
        </div>
      </div>
    </div>
  );
};

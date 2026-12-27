import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_4_5 } from '../../../data/objectives/domain4/obj_4_5';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_4_5.concepts.find((c) => c.id === id) ?? OBJ_4_5.concepts[0];

/* ============================================================================
   BESPOKE DUOTONE CONTROL ICONS (1:1 with 4.5-Enhancing-Enterprise-Security.jpg)
   All gradients use gradientUnits="userSpaceOnUse".
   ============================================================================ */

const FirewallIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Flame rising behind brick wall */}
    <path
      d="M18 4.5C20.8 8.2 24.5 10.6 24.5 15.5C24.5 18.8 21.8 21 18 21C14.2 21 11.5 18.8 11.5 15.5C11.5 13.1 12.8 11.4 14 9.8C14.4 11.3 15.2 12 16 12C15.5 9.2 16.5 6.6 18 4.5Z"
      fill="#F97316"
      stroke="#1E293B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M18 10.5C19.6 12.6 21 14 21 16.2C21 17.9 19.7 19.2 18 19.2C16.3 19.2 15 17.9 15 16.2C15 14.7 16.2 13 18 10.5Z"
      fill="#FDE047"
    />
    {/* Brick wall base */}
    <rect x="4.5" y="18.5" width="27" height="12.5" rx="2" fill="#E07A5F" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M4.5 24.5H31.5" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M13.5 18.5V24.5M22.5 18.5V24.5M9.5 24.5V31M18 24.5V31M26.5 24.5V31" stroke="#1E293B" strokeWidth="1.6" />
  </svg>
);

const WafIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Blue brick grid */}
    <rect x="4.5" y="7" width="21" height="20" rx="2.2" fill="#93C5FD" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M4.5 13.5H25.5M4.5 20.2H25.5" stroke="#1E293B" strokeWidth="1.5" />
    <path d="M12 7V13.5M18.5 7V13.5M9 13.5V20.2M15.5 13.5V20.2M22 13.5V20.2M12 20.2V27" stroke="#1E293B" strokeWidth="1.5" />
    {/* Overlapping security shield */}
    <path
      d="M25.5 15.5L32 17.9V23.4C32 27.6 29.2 30.6 25.5 32C21.8 30.6 19 27.6 19 23.4V17.9L25.5 15.5Z"
      fill="#1E64B5"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M25.5 18.4L29.5 19.9V23.2C29.5 26.2 27.7 28.4 25.5 29.4V18.4Z" fill="#60A5FA" />
  </svg>
);

const UrlFilterIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M6 8.5H30L21.5 19.2V28.8L14.5 31.5V19.2L6 8.5Z"
      fill="#3B82F6"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <ellipse cx="18" cy="8.5" rx="12" ry="3" fill="#BFDBFE" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M18 19V29.2" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const DnsSinkholeIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="12.5" fill="#2563EB" stroke="#1E293B" strokeWidth="1.7" />
    <ellipse cx="18" cy="18" rx="6" ry="12.5" stroke="#93C5FD" strokeWidth="1.4" />
    <path d="M6.8 12.5H29.2M6.8 23.5H29.2" stroke="#93C5FD" strokeWidth="1.4" />
    <rect x="6" y="13.5" width="24" height="9" rx="3" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="1.2" />
    <text x="18" y="20.2" textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="900" fontFamily="Inter, sans-serif">
      DNS
    </text>
  </svg>
);

const SpfIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M18 5.5L28.5 9.4V18.2C28.5 24.8 24 29.4 18 31.8C12 29.4 7.5 24.8 7.5 18.2V9.4L18 5.5Z"
      fill="#14B8A6"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M18 7.8L26.5 10.9V18C26.5 23.4 22.8 27.4 18 29.5V7.8Z" fill="#0E8A86" />
    <path d="M13.5 18.4L16.6 21.5L23 14.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DkimIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M23.5 6.5C27.1 6.5 30 9.4 30 13C30 16.6 27.1 19.5 23.5 19.5C22.2 19.5 21 19.1 20 18.5L11.5 27H8V23.5L10.5 21H13V18.5L17.4 14.1C17.1 13.7 17 13.4 17 13C17 9.4 19.9 6.5 23.5 6.5Z"
      fill="#14B8A6"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="24.5" cy="12" r="2.3" fill="#CCFBF1" stroke="#1E293B" strokeWidth="1.4" />
  </svg>
);

const DmarcIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M18 5.5L28.5 9.4V18.2C28.5 24.8 24 29.4 18 31.8C12 29.4 7.5 24.8 7.5 18.2V9.4L18 5.5Z"
      fill="#0F766E"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      d="M18 8.8L25.6 11.6V18C25.6 22.8 22.4 26.3 18 28.2C13.6 26.3 10.4 22.8 10.4 18V11.6L18 8.8Z"
      fill="#14B8A6"
    />
    <path d="M13.6 18.4L16.6 21.4L22.8 15" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SandboxAttachIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Document sheet */}
    <path
      d="M10.5 6.5H21.5L26 11V26.5H10.5V6.5Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M21.5 6.5V11H26" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Paperclip */}
    <path
      d="M19.8 13.5L15.4 17.9C14.5 18.8 14.5 20.2 15.4 21.1C16.3 22 17.7 22 18.6 21.1L22.4 17.3C23.8 15.9 23.8 13.7 22.4 12.3C21 10.9 18.8 10.9 17.4 12.3L14.2 15.5"
      stroke="#0E8A86"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Sandbox tray */}
    <path d="M6.5 22.5H12.5L14 25.5H22L23.5 22.5H29.5V30H6.5V22.5Z" fill="#0E8A86" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
);

const NacHealthIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="5" y="7" width="23" height="16.5" rx="2.5" fill="#FFEDD5" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M8.5 15.5H12L14 11.5L16.8 19L19 14.2L20.8 15.5H24.5" stroke="#DF6B27" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 25.5H25L23.5 28.5H4.5L3 25.5Z" fill="#FDBA74" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="26.5" cy="24.5" r="5.8" fill="#DF6B27" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M24 24.6L25.7 26.3L29.2 22.7" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PortSecurityIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="5.5" y="7.5" width="25" height="21" rx="3" fill="#FB923C" stroke="#1E293B" strokeWidth="1.7" />
    <path
      d="M9.5 12H26.5V21.5H22.5V24.5H13.5V21.5H9.5V12Z"
      fill="#FFF7ED"
      stroke="#1E293B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M12.5 12V16M15.2 12V16M18 12V16M20.8 12V16M23.5 12V16" stroke="#C2410C" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const OobMgmtIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M15.6 5.5H20.4L21.3 8.8C22.2 9.1 23 9.5 23.7 10L26.9 8.6L29.8 11.5L28.4 14.7C28.9 15.4 29.3 16.2 29.6 17.1L32.8 18V22.8L29.6 23.7C29.3 24.6 28.9 25.4 28.4 26.1L29.8 29.3L26.9 32.2L23.7 30.8C23 31.3 22.2 31.7 21.3 32L20.4 35.2H15.6L14.7 32C13.8 31.7 13 31.3 12.3 30.8L9.1 32.2L6.2 29.3L7.6 26.1C7.1 25.4 6.7 24.6 6.4 23.7L3.2 22.8V18L6.4 17.1C6.7 16.2 7.1 15.4 7.6 14.7L6.2 11.5L9.1 8.6L12.3 10C13 9.5 13.8 9.1 14.7 8.8L15.6 5.5Z"
      transform="translate(0, -2) scale(0.95) translate(1, 1)"
      fill="#EA7A30"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="18" r="4.8" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.7" />
  </svg>
);

const DlpInspectIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path d="M23.5 23.5L30.5 30.5" stroke="#DF6B27" strokeWidth="4.2" strokeLinecap="round" />
    <path d="M23.5 23.5L30.5 30.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="16.2" cy="16.2" r="9.8" fill="#FB923C" stroke="#1E293B" strokeWidth="1.7" />
    <circle cx="16.2" cy="16.2" r="6.4" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.3" />
    <path d="M16.2 12.5V17.2" stroke="#C2410C" strokeWidth="2.3" strokeLinecap="round" />
    <circle cx="16.2" cy="20" r="1.2" fill="#C2410C" />
  </svg>
);

const EdrBlockIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M16.5 5.5L26.5 9.2V17.5C26.5 23.6 22.3 28 16.5 30.2C10.7 28 6.5 23.6 6.5 17.5V9.2L16.5 5.5Z"
      fill="#8B5CF6"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M16.5 8L24.2 10.9V17.3C24.2 22.1 20.9 25.8 16.5 27.6V8Z" fill="#7D3FA0" />
    <circle cx="25.5" cy="24.5" r="5.5" fill="#F3E8FF" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M22.2 27.8L28.8 21.2" stroke="#7D3FA0" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

const FimGpoIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path d="M7.5 6H20L24.5 10.5V28.5H7.5V6Z" fill="#EDE9FE" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M11 13H19M11 17.5H20.5M11 22H17" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" />
    {/* Padlock */}
    <path d="M22.2 21V18.8C22.2 17.2 23.5 16 25 16C26.5 16 27.8 17.2 27.8 18.8V21" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="20" y="20.8" width="10" height="8.5" rx="2" fill="#7D3FA0" stroke="#1E293B" strokeWidth="1.6" />
    <circle cx="25" cy="25" r="1.2" fill="#FFFFFF" />
  </svg>
);

const BrowserIsolationIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="4.5" y="7.5" width="27" height="21" rx="3" fill="#F5F3FF" stroke="#1E293B" strokeWidth="1.7" />
    <path d="M4.5 13H31.5" stroke="#1E293B" strokeWidth="1.5" />
    <rect x="4.5" y="7.5" width="27" height="5.5" rx="2.5" fill="#A855F7" stroke="#1E293B" strokeWidth="1.6" />
    <circle cx="8.2" cy="10.2" r="1" fill="#FFFFFF" />
    <circle cx="11.2" cy="10.2" r="1" fill="#FFFFFF" />
    <circle cx="14.2" cy="10.2" r="1" fill="#FFFFFF" />
    {/* Globe inside browser */}
    <circle cx="18" cy="20.7" r="5.2" fill="#DDD6FE" stroke="#6B21A8" strokeWidth="1.5" />
    <ellipse cx="18" cy="20.7" rx="2.4" ry="5.2" stroke="#6B21A8" strokeWidth="1.2" />
    <path d="M13 20.7H23" stroke="#6B21A8" strokeWidth="1.2" />
  </svg>
);

const AppAllowlistIcon45: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="5.5" y="6.5" width="22" height="22" rx="2.5" fill="#F5F3FF" stroke="#1E293B" strokeWidth="1.7" />
    <rect x="5.5" y="6.5" width="22" height="5" rx="2" fill="#9333EA" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M9.5 15.8L11 17.2L13.5 14.5M16 16H23.5" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 21.2L11 22.6L13.5 19.9M16 21.4H21.5" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="25.5" cy="25" r="5.5" fill="#7D3FA0" stroke="#1E293B" strokeWidth="1.6" />
    <path d="M23.1 25.1L24.7 26.7L28 23.3" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ============================================================================
   MEASURED CONNECTOR TYPES
   ============================================================================ */

interface MeasuredPath {
  id: string;
  d: string;
  color: string;
  dotFill: string;
  markerId: string;
  kind: 'flow' | 'branch';
  duration: number;
}

interface ConnectorGeometry {
  width: number;
  height: number;
  paths: MeasuredPath[];
}

/* ============================================================================
   MAIN STAGE COMPONENT — OBJECTIVE 4.5 (1:1 WITH 4.5-Enhancing-Enterprise-Security.jpg)
   ============================================================================ */

export const Objective45VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const overlaySvgRef = useRef<SVGSVGElement>(null);

  // Anchor refs for DOM-measured weaving stepped paths (ResizeObserver)
  const pill2Ref = useRef<HTMLDivElement>(null);
  const pill3Ref = useRef<HTMLDivElement>(null);
  const pill4Ref = useRef<HTMLDivElement>(null);
  const hero1Ref = useRef<HTMLButtonElement>(null);
  const hero2Ref = useRef<HTMLButtonElement>(null);
  const hero3Ref = useRef<HTMLButtonElement>(null);
  const hero4Ref = useRef<HTMLButtonElement>(null);

  const [connectors, setConnectors] = useState<ConnectorGeometry>({
    width: 0,
    height: 0,
    paths: [],
  });

  const recomputeConnectors = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setConnectors({ width: 0, height: 0, paths: [] });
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
        cx: r.left - sRect.left + r.width / 2,
        cy: r.top - sRect.top + r.height / 2,
        w: r.width,
        h: r.height,
      };
    };

    const p2 = rel(pill2Ref.current);
    const p3 = rel(pill3Ref.current);
    const p4 = rel(pill4Ref.current);
    const h1 = rel(hero1Ref.current);
    const h2 = rel(hero2Ref.current);
    const h3 = rel(hero3Ref.current);
    const h4 = rel(hero4Ref.current);

    if (!p2 || !p3 || !p4 || !h1 || !h2 || !h3 || !h4) return;

    // Lower channel cleanly between the 4 gate hero scenes and the 4x4 control lists
    const channelY = Math.max(h1.bottom, h2.bottom, h3.bottom, h4.bottom) + 19;

    // Build rounded stepped weaving conduit: exits bottom of Gate N -> lower channel -> rises in gap -> turns right into Gate N+1
    const makeWeaveFlow = (
      startX: number,
      startY: number,
      riserX: number,
      entryX: number,
      entryY: number,
    ) => {
      const rDown = Math.min(10, Math.max(4, (channelY - startY) * 0.45));
      const rUp = Math.min(10, Math.max(4, Math.abs(riserX - startX) * 0.25));
      const rTurn = Math.min(10, Math.max(4, Math.abs(entryX - riserX) * 0.42));
      return [
        `M ${startX.toFixed(1)} ${startY.toFixed(1)}`,
        `L ${startX.toFixed(1)} ${(channelY - rDown).toFixed(1)}`,
        `Q ${startX.toFixed(1)} ${channelY.toFixed(1)} ${(startX + rDown).toFixed(1)} ${channelY.toFixed(1)}`,
        `L ${(riserX - rUp).toFixed(1)} ${channelY.toFixed(1)}`,
        `Q ${riserX.toFixed(1)} ${channelY.toFixed(1)} ${riserX.toFixed(1)} ${(channelY - rUp).toFixed(1)}`,
        `L ${riserX.toFixed(1)} ${(entryY + rTurn).toFixed(1)}`,
        `Q ${riserX.toFixed(1)} ${entryY.toFixed(1)} ${(riserX + rTurn).toFixed(1)} ${entryY.toFixed(1)}`,
        `L ${entryX.toFixed(1)} ${entryY.toFixed(1)}`,
      ].join(' ');
    };

    // Build upper stepped checkpoint branch: rises from above Gate N+1 entry -> turns right into Gate N+1 Pill
    const makeHeaderBranch = (riserX: number, startY: number, targetX: number, targetY: number) => {
      const r = Math.min(12, Math.abs(startY - targetY) * 0.35, Math.abs(targetX - riserX) * 0.35);
      return [
        `M ${riserX.toFixed(1)} ${startY.toFixed(1)}`,
        `L ${riserX.toFixed(1)} ${(targetY + r).toFixed(1)}`,
        `Q ${riserX.toFixed(1)} ${targetY.toFixed(1)} ${(riserX + r).toFixed(1)} ${targetY.toFixed(1)}`,
        `L ${targetX.toFixed(1)} ${targetY.toFixed(1)}`,
      ].join(' ');
    };

    const riser12 = (h1.right + h2.left) / 2;
    const riser23 = (h2.right + h3.left) / 2;
    const riser34 = (h3.right + h4.left) / 2;

    const entryY2 = h2.top + h2.h * 0.52;
    const entryY3 = h3.top + h3.h * 0.52;
    const entryY4 = h4.top + h4.h * 0.52;

    const computed: MeasuredPath[] = [
      {
        id: 'flow-45-12',
        d: makeWeaveFlow(h1.left + h1.w * 0.44, h1.bottom + 1, riser12, h2.left + 8, entryY2),
        color: '#1E64B5',
        dotFill: '#60A5FA',
        markerId: 'arrowBlue45',
        kind: 'flow',
        duration: 2.8,
      },
      {
        id: 'branch-45-g2',
        d: makeHeaderBranch(riser12, entryY2 - 14, p2.left - 8, p2.cy),
        color: '#0E8A86',
        dotFill: '#2DD4BF',
        markerId: 'arrowTeal45',
        kind: 'branch',
        duration: 2.3,
      },
      {
        id: 'flow-45-23',
        d: makeWeaveFlow(h2.left + h2.w * 0.36, h2.bottom + 1, riser23, h3.left + 8, entryY3),
        color: '#0E8A86',
        dotFill: '#2DD4BF',
        markerId: 'arrowTeal45',
        kind: 'flow',
        duration: 2.9,
      },
      {
        id: 'branch-45-g3',
        d: makeHeaderBranch(riser23, entryY3 - 14, p3.left - 8, p3.cy),
        color: '#DF6B27',
        dotFill: '#FDBA74',
        markerId: 'arrowOrange45',
        kind: 'branch',
        duration: 2.3,
      },
      {
        id: 'flow-45-34',
        d: makeWeaveFlow(h3.left + h3.w * 0.44, h3.bottom + 1, riser34, h4.left + 8, entryY4),
        color: '#DF6B27',
        dotFill: '#FDBA74',
        markerId: 'arrowOrange45',
        kind: 'flow',
        duration: 2.85,
      },
      {
        id: 'branch-45-g4',
        d: makeHeaderBranch(riser34, entryY4 - 14, p4.left - 8, p4.cy),
        color: '#7D3FA0',
        dotFill: '#C084FC',
        markerId: 'arrowPurple45',
        kind: 'branch',
        duration: 2.3,
      },
    ];

    setConnectors({
      width: sRect.width,
      height: sRect.height,
      paths: computed,
    });
  }, []);

  useLayoutEffect(() => {
    recomputeConnectors();
    const ro = new ResizeObserver(() => recomputeConnectors());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeConnectors);
    const t = setTimeout(recomputeConnectors, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeConnectors);
      clearTimeout(t);
    };
  }, [recomputeConnectors]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeConnectors());
  }, [recomputeConnectors]);

  // GSAP Animations: verified paths, opacity=0 init, .progress(offset) pre-alignment, zero delay, zero stray (0,0) orbs
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      // 1. Measured inter-gate stepped paths
      const svgEl = overlaySvgRef.current;
      const svgVisible = svgEl && window.getComputedStyle(svgEl).display !== 'none';

      if (svgVisible && connectors.paths.length > 0) {
        connectors.paths.forEach((seg, segIdx) => {
          const pathEl = svgEl.querySelector<SVGPathElement>(`#${seg.id}`);
          const dAttr = pathEl?.getAttribute('d');
          if (!pathEl || !dAttr || dAttr.trim().length === 0) return;

          const orbOffsets = seg.kind === 'flow' ? [0.12 + segIdx * 0.04, 0.62 + segIdx * 0.04] : [0.32];
          orbOffsets.forEach((rawOffset, k) => {
            const dotEl = svgEl.querySelector<SVGCircleElement>(`.orb-45-${seg.id}-${k}`);
            if (!dotEl) return;
            const offset = rawOffset % 1;
            const tween = gsap.to(dotEl, {
              duration: seg.duration,
              repeat: -1,
              ease: 'none',
              motionPath: {
                path: pathEl,
                align: pathEl,
                alignOrigin: [0.5, 0.5],
              },
            });
            tween.progress(offset);
            gsap.set(dotEl, { opacity: 1 });
          });
        });
      }

      // 2. Subtle Gate 1 inflow/outflow arrow pulse
      gsap.fromTo(
        '.g1-flow-arrow',
        { x: -3, opacity: 0.55 },
        { x: 3, opacity: 1, duration: 1.35, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.18 },
      );

      // 3. Gate 2 email scanner vertical laser sweep
      gsap.fromTo(
        '.g2-scan-beam',
        { y: -22, opacity: 0.25 },
        { y: 24, opacity: 0.92, duration: 1.9, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      );

      // 4. Gate 3 NAC bus signal dash flow
      gsap.fromTo(
        '.g3-nac-cable',
        { strokeDashoffset: 36 },
        { strokeDashoffset: 0, duration: 1.6, repeat: -1, ease: 'none' },
      );

      // 5. Gate 4 purple endpoint arch verification scan
      gsap.fromTo(
        '.g4-arch-beam',
        { y: -20, opacity: 0.2 },
        { y: 22, opacity: 0.85, duration: 2.1, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      );
    },
    { scope: stageRef, dependencies: [animationsEnabled, connectors], revertOnUpdate: true },
  );

  const renderPillBadges = (conceptIds: string[]) => {
    const allMastered = conceptIds.every((id) => masteredIds.includes(id));
    const hasTrap = showExamTraps && conceptIds.some((id) => byId(id).isExamTrap);
    if (!allMastered && !hasTrap) return null;
    return (
      <div className="inline-flex items-center gap-1 ml-1.5">
        {allMastered && (
          <span
            className="w-4 h-4 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center shadow-xs ring-2 ring-white"
            title="Mastered"
          >
            <CheckCircle2 className="w-3 h-3" />
          </span>
        )}
        {hasTrap && (
          <span
            className="px-1.5 h-4 rounded-full bg-amber-500 text-white text-[8.5px] font-extrabold inline-flex items-center gap-0.5 shadow-xs ring-2 ring-white"
            title="Contains high-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  const gate1Items = [
    {
      icon: FirewallIcon45,
      title: 'Stateful Firewall',
      sub: '(Implicit Deny · NGFW & SSH/HTTPS)',
      conceptId: '4.5-secure-protocols-firewalls',
      step: 1,
      trapTag: 'Port ≠ Encryption',
    },
    {
      icon: WafIcon45,
      title: 'WAF',
      sub: '(Blocks SQLi & XSS · Layer-7 DPI)',
      conceptId: '4.5-secure-protocols-firewalls',
      step: 1,
    },
    {
      icon: UrlFilterIcon45,
      title: 'URL / Content Filtering',
      sub: '(Explicit/Transparent Proxy · 5-Tier)',
      conceptId: '4.5-secure-protocols-firewalls',
      step: 2,
    },
    {
      icon: DnsSinkholeIcon45,
      title: 'DNS Sinkholing',
      sub: '(C2 Block · DNSSEC & DoH/DoT)',
      conceptId: '4.5-secure-protocols-firewalls',
      step: 3,
    },
  ];

  const gate2Items = [
    {
      icon: SpfIcon45,
      title: 'SPF',
      sub: '(Authorized Servers/Domains · TXT)',
      conceptId: '4.5-email-dns-auth',
      step: 1,
    },
    {
      icon: DkimIcon45,
      title: 'DKIM',
      sub: '(Crypto Signature · DNS Public Key)',
      conceptId: '4.5-email-dns-auth',
      step: 2,
    },
    {
      icon: DmarcIcon45,
      title: 'DMARC',
      sub: '(None / Quarantine / Reject + Reports)',
      conceptId: '4.5-email-dns-auth',
      step: 3,
      trapTag: 'Start p=none',
    },
    {
      icon: SandboxAttachIcon45,
      title: 'Attachment Sandboxing',
      sub: '(On-Prem & Cloud Mail Gateway)',
      conceptId: '4.5-email-dns-auth',
      step: 0,
    },
  ];

  const gate3Items = [
    {
      icon: NacHealthIcon45,
      title: '802.1X NAC',
      sub: '(Persistent / Dissolvable / Agentless)',
      conceptId: '4.5-xdr-uba-nac-models',
      step: 2,
      trapTag: 'Auth ≠ Posture',
    },
    {
      icon: PortSecurityIcon45,
      title: 'Port Security',
      sub: '(MAC Filtering / DHCP Snooping)',
      conceptId: '4.5-xdr-uba-nac-models',
      step: 3,
    },
    {
      icon: OobMgmtIcon45,
      title: 'Out-of-Band Admin Mgmt (OOB)',
      sub: '(Isolated Management Console)',
      conceptId: '4.5-xdr-uba-nac-models',
      step: 3,
    },
    {
      icon: DlpInspectIcon45,
      title: '3-State DLP Inspection',
      sub: '(In Use · In Motion · At Rest)',
      conceptId: '4.5-dlp-three-states',
      step: 0,
      trapTag: 'USB = In Use',
    },
  ];

  const gate4Items = [
    {
      icon: EdrBlockIcon45,
      title: 'XDR / EDR & UBA',
      sub: '(Behavioral Blocking & Rollback)',
      conceptId: '4.5-xdr-uba-nac-models',
      step: 0,
    },
    {
      icon: FimGpoIcon45,
      title: 'FIM / SELinux / AD GPO',
      sub: '(SFC/Tripwire · MAC › DAC · MDM)',
      conceptId: '4.5-fim-selinux-ad',
      step: 2,
      trapTag: 'SELinux = MAC',
    },
    {
      icon: BrowserIsolationIcon45,
      title: 'Browser Isolation',
      sub: '(Sandboxed Remote Web Execution)',
      conceptId: '4.5-fim-selinux-ad',
      step: 0,
    },
    {
      icon: AppAllowlistIcon45,
      title: 'App Allowlisting',
      sub: '(Approved Hash & Binary Execution)',
      conceptId: '4.5-fim-selinux-ad',
      step: 3,
    },
  ];

  const renderControlRow = (
    item: {
      icon: React.FC;
      title: string;
      sub: string;
      conceptId: string;
      step: number;
      trapTag?: string;
    },
    accent: { hoverBorder: string; hoverBg: string; arrowColor: string; titleHover: string },
  ) => {
    const Icon = item.icon;
    const isMastered = masteredIds.includes(item.conceptId);
    return (
      <motion.button
        key={item.title}
        type="button"
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => onSelectConcept(byId(item.conceptId), item.step)}
        className={`group relative w-full rounded-[11px] border border-transparent bg-white/65 hover:bg-white ${accent.hoverBorder} ${accent.hoverBg} px-2.5 py-2 text-left transition-all duration-150 flex items-center gap-2.5 cursor-pointer shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-sm`}
      >
        <Icon />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-[12.5px] font-bold text-[#0F172A] ${accent.titleHover} transition-colors leading-tight`}>
              {item.title}
            </span>
            {showExamTraps && item.trapTag && (
              <span className="px-1.5 py-[1px] rounded bg-amber-100 border border-amber-300 text-amber-900 text-[8.5px] font-extrabold tracking-tight leading-tight">
                {item.trapTag}
              </span>
            )}
          </div>
          <div className="text-[10.8px] text-[#475569] leading-snug mt-0.5">{item.sub}</div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {isMastered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
          <ArrowUpRight
            className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${accent.arrowColor}`}
          />
        </div>
      </motion.button>
    );
  };

  return (
    <div ref={stageRef} className="relative w-full max-w-[1350px] mx-auto px-3 sm:px-5 pt-1 pb-16">
      {/* ====================================================================
          COMPACT CHECKPOINT DIAGRAM FLOW SUB-BANNER (No duplicate main header)
         ==================================================================== */}
      <div className="relative z-20 flex flex-col items-center justify-center mb-3.5 text-center">
        <div className="text-[12.5px] font-bold tracking-[0.06em] text-[#334155] uppercase">
          4-GATE SECURITY CHECKPOINT DIAGRAM
        </div>
        <div className="mt-1 inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[0.05em] text-[#1E293B] uppercase">
          <span className="text-[#1E64B5]">TRAFFIC INFLOW</span>
          <svg viewBox="0 0 34 12" className="w-8 h-3 shrink-0" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="inflowBannerGrad45" x1="0" y1="6" x2="34" y2="6" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E64B5" />
                <stop offset="50%" stopColor="#0E8A86" />
                <stop offset="100%" stopColor="#7D3FA0" />
              </linearGradient>
            </defs>
            <path d="M1 6H27" stroke="url(#inflowBannerGrad45)" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M24 2L31.5 6L24 10Z" fill="#7D3FA0" />
          </svg>
          <span className="text-[#7D3FA0]">PROTECTED ENTERPRISE ASSETS</span>
        </div>
      </div>

      {/* ====================================================================
          DOM-MEASURED (ResizeObserver) WEAVING STEPPED PATHS OVERLAY (z-10 behind cards/text)
         ==================================================================== */}
      {connectors.width > 0 && connectors.paths.length > 0 && (
        <svg
          ref={overlaySvgRef}
          width={connectors.width}
          height={connectors.height}
          viewBox={`0 0 ${connectors.width} ${connectors.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <marker id="arrowBlue45" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.2 L 9 5 L 0 8.8 Z" fill="#1E64B5" />
            </marker>
            <marker id="arrowTeal45" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.2 L 9 5 L 0 8.8 Z" fill="#0E8A86" />
            </marker>
            <marker id="arrowOrange45" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.2 L 9 5 L 0 8.8 Z" fill="#DF6B27" />
            </marker>
            <marker id="arrowPurple45" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.2 L 9 5 L 0 8.8 Z" fill="#7D3FA0" />
            </marker>
            <filter id="orbGlow45" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {connectors.paths.map((seg) => {
            const orbCount = seg.kind === 'flow' ? 2 : 1;
            return (
              <g key={seg.id}>
                {/* Subtle white blueprint halo under line for crisp legibility */}
                <path d={seg.d} stroke="#F3F7FB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />
                <path
                  id={seg.id}
                  d={seg.d}
                  stroke={seg.color}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  markerEnd={`url(#${seg.markerId})`}
                />
                {animationsEnabled &&
                  Array.from({ length: orbCount }).map((_, k) => (
                    <circle
                      key={`${seg.id}-orb-${k}`}
                      className={`orb-45-${seg.id}-${k}`}
                      r={seg.kind === 'flow' ? 4.1 : 3.4}
                      fill={seg.dotFill}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      opacity={0}
                      filter="url(#orbGlow45)"
                    />
                  ))}
              </g>
            );
          })}
        </svg>
      )}

      {/* ====================================================================
          4-GATE HORIZONTAL SECURITY CHECKPOINT GRID
         ==================================================================== */}
      <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.08fr] gap-6 lg:gap-7 items-start">
        {/* ==================================================================
            GATE 1: PERIMETER GATE (BLUE)
           ================================================================== */}
        <section className="flex flex-col items-center">
          {/* Pill & Title */}
          <div className="flex items-center justify-center mb-1.5">
            <span className="inline-flex items-center justify-center h-[30px] px-5 rounded-full bg-gradient-to-b from-[#2672C9] to-[#1B5AA6] text-white text-[13px] font-extrabold tracking-[0.05em] uppercase shadow-[0_3px_10px_rgba(30,100,181,0.28)]">
              GATE 1
            </span>
            {renderPillBadges(['4.5-secure-protocols-firewalls'])}
          </div>
          <h2 className="text-[14px] font-extrabold tracking-[0.03em] text-[#0F172A] uppercase text-center mb-2">
            PERIMETER GATE
          </h2>

          {/* Gate 1 Hero Scene: Inflow Arrows -> Hero Checkpoint Gate PNG -> Outflow Arrows */}
          <motion.button
            ref={hero1Ref}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('4.5-secure-protocols-firewalls'), 0)}
            aria-label="Inspect Gate 1 Perimeter Security, Secure Protocols, and Firewall Rules"
            className="group relative w-full h-[150px] rounded-[14px] px-1 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E64B5] hover:bg-blue-50/40 transition-colors"
          >
            {/* Left Traffic Inflow Arrows */}
            <svg viewBox="0 0 42 74" className="w-9 h-[70px] shrink-0 -mr-1" fill="none" aria-hidden="true">
              <g className="g1-flow-arrow">
                <path d="M7 22H31" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M27 18L33 22L27 26" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <g className="g1-flow-arrow">
                <path d="M2 37H35" stroke="#1E64B5" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M29 31.8L38 37L29 42.2Z" fill="#1E64B5" />
              </g>
              <g className="g1-flow-arrow">
                <path d="M7 52H31" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M27 48L33 52L27 56" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>

            {/* Studio Transparent Hero Asset */}
            <img
              src="/assets/hero-45-checkpoint-gate.png"
              alt="Perimeter Security Checkpoint Gate with Guardhouse and Barrier"
              className="max-h-[140px] max-w-[196px] w-auto object-contain drop-shadow-[0_6px_14px_rgba(30,100,181,0.18)] group-hover:drop-shadow-[0_8px_18px_rgba(30,100,181,0.28)] transition-all"
            />

            {/* Right Filtered Outflow Arrows */}
            <svg viewBox="0 0 42 74" className="w-9 h-[70px] shrink-0 -ml-1" fill="none" aria-hidden="true">
              <g className="g1-flow-arrow">
                <path d="M6 22H30" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M26 18L32 22L26 26" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <g className="g1-flow-arrow">
                <path d="M3 37H35" stroke="#1E64B5" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M29 31.8L38 37L29 42.2Z" fill="#1E64B5" />
              </g>
              <g className="g1-flow-arrow">
                <path d="M6 52H30" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M26 48L32 52L26 56" stroke="#64748B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </motion.button>

          {/* Dedicated open blueprint channel for weaving Blue stepped conduit */}
          <div className="h-[38px] w-full" aria-hidden="true" />

          {/* Gate 1 Controls List */}
          <div className="w-full space-y-2 pt-1.5">
            {gate1Items.map((item) =>
              renderControlRow(item, {
                hoverBorder: 'hover:border-[#3B82F6]',
                hoverBg: 'hover:bg-[#F8FBFF]',
                arrowColor: 'text-[#1E64B5]',
                titleHover: 'group-hover:text-[#1E64B5]',
              }),
            )}
          </div>
        </section>

        {/* ==================================================================
            GATE 2: EMAIL AUTH GATE (TEAL)
           ================================================================== */}
        <section className="flex flex-col items-center">
          {/* Pill & Title */}
          <div className="flex items-center justify-center mb-1.5">
            <div
              ref={pill2Ref}
              className="inline-flex items-center justify-center h-[30px] px-5 rounded-full bg-gradient-to-b from-[#139E9A] to-[#0B7774] text-white text-[13px] font-extrabold tracking-[0.05em] uppercase shadow-[0_3px_10px_rgba(14,138,134,0.28)]"
            >
              GATE 2
            </div>
            {renderPillBadges(['4.5-email-dns-auth'])}
          </div>
          <h2 className="text-[14px] font-extrabold tracking-[0.03em] text-[#0F172A] uppercase text-center mb-2">
            EMAIL AUTH GATE
          </h2>

          {/* Gate 2 Hero Scene: Envelope -> 3D Teal Scanner Arch -> SPF -> DKIM -> DMARC */}
          <motion.button
            ref={hero2Ref}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('4.5-email-dns-auth'), 0)}
            aria-label="Inspect Gate 2 Email Authentication: SPF, DKIM, and DMARC DNS TXT records"
            className="group relative w-full h-[150px] rounded-[14px] px-1 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A86] hover:bg-teal-50/40 transition-colors"
          >
            <svg viewBox="0 0 282 140" className="w-full h-full max-w-[280px]" fill="none">
              <defs>
                <linearGradient id="tealArchFront45" x1="60" y1="18" x2="112" y2="122" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2DD4BF" />
                  <stop offset="55%" stopColor="#0E8A86" />
                  <stop offset="100%" stopColor="#0F766E" />
                </linearGradient>
                <linearGradient id="tealScanLaser45" x1="68" y1="70" x2="106" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Incoming Envelope */}
              <g transform="translate(8, 56)">
                <rect x="0" y="0" width="44" height="31" rx="3.5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.9" />
                <path d="M2 2.5L22 18L42 2.5" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M2 28.5L15 16M42 28.5L29 16" stroke="#94A3B8" strokeWidth="1.3" />
              </g>

              {/* 3D Isometric Teal Scanner Arch */}
              {/* Rear right pillar */}
              <path d="M96 32L110 24V104L96 112V32Z" fill="#0B6B68" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              {/* Arch inner top */}
              <path d="M62 28L98 10L110 17L74 35L62 28Z" fill="#5EEAD4" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              {/* Front left pillar */}
              <path d="M62 28L74 35V122L62 115V28Z" fill="url(#tealArchFront45)" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              {/* Inner front side depth */}
              <path d="M74 35L82 31V118L74 122V35Z" fill="#115E59" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />
              {/* Base pads */}
              <path d="M56 117L74 126L84 121L66 112Z" fill="#0E8A86" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M90 105L106 113L116 108L100 100Z" fill="#0B6B68" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />

              {/* Animated Teal Scan Beam inside Arch */}
              <g className="g2-scan-beam">
                <rect x="75" y="66" width="27" height="5" rx="2.5" fill="url(#tealScanLaser45)" />
                <line x1="76" y1="68.5" x2="101" y2="68.5" stroke="#99F6E4" strokeWidth="1.4" />
              </g>

              {/* SPF Scalloped Badge */}
              <g transform="translate(115, 72)">
                <circle r="21" fill="#14B8A6" stroke="#1E293B" strokeWidth="1.8" strokeDasharray="5 2.2" />
                <circle r="17.5" fill="#0E8A86" stroke="#CCFBF1" strokeWidth="1.2" />
                <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="10.5" fontWeight="900" fontFamily="Inter, sans-serif">
                  SPF
                </text>
              </g>

              {/* Arrow SPF -> DKIM */}
              <path d="M139 72H152" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M148.5 68L154.5 72L148.5 76" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

              {/* DKIM Scalloped Badge */}
              <g transform="translate(178, 72)">
                <circle r="21" fill="#14B8A6" stroke="#1E293B" strokeWidth="1.8" strokeDasharray="5 2.2" />
                <circle r="17.5" fill="#0E8A86" stroke="#CCFBF1" strokeWidth="1.2" />
                <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="9.8" fontWeight="900" fontFamily="Inter, sans-serif">
                  DKIM
                </text>
              </g>

              {/* Arrow DKIM -> DMARC */}
              <path d="M202 72H215" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M211.5 68L217.5 72L211.5 76" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

              {/* DMARC Scalloped Badge */}
              <g transform="translate(244, 72)">
                <circle r="22.5" fill="#0F766E" stroke="#1E293B" strokeWidth="1.8" strokeDasharray="5.2 2.2" />
                <circle r="19" fill="#0D9488" stroke="#99F6E4" strokeWidth="1.3" />
                <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="8.8" fontWeight="900" fontFamily="Inter, sans-serif">
                  DMARC
                </text>
              </g>
            </svg>
          </motion.button>

          {/* Dedicated open blueprint channel for weaving Teal stepped conduit */}
          <div className="h-[38px] w-full" aria-hidden="true" />

          {/* Gate 2 Controls List with crisp divider centered in column gap */}
          <div className="w-full space-y-2 pt-1.5 lg:border-l lg:border-slate-200/90 lg:pl-3.5 lg:-ml-3.5">
            {gate2Items.map((item) =>
              renderControlRow(item, {
                hoverBorder: 'hover:border-[#0E8A86]',
                hoverBg: 'hover:bg-[#F3FCFB]',
                arrowColor: 'text-[#0E8A86]',
                titleHover: 'group-hover:text-[#0B7774]',
              }),
            )}
          </div>
        </section>

        {/* ==================================================================
            GATE 3: INTERNAL NETWORK GATE (ORANGE)
           ================================================================== */}
        <section className="flex flex-col items-center">
          {/* Pill & Title */}
          <div className="flex items-center justify-center mb-1.5">
            <div
              ref={pill3Ref}
              className="inline-flex items-center justify-center h-[30px] px-5 rounded-full bg-gradient-to-b from-[#EB7A2F] to-[#D45B18] text-white text-[13px] font-extrabold tracking-[0.05em] uppercase shadow-[0_3px_10px_rgba(223,107,39,0.28)]"
            >
              GATE 3
            </div>
            {renderPillBadges(['4.5-xdr-uba-nac-models', '4.5-dlp-three-states'])}
          </div>
          <h2 className="text-[14px] font-extrabold tracking-[0.03em] text-[#0F172A] uppercase text-center mb-2">
            INTERNAL NETWORK GATE
          </h2>

          {/* Gate 3 Hero Scene: Network Switch -> Orange NAC Boom Barrier -> Laptop + Mobile */}
          <motion.button
            ref={hero3Ref}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('4.5-xdr-uba-nac-models'), 2)}
            aria-label="Inspect Gate 3 Internal Network Security: 802.1X, NAC Posture Models, and 3-State DLP"
            className="group relative w-full h-[150px] rounded-[14px] px-1 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF6B27] hover:bg-orange-50/40 transition-colors"
          >
            <svg viewBox="0 0 282 140" className="w-full h-full max-w-[280px]" fill="none">
              <defs>
                <linearGradient id="orangePostGrad45" x1="94" y1="36" x2="180" y2="122" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#C2410C" />
                </linearGradient>
              </defs>

              {/* Arching Orange Network Bus Cable */}
              <path
                d="M40 60V38C40 33 44 29 49 29H224C229 29 233 33 233 38V50"
                stroke="#FDBA74"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                className="g3-nac-cable"
                d="M40 60V38C40 33 44 29 49 29H224C229 29 233 33 233 38V50"
                stroke="#DF6B27"
                strokeWidth="2.2"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              {/* Horizontal link cable through barrier */}
              <path d="M72 74H204" stroke="#DF6B27" strokeWidth="2.4" />

              {/* Left Network Switch Chassis */}
              <g transform="translate(8, 56)">
                <path d="M6 0H56L64 11H0L6 0Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
                <rect x="0" y="11" width="64" height="17" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.7" />
                <circle cx="9" cy="19.5" r="2.3" fill="#22C55E" stroke="#1E293B" strokeWidth="1" />
                <rect x="20" y="15.5" width="6" height="7" rx="1" fill="#1E293B" />
                <rect x="28.5" y="15.5" width="6" height="7" rx="1" fill="#1E293B" />
                <rect x="37" y="15.5" width="6" height="7" rx="1" fill="#1E293B" />
                <rect x="45.5" y="15.5" width="6" height="7" rx="1" fill="#1E293B" />
                <rect x="55" y="17" width="4.5" height="4.5" rx="0.8" fill="#DF6B27" />
              </g>

              {/* Rear Right Barrier Pillar */}
              <path d="M158 34L172 28L182 34V94L168 100L158 94V34Z" fill="url(#orangePostGrad45)" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M168 40V100" stroke="#1E293B" strokeWidth="1.5" />

              {/* Diagonal Striped Boom Barrier Arm */}
              <path d="M114 78L165 44L172 52L121 86Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M126 70L136 63L142 71L132 78Z" fill="#DF6B27" />
              <path d="M146 57L156 50L162 58L152 65Z" fill="#DF6B27" />

              {/* Front Left Barrier Pillar */}
              <path d="M96 62L110 56L122 63V118L108 124L96 117V62Z" fill="url(#orangePostGrad45)" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M108 69V124" stroke="#1E293B" strokeWidth="1.5" />
              <rect x="100" y="72" width="4.5" height="12" rx="2" fill="#FED7AA" stroke="#1E293B" strokeWidth="1.1" />

              {/* Right Corporate Laptop + Mobile Endpoint */}
              <g transform="translate(202, 50)">
                <rect x="4" y="0" width="48" height="33" rx="3.2" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
                <rect x="8.5" y="4" width="39" height="25" rx="1.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.1" />
                <path d="M0 33H56L52 39H4L0 33Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
                {/* Mobile Device */}
                <rect x="48" y="16" width="21" height="35" rx="3.2" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
                <rect x="51" y="20" width="15" height="24" rx="1.2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
                <circle cx="58.5" cy="47.5" r="1.4" fill="#1E293B" />
              </g>
            </svg>
          </motion.button>

          {/* Dedicated open blueprint channel for weaving Orange stepped conduit */}
          <div className="h-[38px] w-full" aria-hidden="true" />

          {/* Gate 3 Controls List with crisp divider centered in column gap */}
          <div className="w-full space-y-2 pt-1.5 lg:border-l lg:border-slate-200/90 lg:pl-3.5 lg:-ml-3.5">
            {gate3Items.map((item) =>
              renderControlRow(item, {
                hoverBorder: 'hover:border-[#DF6B27]',
                hoverBg: 'hover:bg-[#FFF9F4]',
                arrowColor: 'text-[#DF6B27]',
                titleHover: 'group-hover:text-[#C2410C]',
              }),
            )}
          </div>
        </section>

        {/* ==================================================================
            GATE 4: ENDPOINT HARDENING GATE (PURPLE)
           ================================================================== */}
        <section className="flex flex-col items-center">
          {/* Pill & Title */}
          <div className="flex items-center justify-center mb-1.5">
            <div
              ref={pill4Ref}
              className="inline-flex items-center justify-center h-[30px] px-5 rounded-full bg-gradient-to-b from-[#8B48B3] to-[#6B2D90] text-white text-[13px] font-extrabold tracking-[0.05em] uppercase shadow-[0_3px_10px_rgba(125,63,160,0.28)]"
            >
              GATE 4
            </div>
            {renderPillBadges(['4.5-fim-selinux-ad'])}
          </div>
          <h2 className="text-[14px] font-extrabold tracking-[0.03em] text-[#0F172A] uppercase text-center mb-2">
            ENDPOINT HARDENING GATE
          </h2>

          {/* Gate 4 Hero Scene: Hardened Laptop + Shield -> Purple Arch -> PROTECTED ENTERPRISE ASSETS */}
          <motion.button
            ref={hero4Ref}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectConcept(byId('4.5-fim-selinux-ad'), 0)}
            aria-label="Inspect Gate 4 Endpoint Hardening: XDR/EDR, FIM, SELinux MAC, and AD GPO"
            className="group relative w-full h-[150px] rounded-[14px] px-1 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0] hover:bg-purple-50/40 transition-colors"
          >
            <svg viewBox="0 0 306 140" className="w-full h-full max-w-[304px]" fill="none">
              <defs>
                <linearGradient id="purpleArchFront45" x1="142" y1="16" x2="196" y2="124" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="55%" stopColor="#7D3FA0" />
                  <stop offset="100%" stopColor="#581C87" />
                </linearGradient>
                <linearGradient id="purpleBeam45" x1="150" y1="70" x2="188" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#A855F7" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#E9D5FF" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Hardened Laptop with Shield + Lock */}
              <g transform="translate(8, 30)">
                <rect x="10" y="0" width="110" height="72" rx="5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" />
                <rect x="16" y="6" width="98" height="60" rx="2.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.2" />
                <path d="M0 72H130L125 80H5L0 72Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
                <rect x="52" y="72" width="26" height="3.2" rx="1.4" fill="#64748B" />

                {/* Purple Shield inside Laptop Screen */}
                <path
                  d="M62 14L82 21.5V37C82 48.2 73.5 56.5 62 60.5C50.5 56.5 42 48.2 42 37V21.5L62 14Z"
                  fill="#8B5CF6"
                  stroke="#1E293B"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M62 17.5L78.5 23.8V36.8C78.5 46.2 71.5 53.3 62 56.8V17.5Z" fill="#7D3FA0" />
                <path d="M54 37.5L59.5 43L71 31" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Mini Padlock overlapping bottom-right of shield */}
                <path d="M77 41V37.8C77 35.6 78.8 33.8 81 33.8C83.2 33.8 85 35.6 85 37.8V41" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
                <rect x="73.5" y="40.5" width="15" height="13" rx="2.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.7" />
                <circle cx="81" cy="46.5" r="1.7" fill="#1E293B" />
              </g>

              {/* 3D Isometric Purple Checkpoint Portal Arch */}
              <path d="M174 30L188 22V104L174 112V30Z" fill="#581C87" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M140 26L176 8L188 15L152 33L140 26Z" fill="#D8B4FE" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M140 26L152 33V122L140 115V26Z" fill="url(#purpleArchFront45)" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M152 33L160 29V118L152 122V33Z" fill="#6B21A8" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M134 117L152 126L162 121L144 112Z" fill="#7D3FA0" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M168 105L184 113L194 108L178 100Z" fill="#581C87" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />

              {/* Animated Purple Verification Beam */}
              <g className="g4-arch-beam">
                <rect x="153" y="66" width="26" height="5" rx="2.5" fill="url(#purpleBeam45)" />
                <line x1="154" y1="68.5" x2="178" y2="68.5" stroke="#F3E8FF" strokeWidth="1.4" />
              </g>

              {/* Purple Arrow exiting Arch -> Protected Enterprise Assets */}
              <path d="M164 70H214" stroke="#7D3FA0" strokeWidth="3" strokeLinecap="round" />
              <path d="M208 64.5L218 70L208 75.5Z" fill="#7D3FA0" />

              {/* PROTECTED ENTERPRISE ASSETS Label */}
              <text x="262" y="55" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900" fontFamily="Inter, sans-serif">
                PROTECTED
              </text>
              <text x="262" y="71" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900" fontFamily="Inter, sans-serif">
                ENTERPRISE
              </text>
              <text x="262" y="87" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900" fontFamily="Inter, sans-serif">
                ASSETS
              </text>
            </svg>
          </motion.button>

          {/* Dedicated open blueprint channel */}
          <div className="h-[38px] w-full" aria-hidden="true" />

          {/* Gate 4 Controls List with crisp divider centered in column gap */}
          <div className="w-full space-y-2 pt-1.5 lg:border-l lg:border-slate-200/90 lg:pl-3.5 lg:-ml-3.5">
            {gate4Items.map((item) =>
              renderControlRow(item, {
                hoverBorder: 'hover:border-[#7D3FA0]',
                hoverBg: 'hover:bg-[#FAF5FF]',
                arrowColor: 'text-[#7D3FA0]',
                titleHover: 'group-hover:text-[#6B21A8]',
              }),
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

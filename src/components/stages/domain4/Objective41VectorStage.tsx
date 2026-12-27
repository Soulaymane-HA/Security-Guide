import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BespokeStageProps } from '../../../data/types';
import { OBJ_4_1 } from '../../../data/objectives/domain4/obj_4_1';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_4_1.concepts.find((c) => c.id === id) ?? OBJ_4_1.concepts[0];

/* ============================================================================
 * Custom Duotone Header Icons (1:1 with 4.1-Securing-Computing-Resources.jpg)
 * ========================================================================== */

const EndpointsHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 54 46" className="w-[46px] h-[40px] shrink-0" fill="none" aria-hidden="true">
    {/* 3-tier server rack */}
    <rect x="4" y="4" width="28" height="9" rx="2.2" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="1.9" />
    <circle cx="9" cy="8.5" r="1.4" fill="#1E64B5" />
    <path d="M19 8.5H27.5" stroke="#3B82F6" strokeWidth="1.9" strokeLinecap="round" />

    <rect x="4" y="15" width="28" height="9" rx="2.2" fill="#BFDBFE" stroke="#1E40AF" strokeWidth="1.9" />
    <circle cx="9" cy="19.5" r="1.4" fill="#1E64B5" />
    <path d="M19 19.5H27.5" stroke="#2563EB" strokeWidth="1.9" strokeLinecap="round" />

    <rect x="4" y="26" width="24" height="9" rx="2.2" fill="#93C5FD" stroke="#1E40AF" strokeWidth="1.9" />
    <circle cx="9" cy="30.5" r="1.4" fill="#1E40AF" />

    {/* Overlapping laptop */}
    <rect x="23" y="21" width="24" height="16" rx="2.2" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.9" />
    <rect x="26" y="24" width="18" height="10" rx="1" fill="#DBEAFE" />
    <path d="M29 27.5H39M29 30.8H35.5" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
    <path
      d="M19.5 37.5H50.5L48.2 41.8H21.8L19.5 37.5Z"
      fill="#60A5FA"
      stroke="#1E40AF"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const MobileHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 54 46" className="w-[46px] h-[40px] shrink-0" fill="none" aria-hidden="true">
    {/* Back tablet */}
    <rect x="19" y="4" width="27" height="36" rx="3.8" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
    <rect x="22.5" y="8" width="20" height="26" rx="1.4" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="1.4" />
    <circle cx="32.5" cy="37" r="1.3" fill="#0F766E" />
    <path d="M26 13.5H37M26 17.5H34.5" stroke="#5EEAD4" strokeWidth="1.8" strokeLinecap="round" />

    {/* Front overlapping smartphone */}
    <rect x="8" y="13" width="18" height="29" rx="3.2" fill="#99F6E4" stroke="#0F766E" strokeWidth="2" />
    <rect x="10.8" y="17" width="12.4" height="19.5" rx="1.2" fill="#FFFFFF" />
    <path d="M14.5 15.2H19.5" stroke="#0F766E" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="17" cy="39.2" r="1.2" fill="#0F766E" />
  </svg>
);

const WirelessHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 54 46" className="w-[46px] h-[40px] shrink-0" fill="none" aria-hidden="true">
    {/* Wi-Fi arcs */}
    <path d="M16.5 13C22.4 7.8 31.6 7.8 37.5 13" stroke="#EA580C" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M20.5 17C24.2 13.8 29.8 13.8 33.5 17" stroke="#F97316" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M24.2 21C25.8 19.6 28.2 19.6 29.8 21" stroke="#FB923C" strokeWidth="2.1" strokeLinecap="round" />

    {/* Dual antennas */}
    <path d="M14.5 28L10 10.5" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="9.8" cy="9.8" r="1.8" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.4" />
    <path d="M39.5 28L44 10.5" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="44.2" cy="9.8" r="1.8" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.4" />

    {/* Router body */}
    <rect x="6" y="27.5" width="42" height="12" rx="3.2" fill="#FFEDD5" stroke="#C2410C" strokeWidth="2" />
    <rect x="9.5" y="31" width="35" height="5" rx="1.5" fill="#FDBA74" fillOpacity="0.65" />
    <circle cx="13.5" cy="33.5" r="1.7" fill="#EA580C" />
    <circle cx="19" cy="33.5" r="1.4" fill="#C2410C" />
    <path d="M32 33.5H41" stroke="#C2410C" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 3" />
    <path d="M11 39.5V42M43 39.5V42" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const AppsCloudHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 54 46" className="w-[46px] h-[40px] shrink-0" fill="none" aria-hidden="true">
    {/* Cloud silhouette */}
    <path
      d="M14 33H40C44.8 33 48.5 29.5 48.5 25C48.5 20.9 45.2 17.6 41 17.2C39.6 11.4 34.4 7.2 28 7.2C22.4 7.2 17.6 10.5 15.8 15.2C10.8 15.8 7 19.8 7 24.7C7 29.4 10.2 33 14 33Z"
      fill="#F3E8FF"
      stroke="#6B21A8"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Code window */}
    <rect x="17" y="21" width="23" height="19" rx="2.6" fill="#FFFFFF" stroke="#6B21A8" strokeWidth="1.9" />
    <path d="M17 26H40" stroke="#A855F7" strokeWidth="1.6" />
    <circle cx="20.2" cy="23.5" r="0.9" fill="#7D3FA0" />
    <circle cx="23" cy="23.5" r="0.9" fill="#A855F7" />
    <circle cx="25.8" cy="23.5" r="0.9" fill="#C084FC" />
    {/* Crisp vector </> brackets */}
    <path d="M24.2 30.2L21.4 33L24.2 35.8" stroke="#6B21A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M32.8 30.2L35.6 33L32.8 35.8" stroke="#6B21A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M29.6 29.5L27.4 36.5" stroke="#9333EA" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
 * Custom Mini Duotone Row Icons (1:1 matching every bullet icon in 4.1 .jpg)
 * ========================================================================== */

const ShieldCheckMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M12 3L19.5 6V12.2C19.5 16.8 16.3 19.9 12 21.5C7.7 19.9 4.5 16.8 4.5 12.2V6L12 3Z"
      fill="#DBEAFE"
      stroke="#1E64B5"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M8.8 12.3L11 14.5L15.4 9.8" stroke="#1E40AF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HostFirewallMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M12.2 3.2C12.2 3.2 16.8 6.8 16.8 11.4C16.8 12.3 16.6 13.1 16.2 13.8C17.4 13.1 18.2 11.8 18.4 10.4C19.6 11.8 20.2 13.4 20.2 15C20.2 18.6 16.8 21 12.2 21C7.6 21 4.2 18.4 4.2 14.6C4.2 10.6 7.8 7.5 12.2 3.2Z"
      fill="#BFDBFE"
      stroke="#1E64B5"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M12.2 11.5C13.7 13 14.5 14.4 14.5 15.8C14.5 17.2 13.4 18.2 12.1 18.2C10.8 18.2 9.8 17.2 9.8 15.8C9.8 14.6 10.7 13.2 12.2 11.5Z"
      fill="#FFFFFF"
      stroke="#1E40AF"
      strokeWidth="1.4"
    />
  </svg>
);

const DiskEncryptMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path d="M5 13L7 6.5H17L19 13" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="4" y="13" width="16" height="6.5" rx="2" fill="#93C5FD" stroke="#1E40AF" strokeWidth="1.6" />
    <circle cx="8" cy="16.2" r="1.1" fill="#1E40AF" />
    <rect x="14.5" y="14.5" width="6.5" height="5.5" rx="1.2" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.1" />
    <path d="M16.2 14.5V13.1C16.2 12.2 16.9 11.5 17.8 11.5C18.6 11.5 19.3 12.2 19.3 13.1V14.5" stroke="#1E40AF" strokeWidth="1.4" />
  </svg>
);

const CodeSignMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <rect x="4.5" y="3.5" width="12.5" height="16.5" rx="2" fill="#DBEAFE" stroke="#1E64B5" strokeWidth="1.6" />
    <path d="M7.5 8H14M7.5 11.5H13M7.5 15H11" stroke="#1E64B5" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13.5 18.5L19.5 12.5L21 14L15 20L12.8 20.6L13.5 18.5Z" fill="#60A5FA" stroke="#1E40AF" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const PolicyDocMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path d="M6 3.5H14.5L18.5 7.5V20H6V3.5Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9 10H15.5M9 13.5H13.5" stroke="#0E8A86" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16.8" cy="17.2" r="3.6" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.2" />
    <path d="M15.4 17.2L16.4 18.2L18.4 16.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PhoneMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <rect x="7" y="3" width="10" height="18" rx="2.2" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.7" />
    <rect x="9" y="6" width="6" height="11" rx="0.8" fill="#FFFFFF" />
    <circle cx="12" cy="19" r="0.9" fill="#0F766E" />
  </svg>
);

const WrenchMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M14.7 6.3A4.5 4.5 0 0 0 19.7 11.3L11.2 19.8A2 2 0 1 1 8.4 17L16.9 8.5A4.5 4.5 0 0 0 14.7 6.3Z"
      fill="#99F6E4"
      stroke="#0F766E"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M18.2 4.8L16.2 6.8L17.6 8.2L19.6 6.2" stroke="#0F766E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const GeofencePinMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <ellipse cx="12" cy="19" rx="7" ry="2.4" fill="#CCFBF1" stroke="#0E8A86" strokeWidth="1.4" />
    <path
      d="M12 3.5C8.7 3.5 6 6.1 6 9.4C6 13.7 12 18.6 12 18.6C12 18.6 18 13.7 18 9.4C18 6.1 15.3 3.5 12 3.5Z"
      fill="#99F6E4"
      stroke="#0F766E"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.4" r="2.2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
  </svg>
);

const OrangeLockMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path d="M8 10.5V7.8C8 5.6 9.8 3.8 12 3.8C14.2 3.8 16 5.6 16 7.8V10.5" stroke="#C2410C" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="5.5" y="10.5" width="13" height="10" rx="2.4" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.7" />
    <circle cx="12" cy="15" r="1.4" fill="#C2410C" />
    <path d="M12 16.4V18" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const OrangeKeyMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="15.5" cy="8.5" r="4.2" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.7" />
    <circle cx="16.2" cy="7.8" r="1.1" fill="#FFFFFF" stroke="#C2410C" strokeWidth="1.2" />
    <path d="M12.4 11.6L5 19M7.2 16.8L9.2 18.8M9.6 14.4L11.4 16.2" stroke="#C2410C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const OrangeHeatPinMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M12 3.2C8.6 3.2 5.8 5.9 5.8 9.3C5.8 14 12 20.5 12 20.5C12 20.5 18.2 14 18.2 9.3C18.2 5.9 15.4 3.2 12 3.2Z"
      fill="#FDBA74"
      stroke="#C2410C"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.4" r="2.6" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.6" />
  </svg>
);

const ValidationListMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path d="M4.5 7.5L6.3 9.3L9.5 6" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 7.5H19.5" stroke="#6B21A8" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M4.5 13L6.3 14.8L9.5 11.5" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 13H19.5" stroke="#9333EA" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M4.5 18.5L6.3 20.3L9.5 17" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 18.5H17.5" stroke="#A855F7" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const CookieMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M12 3.5C7.3 3.5 3.5 7.3 3.5 12C3.5 16.7 7.3 20.5 12 20.5C16.7 20.5 20.5 16.7 20.5 12C19.2 12 18.1 11 18.1 9.7C16.7 9.7 15.6 8.6 15.6 7.2C14.1 7.2 13 6 13 4.6C13 4.2 12.7 3.5 12 3.5Z"
      fill="#E9D5FF"
      stroke="#6B21A8"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="8.8" cy="9.4" r="1.15" fill="#6B21A8" />
    <circle cx="12.5" cy="12.2" r="1.2" fill="#7D3FA0" />
    <circle cx="8.8" cy="15.2" r="1.1" fill="#7D3FA0" />
    <circle cx="14.5" cy="16.2" r="1.05" fill="#6B21A8" />
  </svg>
);

const CodeBracketsMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path d="M8.5 7.5L4 12L8.5 16.5" stroke="#6B21A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.5 7.5L20 12L15.5 16.5" stroke="#6B21A8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.6 5.5L10.4 18.5" stroke="#9333EA" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const SandboxCubeMini: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none" aria-hidden="true">
    <path d="M12 3.5L19.5 7.7V16.3L12 20.5L4.5 16.3V7.7L12 3.5Z" fill="#E9D5FF" stroke="#6B21A8" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M12 12L19.5 7.7V16.3L12 20.5V12Z" fill="#C084FC" fillOpacity="0.6" />
    <path d="M4.5 7.7L12 12L19.5 7.7M12 12V20.5" stroke="#6B21A8" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/* ============================================================================
 * Geometry & Spoke Connector Types
 * ========================================================================== */

interface SpokeDef {
  id: string;
  d: string;
  stroke: string;
  dotFill: string;
}

interface ComputedSpokes {
  width: number;
  height: number;
  spokes: SpokeDef[];
}

const SPOKE_ANGLES = {
  ep: (-152 * Math.PI) / 180,
  mb: (-28 * Math.PI) / 180,
  wl: (152 * Math.PI) / 180,
  ap: (28 * Math.PI) / 180,
};

// Exact ring radius ratio inside the hub's 340x340 viewBox (r = 142 / 170)
const HUB_RING_RATIO = 142 / 170;

function buildBentSpokePath(x1: number, y1: number, ex: number, y2: number, x2: number): string {
  const vx = x1 - ex;
  const vy = y1 - y2;
  const len1 = Math.hypot(vx, vy);
  const hx = x2 - ex;
  const len2 = Math.abs(hx);
  if (len1 < 2 || len2 < 2) {
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  const r = Math.min(8, len1 * 0.3, len2 * 0.3);
  const bx = ex + (vx / len1) * r;
  const by = y2 + (vy / len1) * r;
  const ax = ex + Math.sign(hx) * r;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)} Q ${ex.toFixed(1)} ${y2.toFixed(1)} ${ax.toFixed(1)} ${y2.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/* ============================================================================
 * Objective 4.1 Interactive Vector Stage
 * ========================================================================== */

export const Objective41VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const hubCircleRef = useRef<HTMLButtonElement>(null);
  const endpointsRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLElement>(null);
  const wirelessRef = useRef<HTMLElement>(null);
  const appsRef = useRef<HTMLElement>(null);

  const [spokePaths, setSpokePaths] = useState<ComputedSpokes>({
    width: 0,
    height: 0,
    spokes: [],
  });

  const recomputeSpokes = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setSpokePaths({ width: 0, height: 0, spokes: [] });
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

    const hub = rel(hubCircleRef.current);
    const ep = rel(endpointsRef.current);
    const mb = rel(mobileRef.current);
    const wl = rel(wirelessRef.current);
    const ap = rel(appsRef.current);

    if (!hub || !ep || !mb || !wl || !ap) return;

    const ringR = (hub.w / 2) * HUB_RING_RATIO;

    const makeHubPoint = (angle: number) => ({
      x: hub.cx + ringR * Math.cos(angle),
      y: hub.cy + ringR * Math.sin(angle),
    });

    const pEp = makeHubPoint(SPOKE_ANGLES.ep);
    const pMb = makeHubPoint(SPOKE_ANGLES.mb);
    const pWl = makeHubPoint(SPOKE_ANGLES.wl);
    const pAp = makeHubPoint(SPOKE_ANGLES.ap);

    const epElbowX = ep.right + (pEp.x - ep.right) * 0.36;
    const mbElbowX = mb.left + (pMb.x - mb.left) * 0.36;
    const wlElbowX = wl.right + (pWl.x - wl.right) * 0.36;
    const apElbowX = ap.left + (pAp.x - ap.left) * 0.36;

    setSpokePaths({
      width: sRect.width,
      height: sRect.height,
      spokes: [
        {
          id: 'spoke-41-ep',
          d: buildBentSpokePath(pEp.x, pEp.y, epElbowX, ep.cy, ep.right),
          stroke: '#1E64B5',
          dotFill: '#60A5FA',
        },
        {
          id: 'spoke-41-mb',
          d: buildBentSpokePath(pMb.x, pMb.y, mbElbowX, mb.cy, mb.left),
          stroke: '#0E8A86',
          dotFill: '#2DD4BF',
        },
        {
          id: 'spoke-41-wl',
          d: buildBentSpokePath(pWl.x, pWl.y, wlElbowX, wl.cy, wl.right),
          stroke: '#DF6B27',
          dotFill: '#FDBA74',
        },
        {
          id: 'spoke-41-ap',
          d: buildBentSpokePath(pAp.x, pAp.y, apElbowX, ap.cy, ap.left),
          stroke: '#7D3FA0',
          dotFill: '#C084FC',
        },
      ],
    });
  };

  useLayoutEffect(() => {
    recomputeSpokes();
    const ro = new ResizeObserver(() => recomputeSpokes());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeSpokes);
    const t = setTimeout(recomputeSpokes, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeSpokes);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeSpokes());
  }, []);

  useGSAP(
    () => {
      if (!animationsEnabled) return;

      gsap.to('.hub-pulse-ring-41', {
        scale: 1.045,
        opacity: 0.22,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '50% 50%',
      });

      gsap.to('.hub-orbit-spin-41', {
        rotation: 360,
        duration: 44,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });

      const container = stageRef.current;
      if (!container || spokePaths.spokes.length === 0) return;

      spokePaths.spokes.forEach((spoke, i) => {
        const pathEl = container.querySelector<SVGPathElement>(`#${spoke.id}`);
        const packetEl = container.querySelector<SVGCircleElement>(`.packet-41-${spoke.id}`);
        if (!pathEl || !packetEl) return;

        const dAttr = pathEl.getAttribute('d');
        const rect = pathEl.getBoundingClientRect();
        if (!dAttr || dAttr.trim().length === 0 || (rect.width === 0 && rect.height === 0)) return;
        if (pathEl.getTotalLength() <= 0) return;

        const tween = gsap.to(packetEl, {
          duration: 2.35 + i * 0.14,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });

        tween.progress((i * 0.24) % 1);
        gsap.set(packetEl, { opacity: 1 });
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled, spokePaths], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, forceTrap = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    if (!mastered && !(showExamTraps && (concept.isExamTrap || forceTrap))) return null;
    return (
      <div className="absolute -top-2.5 right-3.5 flex items-center gap-1 z-30">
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
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  // Hub SVG dot coordinates on the r=142 ring inside viewBox 0 0 340 340
  const hubRingDots = [
    { key: 'ep', angle: SPOKE_ANGLES.ep, fill: '#1E64B5' },
    { key: 'mb', angle: SPOKE_ANGLES.mb, fill: '#0E8A86' },
    { key: 'wl', angle: SPOKE_ANGLES.wl, fill: '#DF6B27' },
    { key: 'ap', angle: SPOKE_ANGLES.ap, fill: '#7D3FA0' },
  ].map((d) => ({
    ...d,
    cx: 170 + 142 * Math.cos(d.angle),
    cy: 170 + 142 * Math.sin(d.angle),
  }));

  return (
    <div ref={stageRef} className="relative w-full max-w-[1340px] mx-auto px-3 sm:px-5 pt-1 pb-10">
      {/* Dynamic Measured GSAP Spoke Connector Overlay — layered strictly BEHIND cards & text (z-10) */}
      {spokePaths.width > 0 && (
        <svg
          width={spokePaths.width}
          height={spokePaths.height}
          viewBox={`0 0 ${spokePaths.width} ${spokePaths.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
        >
          <defs>
            <filter id="packetGlow41" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {spokePaths.spokes.map((spoke) => (
            <g key={spoke.id}>
              <path
                d={spoke.d}
                stroke="#FFFFFF"
                strokeWidth="5.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
              <path
                id={spoke.id}
                d={spoke.d}
                stroke={spoke.stroke}
                strokeWidth="2.5"
                strokeDasharray="6 5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {animationsEnabled && (
                <circle
                  className={`packet-41-${spoke.id}`}
                  r="4.2"
                  fill={spoke.dotFill}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#packetGlow41)"
                />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* Hub-and-Spoke 3-Column Blueprint Grid (z-20 so cards & hub sit cleanly above packets) */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_324px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_346px_minmax(0,1fr)] gap-5 lg:gap-10 xl:gap-12 items-center">
        {/* LEFT COLUMN: Top-Left Blue (Endpoints) + Bottom-Left Orange (Wireless) */}
        <div className="flex flex-col gap-6">
          {/* TOP-LEFT — ENDPOINTS & SERVERS (BLUE) */}
          <section
            ref={endpointsRef}
            className="relative rounded-[14px] border-2 border-[#1E64B5] bg-white shadow-[0_10px_28px_rgba(30,100,181,0.08)] flex flex-col overflow-visible"
          >
            {renderCardBadges('4.1-hardening-targets')}

            {/* Inner-edge spoke port anchor dot (desktop) */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -right-[7px] top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full bg-[#1E64B5] ring-2 ring-white shadow-sm z-30"
            />

            {/* Thick colored top header bar matching 4.1 .jpg */}
            <div className="h-[11px] rounded-t-[11px] bg-gradient-to-r from-[#185399] via-[#1E64B5] to-[#2563EB]" />

            {/* Card Header with Custom Duotone Icon */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-hardening-targets'), 0)}
              className="px-5 pt-3.5 pb-2.5 flex items-center gap-3.5 text-left border-b border-slate-100 hover:bg-[#F4F9FF] transition-colors cursor-pointer"
            >
              <EndpointsHeaderIcon />
              <div className="min-w-0 flex-1">
                <h2 className="text-[16px] xl:text-[17px] font-extrabold tracking-[0.025em] text-[#1E64B5] uppercase leading-tight">
                  ENDPOINTS &amp; SERVERS
                </h2>
              </div>
            </button>

            {/* 4 Clean Interactive Controls */}
            <div className="px-3.5 py-2.5 space-y-0.5">
              {[
                { icon: ShieldCheckMini, label: 'EDR/AV Deployment', step: 0 },
                { icon: HostFirewallMini, label: 'Host Firewall / HIPS', step: 0 },
                { icon: DiskEncryptMini, label: 'Full Disk Encryption (BitLocker/FileVault)', step: 0 },
                { icon: CodeSignMini, label: 'Code Signing & App Allowlisting', step: 0 },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <motion.button
                    key={row.label}
                    type="button"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId('4.1-hardening-targets'), row.step)}
                    className="group w-full rounded-[9px] px-2.5 py-1.5 text-left hover:bg-[#EBF4FF]/85 transition-colors flex items-center gap-2.5 cursor-pointer"
                  >
                    <Icon />
                    <span className="text-[13.5px] xl:text-[14px] font-semibold text-[#1E293B] leading-snug flex-1">
                      {row.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#1E64B5] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </motion.button>
                );
              })}
            </div>

            {/* Compact Specialty Targets Footer Bar (Prof Messer 4.1 Audit Coverage) */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-hardening-targets'), 2)}
              className="mt-auto px-4 py-1.5 rounded-b-[12px] bg-[#F4F8FD] border-t border-blue-100/90 hover:bg-[#EBF4FF] transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span className="text-[10.5px] font-mono-tech font-semibold text-[#1E64B5]">
                + Specialty: Net Infra · SCADA/ICS · Embedded · RTOS · IoT
              </span>
              <ArrowUpRight className="w-3 h-3 text-[#1E64B5] shrink-0" />
            </button>
          </section>

          {/* BOTTOM-LEFT — WIRELESS NETWORKS (ORANGE) */}
          <section
            ref={wirelessRef}
            className="relative rounded-[14px] border-2 border-[#DF6B27] bg-white shadow-[0_10px_28px_rgba(223,107,39,0.09)] flex flex-col overflow-visible"
          >
            {renderCardBadges('4.1-wireless-wpa3-8021x', true)}

            {/* Inner-edge spoke port anchor dot (desktop) */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -right-[7px] top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full bg-[#DF6B27] ring-2 ring-white shadow-sm z-30"
            />

            {/* Thick colored top header bar matching 4.1 .jpg */}
            <div className="h-[11px] rounded-t-[11px] bg-gradient-to-r from-[#C85619] via-[#DF6B27] to-[#EA7830]" />

            {/* Card Header with Custom Duotone Icon */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-wireless-wpa3-8021x'), 0)}
              className="px-5 pt-3.5 pb-2.5 flex items-center gap-3.5 text-left border-b border-slate-100 hover:bg-[#FFF7EE] transition-colors cursor-pointer"
            >
              <WirelessHeaderIcon />
              <div className="min-w-0 flex-1">
                <h2 className="text-[16px] xl:text-[17px] font-extrabold tracking-[0.025em] text-[#DF6B27] uppercase leading-tight">
                  WIRELESS NETWORKS
                </h2>
              </div>
            </button>

            {/* 4 Clean Interactive Controls (with Audit Trap Fixed Cleanly) */}
            <div className="px-3.5 py-2.5 space-y-0.5">
              {[
                { icon: OrangeLockMini, label: 'WPA3 (SAE) + GCMP Encryption', step: 0 },
                { icon: OrangeKeyMini, label: '802.1X / RADIUS Enterprise Auth', step: 2 },
                { icon: OrangeHeatPinMini, label: 'Site Survey Heat Maps', step: 3 },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <motion.button
                    key={row.label}
                    type="button"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId('4.1-wireless-wpa3-8021x'), row.step)}
                    className="group w-full rounded-[9px] px-2.5 py-1.5 text-left hover:bg-[#FFF2E4]/90 transition-colors flex items-center gap-2.5 cursor-pointer"
                  >
                    <Icon />
                    <span className="text-[13.5px] xl:text-[14px] font-semibold text-[#1E293B] leading-snug flex-1">
                      {row.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DF6B27] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </motion.button>
                );
              })}

              {/* Fixed Audit Trap Row: Disable WPS; Enable Guest Isolation + Amber TRAP pill */}
              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('4.1-wireless-wpa3-8021x'), 3)}
                className={`group w-full rounded-[9px] px-2.5 py-1.5 text-left transition-colors flex items-center gap-2 cursor-pointer ${
                  showExamTraps
                    ? 'bg-amber-50/95 border border-amber-300/90 hover:bg-amber-100/80'
                    : 'hover:bg-[#FFF2E4]/90 border border-transparent'
                }`}
              >
                <OrangeLockMini />
                <span className="text-[13.5px] xl:text-[14px] font-bold text-[#1E293B] leading-snug flex-1">
                  Disable WPS; Enable Guest Isolation
                </span>
                {showExamTraps && (
                  <span
                    className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold tracking-wide flex items-center gap-0.5 shrink-0 shadow-xs"
                    title="Audit Fix: Disable WPS and ENABLE Guest Isolation"
                  >
                    <AlertTriangle className="w-2.5 h-2.5" />
                    <span>TRAP</span>
                  </span>
                )}
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </motion.button>
            </div>

            {/* Compact Wireless Crypto Clarification Footer */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-wireless-wpa3-8021x'), 1)}
              className="mt-auto px-4 py-1.5 rounded-b-[12px] bg-[#FFF8F1] border-t border-orange-100/90 hover:bg-[#FFF2E4] transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span className="text-[10.5px] font-mono-tech font-semibold text-[#C85619]">
                SAE = Key Exchange · GCMP = Cipher · Spectrum Analyzer
              </span>
              <ArrowUpRight className="w-3 h-3 text-[#DF6B27] shrink-0" />
            </button>
          </section>
        </div>

        {/* CENTER COLUMN — CONCENTRIC CIRCULAR HUB (4.1-baselines-gpo) */}
        <div className="relative flex flex-col items-center justify-center py-1">
          {/* Clean stacked uppercase heading matching 4.1 .jpg */}
          <div className="mb-3 text-center select-none">
            <div className="text-[14px] sm:text-[15px] font-extrabold tracking-[0.06em] text-[#111C2D] uppercase leading-[1.22]">
              HUB-AND-SPOKE
            </div>
            <div className="text-[14px] sm:text-[15px] font-extrabold tracking-[0.06em] text-[#111C2D] uppercase leading-[1.22]">
              HARDENING BLUEPRINT
            </div>
          </div>

          {/* Radial-faded blueprint grid behind concentric circular hub (exact match to 4.1 .jpg) */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute w-[346px] h-[346px] xl:w-[366px] xl:h-[366px] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(30, 100, 181, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 100, 181, 0.14) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                maskImage: 'radial-gradient(circle at center, black 42%, transparent 74%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black 42%, transparent 74%)',
              }}
            />

            {/* Interactive Concentric Circular Hub */}
            <motion.button
              ref={hubCircleRef}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('4.1-baselines-gpo'), 0)}
              className="group relative w-[312px] h-[312px] xl:w-[330px] xl:h-[330px] rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1E64B5]/40"
              title="Click to inspect Secure Baselines, Microsoft SCT & AD GPO"
            >
              {renderCardBadges('4.1-baselines-gpo')}

              {/* Concentric Precision Rings + 4-Quadrant Colored Arcs + Crosshairs */}
              <svg
                viewBox="0 0 340 340"
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                fill="none"
              >
                <defs>
                  <linearGradient id="hubFaceGrad41" x1="170" y1="45" x2="170" y2="295" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#F8FBFF" />
                  </linearGradient>
                  <filter id="hubShadow41" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#1E40AF" floodOpacity="0.13" />
                  </filter>
                </defs>

                {/* Cardinal & diagonal blueprint crosshair ticks matching 4.1 .jpg */}
                <g stroke="#1E64B5" strokeWidth="1.9" strokeLinecap="round" opacity="0.88">
                  {/* N, S, E, W */}
                  <line x1="170" y1="4" x2="170" y2="42" />
                  <line x1="170" y1="298" x2="170" y2="336" />
                  <line x1="4" y1="170" x2="42" y2="170" />
                  <line x1="298" y1="170" x2="336" y2="170" />
                  {/* 45-degree diagonal ticks */}
                  <line x1="56" y1="56" x2="77" y2="77" />
                  <line x1="284" y1="56" x2="263" y2="77" />
                  <line x1="56" y1="284" x2="77" y2="263" />
                  <line x1="284" y1="284" x2="263" y2="263" />
                </g>

                {/* Slowly rotating outer dashed precision telemetry ring */}
                <circle
                  cx="170"
                  cy="170"
                  r="153"
                  stroke="#94A3B8"
                  strokeWidth="1.4"
                  strokeDasharray="5 8"
                  opacity="0.55"
                  className="hub-orbit-spin-41"
                />

                {/* 4-Quadrant Colored Segmented Arcs (r=142) matching 4.1 .jpg */}
                {/* Top-Left Blue Arc */}
                <path
                  d="M 28.5 158 A 142 142 0 0 1 158 28.5"
                  stroke="#1E64B5"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Top-Right Teal Arc */}
                <path
                  d="M 182 28.5 A 142 142 0 0 1 311.5 158"
                  stroke="#0E8A86"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Bottom-Left Orange Arc */}
                <path
                  d="M 158 311.5 A 142 142 0 0 1 28.5 182"
                  stroke="#DF6B27"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Bottom-Right Purple Arc */}
                <path
                  d="M 311.5 182 A 142 142 0 0 1 182 311.5"
                  stroke="#7D3FA0"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                {/* Subtle secondary inner structural track */}
                <circle cx="170" cy="170" r="133" stroke="#93C5FD" strokeWidth="1.4" opacity="0.7" />

                {/* GSAP Breathing Pulse Ring */}
                <circle
                  cx="170"
                  cy="170"
                  r="134"
                  stroke="#1E64B5"
                  strokeWidth="2.2"
                  opacity="0.45"
                  className="hub-pulse-ring-41"
                />

                {/* Crisp White Circular Hub Face */}
                <circle
                  cx="170"
                  cy="170"
                  r="124"
                  fill="url(#hubFaceGrad41)"
                  stroke="#1E64B5"
                  strokeWidth="3.2"
                  filter="url(#hubShadow41)"
                />
                <circle cx="170" cy="170" r="118" stroke="#DBEAFE" strokeWidth="1.2" />

                {/* 4 Colored Spoke Anchor Nodes sitting exactly on the r=142 ring */}
                {hubRingDots.map((dot) => (
                  <circle
                    key={dot.key}
                    cx={dot.cx}
                    cy={dot.cy}
                    r="6"
                    fill={dot.fill}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              {/* Center Hub Content inside the Crisp White Circle */}
              <div className="relative z-10 flex flex-col items-center justify-center px-7 text-center">
                <img
                  src="/assets/hero-41-baseline-hub.png"
                  alt="Secure Baselines & Drift Detection Shield"
                  className="w-[78px] h-[78px] xl:w-[84px] xl:h-[84px] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                />

                <div className="mt-1 text-[13.5px] xl:text-[14.5px] font-black tracking-[0.025em] text-[#111C2D] uppercase leading-[1.18]">
                  SECURE BASELINES
                  <br />
                  &amp; DRIFT DETECTION
                </div>

                <ul className="mt-1.5 space-y-0.5 text-[11px] xl:text-[11.5px] font-medium text-[#334155] leading-snug text-left">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#1E64B5] font-bold">•</span>
                    <span>Disable unused ports/services</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#1E64B5] font-bold">•</span>
                    <span>Apply CIS/STIG benchmarks</span>
                  </li>
                </ul>

                <div className="mt-1.5 px-2.5 py-0.5 rounded-full bg-[#EBF4FF] border border-blue-200/80 text-[9.5px] font-mono-tech font-bold text-[#1E64B5]">
                  SCT · AD GPO (3,000+)
                </div>
              </div>
            </motion.button>
          </div>
        </div>

        {/* RIGHT COLUMN: Top-Right Teal (Mobile) + Bottom-Right Purple (Apps & Cloud) */}
        <div className="flex flex-col gap-6">
          {/* TOP-RIGHT — MOBILE DEVICES (TEAL) */}
          <section
            ref={mobileRef}
            className="relative rounded-[14px] border-2 border-[#0E8A86] bg-white shadow-[0_10px_28px_rgba(14,138,134,0.08)] flex flex-col overflow-visible"
          >
            {renderCardBadges('4.1-mobile-mdm-models')}

            {/* Inner-edge spoke port anchor dot (desktop) */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -left-[7px] top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full bg-[#0E8A86] ring-2 ring-white shadow-sm z-30"
            />

            {/* Thick colored top header bar matching 4.1 .jpg */}
            <div className="h-[11px] rounded-t-[11px] bg-gradient-to-r from-[#0B7370] via-[#0E8A86] to-[#129E99]" />

            {/* Card Header with Custom Duotone Icon */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-mobile-mdm-models'), 0)}
              className="px-5 pt-3.5 pb-2.5 flex items-center gap-3.5 text-left border-b border-slate-100 hover:bg-[#F1FBF9] transition-colors cursor-pointer"
            >
              <MobileHeaderIcon />
              <div className="min-w-0 flex-1">
                <h2 className="text-[16px] xl:text-[17px] font-extrabold tracking-[0.025em] text-[#0E8A86] uppercase leading-tight">
                  MOBILE DEVICES
                </h2>
              </div>
            </button>

            {/* 4 Clean Interactive Controls */}
            <div className="px-3.5 py-2.5 space-y-0.5">
              {[
                { icon: PolicyDocMini, label: 'MDM vs. MAM Policy', step: 1 },
                { icon: PhoneMini, label: 'BYOD / COPE / CYOD / COBO', step: 0 },
                { icon: WrenchMini, label: 'Remote Wipe & Patching', step: 1 },
                { icon: GeofencePinMini, label: 'Containerization & Geofencing', step: 1 },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <motion.button
                    key={row.label}
                    type="button"
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId('4.1-mobile-mdm-models'), row.step)}
                    className="group w-full rounded-[9px] px-2.5 py-1.5 text-left hover:bg-[#E6F7F5]/90 transition-colors flex items-center gap-2.5 cursor-pointer"
                  >
                    <Icon />
                    <span className="text-[13.5px] xl:text-[14px] font-semibold text-[#1E293B] leading-snug flex-1">
                      {row.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#0E8A86] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </motion.button>
                );
              })}
            </div>

            {/* Compact Mobile Wireless Transit Footer Bar */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-mobile-mdm-models'), 2)}
              className="mt-auto px-4 py-1.5 rounded-b-[12px] bg-[#F2FBF9] border-t border-teal-100/90 hover:bg-[#E6F7F5] transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span className="text-[10.5px] font-mono-tech font-semibold text-[#0B7370]">
                + Transit: Cellular 4G/5G · Public Wi-Fi VPN · Bluetooth PAN
              </span>
              <ArrowUpRight className="w-3 h-3 text-[#0E8A86] shrink-0" />
            </button>
          </section>

          {/* BOTTOM-RIGHT — APPLICATIONS & CLOUD (PURPLE) */}
          <section
            ref={appsRef}
            className="relative rounded-[14px] border-2 border-[#7D3FA0] bg-white shadow-[0_10px_28px_rgba(125,63,160,0.08)] flex flex-col overflow-visible"
          >
            {renderCardBadges('4.1-app-cloud-security')}

            {/* Inner-edge spoke port anchor dot (desktop) */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -left-[7px] top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full bg-[#7D3FA0] ring-2 ring-white shadow-sm z-30"
            />

            {/* Thick colored top header bar matching 4.1 .jpg */}
            <div className="h-[11px] rounded-t-[11px] bg-gradient-to-r from-[#682F89] via-[#7D3FA0] to-[#904BB8]" />

            {/* Card Header with Custom Duotone Icon */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-app-cloud-security'), 0)}
              className="px-5 pt-3.5 pb-2.5 flex items-center gap-3.5 text-left border-b border-slate-100 hover:bg-[#FAF5FF] transition-colors cursor-pointer"
            >
              <AppsCloudHeaderIcon />
              <div className="min-w-0 flex-1">
                <h2 className="text-[16px] xl:text-[17px] font-extrabold tracking-[0.025em] text-[#7D3FA0] uppercase leading-tight">
                  APPLICATIONS &amp; CLOUD
                </h2>
              </div>
            </button>

            {/* 4 Clean Interactive Controls */}
            <div className="px-3.5 py-2.5 space-y-0.5">
              {[
                { icon: ValidationListMini, label: 'Input Validation', step: 0 },
                { icon: CookieMini, label: 'Secure Cookies (HttpOnly / Secure)', step: 0 },
                { icon: CodeBracketsMini, label: 'Static & Dynamic Code Analysis (SAST/DAST)', step: 2 },
                { icon: SandboxCubeMini, label: 'Sandboxing & Container Isolation', step: 1 },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <motion.button
                    key={row.label}
                    type="button"
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId('4.1-app-cloud-security'), row.step)}
                    className="group w-full rounded-[9px] px-2.5 py-1.5 text-left hover:bg-[#F5ECFC]/90 transition-colors flex items-center gap-2.5 cursor-pointer"
                  >
                    <Icon />
                    <span className="text-[13.5px] xl:text-[14px] font-semibold text-[#1E293B] leading-snug flex-1">
                      {row.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7D3FA0] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </motion.button>
                );
              })}
            </div>

            {/* Compact AppSec Depth Footer Bar */}
            <button
              type="button"
              onClick={() => onSelectConcept(byId('4.1-app-cloud-security'), 2)}
              className="mt-auto px-4 py-1.5 rounded-b-[12px] bg-[#FAF6FD] border-t border-purple-100/90 hover:bg-[#F5ECFC] transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span className="text-[10.5px] font-mono-tech font-semibold text-[#682F89]">
                + Fuzzing · QA Security Testing · Runtime App Logging
              </span>
              <ArrowUpRight className="w-3 h-3 text-[#7D3FA0] shrink-0" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

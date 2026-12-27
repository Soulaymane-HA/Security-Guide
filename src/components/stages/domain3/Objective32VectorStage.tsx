import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_3_2 } from '../../../data/objectives/domain3/obj_3_2';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_3_2.concepts.find((c) => c.id === id) ?? OBJ_3_2.concepts[0];

interface ComputedPaths {
  width: number;
  height: number;
  stage1Arrow: string;
  dmzInputs: string[];
  dmzOutputs: string[];
  internalToLan: string;
  vpnFullPath: string;
  vpnConduitSleeve: string;
  vpnCap: { x: number; y: number } | null;
}

const EMPTY_PATHS: ComputedPaths = {
  width: 0,
  height: 0,
  stage1Arrow: '',
  dmzInputs: [],
  dmzOutputs: [],
  internalToLan: '',
  vpnFullPath: '',
  vpnConduitSleeve: '',
  vpnCap: null,
};

/* ============================================================================
   STUDIO DUOTONE VECTOR ILLUSTRATIONS (1:1 Match to 3.2 Blueprint)
   ============================================================================ */

const UntrustedCloudIcon: React.FC = () => (
  <svg viewBox="0 0 88 58" className="w-[74px] h-[50px] shrink-0 drop-shadow-[0_3px_6px_rgba(15,23,42,0.1)]" fill="none">
    <defs>
      <linearGradient id="o32CloudGrad" x1="12" y1="8" x2="74" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="55%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
    </defs>
    <path
      d="M21 48H68C75.7 48 81 42.6 81 35.8C81 29.7 76.4 24.7 70.3 24C68.6 13.7 59.7 6.5 49 6.5C37.5 6.5 28 15 26.8 26.2C18.8 27 12.5 32.8 12.5 39.8C12.5 44.8 16.2 48 21 48Z"
      fill="url(#o32CloudGrad)"
      stroke="#1E293B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M34 19.5C37.2 14.5 42.6 11.8 48.6 11.8"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.85"
    />
  </svg>
);

const ReverseProxyIcon: React.FC = () => (
  <svg viewBox="0 0 58 46" className="w-[46px] h-[38px] shrink-0" fill="none">
    <rect x="7" y="5" width="32" height="10" rx="2.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" />
    <rect x="7" y="17.5" width="32" height="10" rx="2.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.9" />
    <rect x="7" y="30" width="32" height="10" rx="2.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="13" cy="10" r="1.6" fill="#1E64B5" />
    <circle cx="18" cy="10" r="1.6" fill="#3B82F6" />
    <line x1="23" y1="10" x2="33" y2="10" stroke="#475569" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="13" cy="22.5" r="1.6" fill="#1E64B5" />
    <circle cx="18" cy="22.5" r="1.6" fill="#3B82F6" />
    <line x1="23" y1="22.5" x2="33" y2="22.5" stroke="#475569" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="13" cy="35" r="1.6" fill="#1E64B5" />
    <circle cx="18" cy="35" r="1.6" fill="#3B82F6" />
    {/* Forward curved proxy badge */}
    <path
      d="M27 35H43V30.5L52 37L43 43.5V39H27V35Z"
      fill="#3B82F6"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const LoadBalancerIcon: React.FC = () => (
  <svg viewBox="0 0 64 42" className="w-[50px] h-[34px] shrink-0" fill="none">
    <path d="M16 21H28L47 9" stroke="#1E64B5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 21H50" stroke="#1E64B5" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M16 21H28L47 33" stroke="#1E64B5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M43.5 6.8L49.5 8.5L46.8 13.8" stroke="#1E64B5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M46.5 16.8L52 21L46.5 25.2" stroke="#1E64B5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M46.8 28.2L49.5 33.5L43.5 35.2" stroke="#1E64B5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="13" cy="21" r="6" fill="#93C5FD" stroke="#1E293B" strokeWidth="2" />
    <circle cx="13" cy="21" r="2.2" fill="#1E64B5" />
  </svg>
);

const PublicWebServersIcon: React.FC = () => (
  <svg viewBox="0 0 60 46" className="w-[48px] h-[38px] shrink-0" fill="none">
    <rect x="6" y="5" width="34" height="11" rx="2.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.9" />
    <rect x="6" y="19" width="34" height="11" rx="2.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="12.5" cy="10.5" r="1.6" fill="#1E64B5" />
    <circle cx="17.5" cy="10.5" r="1.6" fill="#3B82F6" />
    <line x1="23" y1="10.5" x2="34" y2="10.5" stroke="#475569" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="12.5" cy="24.5" r="1.6" fill="#1E64B5" />
    <circle cx="17.5" cy="24.5" r="1.6" fill="#3B82F6" />
    <line x1="23" y1="24.5" x2="32" y2="24.5" stroke="#475569" strokeWidth="1.7" strokeLinecap="round" />
    {/* Public Web Globe */}
    <circle cx="42" cy="31" r="10.5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.9" />
    <ellipse cx="42" cy="31" rx="4.8" ry="10.2" stroke="#1E64B5" strokeWidth="1.5" />
    <line x1="31.8" y1="31" x2="52.2" y2="31" stroke="#1E64B5" strokeWidth="1.5" />
    <path d="M34 25.5C36.8 27 47.2 27 50 25.5" stroke="#1E64B5" strokeWidth="1.3" />
    <path d="M34 36.5C36.8 35 47.2 35 50 36.5" stroke="#1E64B5" strokeWidth="1.3" />
  </svg>
);

const InternalFirewallGateIcon: React.FC = () => (
  <svg viewBox="0 0 92 98" className="w-[82px] h-[88px] shrink-0 drop-shadow-[0_6px_12px_rgba(14,138,134,0.18)]" fill="none">
    {/* Left & Right Teal Gate Pillars */}
    <rect x="10" y="9" width="11" height="78" rx="3" fill="#0E8A86" stroke="#0F3E3D" strokeWidth="2.2" />
    <rect x="7" y="83" width="17" height="7" rx="2.5" fill="#14B8A6" stroke="#0F3E3D" strokeWidth="2" />
    <rect x="71" y="9" width="11" height="78" rx="3" fill="#0E8A86" stroke="#0F3E3D" strokeWidth="2.2" />
    <rect x="68" y="83" width="17" height="7" rx="2.5" fill="#14B8A6" stroke="#0F3E3D" strokeWidth="2" />

    {/* Inner Double-Gate Inspection Panels */}
    <rect x="23" y="16" width="21" height="62" rx="2" fill="#F0FDFA" stroke="#0F3E3D" strokeWidth="2" />
    <rect x="48" y="16" width="21" height="62" rx="2" fill="#F0FDFA" stroke="#0F3E3D" strokeWidth="2" />
    <line x1="30" y1="16" x2="30" y2="78" stroke="#99F6E4" strokeWidth="1.8" />
    <line x1="37" y1="16" x2="37" y2="78" stroke="#99F6E4" strokeWidth="1.8" />
    <line x1="55" y1="16" x2="55" y2="78" stroke="#99F6E4" strokeWidth="1.8" />
    <line x1="62" y1="16" x2="62" y2="78" stroke="#99F6E4" strokeWidth="1.8" />

    {/* Active Firewall Flame */}
    <path
      d="M58 24C61.8 29.2 66 33.4 66 39C66 44 62.2 47.8 57.4 47.8C52.6 47.8 49 44.2 49 39.2C49 36 50.6 33.4 52.8 31.2C52.8 34.4 54.4 35.6 55.6 35.6C56.2 31.6 56.6 27.6 58 24Z"
      fill="#0E8A86"
      stroke="#0F3E3D"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M57.5 37.5C59.2 39.5 60 41.2 60 42.8C60 44.5 58.8 45.8 57.3 45.8C55.8 45.8 54.6 44.5 54.6 42.8C54.6 41.2 55.8 39.4 57.5 37.5Z"
      fill="#99F6E4"
    />

    {/* Inline Blocking / Inspection Arrow */}
    <path
      d="M44 48H29M34 43L28 48L34 53"
      stroke="#0E8A86"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* IPS / TAP Magnifying Eye Sensor */}
    <line x1="65" y1="68" x2="77" y2="80" stroke="#0F3E3D" strokeWidth="4.2" strokeLinecap="round" />
    <circle cx="57" cy="60" r="12" fill="#CCFBF1" stroke="#0F3E3D" strokeWidth="2.2" />
    <path
      d="M48.5 60C51.2 55.8 54.2 54.4 57 54.4C59.8 54.4 62.8 55.8 65.5 60C62.8 64.2 59.8 65.6 57 65.6C54.2 65.6 51.2 64.2 48.5 60Z"
      fill="#FFFFFF"
      stroke="#0E8A86"
      strokeWidth="1.7"
    />
    <circle cx="57" cy="60" r="3" fill="#0F3E3D" />
    <circle cx="58.2" cy="58.8" r="1" fill="#FFFFFF" />
  </svg>
);

const RemoteWorkerIcon: React.FC = () => (
  <svg viewBox="0 0 54 50" className="w-[42px] h-[39px] shrink-0" fill="none">
    {/* User Silhouette */}
    <circle cx="27" cy="12" r="7.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
    <path
      d="M12 31C12 24.5 18.2 21 27 21C35.8 21 42 24.5 42 31"
      fill="#64748B"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Open Laptop */}
    <rect x="13" y="27" width="28" height="16" rx="2.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
    <rect x="16.5" y="30" width="21" height="10" rx="1.2" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.3" />
    <path d="M9 44.5H45" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
    {/* Mini Tunnel Lock Dot */}
    <circle cx="27" cy="35" r="2.2" fill="#0E8A86" />
  </svg>
);

const NacSwitchIcon: React.FC = () => (
  <svg viewBox="0 0 68 42" className="w-[56px] h-[35px] shrink-0" fill="none">
    {/* Top Isometric Plate */}
    <path
      d="M11 8H57L63 18H5L11 8Z"
      fill="#E2E8F0"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Bidirectional Switching Arrows on Top */}
    <path d="M18 11.5H30M27.5 9.5L30.5 11.5L27.5 13.5" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M50 11.5H38M40.5 9.5L37.5 11.5L40.5 13.5" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 15.5H27M24.5 13.5L27.5 15.5L24.5 17.5" stroke="#DF6B27" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M53 15.5H41M43.5 13.5L40.5 15.5L43.5 17.5" stroke="#DF6B27" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Front Switch Faceplate */}
    <rect x="5" y="18" width="58" height="16" rx="2.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.9" />
    {/* Switch Ports + Status LEDs */}
    <rect x="10" y="23" width="6" height="6" rx="1" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="18.5" y="23" width="6" height="6" rx="1" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="27" y="23" width="6" height="6" rx="1" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="35.5" y="23" width="6" height="6" rx="1" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="46" y="22.5" width="5" height="3.2" rx="0.8" fill="#FEF08A" stroke="#1E293B" strokeWidth="1" />
    <rect x="53" y="22.5" width="5" height="3.2" rx="0.8" fill="#86EFAC" stroke="#1E293B" strokeWidth="1" />
    <rect x="46" y="27.5" width="5" height="3.2" rx="0.8" fill="#FED7AA" stroke="#1E293B" strokeWidth="1" />
    <rect x="53" y="27.5" width="5" height="3.2" rx="0.8" fill="#FEF08A" stroke="#1E293B" strokeWidth="1" />
  </svg>
);

const ForwardProxyIcon: React.FC = () => (
  <svg viewBox="0 0 58 50" className="w-[46px] h-[40px] shrink-0" fill="none">
    <rect x="7" y="5" width="32" height="11" rx="2.5" fill="#DDD6FE" stroke="#2E1065" strokeWidth="1.9" />
    <rect x="7" y="19" width="32" height="11" rx="2.5" fill="#C4B5FD" stroke="#2E1065" strokeWidth="1.9" />
    <rect x="7" y="33" width="32" height="11" rx="2.5" fill="#DDD6FE" stroke="#2E1065" strokeWidth="1.9" />
    <circle cx="13" cy="10.5" r="1.6" fill="#7D3FA0" />
    <circle cx="18" cy="10.5" r="1.6" fill="#5B21B6" />
    <line x1="23" y1="10.5" x2="33" y2="10.5" stroke="#4C1D95" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="13" cy="24.5" r="1.6" fill="#7D3FA0" />
    <circle cx="18" cy="24.5" r="1.6" fill="#5B21B6" />
    <line x1="23" y1="24.5" x2="33" y2="24.5" stroke="#4C1D95" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="13" cy="38.5" r="1.6" fill="#7D3FA0" />
    {/* Outbound Forward Arrow Badge */}
    <path
      d="M27 36H43V31.5L52 38L43 44.5V40H27V36Z"
      fill="#7D3FA0"
      stroke="#2E1065"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const JumpServerIcon: React.FC = () => (
  <svg viewBox="0 0 74 56" className="w-[62px] h-[46px] shrink-0" fill="none">
    {/* Hardened Terminal Monitor */}
    <rect x="4" y="13" width="44" height="31" rx="3.5" fill="#E9D5FF" stroke="#2E1065" strokeWidth="2" />
    <rect x="8.5" y="17.5" width="35" height="22" rx="2" fill="#581C87" />
    <text
      x="13"
      y="32"
      fill="#F5F3FF"
      fontSize="12"
      fontWeight="800"
      fontFamily="JetBrains Mono, monospace"
    >
      &gt;_
    </text>
    <path d="M18 44V49M34 44V49M13 49H39" stroke="#2E1065" strokeWidth="2.2" strokeLinecap="round" />

    {/* Admin Bastion Shield ("Admins" — fixed from base graphic typo) */}
    <path
      d="M53 3L69 8.2V19C69 26.8 62.6 31.6 53 35C43.4 31.6 37 26.8 37 19V8.2L53 3Z"
      fill="#7D3FA0"
      stroke="#2E1065"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <text
      x="53"
      y="20.5"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="8.2"
      fontWeight="800"
      fontFamily="Inter, sans-serif"
    >
      Admins
    </text>

    {/* Admin User Silhouette */}
    <circle cx="54" cy="39" r="5" fill="#C4B5FD" stroke="#2E1065" strokeWidth="1.8" />
    <path
      d="M44 53C44 48.2 48.5 45.5 54 45.5C59.5 45.5 64 48.2 64 53"
      fill="#7D3FA0"
      stroke="#2E1065"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const AirGappedVaultIcon: React.FC = () => (
  <svg viewBox="0 0 58 48" className="w-[46px] h-[38px] shrink-0" fill="none">
    <rect x="4" y="4" width="38" height="36" rx="4.5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.2" />
    <rect x="8.5" y="8.5" width="29" height="27" rx="2.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
    <circle cx="23" cy="22" r="8.2" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
    <circle cx="23" cy="22" r="2.6" fill="#1E293B" />
    <line x1="23" y1="14" x2="23" y2="17.5" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="23" y1="26.5" x2="23" y2="30" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="15" y1="22" x2="18.5" y2="22" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="27.5" y1="22" x2="31" y2="22" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="8" y="40" width="6" height="4" rx="1" fill="#1E293B" />
    <rect x="32" y="40" width="6" height="4" rx="1" fill="#1E293B" />
    {/* Padlock Overlay */}
    <path d="M40.5 27V23.2A4.5 4.5 0 0 1 49.5 23.2V27" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="36.5" y="26.5" width="17" height="15" rx="2.8" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
    <circle cx="45" cy="33" r="1.8" fill="#F8FAFC" />
    <line x1="45" y1="34.5" x2="45" y2="37.5" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   MAIN INTERACTIVE VECTOR STAGE — OBJECTIVE 3.2
   ============================================================================ */

export const Objective32VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  // DOM anchor refs for exact ResizeObserver-measured SVG connectors
  const cloudRef = useRef<HTMLButtonElement>(null);
  const nsPillRef = useRef<HTMLButtonElement>(null);
  const failPillRef = useRef<HTMLButtonElement>(null);
  const ngfwRef = useRef<HTMLButtonElement>(null);
  const revProxyRef = useRef<HTMLButtonElement>(null);
  const loadBalancerRef = useRef<HTMLButtonElement>(null);
  const webServersRef = useRef<HTMLButtonElement>(null);
  const internalFwRef = useRef<HTMLButtonElement>(null);
  const remoteWorkerRef = useRef<HTMLButtonElement>(null);
  const stage4BoxRef = useRef<HTMLDivElement>(null);

  const [paths, setPaths] = useState<ComputedPaths>(EMPTY_PATHS);

  const recomputePaths = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setPaths(EMPTY_PATHS);
      return;
    }

    const sRect = stage.getBoundingClientRect();
    const rel = (el: HTMLElement | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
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

    const cloud = rel(cloudRef.current);
    const nsPill = rel(nsPillRef.current);
    const failPill = rel(failPillRef.current);
    const ngfw = rel(ngfwRef.current);
    const rev = rel(revProxyRef.current);
    const lb = rel(loadBalancerRef.current);
    const web = rel(webServersRef.current);
    const ifw = rel(internalFwRef.current);
    const remote = rel(remoteWorkerRef.current);
    const st4 = rel(stage4BoxRef.current);

    if (!cloud || !nsPill || !failPill || !ngfw || !rev || !lb || !web || !ifw || !remote || !st4) return;

    const makeStepped = (x1: number, y1: number, x2: number, y2: number, midX: number) => {
      if (Math.abs(y2 - y1) < 5) {
        return `M ${x1} ${y1} L ${x2} ${y2}`;
      }
      const dir = y2 > y1 ? 1 : -1;
      const rad = Math.min(9, Math.abs(y2 - y1) / 2, Math.abs(midX - x1) / 2, Math.abs(x2 - midX) / 2);
      return `M ${x1} ${y1} L ${midX - rad} ${y1} Q ${midX} ${y1} ${midX} ${y1 + dir * rad} L ${midX} ${y2 - dir * rad} Q ${midX} ${y2} ${midX + rad} ${y2} L ${x2} ${y2}`;
    };

    // 1. Stage 1: Untrusted Internet -> External NGFW / WAF horizontal North-South pipe
    // Centered exactly in the open channel between the North-South and Fail-Open pills
    const s1Y = (nsPill.bottom + failPill.top) / 2;
    const stage1Arrow = `M ${cloud.right + 4} ${s1Y} L ${ngfw.left - 8} ${s1Y}`;

    // 2. Stage 1 -> Stage 2: 3 stepped orthogonal blue streams from NGFW into DMZ nodes
    const dmzInStartX = ngfw.right + 2;
    const dmzInEndX = rev.left - 7;
    const dmzInMidX = dmzInStartX + (dmzInEndX - dmzInStartX) * 0.48;
    const dmzInputs = [
      makeStepped(dmzInStartX, lb.cy - 14, dmzInEndX, rev.cy, dmzInMidX),
      makeStepped(dmzInStartX, lb.cy, dmzInEndX, lb.cy, dmzInMidX),
      makeStepped(dmzInStartX, lb.cy + 14, dmzInEndX, web.cy, dmzInMidX),
    ];

    // 3. Stage 2 -> Stage 3: 3 converging orthogonal teal streams from DMZ into Internal Firewall
    const dmzOutStartX = rev.right + 2;
    const dmzOutEndX = ifw.left - 7;
    const dmzOutMidX = dmzOutStartX + (dmzOutEndX - dmzOutStartX) * 0.52;
    const dmzOutputs = [
      makeStepped(dmzOutStartX, rev.cy, dmzOutEndX, lb.cy - 14, dmzOutMidX),
      makeStepped(dmzOutStartX, lb.cy, dmzOutEndX, lb.cy, dmzOutMidX),
      makeStepped(dmzOutStartX, web.cy, dmzOutEndX, lb.cy + 14, dmzOutMidX),
    ];

    // 4. Stage 3 -> Stage 4: Horizontal inspected traffic pipe into Segmented Internal Network
    const internalY = lb.cy + 10;
    const internalToLan = `M ${ifw.right + 2} ${internalY} L ${st4.left - 7} ${internalY}`;

    // 5. Arched Dashed Teal VPN Tunnel curving from Internal Firewall up to Remote Worker
    const corridorX = ifw.right + (st4.left - ifw.right) * 0.52;
    const vpnEndY = lb.cy - 16;
    const vpnStartX = Math.max(corridorX + 10, remote.left - 4);
    const vpnStartY = remote.cy;
    const topRad = Math.min(12, Math.max(4, (vpnStartX - corridorX) * 0.45));
    const botRad = Math.min(16, Math.max(6, (corridorX - ifw.right) * 0.65));

    const vpnFullPath = [
      `M ${vpnStartX} ${vpnStartY}`,
      `L ${corridorX + topRad} ${vpnStartY}`,
      `Q ${corridorX} ${vpnStartY} ${corridorX} ${vpnStartY + topRad}`,
      `L ${corridorX} ${vpnEndY - botRad}`,
      `Q ${corridorX} ${vpnEndY} ${corridorX - botRad} ${vpnEndY}`,
      `L ${ifw.right + 3} ${vpnEndY}`,
    ].join(' ');

    // Translucent rounded conduit sleeve wrapping the lower arched elbow (exact match to 3.2 .jpg!)
    const sleeveTopY = Math.max(st4.top + 8, vpnStartY + 38);
    const vpnConduitSleeve = [
      `M ${corridorX} ${sleeveTopY}`,
      `L ${corridorX} ${vpnEndY - botRad}`,
      `Q ${corridorX} ${vpnEndY} ${corridorX - botRad} ${vpnEndY}`,
      `L ${ifw.right + 5} ${vpnEndY}`,
    ].join(' ');

    setPaths({
      width: sRect.width,
      height: sRect.height,
      stage1Arrow,
      dmzInputs,
      dmzOutputs,
      internalToLan,
      vpnFullPath,
      vpnConduitSleeve,
      vpnCap: { x: corridorX, y: sleeveTopY },
    });
  };

  useLayoutEffect(() => {
    recomputePaths();
    const ro = new ResizeObserver(() => recomputePaths());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputePaths);
    const timer = window.setTimeout(recomputePaths, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputePaths);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputePaths());
  }, []);

  // GSAP MotionPathPlugin animated packet streams with strict opacity-after-align & .progress(offset)
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const root = stageRef.current;
      if (!root) return;

      const animatePacket = (
        dotSelector: string,
        pathId: string,
        duration: number,
        offset: number,
        ease = 'none',
        yoyo = false,
      ) => {
        const pathEl = root.querySelector<SVGPathElement>(`#${pathId}`);
        const dotEl = root.querySelector<SVGCircleElement>(dotSelector);
        if (!pathEl || !dotEl) return;
        const d = pathEl.getAttribute('d')?.trim();
        if (!d) return;
        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const tween = gsap.to(dotEl, {
          duration,
          repeat: -1,
          yoyo,
          ease,
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(offset);
        gsap.set(dotEl, { opacity: 1 });
      };

      // Stage 1 North-South Ingress packet
      animatePacket('.o32-pkt-s1', 'o32-beam-s1', 1.7, 0.25, 'power1.inOut');

      // Stage 1 -> Stage 2 DMZ Input streams
      paths.dmzInputs.forEach((_, i) => {
        animatePacket(`.o32-pkt-dmz-in-${i}`, `o32-beam-dmz-in-${i}`, 1.9 + i * 0.16, (i * 0.31 + 0.12) % 1, 'power1.inOut');
      });

      // Stage 2 -> Stage 3 Internal Firewall converging streams
      paths.dmzOutputs.forEach((_, i) => {
        animatePacket(`.o32-pkt-dmz-out-${i}`, `o32-beam-dmz-out-${i}`, 1.85 + i * 0.14, (i * 0.29 + 0.22) % 1, 'power1.inOut');
      });

      // Stage 3 -> Stage 4 Inspected LAN feed
      animatePacket('.o32-pkt-lan', 'o32-beam-lan', 1.4, 0.4, 'none');

      // Arched Dashed Teal VPN Tunnel (2 staggered encrypted packets)
      animatePacket('.o32-pkt-vpn-0', 'o32-beam-vpn', 2.8, 0.15, 'none');
      animatePacket('.o32-pkt-vpn-1', 'o32-beam-vpn', 2.8, 0.65, 'none');

      const vpnDash = root.querySelector<SVGPathElement>('.o32-vpn-dash');
      if (vpnDash && vpnDash.getAttribute('d')?.trim()) {
        gsap.fromTo(
          vpnDash,
          { strokeDashoffset: 24 },
          { strokeDashoffset: 0, duration: 1.5, repeat: -1, ease: 'none' },
        );
      }

      // Stage 4 East-West Bidirectional Traffic packets
      animatePacket('.o32-pkt-ew-r', 'o32-beam-ew-r', 1.6, 0.2, 'none');
      animatePacket('.o32-pkt-ew-l', 'o32-beam-ew-l', 1.6, 0.7, 'none');
    },
    { scope: stageRef, dependencies: [paths, animationsEnabled], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, forceTrap = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    if (!mastered && !(showExamTraps && (concept.isExamTrap || forceTrap))) {
      return null;
    }
    return (
      <div className="absolute -top-2.5 -right-2.5 flex items-center gap-1 z-30 pointer-events-none">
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
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title="Contains a high-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-4 select-none"
    >
      {/* =====================================================================
          DOM-MEASURED GSAP ANIMATED CONNECTOR OVERLAY (DESKTOP >= 1024px)
         ===================================================================== */}
      {paths.width > 0 && (
        <svg
          width={paths.width}
          height={paths.height}
          viewBox={`0 0 ${paths.width} ${paths.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-20 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <marker id="o32ArrowSlate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#334155" />
            </marker>
            <marker id="o32ArrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#1E64B5" />
            </marker>
            <marker id="o32ArrowTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#0E8A86" />
            </marker>
            <filter id="o32PacketGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Stage 1: Untrusted Internet -> External NGFW / WAF */}
          {paths.stage1Arrow && (
            <g>
              <path d={paths.stage1Arrow} stroke="#FFFFFF" strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.88" />
              <path d={paths.stage1Arrow} stroke="#CBD5E1" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path
                id="o32-beam-s1"
                d={paths.stage1Arrow}
                stroke="#334155"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#o32ArrowSlate)"
              />
              {animationsEnabled && (
                <circle
                  className="o32-pkt-s1"
                  r="4.2"
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#o32PacketGlow)"
                />
              )}
            </g>
          )}

          {/* 2. Stage 1 -> Stage 2: 3 Stepped Orthogonal Blue DMZ Input Streams */}
          {paths.dmzInputs.map((d, i) => (
            <g key={`dmz-in-${i}`}>
              <path d={d} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id={`o32-beam-dmz-in-${i}`}
                d={d}
                stroke="#1E64B5"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#o32ArrowBlue)"
              />
              {animationsEnabled && (
                <circle
                  className={`o32-pkt-dmz-in-${i}`}
                  r="3.9"
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  opacity={0}
                  filter="url(#o32PacketGlow)"
                />
              )}
            </g>
          ))}

          {/* 3. Stage 2 -> Stage 3: 3 Converging Orthogonal Teal Internal Gateway Streams */}
          {paths.dmzOutputs.map((d, i) => (
            <g key={`dmz-out-${i}`}>
              <path d={d} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id={`o32-beam-dmz-out-${i}`}
                d={d}
                stroke="#0E8A86"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#o32ArrowTeal)"
              />
              {animationsEnabled && (
                <circle
                  className={`o32-pkt-dmz-out-${i}`}
                  r="3.9"
                  fill="#2DD4BF"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  opacity={0}
                  filter="url(#o32PacketGlow)"
                />
              )}
            </g>
          ))}

          {/* 4. Stage 3 -> Stage 4: Inspected Internal Traffic Feed */}
          {paths.internalToLan && (
            <g>
              <path d={paths.internalToLan} stroke="#FFFFFF" strokeWidth="5.5" fill="none" strokeLinecap="round" opacity="0.85" />
              <path
                id="o32-beam-lan"
                d={paths.internalToLan}
                stroke="#0E8A86"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                markerEnd="url(#o32ArrowTeal)"
              />
              {animationsEnabled && (
                <circle
                  className="o32-pkt-lan"
                  r="4"
                  fill="#2DD4BF"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  opacity={0}
                  filter="url(#o32PacketGlow)"
                />
              )}
            </g>
          )}

          {/* 5. Arched Dashed Teal VPN Tunnel Conduit from Remote Laptop -> Internal Firewall */}
          {paths.vpnFullPath && (
            <g>
              {/* Translucent Rounded Conduit Sleeve on lower arched curve */}
              {paths.vpnConduitSleeve && (
                <>
                  <path
                    d={paths.vpnConduitSleeve}
                    stroke="#64748B"
                    strokeWidth="14"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.5"
                  />
                  <path
                    d={paths.vpnConduitSleeve}
                    stroke="#E6F7F5"
                    strokeWidth="10.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.92"
                  />
                </>
              )}
              {paths.vpnCap && (
                <ellipse
                  cx={paths.vpnCap.x}
                  cy={paths.vpnCap.y}
                  rx="7"
                  ry="2.8"
                  fill="#CBD5E1"
                  stroke="#64748B"
                  strokeWidth="1.4"
                />
              )}

              {/* Full Encrypted Tunnel Centerline */}
              <path
                id="o32-beam-vpn"
                className="o32-vpn-dash"
                d={paths.vpnFullPath}
                stroke="#0E8A86"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {animationsEnabled && (
                <>
                  <circle
                    className="o32-pkt-vpn-0"
                    r="3.8"
                    fill="#14B8A6"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    opacity={0}
                    filter="url(#o32PacketGlow)"
                  />
                  <circle
                    className="o32-pkt-vpn-1"
                    r="3.8"
                    fill="#2DD4BF"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    opacity={0}
                    filter="url(#o32PacketGlow)"
                  />
                </>
              )}
            </g>
          )}
        </svg>
      )}

      {/* =====================================================================
          TOP FLOATING REMOTE WORKER ANCHOR (Positioned over Stage 3 -> 4 Gap)
         ===================================================================== */}
      <div className="relative z-10 flex justify-end lg:justify-start lg:pl-[67%] mb-1">
        <motion.button
          ref={remoteWorkerRef}
          type="button"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onSelectConcept(byId('32-vpn-sdwan-sase'), 0)}
          className="group relative inline-flex items-center gap-2.5 rounded-[13px] border-[1.7px] border-[#0E8A86]/55 hover:border-[#0E8A86] bg-white/95 px-3 py-1.5 shadow-[0_4px_14px_rgba(14,138,134,0.1)] hover:shadow-md transition-all cursor-pointer"
        >
          {renderCardBadges('32-vpn-sdwan-sase')}
          <div className="text-right">
            <div className="text-[12.5px] font-extrabold text-[#111C2D] group-hover:text-[#0E8A86] transition-colors leading-tight">
              VPN / SD-WAN / SASE
            </div>
            <div className="text-[9.5px] font-semibold text-[#0F4C4A] leading-tight mt-0.5 flex items-center justify-end gap-1">
              <span>SSL 443 · IPsec · Cloud Edge</span>
              <ArrowUpRight className="w-2.5 h-2.5 opacity-75" />
            </div>
          </div>
          <RemoteWorkerIcon />
        </motion.button>
      </div>

      {/* =====================================================================
          MAIN 4-STAGE HORIZONTAL ENTERPRISE NETWORK TOPOLOGY
         ===================================================================== */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[25%_17.6%_13.4%_34%] justify-between gap-5 lg:gap-0 items-stretch">
        {/* ===================================================================
            STAGE 1: INTERNET EDGE (Cloud -> Pills -> External NGFW / WAF)
           =================================================================== */}
        <section className="flex flex-col">
          <div className="text-center mb-2.5">
            <div className="text-[11.5px] font-extrabold tracking-[0.06em] uppercase text-[#111C2D] leading-tight">
              STAGE 1:
            </div>
            <div className="text-[12px] font-extrabold tracking-[0.04em] uppercase text-[#111C2D] leading-tight">
              INTERNET EDGE
            </div>
          </div>

          <div className="flex-1 flex items-center justify-between gap-2 py-2">
            {/* Left: Untrusted Internet Cloud */}
            <motion.button
              ref={cloudRef}
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('32-firewalls-waf-utm'), 0)}
              className="group relative flex flex-col items-center text-center px-1.5 py-2 rounded-[14px] hover:bg-white/75 transition-all cursor-pointer shrink-0"
            >
              <UntrustedCloudIcon />
              <div className="mt-1.5 text-[12px] font-extrabold text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                Untrusted
                <br />
                Internet
              </div>
            </motion.button>

            {/* Center: North-South & Fail-Open vs. Fail-Closed Callout Pills flanking measured arrow */}
            <div className="flex flex-col items-center justify-center gap-9 z-10 shrink-0">
              <motion.button
                ref={nsPillRef}
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('32-firewalls-waf-utm'), 0)}
                className="relative rounded-[10px] border border-slate-300 hover:border-[#1E64B5] bg-white/95 px-2.5 py-1.5 text-center shadow-[0_3px_10px_rgba(15,23,42,0.06)] transition-all cursor-pointer"
              >
                <div className="text-[10.5px] font-extrabold text-[#111C2D] leading-tight">
                  North-South
                </div>
                <div className="text-[10px] font-bold text-[#1E64B5] leading-tight mt-0.5">
                  ← Traffic →
                </div>
                <span className="hidden lg:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white border-r border-b border-slate-300" />
              </motion.button>

              <motion.button
                ref={failPillRef}
                type="button"
                whileHover={{ y: 1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('32-ips-ids-tap'), 1)}
                className="relative rounded-[10px] border border-slate-300 hover:border-[#D97706] bg-white/95 px-2.5 py-1.5 text-center shadow-[0_3px_10px_rgba(15,23,42,0.06)] transition-all cursor-pointer"
              >
                <span className="hidden lg:block absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white border-l border-t border-slate-300" />
                <div className="text-[10px] font-extrabold text-[#111C2D] leading-tight">
                  Fail-Open vs.
                </div>
                <div className="text-[10px] font-extrabold text-[#475569] leading-tight mt-0.5">
                  Fail-Closed
                </div>
              </motion.button>
            </div>

            {/* Right: External NGFW / WAF Transparent Hero Asset */}
            <motion.button
              ref={ngfwRef}
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('32-firewalls-waf-utm'), 1)}
              className="group relative flex flex-col items-center text-center px-2 py-2.5 rounded-[15px] border border-transparent hover:border-[#2563EB]/40 hover:bg-white/80 hover:shadow-[0_8px_22px_rgba(30,100,181,0.12)] transition-all cursor-pointer shrink-0"
            >
              {renderCardBadges('32-firewalls-waf-utm')}
              <img
                src="/assets/hero-32-enterprise-ngfw.png"
                alt="External NGFW and WAF Appliance"
                className="w-[100px] h-[100px] xl:w-[110px] xl:h-[110px] object-contain drop-shadow-[0_8px_16px_rgba(30,100,181,0.22)] transition-transform duration-300 group-hover:scale-105"
              />
              <div className="mt-1 text-[12px] font-extrabold text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                External
                <br />
                NGFW / WAF
              </div>
              <div className="text-[9px] font-bold text-[#1E64B5] mt-0.5">
                L4 · L7 DPI · UTM
              </div>
            </motion.button>
          </div>
        </section>

        {/* ===================================================================
            STAGE 2: SCREENED SUBNET / DMZ (Soft-Blue Rounded Zone)
           =================================================================== */}
        <section className="flex flex-col">
          <div className="text-center mb-2.5">
            <div className="text-[11.5px] font-extrabold tracking-[0.06em] uppercase text-[#111C2D] leading-tight">
              STAGE 2:
            </div>
            <div className="text-[12px] font-extrabold tracking-[0.04em] uppercase text-[#111C2D] leading-tight">
              SCREENED SUBNET
            </div>
          </div>

          <div className="flex-1 rounded-[18px] border-2 border-[#2563EB] bg-[#EBF4FF]/85 shadow-[0_8px_24px_rgba(30,100,181,0.1)] px-3 pt-2.5 pb-3 flex flex-col justify-between gap-2 overflow-visible">
            <h2 className="text-center text-[12.5px] font-extrabold text-[#111C2D] tracking-[0.01em] shrink-0">
              Screened Subnet / DMZ
            </h2>

            {/* Node 1: Reverse Proxy */}
            <motion.button
              ref={revProxyRef}
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('32-proxies-dmz-jump'), 1)}
              className="group relative w-full rounded-[12px] border-[1.6px] border-[#93C5FD] hover:border-[#1E64B5] bg-white/95 px-2.5 py-2 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center"
            >
              {renderCardBadges('32-proxies-dmz-jump')}
              <ReverseProxyIcon />
              <div className="mt-1 text-[11.5px] font-extrabold text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                Reverse Proxy
              </div>
              <div className="text-[9.2px] font-semibold text-[#475569] leading-tight mt-0.5">
                Protects Inbound Servers
              </div>
            </motion.button>

            {/* Node 2: Load Balancer */}
            <motion.button
              ref={loadBalancerRef}
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('32-proxies-dmz-jump'), 0)}
              className="group relative w-full rounded-[12px] border-[1.6px] border-[#93C5FD] hover:border-[#1E64B5] bg-white/95 px-2.5 py-2 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center"
            >
              <LoadBalancerIcon />
              <div className="mt-1 text-[11.5px] font-extrabold text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                Load Balancer
              </div>
              <div className="text-[9.2px] font-semibold text-[#475569] leading-tight mt-0.5">
                Active-Active · SSL Offload
              </div>
            </motion.button>

            {/* Node 3: Public Web Servers */}
            <motion.button
              ref={webServersRef}
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('32-proxies-dmz-jump'), 0)}
              className="group relative w-full rounded-[12px] border-[1.6px] border-[#93C5FD] hover:border-[#1E64B5] bg-white/95 px-2.5 py-2 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center"
            >
              <PublicWebServersIcon />
              <div className="mt-1 text-[11.5px] font-extrabold text-[#111C2D] group-hover:text-[#1E64B5] leading-tight">
                Public Web Servers
              </div>
              <div className="text-[9.2px] font-semibold text-[#475569] leading-tight mt-0.5">
                Isolated Public App Tier
              </div>
            </motion.button>
          </div>
        </section>

        {/* ===================================================================
            STAGE 3: INTERNAL SECURITY GATEWAY (Teal Gate + IPS / TAP Sensors)
           =================================================================== */}
        <section className="flex flex-col">
          <div className="text-center mb-2.5">
            <div className="text-[11.5px] font-extrabold tracking-[0.06em] uppercase text-[#111C2D] leading-tight">
              STAGE 3:
            </div>
            <div className="text-[11.5px] font-extrabold tracking-[0.03em] uppercase text-[#111C2D] leading-tight">
              INTERNAL SECURITY
              <br />
              GATEWAY
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center py-2">
            <motion.button
              ref={internalFwRef}
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('32-ips-ids-tap'), 0)}
              className="group relative flex flex-col items-center text-center px-3 py-3 rounded-[16px] border border-transparent hover:border-[#0E8A86]/50 hover:bg-[#E6F7F5]/70 hover:shadow-[0_8px_22px_rgba(14,138,134,0.14)] transition-all cursor-pointer"
            >
              {renderCardBadges('32-ips-ids-tap')}
              <InternalFirewallGateIcon />
              <div className="mt-2 text-[12.5px] font-extrabold text-[#111C2D] group-hover:text-[#0E8A86] leading-tight">
                Internal Firewall
              </div>
              <div className="text-[10.5px] font-bold text-[#0F4C4A] leading-tight mt-0.5">
                &amp; IPS / TAP Sensors
              </div>
              <div className="mt-2 flex flex-col gap-1 w-full">
                <span className="rounded-full bg-[#E6F7F5] border border-[#0E8A86]/35 px-2 py-0.5 text-[9px] font-extrabold text-[#0F4C4A]">
                  Inline IPS · Active Block
                </span>
                <span className="rounded-full bg-white/90 border border-slate-300 px-2 py-0.5 text-[9px] font-bold text-slate-600">
                  Out-of-Band SPAN / TAP
                </span>
              </div>
            </motion.button>
          </div>
        </section>

        {/* ===================================================================
            STAGE 4: SEGMENTED INTERNAL NETWORK + AIR-GAPPED VAULT BELOW
           =================================================================== */}
        <section className="flex flex-col">
          <div className="text-center mb-2.5">
            <div className="text-[11.5px] font-extrabold tracking-[0.06em] uppercase text-[#111C2D] leading-tight">
              STAGE 4:
            </div>
            <div className="text-[12px] font-extrabold tracking-[0.04em] uppercase text-[#111C2D] leading-tight">
              SEGMENTED INTERNAL NETWORK
            </div>
          </div>

          {/* Outer Slate-Bordered Segmented Internal Network Container */}
          <div
            ref={stage4BoxRef}
            className="flex-1 rounded-[18px] border-2 border-[#94A3B8] bg-[#F8FAFC]/95 shadow-[0_8px_24px_rgba(15,23,42,0.08)] px-3 pt-2.5 pb-3 flex flex-col gap-2.5 overflow-visible"
          >
            <h2 className="text-center text-[12.5px] font-extrabold text-[#111C2D] tracking-[0.01em] shrink-0">
              Segmented Internal Network
            </h2>

            {/* Inner Horizontal Split: Orange VLAN Segments <-> East-West <-> Purple Admin Zone */}
            <div className="flex-1 flex flex-col sm:flex-row items-stretch gap-1.5">
              {/* LEFT SUB-ZONE: ORANGE VLAN SEGMENTS & 802.1X NAC */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('32-8021x-cabling'), 0)}
                className="group relative flex-1 rounded-[14px] border-2 border-[#DF6B27] bg-[#FFF2E4]/95 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col text-left overflow-visible"
              >
                {renderCardBadges('32-8021x-cabling')}
                <div className="rounded-t-[12px] bg-gradient-to-r from-[#D45F1C] to-[#EA7226] px-2.5 py-1.5 text-center text-[11px] font-extrabold text-white tracking-[0.02em]">
                  VLAN Segments
                </div>

                <div className="p-2.5 flex-1 flex items-center justify-between gap-1">
                  {/* VLAN 1 / ... / VLAN 2 Bracket Stack matching .jpg */}
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <span className="w-[52px] rounded-[5px] bg-[#DF6B27] py-0.5 text-center text-[9.5px] font-extrabold text-white shadow-2xs">
                      VLAN 1
                    </span>
                    <span className="w-[52px] h-[14px] rounded-[4px] bg-[#F08C4B] border border-[#DF6B27]/60" />
                    <div className="flex flex-col items-center gap-[3px] py-0.5" aria-hidden="true">
                      <span className="w-1 h-1 rounded-full bg-[#DF6B27]" />
                      <span className="w-1 h-1 rounded-full bg-[#DF6B27]" />
                      <span className="w-1 h-1 rounded-full bg-[#DF6B27]" />
                    </div>
                    <span className="w-[52px] rounded-[5px] bg-[#DF6B27] py-0.5 text-center text-[9.5px] font-extrabold text-white shadow-2xs">
                      VLAN 2
                    </span>
                    <span className="w-[52px] h-[14px] rounded-[4px] bg-[#F08C4B] border border-[#DF6B27]/60" />
                  </div>

                  {/* Trunk Bracket Trace from VLANs to Managed Switch */}
                  <svg viewBox="0 0 18 86" className="w-[15px] h-[82px] shrink-0" fill="none" aria-hidden="true">
                    <path
                      d="M 1 16 H 8 Q 11 16 11 19 V 38 Q 11 43 16 43 M 1 70 H 8 Q 11 70 11 67 V 48 Q 11 43 16 43"
                      stroke="#9A3412"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Switch + 802.1X NAC Label */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <NacSwitchIcon />
                    <div className="mt-1.5 text-[10.8px] font-extrabold text-[#111C2D] group-hover:text-[#DF6B27] leading-tight">
                      802.1X NAC
                      <br />
                      Switch Ports
                    </div>
                    <div className="text-[8.8px] font-bold text-[#9A3412] mt-0.5">
                      EAP · RADIUS
                    </div>
                  </div>
                </div>
              </motion.button>

              {/* CENTER BRIDGE: EAST-WEST BIDIRECTIONAL TRAFFIC */}
              <div className="flex sm:flex-col items-center justify-center gap-1.5 px-0.5 shrink-0">
                <div className="relative rounded-[9px] border border-slate-300 bg-white px-2 py-1 text-center shadow-2xs">
                  <div className="text-[9.5px] font-extrabold text-[#111C2D] leading-tight">
                    East-West
                  </div>
                  <div className="text-[9.5px] font-bold text-[#475569] leading-tight">
                    Traffic
                  </div>
                  <span className="hidden sm:block absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-white border-r border-b border-slate-300" />
                </div>

                {/* Dual Bidirectional Opposing Animated Arrows */}
                <svg viewBox="0 0 54 26" className="w-[46px] h-[24px] overflow-visible" aria-hidden="true">
                  <defs>
                    <marker id="o32EwRight" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#475569" />
                    </marker>
                    <marker id="o32EwLeft" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 9 5 L 0 9 z" fill="#475569" />
                    </marker>
                  </defs>
                  {/* Top Left -> Right */}
                  <path
                    id="o32-beam-ew-r"
                    d="M 4 8 L 48 8"
                    stroke="#475569"
                    strokeWidth="2"
                    strokeLinecap="round"
                    markerEnd="url(#o32EwRight)"
                  />
                  {/* Bottom Right -> Left */}
                  <path
                    id="o32-beam-ew-l"
                    d="M 50 18 L 6 18"
                    stroke="#475569"
                    strokeWidth="2"
                    strokeLinecap="round"
                    markerEnd="url(#o32EwLeft)"
                  />
                  {animationsEnabled && (
                    <>
                      <circle
                        className="o32-pkt-ew-r"
                        r="3"
                        fill="#DF6B27"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                        opacity={0}
                      />
                      <circle
                        className="o32-pkt-ew-l"
                        r="3"
                        fill="#7D3FA0"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                        opacity={0}
                      />
                    </>
                  )}
                </svg>
              </div>

              {/* RIGHT SUB-ZONE: PURPLE SECURE ADMINISTRATION ZONE */}
              <div className="flex-1 rounded-[14px] border-2 border-[#7D3FA0] bg-[#F5ECFC]/95 shadow-xs flex flex-col overflow-visible">
                <div className="rounded-t-[12px] bg-gradient-to-r from-[#6B2D91] to-[#8445AA] px-2.5 py-1.5 text-center text-[10.5px] font-extrabold text-white tracking-[0.01em]">
                  Secure Administration Zone
                </div>

                <div className="p-2 flex-1 flex items-center justify-around gap-1.5">
                  {/* Forward Proxy (Outbound Client Filtering) */}
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectConcept(byId('32-proxies-dmz-jump'), 2)}
                    className="group relative flex-1 flex flex-col items-center text-center rounded-[11px] px-1.5 py-2 hover:bg-white/90 hover:shadow-sm transition-all cursor-pointer"
                  >
                    <ForwardProxyIcon />
                    <div className="mt-1.5 text-[11px] font-extrabold text-[#111C2D] group-hover:text-[#7D3FA0] leading-tight">
                      Forward
                      <br />
                      Proxy
                    </div>
                    <div className="text-[8.8px] font-bold text-[#6B2D91] mt-0.5">
                      Outbound LAN
                    </div>
                  </motion.button>

                  <div className="h-14 w-[1.5px] bg-[#D8B4FE]/70 shrink-0" aria-hidden="true" />

                  {/* Jump Server (Hardened Bastion for Admins) */}
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectConcept(byId('32-proxies-dmz-jump'), 3)}
                    className="group relative flex-1 flex flex-col items-center text-center rounded-[11px] px-1.5 py-2 hover:bg-white/90 hover:shadow-sm transition-all cursor-pointer"
                  >
                    <JumpServerIcon />
                    <div className="mt-1 text-[11px] font-extrabold text-[#111C2D] group-hover:text-[#7D3FA0] leading-tight">
                      Jump Server
                    </div>
                    <div className="text-[8.8px] font-bold text-[#6B2D91] mt-0.5">
                      Bastion · MFA
                    </div>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          BOTTOM-RIGHT STANDALONE AIR-GAPPED SAFE BOX (Physically Isolated)
         ===================================================================== */}
      <div className="relative z-10 mt-3 flex justify-end">
        <motion.button
          type="button"
          whileHover={{ y: -2, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onSelectConcept(byId('32-8021x-cabling'), 3)}
          className="group relative inline-flex items-center gap-3 rounded-[14px] border-2 border-[#94A3B8] hover:border-[#1E293B] bg-white/95 px-4 py-2 shadow-[0_6px_18px_rgba(15,23,42,0.08)] hover:shadow-md transition-all cursor-pointer"
        >
          <AirGappedVaultIcon />
          <div className="text-left">
            <div className="text-[12.5px] font-extrabold text-[#111C2D] leading-tight">
              Air-Gapped
            </div>
            <div className="text-[10.5px] font-semibold text-[#475569] leading-tight mt-0.5">
              Physically Isolated
            </div>
          </div>
        </motion.button>
      </div>
    </div>
  );
};

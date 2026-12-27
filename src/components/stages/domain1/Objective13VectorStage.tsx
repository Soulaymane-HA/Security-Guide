import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_1_3 } from '../../../data/objectives/domain1/obj_1_3';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_1_3.concepts.find((c) => c.id === id) ?? OBJ_1_3.concepts[0];

type StepIconKind = 'request' | 'cab' | 'sandbox' | 'deploy' | 'audit';

interface ChevronStep {
  id: string;
  headingLine1: string;
  headingLine2: string;
  caption: string;
  border: string;
  headerFrom: string;
  headerTo: string;
  packetFill: string;
  icon: StepIconKind;
  hasLeftNotch: boolean;
  hasRightTip: boolean;
  trapTooltip?: string;
}

const CHEVRON_STEPS: readonly ChevronStep[] = [
  {
    id: 'd1-3-request-dual-risk',
    headingLine1: '1. Request &',
    headingLine2: 'Impact Analysis',
    caption: 'Stakeholders, ownership, dependency check, legacy app risk.',
    border: '#1E60A8',
    headerFrom: '#1A569B',
    headerTo: '#256EC0',
    packetFill: '#3B82F6',
    icon: 'request',
    hasLeftNotch: false,
    hasRightTip: true,
  },
  {
    id: 'd1-3-ccb-scope',
    headingLine1: '2. CAB',
    headingLine2: 'Approval',
    caption: 'Formal Change Advisory Board review & maintenance window scheduling.',
    border: '#0E8581',
    headerFrom: '#0B7773',
    headerTo: '#129893',
    packetFill: '#14B8A6',
    icon: 'cab',
    hasLeftNotch: true,
    hasRightTip: true,
  },
  {
    id: 'd1-3-sandbox-backup-backout',
    headingLine1: '3. Sandbox',
    headingLine2: 'Testing',
    caption: 'Validating allow/deny lists & recording test results.',
    border: '#DF6824',
    headerFrom: '#D65D1B',
    headerTo: '#EC782D',
    packetFill: '#F97316',
    icon: 'sandbox',
    hasLeftNotch: true,
    hasRightTip: true,
    trapTooltip:
      'SY0-701 Exam Trap: Allow/Deny lists are technical change examples — Sandbox testing also validates your Backout Plan before final production sign-off.',
  },
  {
    id: 'd1-3-windows-freezes-failover',
    headingLine1: '4. Production',
    headingLine2: 'Deployment',
    caption: 'Following SOPs, managing planned downtime & restarts.',
    border: '#7C3A9E',
    headerFrom: '#6D318E',
    headerTo: '#8D49B2',
    packetFill: '#A855F7',
    icon: 'deploy',
    hasLeftNotch: true,
    hasRightTip: true,
  },
  {
    id: 'd1-3-restarts-allowlists-verify',
    headingLine1: '5. Documentation',
    headingLine2: '& Audit',
    caption: 'Updating network diagrams, policies, and audit trails.',
    border: '#1C2A3F',
    headerFrom: '#162234',
    headerTo: '#253752',
    packetFill: '#334155',
    icon: 'audit',
    hasLeftNotch: true,
    hasRightTip: false,
    trapTooltip:
      'SY0-701 Exam Trap: Always pick the least disruptive of the 3 Restart Levels (App, Service/Daemon, or OS) and confirm live health with the Business Owner.',
  },
];

interface ComputedOverlayPaths {
  width: number;
  height: number;
  forwardBridges: string[];
  backoutLoop: string;
}

/**
 * Builds the exact interlocking chevron polygon matching 1.3-Change-Management-and-Security.jpg.
 * ViewBox coordinates: 260 x 326. Body spans x=[2..244], y=[2..324], corner radius r=16.
 * Right tip protrudes +18px to x=262; left notch indents +18px to x=20 across y=[130..202].
 * Adjacent 260-unit columns maintain a mathematically parallel 18-unit gap along every edge.
 */
const buildChevronCardPath = (hasLeftNotch: boolean, hasRightTip: boolean): string => {
  const rightEdge = hasRightTip
    ? 'L 244 130 L 262 166 L 244 202 L 244 308'
    : 'L 244 308';
  const leftEdge = hasLeftNotch
    ? 'L 2 202 L 20 166 L 2 130 L 2 18'
    : 'L 2 18';

  return `M 18 2 L 228 2 A 16 16 0 0 1 244 18 ${rightEdge} A 16 16 0 0 1 228 324 L 18 324 A 16 16 0 0 1 2 308 ${leftEdge} A 16 16 0 0 1 18 2 Z`;
};

const TOP_HEADER_CAP_PATH =
  'M 2 20 L 2 18 A 16 16 0 0 1 18 2 L 228 2 A 16 16 0 0 1 244 18 L 244 20 Z';

/**
 * Studio duotone vector illustrations matched 1:1 to 1.3-Change-Management-and-Security.jpg
 */
const StepDuotoneIcon: React.FC<{ kind: StepIconKind }> = ({ kind }) => {
  if (kind === 'request') {
    return (
      <svg viewBox="0 0 88 74" className="w-[78px] h-[66px]" fill="none" aria-hidden="true">
        {/* Clipboard outer board */}
        <rect
          x="13"
          y="12"
          width="36"
          height="52"
          rx="4.5"
          fill="#3E82CA"
          stroke="#182B49"
          strokeWidth="2.3"
        />
        {/* Inner crisp white sheet */}
        <rect
          x="18.5"
          y="18.5"
          width="25"
          height="40"
          rx="2"
          fill="#FFFFFF"
          stroke="#182B49"
          strokeWidth="1.8"
        />
        {/* Clipboard metal clasp */}
        <path
          d="M27.5 11.5 C27.5 8.5 34.5 8.5 34.5 11.5"
          stroke="#182B49"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="24"
          y="10.5"
          width="14"
          height="8"
          rx="2.2"
          fill="#CFE2F7"
          stroke="#182B49"
          strokeWidth="2.1"
        />
        {/* 3 checklist rows (checkmark + bar) */}
        <path
          d="M22.5 27.5 L24.6 29.6 L28.5 25.4 M31.5 27.8 H39.5"
          stroke="#182B49"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 38.5 L24.6 40.6 L28.5 36.4 M31.5 38.8 H39.5"
          stroke="#182B49"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 49.5 L24.6 51.6 L28.5 47.4 M31.5 49.8 H38.5"
          stroke="#182B49"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right-side dependency tree branches */}
        <path
          d="M49 38.5 H64 M56 21.5 V55.5 M56 21.5 H64 M56 55.5 H64"
          stroke="#182B49"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="64" y="16.5" width="11.5" height="10" rx="2.2" fill="#5FA0E3" stroke="#182B49" strokeWidth="2.1" />
        <rect x="64" y="33.5" width="11.5" height="10" rx="2.2" fill="#3E82CA" stroke="#182B49" strokeWidth="2.1" />
        <rect x="64" y="50.5" width="11.5" height="10" rx="2.2" fill="#5FA0E3" stroke="#182B49" strokeWidth="2.1" />
      </svg>
    );
  }

  if (kind === 'cab') {
    return (
      <svg viewBox="0 0 88 74" className="w-[78px] h-[66px]" fill="none" aria-hidden="true">
        {/* Calendar body */}
        <rect
          x="13"
          y="15"
          width="50"
          height="46"
          rx="5"
          fill="#FFFFFF"
          stroke="#182B49"
          strokeWidth="2.3"
        />
        {/* Solid teal calendar header */}
        <path
          d="M13 20 A5 5 0 0 1 18 15 H58 A5 5 0 0 1 63 20 V27 H13 Z"
          fill="#12928D"
          stroke="#182B49"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Binding rings */}
        <rect x="24" y="9" width="5.2" height="11.5" rx="2.6" fill="#FFFFFF" stroke="#182B49" strokeWidth="2.2" />
        <rect x="47" y="9" width="5.2" height="11.5" rx="2.6" fill="#FFFFFF" stroke="#182B49" strokeWidth="2.2" />
        {/* Calendar day grid */}
        {[
          [20, 33],
          [30, 33],
          [40, 33],
          [50, 33],
          [20, 42.5],
          [30, 42.5],
          [40, 42.5],
          [20, 52],
          [30, 52],
        ].map(([x, y], idx) => (
          <rect
            key={idx}
            x={x}
            y={y}
            width="6.2"
            height="6.2"
            rx="1.2"
            fill="#9CE0DA"
            stroke="#182B49"
            strokeWidth="1.7"
          />
        ))}
        {/* Overlapping approval checkmark medallion */}
        <circle cx="60" cy="52" r="14.2" fill="#FFFFFF" />
        <circle cx="60" cy="52" r="12.4" fill="#12928D" stroke="#182B49" strokeWidth="2.3" />
        <path
          d="M54.2 52.2 L58.2 56.2 L66.2 47.6"
          stroke="#FFFFFF"
          strokeWidth="2.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'sandbox') {
    return (
      <svg viewBox="0 0 88 74" className="w-[78px] h-[66px]" fill="none" aria-hidden="true">
        {/* Erlenmeyer laboratory flask */}
        <path
          d="M28 14 V28 L15.5 55.2 A4.5 4.5 0 0 0 19.6 61.5 H46.4 A4.5 4.5 0 0 0 50.5 55.2 L38 28 V14"
          fill="#FFFFFF"
          stroke="#182B49"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Orange test reagent liquid */}
        <path
          d="M22.2 41 H43.8 L48.8 54.6 A2.8 2.8 0 0 1 46.2 58.6 H19.8 A2.8 2.8 0 0 1 17.2 54.6 Z"
          fill="#EA7426"
        />
        {/* Floating bubbles in reagent */}
        <circle cx="28" cy="48.5" r="2.3" fill="#FFF7ED" />
        <circle cx="35.5" cy="52.5" r="1.8" fill="#FFF7ED" />
        <circle cx="33" cy="44" r="1.4" fill="#FFF7ED" />
        {/* Flask top lip */}
        <rect x="25" y="10.5" width="16" height="4.8" rx="2.4" fill="#FFFFFF" stroke="#182B49" strokeWidth="2.2" />
        {/* Overlapping orange security terminal shield */}
        <path
          d="M57 21 L72 26.8 V38.5 C72 49.4 65.8 57.5 57 62.2 C48.2 57.5 42 49.4 42 38.5 V26.8 Z"
          fill="#E57B32"
          stroke="#182B49"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Subtle left shield sheen */}
        <path
          d="M57 23.6 L44.4 28.4 V38.5 C44.4 47.7 49.6 54.8 57 59.1 Z"
          fill="#F0944E"
          opacity="0.45"
        />
        {/* Terminal prompt inside shield (drawn purely via SVG path) */}
        <path
          d="M49.5 36.5 L55.5 41.5 L49.5 46.5 M57.8 46.5 H64.2"
          stroke="#182B49"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'deploy') {
    return (
      <svg viewBox="0 0 88 74" className="w-[78px] h-[66px]" fill="none" aria-hidden="true">
        {/* 3-tier Production Server Rack */}
        {[12, 25, 38].map((y, i) => (
          <g key={i}>
            <rect
              x="14"
              y={y}
              width="36"
              height="10"
              rx="2.5"
              fill="#7E4AA4"
              stroke="#182B49"
              strokeWidth="2.1"
            />
            <circle cx="20" cy={y + 5} r="1.5" fill="#EDE9FE" />
            <circle cx="25" cy={y + 5} r="1.5" fill="#EDE9FE" />
            <path d={`M31 ${y + 5} H45`} stroke="#182B49" strokeWidth="1.9" strokeLinecap="round" />
          </g>
        ))}

        {/* Server base rail & status node */}
        <path d="M14 58 H52 M32 48 V58" stroke="#182B49" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="32" cy="58" r="2.7" fill="#7E4AA4" stroke="#182B49" strokeWidth="1.8" />

        {/* Deployment Cog / Gear */}
        <g className="d13-deploy-gear">
          <path
            d="M63 40.5 L65.2 40.5 L65.9 43.2 C66.8 43.5 67.6 43.9 68.3 44.5 L70.8 43.3 L72.4 44.9 L71.2 47.4 C71.8 48.1 72.2 48.9 72.5 49.8 L75.2 50.5 V52.7 L72.5 53.4 C72.2 54.3 71.8 55.1 71.2 55.8 L72.4 58.3 L70.8 59.9 L68.3 58.7 C67.6 59.3 66.8 59.7 65.9 60 L65.2 62.7 H63 L62.3 60 C61.4 59.7 60.6 59.3 59.9 58.7 L57.4 59.9 L55.8 58.3 L57 55.8 C56.4 55.1 56 54.3 55.7 53.4 L53 52.7 V50.5 L55.7 49.8 C56 48.9 56.4 48.1 57 47.4 L55.8 44.9 L57.4 43.3 L59.9 44.5 C60.6 43.9 61.4 43.5 62.3 43.2 Z"
            fill="#8E56B8"
            stroke="#182B49"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="64.1" cy="51.6" r="4.1" fill="#FFFFFF" stroke="#182B49" strokeWidth="2" />
        </g>

        {/* Launching Rocket (45 deg diagonal up-right) */}
        <g className="d13-deploy-rocket">
          {/* Exhaust flame */}
          <path
            d="M44.5 41.5 L38.2 49.2 L47.2 44.6 Z"
            fill="#EE7B29"
            stroke="#182B49"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Rocket fins */}
          <path
            d="M47 32 L40.5 34.5 L44.8 39.2 Z M55.8 40.8 L53.3 47.3 L48.6 43 Z"
            fill="#7E4AA4"
            stroke="#182B49"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Rocket hull */}
          <path
            d="M68.5 17.5 C60.2 18.8 51.8 25.4 45.4 35.8 L52 42.4 C62.4 36 69 27.6 70.3 19.3 A1.6 1.6 0 0 0 68.5 17.5 Z"
            fill="#FFFFFF"
            stroke="#182B49"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Purple nose cone */}
          <path
            d="M68.5 17.5 C65.2 18 61.6 19.7 58.3 22.3 L65.5 29.5 C68.1 26.2 69.8 22.6 70.3 19.3 A1.6 1.6 0 0 0 68.5 17.5 Z"
            fill="#8B52B5"
            stroke="#182B49"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Rocket porthole */}
          <circle cx="57.2" cy="30.6" r="3.4" fill="#D8B4FE" stroke="#182B49" strokeWidth="1.9" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 74" className="w-[78px] h-[66px]" fill="none" aria-hidden="true">
      {/* Top Network Node Monitor */}
      <rect x="24" y="10" width="18" height="13" rx="2" fill="#2E74BD" stroke="#182B49" strokeWidth="2.1" />
      <path d="M29 26.5 H37 M33 23 V35" stroke="#182B49" strokeWidth="2.1" strokeLinecap="round" />

      {/* Network Topology Bus */}
      <path d="M19 35 H46 M19 35 V42" stroke="#182B49" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="33" cy="35" r="2.5" fill="#182B49" />

      {/* Lower-Left Network Node Monitor */}
      <rect x="10" y="42" width="18" height="13" rx="2" fill="#2E74BD" stroke="#182B49" strokeWidth="2.1" />
      <path d="M15 58.5 H23 M19 55 V58.5" stroke="#182B49" strokeWidth="2.1" strokeLinecap="round" />

      {/* Policy & Audit Document with Folded Corner */}
      <path
        d="M46 27.5 A2 2 0 0 1 48 25.5 H64.5 L73 34 V59.5 A2 2 0 0 1 71 61.5 H48 A2 2 0 0 1 46 59.5 Z"
        fill="#E4EFFA"
        stroke="#182B49"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M64.5 25.5 V32 A2 2 0 0 0 66.5 34 H73 Z"
        fill="#9DC4EB"
        stroke="#182B49"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Audit lines inside document */}
      <path
        d="M51.5 39 H67.5 M51.5 44.5 H67.5 M51.5 50 H67.5 M51.5 55.5 H62.5"
        stroke="#182B49"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Crisp rollback history-clock icon matching the centered pill in 1.3-Change-Management-and-Security.jpg
 */
const BackoutClockIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M7.5 14.2 A11.5 11.5 0 1 1 8.4 23.6"
      stroke="#182B49"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M4.5 10.6 L7.2 16.2 L12.8 13.8"
      stroke="#182B49"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.5 11.8 V18.5 L23.5 21.2"
      stroke="#182B49"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Objective13VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const backoutPillRef = useRef<HTMLButtonElement>(null);

  const [overlay, setOverlay] = useState<ComputedOverlayPaths>({
    width: 0,
    height: 0,
    forwardBridges: [],
    backoutLoop: '',
  });

  const recomputePaths = () => {
    const stage = stageRef.current;
    if (!stage || window.innerWidth < 1024) {
      setOverlay({ width: 0, height: 0, forwardBridges: [], backoutLoop: '' });
      return;
    }

    const sRect = stage.getBoundingClientRect();
    const cards = cardRefs.current.slice(0, 5);
    const pillEl = backoutPillRef.current;

    if (cards.some((el) => !el) || !pillEl) return;

    const rel = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left - sRect.left,
        right: r.right - sRect.left,
        top: r.top - sRect.top,
        bottom: r.bottom - sRect.top,
        w: r.width,
        h: r.height,
        cy: r.top - sRect.top + r.height / 2,
      };
    };

    const rects = cards.map((el) => rel(el!));
    const pill = rel(pillEl);

    // 4 short forward transfer bridges across each chevron tip gap
    const forwardBridges = [0, 1, 2, 3].map((i) => {
      const curr = rects[i];
      const next = rects[i + 1];
      // Visual chevron apex sits at x = 262/260 of curr and notch at x = 20/260 of next, y = 166/326
      const x1 = curr.left + curr.w * (258 / 260);
      const x2 = next.left + next.w * (22 / 260);
      const y = curr.top + curr.h * (166 / 326);
      return `M ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)}`;
    });

    // Bold dashed orange return-loop: bottom center of Step 4 -> centered Backout Pill -> bottom center of Step 1
    const c1 = rects[0];
    const c4 = rects[3];
    // Visual body of each card spans x = [2..244] out of 260 => optical center is 123/260
    const x1 = c1.left + c1.w * (123 / 260);
    const x4 = c4.left + c4.w * (123 / 260);
    const yStart = c4.bottom - 1;
    const yEnd = c1.bottom + 8;
    const yMid = pill.cy;
    const radius = Math.min(38, Math.max(18, (yMid - yStart) * 0.56));

    const backoutLoop = [
      `M ${x4.toFixed(1)} ${yStart.toFixed(1)}`,
      `L ${x4.toFixed(1)} ${(yMid - radius).toFixed(1)}`,
      `Q ${x4.toFixed(1)} ${yMid.toFixed(1)} ${(x4 - radius).toFixed(1)} ${yMid.toFixed(1)}`,
      `L ${(x1 + radius).toFixed(1)} ${yMid.toFixed(1)}`,
      `Q ${x1.toFixed(1)} ${yMid.toFixed(1)} ${x1.toFixed(1)} ${(yMid - radius).toFixed(1)}`,
      `L ${x1.toFixed(1)} ${yEnd.toFixed(1)}`,
    ].join(' ');

    setOverlay({
      width: sRect.width,
      height: sRect.height,
      forwardBridges,
      backoutLoop,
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

  // GSAP MotionPathPlugin rollback pulse + inter-step chevron pulses + subtle studio icon motion
  useGSAP(
    () => {
      if (!animationsEnabled) return;
      const scope = stageRef.current;
      if (!scope) return;

      const getVisiblePath = (selector: string): SVGPathElement | null => {
        const pathEl = scope.querySelector<SVGPathElement>(selector);
        if (!pathEl) return null;
        const d = pathEl.getAttribute('d');
        if (!d || !d.trim()) return null;
        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return null;
        return pathEl;
      };

      // 1. Primary & trailing glowing orange rollback pulses along Step 4 -> Backout Pill -> Step 1
      // Both start immediately seated on the path (no delay parking at SVG 0,0) with echo at 50% phase
      const backoutPath = getVisiblePath('#d13-backout-loop');
      const primaryOrb = scope.querySelector('.d13-backout-orb-primary');
      const echoOrb = scope.querySelector('.d13-backout-orb-echo');

      if (backoutPath && primaryOrb) {
        gsap.set(primaryOrb, { opacity: 1 });
        gsap.to(primaryOrb, {
          duration: 3.6,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: backoutPath,
            align: backoutPath,
            alignOrigin: [0.5, 0.5],
          },
        });
      }

      if (backoutPath && echoOrb) {
        gsap.set(echoOrb, { opacity: 0.85 });
        const echoTween = gsap.to(echoOrb, {
          duration: 3.6,
          repeat: -1,
          ease: 'power1.inOut',
          motionPath: {
            path: backoutPath,
            align: backoutPath,
            alignOrigin: [0.5, 0.5],
          },
        });
        echoTween.progress(0.5);
      }

      // 2. Gentle animated march on the dashed orange rollback loop
      if (backoutPath) {
        gsap.fromTo(
          backoutPath,
          { strokeDashoffset: 0 },
          { strokeDashoffset: -38, duration: 1.8, repeat: -1, ease: 'none' },
        );
      }

      // 3. Subtle forward energy pulses gliding across the 4 interlocking chevron tips
      [0, 1, 2, 3].forEach((idx) => {
        const bridgePath = getVisiblePath(`#d13-fwd-bridge-${idx}`);
        const packetEl = scope.querySelector(`.d13-fwd-pulse-${idx}`);
        if (bridgePath && packetEl) {
          gsap.fromTo(
            packetEl,
            { opacity: 0, scale: 0.7 },
            {
              opacity: 1,
              scale: 1,
              duration: 1.35,
              delay: idx * 0.34,
              repeat: -1,
              repeatDelay: 0.9,
              ease: 'power1.inOut',
              motionPath: {
                path: bridgePath,
                align: bridgePath,
                alignOrigin: [0.5, 0.5],
              },
            },
          );
        }
      });

      // 4. Restrained studio micro-motion on Step 4 deployment gear
      const gearEl = scope.querySelector('.d13-deploy-gear');
      if (gearEl) {
        gsap.to(gearEl, {
          rotation: 360,
          duration: 14,
          repeat: -1,
          ease: 'none',
          svgOrigin: '64.1 51.6',
        });
      }
    },
    { scope: stageRef, dependencies: [overlay, animationsEnabled], revertOnUpdate: true },
  );

  const isMastered = (id: string) => masteredIds.includes(id);

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1320px] mx-auto px-3 sm:px-5 pt-4 pb-10 select-none"
    >
      {/* ================================================================
          DYNAMIC MEASURED SVG OVERLAY (DASHED ORANGE RETURN LOOP)
          z-10 sits cleanly behind the opaque white Backout Pill (z-20)
         ================================================================ */}
      {overlay.width > 0 && overlay.backoutLoop && (
        <svg
          width={overlay.width}
          height={overlay.height}
          viewBox={`0 0 ${overlay.width} ${overlay.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="d13BackoutArrow"
              markerUnits="userSpaceOnUse"
              viewBox="0 0 16 16"
              refX="11"
              refY="8"
              markerWidth="18"
              markerHeight="18"
              orient="auto"
            >
              <path d="M 1.5 1.5 L 14.5 8 L 1.5 14.5 Z" fill="#DC632C" />
            </marker>
            <filter id="d13RollbackGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft white blueprint halo beneath dashed orange return loop */}
          <path
            d={overlay.backoutLoop}
            stroke="#FFFFFF"
            strokeWidth="7.5"
            strokeLinecap="round"
            opacity="0.88"
          />

          {/* Primary Bold Dashed Orange Return-Loop Path (Step 4 -> Backout Pill -> Step 1) */}
          <path
            id="d13-backout-loop"
            d={overlay.backoutLoop}
            stroke="#DC632C"
            strokeWidth="3.6"
            strokeDasharray="11 8"
            strokeLinecap="round"
            markerEnd="url(#d13BackoutArrow)"
          />

          {/* Glowing GSAP MotionPathPlugin Rollback Orbs (hidden until GSAP seats them on path) */}
          {animationsEnabled && (
            <>
              <circle
                className="d13-backout-orb-primary"
                r="5.6"
                fill="#FED7AA"
                stroke="#DC632C"
                strokeWidth="2.2"
                opacity="0"
                filter="url(#d13RollbackGlow)"
              />
              <circle
                className="d13-backout-orb-echo"
                r="4.2"
                fill="#FDBA74"
                stroke="#EA580C"
                strokeWidth="1.6"
                opacity="0"
                filter="url(#d13RollbackGlow)"
              />
            </>
          )}
        </svg>
      )}

      {/* ================================================================
          FOREGROUND INTER-STEP CHEVRON FLOW PULSES (z-30)
         ================================================================ */}
      {overlay.width > 0 && overlay.forwardBridges.length === 4 && (
        <svg
          width={overlay.width}
          height={overlay.height}
          viewBox={`0 0 ${overlay.width} ${overlay.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-30 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="d13PulseGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {overlay.forwardBridges.map((d, i) => (
            <g key={`fwd-${i}`}>
              <path id={`d13-fwd-bridge-${i}`} d={d} stroke="none" fill="none" />
              {animationsEnabled && (
                <circle
                  className={`d13-fwd-pulse-${i}`}
                  r="3.8"
                  fill={CHEVRON_STEPS[i].packetFill}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity="0"
                  filter="url(#d13PulseGlow)"
                />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* ================================================================
          5 INTERLOCKING CHEVRON PIPELINE CARDS (1:1 WITH INFOGRAPHIC)
         ================================================================ */}
      <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0 lg:pl-[16px] items-stretch">
        {CHEVRON_STEPS.map((step, idx) => {
          const concept = byId(step.id);
          const mastered = isMastered(step.id);
          const showTrap = showExamTraps && (Boolean(concept.isExamTrap) || Boolean(step.trapTooltip));
          const cardOutlinePath = buildChevronCardPath(step.hasLeftNotch, step.hasRightTip);
          const gradId = `d13-hdr-grad-${idx}`;

          // Optical horizontal padding accounting for left chevron notch on Steps 2-5
          const contentPadding =
            idx === 0
              ? 'lg:pl-5 lg:pr-7'
              : idx === 4
                ? 'lg:pl-8 lg:pr-6'
                : 'lg:pl-8 lg:pr-7';

          return (
            <motion.button
              key={step.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(concept, 0)}
              className="group relative w-full text-center flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E60A8] rounded-[16px] lg:rounded-none lg:aspect-[260/326] min-h-[268px] lg:min-h-[304px] transition-transform"
              style={{ zIndex: 25 - idx }}
            >
              {/* Desktop True Interlocking Chevron SVG Card Frame */}
              <svg
                viewBox="0 0 260 326"
                preserveAspectRatio="none"
                className="hidden lg:block absolute inset-0 w-full h-full overflow-visible pointer-events-none transition-all duration-300 drop-shadow-[0_10px_22px_rgba(15,23,42,0.08)] group-hover:drop-shadow-[0_16px_28px_rgba(15,23,42,0.14)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={step.headerFrom} />
                    <stop offset="100%" stopColor={step.headerTo} />
                  </linearGradient>
                </defs>

                {/* Crisp White Card Surface */}
                <path d={cardOutlinePath} fill="#FFFFFF" />

                {/* Solid Studio Colored Header Cap */}
                <path d={TOP_HEADER_CAP_PATH} fill={`url(#${gradId})`} />

                {/* Continuous Crisp Colored Chevron Border */}
                <path
                  d={cardOutlinePath}
                  fill="none"
                  stroke={step.border}
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Mobile / Tablet Responsive Card Frame (<1024px) */}
              <div
                className="lg:hidden absolute inset-0 rounded-[16px] bg-white border-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] overflow-hidden pointer-events-none"
                style={{ borderColor: step.border }}
              >
                <div
                  className="w-full h-4"
                  style={{
                    background: `linear-gradient(90deg, ${step.headerFrom}, ${step.headerTo})`,
                  }}
                />
              </div>

              {/* Mastery & Exam Trap Badges (Hidden unless Mastered or showExamTraps ON) */}
              {(mastered || showTrap) && (
                <div className="absolute -top-2 right-2 lg:right-5 flex items-center gap-1 z-30">
                  {mastered && (
                    <span
                      className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
                      title="Quiz mastered"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                  {showTrap && (
                    <span
                      className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
                      title={step.trapTooltip ?? 'High-yield SY0-701 Exam Trap'}
                    >
                      <AlertTriangle className="w-2.5 h-2.5" />
                      <span>TRAP</span>
                    </span>
                  )}
                </div>
              )}

              {/* Card Interior Content (Centered Icon + 2-Line Heading + Clean Caption) */}
              <div
                className={`relative z-10 w-full flex-1 flex flex-col items-center justify-start pt-9 lg:pt-10 pb-5 px-5 ${contentPadding}`}
              >
                {/* Duotone Vector Illustration */}
                <div className="mb-4 lg:mb-5 transition-transform duration-300 group-hover:scale-105">
                  <StepDuotoneIcon kind={step.icon} />
                </div>

                {/* Crisp Two-Line Step Title */}
                <h3 className="text-[16.5px] xl:text-[17.5px] font-extrabold text-[#0F172A] leading-[1.22] tracking-[-0.015em]">
                  <span className="block">{step.headingLine1}</span>
                  <span className="block">{step.headingLine2}</span>
                </h3>

                {/* Clean 1:1 Reference Caption */}
                <p className="mt-2.5 text-[12.5px] xl:text-[13px] font-medium text-[#1E293B] leading-[1.45] max-w-[196px]">
                  {step.caption}
                </p>

                {/* Subtle Hover Deep-Dive Cue (invisible at rest so canvas matches infographic 1:1) */}
                <span
                  className="mt-auto pt-2 text-[10.5px] font-bold tracking-[0.02em] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ color: step.border }}
                >
                  Open deep dive →
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* ================================================================
          CENTERED BACKOUT PLAN & VERSION CONTROL STUDIO PILL
         ================================================================ */}
      <div className="relative z-20 mt-8 lg:mt-10 flex justify-center">
        <motion.button
          ref={backoutPillRef}
          type="button"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => onSelectConcept(byId('d1-3-sandbox-backup-backout'), 3)}
          className="group relative rounded-full bg-white hover:bg-[#FFFBF7] border-[2.2px] border-[#DC632C] px-6 sm:px-8 py-3 shadow-[0_10px_26px_rgba(220,99,44,0.14),0_2px_6px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_30px_rgba(220,99,44,0.22)] flex items-center gap-3.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#DC632C]"
          title="Inspect Backout Plan, Mandatory Pre-Change Full Backups & Version Control"
        >
          {(isMastered('d1-3-sandbox-backup-backout') || showExamTraps) && (
            <div className="absolute -top-2.5 right-3 flex items-center gap-1 z-30">
              {isMastered('d1-3-sandbox-backup-backout') && (
                <span
                  className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
                  title="Quiz mastered"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
              )}
              {showExamTraps && (
                <span
                  className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
                  title="SY0-701 Exam Trap: Always test the Backout Plan in the sandbox AND capture a Pre-Change Full Backup; rollback reverts Production directly to the last known good state."
                >
                  <AlertTriangle className="w-2.5 h-2.5" />
                  <span>TRAP</span>
                </span>
              )}
            </div>
          )}

          <div className="transition-transform duration-300 group-hover:-rotate-12">
            <BackoutClockIcon />
          </div>

          <div className="text-left">
            <div className="text-[13.5px] sm:text-[15px] font-extrabold tracking-[0.02em] text-[#0F172A] group-hover:text-[#C2410C] uppercase leading-tight transition-colors">
              BACKOUT PLAN &amp; VERSION CONTROL
            </div>
            <div className="text-[12px] sm:text-[12.5px] font-medium text-[#334155] leading-snug mt-0.5">
              Safe reversion to last known good state
            </div>
          </div>
        </motion.button>
      </div>
    </div>
  );
};

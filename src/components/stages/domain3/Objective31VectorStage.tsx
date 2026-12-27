import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_3_1 } from '../../../data/objectives/domain3/obj_3_1';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_3_1.concepts.find((c) => c.id === id) ?? OBJ_3_1.concepts[0];

type CloudTier = {
  id: string;
  label: string;
  stepIndex: number;
  custPct: number;
  custLines: string[];
  provLines: string[];
  tip: string;
};

const CLOUD_TIERS: CloudTier[] = [
  {
    id: 'on-prem',
    label: 'On-Premises',
    stepIndex: 0,
    custPct: 100,
    custLines: ['100%', 'Customer'],
    provLines: [],
    tip: '100% Customer ownership: datacenter, hardware, OS, apps, IAM & data (CapEx heavy).',
  },
  {
    id: 'iaas',
    label: 'IaaS',
    stepIndex: 1,
    custPct: 54,
    custLines: ['OS, Apps,', 'Data'],
    provLines: ['Hardware,', 'Network'],
    tip: 'Provider secures host hardware & hypervisor; customer patches guest OS, apps & IAM.',
  },
  {
    id: 'paas',
    label: 'PaaS',
    stepIndex: 2,
    custPct: 37,
    custLines: ['Apps &', 'Data'],
    provLines: ['Platform', '& Infra'],
    tip: 'Provider manages OS & runtime; customer secures code, data & shared IAM controls.',
  },
  {
    id: 'saas',
    label: 'SaaS',
    stepIndex: 3,
    custPct: 21,
    custLines: ['Data &', 'Access'],
    provLines: ['Full', 'Application'],
    tip: 'Provider runs full app stack; customer ALWAYS owns Accounts/IAM, MFA & Data.',
  },
];

/* ============================================================================
   BESPOKE STUDIO DUOTONE VECTOR ICONS — 1:1 FROM 3.1-Security-Architecture-Models.jpg
   ============================================================================ */

const MultiCloudNodesIcon: React.FC = () => (
  <svg viewBox="0 0 64 42" className="h-10 w-[62px] shrink-0" fill="none" aria-hidden="true">
    {/* Connecting arcs between clouds */}
    <path
      d="M20 14C24 8 33 7 38 11"
      stroke="#1E3A5F"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M25 29C30 33 36 33 40 30"
      stroke="#1E3A5F"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Top-right light cloud */}
    <path
      d="M36 17H51C53.2 17 55 15.3 55 13.2C55 11.2 53.5 9.6 51.5 9.4C50.9 6.6 48.5 4.5 45.5 4.5C42.2 4.5 39.5 7 39.2 10.2C36.8 10.6 35 12.6 35 15C35 16.2 35.4 17 36 17Z"
      fill="#FFFFFF"
      stroke="#1E3A5F"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Left medium-blue cloud */}
    <path
      d="M11 29H29C31.8 29 34 26.8 34 24.1C34 21.6 32.1 19.6 29.6 19.3C28.8 15.8 25.7 13.2 22 13.2C17.8 13.2 14.3 16.4 14 20.5C10.9 21 8.5 23.4 8.5 26.3C8.5 27.9 9.6 29 11 29Z"
      fill="#7FAAD9"
      stroke="#1E3A5F"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    {/* Bottom-right vivid-blue cloud */}
    <path
      d="M35 35H52C54.5 35 56.5 33 56.5 30.6C56.5 28.4 54.8 26.6 52.6 26.3C51.9 23.3 49.2 21 46 21C42.4 21 39.4 23.7 39.1 27.2C36.5 27.6 34.5 29.7 34.5 32.2C34.5 33.8 34.8 35 35 35Z"
      fill="#3B79C4"
      stroke="#1E3A5F"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    {/* Small glowing telemetry link dots */}
    <circle cx="21" cy="22" r="1.8" fill="#FFFFFF" className="o31-telemetry-dot" />
    <circle cx="46" cy="29" r="1.8" fill="#DBEAFE" className="o31-telemetry-dot" />
  </svg>
);

const HubMeshTopologyIcon: React.FC = () => (
  <svg viewBox="0 0 88 42" className="h-10 w-[86px] shrink-0" fill="none" aria-hidden="true">
    {/* Left: Hub-and-Spoke (Centralized) */}
    {[
      [20, 6],
      [32, 11],
      [34, 24],
      [26, 35],
      [14, 35],
      [6, 24],
      [8, 11],
    ].map(([nx, ny], i) => (
      <g key={`hub-${i}`}>
        <line x1="20" y1="21" x2={nx} y2={ny} stroke="#1E3A5F" strokeWidth="1.4" />
        <circle cx={nx} cy={ny} r="2.6" fill="#C7DBEF" stroke="#1E3A5F" strokeWidth="1.4" />
      </g>
    ))}
    <circle cx="20" cy="21" r="4.3" fill="#2563B4" stroke="#1E3A5F" strokeWidth="1.6" />

    {/* Right: Interconnected Mesh (Decentralized) */}
    {(() => {
      const pts: [number, number][] = [
        [66, 6],
        [79, 13],
        [79, 28],
        [66, 36],
        [53, 28],
        [53, 13],
      ];
      const edges: [number, number][] = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 0],
        [0, 2],
        [0, 3],
        [0, 4],
        [1, 3],
        [1, 4],
        [1, 5],
        [2, 4],
        [2, 5],
        [3, 5],
      ];
      return (
        <g>
          {edges.map(([a, b], i) => (
            <line
              key={`mesh-e-${i}`}
              x1={pts[a][0]}
              y1={pts[a][1]}
              x2={pts[b][0]}
              y2={pts[b][1]}
              stroke="#476689"
              strokeWidth="1.1"
              opacity="0.85"
            />
          ))}
          {pts.map(([px, py], i) => (
            <circle
              key={`mesh-n-${i}`}
              cx={px}
              cy={py}
              r="2.6"
              fill={i % 2 === 0 ? '#7FAAD9' : '#FFFFFF'}
              stroke="#1E3A5F"
              strokeWidth="1.4"
            />
          ))}
        </g>
      );
    })()}
  </svg>
);

const VirtualizationIcon: React.FC = () => (
  <svg viewBox="0 0 54 52" className="h-[48px] w-[50px] shrink-0" fill="none" aria-hidden="true">
    {/* 3 Stacked Server Rack Blades */}
    {[4, 16, 28].map((y, idx) => (
      <g key={y}>
        <rect
          x="7"
          y={y}
          width="40"
          height="10"
          rx="2.2"
          fill={idx === 2 ? '#CBD5E1' : '#E2E8F0'}
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <circle
          cx="13.5"
          cy={y + 5}
          r="2"
          fill={idx < 2 ? '#0E877D' : '#475569'}
          className={idx < 2 ? 'o31-telemetry-dot' : undefined}
        />
        <line x1="20" y1={y + 3.8} x2="36" y2={y + 3.8} stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="20" y1={y + 6.6} x2="31" y2={y + 6.6} stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="42" cy={y + 5} r="1.1" fill="#1E293B" />
      </g>
    ))}
    {/* Hypervisor Bus Stem & Node */}
    <line x1="27" y1="38" x2="27" y2="45" stroke="#1E293B" strokeWidth="1.8" />
    <line x1="12" y1="45" x2="42" y2="45" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="27" cy="45" r="2.8" fill="#0E877D" stroke="#1E293B" strokeWidth="1.5" />
  </svg>
);

const ContainerizationIcon: React.FC = () => (
  <svg viewBox="0 0 56 50" className="h-[48px] w-[52px] shrink-0" fill="none" aria-hidden="true">
    {/* Top-back container (Isometric) */}
    <polygon points="16,13 30,6 47,12 33,19" fill="#4DB6AC" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="16,13 33,19 33,31 16,25" fill="#0E877D" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="33,19 47,12 47,24 33,31" fill="#0A6B63" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    {/* Front-left light-teal container */}
    <polygon points="6,24 19,18 32,23 19,29" fill="#B2DFDB" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="6,24 19,29 19,41 6,36" fill="#80CBC4" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="19,29 32,23 32,35 19,41" fill="#26A69A" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    {/* Corrugation ribs on front-left */}
    <line x1="10" y1="27" x2="10" y2="36" stroke="#1E293B" strokeWidth="1.2" />
    <line x1="14.5" y1="29" x2="14.5" y2="38" stroke="#1E293B" strokeWidth="1.2" />
    {/* Front-right teal-blue container */}
    <polygon points="24,30 37,24 50,29 37,35" fill="#4DB6AC" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="24,30 37,35 37,45 24,40" fill="#1D7A8A" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="37,35 50,29 50,39 37,45" fill="#0E5A68" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <line x1="41" y1="34" x2="41" y2="42" stroke="#99F6E4" strokeWidth="1.1" opacity="0.8" />
    <line x1="45.5" y1="32" x2="45.5" y2="40" stroke="#99F6E4" strokeWidth="1.1" opacity="0.8" />
  </svg>
);

const ServerlessIcon: React.FC = () => (
  <svg viewBox="0 0 54 50" className="h-[48px] w-[50px] shrink-0" fill="none" aria-hidden="true">
    <path
      d="M14 33H40C44.4 33 48 29.5 48 25.2C48 21.3 45.1 18.1 41.3 17.6C40.1 11.8 35 7.5 28.8 7.5C22.2 7.5 16.7 12.4 16 18.8C11.4 19.4 7.8 23.2 7.8 27.6C7.8 30.8 10.4 33 14 33Z"
      fill="#E8F2F7"
      stroke="#1E293B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M29.5 15L20.5 27.5H27L24 42L35.5 25.5H28.8L29.5 15Z"
      fill="#0E877D"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const MicroservicesIcon: React.FC = () => {
  const miniHex = (cx: number, cy: number, r = 4.6) => {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i - 30);
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    });
    return pts.join(' ');
  };

  const satellites: [number, number][] = [
    [27, 6.5],
    [44.5, 16.5],
    [44.5, 35.5],
    [27, 45.5],
    [9.5, 35.5],
    [9.5, 16.5],
  ];

  return (
    <svg viewBox="0 0 54 52" className="h-[48px] w-[50px] shrink-0" fill="none" aria-hidden="true">
      {satellites.map(([sx, sy], i) => (
        <g key={`sat-${i}`}>
          <line x1="27" y1="26" x2={sx} y2={sy} stroke="#1E293B" strokeWidth="1.6" />
          <polygon
            points={miniHex(sx, sy)}
            fill={i % 2 === 0 ? '#0E877D' : '#26A69A'}
            stroke="#1E293B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <polygon
        points={miniHex(27, 26, 11.2)}
        fill="#F0FDFA"
        stroke="#1E293B"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <text
        x="27"
        y="29"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="8.8"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        API
      </text>
    </svg>
  );
};

const IotNetworkIcon: React.FC = () => {
  const spokes = Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 180) * (i * 45 - 90);
    return {
      x1: 27 + 9.5 * Math.cos(a),
      y1: 27 + 9.5 * Math.sin(a),
      x2: 27 + 19.5 * Math.cos(a),
      y2: 27 + 19.5 * Math.sin(a),
      alt: i % 2 === 1,
    };
  });

  return (
    <svg viewBox="0 0 54 54" className="h-[52px] w-[52px] shrink-0" fill="none" aria-hidden="true">
      {spokes.map((s, i) => (
        <g key={`iot-${i}`}>
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#1E293B" strokeWidth="1.6" />
          <circle
            cx={s.x2}
            cy={s.y2}
            r="3.2"
            fill={s.alt ? '#F59E0B' : '#E06D22'}
            stroke="#1E293B"
            strokeWidth="1.5"
          />
        </g>
      ))}
      <circle cx="27" cy="27" r="9.5" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.8" />
      {/* Wi-Fi Arcs */}
      <path d="M21.8 25.5A7.2 7.2 0 0 1 32.2 25.5" stroke="#E06D22" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M23.8 28A4.5 4.5 0 0 1 30.2 28" stroke="#E06D22" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="27" cy="30.5" r="1.5" fill="#1E293B" className="o31-telemetry-dot" />
    </svg>
  );
};

const IcsScadaFactoryIcon: React.FC = () => (
  <svg viewBox="0 0 58 54" className="h-[52px] w-[56px] shrink-0" fill="none" aria-hidden="true">
    {/* Smoke puff above chimney */}
    <path
      d="M17 11C17 8.5 20 7 23 8C24.5 6.2 28.5 6.8 29 9.5C31.5 9.8 32 12.8 29.5 13.5H19.5"
      fill="#E2E8F0"
      stroke="#475569"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Tall smokestack */}
    <path
      d="M13 31L14.5 14H20L21.5 31"
      fill="#D97736"
      stroke="#1E293B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <line x1="14.2" y1="18.5" x2="20.3" y2="18.5" stroke="#FFFFFF" strokeWidth="1.5" />
    {/* Factory main body with 3-tooth sawtooth roof */}
    <path
      d="M10 45V30L21 24V30L32 24V30L43 24V30L48 27V45H10Z"
      fill="#E06D22"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Crisp ground base */}
    <line x1="6" y1="45" x2="52" y2="45" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    {/* Factory windows */}
    <rect x="15" y="34" width="6" height="5.5" rx="0.8" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.4" />
    <rect x="26" y="34" width="6" height="5.5" rx="0.8" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.4" />
    <rect x="37" y="34" width="6" height="5.5" rx="0.8" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.4" />
  </svg>
);

const RtosClockChipIcon: React.FC = () => (
  <svg viewBox="0 0 56 54" className="h-[52px] w-[54px] shrink-0" fill="none" aria-hidden="true">
    {/* Deterministic Clock Face */}
    <circle cx="24" cy="24" r="16.5" fill="#E06D22" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="24" cy="24" r="12.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
    {[0, 90, 180, 270].map((deg) => {
      const a = (Math.PI / 180) * deg;
      return (
        <line
          key={deg}
          x1={24 + 9.5 * Math.cos(a)}
          y1={24 + 9.5 * Math.sin(a)}
          x2={24 + 11.8 * Math.cos(a)}
          y2={24 + 11.8 * Math.sin(a)}
          stroke="#1E293B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      );
    })}
    {/* Clock Hands */}
    <line x1="24" y1="24" x2="24" y2="16.5" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <line
      x1="24"
      y1="24"
      x2="30"
      y2="24"
      stroke="#E06D22"
      strokeWidth="2"
      strokeLinecap="round"
      className="o31-clock-hand"
    />
    <circle cx="24" cy="24" r="1.8" fill="#1E293B" />

    {/* Bottom-Right Overlapping MCU Chip */}
    <g transform="translate(29, 28)">
      {[5, 9.5, 14].map((p) => (
        <g key={p} stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round">
          <line x1={p} y1="0" x2={p} y2="3" />
          <line x1={p} y1="16" x2={p} y2="19" />
          <line x1="0" y1={p} x2="3" y2={p} />
          <line x1="16" y1={p} x2="19" y2={p} />
        </g>
      ))}
      <rect x="3" y="3" width="13" height="13" rx="2" fill="#E06D22" stroke="#1E293B" strokeWidth="1.6" />
      <rect x="6.5" y="6.5" width="6" height="6" rx="1" fill="#FFF7ED" stroke="#1E293B" strokeWidth="1.2" />
    </g>
  </svg>
);

const EmbeddedChipIcon: React.FC = () => (
  <svg viewBox="0 0 54 54" className="h-[52px] w-[52px] shrink-0" fill="none" aria-hidden="true">
    {/* 16 IC Pins (4 per side) */}
    {[17, 23.5, 30.5, 37].map((pos) => (
      <g key={pos} stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round">
        <line x1={pos} y1="6" x2={pos} y2="12" />
        <line x1={pos} y1="42" x2={pos} y2="48" />
        <line x1="6" y1={pos} x2="12" y2={pos} />
        <line x1="42" y1={pos} x2="48" y2={pos} />
      </g>
    ))}
    {/* Orange Silicon Package */}
    <rect x="12" y="12" width="30" height="30" rx="3.5" fill="#E06D22" stroke="#1E293B" strokeWidth="2" />
    {/* Internal PCB Etched Circuit Traces */}
    <path d="M18 18H24V24" stroke="#FFF7ED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M36 18H30V30H36" stroke="#FFF7ED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 35H25V29" stroke="#FFF7ED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="18" cy="18" r="1.8" fill="#1E293B" stroke="#FFF7ED" strokeWidth="1" />
    <circle cx="36" cy="18" r="1.8" fill="#1E293B" stroke="#FFF7ED" strokeWidth="1" />
    <circle cx="18" cy="35" r="1.8" fill="#1E293B" stroke="#FFF7ED" strokeWidth="1" />
    <circle cx="36" cy="30" r="1.8" fill="#1E293B" stroke="#FFF7ED" strokeWidth="1" />
    <circle cx="24" cy="24" r="2.2" fill="#FFF7ED" />
  </svg>
);

const ConstraintAvailabilityIcon: React.FC = () => (
  <svg viewBox="0 0 38 38" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="19" cy="19" r="15" fill="#7D3FA0" stroke="#1E293B" strokeWidth="1.8" />
    <circle cx="19" cy="19" r="11" fill="#F6EEFC" stroke="#1E293B" strokeWidth="1.4" />
    {[0, 90, 180, 270].map((deg) => {
      const a = (Math.PI / 180) * deg;
      return (
        <line
          key={deg}
          x1={19 + 8 * Math.cos(a)}
          y1={19 + 8 * Math.sin(a)}
          x2={19 + 10.2 * Math.cos(a)}
          y2={19 + 10.2 * Math.sin(a)}
          stroke="#1E293B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      );
    })}
    <line x1="19" y1="19" x2="19" y2="12.5" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
    <line x1="19" y1="19" x2="24" y2="21.5" stroke="#7D3FA0" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="19" cy="19" r="1.5" fill="#1E293B" />
  </svg>
);

const ConstraintScalabilityIcon: React.FC = () => (
  <svg viewBox="0 0 38 38" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Axes */}
    <path d="M5 7V32H34" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Ascending Bars */}
    <rect x="9" y="24" width="4.5" height="8" rx="1" fill="#D8B4FE" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="15.5" y="20" width="4.5" height="12" rx="1" fill="#A855F7" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="22" y="16" width="4.5" height="16" rx="1" fill="#7D3FA0" stroke="#1E293B" strokeWidth="1.2" />
    <rect x="28.5" y="12" width="4.5" height="20" rx="1" fill="#5B21B6" stroke="#1E293B" strokeWidth="1.2" />
    {/* Rising Growth Arrow */}
    <path d="M9 19L19 13L31 7" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26.5 6.5L31.5 6.8L29.5 11.2" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ConstraintPatchingIcon: React.FC = () => (
  <svg viewBox="0 0 38 38" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
    {/* Purple Shield */}
    <path
      d="M17 4L29 8.5V18C29 25.5 23.8 30.8 17 33.5C10.2 30.8 5 25.5 5 18V8.5L17 4Z"
      fill="#7D3FA0"
      stroke="#1E293B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* White Warning Triangle */}
    <path
      d="M17 11.5L23 22H11L17 11.5Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <line x1="17" y1="15" x2="17" y2="18.2" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="17" cy="20.2" r="0.9" fill="#1E293B" />
    {/* Bottom-Right Padlock */}
    <path d="M25.5 24V22.5C25.5 21.1 26.6 20 28 20C29.4 20 30.5 21.1 30.5 22.5V24" stroke="#1E293B" strokeWidth="1.6" />
    <rect x="23.5" y="24" width="9" height="8" rx="1.6" fill="#A855F7" stroke="#1E293B" strokeWidth="1.5" />
    <circle cx="28" cy="28" r="1.1" fill="#FFFFFF" />
  </svg>
);

const ConstraintPowerComputeIcon: React.FC = () => (
  <svg viewBox="0 0 40 38" className="h-9 w-10 shrink-0" fill="none" aria-hidden="true">
    {/* Power Plug (Top-Left) */}
    <line x1="9" y1="4" x2="9" y2="9" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="15" y1="4" x2="15" y2="9" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M6.5 9H17.5V14.5C17.5 17.5 15 20 12 20C9 20 6.5 17.5 6.5 14.5V9Z"
      fill="#7D3FA0"
      stroke="#1E293B"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    {/* Cord connecting Plug to CPU */}
    <path d="M12 20V25.5C12 28 14 29.5 17 29.5H20" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    {/* Small Purple CPU (Bottom-Right) */}
    {[24.5, 28, 31.5].map((p) => (
      <g key={p} stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round">
        <line x1={p} y1="19" x2={p} y2="22" />
        <line x1={p} y1="33" x2={p} y2="36" />
      </g>
    ))}
    {[24.5, 28, 31.5].map((p) => (
      <g key={`h-${p}`} stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round">
        <line x1="19.5" y1={p} x2="22" y2={p} />
        <line x1="34" y1={p} x2="36.5" y2={p} />
      </g>
    ))}
    <rect x="22" y="22" width="12" height="11" rx="1.8" fill="#7D3FA0" stroke="#1E293B" strokeWidth="1.6" />
    <rect x="25.2" y="24.8" width="5.6" height="5.4" rx="0.8" fill="#F3E8FF" stroke="#1E293B" strokeWidth="1.1" />
  </svg>
);

export const Objective31VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);

  useGSAP(
    () => {
      if (!animationsEnabled || !stageRef.current) return;

      const root = stageRef.current;

      // 1. Subtle crisp vertical reveal of Customer responsibility bars
      gsap.from('.o31-bar-cust', {
        scaleY: 0,
        transformOrigin: '50% 100%',
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
      });

      // 2. MotionPath glowing orb along the Shared Responsibility boundary curve
      const boundaryPath = root.querySelector<SVGPathElement>('#o31-boundary-path');
      const boundaryPkt = root.querySelector<SVGCircleElement>('.o31-boundary-packet');
      if (boundaryPath && boundaryPkt && boundaryPath.getAttribute('d')) {
        const boundaryTween = gsap.to(boundaryPkt, {
          duration: 4.4,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: boundaryPath,
            align: boundaryPath,
            alignOrigin: [0.5, 0.5],
          },
        });
        boundaryTween.progress(0.12);
        gsap.set(boundaryPkt, { opacity: 0.92 });
      }

      // 3. Downward MotionPath glowing teal packets on the 3 Compute Evolution arrows
      [0, 1, 2].forEach((idx) => {
        const arrowPath = root.querySelector<SVGPathElement>(`#o31-compute-arrow-${idx}`);
        const arrowPkt = root.querySelector<SVGCircleElement>(`.o31-compute-pkt-${idx}`);
        if (arrowPath && arrowPkt && arrowPath.getAttribute('d')) {
          const arrowTween = gsap.to(arrowPkt, {
            duration: 1.65,
            repeat: -1,
            ease: 'power1.inOut',
            motionPath: {
              path: arrowPath,
              align: arrowPath,
              alignOrigin: [0.5, 0.5],
            },
          });
          arrowTween.progress(idx * 0.33);
          gsap.set(arrowPkt, { opacity: 0.95 });
        }
      });

      // 4. Subtle telemetry dot blink (restrained studio motion)
      gsap.to('.o31-telemetry-dot', {
        opacity: 0.35,
        duration: 1.15,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });

      // 5. Gentle deterministic tick on RTOS clock hand
      gsap.to('.o31-clock-hand', {
        rotation: 12,
        transformOrigin: '24px 24px',
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, forceTrap = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    if (!mastered && !(showExamTraps && (concept.isExamTrap || forceTrap))) {
      return null;
    }
    return (
      <div className="absolute -top-2 -right-2 flex items-center gap-1 z-20 pointer-events-none">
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

  const activeTier = CLOUD_TIERS.find((t) => t.id === hoveredTier) ?? null;

  const computeStages = [
    {
      title: 'Virtualization',
      sub: 'Hypervisor / VMs',
      stepIndex: 1,
      Icon: VirtualizationIcon,
    },
    {
      title: 'Containerization',
      sub: 'Shared OS Kernel',
      stepIndex: 1,
      Icon: ContainerizationIcon,
    },
    {
      title: 'Serverless',
      sub: 'Event-driven',
      stepIndex: 2,
      Icon: ServerlessIcon,
    },
    {
      title: 'Microservices',
      sub: 'APIs',
      stepIndex: 3,
      Icon: MicroservicesIcon,
    },
  ];

  const specializedItems = [
    {
      label: 'IoT',
      stepIndex: 1,
      Icon: IotNetworkIcon,
    },
    {
      label: 'ICS / SCADA',
      stepIndex: 0,
      Icon: IcsScadaFactoryIcon,
    },
    {
      label: 'RTOS',
      stepIndex: 2,
      Icon: RtosClockChipIcon,
    },
    {
      label: 'Embedded',
      stepIndex: 1,
      Icon: EmbeddedChipIcon,
    },
  ];

  const constraintItems = [
    {
      lines: ['Availability'],
      conceptId: '31-ha-mttr-insurance',
      stepIndex: 0,
      Icon: ConstraintAvailabilityIcon,
    },
    {
      lines: ['Scalability /', 'Cost'],
      conceptId: '31-ha-mttr-insurance',
      stepIndex: 1,
      Icon: ConstraintScalabilityIcon,
    },
    {
      lines: ['Patching', 'Limits'],
      conceptId: '31-specialized-systems',
      stepIndex: 3,
      Icon: ConstraintPatchingIcon,
    },
    {
      lines: ['Power /', 'Compute'],
      conceptId: '31-specialized-systems',
      stepIndex: 3,
      Icon: ConstraintPowerComputeIcon,
    },
  ];

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-6"
    >
      {/* Crisp Centered Section Label matching 3.1-Security-Architecture-Models.jpg */}
      <div className="text-center mb-2.5">
        <span className="text-[12.5px] font-extrabold uppercase tracking-[0.09em] text-[#1B2A3E]">
          3-ZONE ECOSYSTEM BLUEPRINT
        </span>
      </div>

      {/* 3 Equal-Height Crisp White Studio Column Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* ================================================================
            COLUMN 1 — CLOUD SHARED RESPONSIBILITY MODEL (BLUE)
           ================================================================ */}
        <section className="relative rounded-[18px] border border-slate-200/90 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] p-4 flex flex-col justify-between gap-3">
          {/* Inset Blue Studio Banner Header */}
          <div className="rounded-[10px] bg-gradient-to-b from-[#296BC0] to-[#1E5AA8] py-2.5 px-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] shrink-0">
            <h2 className="text-[15px] font-bold tracking-[0.01em] text-white leading-tight">
              Cloud Shared Responsibility Model
            </h2>
          </div>

          {/* Stacked Bar Chart Zone */}
          <div className="relative flex-1 flex flex-col justify-center">
            {renderCardBadges('31-cloud-shared-resp')}

            {/* Legend Row (Customer vs Provider) */}
            <div className="flex items-center justify-center gap-5 mb-2 text-[12px] font-semibold text-[#1E293B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[2px] bg-[#2262B4] inline-block" />
                <span>Customer</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[2px] bg-[#D1DBE8] inline-block" />
                <span>Provider</span>
              </span>
            </div>

            {/* 4 Vertical Stacked Bars SVG (Exact 1:1 Proportions) */}
            <svg
              viewBox="0 0 360 218"
              className="w-full h-auto max-h-[232px] overflow-visible select-none"
              role="img"
              aria-label="Cloud Shared Responsibility Model stacked bar chart across On-Premises, IaaS, PaaS, and SaaS"
            >
              <defs>
                <linearGradient id="o31CustBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2769BD" />
                  <stop offset="100%" stopColor="#1D59A7" />
                </linearGradient>
                <filter id="o31BlueGlow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Layer 1: Stacked Bar Rectangles */}
              {CLOUD_TIERS.map((tier, idx) => {
                const x = 14 + idx * 86;
                const barW = 70;
                const topY = 8;
                const totalH = 180;
                const custH = Math.round((tier.custPct / 100) * totalH);
                const provH = totalH - custH;
                const provY = topY + custH;
                const isHovered = hoveredTier === tier.id;

                return (
                  <g
                    key={`rect-${tier.id}`}
                    onMouseEnter={() => setHoveredTier(tier.id)}
                    onMouseLeave={() => setHoveredTier(null)}
                    onClick={() => onSelectConcept(byId('31-cloud-shared-resp'), tier.stepIndex)}
                    className="cursor-pointer"
                  >
                    {/* Provider Portion (Bottom Light Slate-Blue) */}
                    {provH > 0 && (
                      <rect
                        x={x}
                        y={provY}
                        width={barW}
                        height={provH}
                        fill={isHovered ? '#C2D1E3' : '#D2DCE8'}
                        stroke={isHovered ? '#1D59A7' : 'none'}
                        strokeWidth={isHovered ? 1.5 : 0}
                      />
                    )}
                    {/* Customer Portion (Top Vivid Blue) */}
                    <rect
                      className="o31-bar-cust"
                      x={x}
                      y={topY}
                      width={barW}
                      height={custH}
                      fill="url(#o31CustBar)"
                      stroke={isHovered ? '#0F172A' : 'none'}
                      strokeWidth={isHovered ? 1.4 : 0}
                    />
                  </g>
                );
              })}

              {/* Layer 2: Subtle Animated Boundary Curve + MotionPath Orb (BEHIND labels!) */}
              <path
                id="o31-boundary-path"
                d="M 49 186 C 88 186, 98 105, 135 105 C 176 105, 184 75, 221 75 C 262 75, 270 46, 307 46"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="1.8"
                strokeDasharray="4 4"
                opacity="0.7"
                className="pointer-events-none"
              />
              {animationsEnabled && (
                <circle
                  className="o31-boundary-packet pointer-events-none"
                  r="3.8"
                  opacity={0}
                  fill="#38BDF8"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  filter="url(#o31BlueGlow)"
                />
              )}

              {/* Crisp Dark X-Axis Baseline */}
              <line
                x1="4"
                y1="188"
                x2="356"
                y2="188"
                stroke="#1E293B"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Layer 3: Crisp Bar Labels & X-Axis Labels (ABOVE boundary curve & packet) */}
              {CLOUD_TIERS.map((tier, idx) => {
                const x = 14 + idx * 86;
                const cx = x + 35;
                const topY = 8;
                const totalH = 180;
                const custH = Math.round((tier.custPct / 100) * totalH);
                const provH = totalH - custH;
                const provY = topY + custH;
                const isHovered = hoveredTier === tier.id;

                return (
                  <g key={`lbl-${tier.id}`} className="pointer-events-none">
                    {/* Customer white labels */}
                    {tier.custLines.map((line, lIdx, arr) => (
                      <text
                        key={`c-${lIdx}`}
                        x={cx}
                        y={topY + custH / 2 + (lIdx - (arr.length - 1) / 2) * 13 + 3.5}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11.2"
                        fontWeight="600"
                        fontFamily="Inter, sans-serif"
                      >
                        {line}
                      </text>
                    ))}

                    {/* Provider dark-slate labels */}
                    {provH > 0 &&
                      tier.provLines.map((line, lIdx, arr) => (
                        <text
                          key={`p-${lIdx}`}
                          x={cx}
                          y={provY + provH / 2 + (lIdx - (arr.length - 1) / 2) * 13 + 3.5}
                          textAnchor="middle"
                          fill="#1E293B"
                          fontSize="11.2"
                          fontWeight="500"
                          fontFamily="Inter, sans-serif"
                        >
                          {line}
                        </text>
                      ))}

                    {/* X-Axis Tier Name */}
                    <text
                      x={cx}
                      y="207"
                      textAnchor="middle"
                      fill={isHovered ? '#1D59A7' : '#0F172A'}
                      fontSize="12"
                      fontWeight={isHovered ? '800' : '600'}
                      fontFamily="Inter, sans-serif"
                    >
                      {tier.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Compact Interactive Tier Readout Strip */}
            <button
              type="button"
              onClick={() =>
                onSelectConcept(byId('31-cloud-shared-resp'), activeTier ? activeTier.stepIndex : 0)
              }
              className="mt-1.5 w-full rounded-[8px] border border-blue-100 bg-[#F4F8FD] hover:border-[#2262B4] px-2.5 py-1.5 text-[10.5px] leading-snug text-[#1E3A5F] flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
            >
              <span>
                <strong className="font-bold text-[#1D59A7]">
                  {activeTier ? `${activeTier.label}: ` : 'Shared Boundary: '}
                </strong>
                {activeTier
                  ? activeTier.tip
                  : 'Click any bar — Accounts/IAM & Data always stay Customer.'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#2262B4] shrink-0" />
            </button>
          </div>

          {/* Bottom 2 Light-Blue Studio Sub-Cards */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('31-cloud-shared-resp'), 3)}
              className="group relative rounded-[12px] bg-[#E8EEF5] hover:bg-[#DFE9F5] border border-transparent hover:border-[#2563B4]/50 px-3 py-3 text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5"
            >
              {showExamTraps && (
                <span
                  className="absolute -top-2 -right-2 px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white z-20"
                  title="Multi-cloud providers do NOT natively interconnect privately"
                >
                  <AlertTriangle className="w-2.5 h-2.5" />
                  <span>TRAP</span>
                </span>
              )}
              <div className="text-[13px] font-bold text-[#0F172A] leading-tight">
                Hybrid /
                <br />
                Multi-Cloud
              </div>
              <MultiCloudNodesIcon />
              <div className="text-[11px] font-medium text-[#334155] leading-tight">
                Interconnected
                <br />
                cloud nodes
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectConcept(byId('31-network-sdn'), 3)}
              className="group relative rounded-[12px] bg-[#E8EEF5] hover:bg-[#DFE9F5] border border-transparent hover:border-[#2563B4]/50 px-3 py-3 text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5"
            >
              {renderCardBadges('31-network-sdn')}
              <div className="text-[13px] font-bold text-[#0F172A] leading-tight">
                Centralized vs.
                <br />
                Decentralized
              </div>
              <HubMeshTopologyIcon />
              <div className="text-[11px] font-medium text-[#334155] leading-tight">
                Hub-and-spoke vs. mesh
              </div>
            </motion.button>
          </div>
        </section>

        {/* ================================================================
            COLUMN 2 — MODERN COMPUTE EVOLUTION (TEAL)
           ================================================================ */}
        <section className="relative rounded-[18px] border border-slate-200/90 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] p-4 flex flex-col justify-between">
          {/* Inset Teal Studio Banner Header */}
          <div className="rounded-[10px] bg-gradient-to-b from-[#139488] to-[#0D7D74] py-2.5 px-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] shrink-0">
            <h2 className="text-[15px] font-bold tracking-[0.01em] text-white leading-tight">
              Modern Compute Evolution
            </h2>
          </div>

          {/* Clean Vertical Progression Stack matching 3.1 JPG */}
          <div className="relative flex-1 flex flex-col justify-evenly py-2 px-2 sm:px-4">
            {renderCardBadges('31-modern-compute')}

            {computeStages.map((stage, idx) => {
              const IconComp = stage.Icon;
              return (
                <React.Fragment key={stage.title}>
                  <motion.button
                    type="button"
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId('31-modern-compute'), stage.stepIndex)}
                    className="group relative w-full rounded-[12px] border border-transparent hover:border-teal-200 hover:bg-[#F2FBF9] px-3 py-2 text-left transition-all cursor-pointer flex items-center gap-4"
                  >
                    <div className="w-[54px] flex items-center justify-center shrink-0">
                      <IconComp />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[16.5px] font-bold text-[#0F172A] group-hover:text-[#0B7770] transition-colors leading-tight">
                        {stage.title}
                      </div>
                      <div className="text-[13px] font-medium text-[#334155] mt-0.5 leading-snug">
                        {stage.sub}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </motion.button>

                  {/* Downward Crisp Teal Flow Arrow + MotionPath Packet */}
                  {idx < computeStages.length - 1 && (
                    <div className="flex justify-center -my-1 pointer-events-none">
                      <svg
                        viewBox="0 0 40 36"
                        className="w-10 h-9 overflow-visible"
                        aria-hidden="true"
                      >
                        <defs>
                          <marker
                            id={`o31-teal-arrow-${idx}`}
                            viewBox="0 0 10 10"
                            refX="5.5"
                            refY="5"
                            markerWidth="5.2"
                            markerHeight="5.2"
                            orient="auto"
                          >
                            <path d="M 0 1 L 9 5 L 0 9 z" fill="#138D82" />
                          </marker>
                          <filter id={`o31-teal-glow-${idx}`} x="-80%" y="-80%" width="260%" height="260%">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>
                        <path
                          id={`o31-compute-arrow-${idx}`}
                          d="M 20 2 L 20 29"
                          stroke="#138D82"
                          strokeWidth="3.4"
                          strokeLinecap="round"
                          markerEnd={`url(#o31-teal-arrow-${idx})`}
                        />
                        {animationsEnabled && (
                          <circle
                            className={`o31-compute-pkt-${idx}`}
                            r="3.6"
                            opacity={0}
                            fill="#5EEAD4"
                            stroke="#FFFFFF"
                            strokeWidth="1.4"
                            filter={`url(#o31-teal-glow-${idx})`}
                          />
                        )}
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            COLUMN 3 — SPECIALIZED SYSTEMS (ORANGE) + KEY DESIGN CONSTRAINTS (PURPLE)
           ================================================================ */}
        <section className="relative rounded-[18px] border border-slate-200/90 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] p-4 flex flex-col justify-between gap-3">
          {/* Inset Orange Studio Banner Header */}
          <div className="rounded-[10px] bg-gradient-to-b from-[#E57326] to-[#D6611A] py-2.5 px-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] shrink-0">
            <h2 className="text-[15px] font-bold tracking-[0.01em] text-white leading-tight">
              Specialized Systems
            </h2>
          </div>

          {/* 2x2 Duotone Specialized Systems Icons Grid */}
          <div className="relative grid grid-cols-2 gap-x-3 gap-y-2 py-1 flex-1 content-center">
            {renderCardBadges('31-specialized-systems')}

            {specializedItems.map((item) => {
              const IconComp = item.Icon;
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('31-specialized-systems'), item.stepIndex)}
                  className="group rounded-[12px] border border-transparent hover:border-orange-200 hover:bg-[#FFF8F1] px-2 py-2.5 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5"
                >
                  <IconComp />
                  <span className="text-[14px] font-bold text-[#0F172A] group-hover:text-[#C85614] transition-colors leading-tight">
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Purple-Bordered Studio Box: Key Design Constraints */}
          <div className="relative rounded-[14px] border-2 border-[#7D3FA0] bg-white pt-6 pb-3.5 px-3 mt-1 shrink-0">
            {/* Overlapping Purple Pill Header */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-[8px] bg-gradient-to-b from-[#8A47B0] to-[#723594] px-4 py-1 text-white text-[13.5px] font-bold tracking-[0.01em] whitespace-nowrap shadow-sm">
              Key Design Constraints
            </div>

            {renderCardBadges('31-ha-mttr-insurance')}

            <div className="grid grid-cols-2 gap-x-2.5 gap-y-3">
              {constraintItems.map((item) => {
                const IconComp = item.Icon;
                return (
                  <motion.button
                    key={item.lines.join(' ')}
                    type="button"
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onSelectConcept(byId(item.conceptId), item.stepIndex)}
                    className="group rounded-[10px] border border-transparent hover:border-purple-200 hover:bg-[#FAF5FF] px-2 py-1.5 text-left transition-all cursor-pointer flex items-center gap-2.5"
                  >
                    <IconComp />
                    <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#6B21A8] transition-colors leading-tight">
                      {item.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_2_3 } from '../../../data/objectives/domain2/obj_2_3';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_2_3.concepts.find((c) => c.id === id) ?? OBJ_2_3.concepts[0];

/* -------------------------------------------------------------------------- */
/* Custom Studio Duotone SVGs — 1:1 with 2.3-Types-of-Vulnerabilities.jpg     */
/* -------------------------------------------------------------------------- */

const SqlInjectionIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Browser / Code Window */}
    <rect x="6" y="9" width="32" height="27" rx="3.5" fill="#FFFFFF" stroke="#1B4F8A" strokeWidth="1.9" />
    <path
      d="M6 15.5H38V12.5C38 10.57 36.43 9 34.5 9H9.5C7.57 9 6 10.57 6 12.5V15.5Z"
      fill="#4A90D9"
      stroke="#1B4F8A"
      strokeWidth="1.8"
    />
    <circle cx="10.2" cy="12.2" r="1.15" fill="#FFFFFF" />
    <circle cx="13.8" cy="12.2" r="1.15" fill="#FFFFFF" />
    <circle cx="17.4" cy="12.2" r="1.15" fill="#FFFFFF" />
    {/* Crisp </> code glyphs shifted left to clear the database cylinder */}
    <path d="M14.2 20.8L10.5 24L14.2 27.2" stroke="#1B4F8A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 19.8L16.8 28.2" stroke="#1B4F8A" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M22.6 20.8L26.3 24L22.6 27.2" stroke="#1B4F8A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    {/* Overlapping 3-Tier Database Cylinder */}
    <path
      d="M28.5 29.5V43.5C28.5 45.7 33.4 47.4 39.5 47.4C45.6 47.4 50.5 45.7 50.5 43.5V29.5H28.5Z"
      fill="#CFE3F8"
      stroke="#1B4F8A"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M28.5 34.5C28.5 36.7 33.4 38.4 39.5 38.4C45.6 38.4 50.5 36.7 50.5 34.5"
      stroke="#1B4F8A"
      strokeWidth="1.75"
    />
    <path
      d="M28.5 39.3C28.5 41.5 33.4 43.2 39.5 43.2C45.6 43.2 50.5 41.5 50.5 39.3"
      stroke="#1B4F8A"
      strokeWidth="1.75"
    />
    <ellipse cx="39.5" cy="29.5" rx="11" ry="3.8" fill="#5A9EE3" stroke="#1B4F8A" strokeWidth="1.9" />
  </svg>
);

const XssIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="11" width="44" height="34" rx="4" fill="#FFFFFF" stroke="#1B4F8A" strokeWidth="2" />
    <path
      d="M6 19H50V15C50 12.79 48.21 11 46 11H10C7.79 11 6 12.79 6 15V19Z"
      fill="#4A90D9"
      stroke="#1B4F8A"
      strokeWidth="1.9"
    />
    <circle cx="11.5" cy="15" r="1.4" fill="#FFFFFF" />
    <circle cx="16.2" cy="15" r="1.4" fill="#FFFFFF" />
    <circle cx="20.9" cy="15" r="1.4" fill="#FFFFFF" />
    <rect x="27" y="13.6" width="18" height="2.8" rx="1.4" fill="#CFE3F8" />
    {/* Bold </> script brackets */}
    <path d="M21 26.5L15 32L21 37.5" stroke="#1B4F8A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30.5 25L25.5 39" stroke="#367AC4" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M35 26.5L41 32L35 37.5" stroke="#1B4F8A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BufferOverflowIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Overflow burst streaks & droplets */}
    <path d="M21 15L18.5 10.5" stroke="#367AC4" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M28 13.5V8.5" stroke="#1B4F8A" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M35 15L37.5 10.5" stroke="#367AC4" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="14.5" cy="14" r="1.7" fill="#4A90D9" />
    <circle cx="41.5" cy="14" r="1.7" fill="#4A90D9" />
    {/* Memory container box */}
    <rect x="8" y="25" width="40" height="22" rx="3" fill="#FFFFFF" stroke="#1B4F8A" strokeWidth="2" />
    {/* Segmented memory cells at bottom */}
    <rect x="11.5" y="34" width="33" height="9.5" rx="1.5" fill="#CFE3F8" stroke="#1B4F8A" strokeWidth="1.6" />
    <path d="M18 34V43.5M24.5 34V43.5M31.5 34V43.5M38 34V43.5" stroke="#1B4F8A" strokeWidth="1.5" />
    {/* Overflowing data wave spilling over top rim */}
    <path
      d="M8 26.5C8 21.5 12.2 19 16.5 20.2C18.5 16.2 24.5 15.2 28 18.2C31.5 15.2 37.5 16.2 39.5 20.2C43.8 19 48 21.5 48 26.5C48 29.2 46 30.8 43.8 30.8C41.8 30.8 40.5 28.8 38.5 28.8C36.4 28.8 35.4 31.6 32.8 31.6C30.4 31.6 29.5 28.6 27 28.6C24.5 28.6 23.6 31.4 21 31.4C18.6 31.4 17.6 28.6 15.4 28.6C13.2 28.6 12.4 31 10.4 31C8.8 31 8 28.8 8 26.5Z"
      fill="#6BA8E5"
      stroke="#1B4F8A"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

const RaceConditionIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Speed lines trailing left */}
    <path d="M6 24H14" stroke="#4A90D9" strokeWidth="2" strokeLinecap="round" />
    <path d="M4 30.5H12.5" stroke="#1B4F8A" strokeWidth="2" strokeLinecap="round" />
    <path d="M7.5 37H14.5" stroke="#4A90D9" strokeWidth="2" strokeLinecap="round" />
    <path d="M10.5 42.5H16" stroke="#85B8EA" strokeWidth="1.8" strokeLinecap="round" />
    {/* Crown plunger + side push button */}
    <rect x="28.5" y="7.5" width="9" height="3.8" rx="1.6" fill="#4A90D9" stroke="#1B4F8A" strokeWidth="1.8" />
    <path d="M33 11.3V15.5" stroke="#1B4F8A" strokeWidth="2.1" />
    <path d="M44.2 16.5L47.2 13.5" stroke="#1B4F8A" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M45.8 12.2L48.6 15" stroke="#1B4F8A" strokeWidth="2" strokeLinecap="round" />
    {/* Stopwatch body + inner dial */}
    <circle cx="33" cy="31.5" r="16" fill="#CFE3F8" stroke="#1B4F8A" strokeWidth="2" />
    <circle cx="33" cy="31.5" r="12.2" fill="#FFFFFF" stroke="#1B4F8A" strokeWidth="1.5" />
    {/* Timing sector highlight */}
    <path d="M33 31.5V21.5A10 10 0 0 1 42.2 27.5L33 31.5Z" fill="#9BC6F0" />
    {/* Dial ticks */}
    <path
      d="M33 21.2V23.2M33 39.8V41.8M22.7 31.5H24.7M41.3 31.5H43.3"
      stroke="#1B4F8A"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Stopwatch hand */}
    <path d="M33 31.5L39.2 26.2" stroke="#1B4F8A" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="33" cy="31.5" r="2.1" fill="#1B4F8A" />
  </svg>
);

const CloudMisconfigIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Plump cloud silhouette */}
    <path
      d="M15 36H41.5C46.2 36 50 32.3 50 27.7C50 23.4 46.7 19.9 42.4 19.5C41 13.6 35.8 9.2 29.5 9.2C23.8 9.2 19 12.7 17.2 17.6C12.2 18.2 8.2 22.3 8.2 27.3C8.2 32.1 11.2 36 15 36Z"
      fill="#BCE8E3"
      stroke="#0F6B64"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Gear at bottom center enclosing warning triangle */}
    <g transform="translate(29 37)">
      <path
        d="M-2.2 -11.2H2.2L3 -8.2C3.9 -7.9 4.8 -7.4 5.5 -6.8L8.4 -7.8L10.6 -4L8.2 -2C8.3 -1.3 8.4 -0.7 8.4 0C8.4 0.7 8.3 1.3 8.2 2L10.6 4L8.4 7.8L5.5 6.8C4.8 7.4 3.9 7.9 3 8.2L2.2 11.2H-2.2L-3 8.2C-3.9 7.9 -4.8 7.4 -5.5 6.8L-8.4 7.8L-10.6 4L-8.2 2C-8.3 1.3 -8.4 0.7 -8.4 0C-8.4 -0.7 -8.3 -1.3 -8.2 -2L-10.6 -4L-8.4 -7.8L-5.5 -6.8C-4.8 -7.4 -3.9 -7.9 -3 -8.2L-2.2 -11.2Z"
        fill="#43AEA5"
        stroke="#0F6B64"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M0 -5.5L5.8 4.4H-5.8L0 -5.5Z" fill="#FFFFFF" stroke="#0F6B64" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M0 -1.8V1.2" stroke="#0F6B64" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="0" cy="2.9" r="0.9" fill="#0F6B64" />
    </g>
  </svg>
);

const VmEscapeIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Isometric VM Cube */}
    <polygon points="22,10 36,17.5 22,25 8,17.5" fill="#BCE8E3" stroke="#0F6B64" strokeWidth="1.9" strokeLinejoin="round" />
    <polygon points="8,17.5 22,25 22,44.5 8,37" fill="#7FD1C8" stroke="#0F6B64" strokeWidth="1.9" strokeLinejoin="round" />
    <polygon points="22,25 36,17.5 36,37 22,44.5" fill="#3CA79E" stroke="#0F6B64" strokeWidth="1.9" strokeLinejoin="round" />
    {/* VM label */}
    <text
      x="15"
      y="33.5"
      textAnchor="middle"
      fill="#0B544E"
      fontFamily="Inter, sans-serif"
      fontSize="8.2"
      fontWeight="800"
      letterSpacing="-0.03em"
    >
      VM
    </text>
    {/* Escape arrow breaking out right */}
    <path
      d="M29 27H39.5V22.5L49.5 30L39.5 37.5V33H29V27Z"
      fill="#FFFFFF"
      stroke="#0F6B64"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M32 30H42" stroke="#43AEA5" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const ResourceReuseIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Clockwise recycling arcs */}
    <path d="M16 18.5C19.5 11.8 34.5 10.8 40 17.5" stroke="#0F6B64" strokeWidth="2" strokeLinecap="round" />
    <path d="M36 17.8L41.2 18.3L40.3 13.2" stroke="#0F6B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 37.5C36.5 44.2 21.5 45.2 16 38.5" stroke="#0F6B64" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 38.2L14.8 37.7L15.7 42.8" stroke="#0F6B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Left resource server block */}
    <rect x="7" y="21.5" width="16" height="13" rx="2.5" fill="#BCE8E3" stroke="#0F6B64" strokeWidth="1.9" />
    <path d="M7 28H23" stroke="#0F6B64" strokeWidth="1.6" />
    <circle cx="10.8" cy="24.8" r="1.2" fill="#0F6B64" />
    <circle cx="10.8" cy="31.2" r="1.2" fill="#0F6B64" />
    <path d="M14.5 24.8H19.5M14.5 31.2H19.5" stroke="#0F6B64" strokeWidth="1.6" strokeLinecap="round" />
    {/* Right resource server block */}
    <rect x="33" y="21.5" width="16" height="13" rx="2.5" fill="#6EC7BE" stroke="#0F6B64" strokeWidth="1.9" />
    <path d="M33 28H49" stroke="#0F6B64" strokeWidth="1.6" />
    <circle cx="36.8" cy="24.8" r="1.2" fill="#0F6B64" />
    <circle cx="36.8" cy="31.2" r="1.2" fill="#0F6B64" />
    <path d="M40.5 24.8H45.5M40.5 31.2H45.5" stroke="#0F6B64" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const OsKernelIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* 20 perimeter pins */}
    <path
      d="M19 8V14M23.5 8V14M28 8V14M32.5 8V14M37 8V14M19 42V48M23.5 42V48M28 42V48M32.5 42V48M37 42V48M8 19H14M8 23.5H14M8 28H14M8 32.5H14M8 37H14M42 19H48M42 23.5H48M42 28H48M42 32.5H48M42 37H48"
      stroke="#0F6B64"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <rect x="14" y="14" width="28" height="28" rx="4" fill="#BCE8E3" stroke="#0F6B64" strokeWidth="2" />
    <rect x="18.5" y="18.5" width="19" height="19" rx="2.5" fill="#FFFFFF" stroke="#0F6B64" strokeWidth="1.6" />
    <text
      x="28"
      y="32"
      textAnchor="middle"
      fill="#0F6B64"
      fontFamily="Inter, sans-serif"
      fontSize="11.5"
      fontWeight="800"
      letterSpacing="-0.02em"
    >
      OS
    </text>
  </svg>
);

const FirmwareIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* 20 perimeter pins */}
    <path
      d="M19 8V14M23.5 8V14M28 8V14M32.5 8V14M37 8V14M19 42V48M23.5 42V48M28 42V48M32.5 42V48M37 42V48M8 19H14M8 23.5H14M8 28H14M8 32.5H14M8 37H14M42 19H48M42 23.5H48M42 28H48M42 32.5H48M42 37H48"
      stroke="#B85314"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <rect x="14" y="14" width="28" height="28" rx="3.5" fill="#FAD6B8" stroke="#B85314" strokeWidth="2" />
    <rect x="20" y="20" width="16" height="16" rx="2" fill="#E8873E" stroke="#B85314" strokeWidth="1.7" />
    <rect x="24" y="24" width="8" height="8" rx="1" fill="#FFF7F0" stroke="#B85314" strokeWidth="1.3" />
    <path d="M17.5 17.5L20 20M38.5 17.5L36 20M17.5 38.5L20 36M38.5 38.5L36 36" stroke="#B85314" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const EolLegacyIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Retro CRT Monitor */}
    <rect x="6" y="11" width="26" height="20" rx="2.8" fill="#FAD6B8" stroke="#B85314" strokeWidth="1.9" />
    <rect x="9.5" y="14.5" width="19" height="13" rx="1.4" fill="#FFFFFF" stroke="#B85314" strokeWidth="1.4" />
    <path d="M12.5 18.5H20M12.5 22H17" stroke="#E8873E" strokeWidth="1.6" strokeLinecap="round" />
    {/* Monitor Neck + Desktop Keyboard Base */}
    <path d="M16 31V35M22 31V35" stroke="#B85314" strokeWidth="1.9" />
    <rect x="4.5" y="35" width="29" height="6.5" rx="1.8" fill="#E8873E" stroke="#B85314" strokeWidth="1.8" />
    <path d="M9 38.2H22" stroke="#FFF7F0" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="28.5" cy="38.2" r="1.3" fill="#FFF7F0" />
    {/* Hourglass */}
    <path d="M36 19.5H50M36 44.5H50" stroke="#B85314" strokeWidth="2.1" strokeLinecap="round" />
    <path
      d="M38 19.5V24C38 27.6 41.2 30.2 43 32C41.2 33.8 38 36.4 38 40V44.5H48V40C48 36.4 44.8 33.8 43 32C44.8 30.2 48 27.6 48 24V19.5H38Z"
      fill="#FFF7F0"
      stroke="#B85314"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M40.5 24.5H45.5L43 28.5L40.5 24.5Z" fill="#E8873E" />
    <path d="M39.5 43.5H46.5L43 38.2L39.5 43.5Z" fill="#E8873E" />
  </svg>
);

const SideloadingIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Smartphone */}
    <rect x="15.5" y="6.5" width="25" height="43" rx="4.2" fill="#E8873E" stroke="#B85314" strokeWidth="2" />
    <rect x="18.5" y="12" width="19" height="30.5" rx="1.6" fill="#FFF7F0" stroke="#B85314" strokeWidth="1.4" />
    <path d="M25 9.3H31" stroke="#FFF7F0" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="28" cy="46" r="1.5" fill="#FFF7F0" />
    {/* Download arrow into tray */}
    <path d="M28 17.5V29.5" stroke="#B85314" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M23.5 25.5L28 30.2L32.5 25.5" stroke="#B85314" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M22.5 32.5V35.2C22.5 36.1 23.2 36.8 24.1 36.8H31.9C32.8 36.8 33.5 36.1 33.5 35.2V32.5"
      stroke="#B85314"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const JailbreakingIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Smartphone */}
    <rect x="15.5" y="6.5" width="25" height="43" rx="4.2" fill="#E8873E" stroke="#B85314" strokeWidth="2" />
    <rect x="18.5" y="12" width="19" height="30.5" rx="1.6" fill="#FFF7F0" stroke="#B85314" strokeWidth="1.4" />
    <path d="M25 9.3H31" stroke="#FFF7F0" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="28" cy="46" r="1.5" fill="#FFF7F0" />
    {/* Unlocked padlock */}
    <path
      d="M24.2 25.5V21.8C24.2 19.6 25.9 17.8 28.1 17.8C30 17.8 31.5 19 31.8 20.8"
      stroke="#B85314"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <rect x="22" y="25.5" width="12" height="10.2" rx="2" fill="#FAD6B8" stroke="#B85314" strokeWidth="1.9" />
    <circle cx="28" cy="29.8" r="1.35" fill="#B85314" />
    <path d="M28 31V33" stroke="#B85314" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const SupplyChainIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Diagonal interlocking chain links */}
    <g transform="rotate(-45 25 27)">
      <rect x="8" y="21" width="18" height="11" rx="5.5" fill="#DFC9EE" stroke="#5B287C" strokeWidth="2.1" />
      <rect x="12" y="24.2" width="10" height="4.6" rx="2.3" fill="#F2EBF8" stroke="#5B287C" strokeWidth="1.4" />
      <rect x="23" y="21" width="19" height="11" rx="5.5" fill="#9A63BE" stroke="#5B287C" strokeWidth="2.1" />
      <rect x="27.2" y="24.2" width="10.6" height="4.6" rx="2.3" fill="#F2EBF8" stroke="#5B287C" strokeWidth="1.4" />
    </g>
    <path d="M13 14L15.5 17.5M18 11.5L18.5 15.5" stroke="#773A9B" strokeWidth="1.6" strokeLinecap="round" />
    {/* Warning triangle overlay */}
    <path d="M40.5 29.5L50.5 46.5H30.5L40.5 29.5Z" fill="#F2EBF8" stroke="#F2EBF8" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M40.5 30.5L49.5 46H31.5L40.5 30.5Z" fill="#9A63BE" stroke="#5B287C" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M40.5 36.2V40.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="40.5" cy="43.3" r="1.15" fill="#FFFFFF" />
  </svg>
);

const ZeroDayIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Circular clock dial */}
    <circle cx="24.5" cy="26.5" r="16.5" fill="#DFC9EE" stroke="#5B287C" strokeWidth="2" />
    <circle cx="24.5" cy="26.5" r="12.8" fill="#FFFFFF" stroke="#5B287C" strokeWidth="1.5" />
    <path
      d="M24.5 15.5V17.6M24.5 35.4V37.5M13.5 26.5H15.6M33.4 26.5H35.5M16.8 18.8L18.2 20.2M30.8 32.8L32.2 34.2M32.2 18.8L30.8 20.2M18.2 32.8L16.8 34.2"
      stroke="#773A9B"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path d="M24.5 26.5L19.5 21.5M24.5 26.5L24.5 18.8" stroke="#5B287C" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="24.5" cy="26.5" r="2" fill="#5B287C" />
    {/* Warning triangle overlay */}
    <path d="M40.5 29.5L50.5 46.5H30.5L40.5 29.5Z" fill="#F2EBF8" stroke="#F2EBF8" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M40.5 30.5L49.5 46H31.5L40.5 30.5Z" fill="#9A63BE" stroke="#5B287C" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M40.5 36.2V40.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="40.5" cy="43.3" r="1.15" fill="#FFFFFF" />
  </svg>
);

const WeakCryptoIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Closed shackle */}
    <path
      d="M19.5 24V17.5C19.5 12.8 23.3 9 28 9C32.7 9 36.5 12.8 36.5 17.5V24"
      stroke="#5B287C"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
    <path
      d="M19.5 24V17.5C19.5 12.8 23.3 9 28 9C32.7 9 36.5 12.8 36.5 17.5V24"
      stroke="#DFC9EE"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Cracked padlock body */}
    <rect x="14" y="23.5" width="28" height="23.5" rx="4" fill="#9A63BE" stroke="#5B287C" strokeWidth="2" />
    <path d="M28 24.5H38C39.65 24.5 41 25.85 41 27.5V43C41 44.65 39.65 46 38 46H28V24.5Z" fill="#B584D4" />
    <path
      d="M28.5 23.5L25.8 30L30.2 33.5L26.5 39.5L29.5 47"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M28.5 23.5L25.8 30L30.2 33.5L26.5 39.5L29.5 47"
      stroke="#5B287C"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MaliciousUpdatesIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="h-[46px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Circular update arrows */}
    <path d="M11.5 25C12.3 15.6 20.2 9.5 29.5 10.6C34.2 11.2 38.2 13.8 40.6 17.6" stroke="#5B287C" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M35.8 18.2L41.4 18.7L41 13.1" stroke="#5B287C" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M33.5 42.5C24.5 45.2 14.5 40.2 11.8 31.2" stroke="#5B287C" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M16.2 32.2L11.2 30.2L10.2 35.5" stroke="#5B287C" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    {/* Bug / malware beetle */}
    <ellipse cx="26" cy="28" rx="6.2" ry="7.4" fill="#DFC9EE" stroke="#5B287C" strokeWidth="1.9" />
    <path d="M26 20.6V35.4M20.5 26.2H31.5" stroke="#5B287C" strokeWidth="1.5" />
    <path d="M22.8 21.5C23.5 19 28.5 19 29.2 21.5" fill="#9A63BE" stroke="#5B287C" strokeWidth="1.7" />
    <path
      d="M24 19.2L22 16.5M28 19.2L30 16.5M19.8 24.5L16.5 23M19.5 28.2H16M20.2 31.8L17 33.6M32.2 24.5L35.5 23M32.5 28.2H36"
      stroke="#5B287C"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Warning triangle overlay */}
    <path d="M40.5 29.5L50.5 46.5H30.5L40.5 29.5Z" fill="#F2EBF8" stroke="#F2EBF8" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M40.5 30.5L49.5 46H31.5L40.5 30.5Z" fill="#9A63BE" stroke="#5B287C" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M40.5 36.2V40.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="40.5" cy="43.3" r="1.15" fill="#FFFFFF" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/* Swimlane Data Matching 2.3-Types-of-Vulnerabilities.jpg 1:1                */
/* -------------------------------------------------------------------------- */

interface VulnCard {
  id: string;
  lines: [string, string?];
  conceptId: string;
  stepIndex: number;
  Icon: React.FC;
  trapBadge?: string;
  trapSubline?: string;
  trapTitle?: string;
}

interface Swimlane {
  key: string;
  headerLines: [string, string];
  headerBg: string;
  headerGradEnd: string;
  cardBorder: string;
  cardBg: string;
  railStroke: string;
  pulseFill: string;
  items: VulnCard[];
}

const SWIMLANES: Swimlane[] = [
  {
    key: 'app-web',
    headerLines: ['Application', '& Web'],
    headerBg: '#1E64B5',
    headerGradEnd: '#256CC2',
    cardBorder: '#356EB0',
    cardBg: '#EAF3FC',
    railStroke: '#256CC2',
    pulseFill: '#60A5FA',
    items: [
      {
        id: 'sqli',
        lines: ['SQL Injection', '(SQLi)'],
        conceptId: '2.3-web-app-cloud-code',
        stepIndex: 0,
        Icon: SqlInjectionIcon,
      },
      {
        id: 'xss',
        lines: ['Cross-Site', 'Scripting (XSS)'],
        conceptId: '2.3-web-app-cloud-code',
        stepIndex: 1,
        Icon: XssIcon,
      },
      {
        id: 'buffer-overflow',
        lines: ['Buffer Overflow', '(memory)'],
        conceptId: '2.3-buffer-race-conditions',
        stepIndex: 0,
        Icon: BufferOverflowIcon,
      },
      {
        id: 'race-conditions',
        lines: ['Race Conditions', '(TOCTOU)'],
        conceptId: '2.3-buffer-race-conditions',
        stepIndex: 2,
        Icon: RaceConditionIcon,
      },
    ],
  },
  {
    key: 'cloud-os',
    headerLines: ['Cloud, OS &', 'Virtualization'],
    headerBg: '#0E867B',
    headerGradEnd: '#129488',
    cardBorder: '#1A8178',
    cardBg: '#E6F6F4',
    railStroke: '#0E8A86',
    pulseFill: '#2DD4BF',
    items: [
      {
        id: 'cloud-misconfig',
        lines: ['Cloud', 'Misconfigurations'],
        conceptId: '2.3-misconfig-virt-os',
        stepIndex: 1,
        Icon: CloudMisconfigIcon,
        trapBadge: 'TRAP',
        trapSubline: '+ On-Prem: Telnet / Mirai / MFA',
        trapTitle: 'Exam Trap: Misconfigurations include non-cloud defaults & cleartext protocols, not just S3 buckets.',
      },
      {
        id: 'vm-escape',
        lines: ['VM Escape'],
        conceptId: '2.3-misconfig-virt-os',
        stepIndex: 2,
        Icon: VmEscapeIcon,
      },
      {
        id: 'resource-reuse',
        lines: ['Resource Reuse'],
        conceptId: '2.3-misconfig-virt-os',
        stepIndex: 2,
        Icon: ResourceReuseIcon,
      },
      {
        id: 'os-kernel',
        lines: ['OS Kernel Flaws'],
        conceptId: '2.3-misconfig-virt-os',
        stepIndex: 3,
        Icon: OsKernelIcon,
      },
    ],
  },
  {
    key: 'hw-mobile',
    headerLines: ['Hardware &', 'Mobile'],
    headerBg: '#DF6B1D',
    headerGradEnd: '#EA7828',
    cardBorder: '#D46B25',
    cardBg: '#FDEFE2',
    railStroke: '#DF6B27',
    pulseFill: '#FDBA74',
    items: [
      {
        id: 'firmware',
        lines: ['Firmware', '(BIOS/UEFI)'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 2,
        Icon: FirmwareIcon,
      },
      {
        id: 'eol-legacy',
        lines: ['End-of-Life (EOL)', 'Legacy Systems'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 1,
        Icon: EolLegacyIcon,
        trapBadge: 'TRAP',
        trapSubline: 'EOL vs. EOSL (No Patches)',
        trapTitle: 'Exam Trap: EOL still gets security updates; EOSL means zero vendor patches—replace or isolate.',
      },
      {
        id: 'sideloading',
        lines: ['Sideloading'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 2,
        Icon: SideloadingIcon,
      },
      {
        id: 'jailbreaking-rooting',
        lines: ['Jailbreaking /', 'Rooting'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 2,
        Icon: JailbreakingIcon,
      },
    ],
  },
  {
    key: 'cross-supply',
    headerLines: ['Cross-Cutting', '& Supply Chain'],
    headerBg: '#773A9B',
    headerGradEnd: '#8646AC',
    cardBorder: '#793F9C',
    cardBg: '#F2EBF8',
    railStroke: '#7D3FA0',
    pulseFill: '#C084FC',
    items: [
      {
        id: 'supply-chain',
        lines: ['Supply Chain'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 0,
        Icon: SupplyChainIcon,
      },
      {
        id: 'zero-day',
        lines: ['Zero-Day', 'Exploits'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 3,
        Icon: ZeroDayIcon,
      },
      {
        id: 'weak-crypto-audit',
        lines: ['Weak', 'Cryptography'],
        conceptId: '2.3-memory-dll-injection',
        stepIndex: 0,
        Icon: WeakCryptoIcon,
        trapBadge: 'AUDIT TRAP',
        trapSubline: 'SY0-701 → Memory / DLL Injection',
        trapTitle: 'SY0-701 Scope Fix: Weak Cryptography is replaced by Memory & DLL Injection in Objective 2.3.',
      },
      {
        id: 'malicious-updates',
        lines: ['Malicious', 'Updates'],
        conceptId: '2.3-supply-chain-eol-mobile',
        stepIndex: 0,
        Icon: MaliciousUpdatesIcon,
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Objective 2.3 Interactive Vector Stage                                     */
/* -------------------------------------------------------------------------- */

export const Objective23VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);
  const [railWidth, setRailWidth] = useState<number>(0);

  useLayoutEffect(() => {
    const measure = () => {
      const tray = trayRef.current;
      if (!tray) return;
      const w = Math.max(0, Math.round(tray.clientWidth - 40));
      setRailWidth((prev) => (Math.abs(prev - w) > 2 ? w : prev));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trayRef.current) ro.observe(trayRef.current);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!animationsEnabled || railWidth < 40) return;

      SWIMLANES.forEach((lane, idx) => {
        const pathEl = stageRef.current?.querySelector<SVGPathElement>(`#o23-rail-${lane.key}`);
        const orbEl = stageRef.current?.querySelector<SVGCircleElement>(`.o23-pulse-${lane.key}`);
        if (!pathEl || !orbEl) return;

        const d = pathEl.getAttribute('d');
        const rect = pathEl.getBoundingClientRect();
        if (!d || d.trim().length === 0 || rect.width === 0) return;

        const tween = gsap.to(orbEl, {
          duration: 4.2 + idx * 0.35,
          repeat: -1,
          ease: 'none',
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });

        tween.progress((idx * 0.24) % 1);
        gsap.to(orbEl, { opacity: 0.92, duration: 0.35, ease: 'power1.out' });
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled, railWidth], revertOnUpdate: true },
  );

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-[1320px] px-3 pt-1 pb-10 sm:px-5">
      <div className="flex flex-col gap-4">
        {SWIMLANES.map((lane, laneIdx) => (
          <section
            key={lane.key}
            className="relative flex flex-col overflow-hidden rounded-[14px] border border-slate-200/80 bg-white shadow-[0_6px_22px_rgba(15,23,42,0.08)] md:flex-row md:items-stretch"
          >
            {/* Solid Colored Left Header Pill — Flush 1:1 with JPG */}
            <div
              className="relative flex shrink-0 items-center px-5 py-3.5 text-white md:w-[218px] md:px-6 md:py-4"
              style={{
                background: `linear-gradient(135deg, ${lane.headerBg} 0%, ${lane.headerGradEnd} 100%)`,
              }}
            >
              <h2 className="text-[17px] font-bold leading-[1.24] tracking-[-0.01em] text-white sm:text-[18.5px]">
                <span className="block">{lane.headerLines[0]}</span>
                <span className="block">{lane.headerLines[1]}</span>
              </h2>
            </div>

            {/* Pure White Tray with 4 Spacious Tinted Vulnerability Cards + Subtle Telemetry Rail */}
            <div
              ref={laneIdx === 0 ? trayRef : undefined}
              className="relative flex-1 bg-white px-4 pt-3.5 pb-5 sm:px-5 sm:pt-4 sm:pb-5"
            >
              {/* 4 Equal Light-Tinted Illustrated Cards */}
              <div className="relative z-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {lane.items.map((item) => {
                  const Icon = item.Icon;
                  const mastered = masteredIds.includes(item.conceptId);
                  const showTrap = showExamTraps && Boolean(item.trapBadge);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectConcept(byId(item.conceptId), item.stepIndex)}
                      className="group relative flex h-full min-h-[86px] cursor-pointer items-center gap-3.5 rounded-[12px] border-[1.75px] px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(15,23,42,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                      style={{
                        backgroundColor: lane.cardBg,
                        borderColor: showTrap ? '#D97706' : lane.cardBorder,
                      }}
                    >
                      {/* Mastery + SY0-701 Exam Trap Badges */}
                      {(mastered || showTrap) && (
                        <div className="absolute -top-2 -right-2 z-20 flex items-center gap-1">
                          {mastered && (
                            <span
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white"
                              title="Quiz mastered"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </span>
                          )}
                          {showTrap && (
                            <span
                              className="flex h-5 items-center gap-0.5 rounded-full bg-amber-500 px-1.5 text-[9px] font-extrabold tracking-[0.02em] text-white shadow-sm ring-2 ring-white"
                              title={item.trapTitle}
                            >
                              <AlertTriangle className="h-2.5 w-2.5 shrink-0" />
                              <span>{item.trapBadge}</span>
                            </span>
                          )}
                        </div>
                      )}

                      {/* Direct Studio Duotone SVG Illustration (1:1 with JPG) */}
                      <div className="shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <Icon />
                      </div>

                      {/* Clean Vulnerability Title + Optional Exam-Trap Correction Subline */}
                      <div className="min-w-0 flex-1">
                        <div className="text-[14.5px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#111827] sm:text-[15px]">
                          <span className="block">{item.lines[0]}</span>
                          {item.lines[1] && <span className="block">{item.lines[1]}</span>}
                        </div>

                        {showTrap && item.trapSubline && (
                          <span className="mt-1 inline-block rounded bg-amber-100/95 px-1.5 py-0.5 text-[10px] font-bold leading-tight text-amber-900 ring-1 ring-amber-400/70">
                            {item.trapSubline}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Pixel-Exact Subtle GSAP Swimlane Telemetry Pulse Rail */}
              {railWidth >= 40 && (
                <svg
                  width={railWidth}
                  height={10}
                  viewBox={`0 0 ${railWidth} 10`}
                  className="pointer-events-none absolute left-5 bottom-[5px] overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id={`o23-glow-${lane.key}`} x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="1.8" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    id={`o23-rail-${lane.key}`}
                    d={`M 4 5 L ${railWidth - 4} 5`}
                    stroke={lane.railStroke}
                    strokeWidth="1.25"
                    strokeDasharray="4 6"
                    opacity="0.24"
                    fill="none"
                  />
                  <circle cx="4" cy="5" r="2" fill={lane.railStroke} opacity="0.3" />
                  <circle cx={railWidth - 4} cy="5" r="2" fill={lane.railStroke} opacity="0.3" />
                  {animationsEnabled && (
                    <circle
                      className={`o23-pulse-${lane.key}`}
                      r="3.4"
                      opacity={0}
                      fill={lane.pulseFill}
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                      filter={`url(#o23-glow-${lane.key})`}
                    />
                  )}
                </svg>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

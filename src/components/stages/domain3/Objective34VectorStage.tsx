import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_3_4 } from '../../../data/objectives/domain3/obj_3_4';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_3_4.concepts.find((c) => c.id === id) ?? OBJ_3_4.concepts[0];

interface ArrowSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface TopTimelineGeom {
  width: number;
  height: number;
  rpo: ArrowSegment | null;
  rto: ArrowSegment | null;
}

interface PairArrowGeom {
  width: number;
  height: number;
  first: ArrowSegment | null;
  second: ArrowSegment | null;
}

/* ============================================================================
   STUDIO DUOTONE SVG ILLUSTRATIONS — 1:1 with 3.4-Resilience-and-Recovery.jpg
   ============================================================================ */

const LastBackupIcon: React.FC = () => (
  <svg viewBox="0 0 64 64" className="h-[54px] w-[54px] shrink-0" fill="none" aria-hidden="true">
    <ellipse cx="27" cy="15" rx="16" ry="6" fill="#DCEAF7" stroke="#18293D" strokeWidth="2.1" />
    <path
      d="M11 15V41C11 44.5 18.2 47.2 27 47.2C35.8 47.2 43 44.5 43 41V15"
      fill="#F1F7FC"
      stroke="#18293D"
      strokeWidth="2.1"
    />
    <path d="M11 24C11 27.3 18.2 30 27 30C35.8 30 43 27.3 43 24" stroke="#18293D" strokeWidth="1.9" />
    <path d="M11 33C11 36.3 18.2 39 27 39C35.8 39 43 36.3 43 33" stroke="#18293D" strokeWidth="1.9" />
    <circle cx="44.5" cy="44" r="11" fill="#FFFFFF" stroke="#18293D" strokeWidth="2" />
    <path
      d="M40.2 41.2A5.8 5.8 0 0 1 50 42.5M48.8 46.8A5.8 5.8 0 0 1 39 45.5"
      stroke="#0E8A86"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path d="M48.2 39.2L50.5 42.8L46.5 43.3" stroke="#0E8A86" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40.8 48.8L38.5 45.2L42.5 44.7" stroke="#0E8A86" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RestoredServiceIcon: React.FC = () => (
  <svg viewBox="0 0 64 64" className="h-[54px] w-[54px] shrink-0" fill="none" aria-hidden="true">
    <rect x="8" y="10" width="38" height="11" rx="2.5" fill="#E6EEF7" stroke="#18293D" strokeWidth="2" />
    <rect x="8" y="25" width="38" height="11" rx="2.5" fill="#DCE6F4" stroke="#18293D" strokeWidth="2" />
    <rect x="8" y="40" width="29" height="11" rx="2.5" fill="#D5E1F2" stroke="#18293D" strokeWidth="2" />
    <circle cx="14.5" cy="15.5" r="1.8" fill="#18293D" />
    <circle cx="20.5" cy="15.5" r="1.8" fill="#7D3FA0" />
    <line x1="27" y1="15.5" x2="40" y2="15.5" stroke="#18293D" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14.5" cy="30.5" r="1.8" fill="#18293D" />
    <circle cx="20.5" cy="30.5" r="1.8" fill="#7D3FA0" />
    <line x1="27" y1="30.5" x2="40" y2="30.5" stroke="#18293D" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14.5" cy="45.5" r="1.8" fill="#18293D" />
    <line x1="21" y1="45.5" x2="31" y2="45.5" stroke="#18293D" strokeWidth="2" strokeLinecap="round" />
    <circle cx="45.5" cy="45.5" r="11" fill="#F3E8FF" stroke="#18293D" strokeWidth="2" />
    <path d="M40.5 45.5L44 49L50.8 41.8" stroke="#7D3FA0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BackupMiniIcon: React.FC<{ kind: 'full' | 'inc' | 'diff' | 'imm' }> = ({ kind }) => (
  <svg viewBox="0 0 46 42" className="h-[38px] w-[42px] shrink-0" fill="none" aria-hidden="true">
    <ellipse cx="18" cy="10" rx="10.5" ry="4.2" fill="#DCEAF7" stroke="#18293D" strokeWidth="1.75" />
    <path
      d="M7.5 10V27.5C7.5 29.8 12.2 31.8 18 31.8C23.8 31.8 28.5 29.8 28.5 27.5V10"
      fill="#F3F8FC"
      stroke="#18293D"
      strokeWidth="1.75"
    />
    <path d="M7.5 16.2C7.5 18.5 12.2 20.4 18 20.4C23.8 20.4 28.5 18.5 28.5 16.2" stroke="#18293D" strokeWidth="1.45" />
    <path d="M7.5 22.2C7.5 24.5 12.2 26.4 18 26.4C23.8 26.4 28.5 24.5 28.5 22.2" stroke="#18293D" strokeWidth="1.45" />
    {kind === 'full' && (
      <g>
        <ellipse cx="30" cy="21" rx="7.5" ry="3" fill="#6AA8DA" stroke="#18293D" strokeWidth="1.5" />
        <path
          d="M22.5 21V33.5C22.5 35.1 25.9 36.5 30 36.5C34.1 36.5 37.5 35.1 37.5 33.5V21"
          fill="#8CC0E8"
          stroke="#18293D"
          strokeWidth="1.5"
        />
        <path d="M22.5 26C22.5 27.6 25.9 29 30 29C34.1 29 37.5 27.6 37.5 26" stroke="#18293D" strokeWidth="1.3" />
        <path d="M22.5 30.2C22.5 31.8 25.9 33.1 30 33.1C34.1 33.1 37.5 31.8 37.5 30.2" stroke="#18293D" strokeWidth="1.3" />
      </g>
    )}
    {kind === 'inc' && (
      <g>
        <circle cx="31.5" cy="29.5" r="8" fill="#8CC0E8" stroke="#18293D" strokeWidth="1.6" />
        <path d="M31.5 25.6V33.4M27.6 29.5H35.4" stroke="#18293D" strokeWidth="2" strokeLinecap="round" />
      </g>
    )}
    {kind === 'diff' && (
      <g>
        <path d="M19 25V31.5H26.5M24.2 29L27 31.5L24.2 34" stroke="#18293D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="34" cy="22.5" rx="6.2" ry="2.5" fill="#6AA8DA" stroke="#18293D" strokeWidth="1.45" />
        <path
          d="M27.8 22.5V34C27.8 35.4 30.6 36.5 34 36.5C37.4 36.5 40.2 35.4 40.2 34V22.5"
          fill="#8CC0E8"
          stroke="#18293D"
          strokeWidth="1.45"
        />
        <path d="M27.8 28.2C27.8 29.6 30.6 30.7 34 30.7C37.4 30.7 40.2 29.6 40.2 28.2" stroke="#18293D" strokeWidth="1.2" />
      </g>
    )}
    {kind === 'imm' && (
      <g>
        <path
          d="M32 18.5L39.5 21.4V27.6C39.5 32.3 36.3 35.6 32 37.4C27.7 35.6 24.5 32.3 24.5 27.6V21.4L32 18.5Z"
          fill="#8CC0E8"
          stroke="#18293D"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <rect x="29.3" y="27.2" width="5.4" height="4.4" rx="1" fill="#FFFFFF" stroke="#18293D" strokeWidth="1.3" />
        <path d="M30.4 27.2V25.5A1.6 1.6 0 0 1 33.6 25.5V27.2" stroke="#18293D" strokeWidth="1.3" />
      </g>
    )}
  </svg>
);

const BcpDrpIcon: React.FC = () => (
  <svg viewBox="0 0 44 46" className="h-[40px] w-[38px] shrink-0" fill="none" aria-hidden="true">
    <rect x="7" y="4" width="30" height="38" rx="3.5" fill="#E6EEF7" stroke="#18293D" strokeWidth="1.8" />
    <path d="M12.5 14L14.3 15.8L17.5 12.2" stroke="#18293D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="21" y1="14.5" x2="31.5" y2="14.5" stroke="#18293D" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M12.5 23L14.3 24.8L17.5 21.2" stroke="#18293D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="21" y1="23.5" x2="31.5" y2="23.5" stroke="#18293D" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M12.5 32L14.3 33.8L17.5 30.2" stroke="#7D3FA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="21" y1="32.5" x2="31.5" y2="32.5" stroke="#7D3FA0" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const TabletopSimIcon: React.FC = () => (
  <svg viewBox="0 0 54 46" className="h-[40px] w-[46px] shrink-0" fill="none" aria-hidden="true">
    {/* Dual interlocking gears above team */}
    <circle cx="21" cy="13.5" r="5" fill="#CBDDF2" stroke="#18293D" strokeWidth="1.6" />
    <circle cx="21" cy="13.5" r="2" fill="#FFFFFF" stroke="#18293D" strokeWidth="1.3" />
    <path d="M21 6.5V8.3M21 18.7V20.5M14 13.5H15.8M26.2 13.5H28M16 8.5L17.3 9.8M24.7 17.2L26 18.5M26 8.5L24.7 9.8M17.3 17.2L16 18.5" stroke="#18293D" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="33.5" cy="11" r="4.2" fill="#E9D5FF" stroke="#18293D" strokeWidth="1.6" />
    <circle cx="33.5" cy="11" r="1.6" fill="#FFFFFF" stroke="#18293D" strokeWidth="1.2" />
    <path d="M33.5 5.2V6.7M33.5 15.3V16.8M27.7 11H29.2M37.8 11H39.3" stroke="#18293D" strokeWidth="1.4" strokeLinecap="round" />
    {/* Three team silhouettes */}
    <circle cx="14" cy="27.5" r="3.4" fill="#E6EEF7" stroke="#18293D" strokeWidth="1.6" />
    <path d="M7.5 39C7.5 35.3 10.4 33 14 33C17.6 33 20.5 35.3 20.5 39" fill="#E6EEF7" stroke="#18293D" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="40" cy="27.5" r="3.4" fill="#E6EEF7" stroke="#18293D" strokeWidth="1.6" />
    <path d="M33.5 39C33.5 35.3 36.4 33 40 33C43.6 33 46.5 35.3 46.5 39" fill="#E6EEF7" stroke="#18293D" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="27" cy="25.5" r="4" fill="#F3E8FF" stroke="#18293D" strokeWidth="1.7" />
    <path d="M19.5 40C19.5 35.5 22.8 32.5 27 32.5C31.2 32.5 34.5 35.5 34.5 40" fill="#F3E8FF" stroke="#18293D" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const SiteReadinessHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M13.5 4C8.8 4 5 7.8 5 12.5C5 18.6 13.5 28 13.5 28C13.5 28 22 18.6 22 12.5C22 7.8 18.2 4 13.5 4Z"
      fill="#DBEAFE"
      stroke="#1E5AA8"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="13.5" cy="12.5" r="3.2" fill="#FFFFFF" stroke="#1E5AA8" strokeWidth="1.8" />
    <rect x="19" y="16" width="11" height="13" rx="2" fill="#FFFFFF" stroke="#1E5AA8" strokeWidth="1.7" />
    <line x1="21.5" y1="20" x2="27.5" y2="20" stroke="#1E5AA8" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="21.5" y1="24" x2="27.5" y2="24" stroke="#1E5AA8" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const PowerHandoffHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 34 34" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
    <circle cx="17" cy="17" r="12.5" fill="#FFF1E2" stroke="#D4671D" strokeWidth="2" />
    <path
      d="M18.6 7.5L11.5 18.2H16.6L15.4 26.5L22.5 15.8H17.4L18.6 7.5Z"
      fill="#F59E0B"
      stroke="#B45309"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const SiteBuildingIcon: React.FC<{ tier: 'cold' | 'warm' | 'hot' }> = ({ tier }) => {
  if (tier === 'cold') {
    return (
      <svg viewBox="0 0 112 76" className="h-[68px] w-[104px] shrink-0" fill="none" aria-hidden="true">
        <line x1="6" y1="68" x2="106" y2="68" stroke="#18293D" strokeWidth="2.1" strokeLinecap="round" />
        <rect x="11" y="54" width="14" height="14" rx="1.5" fill="#99BCE0" />
        <path
          d="M32 68V34L55 21L78 34V68Z"
          fill="#F4F8FC"
          stroke="#18293D"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect x="41" y="42" width="28" height="26" fill="#FFFFFF" stroke="#18293D" strokeWidth="1.6" />
        <rect x="85" y="38" width="14" height="30" rx="1.5" fill="#7CA7D6" />
      </svg>
    );
  }
  if (tier === 'warm') {
    return (
      <svg viewBox="0 0 112 76" className="h-[68px] w-[104px] shrink-0" fill="none" aria-hidden="true">
        <line x1="6" y1="68" x2="106" y2="68" stroke="#18293D" strokeWidth="2.1" strokeLinecap="round" />
        <rect x="10" y="40" width="14" height="28" rx="1.5" fill="#5D92CC" />
        <path
          d="M30 68V30L55 16L80 30V68Z"
          fill="#EBF3FB"
          stroke="#18293D"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect x="40" y="34" width="30" height="34" rx="1.5" fill="#FFFFFF" stroke="#18293D" strokeWidth="1.7" />
        <rect x="44" y="39" width="22" height="6.5" rx="1.2" fill="#BFDBFE" stroke="#18293D" strokeWidth="1.3" />
        <rect x="44" y="48.5" width="22" height="6.5" rx="1.2" fill="#BFDBFE" stroke="#18293D" strokeWidth="1.3" />
        <rect x="44" y="58" width="22" height="6.5" rx="1.2" fill="#93C5FD" stroke="#18293D" strokeWidth="1.3" />
        <circle cx="48" cy="42.2" r="1.2" fill="#18293D" />
        <circle cx="48" cy="51.7" r="1.2" fill="#18293D" />
        <circle cx="48" cy="61.2" r="1.2" fill="#18293D" />
        <rect x="86" y="26" width="14" height="42" rx="1.5" fill="#467EC2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 118 76" className="h-[68px] w-[110px] shrink-0" fill="none" aria-hidden="true">
      <line x1="4" y1="68" x2="114" y2="68" stroke="#18293D" strokeWidth="2.1" strokeLinecap="round" />
      <rect x="8" y="25" width="15" height="43" rx="1.5" fill="#2E6BC0" />
      {/* Left synced rack */}
      <rect x="29" y="26" width="24" height="42" rx="2.5" fill="#EBF3FB" stroke="#18293D" strokeWidth="2" />
      <rect x="33" y="31" width="16" height="6" rx="1" fill="#BFDBFE" stroke="#18293D" strokeWidth="1.3" />
      <rect x="33" y="40" width="16" height="6" rx="1" fill="#BFDBFE" stroke="#18293D" strokeWidth="1.3" />
      <rect x="33" y="49" width="16" height="6" rx="1" fill="#93C5FD" stroke="#18293D" strokeWidth="1.3" />
      <rect x="33" y="58" width="16" height="5.5" rx="1" fill="#93C5FD" stroke="#18293D" strokeWidth="1.3" />
      {/* Right synced rack */}
      <rect x="61" y="26" width="24" height="42" rx="2.5" fill="#DBEAFE" stroke="#18293D" strokeWidth="2" />
      <rect x="65" y="31" width="16" height="6" rx="1" fill="#93C5FD" stroke="#18293D" strokeWidth="1.3" />
      <rect x="65" y="40" width="16" height="6" rx="1" fill="#93C5FD" stroke="#18293D" strokeWidth="1.3" />
      <rect x="65" y="49" width="16" height="6" rx="1" fill="#60A5FA" stroke="#18293D" strokeWidth="1.3" />
      <rect x="65" y="58" width="16" height="5.5" rx="1" fill="#60A5FA" stroke="#18293D" strokeWidth="1.3" />
      {/* Top replication arc */}
      <path d="M41 22V14H73V21M69 17.5L73 21.5L77 17.5" stroke="#18293D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Central circular sync emblem */}
      <circle cx="57" cy="48" r="10.5" fill="#FFFFFF" stroke="#18293D" strokeWidth="2" />
      <path d="M52.8 46A4.8 4.8 0 0 1 61.5 46.8M61.2 50A4.8 4.8 0 0 1 52.5 49.2" stroke="#1D54A6" strokeWidth="2" strokeLinecap="round" />
      <path d="M60.2 44L62 47.2L58.6 47.4" stroke="#1D54A6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M53.8 52L52 48.8L55.4 48.6" stroke="#1D54A6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="92" y="8" width="16" height="60" rx="1.5" fill="#1D54A6" />
    </svg>
  );
};

const GridTowerIcon: React.FC = () => (
  <svg viewBox="0 0 68 68" className="h-[62px] w-[62px] shrink-0" fill="none" aria-hidden="true">
    <line x1="12" y1="62" x2="56" y2="62" stroke="#18293D" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M34 8L22 62M34 8L46 62M15 21H53M18 33H50M23 47H45"
      stroke="#18293D"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M27 21L41 33M41 21L27 33M25 33L43 47M43 33L25 47M24 47L45 61M44 47L23 61"
      stroke="#18293D"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path d="M15 21L27 14M53 21L41 14M18 33L26 26M50 33L42 26" stroke="#18293D" strokeWidth="1.75" strokeLinecap="round" />
    <line x1="15" y1="21" x2="15" y2="25.5" stroke="#D4671D" strokeWidth="2.4" strokeLinecap="round" />
    <line x1="53" y1="21" x2="53" y2="25.5" stroke="#D4671D" strokeWidth="2.4" strokeLinecap="round" />
    <line x1="18" y1="33" x2="18" y2="37" stroke="#D4671D" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="50" y1="33" x2="50" y2="37" stroke="#D4671D" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const UpsBatteryIcon: React.FC = () => (
  <svg viewBox="0 0 76 60" className="h-[58px] w-[72px] shrink-0" fill="none" aria-hidden="true">
    <rect x="16" y="7" width="11" height="7" rx="1.8" fill="#E77328" stroke="#18293D" strokeWidth="2" />
    <rect x="49" y="7" width="11" height="7" rx="1.8" fill="#5D82A8" stroke="#18293D" strokeWidth="2" />
    <rect x="8" y="14" width="60" height="7" rx="2" fill="#CBD5E1" stroke="#18293D" strokeWidth="2" />
    <rect x="10" y="21" width="56" height="31" rx="3.5" fill="#DCE6F2" stroke="#18293D" strokeWidth="2.1" />
    <path d="M17.5 36.5H25.5M21.5 32.5V40.5" stroke="#18293D" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M51 36.5H59" stroke="#18293D" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M40.5 25.5L32.8 37.2H38.2L35.8 47.5L44.2 34.8H38.6L40.5 25.5Z"
      fill="#F59E0B"
      stroke="#B45309"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const FuelGenIcon: React.FC = () => (
  <svg viewBox="0 0 78 60" className="h-[58px] w-[74px] shrink-0" fill="none" aria-hidden="true">
    {/* Top exhaust pipe & handle */}
    <path d="M47 13V8.5H55V13" stroke="#18293D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="20" y="10" width="18" height="6" rx="1.8" fill="#94A3B8" stroke="#18293D" strokeWidth="1.9" />
    {/* Main generator housing */}
    <rect x="11" y="16" width="56" height="33" rx="4" fill="#F59E56" stroke="#18293D" strokeWidth="2.1" />
    {/* Left air-intake louver panel */}
    <rect x="16" y="22" width="16" height="21" rx="2" fill="#FED7AA" stroke="#18293D" strokeWidth="1.6" />
    <line x1="19" y1="27" x2="29" y2="27" stroke="#18293D" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="19" y1="32" x2="29" y2="32" stroke="#18293D" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="19" y1="37" x2="29" y2="37" stroke="#18293D" strokeWidth="1.8" strokeLinecap="round" />
    {/* Right control panel with power emblem */}
    <rect x="37" y="22" width="24" height="21" rx="2" fill="#FFF7ED" stroke="#18293D" strokeWidth="1.6" />
    <path
      d="M50 25.5L45.2 33H48.6L47.2 39.5L53 31.5H49.4L50 25.5Z"
      fill="#EA580C"
      stroke="#9A3412"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Skid base & rubber feet */}
    <rect x="8" y="49" width="62" height="4" rx="1.5" fill="#475569" stroke="#18293D" strokeWidth="1.6" />
    <rect x="16" y="53" width="9" height="4" rx="1" fill="#18293D" />
    <rect x="53" y="53" width="9" height="4" rx="1" fill="#18293D" />
  </svg>
);

const DualPsuChipIcon: React.FC = () => (
  <svg viewBox="0 0 28 22" className="h-5 w-6 shrink-0" fill="none" aria-hidden="true">
    <rect x="1.5" y="2" width="25" height="18" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
    <circle cx="9" cy="11" r="4.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.3" />
    <circle cx="9" cy="11" r="1.4" fill="#475569" />
    <rect x="16.5" y="6" width="6.5" height="4" rx="0.8" fill="#CBD5E1" stroke="#475569" strokeWidth="1.1" />
    <rect x="16.5" y="12" width="6.5" height="4" rx="0.8" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.1" />
  </svg>
);

const PlatformDiversityChipIcon: React.FC = () => (
  <svg viewBox="0 0 28 24" className="h-5 w-6 shrink-0" fill="none" aria-hidden="true">
    <rect x="2" y="3" width="12" height="9" rx="1.5" fill="#DBEAFE" stroke="#334155" strokeWidth="1.5" />
    <line x1="6" y1="14.5" x2="10" y2="14.5" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="16" y="3" width="10" height="8" rx="1.5" fill="#E2E8F0" stroke="#334155" strokeWidth="1.4" />
    <line x1="14.5" y1="12.5" x2="27" y2="12.5" stroke="#334155" strokeWidth="1.4" strokeLinecap="round" />
    <rect x="17.5" y="14.5" width="7" height="7.5" rx="1.4" fill="#EFF6FF" stroke="#334155" strokeWidth="1.4" />
    <circle cx="21" cy="19.8" r="0.8" fill="#334155" />
  </svg>
);

const CapacityChipIcon: React.FC = () => (
  <svg viewBox="0 0 26 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
    <path d="M4 18A9 9 0 0 1 22 18" stroke="#1E5AA8" strokeWidth="2" strokeLinecap="round" />
    <line x1="13" y1="18" x2="18.2" y2="11.5" stroke="#0E8A86" strokeWidth="2" strokeLinecap="round" />
    <circle cx="13" cy="18" r="2.2" fill="#1E5AA8" />
  </svg>
);

const ClusterChipIcon: React.FC = () => (
  <svg viewBox="0 0 26 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
    <rect x="2" y="4" width="8.5" height="7" rx="1.5" fill="#DBEAFE" stroke="#1E5AA8" strokeWidth="1.5" />
    <rect x="15.5" y="4" width="8.5" height="7" rx="1.5" fill="#DBEAFE" stroke="#1E5AA8" strokeWidth="1.5" />
    <rect x="8" y="14.5" width="10" height="6" rx="1.5" fill="#E0F2FE" stroke="#1E5AA8" strokeWidth="1.5" />
    <path d="M10.5 7.5H15.5M6.2 11V17.5H8M19.8 11V17.5H18" stroke="#1E5AA8" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/* Helper to build crisp flat polygon arrow shaft + head points */
function buildHorizontalArrow(seg: ArrowSegment, headLen: number, headHalfH: number) {
  const dir = seg.x2 >= seg.x1 ? 1 : -1;
  const shaftEndX = seg.x2 - dir * (headLen - 1.5);
  const headBaseX = seg.x2 - dir * headLen;
  const polygonPoints = `${seg.x2},${seg.y2} ${headBaseX},${seg.y2 - headHalfH} ${headBaseX},${seg.y2 + headHalfH}`;
  const pathD = `M ${seg.x1} ${seg.y1} L ${shaftEndX} ${seg.y2}`;
  const motionD = `M ${seg.x1} ${seg.y1} L ${seg.x2 - dir * 5} ${seg.y2}`;
  return { shaftEndX, polygonPoints, pathD, motionD };
}

export const Objective34VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  // Top timeline DOM-measured refs
  const topCardRef = useRef<HTMLElement>(null);
  const lastBackupIconRef = useRef<HTMLDivElement>(null);
  const disasterIconRef = useRef<HTMLDivElement>(null);
  const restoredIconRef = useRef<HTMLDivElement>(null);
  const rpoRailRef = useRef<HTMLDivElement>(null);
  const rtoRailRef = useRef<HTMLDivElement>(null);

  // Bottom-left Site Readiness DOM-measured refs
  const siteCardRef = useRef<HTMLElement>(null);
  const coldIconRef = useRef<HTMLDivElement>(null);
  const warmIconRef = useRef<HTMLDivElement>(null);
  const hotIconRef = useRef<HTMLDivElement>(null);

  // Bottom-right Power Continuity DOM-measured refs
  const powerCardRef = useRef<HTMLElement>(null);
  const gridIconRef = useRef<HTMLDivElement>(null);
  const upsIconRef = useRef<HTMLDivElement>(null);
  const genIconRef = useRef<HTMLDivElement>(null);

  const [topGeom, setTopGeom] = useState<TopTimelineGeom>({
    width: 0,
    height: 0,
    rpo: null,
    rto: null,
  });

  const [siteGeom, setSiteGeom] = useState<PairArrowGeom>({
    width: 0,
    height: 0,
    first: null,
    second: null,
  });

  const [powerGeom, setPowerGeom] = useState<PairArrowGeom>({
    width: 0,
    height: 0,
    first: null,
    second: null,
  });

  const recomputeConnectors = useCallback(() => {
    const relTo = (container: HTMLElement | null, el: HTMLElement | null) => {
      if (!container || !el) return null;
      const c = container.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (c.width === 0 || r.width === 0) return null;
      return {
        left: r.left - c.left,
        right: r.right - c.left,
        top: r.top - c.top,
        bottom: r.bottom - c.top,
        cy: r.top - c.top + r.height / 2,
        w: r.width,
        h: r.height,
        cw: c.width,
        ch: c.height,
      };
    };

    // 1. Top Timeline Connectors (desktop >= 1024px)
    if (window.innerWidth >= 1024 && topCardRef.current) {
      const lb = relTo(topCardRef.current, lastBackupIconRef.current);
      const dis = relTo(topCardRef.current, disasterIconRef.current);
      const rs = relTo(topCardRef.current, restoredIconRef.current);
      const rpoR = relTo(topCardRef.current, rpoRailRef.current);
      const rtoR = relTo(topCardRef.current, rtoRailRef.current);

      if (lb && dis && rs && rpoR && rtoR) {
        const y = Math.round((rpoR.cy + rtoR.cy) / 2);
        const rpoStartX = Math.round(dis.left - 8);
        const rpoEndX = Math.round(lb.right + 14);
        const rtoStartX = Math.round(dis.right + 8);
        const rtoEndX = Math.round(rs.left - 14);

        setTopGeom({
          width: Math.round(lb.cw),
          height: Math.round(lb.ch),
          rpo: rpoStartX - rpoEndX > 48 ? { x1: rpoStartX, y1: y, x2: rpoEndX, y2: y } : null,
          rto: rtoEndX - rtoStartX > 48 ? { x1: rtoStartX, y1: y, x2: rtoEndX, y2: y } : null,
        });
      }
    } else {
      setTopGeom({ width: 0, height: 0, rpo: null, rto: null });
    }

    // 2. Site Readiness Ascending Arrows (sm >= 640px)
    if (window.innerWidth >= 640 && siteCardRef.current) {
      const cold = relTo(siteCardRef.current, coldIconRef.current);
      const warm = relTo(siteCardRef.current, warmIconRef.current);
      const hot = relTo(siteCardRef.current, hotIconRef.current);

      if (cold && warm && hot) {
        const y = Math.round((cold.cy + warm.cy + hot.cy) / 3 + 4);
        const s1x1 = Math.round(cold.right + 8);
        const s1x2 = Math.round(warm.left - 8);
        const s2x1 = Math.round(warm.right + 8);
        const s2x2 = Math.round(hot.left - 8);

        setSiteGeom({
          width: Math.round(cold.cw),
          height: Math.round(cold.ch),
          first: s1x2 - s1x1 > 22 ? { x1: s1x1, y1: y, x2: s1x2, y2: y } : null,
          second: s2x2 - s2x1 > 22 ? { x1: s2x1, y1: y, x2: s2x2, y2: y } : null,
        });
      }
    } else {
      setSiteGeom({ width: 0, height: 0, first: null, second: null });
    }

    // 3. Power Continuity Handoff Arrows (sm >= 640px)
    if (window.innerWidth >= 640 && powerCardRef.current) {
      const grid = relTo(powerCardRef.current, gridIconRef.current);
      const ups = relTo(powerCardRef.current, upsIconRef.current);
      const gen = relTo(powerCardRef.current, genIconRef.current);

      if (grid && ups && gen) {
        const y = Math.round((grid.cy + ups.cy + gen.cy) / 3);
        const p1x1 = Math.round(grid.right + 10);
        const p1x2 = Math.round(ups.left - 10);
        const p2x1 = Math.round(ups.right + 10);
        const p2x2 = Math.round(gen.left - 10);

        setPowerGeom({
          width: Math.round(grid.cw),
          height: Math.round(grid.ch),
          first: p1x2 - p1x1 > 24 ? { x1: p1x1, y1: y, x2: p1x2, y2: y } : null,
          second: p2x2 - p2x1 > 24 ? { x1: p2x1, y1: y, x2: p2x2, y2: y } : null,
        });
      }
    } else {
      setPowerGeom({ width: 0, height: 0, first: null, second: null });
    }
  }, []);

  useLayoutEffect(() => {
    recomputeConnectors();
    const ro = new ResizeObserver(() => recomputeConnectors());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeConnectors);
    const t = setTimeout(recomputeConnectors, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeConnectors);
      clearTimeout(t);
    };
  }, [recomputeConnectors]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeConnectors());
  }, [recomputeConnectors]);

  // GSAP MotionPath animations — strict zero-(0,0)-orb safety protocol
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const animateOrbs = (
        pathId: string,
        orbSelector: string,
        duration: number,
        offsets: number[],
      ) => {
        const root = stageRef.current;
        if (!root) return;
        const pathEl = root.querySelector<SVGPathElement>(`#${pathId}`);
        const orbs = root.querySelectorAll<SVGCircleElement>(orbSelector);
        if (!pathEl || orbs.length === 0) return;

        const d = pathEl.getAttribute('d');
        const box = pathEl.getBoundingClientRect();
        if (!d || d.trim() === '' || (box.width === 0 && box.height === 0)) return;

        orbs.forEach((orb, idx) => {
          const tween = gsap.to(orb, {
            duration,
            repeat: -1,
            ease: 'none',
            motionPath: {
              path: pathEl,
              align: pathEl,
              alignOrigin: [0.5, 0.5],
            },
          });
          tween.progress(offsets[idx % offsets.length]);
          gsap.set(orb, { opacity: 1 });
        });
      };

      // RPO Teal orbs radiating LEFT from Disaster Event → Last Backup
      animateOrbs('o34-rpo-path', '.o34-rpo-orb', 2.2, [0.05, 0.55]);
      // RTO Purple orbs radiating RIGHT from Disaster Event → Restored Service
      animateOrbs('o34-rto-path', '.o34-rto-orb', 2.2, [0.15, 0.65]);

      // Site Readiness ascending blue orbs
      animateOrbs('o34-site-1', '.o34-site-orb-1', 1.45, [0.1]);
      animateOrbs('o34-site-2', '.o34-site-orb-2', 1.45, [0.55]);

      // Power Continuity orange handoff orbs (Utility Grid → UPS → Generator)
      animateOrbs('o34-pwr-1', '.o34-pwr-orb-1', 1.35, [0.08]);
      animateOrbs('o34-pwr-2', '.o34-pwr-orb-2', 1.35, [0.58]);

      // Subtle breathing crimson halo behind Disaster Event shield
      gsap.to('.o34-disaster-halo', {
        scale: 1.1,
        opacity: 0.48,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'center',
      });
    },
    {
      scope: stageRef,
      dependencies: [animationsEnabled, topGeom, siteGeom, powerGeom],
      revertOnUpdate: true,
    },
  );

  const renderBadges = (conceptId: string, trapText = 'TRAP', forceTrap = false) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    if (!mastered && !(showExamTraps && (concept.isExamTrap || forceTrap))) {
      return null;
    }
    return (
      <div className="flex items-center gap-1">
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
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9.5px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white whitespace-nowrap"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
            <span>{trapText}</span>
          </span>
        )}
      </div>
    );
  };

  const rpoArrow = topGeom.rpo ? buildHorizontalArrow(topGeom.rpo, 21, 13.5) : null;
  const rtoArrow = topGeom.rto ? buildHorizontalArrow(topGeom.rto, 21, 13.5) : null;
  const siteArrow1 = siteGeom.first ? buildHorizontalArrow(siteGeom.first, 13, 8.5) : null;
  const siteArrow2 = siteGeom.second ? buildHorizontalArrow(siteGeom.second, 13, 8.5) : null;
  const pwrArrow1 = powerGeom.first ? buildHorizontalArrow(powerGeom.first, 14, 9) : null;
  const pwrArrow2 = powerGeom.second ? buildHorizontalArrow(powerGeom.second, 14, 9) : null;

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-2 pb-16 space-y-4"
    >
      {/* ====================================================================
          TOP FULL-WIDTH STUDIO TIMELINE CARD — RPO ← DISASTER EVENT → RTO
         ==================================================================== */}
      <section
        ref={topCardRef}
        className="relative rounded-[18px] border border-slate-200/95 bg-white/95 backdrop-blur-xs shadow-[0_12px_34px_rgba(15,23,42,0.08)] px-4 sm:px-7 py-5"
      >
        {/* DOM-Measured Desktop SVG Connector Overlay for Bold RPO & RTO Arrows */}
        {topGeom.width > 0 && (rpoArrow || rtoArrow) && (
          <svg
            width={topGeom.width}
            height={topGeom.height}
            viewBox={`0 0 ${topGeom.width} ${topGeom.height}`}
            className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {topGeom.rpo && (
                <linearGradient
                  id="o34RpoBarGrad"
                  gradientUnits="userSpaceOnUse"
                  x1={topGeom.rpo.x1}
                  y1={topGeom.rpo.y1}
                  x2={topGeom.rpo.x2}
                  y2={topGeom.rpo.y2}
                >
                  <stop offset="0%" stopColor="#1E64B5" />
                  <stop offset="55%" stopColor="#14799C" />
                  <stop offset="100%" stopColor="#0E8A86" />
                </linearGradient>
              )}
              {topGeom.rto && (
                <linearGradient
                  id="o34RtoBarGrad"
                  gradientUnits="userSpaceOnUse"
                  x1={topGeom.rto.x1}
                  y1={topGeom.rto.y1}
                  x2={topGeom.rto.x2}
                  y2={topGeom.rto.y2}
                >
                  <stop offset="0%" stopColor="#0E8A86" />
                  <stop offset="48%" stopColor="#4665A4" />
                  <stop offset="100%" stopColor="#7D3FA0" />
                </linearGradient>
              )}
              <filter id="o34OrbGlow" x="-90%" y="-90%" width="280%" height="280%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* RPO Bold Teal-Blue Left Arrow + Animated Glowing Orbs */}
            {rpoArrow && (
              <g>
                <path
                  d={rpoArrow.pathD}
                  stroke="rgba(14, 138, 134, 0.16)"
                  strokeWidth="17"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={rpoArrow.pathD}
                  stroke="url(#o34RpoBarGrad)"
                  strokeWidth="11"
                  strokeLinecap="butt"
                  fill="none"
                />
                <polygon points={rpoArrow.polygonPoints} fill="#0E8A86" />
                <path
                  id="o34-rpo-path"
                  d={rpoArrow.motionD}
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="2"
                  strokeDasharray="7 11"
                  fill="none"
                />
                {animationsEnabled && (
                  <>
                    <circle
                      className="o34-rpo-orb"
                      opacity={0}
                      r="5"
                      fill="#5EEAD4"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      filter="url(#o34OrbGlow)"
                    />
                    <circle
                      className="o34-rpo-orb"
                      opacity={0}
                      r="4.2"
                      fill="#99F6E4"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      filter="url(#o34OrbGlow)"
                    />
                  </>
                )}
              </g>
            )}

            {/* RTO Bold Teal-to-Purple Right Arrow + Animated Glowing Orbs */}
            {rtoArrow && (
              <g>
                <path
                  d={rtoArrow.pathD}
                  stroke="rgba(125, 63, 160, 0.16)"
                  strokeWidth="17"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={rtoArrow.pathD}
                  stroke="url(#o34RtoBarGrad)"
                  strokeWidth="11"
                  strokeLinecap="butt"
                  fill="none"
                />
                <polygon points={rtoArrow.polygonPoints} fill="#7D3FA0" />
                <path
                  id="o34-rto-path"
                  d={rtoArrow.motionD}
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="2"
                  strokeDasharray="7 11"
                  fill="none"
                />
                {animationsEnabled && (
                  <>
                    <circle
                      className="o34-rto-orb"
                      opacity={0}
                      r="5"
                      fill="#E9D5FF"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      filter="url(#o34OrbGlow)"
                    />
                    <circle
                      className="o34-rto-orb"
                      opacity={0}
                      r="4.2"
                      fill="#D8B4FE"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      filter="url(#o34OrbGlow)"
                    />
                  </>
                )}
              </g>
            )}
          </svg>
        )}

        {/* 5-Column Spatial Layout Matching 3.4-Resilience-and-Recovery.jpg */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-[106px_1fr_134px_1fr_106px] items-center gap-4 lg:gap-2">
          {/* COL 1: LAST BACKUP ENDPOINT */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectConcept(byId('34-backups-snapshots'), 0)}
            className="group flex flex-col items-center text-center rounded-xl px-2 py-2 hover:bg-teal-50/70 transition cursor-pointer focus:outline-none"
            title="Inspect Encrypted On-Site, Off-Site, Cloud Backups & Journaling"
          >
            <div ref={lastBackupIconRef} className="flex items-center justify-center">
              <LastBackupIcon />
            </div>
            <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] leading-[1.18] group-hover:text-[#0E8A86] transition-colors">
              Last
              <br />
              Backup
            </div>
            <div className="mt-1 text-[9.5px] font-semibold text-[#0E8A86]">
              3-2-1 · Encrypted
            </div>
          </motion.button>

          {/* COL 2: LEFT BRANCH — RPO (TEAL) + 4 BACKUP STRATEGY TILES */}
          <div className="flex flex-col items-center">
            {/* RPO Heading + Status Badges */}
            <div className="relative w-full flex flex-col items-center text-center mb-1">
              <div className="absolute right-0 -top-1">
                {renderBadges('34-backups-snapshots')}
              </div>
              <div className="text-[24px] font-black tracking-[0.02em] text-[#1A5FA8] leading-none">
                <span className="text-[#0E8A86] mr-1">←</span>RPO
              </div>
              <div className="text-[12.5px] font-semibold text-[#1E293B] mt-1">
                (Max Acceptable Data Loss)
              </div>
            </div>

            {/* Measured Arrow Corridor (Desktop uses DOM overlay; mobile renders crisp inline bar) */}
            <div ref={rpoRailRef} className="w-full h-[34px] flex items-center justify-center my-0.5">
              <svg
                viewBox="0 0 320 26"
                className="lg:hidden w-full h-6 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="o34RpoMob" gradientUnits="userSpaceOnUse" x1="312" y1="13" x2="20" y2="13">
                    <stop offset="0%" stopColor="#1E64B5" />
                    <stop offset="100%" stopColor="#0E8A86" />
                  </linearGradient>
                </defs>
                <line x1="312" y1="13" x2="20" y2="13" stroke="url(#o34RpoMob)" strokeWidth="9" />
                <polygon points="4,13 24,2 24,24" fill="#0E8A86" />
              </svg>
            </div>

            {/* 4 Backup Strategy Nodes directly beneath RPO arrow */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-1">
              {[
                { label: 'Full', sub: 'Complete Set', kind: 'full' as const, step: 0 },
                { label: 'Incremental', sub: 'Delta Chain', kind: 'inc' as const, step: 1 },
                { label: 'Differential', sub: 'Since Full', kind: 'diff' as const, step: 1 },
                { label: 'Immutable Backup', sub: '3-2-1 WORM', kind: 'imm' as const, step: 2 },
              ].map((item) => (
                <motion.button
                  key={item.label}
                  type="button"
                  whileHover={{ y: -2.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectConcept(byId('34-backups-snapshots'), item.step)}
                  className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-teal-200/90 hover:bg-teal-50/55 px-1.5 py-2 transition-all cursor-pointer"
                >
                  <BackupMiniIcon kind={item.kind} />
                  <div className="mt-1.5 text-[12px] font-bold text-[#111C2D] group-hover:text-[#0E8A86] leading-tight transition-colors">
                    {item.label}
                  </div>
                  <div className="text-[9.5px] font-semibold text-[#64748B] leading-tight mt-0.5">
                    {item.sub}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* COL 3: CENTERPIECE — DISASTER EVENT STUDIO SHIELD */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectConcept(byId('34-coop-testing'), 3)}
            className="group relative mx-auto flex flex-col items-center justify-center px-1 py-1 cursor-pointer focus:outline-none"
            title="Click to inspect RPO vs. RTO Timeline & Disaster Recovery"
          >
            <div ref={disasterIconRef} className="relative flex items-center justify-center">
              <div className="o34-disaster-halo absolute inset-2 rounded-full bg-red-300/45 blur-md pointer-events-none" />
              <img
                src="/assets/hero-34-disaster-shield.png"
                alt="Disaster Event Shield"
                onLoad={recomputeConnectors}
                className="relative z-10 w-[104px] h-[118px] object-contain drop-shadow-[0_10px_18px_rgba(200,16,46,0.22)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="mt-1.5 text-center text-[13px] font-black uppercase tracking-[0.05em] text-[#C8102E] leading-[1.15]">
              DISASTER
              <br />
              EVENT
            </div>
          </motion.button>

          {/* COL 4: RIGHT BRANCH — RTO (PURPLE) + 2 CONTINUITY / TESTING NODES */}
          <div className="flex flex-col items-center">
            {/* RTO Heading + Status Badges */}
            <div className="relative w-full flex flex-col items-center text-center mb-1">
              <div className="absolute right-0 -top-1">
                {renderBadges('34-coop-testing')}
              </div>
              <div className="text-[24px] font-black tracking-[0.02em] text-[#7D3FA0] leading-none">
                RTO<span className="ml-1">→</span>
              </div>
              <div className="text-[12.5px] font-semibold text-[#1E293B] mt-1">
                (Max Acceptable Downtime)
              </div>
            </div>

            {/* Measured Arrow Corridor (Desktop uses DOM overlay; mobile renders crisp inline bar) */}
            <div ref={rtoRailRef} className="w-full h-[34px] flex items-center justify-center my-0.5">
              <svg
                viewBox="0 0 320 26"
                className="lg:hidden w-full h-6 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="o34RtoMob" gradientUnits="userSpaceOnUse" x1="8" y1="13" x2="300" y2="13">
                    <stop offset="0%" stopColor="#0E8A86" />
                    <stop offset="100%" stopColor="#7D3FA0" />
                  </linearGradient>
                </defs>
                <line x1="8" y1="13" x2="300" y2="13" stroke="url(#o34RtoMob)" strokeWidth="9" />
                <polygon points="316,13 296,2 296,24" fill="#7D3FA0" />
              </svg>
            </div>

            {/* 2 Recovery Execution Nodes centered under RTO arrow */}
            <div className="w-full max-w-[360px] grid grid-cols-2 gap-3 mt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('34-coop-testing'), 0)}
                className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-purple-200/90 hover:bg-purple-50/55 px-2 py-2 transition-all cursor-pointer"
              >
                <BcpDrpIcon />
                <div className="mt-1.5 text-[12px] font-bold text-[#111C2D] group-hover:text-[#7D3FA0] leading-tight transition-colors">
                  BCP / DRP · COOP
                </div>
                <div className="text-[9.5px] font-semibold text-[#64748B] leading-tight mt-0.5">
                  Manual Fallback Plans
                </div>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('34-coop-testing'), 1)}
                className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-purple-200/90 hover:bg-purple-50/55 px-2 py-2 transition-all cursor-pointer"
              >
                <TabletopSimIcon />
                <div className="mt-1.5 text-[12px] font-bold text-[#111C2D] group-hover:text-[#7D3FA0] leading-tight transition-colors">
                  Tabletop / Simulation Testing
                </div>
                <div className="text-[9.5px] font-semibold text-[#64748B] leading-tight mt-0.5">
                  Failover · Parallel Tests
                </div>
              </motion.button>
            </div>
          </div>

          {/* COL 5: RESTORED SERVICE ENDPOINT */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectConcept(byId('34-coop-testing'), 2)}
            className="group flex flex-col items-center text-center rounded-xl px-2 py-2 hover:bg-purple-50/70 transition cursor-pointer focus:outline-none"
            title="Inspect Failover Testing & Parallel Recovery Verification"
          >
            <div ref={restoredIconRef} className="flex items-center justify-center">
              <RestoredServiceIcon />
            </div>
            <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] leading-[1.18] group-hover:text-[#7D3FA0] transition-colors">
              Restored
              <br />
              Service
            </div>
            <div className="mt-1 text-[9.5px] font-semibold text-[#7D3FA0]">
              Verified Cutover
            </div>
          </motion.button>
        </div>
      </section>

      {/* ====================================================================
          BOTTOM 50/50 SPLIT — SITE READINESS (BLUE) & POWER CONTINUITY (ORANGE)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* BOTTOM-LEFT STUDIO CARD: SITE READINESS */}
        <section
          ref={siteCardRef}
          className="relative rounded-[18px] border border-slate-200/95 bg-white/95 backdrop-blur-xs shadow-[0_12px_34px_rgba(15,23,42,0.08)] px-5 py-4 flex flex-col justify-between gap-3"
        >
          {/* DOM-Measured Ascending Blue Arrows Overlay */}
          {siteGeom.width > 0 && (siteArrow1 || siteArrow2) && (
            <svg
              width={siteGeom.width}
              height={siteGeom.height}
              viewBox={`0 0 ${siteGeom.width} ${siteGeom.height}`}
              className="hidden sm:block absolute inset-0 pointer-events-none z-10 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="o34BlueGlow" x="-90%" y="-90%" width="280%" height="280%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {siteArrow1 && (
                <g>
                  <path d={siteArrow1.pathD} stroke="#7AA7D8" strokeWidth="6" fill="none" />
                  <polygon points={siteArrow1.polygonPoints} fill="#7AA7D8" />
                  <path id="o34-site-1" d={siteArrow1.motionD} stroke="transparent" strokeWidth="2" fill="none" />
                  {animationsEnabled && (
                    <circle
                      className="o34-site-orb-1"
                      opacity={0}
                      r="4"
                      fill="#BAE6FD"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      filter="url(#o34BlueGlow)"
                    />
                  )}
                </g>
              )}

              {siteArrow2 && (
                <g>
                  <path d={siteArrow2.pathD} stroke="#2E6BC0" strokeWidth="6.5" fill="none" />
                  <polygon points={siteArrow2.polygonPoints} fill="#2E6BC0" />
                  <path id="o34-site-2" d={siteArrow2.motionD} stroke="transparent" strokeWidth="2" fill="none" />
                  {animationsEnabled && (
                    <circle
                      className="o34-site-orb-2"
                      opacity={0}
                      r="4.2"
                      fill="#93C5FD"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      filter="url(#o34BlueGlow)"
                    />
                  )}
                </g>
              )}
            </svg>
          )}

          {/* Header Row matching 3.4-Resilience-and-Recovery.jpg */}
          <div className="relative z-20 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SiteReadinessHeaderIcon />
              <h3 className="text-[15.5px] font-extrabold uppercase tracking-[0.03em] text-[#1E5AA8]">
                SITE READINESS
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              {renderBadges('34-ha-cluster-sites')}
            </div>
          </div>

          {/* Ascending Cold → Warm → Hot Site Illustrated Row */}
          <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-end py-1">
            {/* Cold Site */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-ha-cluster-sites'), 2)}
              className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-blue-200 hover:bg-blue-50/45 px-2 py-2 transition-all cursor-pointer"
            >
              <div ref={coldIconRef} className="flex items-end justify-center">
                <SiteBuildingIcon tier="cold" />
              </div>
              <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] group-hover:text-[#1E5AA8] transition-colors">
                Cold Site
              </div>
              <div className="text-[11px] font-semibold text-[#475569] leading-snug">
                Low Cost · Slow
              </div>
            </motion.button>

            {/* Warm Site */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-ha-cluster-sites'), 2)}
              className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-blue-200 hover:bg-blue-50/45 px-2 py-2 transition-all cursor-pointer"
            >
              <div ref={warmIconRef} className="flex items-end justify-center">
                <SiteBuildingIcon tier="warm" />
              </div>
              <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] group-hover:text-[#1E5AA8] transition-colors">
                Warm Site
              </div>
              <div className="text-[11px] font-semibold text-[#475569] leading-snug">
                Medium Cost · Pre-Racked
              </div>
            </motion.button>

            {/* Hot Site */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-ha-cluster-sites'), 3)}
              className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-blue-200 hover:bg-blue-50/45 px-2 py-2 transition-all cursor-pointer"
            >
              <div ref={hotIconRef} className="flex items-end justify-center">
                <SiteBuildingIcon tier="hot" />
              </div>
              <div className="mt-2 text-[14px] font-extrabold text-[#1D4ED8] leading-tight">
                Hot Site
              </div>
              <div className="text-[10.5px] font-semibold text-[#475569] leading-tight mt-0.5">
                High Cost · Synced Replica
                <br />
                Rapid Failover
              </div>
            </motion.button>
          </div>

          {/* Bottom Symmetrical Soft-Slate Chips: Capacity Planning + Clustering vs. LB */}
          <div className="relative z-20 flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-capacity-planning'), 0)}
              className="relative inline-flex items-center gap-2 rounded-[10px] border border-slate-200/95 hover:border-[#1E64B5] bg-[#F1F5F9]/90 hover:bg-[#EBF4FF] px-3.5 py-2 text-left transition-all cursor-pointer shadow-2xs"
            >
              {masteredIds.includes('34-capacity-planning') && (
                <span
                  className="absolute -top-2 -right-2 w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
                  title="Quiz mastered"
                >
                  <CheckCircle2 className="w-3 h-3" />
                </span>
              )}
              <CapacityChipIcon />
              <div className="leading-tight">
                <div className="text-[12px] font-bold text-[#111C2D]">Capacity Planning</div>
                <div className="text-[9.5px] font-semibold text-[#64748B]">People · Tech · Cloud</div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-ha-cluster-sites'), 0)}
              className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200/95 hover:border-[#1E64B5] bg-[#F1F5F9]/90 hover:bg-[#EBF4FF] px-3.5 py-2 text-left transition-all cursor-pointer shadow-2xs"
            >
              <ClusterChipIcon />
              <div className="leading-tight">
                <div className="text-[12px] font-bold text-[#111C2D]">Clustering vs. LB</div>
                <div className="text-[9.5px] font-semibold text-[#64748B]">Shared SAN vs. Mixed OS</div>
              </div>
            </motion.button>
          </div>
        </section>

        {/* BOTTOM-RIGHT STUDIO CARD: POWER CONTINUITY HANDOFF */}
        <section
          ref={powerCardRef}
          className="relative rounded-[18px] border border-slate-200/95 bg-white/95 backdrop-blur-xs shadow-[0_12px_34px_rgba(15,23,42,0.08)] px-5 py-4 flex flex-col justify-between gap-3"
        >
          {/* DOM-Measured Orange Handoff Arrows Overlay */}
          {powerGeom.width > 0 && (pwrArrow1 || pwrArrow2) && (
            <svg
              width={powerGeom.width}
              height={powerGeom.height}
              viewBox={`0 0 ${powerGeom.width} ${powerGeom.height}`}
              className="hidden sm:block absolute inset-0 pointer-events-none z-10 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="o34OrangeGlow" x="-90%" y="-90%" width="280%" height="280%">
                  <feGaussianBlur stdDeviation="2.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {pwrArrow1 && (
                <g>
                  <path d={pwrArrow1.pathD} stroke="rgba(223, 107, 39, 0.18)" strokeWidth="13" strokeLinecap="round" fill="none" />
                  <path d={pwrArrow1.pathD} stroke="#DF6B27" strokeWidth="7" fill="none" />
                  <polygon points={pwrArrow1.polygonPoints} fill="#DF6B27" />
                  <path id="o34-pwr-1" d={pwrArrow1.motionD} stroke="transparent" strokeWidth="2" fill="none" />
                  {animationsEnabled && (
                    <circle
                      className="o34-pwr-orb-1"
                      opacity={0}
                      r="4.4"
                      fill="#FEF08A"
                      stroke="#EA580C"
                      strokeWidth="1.5"
                      filter="url(#o34OrangeGlow)"
                    />
                  )}
                </g>
              )}

              {pwrArrow2 && (
                <g>
                  <path d={pwrArrow2.pathD} stroke="rgba(223, 107, 39, 0.18)" strokeWidth="13" strokeLinecap="round" fill="none" />
                  <path d={pwrArrow2.pathD} stroke="#DF6B27" strokeWidth="7" fill="none" />
                  <polygon points={pwrArrow2.polygonPoints} fill="#DF6B27" />
                  <path id="o34-pwr-2" d={pwrArrow2.motionD} stroke="transparent" strokeWidth="2" fill="none" />
                  {animationsEnabled && (
                    <circle
                      className="o34-pwr-orb-2"
                      opacity={0}
                      r="4.4"
                      fill="#FEF08A"
                      stroke="#EA580C"
                      strokeWidth="1.5"
                      filter="url(#o34OrangeGlow)"
                    />
                  )}
                </g>
              )}
            </svg>
          )}

          {/* Header Row matching 3.4-Resilience-and-Recovery.jpg */}
          <div className="relative z-20 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PowerHandoffHeaderIcon />
              <h3 className="text-[15.5px] font-extrabold uppercase tracking-[0.03em] text-[#D4671D]">
                POWER CONTINUITY HANDOFF
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              {renderBadges('34-power-ups-gen')}
            </div>
          </div>

          {/* Utility Grid → UPS Battery → Fuel Generator Flow */}
          <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-start py-1">
            {/* Utility Grid */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-power-ups-gen'), 0)}
              className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-orange-200 hover:bg-orange-50/50 px-2 py-2 transition-all cursor-pointer"
            >
              <div ref={gridIconRef} className="h-[64px] flex items-center justify-center">
                <GridTowerIcon />
              </div>
              <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] group-hover:text-[#D4671D] transition-colors">
                Utility Grid
              </div>
              <div className="text-[10.5px] font-semibold text-[#475569] leading-snug">
                Primary AC Feed
              </div>
            </motion.button>

            {/* UPS Battery */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-power-ups-gen'), 2)}
              className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-orange-200 hover:bg-orange-50/50 px-2 py-2 transition-all cursor-pointer"
            >
              <div ref={upsIconRef} className="h-[64px] flex items-center justify-center">
                <UpsBatteryIcon />
              </div>
              <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] group-hover:text-[#D4671D] transition-colors">
                UPS Battery
              </div>
              <div className="text-[10.5px] font-semibold text-[#475569] leading-tight">
                Short-Term · Graceful Shutdown
              </div>
              <div className="mt-0.5 text-[9.5px] font-mono font-semibold text-[#C2410C]">
                Offline · Line-Int · Online 0ms
              </div>
            </motion.button>

            {/* Fuel Generator */}
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-power-ups-gen'), 3)}
              className="group flex flex-col items-center text-center rounded-xl border border-transparent hover:border-orange-200 hover:bg-orange-50/50 px-2 py-2 transition-all cursor-pointer"
            >
              <div ref={genIconRef} className="h-[64px] flex items-center justify-center">
                <FuelGenIcon />
              </div>
              <div className="mt-2 text-[14px] font-extrabold text-[#111C2D] group-hover:text-[#D4671D] transition-colors">
                Fuel Generator
              </div>
              <div className="text-[10.5px] font-semibold text-[#475569] leading-tight">
                Long-Term Power
              </div>
              <div className="mt-0.5 text-[9.5px] font-mono font-semibold text-[#C2410C]">
                ~1-Min Ramp-Up
              </div>
            </motion.button>
          </div>

          {/* Bottom 2 Centered Soft-Slate Chips: Dual PSUs + Platform Diversity [OS != Power TRAP] */}
          <div className="relative z-20 flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-power-ups-gen'), 0)}
              className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200/95 hover:border-[#DF6B27] bg-[#F1F5F9]/90 hover:bg-[#FFF2E4] px-3.5 py-2 text-left transition-all cursor-pointer shadow-2xs"
            >
              <DualPsuChipIcon />
              <div className="leading-tight">
                <div className="text-[12px] font-bold text-[#111C2D]">Dual PSUs</div>
                <div className="text-[9.5px] font-semibold text-[#64748B]">Split A/B Circuits</div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectConcept(byId('34-ha-cluster-sites'), 1)}
              className="relative inline-flex items-center gap-2 rounded-[10px] border border-slate-200/95 hover:border-[#1E64B5] bg-[#F1F5F9]/90 hover:bg-[#EBF4FF] px-3.5 py-2 text-left transition-all cursor-pointer shadow-2xs"
              title="Exam Trap: Platform Diversity mixes OSes (Windows/Linux/macOS), NOT power circuits!"
            >
              {showExamTraps && (
                <span className="absolute -top-2.5 -right-2 px-1.5 h-[19px] rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white whitespace-nowrap">
                  <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
                  <span>OS ≠ Power TRAP</span>
                </span>
              )}
              <PlatformDiversityChipIcon />
              <div className="leading-tight">
                <div className="text-[12px] font-bold text-[#111C2D]">Platform Diversity</div>
                <div className="text-[9.5px] font-semibold text-[#64748B]">Mixed OS (Win/Linux/macOS)</div>
              </div>
            </motion.button>
          </div>
        </section>
      </div>
    </div>
  );
};

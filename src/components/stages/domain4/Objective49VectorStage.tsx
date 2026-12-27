import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_4_9 } from '../../../data/objectives/domain4/obj_4_9';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) =>
  OBJ_4_9.concepts.find((c) => c.id === id) ?? OBJ_4_9.concepts[0];

/* ============================================================================
   BESPOKE STUDIO DUOTONE SVG ICONS (1:1 WITH 4.9-Data-Sources-for-Investigations.jpg)
   ============================================================================ */

const Stream1HeaderIcon: React.FC = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none" aria-hidden="true">
    {/* Radio / Wi-Fi arcs */}
    <path d="M9.5 7.5C6.5 9.8 6.5 14.2 9.5 16.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
    <path d="M18.5 7.5C21.5 9.8 21.5 14.2 18.5 16.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
    <path d="M11.6 9.6C9.8 11 9.8 13 11.6 14.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16.4 9.6C18.2 11 18.2 13 16.4 14.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="14" cy="12" r="1.7" fill="#FFFFFF" />
    <path d="M14 13.8V19.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
    {/* Router base */}
    <rect x="4" y="20" width="16" height="6.5" rx="2" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.6" />
    <circle cx="8" cy="23.2" r="1.1" fill="#FFFFFF" />
    <circle cx="11.5" cy="23.2" r="1.1" fill="#FFFFFF" />
    <path d="M14.5 23.2H17.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    {/* Firewall brick wall */}
    <rect x="21.5" y="16" width="11.5" height="10.5" rx="1.5" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M21.5 19.5H33M21.5 23H33M27.2 16V19.5M24.5 19.5V23M30 19.5V23M27.2 23V26.5" stroke="#FFFFFF" strokeWidth="1.2" />
  </svg>
);

const Stream2HeaderIcon: React.FC = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none" aria-hidden="true">
    {/* Desktop monitor */}
    <rect x="3.5" y="5.5" width="18" height="13" rx="2" fill="rgba(255,255,255,0.18)" stroke="#FFFFFF" strokeWidth="1.7" />
    <path d="M9.5 22.5H15.5M12.5 18.5V22.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
    {/* Server tower */}
    <rect x="23" y="8" width="9.5" height="17.5" rx="1.8" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M25.5 12H30M25.5 15.5H30M25.5 19H30" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="27.8" cy="22.5" r="1.1" fill="#FFFFFF" />
  </svg>
);

const Stream3HeaderIcon: React.FC = () => (
  <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0" fill="none" aria-hidden="true">
    {/* Dashboard window */}
    <rect x="4" y="5" width="21" height="17" rx="2.2" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="1.6" />
    <path d="M4 9.5H25" stroke="#FFFFFF" strokeWidth="1.4" />
    <circle cx="10.5" cy="15.5" r="3.2" stroke="#FFFFFF" strokeWidth="1.5" />
    <path d="M10.5 12.3V15.5H13.7" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M16.5 13.5H22M16.5 16.5H21M16.5 19H19.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    {/* Intel lightbulb */}
    <path
      d="M28.5 13.5C26 13.5 24 15.4 24 17.8C24 19.3 24.8 20.6 26 21.3V23.2H31V21.3C32.2 20.6 33 19.3 33 17.8C33 15.4 31 13.5 28.5 13.5Z"
      fill="rgba(255,255,255,0.24)"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M26.8 25.5H30.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/* Stream 1 — Blue Duotone Card Icons */
const FirewallLogsIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M20 4.5L32.5 9V19.2C32.5 27.1 27.2 32.8 20 35.5C12.8 32.8 7.5 27.1 7.5 19.2V9L20 4.5Z"
      fill="#DBEAFE"
      stroke="#1E64B5"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M20 7.6L29.5 11V19.2C29.5 25.4 25.3 30.1 20 32.4V7.6Z"
      fill="#60A5FA"
      opacity="0.55"
    />
    <path
      d="M20 11.2L26.5 13.6V19.2C26.5 23.4 23.7 26.8 20 28.6C16.3 26.8 13.5 23.4 13.5 19.2V13.6L20 11.2Z"
      stroke="#1E40AF"
      strokeWidth="1.6"
      fill="#FFFFFF"
      fillOpacity="0.65"
    />
  </svg>
);

const IdsIpsIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="5" y="7" width="30" height="26" rx="3.5" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="2.1" />
    <path d="M5 13.5H35" stroke="#1E64B5" strokeWidth="1.9" />
    <rect x="5.8" y="7.8" width="28.4" height="5.2" rx="2.2" fill="#3B82F6" opacity="0.28" />
    <circle cx="9.2" cy="10.4" r="1.1" fill="#1E64B5" />
    <circle cx="12.8" cy="10.4" r="1.1" fill="#1E64B5" />
    <circle cx="16.4" cy="10.4" r="1.1" fill="#1E64B5" />
    <path d="M12.5 19.5L17.5 23L12.5 26.5" stroke="#1E64B5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 26.5H27.5" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const NetFlowIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="6" width="32" height="28" rx="6" fill="#EFF6FF" />
    <path
      d="M7.5 13.5H13.5C16.2 13.5 18 15.2 19.8 18.5L21.2 21.2C23 24.5 24.8 26.2 27.5 26.2H32"
      stroke="#1E64B5"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path
      d="M7.5 26.2H13.5C16.2 26.2 18 24.5 19.8 21.2L21.2 18.5C23 15.2 24.8 13.5 27.5 13.5H32"
      stroke="#3B82F6"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path d="M28.5 10.2L32.8 13.5L28.5 16.8" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28.5 22.9L32.8 26.2L28.5 29.5" stroke="#1E64B5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RawPcapIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="4" y="6" width="32" height="28" rx="6" fill="#EFF6FF" />
    {/* Left & right brackets */}
    <path d="M13 11H10.5C9.4 11 8.8 11.7 8.8 13V17.5C8.8 18.7 8.1 19.6 7 20C8.1 20.4 8.8 21.3 8.8 22.5V27C8.8 28.3 9.4 29 10.5 29H13" stroke="#1E64B5" strokeWidth="2" strokeLinecap="round" />
    <path d="M27 11H29.5C30.6 11 31.2 11.7 31.2 13V17.5C31.2 18.7 31.9 19.6 33 20C31.9 20.4 31.2 21.3 31.2 22.5V27C31.2 28.3 30.6 29 29.5 29H27" stroke="#1E64B5" strokeWidth="2" strokeLinecap="round" />
    {/* Packet signal inside */}
    <circle cx="20" cy="20" r="2.2" fill="#2563EB" />
    <path d="M16.2 16.8C14.7 18.5 14.7 21.5 16.2 23.2" stroke="#3B82F6" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M23.8 16.8C25.3 18.5 25.3 21.5 23.8 23.2" stroke="#3B82F6" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M13.8 20H11.5M26.2 20H28.5" stroke="#1E64B5" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* Stream 2 — Teal Duotone Card Icons */
const WindowsEventIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path d="M7.5 11.8L18.5 10V19.2H7.5V11.8Z" fill="#5EEAD4" stroke="#0E8A86" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M20.8 9.6L32.5 7.8V19.2H20.8V9.6Z" fill="#2DD4BF" stroke="#0E8A86" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M7.5 21.2H18.5V30.4L7.5 28.6V21.2Z" fill="#99F6E4" stroke="#0E8A86" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M20.8 21.2H32.5V32.4L20.8 30.7V21.2Z" fill="#14B8A6" stroke="#0E8A86" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

const LinuxSyslogIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Bespoke Teal Duotone Tux Penguin */}
    <path
      d="M20 6C16.2 6 14 8.8 14 12.6C14 14.4 14.4 15.8 13.5 17.5C11.3 21.2 10 24.4 10.6 27.6C11.2 30.8 14.6 32.5 20 32.5C25.4 32.5 28.8 30.8 29.4 27.6C30 24.4 28.7 21.2 26.5 17.5C25.6 15.8 26 14.4 26 12.6C26 8.8 23.8 6 20 6Z"
      fill="#0E8A86"
      stroke="#0F5C5A"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Belly */}
    <ellipse cx="20" cy="24.2" rx="5.8" ry="6.8" fill="#E6F7F5" />
    {/* Eyes */}
    <circle cx="17.8" cy="11.4" r="1.5" fill="#FFFFFF" />
    <circle cx="22.2" cy="11.4" r="1.5" fill="#FFFFFF" />
    <circle cx="18" cy="11.4" r="0.7" fill="#0F172A" />
    <circle cx="22" cy="11.4" r="0.7" fill="#0F172A" />
    {/* Beak */}
    <path d="M17.5 14.2L20 16.2L22.5 14.2L20 13.2L17.5 14.2Z" fill="#5EEAD4" stroke="#0F5C5A" strokeWidth="1.2" strokeLinejoin="round" />
    {/* Feet */}
    <ellipse cx="15" cy="33" rx="3.4" ry="1.8" fill="#5EEAD4" stroke="#0E8A86" strokeWidth="1.4" />
    <ellipse cx="25" cy="33" rx="3.4" ry="1.8" fill="#5EEAD4" stroke="#0E8A86" strokeWidth="1.4" />
  </svg>
);

const EdrAvIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M19 5L31 9.2V19C31 26.6 25.9 32 19 34.8C12.1 32 7 26.6 7 19V9.2L19 5Z"
      fill="#CCFBF1"
      stroke="#0E8A86"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M19 8.2L28 11.4V19C28 24.8 24.1 29.2 19 31.6V8.2Z" fill="#5EEAD4" opacity="0.48" />
    {/* Gear badge overlapping bottom-right */}
    <circle cx="26.5" cy="26.5" r="6.2" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="2" />
    <circle cx="26.5" cy="26.5" r="2.3" fill="#0E8A86" />
    <path d="M26.5 18.6V20.5M26.5 32.5V34.4M18.6 26.5H20.5M32.5 26.5H34.4M21 21L22.3 22.3M30.7 30.7L32 32M32 21L30.7 22.3M22.3 30.7L21 32" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const AppMetadataIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    {/* Document */}
    <path
      d="M9 6.5H22.5L28 12V30.5C28 31.6 27.1 32.5 26 32.5H9C7.9 32.5 7 31.6 7 30.5V8.5C7 7.4 7.9 6.5 9 6.5Z"
      fill="#CCFBF1"
      stroke="#0E8A86"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M22.5 6.5V12H28" stroke="#0E8A86" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M11 15.5H22.5M11 19.5H19M11 23.5H16" stroke="#0E8A86" strokeWidth="1.7" strokeLinecap="round" />
    {/* Overlapping email envelope */}
    <rect x="17.5" y="21.5" width="16" height="11.5" rx="2" fill="#FFFFFF" stroke="#0E8A86" strokeWidth="1.9" />
    <path d="M18.2 22.5L25.5 27.8L32.8 22.5" stroke="#14B8A6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Stream 3 — Orange Duotone Card Icons */
const SiemDashboardIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <rect x="7" y="24" width="5" height="9" rx="1.2" fill="#FED7AA" stroke="#DF6B27" strokeWidth="1.7" />
    <rect x="14.5" y="19.5" width="5" height="13.5" rx="1.2" fill="#FDBA74" stroke="#DF6B27" strokeWidth="1.7" />
    <rect x="22" y="22" width="5" height="11" rx="1.2" fill="#FED7AA" stroke="#DF6B27" strokeWidth="1.7" />
    <rect x="29.5" y="15.5" width="5" height="17.5" rx="1.2" fill="#FB923C" stroke="#C2410C" strokeWidth="1.7" />
    <path d="M8.5 18L16.5 12.5L23.5 15.5L32 8.5" stroke="#DF6B27" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8.5" cy="18" r="2" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.7" />
    <circle cx="16.5" cy="12.5" r="2" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.7" />
    <circle cx="23.5" cy="15.5" r="2" fill="#FFFFFF" stroke="#DF6B27" strokeWidth="1.7" />
    <circle cx="32" cy="8.5" r="2.2" fill="#DF6B27" />
  </svg>
);

const AutoReportsIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M10.5 6H24.5L30.5 12V32C30.5 33.1 29.6 34 28.5 34H10.5C9.4 34 8.5 33.1 8.5 32V8C8.5 6.9 9.4 6 10.5 6Z"
      fill="#FFEDD5"
      stroke="#DF6B27"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M24.5 6V12H30.5" stroke="#DF6B27" strokeWidth="1.9" strokeLinejoin="round" />
    {/* 3 Checklist rows */}
    <path d="M12.5 15.5L14.2 17.2L17 14" stroke="#DF6B27" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.5 15.8H26" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12.5 21.8L14.2 23.5L17 20.3" stroke="#DF6B27" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.5 22.1H26" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12.5 28L14.2 29.7L17 26.5" stroke="#DF6B27" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.5 28.3H24.5" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const VulnScanIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="20" cy="20" r="12.5" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2" />
    <circle cx="20" cy="20" r="7.8" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.7" />
    <circle cx="20" cy="20" r="3" fill="#DF6B27" />
    <path d="M20 4.5V10.5M20 29.5V35.5M4.5 20H10.5M29.5 20H35.5" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ThreatIntelIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
    <circle cx="18.5" cy="19.5" r="12" fill="#FFEDD5" stroke="#DF6B27" strokeWidth="2" />
    <ellipse cx="18.5" cy="19.5" rx="5.5" ry="12" stroke="#EA580C" strokeWidth="1.6" />
    <path d="M7.5 15.5H29.5M7.5 23.5H29.5" stroke="#EA580C" strokeWidth="1.5" />
    {/* Threat shield badge */}
    <path
      d="M28 19.5L34.5 21.8V27.2C34.5 31.1 31.8 33.9 28 35.4C24.2 33.9 21.5 31.1 21.5 27.2V21.8L28 19.5Z"
      fill="#FB923C"
      stroke="#C2410C"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M28 24.2V28.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="28" cy="30.8" r="1.1" fill="#FFFFFF" />
  </svg>
);

/* Bottom Timeline — Purple Duotone Magnifying Glass Card Icons */
const BaselineIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    <circle cx="19" cy="19" r="11.5" fill="#F3E8FF" stroke="#6B2D91" strokeWidth="2.4" />
    <circle cx="19" cy="19" r="8.2" fill="#FFFFFF" stroke="#A855F7" strokeWidth="1.5" />
    <path d="M14.5 16.5C15.5 14.5 17.5 13.5 19.5 13.8" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" />
    <path d="M27.6 27.6L36.5 36.5" stroke="#6B2D91" strokeWidth="4.2" strokeLinecap="round" />
    <path d="M27.6 27.6L36.5 36.5" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const EventLinkingIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    <circle cx="19" cy="19" r="11.5" fill="#F3E8FF" stroke="#6B2D91" strokeWidth="2.4" />
    <circle cx="19" cy="19" r="8.4" fill="#FFFFFF" />
    {/* Linked nodes inside lens */}
    <path d="M15.2 16.5L19.5 21.5L23.2 16" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="15.2" cy="16.5" r="2" fill="#A855F7" stroke="#6B2D91" strokeWidth="1.3" />
    <circle cx="19.5" cy="21.5" r="2" fill="#C084FC" stroke="#6B2D91" strokeWidth="1.3" />
    <circle cx="23.2" cy="16" r="2" fill="#A855F7" stroke="#6B2D91" strokeWidth="1.3" />
    <path d="M27.6 27.6L36.5 36.5" stroke="#6B2D91" strokeWidth="4.2" strokeLinecap="round" />
    <path d="M27.6 27.6L36.5 36.5" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const EvidencePreservationIcon: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    <circle cx="19" cy="19" r="11.5" fill="#F3E8FF" stroke="#6B2D91" strokeWidth="2.4" />
    <circle cx="19" cy="19" r="8.4" fill="#FFFFFF" />
    {/* Padlock inside lens */}
    <path d="M16.3 18.2V16.4C16.3 14.8 17.5 13.6 19 13.6C20.5 13.6 21.7 14.8 21.7 16.4V18.2" stroke="#6B2D91" strokeWidth="1.7" strokeLinecap="round" />
    <rect x="14.8" y="18" width="8.4" height="6.6" rx="1.6" fill="#C084FC" stroke="#6B2D91" strokeWidth="1.6" />
    <circle cx="19" cy="21.1" r="1.1" fill="#FFFFFF" />
    <path d="M27.6 27.6L36.5 36.5" stroke="#6B2D91" strokeWidth="4.2" strokeLinecap="round" />
    <path d="M27.6 27.6L36.5 36.5" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   DATA DEFINITIONS (EXACT 4.9 INFOGRAPHIC STRUCTURE + SY0-701 AUDIT ALIGNMENT)
   ============================================================================ */

interface StreamCardItem {
  title: string;
  detail: string;
  conceptId: string;
  step: number;
  trapLabel?: string;
  Icon: React.FC;
}

interface StreamColumnDef {
  id: 's1' | 's2' | 's3';
  kicker: string;
  heading: string;
  tone: 'blue' | 'teal' | 'orange';
  HeaderIcon: React.FC;
  items: StreamCardItem[];
}

const STREAMS: StreamColumnDef[] = [
  {
    id: 's1',
    kicker: 'STREAM 1:',
    heading: 'NETWORK & PERIMETER',
    tone: 'blue',
    HeaderIcon: Stream1HeaderIcon,
    items: [
      {
        title: 'Firewall Logs',
        detail: 'Traffic allowed/denied, NAT, rules',
        conceptId: '49-network-infra-logs',
        step: 0,
        Icon: FirewallLogsIcon,
      },
      {
        title: 'IDS/IPS Alerts',
        detail: 'Signature matches, intrusion alerts',
        conceptId: '49-network-infra-logs',
        step: 1,
        Icon: IdsIpsIcon,
      },
      {
        title: 'NetFlow / DNS / VPN Logs',
        detail: 'Flow records, queries, remote access',
        conceptId: '49-pcap-wireshark-netflow',
        step: 3,
        Icon: NetFlowIcon,
      },
      {
        title: 'Raw PCAPs',
        detail: 'Packet captures, deep payload inspection',
        conceptId: '49-pcap-wireshark-netflow',
        step: 0,
        trapLabel: 'PCAP ≠ NetFlow',
        Icon: RawPcapIcon,
      },
    ],
  },
  {
    id: 's2',
    kicker: 'STREAM 2:',
    heading: 'ENDPOINT & SYSTEM',
    tone: 'teal',
    HeaderIcon: Stream2HeaderIcon,
    items: [
      {
        title: 'Windows Event Logs',
        detail: 'Security, System, Application events',
        conceptId: '49-network-infra-logs',
        step: 3,
        Icon: WindowsEventIcon,
      },
      {
        title: 'Linux Syslog',
        detail: 'Auth, kernel, daemon messages',
        conceptId: '49-network-infra-logs',
        step: 3,
        Icon: LinuxSyslogIcon,
      },
      {
        title: 'EDR / AV Alerts',
        detail: 'Endpoint detection, malware, process trees',
        conceptId: '49-network-infra-logs',
        step: 3,
        Icon: EdrAvIcon,
      },
      {
        title: 'App Logs & File/Email Metadata',
        detail: 'Web, database, email headers',
        conceptId: '49-metadata-evidence',
        step: 0,
        trapLabel: '4 Meta Types',
        Icon: AppMetadataIcon,
      },
    ],
  },
  {
    id: 's3',
    kicker: 'STREAM 3:',
    heading: 'REPORTS & INTEL',
    tone: 'orange',
    HeaderIcon: Stream3HeaderIcon,
    items: [
      {
        title: 'SIEM Dashboards',
        detail: 'Centralized visibility, real-time analytics',
        conceptId: '49-siem-dashboards-reports',
        step: 1,
        trapLabel: 'Real-Time Only',
        Icon: SiemDashboardIcon,
      },
      {
        title: 'Automated SIEM Reports',
        detail: 'Audit logs, policy violations',
        conceptId: '49-siem-dashboards-reports',
        step: 2,
        trapLabel: 'TB CPU Cost',
        Icon: AutoReportsIcon,
      },
      {
        title: 'Vulnerability Scans',
        detail: 'Unpatched flaws, CVE tracking',
        conceptId: '49-network-infra-logs',
        step: 3,
        Icon: VulnScanIcon,
      },
      {
        title: 'External Threat Intel (IoCs/TTPs)',
        detail: 'Feed integration, known malicious IPs',
        conceptId: '49-siem-dashboards-reports',
        step: 0,
        Icon: ThreatIntelIcon,
      },
    ],
  },
];

const STREAM_TONES = {
  blue: {
    panel: 'border-[#1E64B5] bg-[#EBF4FF]/95 shadow-[0_6px_22px_rgba(30,100,181,0.10)]',
    header: 'from-[#1858A8] to-[#2563EB]',
    cardBorder: 'border-[#1E64B5]/70 hover:border-[#1E40AF]',
    titleHover: 'group-hover:text-[#1E64B5]',
    pipeStroke: '#1E64B5',
    pipeFill: '#DBEAFE',
  },
  teal: {
    panel: 'border-[#0E8A86] bg-[#E6F7F5]/95 shadow-[0_6px_22px_rgba(14,138,134,0.10)]',
    header: 'from-[#0B7773] to-[#0E948F]',
    cardBorder: 'border-[#0E8A86]/70 hover:border-[#0B6B68]',
    titleHover: 'group-hover:text-[#0E8A86]',
    pipeStroke: '#0E8A86',
    pipeFill: '#CCFBF1',
  },
  orange: {
    panel: 'border-[#DF6B27] bg-[#FFF2E4]/95 shadow-[0_6px_22px_rgba(223,107,39,0.10)]',
    header: 'from-[#D65F1E] to-[#EE7324]',
    cardBorder: 'border-[#DF6B27]/70 hover:border-[#C2410C]',
    titleHover: 'group-hover:text-[#DF6B27]',
    pipeStroke: '#DF6B27',
    pipeFill: '#FFEDD5',
  },
} as const;

const TIMELINE_CARDS = [
  {
    num: '1',
    title: '1. Baseline Comparison',
    detail: 'Establishing normal activity vs. anomalous behavior, deviation detection',
    conceptId: '49-siem-dashboards-reports',
    step: 0,
    Icon: BaselineIcon,
  },
  {
    num: '2',
    title: '2. Event Linking',
    detail: 'Cross-correlation of network, endpoint, and intel data across a synchronized timeline',
    conceptId: '49-siem-dashboards-reports',
    step: 3,
    Icon: EventLinkingIcon,
  },
  {
    num: '3',
    title: '3. Evidence Preservation',
    detail: 'Hashing, Chain of Custody, secure storage for forensic integrity',
    conceptId: '49-metadata-evidence',
    step: 3,
    Icon: EvidencePreservationIcon,
  },
];

/* ============================================================================
   DOM-MEASURED CONNECTOR GEOMETRY TYPES
   ============================================================================ */

interface StageConnectors {
  width: number;
  height: number;
  s1Path: string;
  s1ArrowFill: string;
  s1ArrowStroke: string;
  s2Path: string;
  s2ArrowFill: string;
  s2ArrowStroke: string;
  s3Path: string;
  s3ArrowFill: string;
  s3ArrowStroke: string;
  downPath: string;
  downArrowFill: string;
  downArrowStroke: string;
  downGrad: { x1: number; y1: number; x2: number; y2: number };
}

interface TimelineTrackGeometry {
  width: number;
  height: number;
  linePath: string;
  arrowPoints: string;
  nodes: { x: number; n: string }[];
}

export const Objective49VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const stream1Ref = useRef<HTMLElement>(null);
  const stream2Ref = useRef<HTMLElement>(null);
  const stream3Ref = useRef<HTMLElement>(null);
  const hubRef = useRef<HTMLButtonElement>(null);
  const timelinePanelRef = useRef<HTMLElement>(null);

  const timelineTrackWrapRef = useRef<HTMLDivElement>(null);
  const tlCard1Ref = useRef<HTMLButtonElement>(null);
  const tlCard2Ref = useRef<HTMLButtonElement>(null);
  const tlCard3Ref = useRef<HTMLButtonElement>(null);

  const [connectors, setConnectors] = useState<StageConnectors>({
    width: 0,
    height: 0,
    s1Path: '',
    s1ArrowFill: '',
    s1ArrowStroke: '',
    s2Path: '',
    s2ArrowFill: '',
    s2ArrowStroke: '',
    s3Path: '',
    s3ArrowFill: '',
    s3ArrowStroke: '',
    downPath: '',
    downArrowFill: '',
    downArrowStroke: '',
    downGrad: { x1: 0, y1: 0, x2: 0, y2: 1 },
  });

  const [timelineTrack, setTimelineTrack] = useState<TimelineTrackGeometry>({
    width: 0,
    height: 30,
    linePath: '',
    arrowPoints: '',
    nodes: [],
  });

  const recomputeGeometry = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (window.innerWidth < 1024) {
      setConnectors((prev) => (prev.width === 0 ? prev : { ...prev, width: 0, height: 0, s1Path: '', s2Path: '', s3Path: '', downPath: '' }));
    } else {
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

      const s1 = rel(stream1Ref.current);
      const s2 = rel(stream2Ref.current);
      const s3 = rel(stream3Ref.current);
      const hub = rel(hubRef.current);
      const tl = rel(timelinePanelRef.current);

      if (s1 && s2 && s3 && hub && tl) {
        const round = (n: number) => Math.round(n * 10) / 10;

        // Stream 1 (Blue): bottom-center of Stream 1 -> down -> rounded 90deg right -> hub left edge
        const s1Cx = round(s1.cx);
        const s1StartY = round(s1.bottom - 2);
        const s1EndX = round(hub.left - 14);
        const s1Y = round(hub.cy);
        const r1 = round(Math.min(24, Math.max(10, s1Y - s1StartY - 4)));
        const s1Path = `M ${s1Cx} ${s1StartY} L ${s1Cx} ${round(s1Y - r1)} Q ${s1Cx} ${s1Y} ${round(s1Cx + r1)} ${s1Y} L ${s1EndX} ${s1Y}`;
        const s1TipX = round(hub.left - 1);
        const s1ArrowFill = `${round(s1EndX - 2)},${round(s1Y - 5)} ${s1EndX},${round(s1Y - 10.5)} ${s1TipX},${s1Y} ${s1EndX},${round(s1Y + 10.5)} ${round(s1EndX - 2)},${round(s1Y + 5)}`;
        const s1ArrowStroke = `M ${s1EndX} ${round(s1Y - 5.2)} L ${s1EndX} ${round(s1Y - 10.5)} L ${s1TipX} ${s1Y} L ${s1EndX} ${round(s1Y + 10.5)} L ${s1EndX} ${round(s1Y + 5.2)}`;

        // Stream 2 (Teal): bottom-center of Stream 2 -> straight down -> hub top edge
        const s2Cx = round(s2.cx);
        const s2StartY = round(s2.bottom - 2);
        const s2TipY = round(hub.top - 1);
        const s2EndY = round(Math.max(s2StartY + 4, s2TipY - 11));
        const s2Path = `M ${s2Cx} ${s2StartY} L ${s2Cx} ${s2EndY}`;
        const s2ArrowFill = `${round(s2Cx - 4.6)},${round(s2EndY - 2)} ${round(s2Cx - 10)},${s2EndY} ${s2Cx},${s2TipY} ${round(s2Cx + 10)},${s2EndY} ${round(s2Cx + 4.6)},${round(s2EndY - 2)}`;
        const s2ArrowStroke = `M ${round(s2Cx - 4.6)} ${s2EndY} L ${round(s2Cx - 10)} ${s2EndY} L ${s2Cx} ${s2TipY} L ${round(s2Cx + 10)} ${s2EndY} L ${round(s2Cx + 4.6)} ${s2EndY}`;

        // Stream 3 (Orange): bottom-center of Stream 3 -> down -> rounded 90deg left -> hub right edge
        const s3Cx = round(s3.cx);
        const s3StartY = round(s3.bottom - 2);
        const s3EndX = round(hub.right + 14);
        const s3Y = round(hub.cy);
        const r3 = round(Math.min(24, Math.max(10, s3Y - s3StartY - 4)));
        const s3Path = `M ${s3Cx} ${s3StartY} L ${s3Cx} ${round(s3Y - r3)} Q ${s3Cx} ${s3Y} ${round(s3Cx - r3)} ${s3Y} L ${s3EndX} ${s3Y}`;
        const s3TipX = round(hub.right + 1);
        const s3ArrowFill = `${round(s3EndX + 2)},${round(s3Y - 5)} ${s3EndX},${round(s3Y - 10.5)} ${s3TipX},${s3Y} ${s3EndX},${round(s3Y + 10.5)} ${round(s3EndX + 2)},${round(s3Y + 5)}`;
        const s3ArrowStroke = `M ${s3EndX} ${round(s3Y - 5.2)} L ${s3EndX} ${round(s3Y - 10.5)} L ${s3TipX} ${s3Y} L ${s3EndX} ${round(s3Y + 10.5)} L ${s3EndX} ${round(s3Y + 5.2)}`;

        // Downward connector: hub bottom-center -> purple timeline top-center
        const hubCx = round(hub.cx);
        const downStartY = round(hub.bottom - 1);
        const downTipY = round(tl.top - 1);
        const downEndY = round(Math.max(downStartY + 4, downTipY - 11));
        const downPath = `M ${hubCx} ${downStartY} L ${hubCx} ${downEndY}`;
        const downArrowFill = `${round(hubCx - 4.6)},${round(downEndY - 2)} ${round(hubCx - 10)},${downEndY} ${hubCx},${downTipY} ${round(hubCx + 10)},${downEndY} ${round(hubCx + 4.6)},${round(downEndY - 2)}`;
        const downArrowStroke = `M ${round(hubCx - 4.6)} ${downEndY} L ${round(hubCx - 10)} ${downEndY} L ${hubCx} ${downTipY} L ${round(hubCx + 10)} ${downEndY} L ${round(hubCx + 4.6)} ${downEndY}`;

        const nextW = round(sRect.width);
        const nextH = round(sRect.height);

        setConnectors((prev) => {
          if (
            prev.width === nextW &&
            prev.height === nextH &&
            prev.s1Path === s1Path &&
            prev.s2Path === s2Path &&
            prev.s3Path === s3Path &&
            prev.downPath === downPath
          ) {
            return prev;
          }
          return {
            width: nextW,
            height: nextH,
            s1Path,
            s1ArrowFill,
            s1ArrowStroke,
            s2Path,
            s2ArrowFill,
            s2ArrowStroke,
            s3Path,
            s3ArrowFill,
            s3ArrowStroke,
            downPath,
            downArrowFill,
            downArrowStroke,
            downGrad: { x1: hubCx, y1: downStartY, x2: hubCx, y2: downTipY },
          };
        });
      }
    }

    // Measure Horizontal 1 -> 2 -> 3 Timeline Track aligned to the 3 cards' exact centers
    const wrap = timelineTrackWrapRef.current;
    const c1 = tlCard1Ref.current;
    const c2 = tlCard2Ref.current;
    const c3 = tlCard3Ref.current;
    if (wrap && c1 && c2 && c3 && window.innerWidth >= 768) {
      const wRect = wrap.getBoundingClientRect();
      if (wRect.width > 0) {
        const round = (n: number) => Math.round(n * 10) / 10;
        const cxOf = (el: HTMLElement) => {
          const r = el.getBoundingClientRect();
          return round(r.left - wRect.left + r.width / 2);
        };
        const y = 15;
        const nextW = round(wRect.width);
        const endX = round(Math.max(40, nextW - 14));
        const tipX = round(Math.max(50, nextW - 2));
        const linePath = `M 6 ${y} L ${endX} ${y}`;
        const arrowPoints = `${round(endX - 1)},${y - 6.5} ${tipX},${y} ${round(endX - 1)},${y + 6.5}`;
        const n1 = cxOf(c1);
        const n2 = cxOf(c2);
        const n3 = cxOf(c3);

        setTimelineTrack((prev) => {
          if (
            prev.width === nextW &&
            prev.linePath === linePath &&
            prev.nodes.length === 3 &&
            prev.nodes[0].x === n1 &&
            prev.nodes[1].x === n2 &&
            prev.nodes[2].x === n3
          ) {
            return prev;
          }
          return {
            width: nextW,
            height: 30,
            linePath,
            arrowPoints,
            nodes: [
              { x: n1, n: '1' },
              { x: n2, n: '2' },
              { x: n3, n: '3' },
            ],
          };
        });
      }
    } else {
      setTimelineTrack((prev) => (prev.width === 0 ? prev : { ...prev, width: 0, linePath: '', nodes: [] }));
    }
  }, []);

  useLayoutEffect(() => {
    recomputeGeometry();
    const ro = new ResizeObserver(() => recomputeGeometry());
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', recomputeGeometry);
    const t = window.setTimeout(recomputeGeometry, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeGeometry);
      window.clearTimeout(t);
    };
  }, [recomputeGeometry]);

  useEffect(() => {
    document.fonts?.ready.then(() => recomputeGeometry());
  }, [recomputeGeometry]);

  /* GSAP MotionPathPlugin continuous glowing packet flows + NTP clock sync */
  useGSAP(
    () => {
      if (!animationsEnabled) return;

      const animateAlongPath = (
        selector: string,
        pathId: string,
        duration: number,
        startProgress: number,
        ease = 'none',
      ) => {
        const root = stageRef.current;
        if (!root) return;
        const pathEl = root.querySelector<SVGPathElement>(pathId);
        const targets = root.querySelectorAll(selector);
        if (!pathEl || targets.length === 0) return;

        const dAttr = pathEl.getAttribute('d')?.trim();
        if (!dAttr) return;

        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const tween = gsap.to(targets, {
          duration,
          repeat: -1,
          ease,
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(startProgress);
        gsap.set(targets, { opacity: 1 });
      };

      // Converging stream packets (2 staggered packets on outer pipes, 1 on center short drops)
      if (connectors.width > 0 && connectors.s1Path) {
        animateAlongPath('.pkt-49-s1-a', '#beam-49-s1', 2.4, 0.08, 'power1.inOut');
        animateAlongPath('.pkt-49-s1-b', '#beam-49-s1', 2.4, 0.58, 'power1.inOut');
        animateAlongPath('.pkt-49-s2-a', '#beam-49-s2', 1.25, 0.25, 'none');
        animateAlongPath('.pkt-49-s3-a', '#beam-49-s3', 2.4, 0.22, 'power1.inOut');
        animateAlongPath('.pkt-49-s3-b', '#beam-49-s3', 2.4, 0.72, 'power1.inOut');
        animateAlongPath('.pkt-49-down-a', '#beam-49-down', 1.25, 0.35, 'none');
      }

      // Horizontal 1 -> 2 -> 3 Correlated Timeline glowing pulse
      if (timelineTrack.width > 0 && timelineTrack.linePath) {
        animateAlongPath('.pkt-49-tl-a', '#beam-49-timeline', 3.4, 0.05, 'none');
        animateAlongPath('.pkt-49-tl-b', '#beam-49-timeline', 3.4, 0.55, 'none');
      }

      // Subtle NTP clock hand & sync arrows animation inside Center Hub
      gsap.to('.ntp-clock-hand', {
        rotation: 360,
        svgOrigin: '10 10',
        duration: 6,
        repeat: -1,
        ease: 'steps(12)',
      });

      gsap.to('.ntp-sync-arrows', {
        rotation: 360,
        svgOrigin: '31.5 10',
        duration: 9,
        repeat: -1,
        ease: 'none',
      });
    },
    { scope: stageRef, dependencies: [animationsEnabled, connectors, timelineTrack], revertOnUpdate: true },
  );

  const renderCardBadges = (conceptId: string, trapLabel?: string) => {
    const mastered = masteredIds.includes(conceptId);
    const showTrap = showExamTraps && Boolean(trapLabel);

    if (!mastered && !showTrap) return null;

    return (
      <div className="absolute -top-2 -right-2 flex items-center gap-1 z-30 pointer-events-none">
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
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[8.5px] font-extrabold uppercase tracking-wider flex items-center gap-0.5 shadow-sm ring-2 ring-white whitespace-nowrap"
            title="High-yield SY0-701 Exam Trap"
          >
            <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
            <span>{trapLabel}</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-6 flex flex-col items-center"
    >
      {/* ====================================================================
          DOM-MEASURED CONVERGING PIPES SVG OVERLAY (LAYERED BEHIND CARDS/HUB)
         ==================================================================== */}
      {connectors.width > 0 && connectors.s1Path && (
        <svg
          width={connectors.width}
          height={connectors.height}
          viewBox={`0 0 ${connectors.width} ${connectors.height}`}
          className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="obj49-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient
              id="obj49-grad-down"
              x1={connectors.downGrad.x1}
              y1={connectors.downGrad.y1}
              x2={connectors.downGrad.x2}
              y2={connectors.downGrad.y2}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0E8A86" />
              <stop offset="100%" stopColor="#7D3FA0" />
            </linearGradient>
          </defs>

          {/* STREAM 1 (BLUE) DOUBLE-WALLED RIBBON PIPE → HUB LEFT */}
          <g>
            <path d={connectors.s1Path} stroke="#1E64B5" strokeWidth="12" fill="none" strokeLinecap="butt" strokeLinejoin="round" />
            <path d={connectors.s1Path} stroke="#DBEAFE" strokeWidth="8.4" fill="none" strokeLinecap="butt" strokeLinejoin="round" />
            <polygon points={connectors.s1ArrowFill} fill="#DBEAFE" />
            <path d={connectors.s1ArrowStroke} fill="none" stroke="#1E64B5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path
              id="beam-49-s1"
              d={connectors.s1Path}
              stroke="#1E64B5"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {animationsEnabled && (
              <>
                <circle
                  className="pkt-49-s1-a"
                  r="4.2"
                  fill="#60A5FA"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#obj49-glow)"
                />
                <circle
                  className="pkt-49-s1-b"
                  r="3.8"
                  fill="#2563EB"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  opacity={0}
                  filter="url(#obj49-glow)"
                />
              </>
            )}
          </g>

          {/* STREAM 2 (TEAL) VERTICAL RIBBON ARROW → HUB TOP */}
          <g>
            <path d={connectors.s2Path} stroke="#0E8A86" strokeWidth="11" fill="none" strokeLinecap="butt" />
            <path d={connectors.s2Path} stroke="#CCFBF1" strokeWidth="7.4" fill="none" strokeLinecap="butt" />
            <polygon points={connectors.s2ArrowFill} fill="#CCFBF1" />
            <path d={connectors.s2ArrowStroke} fill="none" stroke="#0E8A86" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path
              id="beam-49-s2"
              d={connectors.s2Path}
              stroke="#0E8A86"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            {animationsEnabled && (
              <circle
                className="pkt-49-s2-a"
                r="4"
                fill="#2DD4BF"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                opacity={0}
                filter="url(#obj49-glow)"
              />
            )}
          </g>

          {/* STREAM 3 (ORANGE) DOUBLE-WALLED RIBBON PIPE → HUB RIGHT */}
          <g>
            <path d={connectors.s3Path} stroke="#DF6B27" strokeWidth="12" fill="none" strokeLinecap="butt" strokeLinejoin="round" />
            <path d={connectors.s3Path} stroke="#FFEDD5" strokeWidth="8.4" fill="none" strokeLinecap="butt" strokeLinejoin="round" />
            <polygon points={connectors.s3ArrowFill} fill="#FFEDD5" />
            <path d={connectors.s3ArrowStroke} fill="none" stroke="#DF6B27" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path
              id="beam-49-s3"
              d={connectors.s3Path}
              stroke="#DF6B27"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {animationsEnabled && (
              <>
                <circle
                  className="pkt-49-s3-a"
                  r="4.2"
                  fill="#FDBA74"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity={0}
                  filter="url(#obj49-glow)"
                />
                <circle
                  className="pkt-49-s3-b"
                  r="3.8"
                  fill="#EA580C"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  opacity={0}
                  filter="url(#obj49-glow)"
                />
              </>
            )}
          </g>

          {/* CENTER HUB → PURPLE TIMELINE DOWNWARD RIBBON ARROW */}
          <g>
            <path d={connectors.downPath} stroke="url(#obj49-grad-down)" strokeWidth="11" fill="none" strokeLinecap="butt" />
            <path d={connectors.downPath} stroke="#E9D5FF" strokeWidth="7.4" fill="none" strokeLinecap="butt" />
            <polygon points={connectors.downArrowFill} fill="#E9D5FF" />
            <path d={connectors.downArrowStroke} fill="none" stroke="#7D3FA0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path
              id="beam-49-down"
              d={connectors.downPath}
              stroke="url(#obj49-grad-down)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            {animationsEnabled && (
              <circle
                className="pkt-49-down-a"
                r="4"
                fill="#C084FC"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                opacity={0}
                filter="url(#obj49-glow)"
              />
            )}
          </g>
        </svg>
      )}

      {/* ====================================================================
          1. TOP 3 EQUAL PARALLEL VERTICAL EVIDENCE STREAM CONTAINERS
         ==================================================================== */}
      <div className="relative z-20 w-full grid grid-cols-1 lg:grid-cols-3 gap-4 xl:gap-5 items-stretch">
        {STREAMS.map(({ id, kicker, heading, tone, HeaderIcon, items }) => {
          const style = STREAM_TONES[tone];
          const sectionRef =
            id === 's1' ? stream1Ref : id === 's2' ? stream2Ref : stream3Ref;

          return (
            <section
              key={id}
              ref={sectionRef}
              className={`rounded-[14px] border-2 ${style.panel} flex flex-col overflow-hidden`}
            >
              {/* Colored Stream Header */}
              <div
                className={`bg-gradient-to-r ${style.header} px-4 py-2 flex items-center gap-3 text-white shrink-0`}
              >
                <HeaderIcon />
                <div className="leading-tight">
                  <div className="text-[10.5px] font-extrabold tracking-[0.06em] uppercase text-white/90">
                    {kicker}
                  </div>
                  <h2 className="text-[13px] xl:text-[13.5px] font-black tracking-[0.03em] uppercase text-white">
                    {heading}
                  </h2>
                </div>
              </div>

              {/* 4 Stacked Source Cards + Double Vertical Pipeline Couplings */}
              <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between">
                {items.map(({ title, detail, conceptId, step, trapLabel, Icon }, idx) => (
                  <React.Fragment key={title}>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1.5, scale: 1.006 }}
                      whileTap={{ scale: 0.992 }}
                      onClick={() => onSelectConcept(byId(conceptId), step)}
                      className={`group relative w-full rounded-[10px] border-[1.6px] ${style.cardBorder} bg-white px-3 py-2 text-left shadow-[0_2px_6px_rgba(15,23,42,0.04)] hover:shadow-md transition-all cursor-pointer flex items-center gap-2.5`}
                    >
                      {renderCardBadges(conceptId, trapLabel)}
                      <Icon />
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[12.5px] font-extrabold text-[#0F172A] leading-tight transition-colors ${style.titleHover}`}
                        >
                          {title}
                        </div>
                        <div className="text-[10.8px] font-medium text-[#475569] leading-snug mt-0.5">
                          {detail}
                        </div>
                      </div>
                    </motion.button>

                    {/* Double Vertical Pipe Coupling (matches 4.9 infographic) */}
                    {idx < items.length - 1 && (
                      <div className="flex justify-center py-0" aria-hidden="true">
                        <svg viewBox="0 0 18 11" className="w-[18px] h-[11px] overflow-visible">
                          <rect x="4" y="0" width="10" height="11" fill={style.pipeFill} />
                          <line x1="4" y1="0" x2="4" y2="11" stroke={style.pipeStroke} strokeWidth="1.6" />
                          <line x1="9" y1="0" x2="9" y2="11" stroke={style.pipeStroke} strokeWidth="1" opacity="0.55" />
                          <line x1="14" y1="0" x2="14" y2="11" stroke={style.pipeStroke} strokeWidth="1.6" />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ====================================================================
          2. CENTERED CORRELATION & NTP TIME SYNCHRONIZATION HUB
         ==================================================================== */}
      <div className="relative z-20 w-full flex justify-center mt-5 mb-6 lg:mt-[24px] lg:mb-[26px]">
        <motion.button
          ref={hubRef}
          type="button"
          whileHover={{ y: -1.5, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onSelectConcept(byId('49-siem-dashboards-reports'), 0)}
          className="group relative rounded-[12px] border-[1.7px] border-[#0E8A86]/55 hover:border-[#0E8A86] bg-white/95 px-5 py-2.5 shadow-[0_6px_20px_rgba(14,138,134,0.12)] hover:shadow-[0_8px_24px_rgba(14,138,134,0.18)] transition-all cursor-pointer text-center"
          title="Click to open NTP Time Synchronization & Selective SIEM Logging"
        >
          {renderCardBadges('49-siem-dashboards-reports', 'NTP UDP 123')}

          <div className="text-[13px] sm:text-[14px] font-black tracking-[0.03em] uppercase text-[#111C2D] group-hover:text-[#0E8A86] transition-colors leading-tight">
            CENTRALIZED CORRELATION &amp; ANALYSIS
          </div>
          <div className="mt-0.5 flex items-center justify-center gap-1.5 text-[11px] font-bold tracking-[0.03em] text-[#334155]">
            <span>(NTP / TIME SYNCHRONIZATION)</span>
            {/* Bespoke Animated NTP Clock + Sync Arrows (1:1 with 4.9 .jpg) */}
            <svg viewBox="0 0 42 20" className="w-[42px] h-[20px] shrink-0" fill="none" aria-hidden="true">
              {/* Ticking NTP Clock */}
              <circle cx="10" cy="10" r="7.5" fill="#E6F7F5" stroke="#0E8A86" strokeWidth="1.6" />
              <line x1="10" y1="10" x2="10" y2="5.8" stroke="#111C2D" strokeWidth="1.6" strokeLinecap="round" />
              <line
                x1="10"
                y1="10"
                x2="13.8"
                y2="10"
                stroke="#0E8A86"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="ntp-clock-hand"
              />
              <circle cx="10" cy="10" r="1.2" fill="#0F172A" />

              {/* Rotating Dual Sync Arrows */}
              <g className="ntp-sync-arrows">
                <path
                  d="M27.2 6.8A5.4 5.4 0 0 1 35.8 7.6"
                  stroke="#0E8A86"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M34.2 5.2L36.2 7.8L33.2 8.4"
                  stroke="#0E8A86"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M35.8 13.2A5.4 5.4 0 0 1 27.2 12.4"
                  stroke="#1E64B5"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M28.8 14.8L26.8 12.2L29.8 11.6"
                  stroke="#1E64B5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </motion.button>
      </div>

      {/* ====================================================================
          3. FULL-WIDTH PURPLE CONTAINER — CORRELATED ATTACK TIMELINE
         ==================================================================== */}
      <section
        ref={timelinePanelRef}
        className="relative z-20 w-full rounded-[14px] border-2 border-[#7D3FA0] bg-[#F5ECFC]/95 shadow-[0_6px_22px_rgba(125,63,160,0.11)] overflow-hidden"
      >
        {/* Full-Width Centered Purple Header Bar */}
        <div className="bg-gradient-to-r from-[#6B2D91] via-[#7D3FA0] to-[#8A48B3] px-4 py-2 text-center text-white">
          <h2 className="text-[13px] sm:text-[13.5px] font-extrabold tracking-[0.04em]">
            CORRELATED ATTACK TIMELINE (NTP Synchronized)
          </h2>
        </div>

        <div className="px-3.5 sm:px-5 pt-2.5 pb-3.5">
          {/* Numbered Horizontal Timeline Arrow (1 -> 2 -> 3) DOM-aligned to Cards */}
          <div
            ref={timelineTrackWrapRef}
            className="hidden md:block relative w-full h-[30px] mb-1.5 pointer-events-none"
          >
            {timelineTrack.width > 0 && timelineTrack.linePath && (
              <svg
                width={timelineTrack.width}
                height={timelineTrack.height}
                viewBox={`0 0 ${timelineTrack.width} ${timelineTrack.height}`}
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="obj49-grad-tl"
                    x1={0}
                    y1={15}
                    x2={timelineTrack.width}
                    y2={15}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#9333EA" />
                    <stop offset="50%" stopColor="#7D3FA0" />
                    <stop offset="100%" stopColor="#6B2D91" />
                  </linearGradient>
                  <filter id="obj49-tl-glow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Main horizontal timeline shaft */}
                <path
                  id="beam-49-timeline"
                  d={timelineTrack.linePath}
                  stroke="url(#obj49-grad-tl)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Crisp right arrowhead */}
                <polygon points={timelineTrack.arrowPoints} fill="#6B2D91" />

                {/* Glowing GSAP packets layered BEHIND the 1, 2, 3 circle badges */}
                {animationsEnabled && (
                  <>
                    <circle
                      className="pkt-49-tl-a"
                      r="4.5"
                      fill="#E9D5FF"
                      stroke="#6B2D91"
                      strokeWidth="1.5"
                      opacity={0}
                      filter="url(#obj49-tl-glow)"
                    />
                    <circle
                      className="pkt-49-tl-b"
                      r="4"
                      fill="#C084FC"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      opacity={0}
                      filter="url(#obj49-tl-glow)"
                    />
                  </>
                )}

                {/* Numbered Badges 1, 2, 3 centered directly above each card */}
                {timelineTrack.nodes.map((node) => (
                  <g key={node.n} transform={`translate(${node.x}, 15)`}>
                    <circle r="11.5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="2.2" />
                    <text
                      x="0"
                      y="4.2"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fill="#FFFFFF"
                    >
                      {node.n}
                    </text>
                  </g>
                ))}
              </svg>
            )}
          </div>

          {/* 3 Crisp Correlated Attack Timeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
            {TIMELINE_CARDS.map(({ num, title, detail, conceptId, step, Icon }, idx) => {
              const cardRef =
                idx === 0 ? tlCard1Ref : idx === 1 ? tlCard2Ref : tlCard3Ref;

              return (
                <motion.button
                  key={num}
                  ref={cardRef}
                  type="button"
                  whileHover={{ y: -1.5, scale: 1.006 }}
                  whileTap={{ scale: 0.992 }}
                  onClick={() => onSelectConcept(byId(conceptId), step)}
                  className="group relative rounded-[10px] border-[1.6px] border-[#7D3FA0]/70 hover:border-[#6B2D91] bg-white px-3.5 py-2.5 text-left shadow-[0_2px_6px_rgba(125,63,160,0.06)] hover:shadow-md transition-all cursor-pointer flex items-center gap-3"
                >
                  {renderCardBadges(conceptId)}
                  <Icon />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[12.5px] font-extrabold text-[#0F172A] leading-tight group-hover:text-[#7D3FA0] transition-colors">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[10.8px] font-medium text-[#475569] leading-snug">
                      {detail}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

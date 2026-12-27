import React from 'react';

export const CompTiaShieldLogo: React.FC<{ className?: string }> = ({ className = 'w-[94px] h-[108px]' }) => (
  <svg viewBox="0 0 110 126" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="CompTIA Security+ Shield">
    <defs>
      <linearGradient id="comptiaShieldGrad" x1="55" y1="4" x2="55" y2="122" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D61A34" />
        <stop offset="55%" stopColor="#C8102E" />
        <stop offset="100%" stopColor="#9B0B21" />
      </linearGradient>
      <filter id="shieldDrop" x="-10%" y="-8%" width="120%" height="122%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#111C2D" floodOpacity="0.22" />
      </filter>
    </defs>
    {/* Outer shield silhouette */}
    <path
      d="M55 4L103 18.5V60.5C103 91.5 82.8 111.8 55 122C27.2 111.8 7 91.5 7 60.5V18.5L55 4Z"
      fill="url(#comptiaShieldGrad)"
      filter="url(#shieldDrop)"
    />
    {/* Crisp white inner border */}
    <path
      d="M55 10.5L96.5 23.2V60.2C96.5 87.2 79 105.5 55 114.8C31 105.5 13.5 87.2 13.5 60.2V23.2L55 10.5Z"
      stroke="rgba(255,255,255,0.88)"
      strokeWidth="2.2"
      fill="none"
    />
    {/* Horizontal ribbon band behind Security+ */}
    <rect x="6" y="45" width="98" height="26" rx="2.5" fill="#C8102E" />
    <path d="M6 45H104" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <path d="M6 71H104" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
    {/* CompTIA micro label */}
    <text
      x="55"
      y="37"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="Inter, sans-serif"
      fontSize="11.5"
      fontWeight="700"
      letterSpacing="0.02em"
    >
      CompTIA.
    </text>
    {/* Bold Security+ label */}
    <text
      x="55"
      y="63.5"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="Inter, sans-serif"
      fontSize="17.5"
      fontWeight="800"
      letterSpacing="-0.02em"
    >
      Security+
    </text>
    {/* White padlock at bottom */}
    <path
      d="M47.5 87.5V82.5C47.5 78.35 50.85 75 55 75C59.15 75 62.5 78.35 62.5 82.5V87.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <rect x="44" y="87" width="22" height="16.5" rx="3" stroke="#FFFFFF" strokeWidth="2.3" fill="none" />
    <circle cx="55" cy="94" r="2" fill="#FFFFFF" />
    <path d="M55 95.5V99" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* Column Header Micro-Icons */
export const DataSourcesHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none">
    <ellipse cx="11.5" cy="7.5" rx="7.5" ry="3" stroke="#FFFFFF" strokeWidth="1.8" fill="rgba(255,255,255,0.15)" />
    <path d="M4 7.5V19.5C4 21.15 7.36 22.5 11.5 22.5C12.5 22.5 13.45 22.4 14.3 22.25" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M19 7.5V13.5" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M4 13.5C4 15.15 7.36 16.5 11.5 16.5C12.9 16.5 14.2 16.35 15.3 16.1" stroke="#FFFFFF" strokeWidth="1.6" />
    <rect x="16.5" y="16.5" width="8" height="7" rx="1.6" fill="#FFFFFF" />
    <path d="M18.3 16.5V14.6C18.3 13.4 19.3 12.4 20.5 12.4C21.7 12.4 22.7 13.4 22.7 14.6V16.5" stroke="#FFFFFF" strokeWidth="1.7" />
    <circle cx="20.5" cy="19.8" r="1.1" fill="#1E64B5" />
  </svg>
);

export const IngestionHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none">
    <path d="M4 22H24" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M5 17.5L10.5 11.5L15 15L22.5 7.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10.5" cy="11.5" r="2.2" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.7" />
    <circle cx="15" cy="15" r="2.2" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.7" />
    <circle cx="22.5" cy="7.5" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const CorrelationHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none">
    <circle cx="13" cy="14" r="4.2" stroke="#FFFFFF" strokeWidth="1.8" />
    <path d="M13 7.2V9.3M13 18.7V20.8M6.2 14H8.3M17.7 14H19.8M8.2 9.2L9.7 10.7M16.3 17.3L17.8 18.8M17.8 9.2L16.3 10.7M9.7 17.3L8.2 18.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="22.5" cy="7.5" r="2" fill="#FFFFFF" />
    <circle cx="23.5" cy="18.5" r="1.8" fill="#FFFFFF" />
    <path d="M18.5 11.5L21 9M19.5 16L22 17.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const TunedOutputsHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none">
    <path d="M4.5 6.5H20.5L14.5 14V21.5L10.5 19.5V14L4.5 6.5Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(255,255,255,0.14)" />
    <path d="M21 15L25 16.5V20C25 22.3 23.2 23.9 21 24.8C18.8 23.9 17 22.3 17 20V16.5L21 15Z" fill="#FFFFFF" />
    <path d="M19.6 19.8L20.7 21L22.6 18.8" stroke="#7D3FA0" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Column 1 — Blue Duotone Flat-Vector Card Icons */
export const EndpointsIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none">
    {/* Laptop screen */}
    <rect x="6" y="7" width="32" height="22" rx="3" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="2.2" />
    <rect x="9.5" y="10.5" width="25" height="15" rx="1.2" fill="#FFFFFF" />
    <path d="M13 15.5H23M13 19.5H20" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
    {/* Laptop base */}
    <path d="M2.5 31.5H41.5L39 36.5H5L2.5 31.5Z" fill="#60A5FA" stroke="#1E40AF" strokeWidth="2" strokeLinejoin="round" />
    {/* Overlapping shield badge */}
    <path
      d="M42.5 15L52 18.5V27C52 33.4 47.9 37.8 42.5 40C37.1 37.8 33 33.4 33 27V18.5L42.5 15Z"
      fill="#2563EB"
      stroke="#1E3A8A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M42.5 18.8L48.5 21V26.8C48.5 31.2 45.8 34.4 42.5 36V18.8Z" fill="#60A5FA" />
  </svg>
);

export const NetworkDevicesIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none">
    {/* Wi-Fi arcs */}
    <path d="M20 13C24.5 9.2 31.5 9.2 36 13" stroke="#2563EB" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M23.5 17C26.2 14.8 29.8 14.8 32.5 17" stroke="#3B82F6" strokeWidth="2.3" strokeLinecap="round" />
    <circle cx="28" cy="20.5" r="2" fill="#1D4ED8" />
    {/* Antennas */}
    <path d="M15 26L11 10" stroke="#1E40AF" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="11" cy="9.5" r="2.2" fill="#60A5FA" stroke="#1E40AF" strokeWidth="1.6" />
    <path d="M41 26L45 10" stroke="#1E40AF" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="45" cy="9.5" r="2.2" fill="#60A5FA" stroke="#1E40AF" strokeWidth="1.6" />
    {/* Router body */}
    <rect x="6" y="25" width="44" height="14" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.2" />
    <rect x="10" y="28.5" width="36" height="7" rx="2" fill="#DBEAFE" />
    <circle cx="15" cy="32" r="2" fill="#1D4ED8" />
    <circle cx="22" cy="32" r="2" fill="#2563EB" />
    <circle cx="29" cy="32" r="2" fill="#60A5FA" />
    <rect x="36" y="30.5" width="7" height="3" rx="1.2" fill="#1E40AF" />
  </svg>
);

export const CloudServicesIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none">
    {/* Cloud silhouette */}
    <path
      d="M15.5 34H39.5C44.5 34 48.5 30.2 48.5 25.5C48.5 21.1 45 17.5 40.5 17.1C39.2 11.4 34 7.2 27.8 7.2C22.4 7.2 17.8 10.4 16 15C11.2 15.6 7.5 19.6 7.5 24.5C7.5 29.8 11.1 34 15.5 34Z"
      fill="#DBEAFE"
      stroke="#1E40AF"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Gear inside cloud */}
    <circle cx="24" cy="22.5" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
    <path d="M24 15.5V18M24 27V29.5M17 22.5H19.5M28.5 22.5H31M19 17.5L20.8 19.3M27.2 25.7L29 27.5M29 17.5L27.2 19.3M20.8 25.7L19 27.5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    {/* Padlock on lower right */}
    <path d="M36.5 26.5V23.8C36.5 21.8 38.1 20.2 40.1 20.2C42.1 20.2 43.7 21.8 43.7 23.8V26.5" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="34" y="26.2" width="12.2" height="10.5" rx="2.2" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
    <circle cx="40.1" cy="31.2" r="1.4" fill="#FFFFFF" />
  </svg>
);

export const ServersAppsIcon: React.FC = () => (
  <svg viewBox="0 0 56 48" className="w-12 h-10 shrink-0" fill="none">
    {/* Server tower */}
    <path d="M9 11L23 6V39L9 43V11Z" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M23 6L33 9.5V41L23 39V6Z" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M13 15.5L19.5 13.5M13 21.5L19.5 19.5M13 27.5L19.5 25.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <circle cx="16" cy="34.5" r="2" fill="#DBEAFE" />
    {/* App/DB sheet */}
    <rect x="29" y="18" width="19" height="23" rx="2.5" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2" />
    <path d="M33.5 24H43.5M33.5 29H43.5M33.5 34H40" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* Column 3 — Orange Mini Sub-Card Icons */
export const RuleBasedIcon: React.FC = () => (
  <svg viewBox="0 0 46 46" className="w-10 h-10 shrink-0" fill="none">
    <rect x="7" y="7" width="23" height="29" rx="3" fill="#FFEDD5" stroke="#C2410C" strokeWidth="2" />
    <rect x="13" y="4.5" width="11" height="5" rx="1.5" fill="#EA580C" />
    <path d="M12 16H24M12 21.5H21M12 27H18" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
    {/* Magnifying glass */}
    <circle cx="31" cy="29" r="7.5" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.2" />
    <path d="M28 29L30.2 31.2L34.5 26.8" stroke="#EA580C" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M36.5 34.5L41.5 39.5" stroke="#C2410C" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const AnomalyDetectionIcon: React.FC = () => (
  <svg viewBox="0 0 46 46" className="w-10 h-10 shrink-0" fill="none">
    <path d="M4 21H12L15.5 12L20 30L24 16L27.5 21H34" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="22" cy="21" r="12" stroke="#C2410C" strokeWidth="2.3" fill="rgba(255,237,213,0.35)" />
    <path d="M31 30L40.5 39.5" stroke="#C2410C" strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="35.5" cy="11.5" r="2.2" fill="#F97316" />
    <circle cx="9.5" cy="34.5" r="2" fill="#F97316" />
  </svg>
);

export const ThreatIntelIcon: React.FC = () => (
  <svg viewBox="0 0 46 46" className="w-10 h-10 shrink-0" fill="none">
    {/* Outer nodes */}
    <path d="M23 6V12M23 34V40M6 23H12M34 23H40M11 11L15 15M31 31L35 35M35 11L31 15M15 31L11 35" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="23" cy="6" r="2.4" fill="#C2410C" />
    <circle cx="23" cy="40" r="2.4" fill="#C2410C" />
    <circle cx="6" cy="23" r="2.4" fill="#C2410C" />
    <circle cx="40" cy="23" r="2.4" fill="#C2410C" />
    <circle cx="11" cy="11" r="2" fill="#F97316" />
    <circle cx="35" cy="11" r="2" fill="#F97316" />
    <circle cx="11" cy="35" r="2" fill="#F97316" />
    <circle cx="35" cy="35" r="2" fill="#F97316" />
    {/* Center threat shield */}
    <path d="M23 12.5L32 16V23.5C32 28.8 28.2 32.5 23 34.5C17.8 32.5 14 28.8 14 23.5V16L23 12.5Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M23 18.5V24.5" stroke="#C2410C" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="23" cy="28" r="1.4" fill="#C2410C" />
  </svg>
);

/* Column 4 — Purple Duotone Output Card Icons */
export const AutomatedQuarantineIcon: React.FC = () => (
  <svg viewBox="0 0 54 48" className="w-12 h-10 shrink-0" fill="none">
    <path
      d="M23 5L39 11V24C39 33.5 32.5 40.2 23 43.5C13.5 40.2 7 33.5 7 24V11L23 5Z"
      fill="#E9D5FF"
      stroke="#6B21A8"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path d="M16 23.5L21 28.5L30.5 18.5" stroke="#7E22CE" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Padlock on lower right */}
    <path d="M36.5 28V25C36.5 23 38.1 21.4 40.1 21.4C42.1 21.4 43.7 23 43.7 25V28" stroke="#581C87" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="33.5" y="28" width="13.2" height="11.5" rx="2.4" fill="#9333EA" stroke="#581C87" strokeWidth="2" />
    <circle cx="40.1" cy="33.5" r="1.5" fill="#FFFFFF" />
  </svg>
);

export const SocEscalationIcon: React.FC = () => (
  <svg viewBox="0 0 54 48" className="w-12 h-10 shrink-0" fill="none">
    {/* Headset arc */}
    <path d="M14 21C14 13.8 19.5 8.5 26 8.5C32.5 8.5 38 13.8 38 21" stroke="#6B21A8" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="11" y="18.5" width="4.5" height="8" rx="2" fill="#9333EA" stroke="#581C87" strokeWidth="1.6" />
    <rect x="36.5" y="18.5" width="4.5" height="8" rx="2" fill="#9333EA" stroke="#581C87" strokeWidth="1.6" />
    {/* Analyst head */}
    <circle cx="26" cy="20.5" r="8" fill="#F3E8FF" stroke="#6B21A8" strokeWidth="2.2" />
    {/* Mic boom */}
    <path d="M38 25C36 28.5 32 29.5 28 29.5" stroke="#581C87" strokeWidth="2" strokeLinecap="round" />
    {/* Shoulders */}
    <path d="M11 42C11 35.5 17.5 31.5 26 31.5C34.5 31.5 41 35.5 41 42" fill="#C084FC" stroke="#6B21A8" strokeWidth="2.2" strokeLinecap="round" />
    {/* Alert speech dot */}
    <circle cx="43.5" cy="11.5" r="5" fill="#9333EA" stroke="#581C87" strokeWidth="1.6" />
    <path d="M43.5 9.2V12" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="43.5" cy="14" r="0.9" fill="#FFFFFF" />
  </svg>
);

export const IncidentTicketingIcon: React.FC = () => (
  <svg viewBox="0 0 54 48" className="w-12 h-10 shrink-0" fill="none">
    {/* Notification bell */}
    <path
      d="M21 10C15 10 11.5 14.5 11.5 20.5V27.5L8 32H34L30.5 27.5V20.5C30.5 14.5 27 10 21 10Z"
      fill="#C084FC"
      stroke="#6B21A8"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M17.5 32.5C18 35 19.3 36.2 21 36.2C22.7 36.2 24 35 24.5 32.5" stroke="#6B21A8" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="30" cy="11.5" r="4.8" fill="#9333EA" stroke="#FFFFFF" strokeWidth="1.5" />
    <path d="M30 9.3V12" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="30" cy="13.8" r="0.85" fill="#FFFFFF" />
    {/* Ticket stub */}
    <g transform="translate(27, 25) rotate(-18)">
      <rect x="0" y="4" width="21" height="13" rx="2.5" fill="#F3E8FF" stroke="#6B21A8" strokeWidth="2" />
      <path d="M6.5 4.5V16.5" stroke="#9333EA" strokeWidth="1.6" strokeDasharray="2.5 2" />
      <path d="M10.5 9H17M10.5 12.5H15.5" stroke="#7E22CE" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  </svg>
);

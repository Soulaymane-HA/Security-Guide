import React from 'react';
import {
  Shield,
  Network,
  Cloud,
  Server,
  Lock,
  KeyRound,
  Bug,
  Radar,
  AlertTriangle,
  ClipboardCheck,
  Globe,
  Users,
  Flame,
  Layers,
  Clock,
  Terminal,
  Cpu,
  Database,
  FileCheck2,
  Zap,
} from 'lucide-react';
import { AccentColor, VisualIconKey } from '../data/types';
import {
  EndpointsIcon,
  NetworkDevicesIcon,
  CloudServicesIcon,
  ServersAppsIcon,
  RuleBasedIcon,
  AnomalyDetectionIcon,
  ThreatIntelIcon,
  AutomatedQuarantineIcon,
  SocEscalationIcon,
} from './MockupIcons';

const COLOR_BOX: Record<AccentColor, string> = {
  blue: 'bg-blue-50 border-blue-200 text-[#1E64B5]',
  teal: 'bg-teal-50 border-teal-200 text-[#0E8A86]',
  orange: 'bg-orange-50 border-orange-200 text-[#DF6B27]',
  purple: 'bg-purple-50 border-purple-200 text-[#7D3FA0]',
  amber: 'bg-amber-50 border-amber-300 text-[#D97706]',
};

const ICON_MAP: Record<VisualIconKey, React.FC<{ className?: string }>> = {
  shield: Shield,
  network: Network,
  cloud: Cloud,
  server: Server,
  lock: Lock,
  key: KeyRound,
  bug: Bug,
  radar: Radar,
  alert: AlertTriangle,
  clipboard: ClipboardCheck,
  globe: Globe,
  users: Users,
  flame: Flame,
  layers: Layers,
  clock: Clock,
  terminal: Terminal,
  cpu: Cpu,
  database: Database,
  filecheck: FileCheck2,
  zap: Zap,
};

export const ConceptVisualBadge: React.FC<{
  conceptId: string;
  size?: 'sm' | 'md';
  visualIcon?: VisualIconKey;
  color?: AccentColor;
}> = ({ conceptId, size = 'md', visualIcon, color = 'blue' }) => {
  const wrapClass =
    size === 'sm'
      ? 'w-9 h-9 rounded-lg flex items-center justify-center shrink-0 overflow-hidden p-1 border'
      : 'w-12 h-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1 border';

  // Custom Objective 4.4 duotone SVGs & Nano Banana transparent sprites
  switch (conceptId) {
    case 'endpoints':
      return (
        <div className={`${wrapClass} bg-blue-50 border-blue-200`}>
          <div className={size === 'sm' ? 'scale-[0.65]' : 'scale-[0.82]'}>
            <EndpointsIcon />
          </div>
        </div>
      );
    case 'network-devices':
      return (
        <div className={`${wrapClass} bg-blue-50 border-blue-200`}>
          <div className={size === 'sm' ? 'scale-[0.65]' : 'scale-[0.82]'}>
            <NetworkDevicesIcon />
          </div>
        </div>
      );
    case 'cloud-services':
      return (
        <div className={`${wrapClass} bg-blue-50 border-blue-200`}>
          <div className={size === 'sm' ? 'scale-[0.65]' : 'scale-[0.82]'}>
            <CloudServicesIcon />
          </div>
        </div>
      );
    case 'servers-apps':
      return (
        <div className={`${wrapClass} bg-blue-50 border-blue-200`}>
          <div className={size === 'sm' ? 'scale-[0.65]' : 'scale-[0.82]'}>
            <ServersAppsIcon />
          </div>
        </div>
      );
    case 'ingestion-ntp':
      return (
        <div className={`${wrapClass} bg-teal-50 border-teal-200`}>
          <img src="/assets/ingestion-funnel.png" alt="NTP Funnel" className="w-full h-full object-contain" />
        </div>
      );
    case 'siem-correlation':
      return (
        <div className={`${wrapClass} bg-orange-50 border-orange-200`}>
          <img src="/assets/siem-brain.png" alt="SIEM Brain" className="w-full h-full object-contain" />
        </div>
      );
    case 'rule-based':
      return (
        <div className={`${wrapClass} bg-orange-50 border-orange-200`}>
          <div className={size === 'sm' ? 'scale-[0.7]' : 'scale-[0.85]'}>
            <RuleBasedIcon />
          </div>
        </div>
      );
    case 'anomaly-detection':
      return (
        <div className={`${wrapClass} bg-amber-50 border-amber-300`}>
          <div className={size === 'sm' ? 'scale-[0.7]' : 'scale-[0.85]'}>
            <AnomalyDetectionIcon />
          </div>
        </div>
      );
    case 'threat-intel':
      return (
        <div className={`${wrapClass} bg-orange-50 border-orange-200`}>
          <div className={size === 'sm' ? 'scale-[0.7]' : 'scale-[0.85]'}>
            <ThreatIntelIcon />
          </div>
        </div>
      );
    case 'automated-quarantine':
      return (
        <div className={`${wrapClass} bg-purple-50 border-purple-200`}>
          <div className={size === 'sm' ? 'scale-[0.65]' : 'scale-[0.82]'}>
            <AutomatedQuarantineIcon />
          </div>
        </div>
      );
    case 'soc-ticketing':
      return (
        <div className={`${wrapClass} bg-purple-50 border-purple-200`}>
          <div className={size === 'sm' ? 'scale-[0.65]' : 'scale-[0.82]'}>
            <SocEscalationIcon />
          </div>
        </div>
      );
    default: {
      const Icon = visualIcon ? ICON_MAP[visualIcon] : Shield;
      return (
        <div className={`${wrapClass} ${COLOR_BOX[color] ?? COLOR_BOX.blue}`}>
          <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
        </div>
      );
    }
  }
};

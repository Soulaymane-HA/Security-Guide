import { AccentColor } from './types';

export interface DomainInfo {
  number: 1 | 2 | 3 | 4 | 5;
  shortName: string;
  title: string;
  weight: number;
  weightLabel: string;
  color: AccentColor;
  hex: string;
  objectiveCodes: string[];
}

export const SY0701_DOMAINS: DomainInfo[] = [
  {
    number: 1,
    shortName: 'General Security',
    title: 'General Security Concepts',
    weight: 12,
    weightLabel: '12%',
    color: 'blue',
    hex: '#1E64B5',
    objectiveCodes: ['1.1', '1.2', '1.3', '1.4'],
  },
  {
    number: 2,
    shortName: 'Threats & Vulns',
    title: 'Threats, Vulnerabilities & Mitigations',
    weight: 22,
    weightLabel: '22%',
    color: 'orange',
    hex: '#C8232C',
    objectiveCodes: ['2.1', '2.2', '2.3', '2.4', '2.5'],
  },
  {
    number: 3,
    shortName: 'Architecture',
    title: 'Security Architecture',
    weight: 18,
    weightLabel: '18%',
    color: 'teal',
    hex: '#0E8A86',
    objectiveCodes: ['3.1', '3.2', '3.3', '3.4'],
  },
  {
    number: 4,
    shortName: 'Security Ops',
    title: 'Security Operations',
    weight: 28,
    weightLabel: '28%',
    color: 'amber',
    hex: '#DF6B27',
    objectiveCodes: ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9'],
  },
  {
    number: 5,
    shortName: 'Governance & Risk',
    title: 'Security Program Management & Oversight',
    weight: 20,
    weightLabel: '20%',
    color: 'purple',
    hex: '#7D3FA0',
    objectiveCodes: ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6'],
  },
];

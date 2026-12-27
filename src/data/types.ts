export type AccentColor = 'blue' | 'teal' | 'orange' | 'purple' | 'amber';
export type SchemaType = 'flow' | 'compare' | 'stack' | 'timeline';

export type VisualIconKey =
  | 'shield'
  | 'network'
  | 'cloud'
  | 'server'
  | 'lock'
  | 'key'
  | 'bug'
  | 'radar'
  | 'alert'
  | 'clipboard'
  | 'globe'
  | 'users'
  | 'flame'
  | 'layers'
  | 'clock'
  | 'terminal'
  | 'cpu'
  | 'database'
  | 'filecheck'
  | 'zap';

export interface SchemaStep {
  id: string;
  title: string;
  badge: string;
  packetLabel?: string;
  metric?: string;
  detail: string;
  examHint?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DeepDiveConcept {
  id: string;
  title: string;
  subtitle: string;
  column: string;
  color: AccentColor;
  schemaType: SchemaType;
  visualIcon?: VisualIconKey;
  isMissingFromBase?: boolean;
  isExamTrap?: boolean;
  hotspotCoords?: { x: number; y: number };
  summary: string;
  videoTitle?: string;
  videoUrl?: string;
  videoDuration?: string;
  steps: SchemaStep[];
  messerNotes: { heading: string; bullets: string[] }[];
  examTrap?: string;
  quiz: QuizQuestion;
}

export interface AuditCorrection {
  id: string;
  severity: 'critical' | 'typo' | 'missing';
  title: string;
  detail: string;
}

export interface ObjectiveModule {
  code: string;
  domainNumber: 1 | 2 | 3 | 4 | 5;
  domainTitle: string;
  domainWeight: string;
  title: string;
  subtitle: string;
  baseImagePath: string;
  examFocus: string;
  auditCorrections: AuditCorrection[];
  concepts: DeepDiveConcept[];
}

export interface MesserLesson {
  title: string;
  duration: string;
  wordCount: string;
  messerPage: string;
  youtubeUrl: string;
  overview: string;
  sections: { heading: string; bullets: string[] }[];
}

export type MesserLessonsMap = Record<string, MesserLesson[]>;

export interface BespokeStageProps {
  onSelectConcept: (concept: DeepDiveConcept, initialStep?: number) => void;
  animationsEnabled: boolean;
  showExamTraps: boolean;
  masteredIds: string[];
}

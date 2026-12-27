import { ObjectiveModule } from '../../types';
import { OBJECTIVE_44_CONCEPTS, OBJECTIVE_44_META } from '../../objective44';

export const OBJ_4_4: ObjectiveModule = {
  code: '4.4',
  domainNumber: 4,
  domainTitle: OBJECTIVE_44_META.domainTitle,
  domainWeight: '28%',
  title: OBJECTIVE_44_META.title,
  subtitle: OBJECTIVE_44_META.subtitle,
  baseImagePath: OBJECTIVE_44_META.baseImagePath,
  examFocus: OBJECTIVE_44_META.examFocus,
  auditCorrections: [
    {
      id: '4.4-c1',
      severity: 'critical',
      title: 'False Negatives Are Far Worse Than False Positives',
      detail:
        'Alert fatigue from False Positives is noisy, but a False Negative means a real breach slips completely undetected (~9-month average dwell time).',
    },
    {
      id: '4.4-c2',
      severity: 'missing',
      title: '6 Major Prof Messer 4.4 Tools Added via Interactive Level-2 Theatres',
      detail:
        'SCAP (scap.nist.gov), CIS Benchmarks, Agent-Based vs. Agentless Compliance, 3-State DLP, SNMP MIB/OID (UDP 161/162) + NetFlow/SPAN/TAP, and ~9-Month Dwell Time.',
    },
  ],
  concepts: OBJECTIVE_44_CONCEPTS,
};

export type AccentColor = 'blue' | 'teal' | 'orange' | 'purple' | 'amber';
export type SchemaType = 'flow' | 'compare' | 'stack' | 'timeline';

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
  column: 'sources' | 'ingestion' | 'correlation' | 'outputs' | 'missing';
  color: AccentColor;
  schemaType: SchemaType;
  isMissingFromBase?: boolean;
  isExamTrap?: boolean;
  hotspotCoords?: { x: number; y: number };
  summary: string;
  videoTitle: string;
  videoUrl: string;
  videoDuration: string;
  steps: SchemaStep[];
  messerNotes: { heading: string; bullets: string[] }[];
  examTrap?: string;
  quiz: QuizQuestion;
}

export const OBJECTIVE_44_META = {
  code: '4.4',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.4: SECURITY MONITORING & ALERTING',
  subtitle: 'CompTIA Security+ Baseline Architecture',
  baseImagePath: '/images/4.4-Security-Alerting-and-Monitoring.jpg',
  examFocus:
    'SIEM consolidates & correlates NTP-synced logs across the enterprise; pair it with SCAP, CIS Benchmarks, Agent/Agentless checks, DLP, SNMP (UDP 161/162), and NetFlow/SPAN/TAP—and always tune for False Negatives & ~9-month breach dwell time.',
  videos: [
    {
      title: 'Security Monitoring',
      duration: '10:27',
      words: '1,916 words',
      url: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
      messerPage:
        'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-monitoring-sy0-701/',
      overview:
        'Continuous monitoring, dashboards, key monitoring targets, SIEM log consolidation & correlation, continuous scanning, actionable vs. ad hoc reporting, 9-month dwell time, real-time alerting, quarantine, and false positives vs. false negatives.',
    },
    {
      title: 'Security Tools',
      duration: '14:06',
      words: '2,408 words',
      url: 'https://www.youtube.com/watch?v=nNiNTviiacU',
      messerPage:
        'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/security-tools-sy0-701/',
      overview:
        'SCAP (NIST), CIS Security Benchmarks, Agent-Based vs. Agentless compliance checks, SIEM forensics, Antivirus/Anti-Malware, Endpoint/Network/Cloud DLP, SNMP (MIB/OID, UDP 161 polling vs. UDP 162 traps), NetFlow (Probes, Collectors, SPAN, Taps), and Vulnerability Scanners.',
    },
  ],
  auditCorrections: [
    {
      id: 'trap-soc-typo',
      severity: 'typo' as const,
      title: 'Minor Typo Fixed: "Security Operation Center"',
      detail:
        'The static image rendered "Security Operation Center" (missing the "s"). This live platform displays the correct CompTIA term: Security Operations Center (SOC).',
    },
    {
      id: 'trap-false-negatives',
      severity: 'critical' as const,
      title: 'Exam Trap: False Negatives Are Worse Than False Positives',
      detail:
        'The base image highlights "Reduced False Positives" under Tuned Outputs, but Professor Messer emphasizes that False Negatives (real attacks that go unlogged and generate zero alerts) are far more dangerous.',
    },
    {
      id: 'trap-missing-tools',
      severity: 'missing' as const,
      title: '6 Major Prof Messer 4.4 Tools Added via Animated Level-2 Schemas',
      detail:
        'SCAP (scap.nist.gov), CIS Benchmarks (cissecurity.org), Agent-Based vs. Agentless Compliance, Endpoint/Network/Cloud DLP, SNMP MIB/OID (UDP 161/162) + NetFlow/SPAN/TAP, and ~9-Month Dwell Time are all interactive below.',
    },
  ],
};

export const OBJECTIVE_44_CONCEPTS: DeepDiveConcept[] = [
  // =========================================================================
  // COLUMN 1 — DATA SOURCES (BLUE)
  // =========================================================================
  {
    id: 'endpoints',
    title: 'Endpoints & Compliance Checks',
    subtitle: 'Workstations, Laptops, Mobile Devices — Agent-Based vs. Agentless',
    column: 'sources',
    color: 'blue',
    schemaType: 'compare',
    isMissingFromBase: true,
    hotspotCoords: { x: 16.5, y: 38.5 },
    summary:
      'Mobile laptops, tablets, and phones constantly roam on and off the network. Compare 24/7 Agent-Based vs. on-demand Agentless compliance scans and continuous endpoint telemetry.',
    videoTitle: 'Security Tools (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=nNiNTviiacU',
    videoDuration: '14:06',
    steps: [
      {
        id: 'ep-1',
        title: 'Agent-Based Compliance',
        badge: '24/7 ALWAYS ON',
        metric: 'Persistent Install',
        detail:
          'Requires pre-installing an agent on every managed laptop/workstation. Runs continuously 24/7 to enforce OS patch levels, EDR status, and baseline settings.',
        examHint: 'Trade-off: Requires ongoing maintenance to update agent code AND compliance rules.',
      },
      {
        id: 'ep-2',
        title: 'Agentless (Dissolvable) Check',
        badge: 'ON-DEMAND RAM',
        metric: 'Zero Footprint',
        detail:
          'Executes temporarily in memory when a user logs in or connects via a VPN concentrator, verifies compliance, and automatically removes itself afterward.',
        examHint: 'Trade-off: Zero agent software maintenance, but does NOT run 24/7—must be triggered regularly.',
      },
      {
        id: 'ep-3',
        title: 'Continuous Mobility Scanning',
        badge: 'ROAMING FLEET',
        metric: 'OS / Drivers / Apps',
        detail:
          'Because laptops, tablets, and mobile phones move on and off the corporate network, continuous scanners collect OS versions, device drivers, installed apps, and log anomalies centrally.',
        examHint: 'Feeds Actionable & Ad Hoc reports instantly when a new zero-day hits.',
      },
      {
        id: 'ep-4',
        title: 'Antivirus & Anti-Malware',
        badge: 'ENDPOINT DEFENSE',
        metric: 'Interchangeable Terms',
        detail:
          'Built into modern OSes to detect Trojans, worms, macro viruses, spyware, ransomware, and fileless malware. Today, "antivirus" and "anti-malware" are used interchangeably.',
        examHint: 'Track login location (impossible country logins), running services, and backup completion.',
      },
    ],
    messerNotes: [
      {
        heading: 'Agent-Based vs. Agentless (Prof Messer 4.4)',
        bullets: [
          'Agent-Based: Pre-installed, runs 24/7 continuously, requires ongoing maintenance for both agent software and compliance definitions.',
          'Agentless: Triggered on login or VPN concentrator connect, runs in RAM, verifies compliance, then self-removes—no software upkeep, but not 24/7.',
        ],
      },
      {
        heading: 'Device Mobility & Monitoring Targets',
        bullets: [
          'Monitor authentications and login geography (logins from countries with zero employees signal compromise).',
          'Continuously scan roaming laptops, tablets, and phones for OS version, drivers, installed apps, and logged anomalies.',
        ],
      },
    ],
    quiz: {
      question:
        'A contractor connects a personal laptop to the corporate VPN concentrator. Security requires a posture check that runs in memory during VPN login and leaves no permanent software installed afterward. Which compliance check fits best?',
      options: [
        'Persistent Agent-Based Scanner',
        'Agentless On-Demand Compliance Check',
        'SNMP Trap over UDP 162',
        'Static CIS Mobile Benchmark',
      ],
      correctIndex: 1,
      explanation:
        'An agentless compliance check executes in memory at login or VPN connection, verifies posture, and automatically removes itself without permanent installation.',
    },
  },
  {
    id: 'network-devices',
    title: 'Network Devices: SNMP & NetFlow',
    subtitle: 'Firewalls, Routers, Switches & VPNs — MIB/OID, UDP 161/162, SPAN & TAP',
    column: 'sources',
    color: 'blue',
    schemaType: 'flow',
    isMissingFromBase: true,
    hotspotCoords: { x: 16.5, y: 50.5 },
    summary:
      'SNMP gathers low-level device health counters (MIB/OID) via UDP 161 polling or proactive UDP 162 traps, while NetFlow captures full traffic flows via Probes, SPAN/Taps, and Collectors.',
    videoTitle: 'Security Tools (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=nNiNTviiacU',
    videoDuration: '14:06',
    steps: [
      {
        id: 'net-1',
        title: 'Device MIB & OID',
        badge: 'SNMP DATABASE',
        packetLabel: 'OID .1.3.6.1...',
        metric: 'Interface Stats',
        detail:
          'Routers, switches, firewalls, and servers maintain a Management Information Base (MIB) where each low-level metric (utilization, packets, bytes, response time) has a numeric Object Identifier (OID).',
        examHint: 'OIDs replace long text names with numeric strings inside the MIB.',
      },
      {
        id: 'net-2',
        title: 'SNMP Polling vs. Traps',
        badge: 'UDP 161 / 162',
        packetLabel: 'TRAP UDP 162',
        metric: 'Pull vs. Push',
        detail:
          'Management stations poll devices every 5–10 min over UDP 161 to build graphs. When thresholds trip (e.g., CRC errors jump by 5), agents proactively push an SNMP Trap over UDP 162.',
        examHint: 'MEMORIZE PORTS: Polling = UDP 161 (scheduled pull); Trap = UDP 162 (proactive push).',
      },
      {
        id: 'net-3',
        title: 'SPAN Port / Physical TAP',
        badge: 'NETFLOW PROBE',
        packetLabel: 'FLOW COPY',
        metric: 'Traffic Mirror',
        detail:
          'NetFlow Probes compile application traffic statistics. Probes are either embedded in switch/router software or external—fed copies of wire traffic via switch SPAN (Switched Port Analyzer) or a Physical Network Tap.',
        examHint: 'SNMP = device counters; NetFlow = full traffic conversations & app usage.',
      },
      {
        id: 'net-4',
        title: 'NetFlow Collector',
        badge: 'TOP-10 TALKERS',
        packetLabel: 'FLOW TELEMETRY',
        metric: 'IP / FQDN Flows',
        detail:
          'Collectors aggregate probe metrics into dashboards revealing Top 10 Conversations (who talks to whom + volume), Top 10 Endpoints (IP/FQDN), and sudden outbound exfiltration spikes.',
        examHint: 'Also break down VPN concentrator sessions by user type: employees, vendors, guests.',
      },
    ],
    messerNotes: [
      {
        heading: 'SNMP Architecture (Prof Messer 4.4)',
        bullets: [
          'MIB (Management Information Base): Device database of monitored metrics; OID (Object Identifier): numeric ID for each metric.',
          'Polling (UDP 161): Scheduled query (5–10 min); if polling stops, no data arrives.',
          'SNMP Traps (UDP 162): Proactive threshold-triggered alert pushed by remote SNMP agent (e.g., CRC errors +5) -> triggers SMS/email/automation.',
        ],
      },
      {
        heading: 'NetFlow vs. SNMP',
        bullets: [
          'NetFlow tracks full traffic flows and application usage (Top 10 conversations & Top 10 endpoints by IP/FQDN).',
          'External NetFlow Probes receive mirrored traffic via switch SPAN ports or Physical Network Taps and forward stats to a NetFlow Collector.',
        ],
      },
    ],
    quiz: {
      question:
        'A server SNMP agent is configured to immediately notify the central monitoring station whenever interface CRC errors increase by 5. Which mechanism and port deliver this alert?',
      options: [
        'SNMP Polling over UDP 161',
        'SNMP Trap over UDP 162',
        'NetFlow SPAN over TCP 162',
        'NTP Sync over UDP 123',
      ],
      correctIndex: 1,
      explanation:
        'Proactive, threshold-driven alerts sent from an SNMP agent to the management station are SNMP Traps transmitted over UDP port 162.',
    },
  },
  {
    id: 'cloud-services',
    title: 'Cloud Services, DLP & CIS Benchmarks',
    subtitle: 'SaaS, IaaS, PaaS — Endpoint/Network/Cloud DLP & Hardening Libraries',
    column: 'sources',
    color: 'blue',
    schemaType: 'stack',
    isMissingFromBase: true,
    hotspotCoords: { x: 16.5, y: 63.0 },
    summary:
      'Protect sensitive cloud, endpoint, and network data from exfiltration with layered Data Loss Prevention (DLP) and lock down cloud/OS/mobile configs out of the box using CIS Benchmarks.',
    videoTitle: 'Security Tools (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=nNiNTviiacU',
    videoDuration: '14:06',
    steps: [
      {
        id: 'cld-1',
        title: 'Cloud DLP',
        badge: 'SAAS / STORAGE',
        metric: 'Cloud Exfil Block',
        detail:
          'Cloud-based DLP monitors SaaS apps, cloud buckets, and cloud-to-internet traffic in real time to block unauthorized sharing of SSNs, medical records, or credit cards.',
        examHint: 'DLP is NOT just one perimeter appliance—it spans Cloud, Network, and Endpoints.',
      },
      {
        id: 'cld-2',
        title: 'Network DLP Appliance',
        badge: 'PERIMETER WIRE',
        metric: 'Real-Time Inspect',
        detail:
          'Inspects outbound network traffic in real time for sensitive patterns (PII/PHI/PCI) and automatically blocks exfiltration attempts leaving the corporate perimeter.',
        examHint: 'Pairs directly with traffic-volume baseline alerting in SIEM.',
      },
      {
        id: 'cld-3',
        title: 'Endpoint DLP Software',
        badge: 'HOST LEVEL',
        metric: 'Local Policy Block',
        detail:
          'Runs directly on workstations/laptops to stop users or malware from copying regulated records to removable storage, personal uploads, or unauthorized apps.',
        examHint: 'Catches sensitive data before it is even encrypted into a tunnel.',
      },
      {
        id: 'cld-4',
        title: 'CIS Security Benchmarks',
        badge: 'cissecurity.org',
        metric: 'Out-of-the-Box Secure',
        detail:
          'Maintained by the Center for Internet Security (CIS)—comprehensive hardening checklists for OSes, applications, cloud connections, and mobile devices.',
        examHint: 'Messer mobile benchmark example: disable screenshots/screen recordings, block lock-screen calls, enforce encrypted backups.',
      },
    ],
    messerNotes: [
      {
        heading: 'Data Loss Prevention (DLP)',
        bullets: [
          'Monitors traffic in real time to detect and block SSNs, medical records, credit card numbers, and sensitive IP from leaving the network.',
          'Deployed across three layers: Network appliances, Endpoint DLP software, and Cloud-based DLP services.',
        ],
      },
      {
        heading: 'CIS Security Benchmarks (cissecurity.org)',
        bullets: [
          'Out-of-the-box best-practice hardening guides for OSes, apps, mobile devices, and cloud connections.',
          'Mobile example: disable screenshots, disable screen recording, prevent voice calls while locked, force encrypted backups.',
        ],
      },
    ],
    quiz: {
      question:
        'An organization wants a widely recognized library of hardening best practices—including disabling mobile screenshots, blocking calls on locked phones, and securing cloud connections. Where should they look?',
      options: [
        'Center for Internet Security (CIS) Benchmarks',
        'SNMP Management Information Base (MIB)',
        'NetFlow Collector Top-10 Reports',
        'RFC 3227 Order of Volatility',
      ],
      correctIndex: 0,
      explanation:
        'The Center for Internet Security (cissecurity.org) maintains extensive out-of-the-box security benchmarks for OSes, apps, mobile devices, and cloud configurations.',
    },
  },
  {
    id: 'servers-apps',
    title: 'Servers, Apps & Vulnerability Scanners',
    subtitle: 'OS, Databases & Enterprise Apps — Internal/External Minimally Invasive Scans',
    column: 'sources',
    color: 'blue',
    schemaType: 'stack',
    isMissingFromBase: true,
    hotspotCoords: { x: 16.5, y: 75.5 },
    summary:
      'Monitor application availability, service activity, software versions, and vendor advisories—and run minimally invasive internal & external vulnerability scans with manual verification.',
    videoTitle: 'Security Tools & Monitoring (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=nNiNTviiacU',
    videoDuration: '14:06',
    steps: [
      {
        id: 'srv-1',
        title: 'Minimally Invasive Scanning',
        badge: 'NO ACTIVE EXPLOITS',
        metric: 'Port & IP Range',
        detail:
          'Vulnerability scanners probe IP ranges to discover active hosts and port-scan open services to identify potential flaws WITHOUT executing destructive exploits.',
        examHint: 'Difference from Pen Testing: Scanners check safely without exploiting.',
      },
      {
        id: 'srv-2',
        title: 'Internal vs. External Scans',
        badge: 'DUAL PERSPECTIVE',
        metric: 'Attacker View',
        detail:
          'Run scans internally for comprehensive host/app coverage AND externally from outside the perimeter to see exactly what an internet attacker sees.',
        examHint: 'Regular scans keep Critical and High vulnerabilities off production.',
      },
      {
        id: 'srv-3',
        title: 'Severity Ranking & Verification',
        badge: 'VERIFY FINDINGS',
        metric: 'Critical -> Info',
        detail:
          'Scan results contain inaccuracies and must be human-verified. Output ranks flaws from Critical/Mixed/Medium down to Low/Informational (e.g., weak RNG enabling remote shell, or unsupported EOL Unix OS).',
        examHint: 'Never blindly trust raw scan output—verify findings before remediation.',
      },
      {
        id: 'srv-4',
        title: 'Availability & Vendor Channels',
        badge: 'OPS TELEMETRY',
        metric: 'Uptime & Backups',
        detail:
          'Track application uptime, service activity volume, backup completion, installed software versions, and open vendor communication channels for timely security advisories.',
        examHint: 'Knowing exact software versions lets you react instantly when a vendor drops an advisory.',
      },
    ],
    messerNotes: [
      {
        heading: 'Vulnerability Scanners (Prof Messer 4.4)',
        bullets: [
          'Minimally invasive (does NOT run active exploits); combines IP-range host discovery + port scanning.',
          'Run both internally (deep coverage) and externally (attacker perimeter view); always verify scan results for inaccuracies.',
          'Examples in Messer scan output: server RNG flaw permitting remote shell access; unsupported Unix OS lacking security patches.',
        ],
      },
    ],
    quiz: {
      question:
        'Why should a security team run vulnerability scans from OUTSIDE the corporate perimeter in addition to running internal scans?',
      options: [
        'External scans automatically apply SCAP patches to public servers',
        'External scans reveal exposed services and flaws from an attacker’s point of view',
        'Internal scans cannot detect open TCP/UDP ports',
        'External scans eliminate the need to verify scan findings',
      ],
      correctIndex: 1,
      explanation:
        'External vulnerability scanning shows exactly what an outside attacker can reach and see across your internet-facing perimeter.',
    },
  },

  // =========================================================================
  // COLUMN 2 — INGESTION GATE (TEAL)
  // =========================================================================
  {
    id: 'ingestion-ntp',
    title: 'Log Aggregation, NTP & 9-Month Dwell Time',
    subtitle: 'Centralized Collection, Accurate Timelines & Long-Term Retention',
    column: 'ingestion',
    color: 'teal',
    schemaType: 'timeline',
    isMissingFromBase: true,
    hotspotCoords: { x: 38.5, y: 54.0 },
    summary:
      'Unlike movies where alarms ring instantly, attackers stay hidden an average of ~9 months (2022 IBM report). NTP time sync and long-term tamper-proof retention make historical forensics possible.',
    videoTitle: 'Security Monitoring (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
    videoDuration: '10:27',
    steps: [
      {
        id: 'ntp-1',
        title: 'Day 0: Silent Initial Access',
        badge: 'NTP UDP 123',
        metric: '00:00:00 UTC',
        detail:
          'Attacker enters using compromised VPN credentials. Every device (firewall, switch, VPN, server) stamps its log with NTP-synchronized clocks so cross-device order is exact.',
        examHint: 'Without NTP sync, correlating a VPN login to a firewall drop seconds later breaks down.',
      },
      {
        id: 'ntp-2',
        title: 'Months 1–6: Stealthy Dwell Time',
        badge: 'HIDDEN PERSISTENCE',
        metric: 'Lateral Movement',
        detail:
          'Attackers quietly explore internal resources, escalate privileges, and stage data while avoiding noisy alerts. Short 30-day log retention would already be overwritten!',
        examHint: '2022 IBM Security Report cited by Prof Messer: ~9 months average time to identify & contain a breach.',
      },
      {
        id: 'ntp-3',
        title: 'Month 9: Anomaly Detected',
        badge: 'EXFIL SPIKE',
        metric: '~277 Days',
        detail:
          'SOC detects an abnormal outbound data spike or impossible geographic login and begins reconstructing the entire intrusion chain back to Day 0.',
        examHint: 'Long-term backups are equally vital so you can restore a clean pre-compromise state.',
      },
      {
        id: 'ntp-4',
        title: 'Mandated Retention & Forensics',
        badge: 'TAMPER-PROOF',
        metric: 'State / Federal Law',
        detail:
          'State or federal regulations often mandate multi-year data retention, supporting both compliance reporting and deep SIEM historical forensics investigations.',
        examHint: 'Centralized collection normalizes wildly different vendor log formats into one searchable database.',
      },
    ],
    messerNotes: [
      {
        heading: 'Dwell Time & Long-Term Retention (Prof Messer 4.4)',
        bullets: [
          '2022 IBM report: Organizations take an average of ~9 months to identify and contain a breach.',
          'Long-term backups and SIEM log archives are critical because attackers can sit undetected for months or years.',
          'State and federal mandates often legally require retaining logs and data for defined multi-year windows.',
        ],
      },
    ],
    quiz: {
      question:
        'According to the IBM security data highlighted in Objective 4.4, approximately how long does it take an average organization to identify and contain a breach—making long-term backups and SIEM retention essential?',
      options: ['About 9 hours', 'About 9 days', 'About 9 weeks', 'About 9 months'],
      correctIndex: 3,
      explanation:
        'Professor Messer highlights the 2022 IBM finding of ~9 months average dwell time, underscoring why long-term log retention and backups are critical.',
    },
  },

  // =========================================================================
  // COLUMN 3 — CORRELATION ENGINE (ORANGE)
  // =========================================================================
  {
    id: 'siem-correlation',
    title: 'SIEM Cross-System Correlation & Forensics',
    subtitle: 'Consolidating Disparate Logs Into One Reporting & Forensics Engine',
    column: 'correlation',
    color: 'orange',
    schemaType: 'flow',
    hotspotCoords: { x: 62.0, y: 49.0 },
    summary:
      'A SIEM solves incompatible vendor log formats by consolidating firewalls, switches, routers, VPNs, and servers into one central database—linking events across systems into a single user story.',
    videoTitle: 'Security Monitoring & Tools (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
    videoDuration: '10:27',
    steps: [
      {
        id: 'siem-1',
        title: 'VPN Concentrator Auth',
        badge: 'SOURCE LOG 1',
        packetLabel: 'VPN LOGIN',
        metric: 'Employee / Vendor',
        detail:
          'User authenticates to the remote VPN concentrator. Log captures identity, user category (employee/vendor/guest), source IP, and geolocation.',
        examHint: 'VPN logs alone look routine until linked with downstream activity.',
      },
      {
        id: 'siem-2',
        title: 'Application Server Access',
        badge: 'SOURCE LOG 2',
        packetLabel: 'APP SESSION',
        metric: 'Process & Query',
        detail:
          'Moments later, the same session accesses an internal database/application server and executes unusual bulk export processes.',
        examHint: 'SIEM maps both events to the exact same user identity and timeline.',
      },
      {
        id: 'siem-3',
        title: 'Firewall Blocked / Outbound Spike',
        badge: 'SOURCE LOG 3',
        packetLabel: 'FW RULE HIT',
        metric: 'Baseline Exceeded',
        detail:
          'Edge firewall logs blocked rule hits and a massive outbound transfer surge far above normal baseline volume—proving active data exfiltration.',
        examHint: 'Unified correlation turns 3 separate logs into 1 high-confidence breach alert.',
      },
      {
        id: 'siem-4',
        title: 'Historical Forensics & Dashboards',
        badge: 'SINGLE ENGINE',
        packetLabel: 'FORENSIC TIMELINE',
        metric: 'At-a-Glance Posture',
        detail:
          'Dashboards display live security posture at a glance while long-term SIEM storage powers historical forensics reports tracing everything leading up to an incident.',
        examHint: 'Real-time dashboards = current status; SIEM archive = historical forensics.',
      },
    ],
    messerNotes: [
      {
        heading: 'SIEM Consolidation & Correlation',
        bullets: [
          'Pulls diverse log formats from firewalls, switches, servers, routers, and VPN concentrators into one central database.',
          'Messer correlation example: link a user’s VPN concentrator authentication -> applications launched on an app server -> firewall rules triggered during that same session.',
          'Establishes normal traffic transfer baselines and stores multi-month logs for historical forensics analysis.',
        ],
      },
    ],
    quiz: {
      question:
        'A security analyst needs to trace a single remote user’s VPN concentrator login, the internal application processes they ran afterward, and the outbound firewall rules triggered during that session—all from one console. Which tool provides this capability?',
      options: ['SNMP Polling Station', 'SIEM (Security Information and Event Manager)', 'Agentless VPN Checker', 'CIS Benchmark Library'],
      correctIndex: 1,
      explanation:
        'A SIEM consolidates disparate logs into one database and correlates related events across VPNs, servers, and firewalls.',
    },
  },
  {
    id: 'rule-based',
    title: 'Rule-Based Analysis & NIST SCAP',
    subtitle: 'Standardized Vulnerability Language Enabling Automated Patching',
    column: 'correlation',
    color: 'orange',
    schemaType: 'flow',
    isMissingFromBase: true,
    hotspotCoords: { x: 55.0, y: 74.5 },
    summary:
      'Maintained by NIST (scap.nist.gov), SCAP solves the problem of NGFWs, IPS, and scanners using different names for the exact same flaw—unlocking automated cross-vendor patching at scale.',
    videoTitle: 'Security Tools (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=nNiNTviiacU',
    videoDuration: '14:06',
    steps: [
      {
        id: 'scap-1',
        title: 'Multi-Vendor Babel Problem',
        badge: 'BEFORE SCAP',
        packetLabel: 'MISMATCHED IDS',
        metric: 'NGFW / IPS / Scan',
        detail:
          'An NGFW, an IPS, and a vulnerability scanner all detect the exact same vulnerability—but each vendor writes a different name, title, description, and log format.',
        examHint: 'Without a shared schema, security tools cannot automate handoffs reliably.',
      },
      {
        id: 'scap-2',
        title: 'NIST SCAP Common Language',
        badge: 'scap.nist.gov',
        packetLabel: 'UNIFIED SCAP ID',
        metric: 'NIST Standard',
        detail:
          'Security Content Automation Protocol (SCAP), maintained by NIST, consolidates vulnerability identifiers into one universal language every compliant tool understands identically.',
        examHint: 'Remember: SCAP = NIST standard for a single common vulnerability language.',
      },
      {
        id: 'scap-3',
        title: 'Scanner -> Mgmt Handoff',
        badge: 'INTEROPERABILITY',
        packetLabel: 'AUTO-TICKET',
        metric: 'Zero Manual Lookup',
        detail:
          'Continuous monitoring detects a vulnerable system and immediately hands the exact standardized SCAP vulnerability identifier to the endpoint management system.',
        examHint: 'Eliminates slow manual cross-referencing across hundreds or thousands of devices.',
      },
      {
        id: 'scap-4',
        title: 'Automated Patch Deployment',
        badge: 'AUTO-REMEDIATE',
        packetLabel: 'PATCH PUSHED',
        metric: 'Multi-OS Fleet',
        detail:
          'The management platform automatically pushes the exact required patch across Windows, Linux, and macOS fleets to bring systems back into compliance without human intervention.',
        examHint: 'Especially valuable across large, multi-OS enterprises.',
      },
    ],
    messerNotes: [
      {
        heading: 'Security Content Automation Protocol (SCAP)',
        bullets: [
          'Maintained by NIST (scap.nist.gov) to unify vulnerability naming/descriptions across NGFWs, IPS devices, and vulnerability scanners.',
          'Enables fully automated vulnerability detection -> notification -> patch deployment across hundreds or thousands of multi-OS endpoints.',
        ],
      },
    ],
    quiz: {
      question:
        'An enterprise runs an NGFW, an IPS, and a vulnerability scanner from three different vendors that each describe the same flaw differently. Which NIST-maintained protocol creates a single common language so these tools can automate patching?',
      options: ['SCAP', 'SNMP', 'NetFlow', 'DLP'],
      correctIndex: 0,
      explanation:
        'SCAP (Security Content Automation Protocol, maintained by NIST at scap.nist.gov) standardizes vulnerability identification across multi-vendor security tools.',
    },
  },
  {
    id: 'anomaly-detection',
    title: 'Anomaly Detection & Alert Tuning',
    subtitle: 'False Positives vs. False Negatives — Exam Trap Breakdown',
    column: 'correlation',
    color: 'orange',
    schemaType: 'compare',
    isExamTrap: true,
    isMissingFromBase: true,
    hotspotCoords: { x: 62.5, y: 74.5 },
    summary:
      'Effective alerting is an ongoing balancing act: reduce noisy False Positives without creating deadly False Negatives where real attacks slip through completely unlogged.',
    videoTitle: 'Security Monitoring (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
    videoDuration: '10:27',
    steps: [
      {
        id: 'anm-1',
        title: 'False Positive (Noisy Alarm)',
        badge: 'BENIGN FLAGGED',
        metric: 'Alert Fatigue',
        detail:
          'An inaccurate alert triggered by completely legitimate activity. Wastes SOC analyst time and erodes trust in the SIEM if left untuned.',
        examHint: 'Shown on the base image ("Reduced False Positives"), but only HALF the tuning story!',
      },
      {
        id: 'anm-2',
        title: 'False Negative (CRITICAL RISK)',
        badge: 'MISSED ATTACK',
        metric: 'WORSE THAN FP!',
        detail:
          'A genuine security breach or attack goes completely unlogged and produces ZERO alert. Professor Messer explicitly warns this is even worse than false positives.',
        examHint: 'Over-aggressive alert silencing creates blind spots and False Negatives.',
      },
      {
        id: 'anm-3',
        title: 'Auth & Impossible Geo Spikes',
        badge: 'HIGH-SIGNAL ANOMALY',
        metric: 'Brute Force / Spray',
        detail:
          'Sudden surges in failed logins signal brute-force or password spraying attacks; logins originating from a country with zero employees immediately indicate compromised accounts.',
        examHint: 'Always correlate authentication errors with login geolocation.',
      },
      {
        id: 'anm-4',
        title: 'Data Exfiltration Spikes',
        badge: 'BASELINE BREACH',
        metric: 'Outbound Surge',
        detail:
          'Large outbound data transfers from a data center to the internet far exceeding normal historical baselines frequently uncover stealthy breaches in progress.',
        examHint: 'Ongoing threshold tuning aligns alerts to YOUR specific network baseline.',
      },
    ],
    messerNotes: [
      {
        heading: 'Alert Tuning: False Positives vs. False Negatives',
        bullets: [
          'False Positive: Legitimate traffic wrongly triggers an alert (causes alert fatigue).',
          'False Negative: Real attack goes unlogged with no alert at all—Professor Messer stresses this is EVEN WORSE than a false positive.',
          'Ongoing tuning adjusts thresholds to match the unique network environment so teams act confidently on alarms.',
        ],
      },
    ],
    examTrap:
      'Base Image Gap: The infographic highlights "Reduced False Positives" but omits False Negatives. On SY0-701, remember a False Negative (missed active attack) is more dangerous than a False Positive!',
    quiz: {
      question:
        'After aggressively silencing noisy SIEM rules to reduce SOC alert fatigue, an attacker exfiltrates 40 GB of database backups without triggering any alarm or log alert. What occurred?',
      options: ['False Positive', 'False Negative', 'Actionable Report', 'SNMP Trap Collision'],
      correctIndex: 1,
      explanation:
        'A False Negative occurs when a real malicious event fails to generate an alert—considered far worse than a False Positive.',
    },
  },
  {
    id: 'threat-intel',
    title: 'Actionable & Ad Hoc ("What-If") Reporting',
    subtitle: 'Zero-Day Exposure Queries, Patch Compliance & Future EOL Modeling',
    column: 'correlation',
    color: 'orange',
    schemaType: 'compare',
    isMissingFromBase: true,
    hotspotCoords: { x: 69.5, y: 74.5 },
    summary:
      'Continuous scanning builds a central asset database so teams can generate immediate Actionable Reports for today’s zero-days and Ad Hoc ("What-If") Reports to model future EOL risks.',
    videoTitle: 'Security Monitoring (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
    videoDuration: '10:27',
    steps: [
      {
        id: 'rep-1',
        title: 'Actionable Reports',
        badge: 'ACT RIGHT NOW',
        metric: 'Zero-Day Count',
        detail:
          'Reports built to drive immediate remediation: listing devices out of patch compliance, flagging outdated OSes, or instantly counting systems exposed to a freshly announced zero-day.',
        examHint: 'Focuses on concrete NEXT STEPS—especially non-compliant hosts.',
      },
      {
        id: 'rep-2',
        title: 'Ad Hoc ("What-If") Reports',
        badge: 'FUTURE MODELING',
        metric: '6-Month EOL Forecast',
        detail:
          'On-demand queries answering hypothetical future scenarios—for example: "When this OS reaches End-of-Life in 6 months, how many machines will become vulnerable?"',
        examHint: 'Exam keyword trigger: "What-if analysis" or "hypothetical future impact" = Ad Hoc Reporting.',
      },
      {
        id: 'rep-3',
        title: 'Live Security Dashboards',
        badge: 'AT-A-GLANCE',
        metric: 'Current Posture',
        detail:
          'Visual roll-ups showing real-time security posture across firewalls, IPS attack spikes, VPN user counts, and active alerts on SOC screens.',
        examHint: 'Dashboards = real-time snapshot; Reports = deep compliance/forecasting queries.',
      },
      {
        id: 'rep-4',
        title: 'Vendor Advisory Channels',
        badge: 'THREAT INTEL FEED',
        metric: 'Timely Warnings',
        detail:
          'Keeping open communication channels with software developers and hardware vendors delivers early vulnerability notices so you query your asset DB immediately.',
        examHint: 'Pair vendor advisories + continuous scanning DB = instant exposure visibility.',
      },
    ],
    messerNotes: [
      {
        heading: 'Actionable vs. Ad Hoc Reporting (Prof Messer 4.4)',
        bullets: [
          'Actionable Reports: Drive immediate remediation—non-compliant patch lists, OS update needs, instant zero-day exposure counts.',
          'Ad Hoc Reporting ("What-If" Analysis): On-demand queries modeling future scenarios (e.g., how many hosts hit OS End-of-Life in 6 months).',
        ],
      },
    ],
    quiz: {
      question:
        'A CISO asks: "How many corporate workstations will lose security patch support when Windows 10 hits end-of-life six months from now?" Which reporting type answers this hypothetical scenario?',
      options: [
        'Ad Hoc ("What-If") Report',
        'SNMP Trap Log',
        'Real-Time Quarantine Alert',
        'Passive SPAN Capture',
      ],
      correctIndex: 0,
      explanation:
        'Ad hoc reporting runs on-demand "what-if" queries against the continuous monitoring database to model future risk scenarios.',
    },
  },

  // =========================================================================
  // COLUMN 4 — TUNED OUTPUTS (PURPLE)
  // =========================================================================
  {
    id: 'automated-quarantine',
    title: 'Automated Quarantine & Lateral Movement Block',
    subtitle: 'Immediate Network Isolation Upon Verified High-Severity Alarm',
    column: 'outputs',
    color: 'purple',
    schemaType: 'flow',
    hotspotCoords: { x: 86.0, y: 42.0 },
    summary:
      'One of the most common automated or manual reactions to a verified security alarm is quarantining the affected host from the production network to stop attacker access and lateral movement.',
    videoTitle: 'Security Monitoring (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
    videoDuration: '10:27',
    steps: [
      {
        id: 'qr-1',
        title: 'Verified High-Severity Alarm',
        badge: 'SIEM TRIGGER',
        packetLabel: 'CRITICAL ALERT',
        metric: 'Real-Time',
        detail:
          'SIEM confirms malicious behavior (e.g., compromised workstation launching credential spraying or exfiltrating large payloads).',
        examHint: 'Triggered automatically or by a SOC analyst immediately—not waiting until morning.',
      },
      {
        id: 'qr-2',
        title: 'Network Quarantine Enforced',
        badge: 'ISOLATION VLAN',
        packetLabel: 'CONTAIN HOST',
        metric: 'Zero East-West',
        detail:
          'NAC / EDR / switch policy immediately isolates the compromised endpoint into a restricted quarantine VLAN cut off from production servers.',
        examHint: 'Stops BOTH external attacker access AND internal lateral movement.',
      },
      {
        id: 'qr-3',
        title: 'Inspect & Remediate Safely',
        badge: 'CONTAINED STATE',
        packetLabel: 'RE-SCAN / WIPE',
        metric: 'Forensics Intact',
        detail:
          'Analysts inspect account access, review firewall rule bases, run targeted follow-up scans, and wipe/restore from clean long-term backups if needed.',
        examHint: 'Containment prevents one infected machine from jumping to the entire subnet.',
      },
      {
        id: 'qr-4',
        title: 'Re-Verify Before Re-Entry',
        badge: 'POSTURE PASS',
        packetLabel: 'CLEAR TO JOIN',
        metric: 'Compliant Host',
        detail:
          'Before returning the device to production, run an agent/agentless compliance check confirming clean patches, EDR active, and zero persistence.',
        examHint: 'Always verify compliance before lifting quarantine.',
      },
    ],
    messerNotes: [
      {
        heading: 'Quarantine Response (Prof Messer 4.4)',
        bullets: [
          'Quarantining isolates the affected endpoint from the rest of the network immediately upon alarm.',
          'Achieves two simultaneous goals: cuts off further attacker access AND stops the attacker from pivoting/jumping to other internal devices.',
        ],
      },
    ],
    quiz: {
      question:
        'A SIEM triggers an automated quarantine on a workstation showing signs of ransomware and lateral SMB scanning. What are the two primary goals of quarantining the system?',
      options: [
        'Increasing SNMP polling frequency and updating CIS benchmarks',
        'Cutting off attacker access to the device and preventing lateral movement to other devices',
        'Running an external vulnerability scan and deleting long-term backups',
        'Converting an agent-based scanner into an agentless scanner',
      ],
      correctIndex: 1,
      explanation:
        'Quarantine isolates the compromised host to stop further attacker interaction and prevent pivoting to neighboring systems.',
    },
  },
  {
    id: 'soc-ticketing',
    title: 'SOC Escalation, SMS/Email Alerts & Ticketing',
    subtitle: 'Real-Time Notification Channels & Incident Tracking (Typo Fixed)',
    column: 'outputs',
    color: 'purple',
    schemaType: 'flow',
    isExamTrap: true,
    hotspotCoords: { x: 86.0, y: 59.0 },
    summary:
      'Never wait until morning to read static logs—push actionable real-time alerts via SMS text messages, detailed emails, and dedicated Security Operations Center (SOC) alert queues.',
    videoTitle: 'Security Monitoring (4.4)',
    videoUrl: 'https://www.youtube.com/watch?v=np2WI_rM-Ok',
    videoDuration: '10:27',
    steps: [
      {
        id: 'soc-1',
        title: 'Tuned High-Confidence Alert',
        badge: 'ACTIONABLE DATA',
        packetLabel: 'VERIFIED EVENT',
        metric: 'Low Noise',
        detail:
          'Only actionable anomalies (password spraying spikes, outbound data bursts, critical SNMP traps) fire immediate paging rules.',
        examHint: 'Accurate tuning ensures analysts react immediately instead of ignoring noisy pings.',
      },
      {
        id: 'soc-2',
        title: 'Immediate SMS & Detailed Email',
        badge: 'PUSH CHANNELS',
        packetLabel: 'SMS + EMAIL',
        metric: '< 60 Seconds',
        detail:
          'Push instant SMS text messages to on-call responders for urgent triage alongside detailed emails containing full host, IP, and rule context.',
        examHint: 'Prof Messer specifically calls out SMS texts and detailed emails so teams don’t wait until morning.',
      },
      {
        id: 'soc-3',
        title: 'Dedicated SOC Alert Queue',
        badge: 'SOC ESCALATION',
        packetLabel: 'TIER 1 -> TIER 2',
        metric: '24/7 Analysts',
        detail:
          'Separate Security Operations Center (SOC) queues route prioritized alarms directly to analysts who inspect account access and firewall rules live.',
        examHint: 'Base image typo corrected here: Security Operations Center (with an "s").',
      },
      {
        id: 'soc-4',
        title: 'Incident Ticket & Tuning Loop',
        badge: 'AUDIT TRAIL',
        packetLabel: 'TICKET + TUNE',
        metric: 'Closed Loop',
        detail:
          'Every escalation opens a tracked incident ticket and feeds investigation outcomes back into SIEM alert tuning to prevent future false positives AND false negatives.',
        examHint: 'Closed-loop tuning continuously improves detection precision.',
      },
    ],
    messerNotes: [
      {
        heading: 'Real-Time Alerting & SOC Channels',
        bullets: [
          'Do not rely solely on morning report reviews—send immediate SMS text messages, detailed emails, or route to dedicated SOC alert queues.',
          'Analysts react in real time by inspecting account access, auditing firewall rule bases, and running follow-up scans.',
        ],
      },
    ],
    examTrap:
      'Typo Fix: The original static image wrote "Security Operation Center" (singular). Always write "Security Operations Center (SOC)".',
    quiz: {
      question:
        'Why does Professor Messer emphasize sending SMS text messages, detailed emails, and dedicated SOC queue alerts for critical anomalies?',
      options: [
        'Because SIEM databases delete logs every 24 hours',
        'So security teams can respond in real time rather than waiting until morning to review reports',
        'Because SNMP traps cannot trigger automated notifications',
        'To replace vulnerability scanners and DLP appliances',
      ],
      correctIndex: 1,
      explanation:
        'Real-time push notifications (SMS, email, SOC queues) allow immediate containment instead of discovering a breach hours later in morning reports.',
    },
  },
];

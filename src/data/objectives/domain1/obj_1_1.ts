import { ObjectiveModule } from '../../types';

export const OBJ_1_1: ObjectiveModule = {
  code: '1.1',
  domainNumber: 1,
  domainTitle: 'General Security Concepts',
  domainWeight: '12%',
  title: 'Security Control Categories & Types',
  subtitle: 'Compare and contrast 4 implementation categories across 6 functional control types',
  baseImagePath: '/images/1.1-Security-Control-Categories-and-Types.jpg',
  examFocus:
    'Categories describe HOW a control is built (Technical, Managerial, Operational, Physical); Types describe ITS FUNCTION in the security lifecycle (Preventive, Deterrent, Detective, Corrective, Compensating, Directive).',
  auditCorrections: [
    {
      id: '1.1-c1',
      severity: 'critical',
      title: 'GPO / MDM Rules = Technical Preventive (Not Directive)',
      detail:
        'Group Policy Objects and Mobile Device Management actively enforce configuration blocks in software/OS. Per Professor Messer SY0-701, actively blocking unauthorized actions via technology is Technical Preventive, whereas Directive merely instructs users.',
    },
    {
      id: '1.1-c2',
      severity: 'critical',
      title: 'Reclassified SOPs, Backups & Security Training to Match SY0-701',
      detail:
        'Written SOPs belong under Managerial (administrative policies/procedures), automated Backups/System Restores are Technical Corrective (not Operational), and Security Awareness Training is Operational Directive (people-delivered guidance, not a hard preventive block).',
    },
    {
      id: '1.1-c3',
      severity: 'missing',
      title: 'Added Separation of Duties, Triage Definitions & Multi-Classification Nuance',
      detail:
        'Added Messer exam-triage definitions (Operational = people, Managerial = written policy, Compensating = temporary bridge, Directive = weakest standalone control), Managerial Separation of Duties, and how a single control can span multiple types depending on context.',
    },
  ],
  concepts: [
    {
      id: 'd1-1-categories',
      title: '4 Security Control Categories',
      subtitle: 'HOW a control is implemented: Technical, Managerial, Operational, or Physical',
      column: 'Control Categories',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'layers',
      hotspotCoords: { x: 52, y: 28 },
      summary:
        'Security controls protect data, physical systems, buildings, and people to prevent events, minimize impact, and limit damage. CompTIA SY0-701 classifies every control by HOW it is implemented into four categories—and a single real-world control can overlap categories depending on implementation.',
      videoTitle: 'Security Controls',
      videoUrl: 'https://www.youtube.com/watch?v=STM3EUvL7wg',
      videoDuration: '11:48',
      steps: [
        {
          id: 'cat-tech',
          title: 'Technical Controls',
          badge: 'HARDWARE / SOFTWARE',
          packetLabel: 'OS / FW / CRYPTO',
          metric: 'Automated Enforcement',
          detail:
            'Implemented using technology—operating systems, firewalls, antivirus/EDR, encryption, MFA, GPO/MDM policies, and automated system backups. They enforce rules digitally without waiting for human intervention.',
          examHint: 'If software, firmware, or a network appliance executes the rule, pick Technical.',
        },
        {
          id: 'cat-mgr',
          title: 'Managerial Controls',
          badge: 'POLICIES & GOVERNANCE',
          packetLabel: 'SOP / AUP / RISK',
          metric: 'Administrative Design',
          detail:
            'Administrative controls implemented through written documentation: security policies, Standard Operating Procedures (SOPs), Acceptable Use Policies (AUP), onboarding checklists, risk assessments, and separation of duties.',
          examHint: 'Written rules, SOPs, and governance documents are Managerial—NOT Operational.',
        },
        {
          id: 'cat-ops',
          title: 'Operational Controls',
          badge: 'PEOPLE-IMPLEMENTED',
          packetLabel: 'GUARDS / TRAINING',
          metric: 'Human Execution',
          detail:
            'Controls carried out day-to-day by people rather than machines or paper alone: security guards checking badges at a guard shack, front reception desks, property patrols, awareness training classes, and calling law enforcement.',
          examHint: 'Exam shortcut: Operational = People doing the action.',
        },
        {
          id: 'cat-phys',
          title: 'Physical Controls',
          badge: 'TANGIBLE BARRIERS',
          packetLabel: 'LOCKS / BOLLARDS',
          metric: 'Site & Asset Safety',
          detail:
            'Tangible real-world barriers and mechanisms that limit physical access or protect facilities: door locks, badge readers, bollards, fences, CCTV cameras, motion detectors, warning signs, fire extinguishers, and backup generators.',
          examHint: 'A single control can fit multiple categories/types depending on exam scenario context.',
        },
      ],
      messerNotes: [
        {
          heading: 'Core Goals & Scope of Security Controls',
          bullets: [
            'Controls protect four primary targets: data, physical systems, buildings, and people.',
            'Primary goals: prevent security events before they occur, minimize impact if one happens, and limit overall damage.',
            'Multi-classification nuance: a security guard can be Preventive (checking IDs at a shack), Deterrent (visible presence), Detective (walking patrols), or Compensating (extra guards when a lock breaks).',
          ],
        },
        {
          heading: 'Fast SY0-701 Category Triage',
          bullets: [
            'Technical = Systems, OS settings, firewalls, encryption, backups, and GPO/MDM.',
            'Managerial = Written policies, SOPs, AUPs, risk assessments, compliance reviews, and separation of duties.',
            'Operational = People executing security tasks (guards, receptionists, trainers, responders).',
            'Physical = Tangible objects (locks, bollards, fences, cameras, motion sensors, fire suppression, generators).',
          ],
        },
      ],
      examTrap:
        'Students routinely confuse Managerial and Operational controls: written SOPs and security policies are Managerial, whereas people actively performing patrols, reception checks, or teaching training courses are Operational.',
      quiz: {
        question:
          'A company publishes a new written Standard Operating Procedure (SOP) defining how administrators must review weekly access logs. Which control category BEST classifies this SOP?',
        options: ['Technical', 'Managerial', 'Operational', 'Physical'],
        correctIndex: 1,
        explanation:
          'Written policies, standards, and SOPs are Managerial (administrative) controls. Operational controls refer to people actively executing tasks, while Technical controls rely on hardware/software.',
      },
    },
    {
      id: 'd1-1-preventive-deterrent',
      title: 'Preventive & Deterrent Controls',
      subtitle: 'Stopping threats outright vs. discouraging attackers before they try',
      column: 'Proactive Types',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'shield',
      isExamTrap: true,
      hotspotCoords: { x: 32, y: 43 },
      summary:
        'Both Preventive and Deterrent controls act BEFORE an incident occurs, but their mechanism differs sharply: Preventive controls physically or technically block unauthorized access, while Deterrent controls only discourage bad actors without providing a hard barrier.',
      videoTitle: 'Security Controls',
      videoUrl: 'https://www.youtube.com/watch?v=STM3EUvL7wg',
      videoDuration: '11:48',
      steps: [
        {
          id: 'prev-tech-mgr',
          title: 'Preventive: Tech & Managerial',
          badge: 'ACTIVE BLOCK',
          packetLabel: 'FW / MFA / GPO',
          metric: 'Hard Enforcement',
          detail:
            'Technical Preventive blocks unauthorized activity directly: firewalls, MFA, encryption, and GPO/MDM rules. Managerial Preventive establishes mandatory vetting gates such as formal onboarding policies and risk assessments before granting access.',
          examHint: 'GPO/MDM rules actively block non-compliant settings = Technical Preventive.',
        },
        {
          id: 'prev-ops-phys',
          title: 'Preventive: Operational & Physical',
          badge: 'ACCESS GATE',
          packetLabel: 'GUARD SHACK / LOCK',
          metric: 'Zero Bypass',
          detail:
            'Operational Preventive uses trained staff to stop unauthorized entry—such as a guard shack verifying photo IDs before lifting a gate. Physical Preventive uses door locks, badge readers, and concrete bollards to physically halt intrusion.',
          examHint: 'Security Training does NOT hard-block an action—it is Operational Directive, not Preventive.',
        },
        {
          id: 'det-tech-mgr',
          title: 'Deterrent: Tech & Managerial',
          badge: 'DISCOURAGE',
          packetLabel: 'SPLASH / SANCTIONS',
          metric: 'Psychological Gate',
          detail:
            'Deterrent controls warn potential attackers of consequences without physically stopping them. Technical Deterrent: application login splash screens warning of monitoring. Managerial Deterrent: written policies stating threat of demotion or dismissal.',
          examHint: 'A login banner cannot block an attacker—it warns and deters (Technical Deterrent).',
        },
        {
          id: 'det-ops-phys',
          title: 'Deterrent: Operational & Physical',
          badge: 'VISIBLE PRESENCE',
          packetLabel: 'RECEPTION / SIGNS',
          metric: 'Soft Deterrence',
          detail:
            'Operational Deterrent places a staffed front reception desk inside the lobby so visitors know they are observed. Physical Deterrent posts consequence warning signs ("24/7 Video Surveillance — Trespassers Prosecuted") and visible CCTV housings.',
          examHint: 'Warning signs mentioning penalties = Physical Deterrent; signs stating instructions = Directive.',
        },
      ],
      messerNotes: [
        {
          heading: 'Preventive Examples (All 4 Categories)',
          bullets: [
            'Technical: Firewall rules, MFA, antivirus blocking malware, GPO/MDM configuration enforcement.',
            'Managerial: Formal employee onboarding policies and background checks.',
            'Operational: Guard shack actively checking IDs before admitting vehicles.',
            'Physical: Deadbolt door locks, smartcard badge locks, and perimeter bollards.',
          ],
        },
        {
          heading: 'Deterrent Examples (All 4 Categories)',
          bullets: [
            'Technical: Application splash screen / login banner warning unauthorized users of prosecution.',
            'Managerial: Written HR sanction policies threatening demotion or termination.',
            'Operational: Front reception desk greeting and observing everyone entering the building.',
            'Physical: High-visibility warning signs and prominent exterior security cameras.',
          ],
        },
      ],
      examTrap:
        'A login banner (Technical Deterrent) and a front reception desk (Operational Deterrent) discourage intruders but DO NOT technically or physically block a determined attacker.',
      quiz: {
        question:
          'When employees launch a sensitive financial application, a splash screen warns that all sessions are monitored and misuse leads to termination. Which category and type is this control?',
        options: [
          'Managerial Preventive',
          'Technical Deterrent',
          'Operational Directive',
          'Technical Detective',
        ],
        correctIndex: 1,
        explanation:
          'An application splash screen is delivered via software (Technical) and aims to discourage unauthorized behavior through warning rather than blocking or logging it (Deterrent).',
      },
    },
    {
      id: 'd1-1-detective-corrective',
      title: 'Detective & Corrective Controls',
      subtitle: 'Identifying security events in progress and restoring operations afterward',
      column: 'Response Types',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'radar',
      isExamTrap: true,
      hotspotCoords: { x: 32, y: 61 },
      summary:
        'When preventive controls are bypassed, Detective controls surface and record the breach while Corrective controls actively repair damage, contain impact, and restore normal operations.',
      videoTitle: 'Security Controls',
      videoUrl: 'https://www.youtube.com/watch?v=STM3EUvL7wg',
      videoDuration: '11:48',
      steps: [
        {
          id: 'detc-tech-mgr',
          title: 'Detective: Tech & Managerial',
          badge: 'SPOT & LOG',
          packetLabel: 'SIEM / LOGIN REVIEW',
          metric: 'Visibility Layer',
          detail:
            'Technical Detective monitors systems automatically using system logs, SIEM dashboards, and passive IDS alerts. Managerial Detective mandates periodic reviews—such as daily or weekly login report reviews and formal compliance audits.',
          examHint: 'Reviewing a login report is Managerial Detective; generating the raw log is Technical Detective.',
        },
        {
          id: 'detc-ops-phys',
          title: 'Detective: Operational & Physical',
          badge: 'PATROL & SENSE',
          packetLabel: 'PATROLS / MOTION',
          metric: 'Alerting Layer',
          detail:
            'Operational Detective deploys security personnel conducting scheduled property patrols to spot propped doors or anomalies. Physical Detective relies on motion detectors, glass-break sensors, and recorded CCTV feeds.',
          examHint: 'Detective controls identify and alert—they do NOT stop the intruder by themselves.',
        },
        {
          id: 'corr-tech-mgr',
          title: 'Corrective: Tech & Managerial',
          badge: 'REMEDIATE',
          packetLabel: 'WIPE + RESTORE',
          metric: 'Recovery Action',
          detail:
            'Technical Corrective repairs compromised assets: wiping a ransomware-infected workstation and restoring clean data from verified backups, applying emergency patches, or EDR quarantine. Managerial Corrective defines incident reporting and escalation policies.',
          examHint: 'Audit Fix: Automated Backups & Restores are Technical Corrective—NOT Operational!',
        },
        {
          id: 'corr-ops-phys',
          title: 'Corrective: Operational & Physical',
          badge: 'CONTAIN & EXTINGUISH',
          packetLabel: 'LAW ENF / FIRE SUPP',
          metric: 'Minimize Damage',
          detail:
            'Operational Corrective involves human post-incident action such as contacting law enforcement after a break-in. Physical Corrective mitigates active physical harm—such as a fire extinguisher or clean-agent data-center fire suppression.',
          examHint: 'Corrective controls limit damage and restore systems AFTER an event is detected.',
        },
      ],
      messerNotes: [
        {
          heading: 'Detective Examples (Messer 1.1)',
          bullets: [
            'Technical: System logs, SIEM correlation alerts, intrusion detection systems (IDS).',
            'Managerial: Daily or weekly review of login reports and compliance audit checks.',
            'Operational: Security staff performing periodic property patrols.',
            'Physical: Motion detectors and surveillance systems alerting on unauthorized movement.',
          ],
        },
        {
          heading: 'Corrective Examples (Messer 1.1)',
          bullets: [
            'Technical: Wiping a ransomware-encrypted host and restoring clean backups; patching vulnerabilities.',
            'Managerial: Written incident reporting, escalation, and policy update procedures.',
            'Operational: Security personnel contacting law enforcement during or after a breach.',
            'Physical: Fire extinguishers and automated server-room fire suppression systems.',
          ],
        },
      ],
      examTrap:
        'Do not misclassify backups as Operational Corrective or Preventive. Restoring from backups does not prevent ransomware from running—it recovers systems afterward using technology (Technical Corrective).',
      quiz: {
        question:
          'After ransomware encrypts a file server, an engineer wipes the compromised OS volume and restores the files from last night’s immutable backup. Which control category and type does this represent?',
        options: [
          'Operational Preventive',
          'Technical Corrective',
          'Operational Corrective',
          'Managerial Compensating',
        ],
        correctIndex: 1,
        explanation:
          'Wiping an infected system and restoring data from backups repairs damage after an incident (Corrective) using software/storage systems (Technical).',
      },
    },
    {
      id: 'd1-1-compensating-sod',
      title: 'Compensating Controls & Separation of Duties',
      subtitle: 'Temporary alternative bridges when a primary control cannot be deployed yet',
      column: 'Bridge Controls',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'users',
      isMissingFromBase: true,
      hotspotCoords: { x: 52, y: 74 },
      summary:
        'A Compensating control is an alternative—often temporary—control used to achieve an equivalent level of risk reduction when the preferred primary control is unavailable, incompatible, or waiting on a vendor patch.',
      videoTitle: 'Security Controls',
      videoUrl: 'https://www.youtube.com/watch?v=STM3EUvL7wg',
      videoDuration: '11:48',
      steps: [
        {
          id: 'comp-tech',
          title: 'Technical Compensating',
          badge: 'TEMP FW RULE',
          packetLabel: 'VIRTUAL PATCH',
          metric: 'Bridge Until Patch',
          detail:
            'When a zero-day or legacy vulnerability has no vendor patch yet, engineers deploy a temporary firewall/IPS rule or isolate the legacy host on a restricted VLAN to block exploit traffic until a permanent patch exists.',
          examHint: 'Temporary firewall/IPS rule blocking an unpatched exploit = Technical Compensating.',
        },
        {
          id: 'comp-mgr-sod',
          title: 'Managerial: Separation of Duties',
          badge: 'ZERO SINGLE ABUSE',
          packetLabel: 'DUAL APPROVAL',
          metric: 'Fraud Resistance',
          detail:
            'Professor Messer specifically highlights Separation of Duties as a classic Managerial Compensating control: splitting critical tasks (e.g., requesting vs. approving a wire transfer or writing vs. deploying production code) prevents a single employee from committing undetected fraud.',
          examHint: 'Separation of Duties prevents one person from controlling an entire high-risk workflow.',
        },
        {
          id: 'comp-ops',
          title: 'Operational Compensating',
          badge: 'MULTIPLE GUARDS',
          packetLabel: '2-GUARD POST',
          metric: 'Human Backup',
          detail:
            'Deploying multiple simultaneous security guards at an entrance—for example, when an electronic badge reader malfunctions or during high-risk deliveries—compensates with human oversight until primary hardware returns.',
          examHint: 'Stationing extra guards while an electronic door lock is broken = Operational Compensating.',
        },
        {
          id: 'comp-phys',
          title: 'Physical Compensating',
          badge: 'BACKUP GENERATOR',
          packetLabel: 'DIESEL POWER',
          metric: 'Utility Bridge',
          detail:
            'A backup diesel power generator steps in when primary utility grid power fails, maintaining physical availability for data center racks and HVAC until commercial electrical service is restored.',
          examHint: 'Compensating controls bridge a gap when the primary control fails or cannot be applied.',
        },
      ],
      messerNotes: [
        {
          heading: 'Compensating Control Exam Triage',
          bullets: [
            'Definition: An alternative control that substitutes for a missing, broken, or impractical primary control.',
            'Technical: Adding a temporary firewall/IPS rule or isolating an unpatchable legacy VLAN.',
            'Managerial: Separation of duties (requiring two distinct roles to complete sensitive actions).',
            'Operational: Posting multiple simultaneous security guards.',
            'Physical: Backup power generator bridging a utility power outage.',
          ],
        },
      ],
      examTrap:
        'Look for keywords like "temporary," "legacy system cannot be patched," "broken primary control," or "alternative measure"—these almost always signal a Compensating control.',
      quiz: {
        question:
          'A critical medical imaging server runs a legacy OS that cannot receive a vendor security patch for 60 days. Security engineers place it behind a dedicated firewall rule blocking the vulnerable port. What type of control is this firewall rule in this scenario?',
        options: ['Deterrent', 'Directive', 'Compensating', 'Detective'],
        correctIndex: 2,
        explanation:
          'Because the firewall rule serves as a temporary alternative control reducing risk until the primary control (patching) can be applied, it functions as a Technical Compensating control.',
      },
    },
    {
      id: 'd1-1-directive-audit-fixes',
      title: 'Directive Controls & Audit Corrections',
      subtitle: 'Compliance-driven guidance plus 4 SY0-701 misclassification fixes',
      column: 'Guidance & Fixes',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'clipboard',
      isExamTrap: true,
      hotspotCoords: { x: 70, y: 83 },
      summary:
        'Directive controls instruct people how to behave securely rather than enforcing a hard block—making them relatively weak on their own because they rely on user compliance. Mastering Directive controls also resolves the 4 exact infographic audit corrections.',
      videoTitle: 'Security Controls',
      videoUrl: 'https://www.youtube.com/watch?v=STM3EUvL7wg',
      videoDuration: '11:48',
      steps: [
        {
          id: 'dir-tech-mgr',
          title: 'Directive: Tech & Managerial',
          badge: 'GUIDE COMPLIANCE',
          packetLabel: 'ENCRYPT FOLDER / AUP',
          metric: 'Relies on User',
          detail:
            'Technical Directive: a file storage instruction telling users to save confidential documents inside a designated encrypted folder (it directs behavior rather than blocking plain saves). Managerial Directive: written compliance policies and Acceptable Use Policies (AUP).',
          examHint: 'Audit Fix: GPO/MDM actively enforces blocks (Technical Preventive), NOT Directive!',
        },
        {
          id: 'dir-ops-phys',
          title: 'Directive: Operational & Physical',
          badge: 'TRAINING & SIGNS',
          packetLabel: 'COURSES / SIGNAGE',
          metric: 'Weakest Standalone',
          detail:
            'Operational Directive: security policy training courses teaching employees how to spot phishing and follow procedures. Physical Directive: an "Authorized Personnel Only" sign posted on an UNLOCKED door—anyone can physically push through unless they choose to obey.',
          examHint: 'Audit Fix: Security Training is Operational Directive (not Preventive); unlocked-door signs = Physical Directive.',
        },
        {
          id: 'dir-audit-1',
          title: 'Audit Fix: GPO/MDM & SOPs',
          badge: 'CORRECTION 1 & 2',
          packetLabel: 'GPO->PREV | SOP->MGR',
          metric: 'Exam Accuracy',
          detail:
            'Base infographic fixes: (1) Move GPO/MDM out of Technical Directive into Technical Preventive because GPOs actively block unauthorized actions. (2) Move SOPs out of Operational Directive into Managerial because written procedures are administrative.',
          examHint: 'Memorize: GPO/MDM = Technical Preventive; SOPs = Managerial.',
        },
        {
          id: 'dir-audit-2',
          title: 'Audit Fix: Backups & Training',
          badge: 'CORRECTION 3 & 4',
          packetLabel: 'BKP->TECH | TRN->DIR',
          metric: 'Zero Lost Points',
          detail:
            'Base infographic fixes: (3) Move Backups out of Operational Corrective into Technical Corrective because backup software restores system data. (4) Move Security Training out of Operational Preventive into Operational Directive because training guides humans rather than forcing compliance.',
          examHint: 'Directive controls are weaker standalone controls because users can ignore them.',
        },
      ],
      messerNotes: [
        {
          heading: 'Directive Control Examples (Messer 1.1)',
          bullets: [
            'Relatively weak control type because effectiveness depends on human obedience.',
            'Technical: Policy/instruction directing users to store sensitive files inside an encrypted folder.',
            'Managerial: Written compliance policies and Acceptable Use Policies (AUP).',
            'Operational: Security awareness and policy training courses.',
            'Physical: "Authorized Personnel Only" sign placed on an unlocked door.',
          ],
        },
        {
          heading: '4 Mandatory Base Infographic Corrections',
          bullets: [
            'GPO / MDM Rules -> Technical Preventive (NOT Technical Directive).',
            'SOPs -> Managerial (NOT Operational Directive).',
            'Backups -> Technical Corrective (NOT Operational Corrective).',
            'Security Training -> Operational Directive (NOT Operational Preventive).',
          ],
        },
      ],
      examTrap:
        'An "Authorized Personnel Only" sign on an UNLOCKED door is Physical Directive (it tells you what to do), whereas a "Trespassers Will Be Prosecuted" sign emphasizes punishment (Physical Deterrent).',
      quiz: {
        question:
          'An organization conducts mandatory annual security awareness classes instructing staff not to plug unknown USB drives into workstations, while USB ports remain enabled. How does SY0-701 classify this training?',
        options: [
          'Operational Preventive',
          'Operational Directive',
          'Technical Deterrent',
          'Managerial Corrective',
        ],
        correctIndex: 1,
        explanation:
          'Security training is delivered by people to people (Operational) and relies on user compliance rather than blocking the USB ports technically (Directive).',
      },
    },
  ],
};

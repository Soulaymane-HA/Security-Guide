import { ObjectiveModule } from '../../types';

export const OBJ_5_1: ObjectiveModule = {
  code: '5.1',
  domainNumber: 5,
  domainTitle: 'SECURITY PROGRAM MANAGEMENT & OVERSIGHT',
  domainWeight: '20%',
  title: 'OBJECTIVE 5.1: SECURITY GOVERNANCE',
  subtitle: 'Governance Pyramid, Data Roles, Org Structures & Legal Considerations',
  baseImagePath: '/images/5.1-Security-Governance.jpg',
  examFocus:
    'Governance authority increases UP toward executive Policies while specificity & change frequency increase DOWN toward Procedures and non-mandatory Guidelines. Know all 5 Data Roles (Owner, Controller, Processor, Custodian/Steward), DISABLE (never delete) offboarded accounts, and account for SOX/HIPAA retention, Legal Holds, Cloud Residency, and Centralized vs. Decentralized governance.',
  auditCorrections: [
    {
      id: '5.1-c1',
      severity: 'critical',
      title: 'Split Pyramid Arrow: Authority Goes UP, Specificity Goes DOWN',
      detail:
        'The static image combined both directions into one ambiguous double-headed arrow. Executive Authority increases UP toward Policies; technical specificity and frequency of change increase DOWN toward Procedures and Guidelines.',
    },
    {
      id: '5.1-c2',
      severity: 'missing',
      title: 'Entire Video Added: Security Considerations (SOX, HIPAA, Legal Holds, Cloud Residency)',
      detail:
        'Added regulatory retention (including application log files), SOX (2002), HIPAA transfer/disclosure rules, reporting illegal activity, Legal Holds, geographic breach disclosure timelines, air-gapped utilities vs. encrypted healthcare, and Local/National/Global scope.',
    },
    {
      id: '5.1-c3',
      severity: 'missing',
      title: 'Missing Data Roles Added: Data Controller, Data Processor & Data Steward',
      detail:
        'Added Data Controller (decides how data is used, e.g., internal payroll dept), Data Processor (processes data per instructions, e.g., external payroll vendor), and Data Steward (synonym for Custodian assigning sensitivity labels and exact access rights).',
    },
    {
      id: '5.1-c4',
      severity: 'missing',
      title: 'Replaced Objective 5.6 Training Strip with 5.1 Org Structures & Offboarding Rules',
      detail:
        'Added Boards vs. Committees, Public vs. Private sector governance, Centralized vs. Decentralized models, MAC vs. DAC & LDAP/AD standards, BCP/DRP/SDLC (Waterfall vs. Agile), CCB/SOAR, and the critical Offboarding rule: DISABLE—never delete—departing accounts.',
    },
  ],
  concepts: [
    {
      id: '5-1-gov-pyramid',
      title: 'Governance Document Hierarchy',
      subtitle: 'Authority UP · Specificity DOWN (Policies → Standards → Procedures + Guidelines)',
      column: 'hierarchy',
      color: 'blue',
      schemaType: 'stack',
      visualIcon: 'layers',
      hotspotCoords: { x: 25, y: 56 },
      summary:
        'A 4-tier governance stack translating executive intent into daily action. Policies, Standards, and Procedures are mandatory; Guidelines sit on an optional advisory rail. Executive Authority climbs UP while Specificity and change frequency increase DOWN.',
      videoTitle: 'Security Policies & Standards',
      videoUrl: 'https://www.youtube.com/watch?v=5kY9kvzeWjA',
      videoDuration: '11:02',
      steps: [
        {
          id: '5-1-gp-0',
          title: 'Policies (Apex · Mandatory · High-Level)',
          badge: 'AUTHORITY: MAX ↑',
          packetLabel: 'AUP · InfoSec · BCP/DRP',
          metric: 'Rarely Changed',
          detail:
            'Executive-approved rules stating WHAT the organization must do and WHY to maintain the CIA Triad. Includes Master Information Security Policies and the Acceptable Use Policy (AUP), which both guides employees and provides legal liability protection if someone is terminated for misconduct.',
          examHint: 'Policies define the "what & why" — technical security controls enforce them.',
        },
        {
          id: '5-1-gp-1',
          title: 'Standards (Mandatory · Technical Baselines)',
          badge: 'ISO / NIST BASELINES',
          packetLabel: 'LDAP/AD · MAC · AES/Salt',
          metric: 'Mandatory Rules',
          detail:
            'Formal, mandatory technical specifications derived from ISO, NIST, or custom organizational needs: password complexity & centralized LDAP/Active Directory authentication (no local switch/router accounts), MAC vs. DAC access control, role badges/biometrics/escorts, and approved encryption & salted-hash algorithms across Data at Rest, In Transit, and In Use.',
          examHint: 'Standards specify exact mandatory technologies, algorithms, and baselines.',
        },
        {
          id: '5-1-gp-2',
          title: 'Procedures (Mandatory · Step-by-Step SOPs)',
          badge: 'OPERATIONAL SOPs',
          packetLabel: 'CCB · Playbooks · SOAR',
          metric: 'Frequent Updates',
          detail:
            'Detailed, mandatory step-by-step instructions showing HOW to execute policies and standards: Change Control Board (CCB) workflows, onboarding/offboarding checklists, incident Playbooks, and SOAR automation updated through Continuous Improvement as emerging threats evolve.',
          examHint: 'Procedures = mandatory numbered steps (SOPs & Playbooks); changed most often.',
        },
        {
          id: '5-1-gp-3',
          title: 'Guidelines (Non-Mandatory · Advisory Rail)',
          badge: 'OPTIONAL · FLEXIBLE',
          packetLabel: 'Best Practices',
          metric: 'Specificity: High ↓',
          detail:
            'Recommended best practices, advisory tips, and suggested configurations that help staff make sound security decisions when no rigid standard exists. Guidelines are explicitly NON-MANDATORY.',
          examHint: 'Exam classic: ONLY Guidelines are non-mandatory; Policies, Standards, and Procedures are mandatory.',
        },
      ],
      messerNotes: [
        {
          heading: 'Pyramid Directionality & Enforceability',
          bullets: [
            'Authority points UP toward executive-signed Policies; Specificity and frequency of change point DOWN toward Procedures.',
            'Policies state the "what" and "why"; technical security controls actually enforce them.',
            'Acceptable Use Policy (AUP) has a dual purpose: tells users allowed device behavior AND shields the company legally during disciplinary terminations.',
            'Guidelines are strictly optional recommendations, never mandatory rules.',
          ],
        },
        {
          heading: 'Security Standards Domains (Prof Messer 5.1)',
          bullets: [
            'Frameworks: ISO (International Organization for Standardization) and NIST (National Institute of Standards and Technology).',
            'Authentication Standards: Ban local accounts on routers/switches/firewalls; centralize via LDAP to Active Directory.',
            'Physical Standards: Separate ID badge tiers (employee/contractor/guest), biometric electronic locks, motion monitoring, mandatory visitor escorts.',
            'Encryption Standards: Mandate salted password hashes and distinct crypto controls for Data at Rest, Data in Transit, and Data in Use.',
          ],
        },
      ],
      examTrap:
        'Never confuse Procedures with Guidelines! Procedures are MANDATORY step-by-step SOPs; ONLY Guidelines are optional recommendations. Also remember Authority goes UP while Specificity goes DOWN.',
      quiz: {
        question:
          'A CISO wants to publish flexible, recommended hardening tips for developers working on experimental prototypes without making compliance mandatory. Which governance document type should be created?',
        options: [
          'Security Policy',
          'Security Standard',
          'Standard Operating Procedure (SOP)',
          'Security Guideline',
        ],
        correctIndex: 3,
        explanation:
          'Guidelines are non-mandatory, flexible best practices and recommendations. Policies, Standards, and Procedures are all mandatory governance documents.',
      },
    },
    {
      id: '5-1-data-roles',
      title: 'Data Roles & Accountability Tree',
      subtitle: 'Data Owner · Data Controller · Data Processor · Data Custodian / Steward',
      column: 'roles',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'users',
      isExamTrap: true,
      hotspotCoords: { x: 74, y: 49 },
      summary:
        'Accountability for enterprise data splits across five SY0-701 roles. Understanding who holds executive liability (Owner), who sets usage rules (Controller), who executes processing (Processor), and who enforces daily technical labels and permissions (Custodian/Steward) is heavily tested.',
      videoTitle: 'Data Roles and Responsibilities',
      videoUrl: 'https://www.youtube.com/watch?v=gxNi-04yP8Q',
      videoDuration: '2:27',
      steps: [
        {
          id: '5-1-dr-0',
          title: 'Data Owner (Senior Executive Liability)',
          badge: 'ULTIMATE ACCOUNTABILITY',
          packetLabel: 'VP Sales · Treasurer',
          metric: 'Broad Oversight',
          detail:
            'A senior executive broadly responsible for all data within their business unit. Examples from Prof Messer: the VP of Sales is Data Owner for customer CRM records, and the Treasurer is Data Owner for all financial records.',
          examHint: 'Data Owner = high-level executive with ultimate accountability—not the person configuring ACLs.',
        },
        {
          id: '5-1-dr-1',
          title: 'Data Controller (Decides Purpose & Directs)',
          badge: 'SETS USAGE RULES',
          packetLabel: 'Internal Payroll Dept',
          metric: 'Directs Processor',
          detail:
            'Determines HOW and WHY personal or business data will be used and issues formal instructions to downstream processors. Example: your company’s internal Payroll Department decides pay schedules and instructs the external payroll vendor.',
          examHint: 'Controller = calls the shots on how data is used and instructs the Processor.',
        },
        {
          id: '5-1-dr-2',
          title: 'Data Processor (Executes on Behalf of Controller)',
          badge: 'EXTERNAL EXECUTION',
          packetLabel: '3rd-Party Payroll Vendor',
          metric: 'Follows Instructions',
          detail:
            'Processes or manipulates data strictly according to the Data Controller’s instructions. Example: an external Payroll Company receiving employee bank routing numbers and salary details solely to issue weekly paychecks.',
          examHint: 'If an external vendor runs calculations/storage under your company’s instructions, they are the Data Processor.',
        },
        {
          id: '5-1-dr-3',
          title: 'Data Custodian / Data Steward (Hands-On Protection)',
          badge: 'LABELS · ACLs · BACKUPS',
          packetLabel: 'Custodian = Steward',
          metric: 'Day-to-Day Security',
          detail:
            'Assigned to specific datasets to keep them accurate, private, and legally compliant. Per Prof Messer, Data Custodian and Data Steward are synonyms responsible for assigning sensitivity labels, binding labels to access controls, and determining exact user permissions.',
          examHint: 'SY0-701 treats Data Steward as a synonym for Data Custodian—hands-on labeling, encryption, backups, and permissions.',
        },
      ],
      messerNotes: [
        {
          heading: 'Exact Prof Messer Role Distinctions',
          bullets: [
            'Data Owner: Senior executive (VP of Sales, Treasurer) ultimately accountable for a broad data domain.',
            'Data Controller: Internal group (e.g., Payroll Dept) managing how data is used and giving instructions to the processor.',
            'Data Processor: Third party (e.g., external payroll company) executing processing tasks using that data.',
            'Data Custodian / Data Steward: Assigned to specific data types; maintains accuracy/privacy, regulatory compliance, sensitivity labels, and exact user access assignments.',
          ],
        },
      ],
      examTrap:
        'Watch the Payroll example! Your internal payroll department is the Data CONTROLLER (sets instructions), while the outsourced payroll service is the Data PROCESSOR. Also remember Data Steward ≈ Data Custodian for assigning sensitivity labels and granular access.',
      quiz: {
        question:
          'A company’s internal payroll department collects employee banking details and instructs an outsourced payroll firm on how to disburse bi-weekly direct deposits. Which role does the outsourced payroll firm fulfill?',
        options: [
          'Data Owner',
          'Data Controller',
          'Data Processor',
          'Data Steward',
        ],
        correctIndex: 2,
        explanation:
          'The internal payroll department is the Data Controller (deciding how data is used and issuing instructions), while the external payroll firm is the Data Processor executing tasks on the controller’s behalf.',
      },
    },
    {
      id: '5-1-org-structures',
      title: 'Governance Structures & Control Models',
      subtitle: 'Boards vs. Committees · Public vs. Private · Centralized vs. Decentralized · MAC/DAC',
      column: 'structures',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'shield',
      isMissingFromBase: true,
      hotspotCoords: { x: 74, y: 26 },
      summary:
        'How an organization distributes decision-making authority directly shapes policy enforcement—from executive Boards delegating to SME Committees, to open Public Sector oversight, Centralized vs. Decentralized models, and strict MAC/LDAP technical enforcement.',
      videoTitle: 'Security Procedures & Standards',
      videoUrl: 'https://www.youtube.com/watch?v=vJINnOZyQNg',
      videoDuration: '7:02',
      steps: [
        {
          id: '5-1-os-0',
          title: 'Boards vs. Committees',
          badge: 'STRATEGY → EXECUTION',
          packetLabel: 'Board → SME Committee',
          metric: 'Oversight Loop',
          detail:
            'A Board (e.g., Board of Directors) is a panel of specialists setting broad objectives, budgets, and risk appetite. Committees (SMEs plus a board member) receive board direction, engineer the implementation steps, execute them, and report results back for approval.',
          examHint: 'Board sets broad strategic goals; Committees translate goals into action and report back.',
        },
        {
          id: '5-1-os-1',
          title: 'Public Sector vs. Private Sector Governance',
          badge: 'TRANSPARENCY SPLIT',
          packetLabel: 'Open Meetings vs. Closed',
          metric: 'Regulatory Oversight',
          detail:
            'Public sector (government) governance contends with statutory laws, administrative rules, political accountability, and publicly open governance meetings. Private sector governance focuses on competitive agility and closed boardroom decisions.',
          examHint: 'Public sector governance proceedings are typically open to public inspection.',
        },
        {
          id: '5-1-os-2',
          title: 'Centralized vs. Decentralized Governance',
          badge: 'HQ vs. LOCAL UNITS',
          packetLabel: 'Uniform vs. Distributed',
          metric: 'Structure Choice',
          detail:
            'Centralized governance consolidates decision-making inside one central authority for strict uniformity. Decentralized governance delegates authority to regional offices or job-level specialists closest to daily operations. Neither model is universally right or wrong.',
          examHint: 'Centralized = single decision authority (consistent); Decentralized = distributed to local practitioners (agile).',
        },
        {
          id: '5-1-os-3',
          title: 'Access & Auth Standards (MAC vs. DAC · LDAP/AD)',
          badge: 'TECHNICAL GOVERNANCE',
          packetLabel: 'MAC > DAC · Central AD',
          metric: 'Zero Local Logins',
          detail:
            'Governance standards dictate technical models—such as prohibiting user-controlled Discretionary Access Control (DAC) in favor of system-enforced Mandatory Access Control (MAC), eliminating local device accounts via centralized LDAP/Active Directory, and enforcing physical badges, biometrics, and visitor escorts.',
          examHint: 'Banning local router/firewall logins in favor of LDAP/AD is a textbook Authentication Standard.',
        },
      ],
      messerNotes: [
        {
          heading: 'Organizational Governance Models',
          bullets: [
            'Board sets broad objectives/requirements; Committees (SMEs + board liaison) plan execution and report outcomes back.',
            'Public sector governance faces legal, administrative, and political pressures and conducts open public meetings.',
            'Centralized governance = one central decision group; Decentralized = distributed to personnel performing those jobs.',
          ],
        },
        {
          heading: 'Access & Physical Standards Enforcement',
          bullets: [
            'Access Control Standards can forbid DAC (owner grants access) and mandate MAC (central security labels).',
            'Authentication Standards disallow local accounts on switches/routers/firewalls, enforcing LDAP → Active Directory.',
            'Physical Standards specify distinct badge tiers, biometric door locks, motion sensors, escorted visitors, and badge revocation at offboarding.',
          ],
        },
      ],
      examTrap:
        'Do not assume Centralized governance is always "better" than Decentralized governance on SY0-701—both are valid choices depending on organizational size, culture, and regulatory need.',
      quiz: {
        question:
          'A Board of Directors establishes a strategic goal to achieve zero-trust network segmentation within 18 months. Which group is primarily responsible for translating that broad directive into concrete implementation steps and reporting progress back to the Board?',
        options: [
          'An external Data Processor',
          'A subject-matter expert Committee',
          'A Decentralized User Community',
          'A Public Sector Compliance Regulator',
        ],
        correctIndex: 1,
        explanation:
          'Committees consist of subject-matter experts (often with a board liaison) who take high-level directives from the Board, design and execute implementation steps, and present results back to the Board.',
      },
    },
    {
      id: '5-1-policies-lifecycle',
      title: 'Operational Policies: BCP, DRP, SDLC & Offboarding',
      subtitle: 'Continuity Plans · Change Control · Waterfall vs. Agile · DISABLE ≠ DELETE',
      column: 'lifecycle',
      color: 'teal',
      schemaType: 'timeline',
      visualIcon: 'clipboard',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 25, y: 36 },
      summary:
        'Critical operational governance policies keep the enterprise resilient through outages, software builds, infrastructure changes, and employee departures—including the #1 SY0-701 offboarding trap: always DISABLE departing accounts rather than deleting them.',
      videoTitle: 'Security Policies & Procedures',
      videoUrl: 'https://www.youtube.com/watch?v=5kY9kvzeWjA',
      videoDuration: '11:02',
      steps: [
        {
          id: '5-1-pl-0',
          title: 'BCP vs. DRP (Continuity vs. Widespread Disaster)',
          badge: 'RESILIENCE PLANS',
          packetLabel: 'Manual Ops vs. Alt Site',
          metric: 'Pre-Incident Tested',
          detail:
            'Business Continuity Plan (BCP) keeps daily operations running when technology fails (e.g., retail store calling credit-card approvals manually by phone when POS links fail). Disaster Recovery Plan (DRP) scales across the whole organization for extended natural, tech, or human disasters—requiring an alternate site and data recovery procedures.',
          examHint: 'BCP = keep business running during outages; DRP = recover IT/site after widespread disaster.',
        },
        {
          id: '5-1-pl-1',
          title: 'Incident Policies, IR Roles & SOAR Playbooks',
          badge: 'NIST SP 800-61 REV 2',
          packetLabel: 'Playbooks → SOAR',
          metric: '5 IR Role Groups',
          detail:
            'Incident policies map responses to malware, DDoS, and data theft across 5 groups: Incident Response Team (IRT), IT Security Mgmt, Compliance Officers, Technical Staff, and the User Community. Scenario-specific Playbooks (breach vs. ransomware) are automated via SOAR platforms.',
          examHint: 'SOAR integrates third-party security tools and converts manual Playbook steps into automated workflows.',
        },
        {
          id: '5-1-pl-2',
          title: 'SDLC (Waterfall vs. Agile) & Change Control (CCB)',
          badge: 'DEV & CHANGE RIGOR',
          packetLabel: 'CCB + Fallback Plan',
          metric: 'Zero Surprise Outages',
          detail:
            'Waterfall SDLC moves linearly (requirements → dev → test → deploy → maintain), while Agile rapidly repeats short iterative cycles. Change Management via a Change Control Board (CCB) reviews frequency, duration, install steps, and—most critically—a documented FALLBACK procedure if a change breaks production.',
          examHint: 'A Change Management policy is incomplete without a tested fallback/rollback procedure.',
        },
        {
          id: '5-1-pl-3',
          title: 'Offboarding Trap: DISABLE Account, NEVER Delete!',
          badge: 'EXAM TRAP: DISABLE',
          packetLabel: 'Keep Keys & Encrypted Data',
          metric: 'Preserve Forensics',
          detail:
            'Onboarding gets AUP signatures and provisions accounts/hardware. During Offboarding, NEVER delete the departing employee’s user account immediately—DISABLE it instead so account-bound decryption keys, encrypted files, emails, and audit trails are not permanently destroyed.',
          examHint: 'Exam gold: Offboarding = DISABLE account first (never immediate delete) to avoid losing encryption keys/data.',
        },
      ],
      messerNotes: [
        {
          heading: 'Critical Operational Policy Distinctions',
          bullets: [
            'BCP example: Credit card processing goes down → switch to manual phone authorizations (must be documented & tested before outages).',
            'DRP covers natural (floods/hurricanes), technology, and human-made disasters with a separate recovery site and data restore plan.',
            'SDLC: Waterfall = sequential linear stages; Agile = rapid iterative design/build/test/review loops.',
            'Change Management: Regular CCB reviews documenting frequency, duration, install steps, and mandatory fallback procedures.',
          ],
        },
        {
          heading: 'Onboarding vs. Offboarding Best Practice',
          bullets: [
            'Onboarding: Sign handbook & AUP, create account with least-privilege rights, provision company laptop/mobile gear.',
            'Offboarding: Reclaim physical assets/badges, secure stored data, and DISABLE (do NOT delete) the account so decryption keys and encrypted data remain recoverable.',
          ],
        },
      ],
      examTrap:
        'CRITICAL SY0-701 TRAP: When an employee leaves, immediately DELETING their account can permanently orphan EFS/BitLocker keys, encrypted files, and audit logs. Always DISABLE the account first during offboarding!',
      quiz: {
        question:
          'A senior financial analyst resigns abruptly from an organization that uses user-certificate file encryption. What is the BEST immediate offboarding action for their Active Directory account?',
        options: [
          'Delete the account immediately so no one can log in with it',
          'Disable the account to block access while preserving encryption keys and stored data',
          'Convert the account into a shared department account for their replacement',
          'Leave the account active for 30 days with a changed password',
        ],
        correctIndex: 1,
        explanation:
          'Disabling the account immediately revokes login capability while keeping the SID, encryption keys, encrypted files, and audit trails intact for authorized data recovery or legal hold.',
      },
    },
    {
      id: '5-1-security-considerations',
      title: 'Regulatory, Legal, Cloud & Industry Scope',
      subtitle: 'SOX · HIPAA · Legal Holds · Breach Disclosure · Cloud Residency · Local/National/Global',
      column: 'considerations',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'globe',
      isMissingFromBase: true,
      hotspotCoords: { x: 74, y: 80 },
      summary:
        'Security governance never operates in a vacuum. External laws, regulatory retention mandates (covering app data AND app logs), legal holds, cloud residency rules, industry safety profiles, and geographic scope dictate your entire security architecture.',
      videoTitle: 'Security Considerations',
      videoUrl: 'https://www.youtube.com/watch?v=4tGFraaP48Q',
      videoDuration: '4:51',
      steps: [
        {
          id: '5-1-sc-0',
          title: 'SOX, HIPAA & Regulatory Data/Log Retention',
          badge: 'COMPLIANCE MANDATES',
          packetLabel: 'App Data + App Logs',
          metric: 'Multi-Year Retention',
          detail:
            'Regulations dictate retention windows for BOTH application records (e.g., multi-year email archives) AND application log files. Sarbanes-Oxley (SOX, 2002) mandates protecting corporate financial data & authorized availability; HIPAA governs PHI storage, electronic transfer, and third-party disclosure.',
          examHint: 'Retention mandates apply to application LOG FILES too—not just databases and emails.',
        },
        {
          id: '5-1-sc-1',
          title: 'Legal Holds, Reporting & Breach Disclosure',
          badge: 'LEGAL OBLIGATIONS',
          packetLabel: 'Freeze Deletion · Notify',
          metric: 'Strict Jurisdictional Timers',
          detail:
            'IT security must maintain formal procedures to report illegal activities, immediately freeze normal retention/deletion under a Legal Hold to preserve litigation evidence, and comply with geographic Breach Disclosure deadlines that vary widely by state or country.',
          examHint: 'A Legal Hold overrides scheduled data-destruction policies to preserve potential evidence.',
        },
        {
          id: '5-1-sc-2',
          title: 'Cloud Data Residency & Industry Architectures',
          badge: 'SOVEREIGNTY & SECTOR',
          packetLabel: 'Air-Gap vs. Encryption',
          metric: 'Industry-Driven Controls',
          detail:
            'Cloud elasticity lets workloads spin up worldwide, creating Data Residency / Sovereignty violations if citizen data leaves national borders. Industry needs diverge sharply: Power Utilities/Electrical Generation favor AIR-GAPPED networks, whereas Healthcare requires rapid clinical availability protected via ENCRYPTION.',
          examHint: 'Know Prof Messer’s contrast: Power Utilities = Air-Gapped isolation; Healthcare = Encryption + Availability.',
        },
        {
          id: '5-1-sc-3',
          title: 'Organizational Scope: Local, National & Global',
          badge: 'GEOGRAPHIC FOOTPRINT',
          packetLabel: 'Local → National → Global',
          metric: 'Cross-Border Complexity',
          detail:
            'Local/Regional entities (city, county, state) govern area-specific operations; National organizations (federal, defense, multi-state) enforce high-assurance confidentiality & encryption; Global enterprises navigate overlapping, sometimes conflicting international privacy and data-protection statutes.',
          examHint: 'Global scope dramatically multiplies compliance complexity due to conflicting cross-border laws.',
        },
      ],
      messerNotes: [
        {
          heading: 'Laws, Retention & Legal Holds (Prof Messer 5.1)',
          bullets: [
            'SOX (Public Company Accounting Reform and Investor Protection Act of 2002): Protects financial integrity and authorized availability.',
            'HIPAA: Controls healthcare PHI storage, transfer, and third-party disclosure.',
            'Regulatory retention explicitly covers both application-stored data AND application log files.',
            'Legal Hold: Suspends normal purging to preserve data for future legal proceedings; Breach Disclosure timelines vary by geography.',
          ],
        },
        {
          heading: 'Cloud Residency, Industry & Geographic Scope',
          bullets: [
            'Cloud Data Residency/Sovereignty: Laws mandating citizen data remain physically within national borders.',
            'Public Utilities / Power Generation: Strict access controls using air-gapped networks.',
            'Healthcare / Medicine: Cannot air-gap clinical records—uses encryption & access controls to balance privacy with availability.',
            'Scope tiers: Local/Regional (city/state) → National (federal/defense) → Global (multi-country privacy compliance).',
          ],
        },
      ],
      examTrap:
        'Exam questions love contrasting Public Utilities (air-gapped isolation) vs. Healthcare (encryption so doctors keep fast access), and testing whether you remember a Legal Hold immediately pauses automated deletion schedules.',
      quiz: {
        question:
          'General counsel notifies the security team that the company is facing a lawsuit involving a former vendor whose email archives are scheduled for automated 7-year purging tomorrow. What governance mechanism must IT enforce immediately?',
        options: [
          'A Policy Exemption',
          'A Legal Hold suspending automated deletion',
          'A Data Residency migration to an offshore cloud region',
          'An Air-Gap isolation policy',
        ],
        correctIndex: 1,
        explanation:
          'A Legal Hold requires IT security to immediately preserve all relevant records and logs—overriding normal retention/deletion schedules—so evidence remains intact for legal proceedings.',
      },
    },
  ],
};

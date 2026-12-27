import { ObjectiveModule } from '../../types';

export const OBJ_1_2: ObjectiveModule = {
  code: '1.2',
  domainNumber: 1,
  domainTitle: 'General Security Concepts',
  domainWeight: '12%',
  title: 'Fundamental Security Concepts',
  subtitle: 'CIA Triad, Non-Repudiation, AAA, Zero Trust, Physical Security, Deception & Gap Analysis',
  baseImagePath: '/images/1.2-Fundamental-Security-Concepts.jpg',
  examFocus:
    'Zero Trust separates the Control Plane (PDP = bidirectional PE ↔ PA) from the Data Plane (PEP); Non-repudiation proves both integrity and origin via digital signatures.',
  auditCorrections: [
    {
      id: '1.2-c1',
      severity: 'critical',
      title: 'Zero Trust PE ↔ PA Link Must Be Bidirectional (Forming the PDP)',
      detail:
        'In the base infographic, Policy Engine (PE) points one-way to Policy Administrator (PA). Per NIST SP 800-207 & Professor Messer, PE and PA communicate bidirectionally and together constitute the Policy Decision Point (PDP).',
    },
    {
      id: '1.2-c2',
      severity: 'critical',
      title: 'Access Vestibule Interlocking Doors Never Open Simultaneously',
      detail:
        'The base image depicts both outer and inner vestibule doors open at the same time—defeating tailgating prevention! A true interlocking chamber enforces that the outer door closes and locks before the inner door unlocks.',
    },
    {
      id: '1.2-c3',
      severity: 'missing',
      title: 'Added Gap Analysis, 4 Physical Sensors, Device Certs & Honeyfiles/Honeytokens',
      detail:
        'The entire Gap Analysis video (NIST SP 800-171 Rev 2, ISO/IEC 27001, Red/Yellow/Green matrix), Device Authentication via Digital Certificates, 4 Sensor Types (IR, Pressure, Microwave, Ultrasonic), and Honeyfiles/Honeytokens were missing from the static image.',
    },
  ],
  concepts: [
    {
      id: 'd1-2-cia-nonrepudiation',
      title: 'CIA Triad (AIC) & Non-Repudiation',
      subtitle: 'Confidentiality, Integrity, Availability plus cryptographic proof of origin',
      column: 'Core Principles',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'shield',
      isExamTrap: true,
      hotspotCoords: { x: 17, y: 45 },
      summary:
        'The CIA Triad (also called the AIC Triad to avoid confusion with the intelligence agency) underpins every security control, while Non-Repudiation pairs hashing with asymmetric digital signatures so a sender cannot falsely deny creating a message.',
      videoTitle: 'The CIA Triad',
      videoUrl: 'https://www.youtube.com/watch?v=SBcDGb9l6yo',
      videoDuration: '5:17',
      steps: [
        {
          id: 'cia-conf',
          title: 'Confidentiality',
          badge: 'PREVENT DISCLOSURE',
          packetLabel: 'AES / MFA / ACL',
          metric: 'Authorized Eyes Only',
          detail:
            'Prevents unauthorized disclosure of sensitive data at rest, in transit, or in use. Enforced via encryption, access control lists (ACLs), multi-factor authentication (MFA), and least privilege.',
          examHint: 'Data breach or eavesdropping violates Confidentiality.',
        },
        {
          id: 'cia-int',
          title: 'Integrity',
          badge: 'PREVENT TAMPERING',
          packetLabel: 'SHA-256 / SIG',
          metric: 'Unaltered Data',
          detail:
            'Ensures information has not been modified improperly in storage or transit. Verified through cryptographic hashing (message digests), digital signatures, certificates, and file integrity monitoring.',
          examHint: 'Altered records or mismatched file hashes indicate an Integrity failure.',
        },
        {
          id: 'cia-avail',
          title: 'Availability',
          badge: 'ENSURE UPTIME',
          packetLabel: 'REDUNDANCY / PATCH',
          metric: 'Always Accessible',
          detail:
            'Guarantees systems and data remain operational and reachable when authorized users need them. Supported by hardware redundancy, fault tolerance, timely patching, backups, and DDoS mitigation.',
          examHint: 'Ransomware outage, power loss, or DDoS directly targets Availability.',
        },
        {
          id: 'cia-nonrep',
          title: 'Non-Repudiation (Digital Signatures)',
          badge: 'INTEGRITY + ORIGIN',
          packetLabel: 'PRIV SIGN / PUB VERIFY',
          metric: 'Undeniable Proof',
          detail:
            'Combines Proof of Integrity (hashing the message) with Proof of Origin (encrypting the hash with the sender’s PRIVATE key). Anyone can decrypt the signature with the sender’s PUBLIC key—proving only the private-key holder signed it.',
          examHint: 'Digital signatures provide Integrity + Authentication + Non-Repudiation (NOT Confidentiality).',
        },
      ],
      messerNotes: [
        {
          heading: 'CIA / AIC Triad Mechanisms',
          bullets: [
            'Confidentiality: Encryption, MFA, access controls (ACLs), permissions.',
            'Integrity: Hashing (SHA-256), digital signatures, certificates, non-repudiation.',
            'Availability: Redundancy, fault tolerance, patching, failover, backups.',
          ],
        },
        {
          heading: 'Non-Repudiation Mechanics (Prof Messer 1.2)',
          bullets: [
            'Two pillars: Proof of Integrity (hash matches) + Proof of Origin (signed by unique private key).',
            'Sender hashes plaintext -> encrypts hash with Sender Private Key -> attaches digital signature.',
            'Receiver hashes received message and decrypts signature with Sender Public Key -> matching digests prove authenticity and non-repudiation.',
          ],
        },
      ],
      examTrap:
        'Digital signatures do NOT encrypt the message body for Confidentiality—they encrypt only the hash using the sender’s PRIVATE key to prove Integrity, Authentication, and Non-Repudiation.',
      quiz: {
        question:
          'A finance director signs an electronic wire approval so they cannot later claim they never authorized the transaction. Which mechanism cryptographically enforces Non-Repudiation?',
        options: [
          'Encrypting the wire file with a shared symmetric AES-256 key',
          'Hashing the approval and encrypting the hash with the director’s private key',
          'Hashing the approval and encrypting the hash with the bank’s public key',
          'Storing the approval inside an access-controlled VLAN',
        ],
        correctIndex: 1,
        explanation:
          'Non-repudiation requires Proof of Integrity (a hash) plus Proof of Origin (encrypting that hash with the sender’s unique private key so anyone can verify it with the matching public key).',
      },
    },
    {
      id: 'd1-2-aaa-device-auth',
      title: 'AAA Framework & Device Certificates',
      subtitle: 'Identification, Authentication, Authorization Models, and Accounting logs',
      column: 'Identity & Access',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'key',
      hotspotCoords: { x: 17, y: 74 },
      summary:
        'AAA governs who enters the network, what resources they can touch, and what audit trail remains. In enterprise deployments, a VPN concentrator or switch forwards credentials to a centralized AAA server, and managed endpoints prove identity via CA-issued Device Certificates.',
      videoTitle: 'Authentication, Authorization, and Accounting',
      videoUrl: 'https://www.youtube.com/watch?v=AhaZtj5P2a8',
      videoDuration: '9:03',
      steps: [
        {
          id: 'aaa-ident-auth',
          title: 'Identification & Authentication',
          badge: 'CLAIM & PROVE',
          packetLabel: 'USER -> AAA SERVER',
          metric: 'MFA + VPN Flow',
          detail:
            'Identification happens first when a user claims an identity (username). Authentication verifies that claim—passing credentials through a VPN concentrator or network gateway to a centralized AAA server (RADIUS/TACACS+/AD) using passwords, tokens, or biometrics.',
          examHint: 'Typing a username is Identification; proving it with a password/MFA is Authentication.',
        },
        {
          id: 'aaa-device-cert',
          title: 'Device Authentication (Certificates)',
          badge: 'MACHINE IDENTITY',
          packetLabel: 'X.509 + CA TRUST',
          metric: 'Zero Rogue Hosts',
          detail:
            'Users aren’t the only entities authenticated: enterprise laptops and mobile devices carry unique X.509 digital certificates signed by an internal Certificate Authority (CA) so the AAA server validates BOTH user AND trusted corporate device.',
          examHint: 'Device Authentication via CA-signed digital certificates stops unmanaged BYOD hosts from joining.',
        },
        {
          id: 'aaa-authz',
          title: 'Authorization Models',
          badge: 'GRANT PERMISSIONS',
          packetLabel: 'ROLES / ATTRIBUTES',
          metric: 'Scalable Abstraction',
          detail:
            'Authorization determines what an authenticated subject is allowed to access. Rather than assigning permissions one user at a time, enterprises use scalable Authorization Models (Role-Based, Group-Based, or Attribute-Based abstraction layers).',
          examHint: 'Authorization models act as a scalable abstraction layer between identities and resources.',
        },
        {
          id: 'aaa-acct',
          title: 'Accounting & Audit Trails',
          badge: 'TRACK & LOG',
          packetLabel: 'LOGIN / DURATION',
          metric: 'Forensic Proof',
          detail:
            'Accounting records every session detail—login timestamps, IP addresses, resources accessed, commands executed, data transferred, and logout times—feeding SIEM analytics, billing, and incident forensics.',
          examHint: 'When a question asks about tracking session length, login times, or audit logs, choose Accounting.',
        },
      ],
      messerNotes: [
        {
          heading: 'Operational AAA Flow (Messer 1.2)',
          bullets: [
            'Step 0 — Identification: Claiming who you are (username, email, employee ID).',
            'Authentication: Proving identity via centralized AAA server behind a VPN concentrator or NAC switch.',
            'Device Authentication: Installing CA-signed digital certificates on managed devices so the network trusts the endpoint itself.',
            'Authorization: Enforcing access via scalable Authorization Models (roles, groups, attributes).',
            'Accounting: Logging login times, accessed resources, transferred bytes, and session teardown.',
          ],
        },
      ],
      examTrap:
        'Don’t skip Identification or Device Authentication: a username alone does NOT authenticate you, and strong enterprise AAA verifies the device certificate via an internal CA alongside user credentials.',
      quiz: {
        question:
          'A company wants its VPN concentrator to verify that only company-owned laptops—not personal home PCs—can establish remote tunnels even if a user enters valid MFA credentials. Which AAA capability fulfills this?',
        options: [
          'Accounting session timestamps',
          'Device Authentication using CA-signed digital certificates',
          'Discretionary password complexity policies',
          'Honeytoken alert injection',
        ],
        correctIndex: 1,
        explanation:
          'Device Authentication installs unique digital certificates issued by the corporate Certificate Authority (CA) on managed endpoints so the AAA infrastructure validates the machine as well as the user.',
      },
    },
    {
      id: 'd1-2-zero-trust',
      title: 'Zero Trust Architecture (Control vs. Data Plane)',
      subtitle: 'Never trust, always verify — PDP (PE ↔ PA) governing every PEP request',
      column: 'Zero Trust',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'network',
      isExamTrap: true,
      hotspotCoords: { x: 50, y: 52 },
      summary:
        'Zero Trust eliminates implicit trust based on network location (even inside the corporate LAN). Every session passes through a Data Plane Policy Enforcement Point (PEP) that queries the Control Plane Policy Decision Point (PDP = bidirectional PE ↔ PA) using Adaptive Identity.',
      videoTitle: 'Zero Trust',
      videoUrl: 'https://www.youtube.com/watch?v=zC_Pndpg8-c',
      videoDuration: '10:04',
      steps: [
        {
          id: 'zt-zones',
          title: 'Eliminate Implicit Trust & Security Zones',
          badge: 'UNTRUSTED -> TRUSTED',
          packetLabel: 'ZERO IMPLICIT',
          metric: 'Limited Entry Points',
          detail:
            'Legacy perimeter security granted implicit trust to anyone inside the office LAN. Zero Trust divides environments into strict Security Zones (Untrusted -> PEP -> Trusted; Internal/External) and limits entry points (in-building or authenticated VPN only).',
          examHint: 'Being on the internal corporate network grants ZERO automatic trust in Zero Trust.',
        },
        {
          id: 'zt-adaptive',
          title: 'Adaptive Identity & Policy-Driven Access',
          badge: 'CONTEXT CHECK',
          packetLabel: 'GEO / IP / ROLE',
          metric: 'Dynamic Scoring',
          detail:
            'Access decisions are policy-driven and continuously evaluate Adaptive Identity context: geolocation, source IP reputation, employee vs. contractor status, device posture/certificates, and connection type (wired, Wi-Fi, VPN).',
          examHint: 'Adaptive Identity dynamically adjusts trust based on geolocation, connection type, and user role.',
        },
        {
          id: 'zt-control-plane',
          title: 'Control Plane: PDP (PE ↔ PA Bidirectional)',
          badge: 'DECISION ENGINE',
          packetLabel: 'PE <-> PA (PDP)',
          metric: 'Audit Fix Applied',
          detail:
            'The Control Plane houses the Policy Decision Point (PDP), formed by two bidirectionally communicating components: the Policy Engine (PE) grants, denies, or revokes access using policy + threat intel, while the Policy Administrator (PA) generates session tokens/credentials and commands the PEP.',
          examHint: 'Audit Fix: PE ↔ PA is BIDIRECTIONAL and together they form the PDP.',
        },
        {
          id: 'zt-data-plane',
          title: 'Data Plane: PEP & Micro-Segmented Resources',
          badge: 'ENFORCEMENT GATE',
          packetLabel: 'PEP -> RESOURCE',
          metric: 'Per-Session Tunnel',
          detail:
            'The Data Plane handles actual user traffic. The Policy Enforcement Point (PEP) intercepts the subject’s request, awaits PA authorization, and establishes or terminates an isolated path to micro-segmented Data, Apps, Cloud, or Network resources.',
          examHint: 'Control Plane = Decisions (PE + PA); Data Plane = Enforcement & Traffic (PEP).',
        },
      ],
      messerNotes: [
        {
          heading: 'Control Plane vs. Data Plane (NIST SP 800-207 / Messer)',
          bullets: [
            'Policy Decision Point (PDP) = Policy Engine (PE) + Policy Administrator (PA) communicating bidirectionally.',
            'Policy Engine (PE): Brain that decides whether to grant, deny, or revoke access based on policy and context.',
            'Policy Administrator (PA): Executes PE decisions by generating session tokens/keys and instructing the PEP to open/close connections.',
            'Policy Enforcement Point (PEP): Lives in the Data Plane; enables, monitors, and terminates actual traffic between Subject and Enterprise Resource.',
          ],
        },
        {
          heading: 'Zero Trust Core Tenets',
          bullets: [
            'Eliminate Implicit Trust everywhere—verify every request explicitly.',
            'Adaptive Identity inspects geolocation, IP, employee vs. contractor status, and connection type.',
            'Security Zones separate Untrusted subjects from Trusted micro-segmented resources with minimal entry points.',
          ],
        },
      ],
      examTrap:
        'Know exact Zero Trust roles: Policy Engine (PE) makes the allow/deny decision, Policy Administrator (PA) creates session tokens and communicates with the PEP, and Policy Enforcement Point (PEP) sits in the Data Plane enforcing traffic.',
      quiz: {
        question:
          'In a Zero Trust Architecture, which Control Plane component generates session-specific credentials/tokens and instructs the Policy Enforcement Point (PEP) to allow or terminate a connection?',
        options: [
          'Policy Engine (PE)',
          'Policy Administrator (PA)',
          'Implicit Trust Zone',
          'SIEM Collector',
        ],
        correctIndex: 1,
        explanation:
          'The Policy Engine (PE) makes the access decision, while the Policy Administrator (PA) establishes/shuts down the communication path by generating session tokens and signaling the Data Plane PEP.',
      },
    },
    {
      id: 'd1-2-physical-deception',
      title: 'Physical Security, 4 Sensors & Deception Defense',
      subtitle: 'Interlocking vestibules, IR/Pressure/Microwave/Ultrasonic sensors & Honey-traps',
      column: 'Physical & Deception',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'radar',
      isExamTrap: true,
      hotspotCoords: { x: 83, y: 53 },
      summary:
        'Layered physical defenses deter, block, and detect site intruders using bollards, fencing, interlocking access vestibules, guards, and 4 sensor modalities—while active Deception technology (honeypots, honeynets, honeyfiles, honeytokens) baits and exposes attackers inside the network.',
      videoTitle: 'Physical Security & Deception',
      videoUrl: 'https://www.youtube.com/watch?v=YtT8q2mUM9c',
      videoDuration: '8:17',
      steps: [
        {
          id: 'phys-perimeter',
          title: 'Perimeter: Bollards, Fencing, CCTV & Guards',
          badge: 'OUTER DEFENSE',
          packetLabel: 'BOLLARD / 2-PERSON',
          metric: 'Layered Site Control',
          detail:
            'Bollards halt vehicle ramming; fencing (transparent for guard visibility vs. opaque for privacy, topped with razor wire) defines boundaries; security lighting & CCTV (motion, object, facial, license-plate recognition) watch approaches; ID badges (visual + electronic door logs) and Security Guards with Two-Person Integrity prevent solo abuse.',
          examHint: 'Two-Person Integrity requires two authorized individuals together in sensitive vaults.',
        },
        {
          id: 'phys-vestibule',
          title: 'Interlocking Access Vestibule',
          badge: 'ONE DOOR OPEN ONLY',
          packetLabel: 'OUTER LOCK -> INNER',
          metric: 'Stops Tailgating',
          detail:
            'An Access Control Vestibule traps tailgaters between two interlocking doors. Audit Fix: Both doors MUST NEVER open simultaneously—the outer door must fully close and lock before the inner door unlocks after a second badge/biometric check.',
          examHint: 'Access Vestibules prevent tailgating/piggybacking via mutually exclusive interlocking doors.',
        },
        {
          id: 'phys-sensors',
          title: '4 Physical Motion & Intrusion Sensors',
          badge: 'IR / PRESS / MW / US',
          packetLabel: '4 SENSOR MODES',
          metric: 'Zero Blind Spots',
          detail:
            'SY0-701 tests 4 physical sensors: (1) Infrared (IR) detects body heat signatures; (2) Pressure sensors detect weight under floor mats or server tiles; (3) Microwave sensors emit radio waves and detect Doppler frequency shifts; (4) Ultrasonic sensors emit high-frequency sound waves to spot movement.',
          examHint: 'IR = heat, Pressure = floor weight, Microwave = RF Doppler shift, Ultrasonic = sound waves.',
        },
        {
          id: 'phys-deception',
          title: 'Deception: Honeypot, Honeynet, Honeyfile, Honeytoken',
          badge: 'BAIT & EXPOSE',
          packetLabel: 'TRAP / CANARY',
          metric: 'Early Intrusion Alert',
          detail:
            'Honeypot = single decoy system; Honeynet = interconnected decoy network (e.g., projecthoneypot.org). Honeyfile = enticing bait file (e.g., `passwords.txt`) alerting SOC the instant it is opened. Honeytoken = traceable fake data (fake API keys, unused email addresses, falsified DB records, tracking pixels).',
          examHint: 'Fake API keys or bogus customer rows in a database = Honeytokens; `passwords.txt` = Honeyfile.',
        },
      ],
      messerNotes: [
        {
          heading: 'Physical Controls & 4 Sensor Types (Messer 1.2)',
          bullets: [
            'Bollards stop vehicles; Fencing can be transparent (sightlines) or opaque (privacy) with razor wire.',
            'CCTV supports motion, object, facial, and license-plate detection; paired with bright security lighting.',
            'ID Badges provide both visual verification and electronic door-access audit logs; Guards enforce Two-Person Integrity.',
            'Access Vestibule enforces interlocking doors: Outer Door closes & locks before Inner Door opens.',
            '4 Sensors: Infrared (heat), Pressure (weight), Microwave (RF wave shift), Ultrasonic (sound wave shift).',
          ],
        },
        {
          heading: 'Deception & Disruption (Messer 1.2)',
          bullets: [
            'Honeypot: Single attractive decoy host; Honeynet: Full simulated network of decoys (projecthoneypot.org).',
            'Honeyfile: Bait file like `passwords.txt` or `payroll_2026.xlsx` that triggers immediate alerts on access.',
            'Honeytoken: Trackable fabricated strings (fake AWS API keys, bogus DB rows, unused email traps, tracking pixels).',
          ],
        },
      ],
      examTrap:
        'Differentiate Honeyfiles from Honeytokens on SY0-701: a decoy file sitting on a share (`passwords.txt`) is a Honeyfile, whereas a fabricated database record, fake API key, or web tracking pixel planted to trace exfiltration is a Honeytoken.',
      quiz: {
        question:
          'Security engineers plant a fake AWS API key and a fabricated customer row inside a production database so that if an attacker dumps and uses the data, an alert fires immediately. What deception technology is this?',
        options: ['Honeynet', 'Honeytoken', 'Access Control Vestibule', 'Microwave Sensor'],
        correctIndex: 1,
        explanation:
          'Traceable fabricated records, fake API keys, unused email addresses, or tracking pixels designed to expose unauthorized use or exfiltration are Honeytokens.',
      },
    },
    {
      id: 'd1-2-gap-analysis',
      title: 'Gap Analysis & Security Baselines',
      subtitle: 'Measuring Current State vs. Target Baseline with a Red / Yellow / Green roadmap',
      column: 'Gap Analysis',
      color: 'amber',
      schemaType: 'timeline',
      visualIcon: 'clipboard',
      isMissingFromBase: true,
      hotspotCoords: { x: 83, y: 80 },
      summary:
        'Entirely omitted from the static base infographic, Gap Analysis systematically compares an organization’s current security posture against a target security baseline (such as NIST SP 800-171 Rev 2 or ISO/IEC 27001) to produce a budgeted, prioritized remediation roadmap.',
      videoTitle: 'Gap Analysis',
      videoUrl: 'https://www.youtube.com/watch?v=cuTVyyS5C7M',
      videoDuration: '6:44',
      steps: [
        {
          id: 'gap-baselines',
          title: 'Select Target Security Baseline',
          badge: 'NIST / ISO / CUSTOM',
          packetLabel: '800-171 / 27001',
          metric: 'Target State',
          detail:
            'Every Gap Analysis starts by choosing the desired Target State benchmark: regulatory/industry frameworks like NIST SP 800-171 Rev 2 (protecting Controlled Unclassified Information), ISO/IEC 27001 (ISMS standard), or a custom internal security baseline.',
          examHint: 'Know Professor Messer’s two named baseline frameworks: NIST SP 800-171 Rev 2 and ISO/IEC 27001.',
        },
        {
          id: 'gap-evaluate',
          title: 'Assess People, Policies & Systems',
          badge: 'CURRENT STATE',
          packetLabel: 'AUDIT 3 PILLARS',
          metric: 'Find Missing Controls',
          detail:
            'Assessors measure the organization’s Current State across three domains—People (training, staffing), Policies (SOPs, governance), and Systems (encryption, MFA, patching)—and identify every delta separating current reality from the target baseline.',
          examHint: 'Gap Analysis evaluates People, Policies, AND Technical Systems—not just software.',
        },
        {
          id: 'gap-matrix',
          title: 'Red / Yellow / Green Prioritization Matrix',
          badge: 'R / Y / G TRIAGE',
          packetLabel: 'CRITICAL -> MET',
          metric: 'Risk-Ranked Gaps',
          detail:
            'Findings are scored in a Red / Yellow / Green matrix: Red = severe missing control requiring urgent remediation; Yellow = partial implementation needing completion; Green = baseline requirement fully satisfied.',
          examHint: 'R/Y/G prioritization tells leadership exactly where to spend limited budget first.',
        },
        {
          id: 'gap-report',
          title: 'Gap Analysis Report & Remediation Roadmap',
          badge: 'COST / TIME / CHANGE',
          packetLabel: 'ACTION PLAN',
          metric: 'Executive Sign-Off',
          detail:
            'The final Gap Analysis Report translates technical gaps into business planning: estimated time, budget/cost, required equipment/licenses, and formal Change Control steps needed to close every Red and Yellow gap.',
          examHint: 'The report must include time, cost, equipment, and change-control impact.',
        },
      ],
      messerNotes: [
        {
          heading: 'Gap Analysis Workflow (Prof Messer 1.2)',
          bullets: [
            'Compares Current State against Target State to identify missing controls and build a remediation roadmap.',
            'Common Security Baselines: NIST SP 800-171 Rev 2, ISO/IEC 27001, or custom corporate baselines.',
            'Evaluates three pillars: People, Policies, and Systems.',
            'Gap Analysis Report documents: implementation time, financial cost, new equipment, and change-control requirements.',
            'Visualized with a Red / Yellow / Green prioritization matrix for executive action.',
          ],
        },
      ],
      examTrap:
        'Gap Analysis is NOT a vulnerability scan or penetration test—it is a high-level strategic comparison of your current People, Policies, and Systems against a target baseline framework (NIST 800-171 / ISO 27001).',
      quiz: {
        question:
          'A CISO wants to compare the company’s current people, policies, and technical controls against ISO/IEC 27001 and produce a Red/Yellow/Green budget and timeline roadmap. Which process should the CISO conduct?',
        options: [
          'Penetration Testing',
          'Gap Analysis',
          'Honeynet Deployment',
          'Passive Reconnaissance',
        ],
        correctIndex: 1,
        explanation:
          'A Gap Analysis measures an organization’s Current State against a Target Security Baseline (such as ISO/IEC 27001 or NIST SP 800-171) and delivers a prioritized R/Y/G remediation roadmap with cost, time, and equipment estimates.',
      },
    },
  ],
};

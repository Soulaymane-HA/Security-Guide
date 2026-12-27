import { ObjectiveModule } from '../../types';

export const OBJ_5_6: ObjectiveModule = {
  code: '5.6',
  domainNumber: 5,
  domainTitle: 'SECURITY PROGRAM MANAGEMENT & OVERSIGHT',
  domainWeight: '20%',
  title: 'OBJECTIVE 5.6: SECURITY AWARENESS & USER TRAINING',
  subtitle: 'Phishing Telemetry & Escalation, 3 Anomalous Behavior Categories, OPSEC/WFH & Pre-Login Third-Party Gate',
  baseImagePath: '/images/5.6-Security-Awareness-Practices.jpg',
  examFocus:
    'Turn every employee and third party into a measurable Human Firewall: run simulated phishing campaigns with daily metrics (click rate, password manager & MFA adoption) and repeat-offender escalation; classify all 3 SY0-701 Anomalous Behavior types (Risky, Unexpected, Unintentional); practice OPSEC (attacker perspective), situational awareness, untrusted charging-cable avoidance, WFH family lockout & Windows GPO password enforcement; and mandate role-based & third-party training BEFORE first network login.',
  auditCorrections: [
    {
      id: '5.6-c1',
      severity: 'missing',
      title: 'ALL 3 SY0-701 Anomalous Behavior Categories Added',
      detail:
        'The base 5.6 infographic omitted Prof Messer’s official three-category workstation monitoring framework: (1) Risky Behavior, (2) Unexpected Behavior, and (3) Unintentional Behavior (Human Error), plus multi-approval & active file-alert insider threat controls.',
    },
    {
      id: '5.6-c2',
      severity: 'missing',
      title: 'OPSEC, Situational Awareness, Untrusted Charging Cables & WFH Controls Added',
      detail:
        'Trimmed non-Messer filler (Clean Desk, Screen Privacy, Propped Doors, AI-Scam Updates) in favor of SY0-701 exam priorities: OPSEC (viewing security from the attacker’s perspective), SMS & physical USB situational awareness, avoiding untrusted public charging cables (juice-jacking), WFH family/friends laptop lockout, and Windows GPO password enforcement.',
    },
    {
      id: '5.6-c3',
      severity: 'missing',
      title: 'Mandatory Pre-First-Login Third-Party Training & Repeat Offender Escalation Added',
      detail:
        'Added pre-connection timing (train BEFORE first network login), external third-party tracks (contractors, partners, suppliers), completion tracking + intranet/handbook policy repositories, and repeat phishing offender escalation (extended training + tighter security configs).',
    },
  ],
  concepts: [
    {
      id: '5-6-phishing-telemetry',
      title: 'Phishing Simulations, Telemetry Metrics & Repeat Offender Escalation',
      subtitle: 'Simulated Campaigns, Red Flags, Filter Validation, Daily Adoption Metrics & Escalating Remediation',
      column: 'phishing',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'alert',
      isExamTrap: true,
      hotspotCoords: { x: 19.5, y: 40.5 },
      summary:
        'Automated phishing simulations measure user susceptibility and validate email filters. Track daily metrics (click rates, password manager & MFA adoption), deliver immediate coaching on first clicks, and escalate repeat offenders to extended training plus tighter security configs.',
      videoTitle: 'Security Awareness (5.6)',
      videoUrl: 'https://www.youtube.com/watch?v=W_Npxwk4fbI',
      videoDuration: '6:45',
      steps: [
        {
          id: 'ph-1',
          title: 'Simulated Lures & Email Filter Validation',
          badge: 'CONTROLLED CAMPAIGN',
          packetLabel: 'SIMULATED PHISH',
          metric: 'Internal or 3rd-Party',
          detail:
            'Security teams run automated internal or outsourced phishing campaigns to measure click rates and verify email gateway filtering — like catching spoofed UN/IMF scams sent from `reservebankogindian@gmail.com` before they reach inboxes.',
          examHint: 'Phishing simulations test BOTH human vigilance AND technical email filtering controls.',
        },
        {
          id: 'ph-2',
          title: '5 Phishing Red Flags & Reporting Channel',
          badge: 'RECOGNIZE & REPORT',
          packetLabel: 'REPORT PHISH',
          metric: '5 Messer Indicators',
          detail:
            'Train users to inspect (1) spelling/grammar errors in body or URL, (2) mismatched link domains, (3) inconsistent email construction, (4) unusual attachments, and (5) credential/PII requests — then report via a well-known Report Phish button.',
          examHint: 'Never click links or run attachments; use the established, frictionless reporting path to IT Security.',
        },
        {
          id: 'ph-3',
          title: 'Just-in-Time Feedback & Daily Metrics',
          badge: 'AUTOMATED CONSOLE',
          packetLabel: 'CLICK · PM · MFA',
          metric: 'Daily Dashboards',
          detail:
            'The campaign console logs opens/clicks and immediately emails first-time clickers explaining the mistake with follow-up training. Daily automated reports track three key metrics: phishing click rate, password manager adoption, and MFA usage.',
          examHint: 'Don’t forget the other two daily metrics Prof Messer names alongside click rates: password manager adoption and MFA usage!',
        },
        {
          id: 'ph-4',
          title: 'Repeat Offender Escalation',
          badge: 'ESCALATED CONTROLS',
          packetLabel: 'EXTENDED + TIGHTER',
          metric: 'Risk-Based Config',
          detail:
            'First-time clickers receive supportive micro-coaching. Continuous monitoring flags repeat offenders who require BOTH extended training AND tighter/modified technical user security configurations to lower organizational exposure.',
          examHint: 'EXAM TRAP: Repeat phishing clickers trigger extended training PLUS tighter user security configurations — not just repeating the same short video.',
        },
      ],
      messerNotes: [
        {
          heading: 'Simulated Phishing & Red Flags (Prof Messer 5.6)',
          bullets: [
            '5 red flags: spelling/grammar errors (body or URL), link domain mismatch, email formatting inconsistencies, unusual attachments, and requests for personal data/credentials.',
            'Email filter testing catches real-world spoofed lures (e.g., UN/IMF scam sent from `reservebankogindian@gmail.com`).',
            'Automated consoles send immediate feedback to clickers and generate daily reports tracking phishing click rates, password manager adoption, and MFA usage.',
          ],
        },
        {
          heading: 'Remediation Escalation',
          bullets: [
            'First-time mistake -> immediate awareness coaching so the behavior is corrected.',
            'Repeat incidents flagged by continuous monitoring -> extended training AND tighter/modified user security configurations.',
          ],
        },
      ],
      examTrap:
        'Know the exact escalation path for repeat phishing offenders: continuous monitoring flags them for extended training AND tighter/modified user security configurations — and remember daily awareness dashboards track password manager & MFA adoption too.',
      quiz: {
        question:
          'Automated awareness telemetry shows an accounting clerk has clicked simulated phishing links in three consecutive monthly campaigns despite completing automated micro-training each time. What is the BEST next step according to SY0-701?',
        options: [
          'Assign extended targeted training AND apply tighter user security configurations to the clerk’s account/workstation',
          'Remove the clerk from future phishing simulations to improve department click-rate metrics',
          'Disable the one-click Report Phish button so fewer alerts reach the SOC',
          'Switch the clerk to an Unknown Environment blind penetration test',
        ],
        correctIndex: 0,
        explanation:
          'Prof Messer specifies that while first-time mistakes receive baseline awareness coaching, continuous monitoring flags repeat offenders for extended training and tighter or modified user security configurations.',
      },
    },
    {
      id: '5-6-anomalous-behaviors',
      title: '3 SY0-701 Anomalous Behavior Categories & Insider Mitigation',
      subtitle: 'Risky vs. Unexpected vs. Unintentional (Human Error) + Multi-Approval & Active File Alerts',
      column: 'anomalies',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'radar',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 80.5, y: 40.5 },
      summary:
        'Workstation monitoring classifies unusual user activity into three exact SY0-701 buckets — Risky, Unexpected, and Unintentional (Human Error) — paired with multi-factored insider threat controls that are hard to circumvent.',
      videoTitle: 'Security Awareness (5.6)',
      videoUrl: 'https://www.youtube.com/watch?v=W_Npxwk4fbI',
      videoDuration: '6:45',
      steps: [
        {
          id: 'anom-1',
          title: '1. Risky Behavior',
          badge: 'HIGH-RISK ACTION',
          packetLabel: 'HOSTS / OS / UPLOAD',
          metric: 'Policy-Violating',
          detail:
            'Deliberate or reckless workstation modifications that directly endanger integrity or confidentiality: editing the local `hosts` file, replacing a core OS system file, or uploading sensitive corporate data from a workstation.',
          examHint: 'Hosts-file edit, core OS file replacement, or uploading sensitive files = RISKY behavior.',
        },
        {
          id: 'anom-2',
          title: '2. Unexpected Behavior',
          badge: 'CONTEXTUAL ANOMALY',
          packetLabel: 'FOREIGN LOGIN / SPIKE',
          metric: 'Baseline Deviation',
          detail:
            'Activity sharply breaking a user’s established behavioral baseline: authenticating from another country unexpectedly or triggering a sudden abnormal surge in outbound data transfers from a workstation.',
          examHint: 'Impossible/foreign-country login or sudden surge in data transfers = UNEXPECTED behavior.',
        },
        {
          id: 'anom-3',
          title: '3. Unintentional Behavior (Human Error)',
          badge: 'ACCIDENTAL MISTAKE',
          packetLabel: 'TYPO / LOST USB',
          metric: 'Zero Malicious Intent',
          detail:
            'Honest human slip-ups that still create exposure: mistyping a web domain name (typosquatting risk), misplacing a USB flash drive, or accidentally misconfiguring device security settings.',
          examHint: 'Mistyped domain, misplaced USB, or accidental device misconfiguration = UNINTENTIONAL behavior (human error).',
        },
        {
          id: 'anom-4',
          title: 'Insider Threat Multi-Factored Controls',
          badge: 'HARD TO CIRCUMVENT',
          packetLabel: 'MULTI-APPROVAL + FIM',
          metric: 'Immediate File Alerts',
          detail:
            'Because insiders already hold valid access and are notoriously hard to spot, combine multi-factored controls: require multiple approvals before changing critical system processes, run active file monitoring with immediate alerts, and design tamper-resistant workflows.',
          examHint: 'Never rely on a single control against insider threats: combine multi-party approvals + active file monitoring with immediate alerts.',
        },
      ],
      messerNotes: [
        {
          heading: 'The 3 SY0-701 Anomalous Behavior Categories',
          bullets: [
            'Risky Behavior: modifying a `hosts` file, replacing a core OS file, or uploading sensitive corporate files.',
            'Unexpected Behavior: logging in from another country or a sudden abnormal surge in workstation data transfers.',
            'Unintentional Behavior (Human Error): mistyping a domain name, misplacing a USB drive, or misconfiguring device security settings.',
          ],
        },
        {
          heading: 'Insider Threat Mitigation (User Training 5.6)',
          bullets: [
            'Users can be strong defenders OR difficult-to-detect insider threats.',
            'Require multiple approvals before anyone updates/changes a critical system process.',
            'Perform active file monitoring with immediate alerts on changes and engineer processes so they are difficult to circumvent.',
          ],
        },
      ],
      examTrap:
        'The SY0-701 exam loves scenario classification across the 3 anomalous behavior types! Hosts file/OS file edit = Risky; foreign login/data surge = Unexpected; mistyped domain/lost USB/misconfig = Unintentional (Human Error).',
      quiz: {
        question:
          'Endpoint telemetry flags three incidents: (A) a user edits the local hosts file, (B) an employee’s account logs in from overseas while their badge swiped in locally, and (C) a salesperson misplaces a USB flash drive. How are A, B, and C classified in order?',
        options: [
          'Unexpected Behavior, Risky Behavior, Unintentional Behavior',
          'Risky Behavior, Unexpected Behavior, Unintentional Behavior',
          'Unintentional Behavior, Risky Behavior, Unexpected Behavior',
          'Risky Behavior, Unintentional Behavior, Unexpected Behavior',
        ],
        correctIndex: 1,
        explanation:
          'Editing a hosts file is Risky Behavior; an anomalous foreign login is Unexpected Behavior; and losing a USB flash drive is Unintentional Behavior (Human Error).',
      },
    },
    {
      id: '5-6-opsec-situational',
      title: 'Situational Awareness, OPSEC & Untrusted USB / Charging Cables',
      subtitle: 'Attacker-Perspective OPSEC, SMS & Envelope USB Lures, Juice-Jacking & Social Engineering Defense',
      column: 'hygiene',
      color: 'orange',
      schemaType: 'stack',
      visualIcon: 'shield',
      isMissingFromBase: true,
      hotspotCoords: { x: 19.5, y: 73.0 },
      summary:
        'Security awareness goes far beyond inbox links. Equip every employee with continuous Situational Awareness (SMS lures & official-looking USB envelopes), Operational Security (OPSEC from the attacker’s lens), untrusted charging-cable avoidance, and social engineering reporting.',
      videoTitle: 'User Training (5.6)',
      videoUrl: 'https://www.youtube.com/watch?v=WQRZMMLUkGE',
      videoDuration: '4:31',
      steps: [
        {
          id: 'ops-1',
          title: 'Situational Awareness (Electronic & Physical)',
          badge: 'CONSTANT VIGILANCE',
          packetLabel: 'SMS + USB ENVELOPE',
          metric: 'Every Job Task',
          detail:
            'Users must maintain active vigilance across every task — questioning unusual URLs, email attachments, text-message phishing (smishing), and physical bait like a USB drive mailed inside an official-looking envelope.',
          examHint: 'Situational awareness covers BOTH electronic lures (email/URLs/SMS) and physical lures (mailed USBs).',
        },
        {
          id: 'ops-2',
          title: 'Operational Security (OPSEC)',
          badge: 'ATTACKER LENS',
          packetLabel: 'PROTECT SENSITIVE DATA',
          metric: 'Adversary Viewpoint',
          detail:
            'Operational Security (OPSEC) trains users to evaluate their own workflow from the attacker’s perspective — identifying which slices of high-volume everyday work data are sensitive and applying extra safeguards before exposure occurs.',
          examHint: 'SY0-701 keyword for OPSEC: viewing security from the attacker’s perspective and shielding sensitive data.',
        },
        {
          id: 'ops-3',
          title: 'Untrusted Charging Cables & Unknown USBs',
          badge: 'JUICE-JACKING DEFENSE',
          packetLabel: 'NO RANDOM CABLES',
          metric: 'Travel Hygiene',
          detail:
            'Plugging an unknown flash drive into a workstation can drop malware instantly. Likewise, travelers away from home or office must NEVER pick up random public USB charging cables (potential data-theft / juice-jacking or malicious implant cables).',
          examHint: 'Prof Messer explicitly warns against BOTH unknown USB drives AND random untrusted charging cables on the road.',
        },
        {
          id: 'ops-4',
          title: 'Social Engineering Recognition & Reporting',
          badge: 'HUMAN DEFLECTOR',
          packetLabel: 'SPOT & ESCALATE',
          metric: 'Fast IT Escalation',
          detail:
            'Because attackers exploit trust through pretexting, vishing, and impersonation, training teaches users common social engineering plays so they recognize elicitation in real time and immediately alert IT Security.',
          examHint: 'Goal of social engineering training: recognize the tactic -> refuse disclosure -> report to IT Security.',
        },
      ],
      messerNotes: [
        {
          heading: 'Situational Awareness & OPSEC (Prof Messer 5.6)',
          bullets: [
            'Situational Awareness: continuous threat vigilance across email links/attachments, unusual URLs, SMS phishing, and physical lures (USB inside an official-looking envelope).',
            'OPSEC: interpreting security from the attacker’s perspective and spotting sensitive data inside large daily datasets to protect it.',
          ],
        },
        {
          heading: 'Removable Media, Cables & Social Engineering',
          bullets: [
            'Train users never to plug in unknown USB drives and never to use random untrusted charging cables when traveling away from home/office.',
            'Educate staff on common social engineering techniques so they recognize attacks in progress and promptly report them to IT Security.',
          ],
        },
      ],
      examTrap:
        'Remember the exact exam phrasing for OPSEC: viewing security from the **attacker’s perspective**! And don’t miss **untrusted public charging cables** when traveling — USB threats aren’t limited to flash drives.',
      quiz: {
        question:
          'A security awareness module asks engineers to imagine how an adversary would harvest project code names from public badge photos, conference slides, and trash bins, then protect sensitive details accordingly. Which concept is being taught?',
        options: [
          'SOC 2 Type I Attestation',
          'Windows Group Policy Password Enforcement',
          'Operational Security (OPSEC)',
          'Unintentional Behavior Classification',
        ],
        correctIndex: 2,
        explanation:
          'Operational Security (OPSEC) trains users to interpret security from the attacker’s perspective and protect sensitive data against adversarial intelligence gathering.',
      },
    },
    {
      id: '5-6-wfh-gpo-hygiene',
      title: 'Remote / WFH Family Access & Windows GPO Password Enforcement',
      subtitle: 'Work-From-Home Local Lockout, Hardened Remote Endpoints/VPN & Technical GPO Enforcement',
      column: 'hygiene',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'lock',
      isMissingFromBase: true,
      hotspotCoords: { x: 50.0, y: 55.0 },
      summary:
        'Work-from-home endpoints operate outside corporate walls, demanding family/friend lockout plus stronger endpoint and VPN security. Never rely on password willpower alone — enforce length and complexity technically with Windows Group Policy (GPO).',
      videoTitle: 'User Training (5.6)',
      videoUrl: 'https://www.youtube.com/watch?v=WQRZMMLUkGE',
      videoDuration: '4:31',
      steps: [
        {
          id: 'wfh-1',
          title: 'WFH Family & Friends Access Lockout',
          badge: 'HOME PERIMETER',
          packetLabel: 'WORK DEVICE ONLY',
          metric: 'Zero Shared Access',
          detail:
            'Remote and hybrid workers must ensure family members, roommates, or visiting friends NEVER use or touch corporate laptops or home workstations configured for work — preventing accidental malware, leaks, or unauthorized sessions.',
          examHint: 'Prof Messer calls out preventing family members and friends from accessing work laptops as a core WFH training item.',
        },
        {
          id: 'wfh-2',
          title: 'Hardened Remote Endpoints & VPN',
          badge: 'OFF-PREM CONTROLS',
          packetLabel: 'EDR + HARDENED VPN',
          metric: 'Outside Office Walls',
          detail:
            'Because remote laptops sit outside physical corporate firewalls and badge doors, IT deploys extra endpoint protection directly on the device and enforces tightened VPN authentication and encryption for home/travel access.',
          examHint: 'Remote devices lose corporate physical/perimeter protections -> compensate with enhanced endpoint security + stronger VPN rules.',
        },
        {
          id: 'wfh-3',
          title: 'Windows GPO Password Enforcement',
          badge: 'TECHNICAL CONTROL',
          packetLabel: 'LENGTH + COMPLEXITY',
          metric: 'Auto-Enforced GPO',
          detail:
            'Training guides users on crafting strong passwords, but organizations must not depend solely on user memory. Administrators enforce minimum password length and character complexity technically — such as via Windows Group Policy (GPO).',
          examHint: 'Best practice: combine awareness guidance WITH administrative technical enforcement (Windows Group Policy).',
        },
        {
          id: 'wfh-4',
          title: 'Password Manager & MFA Daily Tracking',
          badge: 'ADOPTION METRICS',
          packetLabel: 'PM + MFA %',
          metric: 'Continuous Audit',
          detail:
            'Pairing technical GPO rules with enterprise password managers and mandatory MFA eliminates password reuse. Automated dashboards track password manager and MFA adoption daily alongside phishing click rates.',
          examHint: 'Technical controls (GPO, MFA, password managers) lock in what awareness training teaches.',
        },
      ],
      messerNotes: [
        {
          heading: 'Remote & Work-From-Home Security (Prof Messer 5.6)',
          bullets: [
            'Remote workers must keep family members and friends completely off work systems.',
            'Deploy extra endpoint security controls on off-premise laptops and strengthen VPN access security for remote locations.',
          ],
        },
        {
          heading: 'Password Management & Technical Enforcement',
          bullets: [
            'Provide clear password creation guidance (minimum length, complexity), but enforce requirements technically — e.g., Windows Group Policy (GPO) — rather than relying solely on user memory.',
            'Track password manager adoption and MFA usage daily in automated awareness dashboards.',
          ],
        },
      ],
      examTrap:
        'When a SY0-701 question notes that users keep choosing weak passwords despite training posters, look for technical enforcement — specifically **Windows Group Policy (GPO)** enforcing minimum length and complexity!',
      quiz: {
        question:
          'Despite annual training slides urging strong credentials, help desk audits reveal many Windows workstation users still set weak 6-character passwords. Which action provides reliable technical enforcement?',
        options: [
          'Email a reminder poster to employees once a year asking them to memorize longer passwords',
          'Permit family members at home to verify employee password strength before VPN login',
          'Replace password length rules with a SOC 3 public attestation report',
          'Configure Windows Group Policy (GPO) to technically enforce minimum password length and complexity rules',
        ],
        correctIndex: 3,
        explanation:
          'Prof Messer emphasizes enforcing password length and complexity technically using administrative controls such as Windows Group Policy (GPO) rather than relying solely on user memory.',
      },
    },
    {
      id: '5-6-role-third-party-training',
      title: 'Pre-Login Third-Party Training, Role Tracks & Awareness Team',
      subtitle: 'Train BEFORE First Network Login, Contractors/Partners/Suppliers, Completion Tracking & Intranet Policies',
      column: 'execution',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'users',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 80.5, y: 73.0 },
      summary:
        'A mature security awareness program gates network access behind training BEFORE first login, customizes tracks by job role AND external third parties (contractors, partners, suppliers), tracks completion, publishes accessible policies, and reports ROI via a dedicated Security Awareness Team.',
      videoTitle: 'User Training (5.6)',
      videoUrl: 'https://www.youtube.com/watch?v=WQRZMMLUkGE',
      videoDuration: '4:31',
      steps: [
        {
          id: 'trn-1',
          title: 'Mandatory Gate: BEFORE First Login',
          badge: 'PRE-CONNECTION RULE',
          packetLabel: 'TRAIN → THEN LOGIN',
          metric: 'Zero Untrained Nodes',
          detail:
            'As a strict best practice, security training must be completed BEFORE a user connects to the corporate network for the very first time — stopping Day-1 phishing clicks and misconfigurations before credentials go live.',
          examHint: 'Timing matters on SY0-701: deliver training BEFORE first network connection, not weeks after onboarding!',
        },
        {
          id: 'trn-2',
          title: 'Role-Based & Third-Party Training',
          badge: 'TAILORED SCOPE',
          packetLabel: 'ROLES + VENDORS',
          metric: 'Contractors · Partners',
          detail:
            'Training is never one-size-fits-all: Accounting faces different threats (wire fraud/BEC) than Shipping & Receiving (physical/USB). Equally critical, external contractors, partners, and suppliers accessing network resources must also be trained.',
          examHint: 'Third-party training explicitly includes contractors, partners, and suppliers connecting to corporate devices or services.',
        },
        {
          id: 'trn-3',
          title: 'Completion Tracking & Accessible Policies',
          badge: 'AUDIT & REFERENCE',
          packetLabel: 'LMS + INTRANET',
          metric: '100% Baseline Proof',
          detail:
            'Maintain completion records proving who finished training and who is overdue so every user shares a verified baseline. Publish all written security policies where staff can easily check them: on the company intranet and inside every employee handbook.',
          examHint: 'Two exact Messer storage locations for policies: company intranet AND employee handbook.',
        },
        {
          id: 'trn-4',
          title: 'Dedicated Security Awareness Team',
          badge: 'MULTI-CHANNEL OPS',
          packetLabel: 'STAKEHOLDER ROI',
          metric: 'Trend Reporting',
          detail:
            'A specialized IT Security Awareness Team delivers emails, posters, online modules, classroom sessions, and compliance courses — then presents longitudinal automated metrics to executives showing how training lowers risk.',
          examHint: 'Stakeholder reports tie awareness metrics over time directly to overall security posture and highlight where extra focus is needed.',
        },
      ],
      messerNotes: [
        {
          heading: 'Timing, Role-Specific & Third-Party Training (Prof Messer 5.6)',
          bullets: [
            'Deliver security training BEFORE users connect to the network for the very first time.',
            'Tailor role-specific curricula (e.g., Accounting vs. Shipping & Receiving) instead of generic one-size-fits-all decks.',
            'Include third-party users connecting to network devices/services: contractors, partners, and suppliers.',
            'Track completion records and store documented policies on the company intranet and inside every employee handbook.',
          ],
        },
        {
          heading: 'Security Awareness Team',
          bullets: [
            'Produces emails, posters, online courses, classroom training, and mandated compliance courses.',
            'Uses automated metrics tracked over time to demonstrate risk reduction and focus areas to managers and stakeholders.',
          ],
        },
      ],
      examTrap:
        'Two classic SY0-701 traps: (1) Training must happen BEFORE connecting to the network for the first time, and (2) external contractors, partners, and suppliers accessing company resources require security training too — not just full-time staff!',
      quiz: {
        question:
          'An enterprise hires an external logistics supplier whose technicians need VPN access to warehouse inventory servers next Monday. According to SY0-701 best practices, when should these supplier technicians receive security training?',
        options: [
          'During the next annual full-time employee refresher six months later',
          'Before they connect to the corporate network for the first time, with role-relevant modules and completion tracking',
          'Only after the SIEM detects a Risky or Unexpected behavior alert on their accounts',
          'Third-party suppliers are excluded from internal security awareness programs',
        ],
        correctIndex: 1,
        explanation:
          'Prof Messer emphasizes that security training must cover third parties (contractors, partners, suppliers), be tailored to job roles, track completion, and occur BEFORE users connect to the network for the first time.',
      },
    },
  ],
};

import { ObjectiveModule } from '../../types';

export const OBJ_5_5: ObjectiveModule = {
  code: '5.5',
  domainNumber: 5,
  domainTitle: 'SECURITY PROGRAM MANAGEMENT & OVERSIGHT',
  domainWeight: '20%',
  title: 'OBJECTIVE 5.5: AUDITS, ASSESSMENTS & PENETRATION TESTING',
  subtitle: 'Audit Independence Ladder, Attestation, Pen Test Environments, Red/Blue/Purple Teams & Recon',
  baseImagePath: '/images/5.5-Audits-and-Assessments.jpg',
  examFocus:
    'Objective 5.5 is a 50/50 split: (1) Audits & Assessments — Internal Audits led by the Audit Committee, Self-Assessments, External/Regulatory Audits, SOC 2 Type I vs. Type II, and exact Attestation ("an opinion of truth associated with the results of an audit"); (2) Penetration Testing — Known / Partially Known / Unknown environments, Physical Pen Testing (boot/OS bypass), Red vs. Blue vs. Purple Teams, and Passive (OSINT) vs. Active Reconnaissance.',
  auditCorrections: [
    {
      id: '5.5-c1',
      severity: 'critical',
      title: 'ENTIRE 50% Penetration Testing Video Was Missing From Base Infographic!',
      detail:
        'Prof Messer’s 5.5 curriculum devotes a full video to Penetration Testing (Physical Pen Testing, Known/Partially Known/Unknown environments, Red/Blue/Purple Teams, and Passive vs. Active Recon), which was completely absent from the static image.',
    },
    {
      id: '5.5-c2',
      severity: 'critical',
      title: 'Formal Audits & Attestation INCLUDE Internal Audits (Audit Committee)!',
      detail:
        'The base 5.5 image tied Formal Audits and Attestation exclusively to external third parties. Prof Messer clarifies that the internal Audit Committee initiates formal Internal Audits, compiles Self-Assessments, and defines Attestation as "an opinion of truth associated with the results of an audit."',
    },
    {
      id: '5.5-c3',
      severity: 'missing',
      title: 'Passive OSINT vs. Active Probing & Physical Boot-Bypass Risks Added',
      detail:
        'Added explicit distinction between Passive Recon (social media, website, Reddit, social engineering, dumpster diving, 3rd-party vendors — zero target logs) vs. Active Recon (ping/port scans, corporate DNS queries, OS/service scans — triggers firewall logs), plus Physical Pen Testing OS boot bypass.',
    },
  ],
  concepts: [
    {
      id: '5-5-audits-attestation',
      title: 'Audit Independence Ladder, Audit Committee & Attestation',
      subtitle: 'External/Regulatory Audits, Internal Audit Committee, Self-Assessments & Exact Attestation Definition',
      column: 'audits',
      color: 'blue',
      schemaType: 'stack',
      visualIcon: 'filecheck',
      isExamTrap: true,
      hotspotCoords: { x: 26.5, y: 43.0 },
      summary:
        'Cybersecurity audits inspect infrastructure, software, network devices, and policies to surface flaws before attackers do. Formal audits span BOTH External/Regulatory reviews and Internal Audits orchestrated by the Audit Committee — culminating in Attestation.',
      videoTitle: 'Audits and Assessments (5.5)',
      videoUrl: 'https://www.youtube.com/watch?v=uo2Yw720mv4',
      videoDuration: '2:49',
      steps: [
        {
          id: 'aud-1',
          title: 'Cybersecurity Audit Scope',
          badge: 'PROACTIVE DISCOVERY',
          packetLabel: 'INFRA + POLICIES',
          metric: '4 Core Targets',
          detail:
            'Despite its intimidating name, a cybersecurity audit protects the business by evaluating IT infrastructure, installed software, network communication devices, and existing policies/procedures — uncovering vulnerabilities before adversaries exploit them.',
          examHint: 'Audits evaluate technical systems AND governance policies/procedures against modern threats.',
        },
        {
          id: 'aud-2',
          title: 'External (Third-Party) Regulatory Audits',
          badge: 'HIGHEST INDEPENDENCE',
          packetLabel: '3RD-PARTY ON-SITE',
          metric: 'Regulator Frequency',
          detail:
            'Many regulations mandate independent third-party oversight at defined intervals. External auditors arrive on-site (often assigned workspace desks), inspect records, gather objective evidence, and pinpoint compliance gaps.',
          examHint: 'External audits provide independent oversight required by statutes or regulators, which define the audit type and cadence.',
        },
        {
          id: 'aud-3',
          title: 'Audit Committee, Internal Audits & Self-Assessments',
          badge: 'INTERNAL FORMAL AUDIT',
          packetLabel: 'RISK COMMITTEE',
          metric: 'Starts & Stops Audits',
          detail:
            'Formal audits INCLUDE Internal Audits! The organization’s Audit Committee oversees risk management, starts and stops Internal Audits without requiring a third party, and compiles Self-Assessments that commonly kick off internal audit cycles.',
          examHint: 'EXAM TRAP FIX: Internal Audits ARE formal compliance audits managed by the Audit Committee — do not restrict "formal audit" to external firms only!',
        },
        {
          id: 'aud-4',
          title: 'Exact Attestation Definition',
          badge: 'OPINION OF TRUTH',
          packetLabel: 'ATTESTATION SEAL',
          metric: 'Verbatim SY0-701',
          detail:
            'Prof Messer’s exact SY0-701 definition: Attestation is "an opinion of truth associated with the results of an audit." Organizations complete an audit and formally attest that the reported compliance results are truthful.',
          examHint: 'Memorize verbatim: Attestation = "an opinion of truth associated with the results of an audit."',
        },
      ],
      messerNotes: [
        {
          heading: 'Internal vs. External Audits & Audit Committee',
          bullets: [
            'Cybersecurity audits examine IT infrastructure, software, network devices, and policies/procedures to catch flaws before attackers do.',
            'Audit Committee: oversees risk management, controls the lifecycle (starting/stopping) of Internal Audits, and compiles Self-Assessments.',
            'Self-Assessment: often begins an internal audit so departments evaluate internal processes against organizational requirements.',
            'External (Third-Party) Audit: required by specific regulations defining audit type & frequency; auditors inspect records on-site for independent verification.',
          ],
        },
        {
          heading: 'Attestation',
          bullets: [
            'Exact definition: "an opinion of truth associated with the results of an audit."',
            'Paired directly with completed audits to formally vouch for the accuracy of audit outcomes.',
          ],
        },
      ],
      examTrap:
        'Two huge exam traps: (1) Formal audits INCLUDE Internal Audits led by the Audit Committee — not solely external audits! (2) Know the exact definition of Attestation: "an opinion of truth associated with the results of an audit."',
      quiz: {
        question:
          'Following a rigorous internal cybersecurity audit initiated by the organization’s risk oversight group, leadership publishes a formal statement certifying the factual accuracy of the audit findings. Which two concepts describe the oversight group and the formal certification?',
        options: [
          'Audit Committee and Attestation ("an opinion of truth associated with the results of an audit")',
          'Purple Team and Passive Reconnaissance',
          'Data Processor and SOC 3 Public Seal',
          'Change Control Board and Unknown Environment Test',
        ],
        correctIndex: 0,
        explanation:
          'The Audit Committee manages organizational risk and starts/stops internal audits, while Attestation is formally defined as "an opinion of truth associated with the results of an audit."',
      },
    },
    {
      id: '5-5-soc-remediation',
      title: 'SOC 1 / 2 / 3 Reports, Type I vs. Type II & Remediation Flow',
      subtitle: 'Trust Services Criteria, Point-in-Time vs. 6+ Month Operational Effectiveness & Corrective Action Plan',
      column: 'audits',
      color: 'purple',
      schemaType: 'timeline',
      visualIcon: 'clipboard',
      hotspotCoords: { x: 73.5, y: 42.5 },
      summary:
        'Enterprise compliance reviews frequently produce AICPA SOC reports and structured remediation cycles. Distinguish SOC 1, 2, and 3, separate Type I (single point in time) from Type II (6+ months operational effectiveness), and close gaps via a CAP.',
      videoTitle: 'Audits and Assessments (5.5)',
      videoUrl: 'https://www.youtube.com/watch?v=uo2Yw720mv4',
      videoDuration: '2:49',
      steps: [
        {
          id: 'soc-1',
          title: 'SOC 1 vs. SOC 2 vs. SOC 3 Scope',
          badge: 'REPORT AUDIENCE',
          packetLabel: 'ICFR · TSC · PUBLIC',
          metric: '3 Report Tiers',
          detail:
            'SOC 1 evaluates Internal Control over Financial Reporting (ICFR). SOC 2 is a restricted technical report auditing the 5 Trust Services Criteria (Security, Availability, Confidentiality, Processing Integrity, Privacy). SOC 3 is a high-level public marketing summary.',
          examHint: 'SOC 2 = detailed restricted NDA report for enterprise customers; SOC 3 = public website summary.',
        },
        {
          id: 'soc-2',
          title: 'Type I (Point-in-Time) vs. Type II (6+ Months)',
          badge: 'TIMELINE CONTRAST',
          packetLabel: 'JAN 1 vs JAN–JUN',
          metric: 'Design vs Operation',
          detail:
            'SOC 2 Type I inspects whether security controls are suitably designed at a single specific date (e.g., Jan 1). SOC 2 Type II tests sustained operational effectiveness across a continuous window (typically 6–12 months).',
          examHint: 'Type I = snapshot of control design on one day; Type II = sustained operating proof over 6+ months.',
        },
        {
          id: 'soc-3',
          title: 'Findings, Management Response & CAP',
          badge: 'REMEDIATION PLAN',
          packetLabel: 'GAP → CAP',
          metric: 'Target Dates',
          detail:
            'Auditors compile evidence-backed findings noting control deficiencies. Management writes a formal response acknowledging context and target deadlines, then executes a Corrective Action Plan (CAP) detailing exact remediation steps.',
          examHint: 'A Corrective Action Plan (CAP) turns raw audit deficiencies into tracked engineering remediation tasks.',
        },
        {
          id: 'soc-4',
          title: 'Continuous Auditing & Re-Testing',
          badge: 'CLOSED LOOP',
          packetLabel: 'RE-VERIFY CONTROLS',
          metric: 'Ongoing Posture',
          detail:
            'After CAP remediation completes, continuous monitoring and follow-up re-testing verify that fixed controls stay effective rather than drifting back into non-compliance before next year’s audit.',
          examHint: 'Remember: SOC/CAP is supplemental — half of Objective 5.5 focuses on Penetration Testing!',
        },
      ],
      messerNotes: [
        {
          heading: 'SOC Reporting & Remediation Lifecycle',
          bullets: [
            'SOC 1 = Financial Reporting (ICFR); SOC 2 = 5 Trust Services Criteria (Security, Availability, Confidentiality, Processing Integrity, Privacy); SOC 3 = public general-use summary.',
            'Type I checks control design at a single point in time; Type II validates operational effectiveness over a sustained period (typically 6+ months).',
            'Audit Outcome Flow: Findings & Evidence -> Management Response -> Corrective Action Plan (CAP) -> Continuous Auditing & Re-testing.',
          ],
        },
      ],
      examTrap:
        'Never confuse Type I with Type II: Type I evaluates design at a single point in time, whereas Type II proves controls operated effectively over a sustained 6+ month window.',
      quiz: {
        question:
          'A SaaS customer insists on proof that a cloud vendor’s access controls not only existed on paper, but operated consistently over the past nine months. Which report satisfies this requirement?',
        options: [
          'SOC 2 Type I',
          'SOC 3 Public Summary',
          'SOC 2 Type II',
          'SOC 1 Type I',
        ],
        correctIndex: 2,
        explanation:
          'SOC 2 evaluates the Trust Services Criteria (including Security), and Type II verifies sustained operational effectiveness over a period of time (typically 6+ months), whereas Type I only checks a single point in time.',
      },
    },
    {
      id: '5-5-pentest-environments',
      title: 'Pen Test Environments & Physical Penetration Testing',
      subtitle: 'Known / Partially Known / Unknown (Blind) Visibility Levels & Physical Boot/OS Bypass',
      column: 'pentest',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'lock',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 25.0, y: 79.0 },
      summary:
        'Penetration testing actively exploits vulnerabilities to prove real-world exposure. SY0-701 classifies engagements by prior knowledge (Known, Partially Known, Unknown) and includes Physical Penetration Testing because physical access effortlessly defeats OS controls.',
      videoTitle: 'Penetration Tests (5.5)',
      videoUrl: 'https://www.youtube.com/watch?v=wEMzVfwBiWY',
      videoDuration: '5:29',
      steps: [
        {
          id: 'env-1',
          title: 'Known Environment (Full Disclosure)',
          badge: '100% VISIBILITY',
          packetLabel: 'FULL TOPOLOGY',
          metric: 'Deepest Coverage',
          detail:
            'The organization hands testers complete documentation of all in-scope systems, IP maps, architecture diagrams, and credentials before testing begins — maximizing depth per billable hour and catching subtle internal flaws.',
          examHint: 'SY0-701 uses "Known Environment" instead of legacy "White Box" phrasing.',
        },
        {
          id: 'env-2',
          title: 'Partially Known Environment (Hybrid)',
          badge: 'SELECTIVE SCOPE',
          packetLabel: 'TARGETED INTEL',
          metric: 'Balanced Realism',
          detail:
            'A hybrid engagement supplying selective details (such as a specific subnet or low-privilege user account) so testers focus directly on high-value target systems without wasting weeks rediscovering public assets.',
          examHint: 'Partially Known = hybrid test directing testers toward specific target systems.',
        },
        {
          id: 'env-3',
          title: 'Unknown Environment (Blind Test)',
          badge: '0% PRIOR INTEL',
          packetLabel: 'BLIND DISCOVERY',
          metric: 'True Adversary Sim',
          detail:
            'Testers receive zero advance information about the target network and must discover hosts, IP ranges, and defenses completely on their own — closely replicating an external attacker and testing Blue Team alerting.',
          examHint: 'Unknown Environment = Blind Test (zero information supplied upfront).',
        },
        {
          id: 'env-4',
          title: 'Physical Penetration Testing',
          badge: 'DOOR / BOOT BYPASS',
          packetLabel: 'PHYSICAL ACCESS',
          metric: 'Defeats OS Security',
          detail:
            'Testers attempt unauthorized physical entry without keys through doors, windows, and elevators. Prof Messer emphasizes why servers live in locked data centers: once someone gains physical access, they can alter the boot process, boot external media, or replace OS files.',
          examHint: 'Physical access trivially bypasses OS-level security via boot modification or external media — that is why Physical Pen Testing is critical!',
        },
      ],
      messerNotes: [
        {
          heading: 'Environment Knowledge Levels (SY0-701 Terminology)',
          bullets: [
            'Known Environment: Full disclosure of all in-scope target systems provided before testing.',
            'Partially Known Environment: Hybrid model giving partial info so testers specifically target designated systems.',
            'Unknown Environment (Blind Test): Zero information supplied; testers discover everything themselves.',
          ],
        },
        {
          heading: 'Physical Penetration Testing',
          bullets: [
            'Tests physical entry vectors without keys: doors, windows, elevators, and internal restricted areas.',
            'OS security is exceptionally easy to bypass with physical access: attackers modify boot order, boot external media, or alter/replace OS files.',
          ],
        },
      ],
      examTrap:
        'Watch for updated SY0-701 vocabulary: Known / Partially Known / Unknown Environment (not White/Gray/Black Box). Also remember WHY physical pen testing is urgent: physical hardware access lets attackers modify boot order or boot external media to bypass OS controls.',
      quiz: {
        question:
          'A security architect wants penetration testers to concentrate specifically on an internal ERP subnet without spending days discovering public perimeter assets, while still withholding full admin credentials. Which environment model should be scoped?',
        options: [
          'Unknown Environment (Blind Test)',
          'Partially Known Environment',
          'Known Environment (Full Disclosure)',
          'Passive Reconnaissance Only',
        ],
        correctIndex: 1,
        explanation:
          'A Partially Known Environment is the hybrid approach where selective details are provided so testers specifically target designated systems without full disclosure.',
      },
    },
    {
      id: '5-5-red-blue-purple',
      title: 'Offensive (Red), Defensive (Blue) & Integrated (Purple) Teams',
      subtitle: 'Adversarial Exploitation, Real-Time Defense & Continuous Collaborative Feedback Loop',
      column: 'pentest',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'shield',
      isMissingFromBase: true,
      hotspotCoords: { x: 52.0, y: 79.0 },
      summary:
        'Effective offensive testing does not end with a PDF report. Red Teams simulate adversaries, Blue Teams detect and block in real time, and an integrated Purple Team feedback loop turns every Red discovery into verified Blue patches and detection rules.',
      videoTitle: 'Penetration Tests (5.5)',
      videoUrl: 'https://www.youtube.com/watch?v=wEMzVfwBiWY',
      videoDuration: '5:29',
      steps: [
        {
          id: 'rb-1',
          title: 'Red Team (Offensive Adversary)',
          badge: 'OFFENSIVE OPS',
          packetLabel: 'EXPLOIT PATH',
          metric: 'Attack Simulation',
          detail:
            'The Red Team acts as a realistic adversary — enumerating attack surfaces, chaining vulnerabilities, testing physical and digital defenses, and actively attempting exploitation within authorized Rules of Engagement.',
          examHint: 'Red Team = offensive attackers hunting and exploiting weaknesses.',
        },
        {
          id: 'rb-2',
          title: 'Blue Team (Defensive Operations)',
          badge: 'DEFENSIVE OPS',
          packetLabel: 'DETECT & BLOCK',
          metric: 'Real-Time SOC',
          detail:
            'The Blue Team monitors SIEM alerts, firewalls, EDR telemetry, and network logs in real time to detect incoming Red Team probes, block lateral movement, and contain active exploitation.',
          examHint: 'Blue Team = defenders monitoring, detecting, and blocking attacks in real time.',
        },
        {
          id: 'rb-3',
          title: 'Purple Team (Integrated Feedback Loop)',
          badge: 'COLLABORATIVE LOOP',
          packetLabel: 'RED ↔ BLUE SYNC',
          metric: 'Continuous Uplift',
          detail:
            'Prof Messer highlights integrating both teams (Purple Team model): immediately after finding an opening, Red shares exact TTPs with Blue, enabling Blue to patch the flaw and write sharper detection rules.',
          examHint: 'Purple Team integrates Red + Blue collaboration rather than operating in adversarial silos.',
        },
        {
          id: 'rb-4',
          title: 'Verified Re-Test & Hardening',
          badge: 'MEASURED RESILIENCE',
          packetLabel: 'RE-TEST PASS',
          metric: 'Closed Exposure',
          detail:
            'Once Blue deploys patches and SIEM rules, Red replays the exact attack vector to verify that the opening is closed and now triggers an immediate high-confidence SOC alarm.',
          examHint: 'Continuous Red↔Blue iteration measurably improves both preventive hardening and detective alertness.',
        },
      ],
      messerNotes: [
        {
          heading: 'Red Team vs. Blue Team & Integrated Feedback (Prof Messer)',
          bullets: [
            'Red Team (Offensive): attacks systems, hunts for vulnerabilities, and actively attempts to exploit them.',
            'Blue Team (Defensive): monitors for incoming attacks in real time and actively blocks them.',
            'Integrated (Purple) Approach: unites Red and Blue in a continuous feedback loop — Red reports discovered openings so Blue patches vulnerabilities and upgrades detection.',
          ],
        },
      ],
      examTrap:
        'Don’t treat Red vs. Blue as a one-sided competition! SY0-701 favors the integrated (Purple Team) feedback loop where offensive discoveries directly refine defensive patches and detection logic.',
      quiz: {
        question:
          'During an authorized exercise, offensive specialists successfully bypass an EDR rule and immediately sit with SOC analysts to tune detection logic and verify the patch before re-running the exploit. Which team dynamic is demonstrated?',
        options: [
          'External Regulatory Audit Committee',
          'Pure Unknown Environment Blind Test with zero defender notice',
          'Passive OSINT Vendor Assessment',
          'Purple Team (integrated Red and Blue feedback loop)',
        ],
        correctIndex: 3,
        explanation:
          'Direct real-time collaboration where offensive (Red) findings feed immediately into defensive (Blue) patching and detection tuning defines the integrated Purple Team model.',
      },
    },
    {
      id: '5-5-recon-passive-active',
      title: 'Passive (OSINT) vs. Active Reconnaissance Pipeline',
      subtitle: 'Zero-Contact OSINT & Social/Physical Intel vs. Direct Logged Network Probing & Network Mapping',
      column: 'pentest',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'radar',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 78.5, y: 79.0 },
      summary:
        'Even in Known Environment tests, testers perform Reconnaissance to map networks, IP schemes, tools, and remote sites. Master the razor-sharp SY0-701 boundary between silent Passive Recon (OSINT) and logged Active Recon.',
      videoTitle: 'Penetration Tests (5.5)',
      videoUrl: 'https://www.youtube.com/watch?v=wEMzVfwBiWY',
      videoDuration: '5:29',
      steps: [
        {
          id: 'rec-1',
          title: 'Passive Recon — Public Digital OSINT',
          badge: 'ZERO TARGET LOGS',
          packetLabel: 'OSINT HARVEST',
          metric: 'No Direct Contact',
          detail:
            'Passive reconnaissance gathers intelligence without touching the target’s network infrastructure: inspecting employee social media posts, browsing the public corporate website, and reading Reddit or tech forums discussing company gear.',
          examHint: 'Passive Recon never sends probe packets into the customer’s network — invisible to internal firewalls.',
        },
        {
          id: 'rec-2',
          title: 'Passive Recon — Human, Dumpster & Vendor Intel',
          badge: 'OFF-NETWORK SOURCES',
          packetLabel: 'SOCIAL / DUMPSTER',
          metric: '3rd-Party Leaks',
          detail:
            'Prof Messer includes three classic non-network passive avenues: social engineering staff to extract architecture clues, dumpster diving for discarded printouts, and conversing with third-party vendors or partners.',
          examHint: 'Dumpster diving, vendor inquiries, and social media/Reddit reviews all qualify under Prof Messer’s Passive Recon list.',
        },
        {
          id: 'rec-3',
          title: 'Active Recon — Direct Target Probing (Logged!)',
          badge: 'FIREWALL VISIBLE',
          packetLabel: 'SYN / DNS / OS SCAN',
          metric: 'Leaves Log Evidence',
          detail:
            'Active reconnaissance directly sends packets to or queries target devices: ping scans, port scans, DNS queries sent directly to the corporate DNS server, OS fingerprinting, and service/version enumeration — leaving clear traces in firewall and IDS logs.',
          examHint: 'EXAM TRAP: Querying the corporate DNS server directly or running OS/port scans is ACTIVE Recon and leaves firewall log artifacts!',
        },
        {
          id: 'rec-4',
          title: 'Reconnaissance Deliverables & Topology Map',
          badge: 'ATTACK BLUEPRINT',
          packetLabel: 'NET MAP + IPS',
          metric: 'Full Target Blueprint',
          detail:
            'Combining passive and active intel produces the core recon deliverables: a complete network map, IP address configurations, inventory of internal networks, installed security tools, running apps, and links to remote sites.',
          examHint: 'Know what recon produces: network map, IP configs, list of networks, security tools, and remote-site connections.',
        },
      ],
      messerNotes: [
        {
          heading: 'Passive Reconnaissance (No Direct Target Network Contact)',
          bullets: [
            'Social media posts revealing network details, public corporate websites, and Reddit / online forums.',
            'Social engineering employees, dumpster diving for discarded documents, and talking to third-party vendors/partners.',
          ],
        },
        {
          heading: 'Active Reconnaissance (Directly Queries Target — Logged!)',
          bullets: [
            'Ping scans, port scans, DNS queries sent directly to the corporate DNS server, OS fingerprinting, and service/version scans.',
            'Easily detected on the network because probe packets leave evidence in firewall and device logs.',
            'Combined Recon Deliverables: complete network map, IP configurations, list of networks, security tools in place, and remote-site links.',
          ],
        },
      ],
      examTrap:
        'Look closely at DNS and visibility clues on the exam! Reading Reddit/public sites/social media leaves ZERO target firewall logs (Passive), whereas querying the corporate DNS server, ping sweeping, port scanning, or OS fingerprinting sends live packets to the target and trips firewall logs (Active).',
      quiz: {
        question:
          'A penetration tester wants to enumerate a target company’s infrastructure WITHOUT generating any entries in the company’s perimeter firewall or IDS logs. Which pair of techniques should the tester use?',
        options: [
          'Sending zone-transfer DNS queries to the corporate DNS server and running OS fingerprinting',
          'Executing a stealth TCP SYN port scan and ICMP ping sweep against the DMZ subnet',
          'Reviewing employee posts on Reddit/social media and researching third-party vendor case studies',
          'Running service version banners against exposed VPN concentrators',
        ],
        correctIndex: 2,
        explanation:
          'Social media, Reddit/forums, and third-party vendor research are Passive Reconnaissance techniques that never touch the target network, leaving zero firewall log entries.',
      },
    },
  ],
};

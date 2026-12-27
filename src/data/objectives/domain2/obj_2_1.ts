import { ObjectiveModule } from '../../types';

export const OBJ_2_1: ObjectiveModule = {
  code: '2.1',
  domainNumber: 2,
  domainTitle: 'THREATS, VULNERABILITIES & MITIGATIONS',
  domainWeight: '22%',
  title: 'OBJECTIVE 2.1: THREAT ACTORS & MOTIVATIONS',
  subtitle: 'Sophistication vs. Resources Matrix, Internal vs. External Location & Core Motivations',
  baseImagePath: '/images/2.1-Threat-Actors-and-Motivations.jpg',
  examFocus:
    'Match every threat actor across four attributes—Location (Internal/External), Resources, Sophistication, and Motivation—keeping Hacktivists in Top-Left (High Skill/Low Budget) and separating malicious Insider Threats from non-malicious Shadow IT.',
  auditCorrections: [
    {
      id: '2.1-c1',
      severity: 'critical',
      title: 'Exam Trap Fixed: Hacktivists Belong in High Sophistication / Low Resources (Top-Left)',
      detail:
        'The base image plots Hacktivists in the bottom-left with Unskilled Attackers. Professor Messer places Hacktivists in Top-Left: highly skilled technical operators running on limited funding.',
    },
    {
      id: '2.1-c2',
      severity: 'critical',
      title: 'Exam Trap Fixed: Separate Malicious Insider Threats from Shadow IT',
      detail:
        'Insider Threats are malicious employees abusing trusted access for revenge or financial gain, whereas Shadow IT is non-malicious policy bypass by departments buying cloud tools with company cards.',
    },
    {
      id: '2.1-c3',
      severity: 'missing',
      title: 'Added Location Attribute, Data Exfiltration & Philosophical Motivations',
      detail:
        'Completes Messer’s 4 core actor attributes (Location, Resources, Sophistication, Motivation) plus Data Exfiltration, Philosophical beliefs, Organized Crime RaaS desks, and Stuxnet.',
    },
  ],
  concepts: [
    {
      id: '2.1-nation-state-apt',
      title: 'Nation-State & Advanced Persistent Threats (APTs)',
      subtitle: 'Top-Right Quadrant · High Sophistication / High Resources · External',
      column: 'external-high',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'globe',
      hotspotCoords: { x: 51, y: 29 },
      summary:
        'Government-backed teams with effectively unlimited funding, dedicated intelligence support, and custom zero-day capabilities targeting critical infrastructure, defense, and geopolitical rivals.',
      videoTitle: 'Threat Actors',
      videoUrl: 'https://www.youtube.com/watch?v=6xUH0t6ugIM',
      videoDuration: '10:23',
      steps: [
        {
          id: 'ns-funding',
          title: 'State Sponsorship & Unlimited Resources',
          badge: 'HIGH RESOURCES',
          packetLabel: 'STATE BUDGET',
          metric: 'Top-Right Quadrant',
          detail:
            'Nation-state actors operate with dedicated government budgets, full-time researchers, and intelligence agency backing rather than relying on off-the-shelf toolkits.',
          examHint: 'Highest combination of funding and technical capability on SY0-701.',
        },
        {
          id: 'ns-apt',
          title: 'Advanced Persistent Threat (APT) Lifecycle',
          badge: 'LONG-TERM STEALTH',
          packetLabel: 'APT PRESENCE',
          metric: 'Months–Years Dwell',
          detail:
            'APTs establish quiet, long-term footholds inside high-value networks to observe communications and extract secrets without triggering noisy alarms.',
          examHint: 'Spell out APT: Advanced Persistent Threat—patience and stealth define them.',
        },
        {
          id: 'ns-stuxnet',
          title: 'Cyber Warfare & Critical Infrastructure (Stuxnet)',
          badge: 'SABOTAGE CASE',
          packetLabel: 'ICS TARGETING',
          metric: 'Physical Disruption',
          detail:
            'Stuxnet exemplified nation-state sophistication by crossing air gaps and targeting industrial nuclear centrifuge controllers to cause physical sabotage.',
          examHint: 'Associate Stuxnet with nation-state disruption of industrial control systems.',
        },
        {
          id: 'ns-defense',
          title: 'Geopolitical Espionage & Hardened Defense',
          badge: 'DEFENSIVE POSTURE',
          packetLabel: 'ZERO TRUST + HUNT',
          metric: 'Defense in Depth',
          detail:
            'Because state actors bring custom tooling, defenders counter them with network segmentation, continuous threat hunting, strict identity controls, and intelligence sharing.',
          examHint: 'Espionage and disruption of national utilities point directly to Nation-State actors.',
        },
      ],
      messerNotes: [
        {
          heading: 'Nation-State Profile (SY0-701)',
          bullets: [
            'Location: External (government-sponsored intelligence or military cyber units).',
            'Resources & Sophistication: Highest tier on both axes—builds custom zero-day tooling.',
            'Primary Motives: Espionage, geopolitical advantage, data exfiltration, and infrastructure sabotage.',
          ],
        },
        {
          heading: 'Exam Anchor Example',
          bullets: [
            'Stuxnet demonstrated multi-year state planning aimed at industrial centrifuges.',
            'APTs prioritize stealthy persistence over quick ransom payouts.',
          ],
        },
      ],
      examTrap:
        'Do not confuse Organized Crime with Nation-States: both sit in High/High, but Nation-States pursue espionage/warfare whereas Organized Crime is strictly profit-driven.',
      quiz: {
        question:
          'A utility provider discovers a stealthy, custom-engineered intrusion targeting industrial controllers that remained undetected for 14 months with no ransom demand. Which threat actor is MOST likely responsible?',
        options: [
          'Unskilled attacker using downloaded kits',
          'Nation-State / Advanced Persistent Threat (APT)',
          'Shadow IT engineering team',
          'Hacktivist collective seeking publicity',
        ],
        correctIndex: 1,
        explanation:
          'Long-term stealth (APT), custom zero-day engineering, industrial targeting, and absence of ransom point squarely to a well-funded Nation-State actor.',
      },
    },
    {
      id: '2.1-organized-crime',
      title: 'Organized Crime & Competitors',
      subtitle: 'High Sophistication / High Resources · Profit-Driven Syndicates & IP Theft',
      column: 'external-high',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'database',
      isExamTrap: true,
      hotspotCoords: { x: 47, y: 49 },
      summary:
        'Organized cybercrime operates like a modern enterprise—employing developers, data brokers, and even ransomware customer support desks—while commercial competitors target intellectual property.',
      videoTitle: 'Threat Actors',
      videoUrl: 'https://www.youtube.com/watch?v=6xUH0t6ugIM',
      videoDuration: '10:23',
      steps: [
        {
          id: 'oc-corporate',
          title: 'Corporate Criminal Hierarchy',
          badge: 'HIGH / HIGH MATRIX',
          packetLabel: 'SYNDICATE OPS',
          metric: 'Specialized Roles',
          detail:
            'Organized crime syndicates run like businesses with dedicated malware developers, initial access brokers, money launderers, and affiliate managers.',
          examHint: 'Organized Crime belongs firmly in High Sophistication / High Resources.',
        },
        {
          id: 'oc-raas',
          title: 'Ransomware-as-a-Service & Support Desks',
          badge: 'FINANCIAL EXTORTION',
          packetLabel: 'RaaS MODEL',
          metric: '24/7 Victim Chat',
          detail:
            'Criminal groups operate Ransomware-as-a-Service (RaaS) platforms complete with responsive customer support desks that guide victims through cryptocurrency decryption payments.',
          examHint: 'Ransomware support desks are a signature Prof Messer cue for Organized Crime.',
        },
        {
          id: 'oc-exfil',
          title: 'Data Brokers & Double Extortion',
          badge: 'DATA EXFILTRATION',
          packetLabel: 'STOLEN RECORDS',
          metric: 'Monetized PII/Cards',
          detail:
            'Beyond encrypting systems, syndicates exfiltrate sensitive customer databases to sell on underground markets or threaten public disclosure if ransom is unpaid.',
          examHint: 'Financial gain is the primary motive separating syndicates from state espionage.',
        },
        {
          id: 'oc-competitors',
          title: 'Commercial Competitors & IP Theft',
          badge: 'MARKET ADVANTAGE',
          packetLabel: 'TRADE SECRETS',
          metric: 'R&D / Pricing Data',
          detail:
            'Unethical business competitors fund targeted espionage or hire intermediaries to steal product blueprints, source code, or bidding strategies for market edge.',
          examHint: 'Match industrial trade-secret theft between rival firms to Competitors.',
        },
      ],
      messerNotes: [
        {
          heading: 'Organized Crime Mechanics',
          bullets: [
            'High resources + high sophistication funded directly by global illicit revenue.',
            'Structured roles: developers, access brokers, affiliates, and ransomware customer support.',
            'Primary Motivation: Pure financial gain through ransomware, fraud, and data resale.',
          ],
        },
        {
          heading: 'Competitor Threat Distinction',
          bullets: [
            'Targets intellectual property, M&A plans, and customer lists.',
            'Often overlaps with external espionage tactics but serves corporate profit.',
          ],
        },
      ],
      examTrap:
        'The base diagram places Organized Crime straddling the midline—on SY0-701, Organized Crime has HIGH sophistication and HIGH funding.',
      quiz: {
        question:
          'After a hospital network is encrypted, victims are directed to a live chat portal staffed by operators who negotiate payment terms and provide sample file decryption. Which actor category fits BEST?',
        options: [
          'Hacktivists',
          'Organized Crime syndicate',
          'Unskilled attacker',
          'Shadow IT administrator',
        ],
        correctIndex: 1,
        explanation:
          'Professional ransomware customer support desks, structured operations, and financial extortion are hallmarks of Organized Crime.',
      },
    },
    {
      id: '2.1-hacktivists-unskilled',
      title: 'Hacktivists vs. Unskilled Attackers',
      subtitle: 'CRITICAL MATRIX FIX · Top-Left (High Skill/Low Funds) vs. Bottom-Left (Low/Low)',
      column: 'external-low-res',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'flame',
      isExamTrap: true,
      hotspotCoords: { x: 24, y: 29 },
      summary:
        'Hacktivists are technically skilled operators driven by political or philosophical causes despite modest funding, whereas Unskilled Attackers run pre-made scripts without understanding how to fix failures.',
      videoTitle: 'Threat Actors',
      videoUrl: 'https://www.youtube.com/watch?v=6xUH0t6ugIM',
      videoDuration: '10:23',
      steps: [
        {
          id: 'hu-fix',
          title: 'Hacktivist Quadrant Correction (Top-Left)',
          badge: 'EXAM TRAP FIX',
          packetLabel: 'HIGH SKILL / LOW $',
          metric: 'Top-Left Quadrant',
          detail:
            'Unlike the base image’s bottom-left placement, Professor Messer classifies Hacktivists as High Sophistication / Low Resources—capable technicians lacking corporate or state funding.',
          examHint: 'Always map Hacktivists to High Sophistication, Low Funding, and Ideological motive.',
        },
        {
          id: 'hu-tactics',
          title: 'Ideological & Philosophical Tactics',
          badge: 'POLITICAL / SOCIAL',
          packetLabel: 'PUBLICITY OPS',
          metric: 'Deface · Leak · DoS',
          detail:
            'Hacktivists pursue political, social, or philosophical goals through website defacement, leaking private documents, denial-of-service disruption, and cause fundraising.',
          examHint: 'Visibility and public embarrassment matter more to hacktivists than stealth.',
        },
        {
          id: 'hu-unskilled',
          title: 'Unskilled Attackers / Script Kiddies (Bottom-Left)',
          badge: 'LOW / LOW MATRIX',
          packetLabel: 'PRE-MADE TOOLS',
          metric: 'Zero Troubleshooting',
          detail:
            'Unskilled attackers sit in Low Sophistication / Low Resources, relying on downloaded point-and-click tools for bragging rights or chaos—and cannot troubleshoot when a script fails.',
          examHint: 'Still dangerous against unpatched targets, even with low technical depth.',
        },
        {
          id: 'hu-infiltrate',
          title: 'External Origin with Internal Infiltration Edge Case',
          badge: 'LOCATION NUANCE',
          packetLabel: 'BOUNDARY CROSSING',
          metric: 'Mostly External',
          detail:
            'While both Hacktivists and Unskilled Attackers are normally classified as External, either can cross boundaries by taking employment inside a target organization.',
          examHint: 'Default exam answer = External, unless a scenario explicitly places them on payroll.',
        },
      ],
      messerNotes: [
        {
          heading: 'Hacktivist Core Facts',
          bullets: [
            'Top-Left Matrix Position: High Sophistication + Low Resources.',
            'Tactics: Website defacement, document dumps/leaks, DDoS disruption, and fundraising.',
            'Motivations: Political, social, ideological, and philosophical beliefs.',
          ],
        },
        {
          heading: 'Unskilled Attackers (Script Kiddies)',
          bullets: [
            'Bottom-Left Matrix Position: Low Sophistication + Low Resources.',
            'Run publicly available tools; unable to debug or customize code when it errors out.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never lump Hacktivists into Low Sophistication! They lack nation-state budgets (Low Resources), not technical skill (High Sophistication).',
      quiz: {
        question:
          'A collective of experienced volunteers with minimal financial backing defaces a corporation’s homepage and leaks internal memos to protest environmental policies. How does SY0-701 classify them?',
        options: [
          'Unskilled attackers — Low Sophistication / Low Resources',
          'Hacktivists — High Sophistication / Low Resources',
          'Nation-State — High Sophistication / High Resources',
          'Shadow IT — Internal / Non-Malicious',
        ],
        correctIndex: 1,
        explanation:
          'Ideological protest, website defacement, document leaks, high skill, and modest funding define Hacktivists (Top-Left quadrant).',
      },
    },
    {
      id: '2.1-insider-vs-shadow-it',
      title: 'Malicious Insiders vs. Shadow IT',
      subtitle: 'CRITICAL SPLIT · Internal Location Attribute · Malicious Intent vs. Policy Bypass',
      column: 'internal',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'users',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 22, y: 52 },
      summary:
        'Both operate inside the network perimeter, but Malicious Insider Threats intentionally abuse trusted privileges for harm, whereas Shadow IT is non-malicious adoption of unapproved tools.',
      videoTitle: 'Threat Actors',
      videoUrl: 'https://www.youtube.com/watch?v=6xUH0t6ugIM',
      videoDuration: '10:23',
      steps: [
        {
          id: 'is-location',
          title: 'Internal vs. External Location Attribute',
          badge: 'LOCATION ATTRIBUTE',
          packetLabel: 'TRUSTED ZONE',
          metric: 'Inside Perimeter',
          detail:
            'Location is one of Messer’s four key actor attributes: Internal actors already possess physical badges, network credentials, and knowledge of internal business workflows.',
          examHint: 'External = Nation-State/Crime/Hacktivist/Unskilled; Internal = Insiders & Shadow IT.',
        },
        {
          id: 'is-malicious',
          title: 'Malicious Insider Threats (Intentional Harm)',
          badge: 'MALICIOUS INTENT',
          packetLabel: 'PRIVILEGE ABUSE',
          metric: 'Medium Skill / High Access',
          detail:
            'Malicious insiders deliberately steal customer lists, sabotage databases, or sell access due to personal grudges, revenge, or financial pressure—not by accident.',
          examHint: 'Messer explicitly separates malicious insiders from innocent human error.',
        },
        {
          id: 'is-shadow',
          title: 'Shadow IT (Unapproved Dept Tools, No Malice)',
          badge: 'NON-MALICIOUS RISK',
          packetLabel: 'DEPT CREDIT CARD',
          metric: 'Low IT Sophistication',
          detail:
            'Shadow IT happens when a department bypasses IT and change control by purchasing cloud apps or plugging in consumer Wi-Fi gear with a department credit card to get work done faster.',
          examHint: 'No malicious intent—yet creates huge gaps in backups, patching, and compliance.',
        },
        {
          id: 'is-controls',
          title: 'Tailored Controls: Vetting vs. Governance',
          badge: 'MITIGATION SPLIT',
          packetLabel: 'VETTING + DLP',
          metric: 'Dual Defense',
          detail:
            'Counter malicious insiders through thorough hiring vetting, least privilege, separation of duties, and file alerts; counter Shadow IT via clear IT procurement workflows and cloud discovery.',
          examHint: 'Thorough pre-employment vetting is a signature Prof Messer insider defense.',
        },
      ],
      messerNotes: [
        {
          heading: 'Malicious Insider Threats',
          bullets: [
            'Internal location with authorized credentials and process familiarity.',
            'Driven by revenge, disgruntlement, or financial gain—intentionally harmful.',
            'Mitigated by thorough hiring vetting, least privilege, and exit deprovisioning.',
          ],
        },
        {
          heading: 'Shadow IT (Must Stay Separate!)',
          bullets: [
            'Business units spin up unapproved SaaS/cloud apps on departmental credit cards.',
            'Zero malicious intent, low security sophistication, bypasses change control and backups.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never merge Shadow IT into Malicious Insider Threats. If a marketing team signs up for an unapproved cloud file share to hit a deadline, the answer is Shadow IT—not Insider Threat.',
      quiz: {
        question:
          'A sales manager uses a departmental credit card to subscribe to an unapproved cloud CRM so the team can share client spreadsheets without waiting for IT review. What threat category is this?',
        options: [
          'Malicious insider threat',
          'Shadow IT',
          'Hacktivism',
          'Organized crime',
        ],
        correctIndex: 1,
        explanation:
          'Bypassing IT governance and security controls with a departmental card—without malicious intent—is the textbook SY0-701 definition of Shadow IT.',
      },
    },
    {
      id: '2.1-motivations-attributes',
      title: 'Actor Attributes & Core Motivations',
      subtitle: 'Data Exfiltration, Philosophical, Financial, Espionage, Disruption & Revenge',
      column: 'motivations',
      color: 'amber',
      schemaType: 'stack',
      visualIcon: 'clipboard',
      isMissingFromBase: true,
      hotspotCoords: { x: 82, y: 50 },
      summary:
        'Understanding an adversary’s four profile attributes and exact motivation enables security teams to predict likely targets and prioritize defensive controls effectively.',
      videoTitle: 'Threat Actors',
      videoUrl: 'https://www.youtube.com/watch?v=6xUH0t6ugIM',
      videoDuration: '10:23',
      steps: [
        {
          id: 'ma-four',
          title: 'The 4 SY0-701 Threat Actor Attributes',
          badge: 'FRAMEWORK',
          packetLabel: '4 DIMENSIONS',
          metric: 'Loc · Res · Skill · Motive',
          detail:
            'Every threat actor on the exam is profiled by four traits: Location (Internal/External), Resources/Funding, Level of Sophistication/Capability, and Motivation.',
          examHint: 'Use these four axes to eliminate wrong multiple-choice distractors rapidly.',
        },
        {
          id: 'ma-exfil-fin',
          title: 'Data Exfiltration & Financial Gain',
          badge: 'HIGH-VALUE DATA',
          packetLabel: 'PII / IP / RANSOM',
          metric: 'Cross-Actor Motive',
          detail:
            'Data Exfiltration stands as a distinct motivation across Nation-States, Organized Crime, Insiders, and Competitors—either to monetize records directly or gain strategic intelligence.',
          examHint: 'Look for DLP and egress monitoring whenever Data Exfiltration is highlighted.',
        },
        {
          id: 'ma-esp-disrupt',
          title: 'Espionage, Service Disruption & Chaos',
          badge: 'OPERATIONAL IMPACT',
          packetLabel: 'UPTIME & SECRETS',
          metric: 'Availability / Confidentiality',
          detail:
            'Espionage targets confidentiality (state secrets, R&D), while Service Disruption and Chaos target availability through DDoS, destructive wipers, or industrial sabotage.',
          examHint: 'Match the CIA Triad pillar under attack to the adversary’s goal.',
        },
        {
          id: 'ma-phil-revenge',
          title: 'Philosophical, Political & Revenge Motives',
          badge: 'DEFENSE ALIGNMENT',
          packetLabel: 'TAILORED CONTROLS',
          metric: 'Risk Prioritization',
          detail:
            'Philosophical and political beliefs drive hacktivists, while personal revenge drives disgruntled insiders. Mapping realistic motives lets defenders allocate budget to the right controls.',
          examHint: 'Knowing WHO targets your industry determines WHERE to invest security controls.',
        },
      ],
      messerNotes: [
        {
          heading: 'Missing Motivations Added from Messer 2.1',
          bullets: [
            'Data Exfiltration: Explicitly tracked as a core objective alongside Financial Gain.',
            'Philosophical / Political / Ethical Beliefs: Core drivers behind hacktivist operations.',
            'Service Disruption, War, Espionage, Blackmail, and Revenge round out the SY0-701 list.',
          ],
        },
        {
          heading: 'Why Motivations Matter to Defenders',
          bullets: [
            'A retail chain prioritizes payment/ransomware defenses (Organized Crime).',
            'A defense contractor prioritizes APT detection and insider vetting (Nation-State / Espionage).',
          ],
        },
      ],
      examTrap:
        'Watch for scenarios asking WHY organizations study threat actor motivations: the goal is prioritizing tailored defensive controls against realistic adversaries, not just labeling attacks afterward.',
      quiz: {
        question:
          'Which set correctly lists the FOUR core attributes used in SY0-701 to classify and compare threat actors?',
        options: [
          'CVSS score, exploit type, patch cadence, and compliance tier',
          'Location (Internal/External), Resources/Funding, Sophistication/Capability, and Motivation',
          'Firewall zone, encryption key length, OS version, and uptime SLA',
          'Industry vertical, employee headcount, annual revenue, and cloud region',
        ],
        correctIndex: 1,
        explanation:
          'SY0-701 classifies threat actors across Internal/External Location, Resources/Funding, Sophistication/Capability, and Motivation.',
      },
    },
  ],
};

import { ObjectiveModule } from '../../types';

export const OBJ_5_4: ObjectiveModule = {
  code: '5.4',
  domainNumber: 5,
  domainTitle: 'SECURITY PROGRAM MANAGEMENT & OVERSIGHT',
  domainWeight: '20%',
  title: 'OBJECTIVE 5.4: COMPLIANCE & REGULATORY FRAMEWORKS',
  subtitle: 'Statutory Privacy Laws, Contractual Standards (PCI DSS Trap), CCO Governance & Security Frameworks',
  baseImagePath: '/images/5.4-Compliance-and-Regulatory-Frameworks.jpg',
  examFocus:
    'Separate statutory laws (GDPR, HIPAA, SOX, GLBA 1999) from industry/contractual standards (PCI DSS is NOT a government law!). Know CCO internal/external reporting, HIPAA felony tiers & Uber $148M disclosure lessons, Due Care (internal) vs. Due Diligence (third-party), GDPR Data Subject/Right to Be Forgotten, NIST CSF 2.0 (6 functions +Govern), NIST SP 800-53 (federal mandatory), and CIS Controls v8 (IG1/IG2/IG3).',
  auditCorrections: [
    {
      id: '5.4-c1',
      severity: 'critical',
      title: 'CRITICAL FIX: PCI DSS Is an Industry/Contractual Standard — NOT a Government Law!',
      detail:
        'The base 5.4 infographic mistakenly grouped PCI DSS under "Mandatory Legal Regulations" and in the footer as a legal mandate. PCI DSS is governed by the Payment Card Industry Security Standards Council via merchant contracts — violations trigger card-brand fines or revocation of card processing, NOT statutory criminal prosecution.',
    },
    {
      id: '5.4-c2',
      severity: 'critical',
      title: 'Framework Accuracy Fixes: NIST CSF 2.0 (+Govern), CIS v8 (IG1–IG3) & NIST SP 800-53',
      detail:
        'NIST CSF 2.0 has 6 core functions (adding Govern), CIS Controls v8 uses Implementation Groups IG1 / IG2 / IG3 (not v7 Basic/Foundational/Organizational), and NIST SP 800-53 is mandatory for U.S. federal systems under FISMA (not purely voluntary).',
    },
    {
      id: '5.4-c3',
      severity: 'missing',
      title: 'Core Prof Messer 5.4 Compliance Governance & Penalties Added',
      detail:
        'Added Central Compliance Officer (CCO), Internal vs. External Compliance reporting, HIPAA felony tiers (up to $250K & 10 yrs prison), license/job loss, sanctions, Uber 2016–2023 $148M breach cover-up case study, Due Care vs. Due Diligence, Attestation/Acknowledgment, Automated Compliance Monitoring, and GLBA (1999).',
    },
    {
      id: '5.4-c4',
      severity: 'missing',
      title: 'Core Prof Messer 5.4 Privacy Architecture Added',
      detail:
        'Added Local/State vs. National (HIPAA) vs. Multi-National (GDPR) jurisdictions, GDPR Data Subject perspective & Right to Be Forgotten, Data Owner / Data Controller / Data Processor + NDA payroll model, and Data Inventory & Data Sharing.',
    },
  ],
  concepts: [
    {
      id: '5-4-compliance-cco',
      title: 'Internal vs. External Compliance, CCO & Monitoring',
      subtitle: 'Central Compliance Officer, Scheduled Reporting, Executive Attestation & Automation',
      column: 'governance',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'clipboard',
      isMissingFromBase: true,
      hotspotCoords: { x: 25.5, y: 26.5 },
      summary:
        'Compliance satisfies local, state, federal, international, and contractual requirements. A Central Compliance Officer (CCO) orchestrates internal checks, external regulator deadlines, executive attestation sign-offs, and automated continuous monitoring.',
      videoTitle: 'Compliance (5.4)',
      videoUrl: 'https://www.youtube.com/watch?v=IjJf4jLtONQ',
      videoDuration: '8:06',
      steps: [
        {
          id: 'cco-1',
          title: 'Internal Compliance & CCO Oversight',
          badge: 'INTERNAL GOVERNANCE',
          packetLabel: 'CCO CHECK',
          metric: 'Enterprise-Wide',
          detail:
            'A Central Compliance Officer (CCO) manages internal compliance checks across local, state, federal, and industry obligations and continuously informs leadership of organizational compliance posture.',
          examHint: 'CCO = dedicated executive role overseeing internal compliance verification and status communication.',
        },
        {
          id: 'cco-2',
          title: 'External Compliance & Reporting Deadlines',
          badge: 'REGULATOR DEADLINES',
          packetLabel: 'ANNUAL REPORT',
          metric: 'Scheduled Filings',
          detail:
            'External compliance obligations set by regulators or business partners mandate recurring filings (annual or scheduled reports). Inaccurate or missed submissions expose the organization to fines and sanctions.',
          examHint: 'External compliance is enforced by outside regulators or contractual partners with strict reporting calendars.',
        },
        {
          id: 'cco-3',
          title: 'Attestation & Acknowledgment',
          badge: 'EXECUTIVE SIGN-OFF',
          packetLabel: 'GOOD FAITH SEAL',
          metric: 'Personal Liability',
          detail:
            'Formal attestation and acknowledgment requires the responsible executive to sign off certifying that compliance standing is accurate, placing ultimate accountability on that executive to act in good faith.',
          examHint: 'Attestation & acknowledgment shifts ultimate formal accountability directly onto the signing executive.',
        },
        {
          id: 'cco-4',
          title: 'Automated Compliance Monitoring',
          badge: 'CONTINUOUS TELEMETRY',
          packetLabel: 'AUTO-COLLECT',
          metric: '24/7 Evidence',
          detail:
            'Because large enterprises juggle overlapping jurisdictions and product lines, automated compliance platforms pull real-time evidence from internal teams, devices, and third parties to compile living compliance reports.',
          examHint: 'Manual spreadsheets cannot scale across multi-jurisdictional enterprises; automated compliance monitoring keeps evidence current.',
        },
      ],
      messerNotes: [
        {
          heading: 'Internal vs. External Compliance (Prof Messer)',
          bullets: [
            'Compliance means meeting standards established by laws, regulations (local, state, federal, international), or third-party contracts — varying by industry and geography.',
            'Internal compliance checks are typically led by a Central Compliance Officer (CCO) who verifies enterprise alignment and reports status internally.',
            'External compliance involves outside regulators or partners requiring scheduled/annual reporting where missed or inaccurate reports trigger penalties or sanctions.',
          ],
        },
        {
          heading: 'Attestation & Automated Monitoring',
          bullets: [
            'Attestation and acknowledgment is the executive formal sign-off certifying good-standing compliance and accepting ultimate good-faith responsibility.',
            'Automated compliance monitoring gathers evidence continuously across personnel, infrastructure, and third parties to compile up-to-date compliance reports.',
          ],
        },
      ],
      examTrap:
        'Executive Attestation & Acknowledgment is not a ceremonial rubber stamp — it legally binds the signing executive as ultimately accountable for good-faith compliance accuracy.',
      quiz: {
        question:
          'A multinational enterprise struggles to keep annual compliance filings accurate across 14 business units and multiple third-party suppliers. Which pairing best establishes internal oversight and continuous evidence collection?',
        options: [
          'Assign a Central Compliance Officer (CCO) and deploy automated compliance monitoring',
          'Outsource attestation to an external penetration tester and disable internal audits',
          'Rely solely on annual voluntary CIS Benchmarks without executive acknowledgment',
          'Transfer all legal compliance accountability to the third-party data processor via NDA',
        ],
        correctIndex: 0,
        explanation:
          'Prof Messer highlights the Central Compliance Officer (CCO) for internal compliance management and automated compliance monitoring to continuously gather evidence across internal teams and third parties.',
      },
    },
    {
      id: '5-4-consequences-due-care',
      title: 'Non-Compliance Consequences, Uber Case & Due Care vs. Due Diligence',
      subtitle: 'HIPAA Felony Incarceration, License Loss, $148M Breach Cover-Up & Internal vs. Third-Party Duty',
      column: 'consequences',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'alert',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 25.5, y: 69.5 },
      summary:
        'Non-compliance carries criminal incarceration, steep fines, license revocation, sanctions, job loss, and reputational ruin (Uber $148M cover-up). Prove good faith through Due Care (internal) and Due Diligence (third-party).',
      videoTitle: 'Compliance (5.4)',
      videoUrl: 'https://www.youtube.com/watch?v=IjJf4jLtONQ',
      videoDuration: '8:06',
      steps: [
        {
          id: 'cons-1',
          title: 'HIPAA Criminal Felony & Civil Tiers',
          badge: 'INCARCERATION & FINES',
          packetLabel: 'CLASS 6 / 5 FELONY',
          metric: 'Up to $250K / 10 Yrs',
          detail:
            'HIPAA criminal tiers escalate sharply: standard violation = up to $50K and/or 1 yr prison (Class 6 Felony); false pretenses = up to $100K and/or 5 yrs (Class 5 Felony); intent to sell/harm = up to $250K and/or 10 yrs. Civil fines reach $100/violation ($25K annual cap per identical requirement).',
          examHint: 'Know that regulatory non-compliance can lead to felony incarceration and loss of employment — not merely corporate fines.',
        },
        {
          id: 'cons-2',
          title: 'License Loss, Sanctions & Contractual Breach',
          badge: 'ECONOMIC IMPACT',
          packetLabel: 'REVOKED / SANCTIONED',
          metric: 'Market Exclusion',
          detail:
            'Regulators can strip required business licenses (halting product sales with high costs to regain) or impose sanctions banning other firms from purchasing from you. Private B2B compliance violations create a contractual breach often settled without criminal courts.',
          examHint: 'Distinguish statutory sanctions/license revocation from private B2B contractual breach.',
        },
        {
          id: 'cons-3',
          title: 'Uber Breach Cover-Up Case Study',
          badge: 'BREACH DISCLOSURE',
          packetLabel: '25.6M RECORDS',
          metric: '$148M Fine + CSO Sentenced',
          detail:
            'In Oct 2016 attackers stole 25.6M Uber user records. Uber hid the breach until Nov 2017 and paid attackers $100K under an NDA. Result: $148M fine (2018), hackers pled guilty (2019), and Uber’s ex-CSO was sentenced in May 2023 to 3 years probation and a $50K fine.',
          examHint: 'Timely mandatory breach disclosure hurts short-term PR, but concealing a breach triggers catastrophic legal penalties and executive criminal convictions.',
        },
        {
          id: 'cons-4',
          title: 'Due Care vs. Due Diligence',
          badge: 'GOOD-FAITH SPLIT',
          packetLabel: 'INTERNAL vs 3RD-PARTY',
          metric: 'Classic SY0-701 Pair',
          detail:
            'Both demonstrate acting honestly and in good faith. In Prof Messer’s SY0-701 framing, Due Care refers to compliance activities performed internally inside your organization, while Due Diligence refers to compliance activities performed with third parties.',
          examHint: 'Memory hook: Due Care = internal care of your own house; Due Diligence = vetting/verifying third parties.',
        },
      ],
      messerNotes: [
        {
          heading: 'Consequences of Non-Compliance',
          bullets: [
            'Penalties include heavy fines, loss of employment, felony incarceration, business license revocation, government sanctions blocking buyers, and B2B breach of contract.',
            'HIPAA tiers: $50K / 1 yr (Class 6 Felony); $100K / 5 yrs under false pretenses (Class 5 Felony); $250K / 10 yrs for commercial/personal gain or malicious harm.',
            'Uber case study: 25.6M records stolen (Oct 2016), hidden until Nov 2017 with $100K NDA hush payment -> $148M fine (2018) and former CSO sentenced (May 2023).',
          ],
        },
        {
          heading: 'Due Care vs. Due Diligence (Messer 5.4)',
          bullets: [
            'Due Care: Compliance actions taken internally within your own organization in good faith.',
            'Due Diligence: Compliance verification and assessment actions conducted with third parties.',
          ],
        },
      ],
      examTrap:
        'SY0-701 frequently swaps Due Care and Due Diligence! Remember Prof Messer’s exact boundary: Due Care = internal compliance actions; Due Diligence = third-party compliance actions.',
      quiz: {
        question:
          'Before onboarding a cloud billing vendor, a healthcare company inspects the vendor’s HIPAA safeguards and breach history. Internally, it also audits its own EHR access logs weekly. How does CompTIA SY0-701 classify these two activities?',
        options: [
          'Vendor inspection is Due Care; internal EHR auditing is Due Diligence',
          'Vendor inspection is Due Diligence; internal EHR auditing is Due Care',
          'Both activities represent Executive Attestation under PCI DSS',
          'Vendor inspection is a Class 6 Felony safeguard; internal auditing is Data Sovereignty',
        ],
        correctIndex: 1,
        explanation:
          'Due Diligence covers compliance activities performed with third parties (the billing vendor), whereas Due Care covers compliance activities performed internally within your own organization.',
      },
    },
    {
      id: '5-4-privacy-statutes',
      title: 'Privacy Statutes, Jurisdictions & Data Inventory',
      subtitle: 'Local → National (HIPAA / SOX / GLBA 1999) → Multi-National (GDPR), Data Subject & Payroll Roles',
      column: 'privacy',
      color: 'teal',
      schemaType: 'stack',
      visualIcon: 'globe',
      isMissingFromBase: true,
      hotspotCoords: { x: 25.5, y: 40.5 },
      summary:
        'Privacy laws layer across Local/State, National (HIPAA, SOX, GLBA 1999), and Multi-National (GDPR) jurisdictions. GDPR centers on the Data Subject and Right to Be Forgotten, backed by clear Owner/Controller/Processor roles and a live Data Inventory.',
      videoTitle: 'Privacy (5.4)',
      videoUrl: 'https://www.youtube.com/watch?v=WGXrbAh0LUI',
      videoDuration: '5:21',
      steps: [
        {
          id: 'priv-1',
          title: 'Jurisdictional Tiers (Local → National → Global)',
          badge: 'STATUTORY LAYERS',
          packetLabel: 'HIPAA · SOX · GLBA · GDPR',
          metric: '3 Legal Tiers',
          detail:
            'Local/State rules govern homes, vehicles, and medical licenses. National laws include HIPAA (US medical PHI), SOX 2002 (public company accounting), and GLBA 1999 (US financial privacy notices). Multi-National treaties like EU GDPR enforce cross-border resident privacy.',
          examHint: 'GLBA (Gramm-Leach-Bliley Act of 1999) is why U.S. banks and financial institutions periodically send customer privacy notices.',
        },
        {
          id: 'priv-2',
          title: 'GDPR Data Subject & Right to Be Forgotten',
          badge: 'USER-CENTRIC PRIVACY',
          packetLabel: 'ERASURE RIGHT',
          metric: 'EU Residents',
          detail:
            'GDPR shifts control directly to the Data Subject (any identified or identifiable natural person), covering name, address, photos, bank info, social posts, genetics, and location. Under the Right to Be Forgotten, websites must legally erase personal data upon request.',
          examHint: 'GDPR uniquely frames privacy from the Data Subject’s perspective rather than solely imposing company-centric checklists.',
        },
        {
          id: 'priv-3',
          title: 'Data Owner, Controller & Processor + NDA',
          badge: 'PRIVACY ROLES',
          packetLabel: 'PAYROLL MODEL',
          metric: 'NDA Protected',
          detail:
            'Data Owner holds executive accountability (e.g., VP of Sales or Treasurer). Data Controller governs how data is used (e.g., internal payroll deciding pay/dates). Data Processor executes operations (e.g., external payroll company bound by an NDA).',
          examHint: 'Internal payroll = Data Controller; external paycheck service = Data Processor (protected via NDA).',
        },
        {
          id: 'priv-4',
          title: 'Data Inventory & Legal Data Sharing',
          badge: 'ASSET VISIBILITY',
          packetLabel: 'CATALOG & FORMAT',
          metric: 'Retention + Sharing',
          detail:
            'Like a warehouse product inventory, a Data Inventory catalogs every stored dataset, its owner, update frequency, and format — supporting internal security/quality checks and ensuring external sharing complies with data sovereignty and retention laws.',
          examHint: 'You cannot lawfully share, retain, or erase customer PII under GDPR without maintaining an accurate Data Inventory.',
        },
      ],
      messerNotes: [
        {
          heading: 'Jurisdictions & Core Statutes',
          bullets: [
            'Local/State: property, vehicle, and medical licensing records.',
            'National: HIPAA (healthcare PHI), SOX (2002 public financial reporting), GLBA (Gramm-Leach-Bliley Act of 1999 for US financial institutions).',
            'Multi-National: GDPR protects all EU residents’ personal data (including genetic & location data) from the Data Subject’s viewpoint, guaranteeing the Right to Be Forgotten.',
          ],
        },
        {
          heading: 'Roles & Data Inventory',
          bullets: [
            'Data Owner (VP Sales / Treasurer) -> Data Controller (internal payroll deciding pay) -> Data Processor (3rd-party payroll vendor under NDA).',
            'Data Inventory tracks every collected dataset, owner, update cadence, and format prior to internal collaboration or compliant third-party data sharing.',
          ],
        },
      ],
      examTrap:
        'Watch the Data Controller vs. Data Processor exam scenario: an internal payroll department deciding pay amounts is the Data Controller, while the third-party firm cutting checks is the Data Processor (and requires an NDA).',
      quiz: {
        question:
          'A U.S. retail bank mails annual privacy notices to account holders explaining how financial PII is protected, while its EU subsidiary deletes a customer’s profile upon request. Which two regulations govern these actions respectively?',
        options: [
          'PCI DSS and FISMA',
          'HIPAA and SOX (2002)',
          'GLBA (1999) and GDPR (Right to Be Forgotten)',
          'NIST SP 800-53 and ISO/IEC 27001',
        ],
        correctIndex: 2,
        explanation:
          'The Gramm-Leach-Bliley Act of 1999 (GLBA) governs U.S. financial institution privacy notices, and the EU GDPR grants Data Subjects the Right to Be Forgotten (erasure).',
      },
    },
    {
      id: '5-4-pci-dss-contractual',
      title: 'PCI DSS, ISO 27001 & SOC 2 (Contractual, NOT Government Laws)',
      subtitle: 'CRITICAL EXAM FIX: Industry Contractual Mandates vs. Statutory Government Legislation',
      column: 'standards',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'lock',
      isExamTrap: true,
      hotspotCoords: { x: 25.5, y: 52.5 },
      summary:
        'CRITICAL CORRECTION: PCI DSS is NOT a government law! It is a contractual industry standard enforced by payment card brands. Contrast contractual mandates (PCI DSS) with voluntary certifications (ISO/IEC 27001, SOC 2).',
      videoTitle: 'Compliance (5.4)',
      videoUrl: 'https://www.youtube.com/watch?v=IjJf4jLtONQ',
      videoDuration: '8:06',
      steps: [
        {
          id: 'pci-1',
          title: 'CRITICAL FIX: PCI DSS ≠ Government Law',
          badge: 'HIGHEST EXAM TRAP',
          packetLabel: 'CONTRACTUAL STANDARD',
          metric: 'PCI SSC Council',
          detail:
            'The Payment Card Industry Data Security Standard (PCI DSS) was created by card brands (Visa, Mastercard, Amex, Discover, JCB), NOT Congress or parliament. Merchants agree to follow PCI DSS through acquiring-bank merchant contracts.',
          examHint: 'If an exam question asks which compliance requirement is contractual/industry-driven rather than statutory law, choose PCI DSS.',
        },
        {
          id: 'pci-2',
          title: 'Cardholder Data Scope & Contractual Penalties',
          badge: 'MERCHANT ENFORCEMENT',
          packetLabel: 'PROCESSING REVOKED',
          metric: 'No Criminal Statute',
          detail:
            'PCI DSS binds any merchant or service provider storing, processing, or transmitting cardholder data. Non-compliance brings acquiring-bank fines, higher transaction fees, forensic audit costs, or revocation of credit card acceptance — NOT statutory prison sentences.',
          examHint: 'Statutory law (HIPAA/GDPR) = government fines/felonies. Contractual standard (PCI DSS) = card-brand fines & loss of payment processing.',
        },
        {
          id: 'pci-3',
          title: 'ISO/IEC 27001 (Certifiable ISMS)',
          badge: 'INTERNATIONAL STANDARD',
          packetLabel: 'ISMS CERTIFICATION',
          metric: 'Voluntary / B2B Trust',
          detail:
            'ISO/IEC 27001 defines requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS). Organizations voluntarily certify via accredited auditors to prove maturity globally.',
          examHint: 'ISO/IEC 27001 is an internationally recognized certifiable ISMS standard — not a national law.',
        },
        {
          id: 'pci-4',
          title: 'SOC 2 Trust Services Criteria',
          badge: 'B2B ASSURANCE',
          packetLabel: '5 TRUST CRITERIA',
          metric: 'Vendor Due Diligence',
          detail:
            'Enterprise SaaS buyers frequently demand a SOC 2 attestation covering Security, Availability, Processing Integrity, Confidentiality, and Privacy. Like PCI DSS, SOC 2 is driven by B2B contractual trust rather than statutory criminal code.',
          examHint: 'Pair PCI DSS (payment cards) and SOC 2 / ISO 27001 (B2B security assurance) as non-statutory industry standards.',
        },
      ],
      messerNotes: [
        {
          heading: 'Correcting the Base Infographic Trap',
          bullets: [
            'The static 5.4 image erroneously listed PCI DSS inside "Mandatory Legal Regulations (government laws)" and in the footer as a legal mandate.',
            'PCI DSS is strictly an industry/contractual standard mandated by card networks via merchant agreements — violating it is a contractual breach with payment penalties, not a government felony.',
            'ISO/IEC 27001 and SOC 2 are voluntary/contractual assurance standards adopted to prove strong security controls to global customers.',
          ],
        },
      ],
      examTrap:
        'NEVER pick PCI DSS as a "government regulation" or "statutory law"! Even though merchants must obey it to accept credit cards, it is a private industry contractual standard.',
      quiz: {
        question:
          'An e-commerce retailer processes Visa and Mastercard transactions and fails a quarterly payment security review, resulting in steep acquiring-bank penalties and threatened loss of card processing privileges. Why is this NOT a criminal statutory prosecution?',
        options: [
          'PCI DSS only applies to European Union data subjects under GDPR jurisdiction',
          'PCI DSS is a purely optional NIST hardening guide with zero enforcement mechanisms',
          'Cardholder data is exclusively regulated under the Gramm-Leach-Bliley Act (GLBA)',
          'PCI DSS is an industry contractual standard enforced by payment card brands, not a government law',
        ],
        correctIndex: 3,
        explanation:
          'PCI DSS is enforced via merchant agreements with card brands and acquiring banks — making it an industry/contractual standard rather than a government statute.',
      },
    },
    {
      id: '5-4-security-frameworks',
      title: 'Security Frameworks: NIST CSF 2.0, SP 800-53 & CIS v8',
      subtitle: '6-Function CSF Wheel (+Govern), Mandatory Federal 800-53 Catalog & CIS IG1/IG2/IG3 Tiers',
      column: 'frameworks',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'layers',
      isExamTrap: true,
      hotspotCoords: { x: 74.5, y: 45.0 },
      summary:
        'Frameworks translate high-level compliance obligations into structured controls. Master the updated SY0-701 versions: NIST CSF 2.0 (6 functions adding Govern), NIST SP 800-53 (mandatory for U.S. federal systems under FISMA), CIS Controls v8 (IG1–IG3), and hardening benchmarks.',
      videoTitle: 'Compliance (5.4)',
      videoUrl: 'https://www.youtube.com/watch?v=IjJf4jLtONQ',
      videoDuration: '8:06',
      steps: [
        {
          id: 'fw-1',
          title: 'NIST CSF 2.0 — 6 Core Functions (+Govern)',
          badge: 'UPDATED TO 2.0',
          packetLabel: 'GOVERN ADDED',
          metric: '6 Core Functions',
          detail:
            'NIST Cybersecurity Framework 2.0 expands the classic 5 functions (Identify, Protect, Detect, Respond, Recover) by adding a 6th overarching function: Govern — aligning risk strategy, roles, oversight, and supply chain governance across every lifecycle stage.',
          examHint: 'Base infographic fix: NIST CSF 2.0 has 6 functions, NOT 5 — Govern is the major 2.0 addition!',
        },
        {
          id: 'fw-2',
          title: 'NIST SP 800-53 — Mandatory Federal Controls',
          badge: 'FISMA MANDATED',
          packetLabel: 'FEDERAL MANDATORY',
          metric: '20 Control Families',
          detail:
            'NIST SP 800-53 provides a comprehensive catalog of security and privacy controls. While private firms adopt it voluntarily, it is legally MANDATORY for U.S. federal agencies and federal contractors operating federal systems under FISMA.',
          examHint: 'Base infographic fix: Do NOT label NIST SP 800-53 purely voluntary — it is mandatory for U.S. federal systems under FISMA.',
        },
        {
          id: 'fw-3',
          title: 'CIS Controls v8 — IG1 / IG2 / IG3 Ladder',
          badge: '18 SAFEGUARD CONTROLS',
          packetLabel: 'IG1 → IG2 → IG3',
          metric: 'Implementation Groups',
          detail:
            'CIS Critical Security Controls v8 organizes 18 prioritized controls into 3 Implementation Groups: IG1 (essential cyber hygiene for all enterprises), IG2 (moderate complexity/enterprise IT), and IG3 (mature security teams defending against sophisticated adversaries).',
          examHint: 'Base infographic fix: CIS v8 uses IG1 / IG2 / IG3 — NOT CIS v7’s retired Basic / Foundational / Organizational tiers.',
        },
        {
          id: 'fw-4',
          title: 'CIS Benchmarks, DoD STIGs & Baseline Audits',
          badge: 'HARDENING BASELINES',
          packetLabel: 'CONFIG HARDENING',
          metric: 'Zero Drift',
          detail:
            'Consensus CIS Benchmarks harden specific OSes, clouds, and network gear; DISA DoD STIGs define military-grade hardening baselines; and vendor guides (Microsoft, Cisco, AWS, Red Hat) anchor continuous automated compliance checks.',
          examHint: 'Frameworks (CSF) set high-level strategy; Benchmarks & STIGs give exact device-level hardening settings.',
        },
      ],
      messerNotes: [
        {
          heading: 'Critical Framework Corrections vs. Static Image',
          bullets: [
            'NIST CSF 2.0 = 6 core functions: Govern + Identify, Protect, Detect, Respond, Recover.',
            'NIST SP 800-53 = comprehensive security/privacy catalog mandatory for US federal systems (FISMA), voluntarily leveraged by private industry.',
            'CIS Controls v8 = 18 controls structured by Implementation Groups IG1 (essential hygiene), IG2 (enterprise), and IG3 (mature defense).',
            'Hardening guides: CIS Benchmarks (consensus OS/cloud), DISA DoD STIGs (defense), and vendor-specific baselines.',
          ],
        },
      ],
      examTrap:
        'Three framework traps corrected from the base image: (1) NIST CSF 2.0 has 6 functions (+Govern), (2) CIS Controls v8 uses IG1/IG2/IG3 (not Basic/Foundational/Organizational), and (3) NIST SP 800-53 is mandatory for federal systems under FISMA.',
      quiz: {
        question:
          'A small business adopting CIS Controls v8 wants to start with foundational essential cyber hygiene, while a federal agency must satisfy mandatory FISMA control catalogs. Which standards apply to each respectively?',
        options: [
          'CIS Controls v7 Basic Tier and voluntary PCI DSS',
          'CIS Controls v8 Implementation Group 1 (IG1) and NIST SP 800-53',
          'NIST CSF 1.0 Govern function and ISO/IEC 27001',
          'DoD STIGs exclusively and GLBA 1999',
        ],
        correctIndex: 1,
        explanation:
          'CIS Controls v8 defines IG1 as essential cyber hygiene for all organizations, while NIST SP 800-53 provides the mandatory federal security and privacy control catalog required under FISMA.',
      },
    },
  ],
};

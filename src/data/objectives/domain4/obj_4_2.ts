import { ObjectiveModule } from '../../types';

export const OBJ_4_2: ObjectiveModule = {
  code: '4.2',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.2: ASSET MANAGEMENT',
  subtitle: 'Cradle-to-Grave Lifecycle: Procurement, Enumeration, Retention & Disposal',
  baseImagePath: '/images/4.2-Asset-Management.jpg',
  examFocus:
    'Track every asset from procurement (CapEx hardware vs. OpEx software) through component-level enumeration & CMDB tagging, legal data retention across backups, and secure end-of-life disposal—remembering degaussing ONLY works on magnetic media (NOT SSDs) and retired media requires a Certificate of Destruction.',
  auditCorrections: [
    {
      id: '4.2-c1',
      severity: 'critical',
      title: 'Degaussing Is Electromagnetic (HDD/Tape ONLY) — Ineffective on SSDs!',
      detail:
        'The base graphic grouped "degaussing" inside Physical Destruction. Prof Messer stresses that degaussing uses a powerful magnetic field that erases and destroys magnetic HDDs/tapes, has ZERO effect on solid-state/flash drives (use Crypto-Erase or physical shredding for SSDs), and is distinct from physical destruction (shredding, pulverizing, drilling, incineration).',
    },
    {
      id: '4.2-c2',
      severity: 'missing',
      title: 'Entire "Data Retention" Section & CapEx vs. OpEx Accounting Added',
      detail:
        'Added Data Retention policies (originals, copies, DR backups, legal/regulatory mandates), CapEx (depreciating hardware) vs. OpEx (software/cloud operating expense), full 5-step procurement workflow, and third-party destruction vendors.',
    },
    {
      id: '4.2-c3',
      severity: 'critical',
      title: 'Component-Level Device Enumeration (Not Just Network Discovery)',
      detail:
        'In Objective 4.2, Prof Messer defines enumeration at the hardware component level—recording a single workstation’s CPU, RAM, storage drives, and peripherals in the CMDB so help desk tickets auto-populate and lost/stolen hardware is tracked via asset tags.',
    },
  ],
  concepts: [
    {
      id: '4.2-acquisition-capex-opex',
      title: 'Acquisition, Procurement & CapEx vs. OpEx',
      subtitle: '5-Step Purchasing Workflow, Tax Classification & Ownership Roles',
      column: 'acquisition',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'clipboard',
      isMissingFromBase: true,
      hotspotCoords: { x: 18, y: 39 },
      summary:
        'Asset security starts before a device ever touches the network. Formal procurement routes requests through IT, purchasing, and management sign-offs, negotiates vendor pricing/licensing, categorizes hardware as CapEx vs. software as OpEx, and assigns clear Owner and Custodian accountability.',
      videoTitle: 'Asset Management',
      videoUrl: 'https://www.youtube.com/watch?v=BJ2UMB4a04g',
      videoDuration: '8:37',
      steps: [
        {
          id: '4.2-acq-1',
          title: 'Initiation & Multi-Department Sign-Off',
          badge: 'APPROVAL GATE',
          packetLabel: 'PURCHASE REQ',
          metric: 'IT + MGMT SIGN',
          detail:
            'Procurement begins with an end-user or project request, followed by formal review and sign-off from IT (security/compatibility), purchasing (budget), and management before any hardware or SaaS tool is ordered.',
          examHint: 'Formal procurement approval prevents unauthorized Shadow IT from entering the enterprise.',
        },
        {
          id: '4.2-acq-2',
          title: 'Supplier Negotiation, Invoicing & Terms',
          badge: 'CONTRACT & BILLING',
          packetLabel: 'PO + INVOICE',
          metric: 'NET 30 / 60 DAYS',
          detail:
            'Purchasing negotiates bulk pricing, licensing models, and warranty contracts with vetted vendors. Upon delivery, assets are verified against the purchase order and invoiced under agreed payment terms (immediate or Net 30/60 days).',
          examHint: 'Tracking supplier contracts during acquisition also records license counts and support end dates.',
        },
        {
          id: '4.2-acq-3',
          title: 'CapEx (Hardware) vs. OpEx (Software/Cloud)',
          badge: 'ACCOUNTING MODEL',
          packetLabel: 'TAX CATEGORY',
          metric: 'CAPEX VS OPEX',
          detail:
            'Physical hardware (servers, laptops, switches) is typically classified as a Capital Expenditure (CapEx) that depreciates in value over years. Software subscriptions and cloud services are Operating Expenses (OpEx) expensed immediately with no depreciation.',
          examHint: 'Memorize for SY0-701: Hardware = CapEx (depreciates); Software/SaaS/Cloud = OpEx (ongoing operating cost).',
        },
        {
          id: '4.2-acq-4',
          title: 'Owner vs. Custodian & Classification',
          badge: 'ACCOUNTABILITY',
          packetLabel: 'ASSET RECORD',
          metric: 'ASSIGNED ROLE',
          detail:
            'Every acquired asset is classified by sensitivity/criticality and assigned an Asset Owner (executive/department accountable for risk and value) and a Custodian (IT staff handling day-to-day maintenance and security controls).',
          examHint: 'Owner decides classification and risk acceptance; Custodian implements backups, patching, and access controls.',
        },
      ],
      messerNotes: [
        {
          heading: 'Acquisition & Accounting (Prof Messer 4.2)',
          bullets: [
            '5 Procurement Phases: End-user initiation → multi-department sign-off (IT/purchasing/mgmt) → supplier negotiation (pricing/licensing/contracts) → delivery & invoicing → payment terms (immediate or 30/60 days).',
            'CapEx (Capital Expenditure): Physical hardware assets that depreciate on accounting books over time.',
            'OpEx (Operating Expense): Software licenses, SaaS, and cloud consumption—does not depreciate and is taxed differently.',
            'Assign Owner, Custodian, and classification immediately upon receipt.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Don’t confuse CapEx and OpEx! Purchasing physical on-premises servers is CapEx (depreciable capital asset), whereas monthly cloud compute or SaaS licensing is OpEx.',
      quiz: {
        question:
          'A finance director asks why purchasing 40 physical rack servers is categorized differently for tax and depreciation purposes than subscribing to an annual cloud SIEM platform. How should the security manager explain this distinction?',
        options: [
          'Physical servers are OpEx and depreciate monthly; cloud SIEM is CapEx',
          'Physical servers are CapEx (depreciable capital assets); cloud SIEM subscriptions are OpEx (ongoing operating expenses)',
          'Both physical servers and SaaS tools are classified identically as CapEx once tagged in a CMDB',
          'Cloud subscriptions are CapEx because they require multi-department sign-off',
        ],
        correctIndex: 1,
        explanation:
          'In asset accounting, physical hardware is a Capital Expenditure (CapEx) that depreciates over its useful life, whereas software/cloud subscriptions are Operating Expenses (OpEx).',
      },
    },
    {
      id: '4.2-enumeration-cmdb',
      title: 'Component-Level Enumeration, Tagging & CMDB',
      subtitle: 'Hardware Sub-Components, Barcode/RFID Tags & Help Desk Auto-Population',
      column: 'inventory',
      color: 'teal',
      schemaType: 'stack',
      visualIcon: 'database',
      isExamTrap: true,
      hotspotCoords: { x: 78, y: 39 },
      summary:
        'Effective inventory goes deeper than IP addresses. Component-level enumeration catalogs every workstation’s CPU, RAM, storage drives, and peripherals alongside physical asset tags inside a central CMDB—stopping Shadow IT, speeding help desk tickets, and aiding theft recovery.',
      videoTitle: 'Asset Management',
      videoUrl: 'https://www.youtube.com/watch?v=BJ2UMB4a04g',
      videoDuration: '8:37',
      steps: [
        {
          id: '4.2-inv-1',
          title: 'Component-Level Device Enumeration',
          badge: 'CPU / RAM / DRIVE / NIC',
          packetLabel: 'HW ENUMERATION',
          metric: 'SUB-PARTS',
          detail:
            'Break each deployed computer down into tracked sub-components—motherboard, CPU, RAM capacity, storage drive serials, MAC addresses, and attached peripherals—so unauthorized part swaps or missing drives are immediately visible.',
          examHint: 'Prof Messer emphasizes component-level hardware enumeration in 4.2, not just network IP scanning.',
        },
        {
          id: '4.2-inv-2',
          title: 'Physical Asset Tags (Barcodes / RFID / Serials)',
          badge: 'LOST/STOLEN CONTROL',
          packetLabel: 'TAG SCAN',
          metric: 'ASSET ID',
          detail:
            'Affix tamper-evident barcodes, RFID tags, or etched serial labels to every laptop, monitor, and server. Asset tags act as a security control to verify custody during audits and help recover lost or stolen equipment.',
          examHint: 'Physical asset tags link a real-world chassis directly to its digital CMDB owner and warranty record.',
        },
        {
          id: '4.2-inv-3',
          title: 'CMDB & Help Desk Auto-Population',
          badge: 'SINGLE SOURCE OF TRUTH',
          packetLabel: 'CMDB SYNC',
          metric: 'NO SHADOW IT',
          detail:
            'Centralize hardware, software, owner, and location records in a Configuration Management Database (CMDB). When an employee opens a support ticket, the CMDB auto-populates their exact hardware specs and installed apps.',
          examHint: 'Comparing live network telemetry against the CMDB rapidly exposes unmanaged Shadow IT devices.',
        },
        {
          id: '4.2-inv-4',
          title: 'Software Licensing & Compliance Tracking',
          badge: 'LICENSE AUDIT',
          packetLabel: 'SEAT COUNT',
          metric: 'AUDIT READY',
          detail:
            'Track every installed commercial software license, version number, and seat assignment to prevent costly vendor true-up penalties, detect pirated/unapproved apps, and reclaim unused licenses during offboarding.',
          examHint: 'Software asset management (SAM) prevents both under-licensing legal penalties and wasted renewal spend.',
        },
      ],
      messerNotes: [
        {
          heading: 'Inventory & Enumeration (Prof Messer 4.2)',
          bullets: [
            'Component-level enumeration breaks a single workstation into CPU, RAM, hard drives, NICs, and peripherals.',
            'Asset tags (barcodes, RFID, serial numbers) serve as a physical security control for tracking lost or stolen devices.',
            'CMDB integrates with ticketing systems so help desk tickets auto-populate the user’s hardware configuration.',
            'Continuous reconciliation between live network devices and the CMDB stops Shadow IT.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Don’t think of 4.2 "enumeration" solely as an attacker running Nmap—in Asset Management, enumeration means inventorying a system down to its individual hardware components (CPU, RAM, drives, peripherals).',
      quiz: {
        question:
          'When an engineer opens a help desk ticket for a slow workstation, the support portal instantly displays her laptop’s exact CPU model, RAM modules, SSD serial number, and physical barcode tag. Which asset management capability enables this?',
        options: [
          'Electromagnetic degaussing integrated with SNMP traps',
          'Component-level hardware enumeration stored in a central CMDB',
          'Non-credentialed external vulnerability scanning',
          'Cryptographic erasure with a Certificate of Destruction',
        ],
        correctIndex: 1,
        explanation:
          'Component-level hardware enumeration catalogs individual parts (CPU, RAM, storage, peripherals) and asset tags in a CMDB, enabling help desk ticket auto-population and Shadow IT detection.',
      },
    },
    {
      id: '4.2-lifecycle-retention',
      title: 'Lifecycle Maintenance & Data Retention Policies',
      subtitle: 'Patching, EOL/EOS Tracking & Legal Retention Across Originals & Backups',
      column: 'lifecycle',
      color: 'orange',
      schemaType: 'timeline',
      visualIcon: 'clock',
      isMissingFromBase: true,
      hotspotCoords: { x: 78, y: 73 },
      summary:
        'During active service, assets require patching, drift prevention, and EOL/EOS planning. Equally critical—and often overlooked—is Data Retention: preserving emails, financial records, and logs across originals, copies, and DR backups strictly according to legal and classification timelines.',
      videoTitle: 'Asset Management',
      videoUrl: 'https://www.youtube.com/watch?v=BJ2UMB4a04g',
      videoDuration: '8:37',
      steps: [
        {
          id: '4.2-ret-1',
          title: 'Active Maintenance, Patching & EOL / EOS',
          badge: 'LIFECYCLE CARE',
          packetLabel: 'EOL WATCH',
          metric: 'PATCH + DRIFT',
          detail:
            'Apply security updates, prevent configuration drift, and track vendor End-of-Life (EOL) and End-of-Support (EOS) dates well in advance so unsupported OSes are budgeted for replacement before patches stop.',
          examHint: 'EOS means no more security patches—running EOS systems creates permanent unpatched risk.',
        },
        {
          id: '4.2-ret-2',
          title: 'Formal Legal & Regulatory Data Retention',
          badge: 'COMPLIANCE MANDATE',
          packetLabel: 'RETENTION RULE',
          metric: '3–7+ YEARS',
          detail:
            'Laws and industry regulations mandate how long specific records (emails, tax/financial filings, medical charts, audit logs) must be preserved—and conversely when expired data should be purged to shrink breach exposure.',
          examHint: 'Holding data too briefly violates legal mandates; hoarding expired data unnecessarily expands breach liability.',
        },
        {
          id: '4.2-ret-3',
          title: 'Originals, Copies & DR Backup Alignment',
          badge: 'EVERY COPY COUNTS',
          packetLabel: 'DR SYNC',
          metric: '3 LOCATIONS',
          detail:
            'A retention policy applies everywhere data lives: primary production originals, user copies, cloud replicas, and Disaster Recovery (DR) backups. Align schedules with accidental-deletion windows and DR recovery requirements.',
          examHint: 'Deleting a file from production while leaving stale copies on DR tapes breaks retention and privacy compliance.',
        },
        {
          id: '4.2-ret-4',
          title: 'Classification Timers & Internal Reassignment',
          badge: 'PARTIAL WIPE / REUSE',
          packetLabel: 'REASSIGN ASSET',
          metric: 'ROLE WIPE',
          detail:
            'Assign retention periods based on data classification (Public vs. Confidential vs. Regulated). When reassigning a laptop internally, perform a thorough secure wipe/reimage and update the CMDB owner before handover.',
          examHint: 'Never hand a departing employee’s laptop to a new hire without wiping previous user data and updating the CMDB.',
        },
      ],
      messerNotes: [
        {
          heading: 'Data Retention & Maintenance (Prof Messer 4.2)',
          bullets: [
            'Data Retention policies dictate how long originals, working copies, and DR backups must be kept (e.g., emails, financial records).',
            'Retention periods vary by data classification and regulatory/legal mandates.',
            'Align retention policies with accidental-deletion protection and Disaster Recovery (DR) site synchronization.',
            'Track EOL (End of Life) and EOS (End of Support) dates proactively; wipe & update CMDB records before internal reassignment.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Data retention policies do NOT apply solely to production file servers—they explicitly govern originals, user copies, and off-site/DR backups as well.',
      quiz: {
        question:
          'An organization’s compliance audit flags that regulated financial emails were deleted from the live mail server after 7 years, but unmonitored copies remained indefinitely on secondary disaster recovery backups. Which Asset Management policy was incompletely enforced?',
        options: [
          'CapEx hardware depreciation schedule',
          'Data Retention policy across originals, copies, and backups',
          'Physical barcode asset tagging policy',
          'End-of-Life (EOL) firmware tracking policy',
        ],
        correctIndex: 1,
        explanation:
          'A formal Data Retention policy must govern the full lifecycle of records across primary originals, working copies, and Disaster Recovery (DR) backups alike.',
      },
    },
    {
      id: '4.2-sanitization-degaussing',
      title: 'Sanitization vs. Electromagnetic Degaussing',
      subtitle: 'Clearing/Purging, SSD Crypto-Erase & The Magnetic-Media-Only Rule',
      column: 'disposal',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'zap',
      isExamTrap: true,
      hotspotCoords: { x: 20, y: 70 },
      summary:
        'Choosing the right sanitization method depends on BOTH media type (magnetic HDD vs. solid-state SSD) and whether the drive will be reused or retired. Overwriting/clearing allows reuse; Crypto-Erase works instantaneously on encrypted SSDs; Electromagnetic Degaussing ONLY works on magnetic HDDs/tapes and permanently destroys them.',
      videoTitle: 'Asset Management',
      videoUrl: 'https://www.youtube.com/watch?v=BJ2UMB4a04g',
      videoDuration: '8:37',
      steps: [
        {
          id: '4.2-san-1',
          title: 'Clearing / Wiping for Internal Reuse',
          badge: 'REUSABLE MEDIA',
          packetLabel: 'ZERO OVERWRITE',
          metric: 'DRIVE SURVIVES',
          detail:
            'Overwriting sectors with zeros or random patterns (clearing/wiping) or performing partial secure-delete sanitizes non-classified drives while keeping the hardware intact for internal reassignment or redeployment.',
          examHint: 'Use clearing/wiping when the drive stays inside the organization for reuse and sensitivity permits.',
        },
        {
          id: '4.2-san-2',
          title: 'Cryptographic Erasure (Crypto-Erase) for SSDs',
          badge: 'SSD / FLASH BEST PRACTICE',
          packetLabel: 'DESTROY KEY',
          metric: 'INSTANT PURGE',
          detail:
            'Because SSD wear-leveling prevents software overwrites from guaranteeing every flash cell is wiped, encrypt drives from day one and perform Crypto-Erase—destroying the encryption key instantly renders all stored data unreadable.',
          examHint: 'Crypto-Erase is the #1 fast sanitization method for encrypted SSDs, mobile flash, and cloud storage volumes.',
        },
        {
          id: '4.2-san-3',
          title: 'Electromagnetic Degaussing (MAGNETIC ONLY!)',
          badge: 'HDD / TAPE ONLY',
          packetLabel: 'MAGNETIC PULSE',
          metric: 'ZERO SSD EFFECT',
          detail:
            'A degausser emits a massive electromagnetic field that scrambles magnetic domains on spinning HDD platters and backup tapes—rendering the drive permanently unusable (destroying servo tracks). It has ZERO effect on SSDs or flash memory!',
          examHint: 'CRITICAL SY0-701 RULE: Degaussing = magnetic HDDs/tapes ONLY (and kills the HDD). Never pick degaussing for SSDs!',
        },
        {
          id: '4.2-san-4',
          title: 'Reuse vs. Decommissioning Decision Gate',
          badge: 'SENSITIVITY CHECK',
          packetLabel: 'SANITIZE POLICY',
          metric: 'ZERO REMANENCE',
          detail:
            'Match method to data classification and destination: low-risk internal reuse → wipe/crypto-erase; leaving corporate custody or holding classified/regulated data → escalate straight to physical destruction.',
          examHint: 'Data remanence is residual data left behind after improper deletion (like a quick format)—never rely on quick formatting.',
        },
      ],
      messerNotes: [
        {
          heading: 'Sanitization & Degaussing Rules (Prof Messer 4.2)',
          bullets: [
            'Partial secure-delete / wiping works for internal reuse; full erasure or destruction is required for disposal.',
            'Cryptographic Erasure (Crypto-Erase) destroys the decryption key—ideal for SSDs, smartphones, and cloud volumes.',
            'Electromagnetic Degaussing uses a powerful magnetic field to wipe magnetic HDDs and tapes, permanently ruining the HDD mechanics.',
            'Degaussing DOES NOT WORK on SSDs, USB flash drives, or optical discs (no magnetic medium).',
          ],
        },
      ],
      examTrap:
        'Top SY0-701 Exam Trap: If a question asks how to sanitize retired NVMe/SSD drives, NEVER select Degaussing! Degaussing only affects magnetic media (HDDs/tapes). Choose Cryptographic Erasure or Physical Destruction (shredding/pulverizing/incineration).',
      quiz: {
        question:
          'A hospital is retiring 120 encrypted NVMe SSDs from clinical workstations that stored patient records (ePHI). A junior technician proposes passing all 120 drives through the facility’s electromagnetic degausser. Why must the security lead reject this plan?',
        options: [
          'Degaussing leaves magnetic drives reusable, violating hospital policy',
          'Electromagnetic degaussing has no effect on solid-state flash memory; SSDs require cryptographic erasure and/or physical destruction',
          'Degaussing only works on solid-state drives and damages magnetic tapes',
          'Degaussing cannot be documented on a Certificate of Destruction',
        ],
        correctIndex: 1,
        explanation:
          'SSDs store data as electrical charges in flash cells rather than magnetic domains, making electromagnetic degaussing completely ineffective. Use Crypto-Erase and/or physical shredding/pulverizing.',
      },
    },
    {
      id: '4.2-destruction-certificates',
      title: 'Physical Destruction, Vendors & Certificates',
      subtitle: 'Shredding, Pulverizing, Drilling, Incineration & Certificate of Destruction',
      column: 'certification',
      color: 'amber',
      schemaType: 'flow',
      visualIcon: 'filecheck',
      isMissingFromBase: true,
      hotspotCoords: { x: 50, y: 54 },
      summary:
        'When highly sensitive media reaches end of life or leaves organizational control, physical destruction guarantees zero data remanence. Methods include shredding, pulverizing, drilling/hammering, and incineration—often executed at scale by bonded third-party vendors who issue a signed Certificate of Destruction.',
      videoTitle: 'Asset Management',
      videoUrl: 'https://www.youtube.com/watch?v=BJ2UMB4a04g',
      videoDuration: '8:37',
      steps: [
        {
          id: '4.2-des-1',
          title: 'Industrial Shredding & Pulverizing',
          badge: 'MECHANICAL DESTRUCTION',
          packetLabel: 'SHRED / CRUSH',
          metric: 'HDD + SSD',
          detail:
            'Industrial media shredders slice metal HDD platters and SSD NAND chips into tiny shards, while pulverizers crush drives into fine dust/fragments—working reliably across BOTH magnetic and solid-state storage.',
          examHint: 'Physical shredding and pulverizing work on EVERY storage medium—HDDs, SSDs, flash drives, and optical discs.',
        },
        {
          id: '4.2-des-2',
          title: 'Drilling, Hammering & Incineration',
          badge: 'SMALL SCALE OR EXTREME',
          packetLabel: 'PUNCTURE / BURN',
          metric: 'ZERO RECOVERY',
          detail:
            'For small batches, admins physically drill through platters or hammer flash chips; for top-sensitivity/classified media, industrial incineration melts storage components completely beyond forensic reconstruction.',
          examHint: 'Know all four Prof Messer physical destruction methods: Shredding, Pulverizing, Drilling/Hammering, and Incineration.',
        },
        {
          id: '4.2-des-3',
          title: 'Third-Party Destruction Vendors at Scale',
          badge: 'CHAIN OF CUSTODY',
          packetLabel: 'BONDED VENDOR',
          metric: 'BULK DISPOSAL',
          detail:
            'Enterprises retiring hundreds of drives hire vetted third-party disposal vendors (often bringing mobile shredder trucks on-site) under strict chain-of-custody logs and witnessed serial verification.',
          examHint: 'On-site mobile shredding lets security staff witness destruction before drives ever leave the parking lot.',
        },
        {
          id: '4.2-des-4',
          title: 'Certificate of Destruction & CMDB Closure',
          badge: 'AUDIT EVIDENCE',
          packetLabel: 'SIGNED CERT',
          metric: 'LIFECYCLE CLOSED',
          detail:
            'Upon completion, the vendor issues a signed Certificate of Destruction listing exact drive serial numbers, destruction method, date, and witness signatures. Update the CMDB status to Decommissioned and archive the certificate for audits.',
          examHint: 'Always retain the Certificate of Destruction—it is your legal proof during HIPAA, PCI DSS, or GDPR audits.',
        },
      ],
      messerNotes: [
        {
          heading: 'Destruction & Audit Closure (Prof Messer 4.2)',
          bullets: [
            'Physical Destruction Methods: Shredding, Pulverizing, Drilling/Hammering platters, and Incineration.',
            'Third-party destruction vendors handle high-volume retirement with documented chain of custody.',
            'Always obtain and retain a Certificate of Destruction recording serial numbers, date, method, and witness sign-off.',
            'Close the cradle-to-grave loop by marking assets Decommissioned in the CMDB and reclaiming software licenses.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Simply shredding drives is incomplete without audit documentation—if an exam scenario asks how to PROVE compliant end-of-life media disposal to regulators, the answer is obtaining and archiving a Certificate of Destruction.',
      quiz: {
        question:
          'A financial firm contracts a bonded third-party vendor to bring an on-site shredder truck to physically destroy 300 retired server drives. Which artifact MUST the security team obtain from the vendor to satisfy regulatory compliance audits?',
        options: [
          'A CapEx depreciation ledger',
          'A Certificate of Destruction listing the destroyed serial numbers and method',
          'A non-binding Memorandum of Understanding (MOU)',
          'An updated network topology heat map',
        ],
        correctIndex: 1,
        explanation:
          'A Certificate of Destruction provides formal, auditable proof of when, how, and which specific serialized media assets were destroyed.',
      },
    },
  ],
};

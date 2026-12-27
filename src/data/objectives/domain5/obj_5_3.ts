import { ObjectiveModule } from '../../types';

export const OBJ_5_3: ObjectiveModule = {
  code: '5.3',
  domainNumber: 5,
  domainTitle: 'SECURITY PROGRAM MANAGEMENT & OVERSIGHT',
  domainWeight: '20%',
  title: 'OBJECTIVE 5.3: THIRD-PARTY RISK MANAGEMENT',
  subtitle: 'Vendor Assessment, Binding Contracts vs. Non-Binding MOU/MOA & Monitoring',
  baseImagePath: '/images/5.3-Third-Party-Risk-Management.jpg',
  examFocus:
    'You can outsource work, NEVER liability. Vet vendors via Due Diligence, Independent Assessments (SOC 2 Type II), Pen Testing with 5 RoE params, End-to-End Supply Chain Analysis (2020 SolarWinds), and negotiated Right-to-Audit clauses. Distinguish Legally Binding Contracts (NDA×3, SLA, MSA, SOW/Work Order, ISA, BPA) from NON-BINDING MOU & MOA, then enforce continuous monitoring and clean offboarding.',
  auditCorrections: [
    {
      id: '5.3-c1',
      severity: 'critical',
      title: 'CRITICAL FIX: MOU & MOA Are NOT Legally Binding Contracts!',
      detail:
        'The static Vendor Bridge placed MOU and MOA as pillars inside "KEY LEGAL AGREEMENTS" alongside MSA, NDA, and BPA. On SY0-701, MOU (broad informal goals) and MOA (detailed cooperation intent) are NOT formal legal contracts and are generally unenforceable in court.',
    },
    {
      id: '5.3-c2',
      severity: 'critical',
      title: 'Right-to-Audit Is Negotiated (Compliance or Best Practice), NOT Automatically Mandatory',
      detail:
        'The base image called Right-to-Audit a "Mandatory clause". In practice, it is negotiated into contracts—either required by regulatory compliance for sensitive data OR added voluntarily as security best practice.',
    },
    {
      id: '5.3-c3',
      severity: 'missing',
      title: 'Added 3 NDA Variants, ISA & Work Order Synonym',
      detail:
        'Added Unilateral (one-way), Bilateral (mutual), and Multilateral (3+ parties) NDAs signed BEFORE sharing confidential info, plus ISA (Interconnection Security Agreement) for linked systems and Work Order as an SOW synonym.',
    },
    {
      id: '5.3-c4',
      severity: 'missing',
      title: 'Added 2020 SolarWinds Supply Chain Breach, 5 RoE Params & Ongoing Monitoring Details',
      detail:
        'Added end-to-end raw-materials-to-final-product supply chain analysis, 2020 SolarWinds trojanized signed update (18,000+ of 300,000 impacted), exact 5 RoE parameters, Conflict of Interest examples, and Quantitative/Qualitative + Financial/News/Questionnaire vendor monitoring.',
    },
  ],
  concepts: [
    {
      id: '5-3-vendor-vetting',
      title: 'Vendor Due Diligence, Audits & Pen Test RoE',
      subtitle: 'Due Diligence · Conflict of Interest · Independent SOC 2 · 5 RoE Params · Right-to-Audit',
      column: 'assessment',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'filecheck',
      hotspotCoords: { x: 14, y: 45 },
      summary:
        'Before trusting an external payroll firm, ISP, or cloud provider with corporate data, security teams verify vendor claims through Due Diligence, independent third-party assessments, scoped penetration tests with strict Rules of Engagement, and negotiated Right-to-Audit clauses.',
      videoTitle: 'Third-party Risk Assessment',
      videoUrl: 'https://www.youtube.com/watch?v=13KNjPexnEI',
      videoDuration: '11:36',
      steps: [
        {
          id: '5-3-vv-0',
          title: 'Due Diligence & Conflict of Interest Screening',
          badge: 'PRE-CONTRACT VETTING',
          packetLabel: 'Verify Claims · Ethics',
          metric: 'Before Signing',
          detail:
            'Due Diligence investigates a prospective vendor BEFORE doing business—verifying stated revenue and customer counts, checking references, and running background checks/interviews. Simultaneously screen for Conflicts of Interest: serving your biggest competitor, employing an executive’s relative, or offering gifts contingent on signing.',
          examHint: 'Due Diligence = investigating third parties BEFORE contracting (vs. Due Care = internal security care).',
        },
        {
          id: '5-3-vv-1',
          title: 'Independent Assessments (SOC 2 Type II / ISO)',
          badge: 'UNBIASED OUTSIDE VIEW',
          packetLabel: '3rd-Party Reviewer',
          metric: 'Cross-Org Insight',
          detail:
            'Internal staff naturally suffer tunnel vision limited to their own processes. Commissioning or reviewing independent external assessments (such as SOC 2 Type II or ISO 27001 audits) brings broad cross-organization insight that exposes blind spots internal teams miss.',
          examHint: 'Independent assessments eliminate internal bias and catch blind spots using cross-industry benchmarks.',
        },
        {
          id: '5-3-vv-2',
          title: 'Penetration Testing & 5 Rules of Engagement (RoE)',
          badge: 'ACTIVE EXPLOITATION',
          packetLabel: 'Vector · Time · IPs · ICE · Data',
          metric: '5 RoE Parameters',
          detail:
            'Unlike passive vulnerability scans, penetration testers actively exploit vulnerabilities. Every pen test requires a signed Rules of Engagement (RoE) specifying 5 parameters: (1) Test vector (physical/internal/external), (2) Timing (business vs. after-hours), (3) In-scope vs. out-of-scope IP ranges/devices, (4) Emergency contacts, and (5) Handling of discovered sensitive data.',
          examHint: 'Memorize all 5 RoE params: Vector, Timing, Scope/IPs, Emergency Contacts, Sensitive Data Handling.',
        },
        {
          id: '5-3-vv-3',
          title: 'Negotiated Right-to-Audit Clause',
          badge: 'NEGOTIATED VERIFICATION',
          packetLabel: 'IAM · Offboard · Passwords · VPN',
          metric: 'Compliance or Best Practice',
          detail:
            'A contractual clause—required by compliance for sensitive data OR negotiated as good security practice—allowing regular audits (commonly performed by an independent third party) of the vendor’s access management, employee offboarding, password storage, and VPN controls.',
          examHint: 'Right-to-Audit is NEGOTIATED (not automatically mandatory in every contract) and checks vendor IAM/offboarding/passwords/VPN.',
        },
      ],
      messerNotes: [
        {
          heading: 'Pre-Contract Verification & RoE (Prof Messer 5.3)',
          bullets: [
            'Due Diligence: Confirming vendor claims (revenue, customer counts), background checks, and interviews before signing.',
            'Conflict of Interest examples: Vendor works with largest competitor, employs an executive’s relative, or offers gifts contingent on signing.',
            'Rules of Engagement (RoE): (1) Vector (physical/internal/external), (2) Timing/hours, (3) In/out-of-scope IPs/devices, (4) Emergency contacts, (5) Sensitive data handling.',
            'Right-to-Audit focus areas: Access management, offboarding procedures, password storage security, and VPN controls.',
          ],
        },
      ],
      examTrap:
        'Don’t assume Right-to-Audit is "mandatory in every contract"—it is a negotiated contractual clause used when compliance mandates it or as security best practice. Also know Pen Testing ACTIVELY exploits (unlike passive scanning).',
      quiz: {
        question:
          'A company hires a specialized firm to conduct an external penetration test against its payment portal. Which document defines allowed testing hours, out-of-scope IP addresses, emergency contacts, and procedures if testers discover customer credit card records?',
        options: [
          'Memorandum of Understanding (MOU)',
          'Rules of Engagement (RoE)',
          'Business Partners Agreement (BPA)',
          'Service Level Agreement (SLA)',
        ],
        correctIndex: 1,
        explanation:
          'The Rules of Engagement (RoE) establishes all 5 penetration testing boundaries: test type/vector, timing/hours, in-scope vs. out-of-scope IPs/devices, emergency contacts, and sensitive data handling.',
      },
    },
    {
      id: '5-3-supply-chain',
      title: 'End-to-End Supply Chain & 2020 SolarWinds',
      subtitle: 'Raw Materials to Final Product · 4th-Party Risk · Signed Trojanized Updates',
      column: 'supply-chain',
      color: 'orange',
      schemaType: 'timeline',
      visualIcon: 'globe',
      isMissingFromBase: true,
      hotspotCoords: { x: 14, y: 69 },
      summary:
        'Your security perimeter extends across every upstream supplier, subcontractor, and code library. End-to-end supply chain analysis tracks risk from raw materials to final customer delivery—dramatically underscored by the 2020 SolarWinds compromise.',
      videoTitle: 'Third-party Risk Assessment',
      videoUrl: 'https://www.youtube.com/watch?v=13KNjPexnEI',
      videoDuration: '11:36',
      steps: [
        {
          id: '5-3-sc-0',
          title: 'Raw Materials to Final Product Mapping',
          badge: 'END-TO-END VISIBILITY',
          packetLabel: 'Raw → 4th-Party → Customer',
          metric: 'Full Lifecycle',
          detail:
            'A supply chain spans the entire path from raw materials and sub-components (4th-party subcontractors) through manufacturing, software compilation, and delivery of the final product—with threat entry points possible at every link.',
          examHint: 'Supply chain risk includes your vendor’s vendors (4th-party / upstream dependencies).',
        },
        {
          id: '5-3-sc-1',
          title: 'Cross-Org Coordination & Technical Handoffs',
          badge: 'PROCESS & TECH AUDIT',
          packetLabel: 'Team Comms · Build Pipeline',
          metric: '4 Review Pillars',
          detail:
            'Supply chain analysis evaluates four operational joints: (1) how goods/code travel from vendor to customer, (2) communication coordination between both organizations’ teams, (3) technical security handling between engineering teams, and (4) documenting business process changes.',
          examHint: 'Strong supply chain analysis audits both technical handoffs AND inter-company change communications.',
        },
        {
          id: '5-3-sc-2',
          title: '2020 SolarWinds Supply Chain Breach',
          badge: 'REAL-WORLD CASE STUDY',
          packetLabel: 'Valid Digital Signature!',
          metric: 'Mar–Dec 2020',
          detail:
            'Between March and June 2020 (disclosed December 2020), attackers breached SolarWinds’ build environment and injected malware into Orion software code. SolarWinds unwittingly signed the trojanized update with its legitimate digital certificate and shipped it through official update channels.',
          examHint: 'SolarWinds proved even an authentically digitally signed vendor update can carry upstream malware.',
        },
        {
          id: '5-3-sc-3',
          title: '18,000+ Impacted & Shared Liability Reality',
          badge: 'OUTSOURCE WORK ≠ LIABILITY',
          packetLabel: '18,000 / 300,000 Orgs',
          metric: 'Global Wake-Up Call',
          detail:
            'Of 300,000 potentially exposed customers, at least 18,000—including major government agencies and Fortune 500 enterprises—installed the poisoned update. Core SY0-701 takeaway: you can outsource technology or operations, NEVER your legal and reputational liability.',
          examHint: 'Golden CompTIA maxim: You can outsource work, NEVER liability.',
        },
      ],
      messerNotes: [
        {
          heading: 'Supply Chain Analysis & SolarWinds (Prof Messer 5.3)',
          bullets: [
            'Covers the entire chain from raw materials through final product delivery.',
            'Reviews product/service movement, team-to-team coordination, technical security handling, and documented business process changes.',
            'SolarWinds (Mar–Jun 2020, announced Dec 2020): Malware injected inside SolarWinds’ build network and distributed with a VALID SolarWinds digital signature.',
            'Blast radius: 300,000 potential customers; at least 18,000 installed the backdoor into high-value enterprise/government networks.',
          ],
        },
      ],
      examTrap:
        'Why did traditional antivirus and signature checks fail during the 2020 SolarWinds breach? Because attackers poisoned the build pipeline BEFORE signing, so the malware carried a completely valid vendor digital signature!',
      quiz: {
        question:
          'Why did the 2020 SolarWinds Orion breach bypass standard software integrity verification at over 18,000 customer networks?',
        options: [
          'Customers had disabled TLS encryption on their web browsers',
          'Attackers compromised the build pipeline so the trojanized update carried a valid SolarWinds digital signature',
          'SolarWinds failed to sign an MOU with its downstream customers',
          'The update was delivered exclusively via unencrypted USB drives',
        ],
        correctIndex: 1,
        explanation:
          'Because attackers infiltrated SolarWinds’ internal build environment, the malicious code was packaged and distributed with a legitimate SolarWinds digital signature through official update channels.',
      },
    },
    {
      id: '5-3-binding-contracts',
      title: 'Legally Binding Contracts (NDA×3, SLA, MSA, SOW, ISA, BPA)',
      subtitle: 'Enforceable Agreements Governing Confidentiality, Uptime, Scope & Links',
      column: 'binding',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'lock',
      hotspotCoords: { x: 46, y: 54 },
      summary:
        'Formal, legally enforceable contracts translate third-party risk requirements into binding obligations and financial penalties—spanning three NDA variants, performance SLAs, overarching MSAs paired with task-specific SOWs, technical ISAs, and partnership BPAs.',
      videoTitle: 'Agreement Types',
      videoUrl: 'https://www.youtube.com/watch?v=HSZxjj1YAh8',
      videoDuration: '5:19',
      steps: [
        {
          id: '5-3-bc-0',
          title: '3 NDA Variants (Signed BEFORE Disclosure)',
          badge: 'CONFIDENTIALITY LOCK',
          packetLabel: 'Unilateral · Bilateral · Multi',
          metric: 'Sign First!',
          detail:
            'A Non-Disclosure Agreement (NDA) is a binding confidentiality contract signed BEFORE sharing trade secrets or sensitive architectures. Three variants: Unilateral (one-way obligation), Bilateral (mutual two-way), and Multilateral (3 or more parties).',
          examHint: 'Know all 3 NDA variants: Unilateral (1-way), Bilateral (mutual), Multilateral (>2 parties)—signed BEFORE talks.',
        },
        {
          id: '5-3-bc-1',
          title: 'SLA (Service Level Agreement)',
          badge: 'UPTIME & METRICS',
          packetLabel: '≤4h Downtime · Spares',
          metric: 'Measurable Remedies',
          detail:
            'Defines enforceable minimum service quality and response guarantees with a provider. Prof Messer ISP example: maximum 4 hours of unscheduled downtime, guaranteed technician dispatch, and vendor-stocked on-site spare hardware.',
          examHint: 'Any question about uptime %, response hours, or spare replacement guarantees points to an SLA.',
        },
        {
          id: '5-3-bc-2',
          title: 'MSA + SOW / Work Order (Umbrella + Task)',
          badge: 'FRAMEWORK + DELIVERABLES',
          packetLabel: 'MSA ⊃ SOW / Work Order',
          metric: 'No Renegotiation',
          detail:
            'Master Service Agreement (MSA) establishes foundational legal and billing terms once for a long-term vendor relationship. Individual projects attach a Statement of Work (SOW)—also called a Work Order—specifying exact job scope, site location, deliverables schedule, and expectations.',
          examHint: 'MSA = overarching multi-year relationship terms; SOW / Work Order = specific project tasks & deliverables.',
        },
        {
          id: '5-3-bc-3',
          title: 'ISA & BPA (Network Links & Joint Ventures)',
          badge: 'TECHNICAL & OWNERSHIP',
          packetLabel: 'ISA (Links) · BPA (Equity)',
          metric: 'Binding Governance',
          detail:
            'Interconnection Security Agreement (ISA) specifies technical security controls (encryption, firewall rules, data handling) when connecting two organizations’ IT networks. Business Partners Agreement (BPA) governs formal business partnerships—defining ownership stakes, finances, decision authority, and disaster/dispute contingencies.',
          examHint: 'Connecting two organizations’ networks securely → ISA. Equity, revenue split & partnership disputes → BPA.',
        },
      ],
      messerNotes: [
        {
          heading: 'Enforceable Contracts Cheat Sheet (Prof Messer 5.3)',
          bullets: [
            'NDA (3 types): Unilateral (one-way), Bilateral (mutual), Multilateral (>2 parties) — signed BEFORE discussing confidential data.',
            'SLA: Minimum uptime/availability metrics (e.g., ISP ≤4 hours downtime, tech dispatch, on-site spares).',
            'MSA: Overarching legal/billing framework for ongoing work so base terms aren’t renegotiated each time.',
            'SOW / Work Order: Specific project scope, location, deliverables schedule, and expectations under an MSA.',
            'ISA: Technical security requirements for interconnecting two organizations’ systems.',
            'BPA: Formal partnership equity/financials, business decision-making, and contingency rules for disputes or disasters.',
          ],
        },
      ],
      examTrap:
        'Watch the SOW synonym: Prof Messer explicitly notes "Work Order" is synonymous with Statement of Work (SOW)! And never confuse MSA (umbrella relationship terms) with SOW (project-specific deliverables).',
      quiz: {
        question:
          'Two organizations already have a long-term Master Service Agreement (MSA) covering billing and liability, and now want to define the exact scope, site location, milestones, and deliverables for a 6-week firewall migration project without renegotiating base terms. Which document should they sign?',
        options: [
          'Memorandum of Understanding (MOU)',
          'Statement of Work (SOW) / Work Order',
          'Business Partners Agreement (BPA)',
          'Unilateral Non-Disclosure Agreement (NDA)',
        ],
        correctIndex: 1,
        explanation:
          'A Statement of Work (SOW) or Work Order attaches beneath an existing MSA to specify concrete project scope, location, deliverables schedule, and expectations without renegotiating overarching contract terms.',
      },
    },
    {
      id: '5-3-mou-moa-trap',
      title: 'Non-Binding Agreements: MOU & MOA ≠ Contract!',
      subtitle: 'CRITICAL SY0-701 FIX — Informal Statements of Intent vs. Enforceable Contracts',
      column: 'nonbinding',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'alert',
      isExamTrap: true,
      hotspotCoords: { x: 59, y: 54 },
      summary:
        'One of the highest-frequency SY0-701 traps: separating informal, NON-BINDING letters of intent (MOU and MOA) from legally enforceable contracts (MSA, SOW, SLA, NDA, ISA, BPA).',
      videoTitle: 'Agreement Types',
      videoUrl: 'https://www.youtube.com/watch?v=HSZxjj1YAh8',
      videoDuration: '5:19',
      steps: [
        {
          id: '5-3-mm-0',
          title: 'MOU (Memorandum of Understanding)',
          badge: 'NON-BINDING · INFORMAL',
          packetLabel: 'Broad Shared Goals',
          metric: 'NOT a Contract!',
          detail:
            'An initial, very informal document drafted at the start of potential collaboration. It summarizes broad shared goals and how two organizations envision working together—and may include a confidentiality statement—but it is explicitly NOT a signed legal contract.',
          examHint: 'MOU = earliest, broadest, informal statement of mutual intent; NOT legally binding.',
        },
        {
          id: '5-3-mm-1',
          title: 'MOA (Memorandum of Agreement)',
          badge: 'NON-BINDING · DETAILED',
          packetLabel: 'Step Above MOU',
          metric: 'Generally Unenforceable',
          detail:
            'One step more detailed than an MOU, spelling out operational cooperation and responsibilities in greater depth. Even though an MOA may reference specific obligations or funding expectations, Prof Messer emphasizes it is STILL NOT a formal contract and generally not legally enforceable.',
          examHint: 'MOA is more detailed than MOU, yet STILL not a formal legally binding contract!',
        },
        {
          id: '5-3-mm-2',
          title: 'Bridge Audit Fix: Enforceability Wall',
          badge: 'CRITICAL DISTINCTION',
          packetLabel: 'Binding vs. Non-Binding',
          metric: 'Exam Decider',
          detail:
            'Never lump MOU/MOA into "Legally Binding Contracts." If an exam scenario demands court-enforceable remedies, penalties, or strict liability, eliminate MOU and MOA immediately and choose MSA, SOW, SLA, NDA, ISA, or BPA.',
          examHint: 'Binding = NDA, SLA, MSA, SOW, ISA, BPA. Non-Binding = MOU, MOA.',
        },
        {
          id: '5-3-mm-3',
          title: 'Handshake-to-Contract Lifecycle',
          badge: 'PROPER SEQUENCE',
          packetLabel: 'NDA → MOU/MOA → MSA+SOW',
          metric: 'Safe Graduation',
          detail:
            'Mature procurement teams protect early discussions with a Bilateral NDA, capture high-level strategic alignment in a non-binding MOU/MOA, and then execute legally enforceable MSA + SOW + SLA (+ ISA if networks connect) BEFORE exchanging production data or capital.',
          examHint: 'Always graduate from MOU/MOA to an MSA + SOW + SLA before sharing production systems or data.',
        },
      ],
      messerNotes: [
        {
          heading: 'MOU vs. MOA Enforceability Rules (Prof Messer 5.3)',
          bullets: [
            'MOU (Memorandum of Understanding): Initial, very informal overview of broad goals; may mention confidentiality; NOT a signed contract.',
            'MOA (Memorandum of Agreement): One step above MOU with greater operational detail; still NOT a formal contract and generally not legally enforceable.',
            'Contrast directly with enforceable contracts: MSA, SOW/Work Order, SLA, NDA, ISA, and BPA.',
          ],
        },
      ],
      examTrap:
        'CRITICAL AUDIT CORRECTION: Despite the word "Agreement" in Memorandum of Agreement (MOA), BOTH MOU and MOA are non-binding documents of intent—NOT formal legal contracts!',
      quiz: {
        question:
          'Two nonprofit healthcare research institutes want to record their broad shared goals for a potential future collaboration without creating legally enforceable contractual obligations yet. Which document is MOST appropriate?',
        options: [
          'Master Service Agreement (MSA)',
          'Memorandum of Understanding (MOU)',
          'Business Partners Agreement (BPA)',
          'Statement of Work (SOW)',
        ],
        correctIndex: 1,
        explanation:
          'A Memorandum of Understanding (MOU) is an informal, non-binding document outlining broad goals and prospective cooperation without forming a legally enforceable contract.',
      },
    },
    {
      id: '5-3-vendor-monitoring',
      title: 'Ongoing Vendor Monitoring & Secure Offboarding',
      subtitle: 'Quantitative/Qualitative Tracking · Financial & News Watch · Questionnaires · Clean Exit',
      column: 'monitoring',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'radar',
      hotspotCoords: { x: 86, y: 52 },
      summary:
        'Signing a contract is the beginning—not the end—of vendor risk management. Continuous quantitative and qualitative monitoring detects vendor financial trouble, breaches, or SLA drift early, while disciplined offboarding closes every logical, physical, and data-destruction loop.',
      videoTitle: 'Third-party Risk Assessment',
      videoUrl: 'https://www.youtube.com/watch?v=13KNjPexnEI',
      videoDuration: '11:36',
      steps: [
        {
          id: '5-3-vm-0',
          title: 'Quantitative & Qualitative Continuous Monitoring',
          badge: 'ASSIGNED VENDOR OWNER',
          packetLabel: 'SLA Metrics + Posture',
          metric: 'Tailored Per Vendor',
          detail:
            'An assigned relationship manager or security group continuously oversees each vendor using BOTH quantitative telemetry (SLA uptime %, patch turnaround, audit scores) and qualitative evaluations (security maturity, responsiveness) tailored to vendor criticality.',
          examHint: 'Ongoing vendor monitoring combines BOTH quantitative metrics and qualitative reviews.',
        },
        {
          id: '5-3-vm-1',
          title: 'Financial Health, News & Social OSINT Watch',
          badge: 'EARLY WARNING SIGNALS',
          packetLabel: 'Credit · Press · Leaks',
          metric: 'Continuous OSINT',
          detail:
            'Security teams track vendor financial stability (insolvency or sudden acquisition can gut security budgets), IT security reviews, news headlines, breach disclosures, and social media mentions to catch emerging partner trouble early.',
          examHint: 'A vendor’s financial distress is a major IT security risk indicator monitored continuously.',
        },
        {
          id: '5-3-vm-2',
          title: 'Ongoing Vendor Questionnaires (DR, Storage, Conflicts)',
          badge: 'LIVE RISK UPDATES',
          packetLabel: 'DR Plans · Encryption',
          metric: 'Feeds Risk Register',
          detail:
            'Recurring standardized questionnaires ask vendors to document their own due diligence & conflict-of-interest controls, Disaster Recovery (DR) plans proving continuity if their facility goes down, and exact technical storage/encryption methods safeguarding your data—feeding continuously back into the vendor’s risk profile.',
          examHint: 'Vendor questionnaires aren’t one-and-done—answers continuously update the vendor’s risk analysis.',
        },
        {
          id: '5-3-vm-3',
          title: 'Secure Vendor Offboarding & Data Destruction',
          badge: 'CLEAN CONTRACT EXIT',
          packetLabel: 'Revoke Access · Certify Wipe',
          metric: 'Zero Residual Access',
          detail:
            'When a vendor relationship ends, execute a formal offboarding checklist: immediately revoke VPN tunnels, SSO/API tokens, service accounts, and physical facility badges; retrieve company property; and verify data return or obtain a signed Certificate of Data Destruction.',
          examHint: 'Offboarding a vendor requires revoking BOTH logical & physical access AND verifying data return/destruction.',
        },
      ],
      messerNotes: [
        {
          heading: 'Continuous Vendor Oversight & Offboarding (Prof Messer 5.3)',
          bullets: [
            'Combine Quantitative and Qualitative ongoing monitoring tailored to each vendor under an assigned owner/group.',
            'Monitor financial health, routine IT security/compliance certifications, news articles, and social media posts.',
            'Send ongoing Vendor Questionnaires verifying their due diligence, conflict prevention, DR plans, and technical data storage protections.',
            'Secure Offboarding: Revoke logical access (VPN/API/accounts) & physical badges, recover assets, and confirm complete data return or certified destruction.',
          ],
        },
      ],
      examTrap:
        'Vendor risk management does NOT stop once the MSA is signed! Expect SY0-701 questions testing financial health checks, news/social media monitoring, recurring questionnaires, and certified data destruction at offboarding.',
      quiz: {
        question:
          'A critical cloud payroll vendor notifies your organization that it will not renew its contract in 60 days. Alongside revoking VPN tunnels, API keys, and physical badges at termination, what MUST security verify to complete clean vendor offboarding?',
        options: [
          'Signing a new Memorandum of Understanding (MOU)',
          'Returning or obtaining certified destruction of all corporate and employee data held by the vendor',
          'Converting the vendor’s SOW into a Unilateral NDA',
          'Raising the vendor’s Risk Appetite Posture to Expansionary',
        ],
        correctIndex: 1,
        explanation:
          'Clean vendor offboarding requires revoking all logical and physical access AND ensuring all sensitive corporate data stored by the vendor is securely returned or verifiably destroyed.',
      },
    },
  ],
};

import { ObjectiveModule } from '../../types';

export const OBJ_4_8: ObjectiveModule = {
  code: '4.8',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.8: INCIDENT RESPONSE ACTIVITIES',
  subtitle: 'NIST SP 800-61 6-Phase Ring, Proactive Planning, RFC 3227 Volatility & e-Discovery vs. Forensics',
  baseImagePath: '/images/4.8-Incident-Response-Activities.jpg',
  examFocus:
    'Master NIST SP 800-61 Rev 2 (NOT NIST CSF!), proactive planning (Tabletops, Simulations on test systems, Phishing Sims, Threat Hunting), Incident Go Bag & Sandbox Evasion, RFC 3227 Order of Volatility (CPU -> RAM -> Disk -> Tape) + Live Acquisition/Faraday Bags, and e-Discovery (Collect Only, NO Analysis!) vs. Forensics.',
  auditCorrections: [
    {
      id: '4.8-c1',
      severity: 'critical',
      title: 'CRITICAL CORRECTION: NIST SP 800-61 (NOT NIST Cybersecurity Framework!)',
      detail:
        'The static infographic mislabels the 6-phase lifecycle as "NIST Cybersecurity Framework / incident response". The authoritative CompTIA SY0-701 standard for incident handling is NIST SP 800-61 Rev 2 (Computer Security Incident Handling Guide).',
    },
    {
      id: '4.8-c2',
      severity: 'missing',
      title: 'Added Entire Missing Messer Lesson: Incident Planning & Threat Hunting',
      detail:
        'Added Tabletop Exercises, Simulated Attacks (strictly on test systems), Phishing Simulations, checking for multiple Root Causes, and Proactive Threat Hunting (hunting CVEs/patches/firewall rules before exploitation).',
    },
    {
      id: '4.8-c3',
      severity: 'missing',
      title: 'Added Incident Go Bag, Sandbox Evasion, Live Acquisition, Mobile Faraday Bag & e-Discovery',
      detail:
        'Added Go Bag inventory, VM Sandbox Evasion, Live Acquisition for Full-Disk Encryption, Mobile Faraday Bag remote-wipe defense, 4-Part Forensic Report, and the vital SY0-701 rule that e-Discovery collects/produces data WITHOUT performing analysis.',
    },
  ],
  concepts: [
    {
      id: '48-nist-ir-lifecycle',
      title: 'NIST SP 800-61 6-Phase Lifecycle, Go Bag & Sandboxing',
      subtitle: 'Preparation -> Detection/Analysis -> Containment -> Eradication -> Recovery -> Lessons Learned',
      column: 'NIST SP 800-61 Ring',
      color: 'blue',
      schemaType: 'timeline',
      visualIcon: 'clipboard',
      isExamTrap: true,
      hotspotCoords: { x: 50, y: 31 },
      summary:
        'CompTIA SY0-701 follows NIST SP 800-61 Rev 2 (Computer Security Incident Handling Guide)—not NIST CSF! Effective responders prepare a physical Incident Go Bag, beware malware Sandbox Evasion during analysis, reimage from original media, and hold Lessons Learned ASAP.',
      videoTitle: 'Incident Response',
      videoUrl: 'https://www.youtube.com/watch?v=X2UiMLxRdhE',
      videoDuration: '9:14',
      steps: [
        {
          id: '48-ir-1',
          title: 'Phase 1: Preparation & The Incident Go Bag',
          badge: 'PREPARATION',
          packetLabel: 'GO-BAG READY',
          metric: 'NIST SP 800-61',
          detail:
            'Build IR policies, playbooks, call trees, and stock a ready Incident Go Bag: forensic laptops, clean removable media, camera/video recorder, printed contact lists, network diagrams, system baselines, critical file hashes, and known-good OS installation images.',
          examHint: 'Go Bag includes physical tools + offline baselines, hashes, diagrams, and clean OS images for network-down emergencies.',
        },
        {
          id: '48-ir-2',
          title: 'Phase 2: Detection, Analysis & Sandbox Evasion',
          badge: 'DETECT + ANALYZE',
          packetLabel: 'SANDBOX-VM',
          metric: 'Check Evasion',
          detail:
            'Correlate alerts and triage scope to confirm a true incident. Detonate suspicious binaries inside an isolated Sandbox VM—but watch for Sandbox Evasion where advanced malware detects virtualization artifacts and goes dormant or self-deletes.',
          examHint: 'If a suspicious sample suddenly stays benign or deletes itself in a VM, suspect Sandbox Evasion!',
        },
        {
          id: '48-ir-3',
          title: 'Phases 3–5: Containment, Eradication & Recovery',
          badge: 'CONTAIN -> RECOVER',
          packetLabel: 'ISOLATE + WIPE',
          metric: 'Clean Media',
          detail:
            'Containment stops spread (short-term VLAN quarantine, long-term segmentation). Eradication removes malware, closes ALL root causes (often multiple!), and patches flaws. Recovery reimages infected hosts from original known-good OS media, restores verified backups, and heightens monitoring.',
          examHint: 'Always reimage compromised hosts from original OS media—never trust an "antivirus-cleaned" compromised OS.',
        },
        {
          id: '48-ir-4',
          title: 'Phase 6: Post-Incident / Lessons Learned (ASAP)',
          badge: 'LESSONS LEARNED',
          packetLabel: 'POST-MORTEM',
          metric: 'Hold ASAP',
          detail:
            'Convene the Lessons Learned post-incident review as soon as possible after recovery while memories and timelines are fresh. Document what worked, update playbooks, patch detection blind spots, and feed improvements back into Preparation.',
          examHint: 'Hold the Lessons Learned meeting ASAP while facts are fresh—waiting weeks degrades accuracy.',
        },
      ],
      messerNotes: [
        {
          heading: 'NIST SP 800-61 Rev 2 (4 Grouped Stages / 6 Operational Steps)',
          bullets: [
            'CRITICAL: The incident handling framework is NIST SP 800-61 (NOT the NIST Cybersecurity Framework / CSF).',
            '4 NIST SP 800-61 grouped phases: (1) Preparation, (2) Detection & Analysis, (3) Containment, Eradication & Recovery, (4) Post-Incident Activity (Lessons Learned).',
            'Incident Go Bag: forensic laptops, clean removable media, camera/video, contact lists, network diagrams, baselines, critical file hashes, known-good OS images.',
            'Sandboxing isolates suspect files for behavioral analysis, but malware may use Sandbox Evasion to detect a VM and self-delete.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never pick "NIST Cybersecurity Framework (CSF)" when asked which NIST publication governs the Incident Response lifecycle—the SY0-701 answer is NIST SP 800-61!',
      quiz: {
        question:
          'During incident analysis, a responder detonates a captured binary inside a virtualized sandbox, but the binary inspects virtual hardware drivers and immediately deletes itself without contacting any C2 server. What attacker technique did the responder just encounter?',
        options: [
          'Sandbox evasion',
          'Live acquisition',
          'Tabletop simulation drift',
          'e-Discovery format conversion',
        ],
        correctIndex: 0,
        explanation:
          'Sandbox evasion occurs when malware detects that it is running inside a virtual machine or analysis sandbox and alters its behavior—going dormant or self-deleting to hide its payload.',
      },
    },
    {
      id: '48-incident-planning',
      title: 'Incident Planning: Tabletops, Simulations & Proactive Threat Hunting',
      subtitle: 'Discussion Walkthroughs, Test-System Drills, Phishing Sims & Pre-Breach Threat Hunting',
      column: 'Proactive Readiness',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'radar',
      isMissingFromBase: true,
      hotspotCoords: { x: 18, y: 31 },
      summary:
        'Missing entirely from the static infographic, Prof Messer’s Incident Planning lesson explains how teams stress-test readiness BEFORE a breach using Tabletop Exercises, Simulations on test systems, Phishing Simulations, Root Cause Analysis, and Threat Hunting.',
      videoTitle: 'Incident Planning',
      videoUrl: 'https://www.youtube.com/watch?v=CYFe16lCRMk',
      videoDuration: '6:50',
      steps: [
        {
          id: '48-ip-1',
          title: 'Tabletop Exercises (Low-Cost Walkthrough)',
          badge: 'TABLETOP',
          packetLabel: 'DISCUSSION',
          metric: 'Zero Disruption',
          detail:
            'Key stakeholders (IT, SOC, Legal, PR, Executive Leadership) gather around a conference table to talk step-by-step through a simulated breach scenario—validating roles, escalation trees, and policy gaps with zero production impact.',
          examHint: 'Low cost + discussion-based + zero operational disruption = Tabletop Exercise.',
        },
        {
          id: '48-ip-2',
          title: 'Simulations / Simulated Attacks (Test Systems Only!)',
          badge: 'SIMULATION',
          packetLabel: 'TEST-LAB ONLY',
          metric: 'Hands-On Drill',
          detail:
            'Realistic operational drills testing live response—such as calling the help desk to attempt a social-engineered password reset or executing a mock data exfiltration. Rule: run technical attack simulations on TEST systems (never risk crashing production) and follow up with post-exercise reviews.',
          examHint: 'Always execute technical simulations on dedicated test systems to avoid accidental production outages.',
        },
        {
          id: '48-ip-3',
          title: 'Phishing Simulations (Users + Email Filters)',
          badge: 'PHISH SIM',
          packetLabel: 'DUAL-TEST',
          metric: 'Clicks + Filters',
          detail:
            'Authorized fake phishing campaigns measure two distinct layers simultaneously: (1) which employees click links or enter credentials (triggering targeted retraining) and (2) whether email security gateways detect and quarantine the spoofed lure.',
          examHint: 'Phishing simulations test BOTH user awareness AND email security filter efficacy.',
        },
        {
          id: '48-ip-4',
          title: 'Proactive Threat Hunting & Multiple Root Causes',
          badge: 'THREAT HUNT',
          packetLabel: 'PRE-BREACH',
          metric: 'Hunt Before Alert',
          detail:
            'Threat Hunting proactively searches the environment before an alert ever fires—auditing new CVEs, checking unpatched hosts, hunting rogue firewall rules, and spotting subtle persistence. During Root Cause Analysis, always verify whether MULTIPLE root causes enabled the incident.',
          examHint: 'Threat Hunting = proactive hypothesis-driven search before an alarm sounds; incidents frequently have multiple root causes.',
        },
      ],
      messerNotes: [
        {
          heading: 'Testing & Proactive Defense (Messer 4.8)',
          bullets: [
            'Tabletop Exercise: low-cost verbal walkthrough of incident playbooks with technical and non-technical stakeholders.',
            'Simulations: hands-on mock attacks (help desk social engineering, simulated exfiltration)—always run on test systems and conduct post-exercise reviews.',
            'Phishing Simulations: track click rates AND test email gateway filters.',
            'Threat Hunting: proactively review CVEs, patch state, and firewall configs to uncover threats prior to exploitation.',
            'Root Cause Analysis: dig past the first finding—major breaches often stem from multiple root causes.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never run disruptive simulated attacks directly on live production systems—Prof Messer explicitly stresses running simulations on test systems and checking for MULTIPLE root causes during post-incident analysis.',
      quiz: {
        question:
          'A CISO wants to validate whether Legal, Public Relations, and the SOC understand their escalation responsibilities during a ransomware outage—without risking any downtime or budget for lab hardware. Which exercise should the CISO run first?',
        options: [
          'A live production red-team exploit against the billing database',
          'A Tabletop Exercise walkthrough',
          'Hardware write-blocking and bit-level drive imaging',
          'Full-disk live RAM acquisition',
        ],
        correctIndex: 1,
        explanation:
          'Tabletop Exercises are low-cost, discussion-based walkthroughs that bring together technical and business teams (IT, SOC, Legal, PR) to uncover communication and policy gaps with zero operational disruption.',
      },
    },
    {
      id: '48-order-of-volatility',
      title: 'RFC 3227 Order of Volatility, Live Acquisition & Faraday Defense',
      subtitle: 'Capture Most Volatile First (CPU -> RAM -> Network -> Disk -> Tape) & Protect FDE / Mobile',
      column: 'Order of Volatility',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'cpu',
      isExamTrap: true,
      hotspotCoords: { x: 26, y: 66 },
      summary:
        'RFC 3227 defines the Order of Volatility: always collect the most fleeting evidence first (CPU registers/cache -> RAM -> network state -> disk -> archival tape). Know when Live Acquisition is mandatory (Full-Disk Encryption) and how Faraday bags stop mobile remote wipe.',
      videoTitle: 'Digital Forensics',
      videoUrl: 'https://www.youtube.com/watch?v=UtDWApdO8Zk',
      videoDuration: '9:54',
      steps: [
        {
          id: '48-ov-1',
          title: 'Tiers 1–2: CPU Registers, Cache & System RAM',
          badge: 'CAPTURE 1ST',
          packetLabel: 'NS -> SEC LOSS',
          metric: 'Highest Volatility',
          detail:
            'CPU registers, L1/L2 cache, and System RAM vanish instantly upon power loss. RAM holds priceless volatile artifacts: running process lists, memory-only fileless malware, active encryption keys, and unencrypted passwords.',
          examHint: 'Never unplug a running compromised server before acquiring RAM—you destroy the most volatile evidence!',
        },
        {
          id: '48-ov-2',
          title: 'Tier 3: Live Network State & Routing/ARP Tables',
          badge: 'NETWORK STATE',
          packetLabel: 'SOCKETS + ARP',
          metric: 'Runtime State',
          detail:
            'Capture live network connections (`netstat`), active routing tables, ARP neighbor caches, logged-in users, and kernel state tables before disconnecting or rebooting the host.',
          examHint: 'Network state sits between RAM and local disk storage in RFC 3227.',
        },
        {
          id: '48-ov-3',
          title: 'Tiers 4–5: Local Disk, Non-Obvious Artifacts & Archival Tape',
          badge: 'PERSISTENT',
          packetLabel: 'DISK -> TAPE',
          metric: 'Least Volatile',
          detail:
            'Local HDD/SSD storage persists across reboots—inspect non-obvious forensic artifacts like the Recycle Bin, temp files, browser bookmarks, and VM snapshots. Finally, collect remote logs and offsite archival backups/optical tapes (least volatile).',
          examHint: 'Memorize top-to-bottom RFC 3227 order: CPU/Cache -> RAM -> Network State -> Local Disk -> Archival Backups/Tape.',
        },
        {
          id: '48-ov-4',
          title: 'Live Acquisition (FDE) & Mobile Faraday Bag Protection',
          badge: 'LIVE + FARADAY',
          packetLabel: 'RF-SHIELD',
          metric: 'Stop Remote Wipe',
          detail:
            'If a running laptop uses Full-Disk Encryption (FDE), powering it off locks the drive behind pre-boot encryption—perform a LIVE acquisition while decrypted! For seized mobile phones, place them in a Faraday bag (or enable Airplane Mode) immediately to block cellular/Wi-Fi remote-wipe commands.',
          examHint: 'Running FDE laptop = Live Acquisition; Seized smartphone = Faraday bag to block MDM/cloud remote wipe!',
        },
      ],
      messerNotes: [
        {
          heading: 'RFC 3227 Guidelines for Evidence Collection & Archiving',
          bullets: [
            'Order of Volatility (capture first -> last): (1) CPU Registers & Cache -> (2) RAM / System Memory -> (3) Network State (connections, ARP, routing) -> (4) Local Disk / Temp / VM Snapshots -> (5) Archival Backups / Offsite Tape.',
            'Live Acquisition preserves volatile RAM AND accesses decrypted storage on Full-Disk Encrypted (FDE) systems that would lock on shutdown.',
            'Mobile devices face remote-wipe risks over cellular/Wi-Fi—isolate immediately inside an RF-blocking Faraday bag.',
            'Don’t miss non-obvious forensic data: Recycle Bin, temporary files, browser bookmarks, and hypervisor VM snapshots.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Pulling the power plug on a live compromised laptop with BitLocker/FileVault Full-Disk Encryption destroys RAM AND locks out disk forensics! Always perform Live Acquisition first, and isolate mobile devices in a Faraday bag to block remote wipe.',
      quiz: {
        question:
          'An investigator enters a suspect’s office and finds a running corporate laptop protected with Full-Disk Encryption alongside an unlocked corporate smartphone. What are the two highest-priority preservation actions?',
        options: [
          'Immediately pull the laptop battery and leave the phone connected to Wi-Fi for remote sync',
          'Perform live acquisition on the running laptop (capturing RAM & decrypted data) and place the smartphone in a Faraday bag to block remote wipe',
          'Run antivirus on the original laptop drive and export only archival tape backups',
          'Ask the help desk to wipe the phone and reimage the laptop before logging hashes',
        ],
        correctIndex: 1,
        explanation:
          'Powering off a live FDE laptop destroys volatile RAM and re-locks the encrypted disk, so live acquisition is required. Placing the phone in a Faraday bag blocks RF signals that could trigger a remote wipe.',
      },
    },
    {
      id: '48-forensics-preservation',
      title: 'Digital Forensics Preservation, Hashing & 4-Part Forensic Report',
      subtitle: 'Write-Blockers, Bit-Level Imaging, Cryptographic Hashing, Chain of Custody & Reporting',
      column: 'Digital Forensics',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'filecheck',
      hotspotCoords: { x: 74, y: 66 },
      summary:
        'Digital Forensics follows three disciplined stages—Acquisition, Analysis, and Reporting—relying on write-blockers, bit-level clones, SHA-256 hashing, unbroken Chain of Custody, and Prof Messer’s 4-Part Forensic Report.',
      videoTitle: 'Digital Forensics',
      videoUrl: 'https://www.youtube.com/watch?v=UtDWApdO8Zk',
      videoDuration: '9:54',
      steps: [
        {
          id: '48-fp-1',
          title: 'Hardware/Software Write-Blocker & Bit-Level Clone',
          badge: 'ACQUISITION',
          packetLabel: 'READ-ONLY dd',
          metric: 'Analyze Copies Only',
          detail:
            'NEVER examine original evidence directly! Connect the suspect drive through a hardware (or software) write-blocker so the forensic workstation cannot modify timestamps or metadata, then capture an exact bit-stream image (`dd`, FTK Imager) including unallocated slack space.',
          examHint: 'A simple file copy misses deleted files in unallocated space and alters timestamps—always take a bit-level image through a write-blocker.',
        },
        {
          id: '48-fp-2',
          title: 'Cryptographic Hashing (SHA-256 / MD5 Verification)',
          badge: 'INTEGRITY',
          packetLabel: 'SHA-256 MATCH',
          metric: '0-Bit Drift',
          detail:
            'Compute a cryptographic hash (e.g., SHA-256) of the original drive and of the forensic image copy. Matching digests mathematically prove to a court that the copy is an unaltered bit-for-bit duplicate.',
          examHint: 'Matching hashes before and after imaging prove evidence integrity.',
        },
        {
          id: '48-fp-3',
          title: 'Unbroken Chain of Custody',
          badge: 'CUSTODY LOG',
          packetLabel: 'SIGN + TIME',
          metric: 'Every Handoff',
          detail:
            'Maintain a signed, timestamped Chain of Custody log tracking every individual who collected, handled, transported, analyzed, or locked evidence in a secure evidence locker. Any undocumented gap can render evidence inadmissible.',
          examHint: 'Chain of Custody proves WHO had the evidence, WHEN, WHERE, and WHY at every moment.',
        },
        {
          id: '48-fp-4',
          title: 'The 4-Part Forensic Report',
          badge: 'REPORTING',
          packetLabel: '4 SECTIONS',
          metric: 'Court-Ready',
          detail:
            'Prof Messer highlights four mandatory sections in a formal Forensic Report: (1) Executive Summary, (2) Acquisition Steps (tools, hashes, write-blocker), (3) Detailed Analysis (findings, recovered artifacts, timelines), and (4) Objective Conclusion.',
          examHint: 'Memorize the 4 Forensic Report sections: Summary -> Acquisition Steps -> Analysis -> Conclusion.',
        },
      ],
      messerNotes: [
        {
          heading: '3 Forensics Phases & Evidence Controls',
          bullets: [
            '3 Forensics Phases: Acquisition -> Analysis -> Reporting.',
            'Always analyze forensic COPIES—protect originals with hardware/software write-blockers and bit-level imaging (`dd`).',
            'Cryptographic hashing (SHA-256 / MD5) validates bit-for-bit integrity; Chain of Custody tracks every custodian, timestamp, and signature.',
            '4-Part Forensic Report: (1) Summary, (2) Acquisition Steps, (3) Analysis, (4) Conclusion.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: File-level copy (`cp` / drag-and-drop) is NOT forensic acquisition—it alters metadata timestamps and skips deleted/unallocated sectors. Always use a write-blocker + bit-level imaging + hash verification!',
      quiz: {
        question:
          'Before analyzing a seized server hard drive from an insider theft case, a forensic analyst connects it through a hardware write-blocker, creates a bit-level image, and generates SHA-256 hashes of both drives. What is the primary purpose of comparing the two SHA-256 hashes?',
        options: [
          'To encrypt the suspect drive against remote wipe',
          'To mathematically prove the forensic image is an exact, unaltered copy of the original evidence',
          'To speed up e-Discovery email format conversion',
          'To replace the need for a signed Chain of Custody log',
        ],
        correctIndex: 1,
        explanation:
          'Comparing the cryptographic hash (SHA-256) of the original media against the forensic clone proves bit-for-bit integrity and shows no tampering occurred during acquisition.',
      },
    },
    {
      id: '48-ediscovery-legal-hold',
      title: 'e-Discovery (Collect Only — NO Analysis!) vs. Forensics & Legal Hold',
      subtitle: 'Litigation Legal Hold, Data Custodian, ESI Repository & Crucial SY0-701 Exam Split',
      column: 'Legal Hold & e-Discovery',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'shield',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 68, y: 74 },
      summary:
        'One of the sharpest SY0-701 exam distinctions in Domain 4: Legal Hold suspends destruction of Electronically Stored Information (ESI), e-Discovery strictly collects, converts, and produces ESI with ZERO analysis, and Digital Forensics performs deep technical analysis & recovery.',
      videoTitle: 'Digital Forensics',
      videoUrl: 'https://www.youtube.com/watch?v=UtDWApdO8Zk',
      videoDuration: '9:54',
      steps: [
        {
          id: '48-ed-1',
          title: 'Legal Hold (Litigation Preservation Order)',
          badge: 'LEGAL HOLD',
          packetLabel: 'FREEZE-DEL',
          metric: 'Suspend Purge',
          detail:
            'When litigation or regulatory investigation is anticipated, Legal Counsel issues a Legal Hold instructing IT and the Data Custodian to suspend routine email purges, log rotation, and drive wiping so relevant ESI is preserved intact.',
          examHint: 'Legal Hold freezes normal retention/deletion schedules immediately.',
        },
        {
          id: '48-ed-2',
          title: 'e-Discovery: Collect, Convert & Produce ONLY',
          badge: 'NO ANALYSIS!',
          packetLabel: 'ESI-COLLECT',
          metric: 'CRITICAL SPLIT',
          detail:
            'Electronic Discovery (e-Discovery) identifies, collects, converts formats (e.g., PST/PDF for legal review tools), and packages Electronically Stored Information (ESI) into an ESI repository for attorneys. CRITICAL: e-Discovery performs NO forensic analysis or undeletion!',
          examHint: 'e-Discovery = Collect, Prepare & Produce ONLY (NO analysis!).',
        },
        {
          id: '48-ed-3',
          title: 'Digital Forensics: Deep Analysis & Undeletion',
          badge: 'FORENSICS',
          packetLabel: 'ANALYZE-COPY',
          metric: 'Deep Recovery',
          detail:
            'When technical attribution, malware reverse engineering, deleted-file carving, or timeline reconstruction is required, e-Discovery hands verified forensic images off to Digital Forensics specialists who analyze copies and produce the 4-Part Forensic Report.',
          examHint: 'Analyzing artifacts, carving deleted files, and attributing attacker actions = Digital Forensics, NOT e-Discovery.',
        },
        {
          id: '48-ed-4',
          title: 'Data Custodian & Court Admissibility',
          badge: 'ADMISSIBLE',
          packetLabel: 'CUSTODIAN',
          metric: 'Defensible ESI',
          detail:
            'The Data Custodian executes the legal hold technically, preserves metadata during format conversion, and logs every handoff in the Chain of Custody—ensuring both e-Discovery productions and forensic reports withstand legal scrutiny.',
          examHint: 'Data Custodian implements the technical preservation controls ordered by Legal/Data Owner.',
        },
      ],
      messerNotes: [
        {
          heading: 'e-Discovery vs. Digital Forensics (High-Yield SY0-701 Distinction)',
          bullets: [
            'Legal Hold: legal notice suspending routine deletion/destruction of Electronically Stored Information (ESI); executed by the Data Custodian.',
            'e-Discovery: collects, prepares, performs format conversion, and produces ESI into an ESI repository for legal teams—explicitly does NOT perform forensic analysis!',
            'Digital Forensics: takes verified copies and performs technical analysis, file undeletion, timeline correlation, and formal reporting.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a question asks which process collects and produces ESI for attorneys WITHOUT conducting technical investigation or undeletion, the answer is e-Discovery! If it asks for artifact analysis and recovering deleted files, choose Digital Forensics.',
      quiz: {
        question:
          'Following a Legal Hold notice in a civil lawsuit, a specialist gathers employee mailboxes and drive images, converts attachments into a standard review format, and delivers them to an ESI repository without inspecting deleted sectors or analyzing malware. Which process is being performed?',
        options: [
          'Proactive Threat Hunting',
          'e-Discovery (Electronic Discovery)',
          'Live RAM malware reverse engineering',
          'NIST SP 800-61 Eradication',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer stresses that e-Discovery strictly collects, prepares, converts formats, and produces Electronically Stored Information (ESI) for legal proceedings—it does NOT perform forensic analysis.',
      },
    },
  ],
};

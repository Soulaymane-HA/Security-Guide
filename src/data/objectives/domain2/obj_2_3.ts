import { ObjectiveModule } from '../../types';

export const OBJ_2_3: ObjectiveModule = {
  code: '2.3',
  domainNumber: 2,
  domainTitle: 'THREATS, VULNERABILITIES & MITIGATIONS',
  domainWeight: '22%',
  title: 'OBJECTIVE 2.3: TYPES OF VULNERABILITIES',
  subtitle: 'Memory/DLL Injection, Code & Web Flaws, Cloud/Non-Cloud Misconfigs, Supply Chain & EOL/EOSL',
  baseImagePath: '/images/2.3-Types-of-Vulnerabilities.jpg',
  examFocus:
    'Distinguish Memory/DLL Injection (replacing Weak Crypto in 2.3!), Buffer Overflows & TOCTOU Race Conditions, SQLi/XSS/RCE/Directory Traversal, Cloud vs. Non-Cloud Misconfigurations, the 3 Supply Chain pillars, and EOL vs. EOSL lifecycles.',
  auditCorrections: [
    {
      id: '2.3-c1',
      severity: 'critical',
      title: 'Scope Fix: Replaced Weak Cryptography with Memory & DLL Injection',
      detail:
        'Weak Cryptography is not a Professor Messer 2.3 topic, whereas the entire Memory Injections video (Memory Injection + Windows DLL Injection) was missing from the base diagram.',
    },
    {
      id: '2.3-c2',
      severity: 'critical',
      title: 'Exam Trap: End-of-Life (EOL) vs. End-of-Service-Life (EOSL)',
      detail:
        'EOL means the vendor stopped selling the product but still issues security patches; EOSL means zero patches or support—requiring immediate replacement or compensating firewall/IPS isolation.',
    },
    {
      id: '2.3-c3',
      severity: 'missing',
      title: 'Broadened Misconfigurations, Cloud Code Flaws & 3 Supply Chain Pillars',
      detail:
        'Added non-cloud misconfigs (root/sudo, cleartext Telnet/FTP, Mirai defaults, firewall errors), Log4j RCE, Directory Traversal, 76% missing cloud console MFA, and Target/Cisco/SolarWinds.',
    },
  ],
  concepts: [
    {
      id: '2.3-memory-dll-injection',
      title: 'Memory & DLL Injection',
      subtitle: 'CRITICAL REPLACEMENT FOR WEAK CRYPTO · Running Inside Trusted Process RAM',
      column: 'app-memory',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'cpu',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 66, y: 78 },
      summary:
        'Memory injection places unauthorized code directly into the RAM address space of a legitimate running process—and Windows DLL injection loads unapproved dynamic libraries—to evade disk AV and inherit privileges.',
      videoTitle: 'Memory Injections',
      videoUrl: 'https://www.youtube.com/watch?v=kBcTczu8FsM',
      videoDuration: '2:39',
      steps: [
        {
          id: 'md-fix',
          title: 'Objective 2.3 Scope Fix (Replaces Weak Crypto)',
          badge: 'AUDIT CORRECTION',
          packetLabel: '2.3 MEMORY LAYER',
          metric: 'Missing Messer Video',
          detail:
            'The base infographic included Weak Cryptography instead of Professor Messer’s dedicated Memory Injections lesson. On SY0-701 Objective 2.3, know both Memory Injection and DLL Injection.',
          examHint: 'Weak Cryptography belongs in crypto/protocol objectives—Memory Injection belongs right here in 2.3.',
        },
        {
          id: 'md-mem',
          title: 'Process Memory Injection Mechanics',
          badge: 'RAM ADDRESS SPACE',
          packetLabel: 'TRUSTED PID',
          metric: 'No Separate Binary',
          detail:
            'Rather than launching a suspicious new executable, code is placed into the live memory space of an already-trusted running application so it blends into normal process activity.',
          examHint: 'Running inside an existing process hides from basic process-list and disk-only checks.',
        },
        {
          id: 'md-dll',
          title: 'Windows DLL Injection',
          badge: 'SHARED LIBRARY',
          packetLabel: 'DYNAMIC LINK LIB',
          metric: 'OS API Abuse',
          detail:
            'In Windows environments, Dynamic-Link Libraries (.dll) provide shared functions. DLL injection forces a legitimate application to load an unapproved library into its active memory.',
          examHint: 'Look for keywords "Windows shared library loaded into another process" → DLL Injection.',
        },
        {
          id: 'md-priv',
          title: 'Privilege Inheritance & Behavioral Detection',
          badge: 'ELEVATED ACCESS',
          packetLabel: 'EDR + INTEGRITY',
          metric: 'Behavioral Defense',
          detail:
            'Injected code inherits the security permissions of its host process (potentially system/admin level). Detect and block via EDR behavioral monitoring, least privilege, and signed library enforcement.',
          examHint: 'EDR behavioral inspection catches cross-process memory writes that signature AV misses.',
        },
      ],
      messerNotes: [
        {
          heading: 'Memory & DLL Injection Essentials',
          bullets: [
            'Memory Injection inserts code into a running process’s memory space to evade AV and inherit privileges.',
            'DLL Injection specifically targets Windows Dynamic-Link Libraries loaded by legitimate apps.',
            'Defend with EDR behavioral detection, code signing, OS patching, and least privilege.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Distinguish Buffer Overflow (overwriting adjacent memory by sending too much data) from Memory/DLL Injection (deliberately loading code or a library into another legitimate process’s address space).',
      quiz: {
        question:
          'An endpoint sensor flags a legitimate Windows backup utility unexpectedly loading an unsigned Dynamic-Link Library into its active RAM space to inherit SYSTEM privileges. Which vulnerability/technique is this?',
        options: [
          'Time-of-Check to Time-of-Use (TOCTOU) race condition',
          'DLL / Memory Injection',
          'Stored Cross-Site Scripting (XSS)',
          'Weak symmetric cryptography',
        ],
        correctIndex: 1,
        explanation:
          'Forcing a legitimate Windows process to load an unauthorized DLL into its memory space to evade detection and inherit privileges is DLL Injection.',
      },
    },
    {
      id: '2.3-buffer-race-conditions',
      title: 'Buffer Overflows & TOCTOU Race Conditions',
      subtitle: 'Memory Boundary Errors, Bounds Checking & Timing Windows (Mars Rover / Tesla)',
      column: 'app-memory',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'bug',
      hotspotCoords: { x: 75, y: 29 },
      summary:
        'Buffer overflows spill excess data into adjacent memory registers when bounds checking is absent, while TOCTOU race conditions exploit split-second timing gaps between verification and execution.',
      videoTitle: 'Race Conditions',
      videoUrl: 'https://www.youtube.com/watch?v=MKptc1lPSw8',
      videoDuration: '4:58',
      steps: [
        {
          id: 'br-overflow',
          title: 'Buffer Overflow Memory Spill',
          badge: 'MEMORY SAFETY',
          packetLabel: 'OVERFLOW WRITE',
          metric: 'Crash or Code Exec',
          detail:
            'When an application writes more bytes into a fixed-size memory buffer than it was allocated to hold, adjacent memory regions are overwritten—causing instability or unauthorized execution.',
          examHint: 'Keywords: fixed memory allocation, overwriting adjacent memory, out-of-bounds write.',
        },
        {
          id: 'br-bounds',
          title: 'Bounds Checking & Safe Memory Coding',
          badge: 'CODE FIX',
          packetLabel: 'LENGTH VALIDATION',
          metric: 'Developer Control',
          detail:
            'Developers prevent buffer overflows through strict bounds checking (verifying input length before copying), memory-safe functions, and OS protections like DEP and ASLR.',
          examHint: 'Bounds checking is the primary developer fix for buffer overflows.',
        },
        {
          id: 'br-toctou',
          title: 'TOCTOU Race Conditions',
          badge: 'TIMING FLAW',
          packetLabel: 'CHECK → GAP → USE',
          metric: 'Async Collision',
          detail:
            'A Time-of-Check to Time-of-Use (TOCTOU) race condition occurs when a resource or permission changes during the tiny window between security verification and actual operation.',
          examHint: 'Spell out TOCTOU: Time-Of-Check to Time-Of-Use—always about timing/ordering.',
        },
        {
          id: 'br-cases',
          title: 'Real-World Cases (Mars Rover & Tesla)',
          badge: 'EXAM ANCHORS',
          packetLabel: 'SPIRIT / PWN2OWN',
          metric: 'Locking & Atomicity',
          detail:
            'Professor Messer cites both the 2004 Mars Rover Spirit reboot loop and a 2023 Tesla Pwn2Own infotainment exploit as race-condition examples. Mitigate via atomic operations and mutex locking.',
          examHint: 'Two threads racing for the same variable/file without locking = Race Condition.',
        },
      ],
      messerNotes: [
        {
          heading: 'Buffer Overflow vs. Race Condition',
          bullets: [
            'Buffer Overflow = memory boundary bug; mitigated by bounds checking and memory-safe APIs.',
            'Race Condition (TOCTOU) = timing/concurrency flaw between Check and Use steps.',
            'Messer examples: 2004 Mars Rover Spirit (system crash) & 2023 Tesla Pwn2Own contest.',
          ],
        },
      ],
      examTrap:
        'If a question describes an app checking file permissions, pausing briefly, and then opening a swapped file before the action completes, the answer is TOCTOU Race Condition—not Buffer Overflow.',
      quiz: {
        question:
          'A multi-threaded banking microservice verifies an account balance, then deducts funds 20 milliseconds later without locking the record, allowing two simultaneous withdrawals to overdraw the balance. What vulnerability is this?',
        options: [
          'Buffer overflow',
          'Time-of-Check to Time-of-Use (TOCTOU) race condition',
          'Reflected Cross-Site Scripting',
          'SQL injection',
        ],
        correctIndex: 1,
        explanation:
          'Exploiting the timing window between checking a condition (balance check) and using the resource (withdrawal) is a classic TOCTOU race condition.',
      },
    },
    {
      id: '2.3-web-app-cloud-code',
      title: 'SQLi, Reflected vs. Stored XSS, RCE & Directory Traversal',
      subtitle: 'Input Validation Failures, Persistent Scripts, Log4j Cloud RCE & Path Escapes',
      column: 'app-web',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'terminal',
      hotspotCoords: { x: 38, y: 29 },
      summary:
        'Unvalidated user input sits at the root of web and cloud application flaws—letting attackers manipulate backend SQL databases, inject persistent browser scripts, traverse server folders, or execute remote code.',
      videoTitle: 'Cross-site Scripting',
      videoUrl: 'https://www.youtube.com/watch?v=PKgw0CLZIhE',
      videoDuration: '8:34',
      steps: [
        {
          id: 'wa-sqli',
          title: 'SQL & Broader Code Injection',
          badge: 'DATABASE LAYER',
          packetLabel: 'UNTRUSTED QUERY',
          metric: 'Parameterized Fix',
          detail:
            'SQL Injection (and broader HTML/XML code injection) happens when untrusted form input alters query logic directly. Prevent with strict input validation and parameterized queries.',
          examHint: 'SQLi targets the backend database; parameterized queries separate code from data.',
        },
        {
          id: 'wa-xss',
          title: 'Non-Persistent (Reflected) vs. Persistent (Stored) XSS',
          badge: 'BROWSER LAYER',
          packetLabel: 'VICTIM BROWSER',
          metric: 'Reflected vs. Stored',
          detail:
            'Reflected (non-persistent) XSS bounces script off a single crafted link, whereas Stored (persistent) XSS saves the script inside a site database (such as a forum post) so every visitor executes it.',
          examHint: 'XSS executes in the VICTIM’S browser—not on the web server OS.',
        },
        {
          id: 'wa-rce',
          title: 'Cloud RCE (Log4j / Spring) & Out-of-Bounds Write',
          badge: 'SERVER EXECUTION',
          packetLabel: 'CVSS ≥ 7 CODE',
          metric: 'Log4j / Spring Cloud',
          detail:
            'Remote Code Execution (RCE) vulnerabilities in shared cloud libraries—such as Log4j and Spring Cloud Function—alongside unpatched high-CVSS code and out-of-bounds writes allow full server takeover.',
          examHint: 'Log4j is a headline Messer example of severe cloud/app RCE requiring urgent patching.',
        },
        {
          id: 'wa-dir',
          title: 'Directory Traversal & Input Validation',
          badge: 'FILE PATH ESCAPE',
          packetLabel: 'PARENT PATH CHECK',
          metric: 'Sanitize + Allowlist',
          detail:
            'Directory traversal abuses unvalidated file path parameters to step outside the intended web root and read sensitive server files. Block with strict path canonicalization and input validation.',
          examHint: 'Input validation + output encoding + timely library patching close most web app flaws.',
        },
      ],
      messerNotes: [
        {
          heading: 'SQLi vs. XSS vs. RCE Quick Triage',
          bullets: [
            'SQLi: Attacks the backend database via unvalidated query fields.',
            'XSS: Attacks other users’ browsers; Stored persists in DB, Reflected requires clicking a crafted link.',
            'Cloud Code Flaws: Directory Traversal, RCE (Log4j, Spring Cloud), Out-of-Bounds Write, unpatched CVSS ≥ 7.',
          ],
        },
      ],
      examTrap:
        'Never confuse Stored XSS with SQLi: even though Stored XSS is saved inside the website’s database, the malicious script executes inside every visiting user’s web browser.',
      quiz: {
        question:
          'An attacker posts a comment on a public product page containing embedded script tags that are saved by the site and run inside the browser of every customer who later views that product. Which vulnerability was exploited?',
        options: [
          'Non-persistent (Reflected) XSS',
          'Persistent (Stored) XSS',
          'SQL injection',
          'Directory traversal',
        ],
        correctIndex: 1,
        explanation:
          'Because the malicious script is saved on the server and automatically executes in every subsequent visitor’s browser, it is Persistent (Stored) Cross-Site Scripting.',
      },
    },
    {
      id: '2.3-misconfig-virt-os',
      title: 'Cloud & Non-Cloud Misconfigurations, Virtualization & OS Flaws',
      subtitle: 'Unsecured Admin, Cleartext Protocols, 76% Missing Cloud MFA, VM Escape & Patch Tuesday',
      column: 'cloud-os',
      color: 'teal',
      schemaType: 'stack',
      visualIcon: 'cloud',
      isExamTrap: true,
      hotspotCoords: { x: 42, y: 45 },
      summary:
        'Misconfigurations span both on-premises networks (cleartext Telnet/FTP, Mirai defaults, root logins) and cloud consoles (missing MFA, public S3 buckets), compounded by hypervisor and OS kernel flaws.',
      videoTitle: 'Misconfiguration Vulnerabilities',
      videoUrl: 'https://www.youtube.com/watch?v=NBKzlUqzVmE',
      videoDuration: '7:09',
      steps: [
        {
          id: 'mv-noncloud',
          title: 'Non-Cloud Misconfigurations (Defaults & Cleartext)',
          badge: 'ON-PREM ERRORS',
          packetLabel: 'TELNET / MIRAI',
          metric: 'Broadened Scope',
          detail:
            'On-prem misconfigs include direct root/administrator use (instead of su/sudo), cleartext protocols (Telnet, FTP, HTTP, POP3, IMAP, SMTP vs. SSH/SFTP/HTTPS), default IoT passwords (Mirai botnet), and open firewall rules.',
          examHint: 'Misconfigurations are NOT cloud-only—remember DEFCON Wall of Sheep cleartext risks and Mirai.',
        },
        {
          id: 'mv-cloud',
          title: 'Cloud Misconfigs & Missing Console MFA (76%)',
          badge: 'CLOUD EXPOSURE',
          packetLabel: 'S3 / CONSOLE MFA',
          metric: '76% Missing MFA',
          detail:
            'Cloud outages and leaks (like the Verizon S3 misconfiguration) stem from open storage permissions and weak admin identity hygiene—Messer highlights that 76% of audited cloud consoles lacked MFA.',
          examHint: 'Enforce MFA on every cloud management console and audit bucket ACLs continuously.',
        },
        {
          id: 'mv-virt',
          title: 'Virtualization: Hypervisor, VM Escape & Resource Reuse',
          badge: 'VIRTUAL LAYER',
          packetLabel: 'VM ISOLATION',
          metric: 'Sprawl & Memory',
          detail:
            'Virtual environments face VM Escape (breaking out of a guest VM onto the host hypervisor), VM Sprawl (untracked VMs), and Resource Reuse (memory overcommitment leaking stale RAM across tenants).',
          examHint: 'VM Escape breaches the hypervisor boundary; Resource Reuse leaks residual RAM/storage.',
        },
        {
          id: 'mv-os',
          title: 'OS Vulnerabilities & Patch Tuesday Lifecycle',
          badge: 'OS PATCHING',
          packetLabel: 'MSRC / TEST / REBOOT',
          metric: 'Millions of LoC',
          detail:
            'Modern OSes span millions of lines of code facing Elevation of Privilege, RCE, and Security Feature Bypass flaws. Follow vendor advisories (MSRC / Patch Tuesday) with backups, sandbox testing, and reboots.',
          examHint: 'Always back up and test OS updates in staging before production deployment.',
        },
      ],
      messerNotes: [
        {
          heading: 'Non-Cloud vs. Cloud Misconfigurations',
          bullets: [
            'Non-Cloud: Unsecured root/admin (use su/sudo), cleartext Telnet/FTP/HTTP, Mirai default IoT logins, open ports.',
            'Cloud: Public storage buckets (Verizon S3), missing cloud console MFA (76%), over-permissive IAM.',
          ],
        },
        {
          heading: 'Virtualization & OS Patching',
          bullets: [
            'Hypervisor compromise enables VM Escape; memory overcommitment risks Resource Reuse.',
            'Track Patch Tuesday / MSRC advisories; test before rollout, keep backups, schedule reboots.',
          ],
        },
      ],
      examTrap:
        'Do not narrow Misconfiguration Vulnerabilities to cloud buckets alone—cleartext protocols (Telnet/FTP), default IoT passwords (Mirai), and direct root logins are heavily tested on SY0-701.',
      quiz: {
        question:
          'A multi-tenant cloud host aggressively overcommits physical RAM across customer virtual machines without zeroing freed memory pages, allowing one guest to read remnants of another tenant’s data. What vulnerability is this?',
        options: [
          'VM sprawl',
          'Resource reuse vulnerability',
          'Sideloading',
          'Cross-site scripting',
        ],
        correctIndex: 1,
        explanation:
          'When shared physical memory or storage is reallocated between VMs without proper sanitization, residual data exposure is a Resource Reuse vulnerability.',
      },
    },
    {
      id: '2.3-supply-chain-eol-mobile',
      title: 'Supply Chain 3 Pillars, EOL vs. EOSL & Mobile/Zero-Day',
      subtitle: 'Target/Cisco/SolarWinds, Unsupported Hardware, Rooting vs. Jailbreaking & CVEs',
      column: 'lifecycle-supply',
      color: 'orange',
      schemaType: 'timeline',
      visualIcon: 'layers',
      isExamTrap: true,
      hotspotCoords: { x: 46, y: 62 },
      summary:
        'Cross-cutting vulnerabilities arise from compromised service/hardware/software supply chains, aging EOSL devices with zero vendor patches, rooted/jailbroken mobile endpoints, and unpatched zero-day flaws.',
      videoTitle: 'Supply Chain Vulnerabilities',
      videoUrl: 'https://www.youtube.com/watch?v=WqvCJLpwExY',
      videoDuration: '9:12',
      steps: [
        {
          id: 'se-supply',
          title: 'Supply Chain 3 Pillars (Service, Hardware, Software)',
          badge: '3 PILLARS',
          packetLabel: 'VENDOR TRUST',
          metric: 'Target · Cisco · SolarWinds',
          detail:
            'Messer divides supply-chain risk into three pillars: Third-Party Service Providers (2013 Target HVAC), Hardware Supply Chain (2022 $1B counterfeit Cisco), and Software Supply Chain (2020 SolarWinds signed malicious update).',
          examHint: 'Know all three case studies: Target (service), Cisco (hardware), SolarWinds (signed software update).',
        },
        {
          id: 'se-eol-eosl',
          title: 'End-of-Life (EOL) vs. End-of-Service-Life (EOSL)',
          badge: 'LIFECYCLE TRAP',
          packetLabel: 'PATCHES STOP AT EOSL',
          metric: 'Replace or Isolate',
          detail:
            'EOL means the manufacturer stopped selling new units, but still provides security updates. EOSL means all patches and support have ended—requiring replacement or compensating firewall/IPS isolation.',
          examHint: 'No more security patches = EOSL (not merely EOL)!',
        },
        {
          id: 'se-mobile-fw',
          title: 'Mobile (Rooting/Jailbreaking/Sideloading) & Firmware',
          badge: 'DEVICE LAYER',
          packetLabel: 'BIOS/UEFI + MDM',
          metric: 'Android vs. iOS',
          detail:
            'Rooting (Android) and Jailbreaking (iOS) strip OS guardrails and bypass MDM/AUP controls, while sideloading installs unvetted apps outside official stores. Embedded IoT and BIOS/UEFI firmware also require signed updates.',
          examHint: 'Remember exact OS pairings: Rooting = Android, Jailbreaking = iOS.',
        },
        {
          id: 'se-zeroday',
          title: 'Zero-Day Vulnerabilities & CVE Tracking',
          badge: 'UNKNOWN FLAW',
          packetLabel: 'CVE.MITRE.ORG',
          metric: '0 Days of Patch Time',
          detail:
            'A Zero-Day is a newly discovered vulnerability with no vendor patch yet available, giving defenders zero days to prepare. Publicly disclosed flaws receive standardized CVE identifiers (cve.mitre.org).',
          examHint: 'Compensating controls (IPS signatures, segmentation, EDR) bridge the gap until a zero-day patch arrives.',
        },
      ],
      messerNotes: [
        {
          heading: 'EOL vs. EOSL & Firmware',
          bullets: [
            'EOL = No longer sold; security updates continue during support window.',
            'EOSL = End of all patches & vendor support; replace hardware or wrap in strict firewall/IPS isolation.',
            'BIOS/UEFI and IoT embedded firmware updates close low-level persistent flaws.',
          ],
        },
        {
          heading: 'Supply Chain & Mobile Terms',
          bullets: [
            '3 Supply Chain Pillars: Service (Target HVAC), Hardware ($1B fake Cisco), Software (SolarWinds Orion).',
            'Rooting = Android privilege unlock; Jailbreaking = iOS restriction bypass; Sideloading = non-store install.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a medical imaging appliance can no longer receive ANY vendor security patches, it has reached End-of-Service-Life (EOSL)—and if it cannot be replaced immediately, apply compensating network segmentation + firewall/IPS isolation.',
      quiz: {
        question:
          'A hospital owns a specialized X-ray workstation whose manufacturer stopped selling the model four years ago and just announced that security patches and support have permanently ended. What lifecycle milestone was reached, and what if immediate replacement is impossible?',
        options: [
          'End-of-Life (EOL); continue waiting for quarterly patches',
          'End-of-Service-Life (EOSL); isolate behind compensating firewall/IPS controls until replaced',
          'VM Sprawl; enable sideloading on the console',
          'Zero-Day disclosure; disable antivirus scanning',
        ],
        correctIndex: 1,
        explanation:
          'EOSL marks the permanent end of vendor security updates; when legacy equipment cannot be replaced right away, isolate it with compensating network segmentation and firewall/IPS rules.',
      },
    },
  ],
};

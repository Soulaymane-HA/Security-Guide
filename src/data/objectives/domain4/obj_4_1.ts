import { ObjectiveModule } from '../../types';

export const OBJ_4_1: ObjectiveModule = {
  code: '4.1',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.1: SECURING COMPUTING RESOURCES',
  subtitle: 'Hardening Baselines, Wireless/Mobile Security & Application Controls',
  baseImagePath: '/images/4.1-Securing-Computing-Resources.jpg',
  examFocus:
    'Enforce CIS/STIG/SCT baselines across workstations, cloud, and specialty targets (Network Infra, SCADA/ICS, Embedded, RTOS, IoT); secure enterprise Wi-Fi with WPA3 (Dragonfly SAE + GCMP) & 802.1X; govern mobile via MDM/MAM; harden apps with input validation, secure cookies, code signing, and fuzzing.',
  auditCorrections: [
    {
      id: '4.1-c1',
      severity: 'critical',
      title: 'Ambiguity Fixed: "Disable WPS; Enable Guest Isolation"',
      detail:
        'The static graphic read "Disable WPS & Guest Isolation," which can be misread as disabling Guest Isolation. On SY0-701 you MUST Disable WPS (PIN brute-force risk) and ENABLE Guest Isolation (blocking client-to-client and internal LAN access).',
    },
    {
      id: '4.1-c2',
      severity: 'critical',
      title: 'Distinguish WPA3 SAE (Key Exchange) vs. GCMP (Encryption Cipher)',
      detail:
        'WPA3 defeats WPA2’s 4-way handshake offline brute-force using Simultaneous Authentication of Equals (SAE / Dragonfly handshake), while data confidentiality & integrity use GCMP (Galois Counter Mode Protocol) with GMAC.',
    },
    {
      id: '4.1-c3',
      severity: 'missing',
      title: '5 Specialty Hardening Targets, Cloud Hardening & Survey Tools Added',
      detail:
        'Added Prof Messer’s 5 specialty targets (Network Infrastructure, SCADA/ICS, Embedded, RTOS, IoT), Microsoft SCT & AD GPO (3,000+ settings), Cloud admin workstation hardening, Spectrum Analyzers, Bluetooth/PAN, Cellular 4G/5G risks, Fuzzing, and QA testing.',
    },
  ],
  concepts: [
    {
      id: '4.1-baselines-gpo',
      title: 'Secure Baselines, Microsoft SCT & AD GPO',
      subtitle: 'Standardized Hardening Templates, Conflict Resolution & Drift Detection',
      column: 'hub',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'shield',
      hotspotCoords: { x: 50, y: 50 },
      summary:
        'A secure baseline defines the minimum approved security configuration for every OS and device before deployment. Organizations adapt CIS Benchmarks, DISA STIGs, and Microsoft Security Compliance Toolkit (SCT) templates, deploy them via Active Directory Group Policy (GPO), and continuously detect configuration drift.',
      videoTitle: 'Secure Baselines',
      videoUrl: 'https://www.youtube.com/watch?v=BWPJD9Eb9iE',
      videoDuration: '4:11',
      steps: [
        {
          id: '4.1-base-1',
          title: 'Select Authoritative Benchmarks',
          badge: 'CIS / STIG / VENDOR',
          packetLabel: 'BASELINE TEMPLATE',
          metric: 'CIS & DISA STIG',
          detail:
            'Start from industry-vetted hardening guides (CIS Benchmarks, DISA STIGs, or vendor baseline packs) rather than guessing settings from scratch—disabling unused ports, default accounts, and unnecessary services.',
          examHint: 'Baselines create a repeatable starting point so every new server or workstation launches identically hardened.',
        },
        {
          id: '4.1-base-2',
          title: 'Microsoft SCT & AD Group Policy (GPO)',
          badge: '3,000+ SETTINGS',
          packetLabel: 'GPO PUSH',
          metric: 'SCT + GPO',
          detail:
            'Use the Microsoft Security Compliance Toolkit (SCT) to download, compare, and test official Windows baselines, then push policies enterprise-wide via Active Directory GPOs covering over 3,000 OS security settings.',
          examHint: 'Know Microsoft SCT by name—Prof Messer highlights it for managing Windows security baselines at scale.',
        },
        {
          id: '4.1-base-3',
          title: 'Reconcile Conflicting Baselines & Pilot',
          badge: 'TEST BEFORE ROLLOUT',
          packetLabel: 'PILOT GROUP',
          metric: 'ZERO OUTAGES',
          detail:
            'Vendor baselines and third-party compliance benchmarks often conflict on specific registry or service settings. Customize policies in a lab/pilot group first so security hardening never breaks critical production apps.',
          examHint: 'Blindly applying strict baselines without pilot testing can lock out business applications.',
        },
        {
          id: '4.1-base-4',
          title: 'Continuous Drift Detection & Remediation',
          badge: 'AUTOMATED AUDIT',
          packetLabel: 'DRIFT ALERT',
          metric: 'BASELINE LOCK',
          detail:
            'Over time, ad-hoc troubleshooting and patches cause systems to drift from their approved baseline. Automated compliance scanners compare live hosts against the golden baseline and flag or revert unauthorized changes.',
          examHint: 'Baseline management is continuous—establishing the template is only step one.',
        },
      ],
      messerNotes: [
        {
          heading: 'Professor Messer Key Points (Secure Baselines)',
          bullets: [
            'Microsoft Security Compliance Toolkit (SCT) helps admins download, analyze, test, and edit Windows security baselines.',
            'Active Directory Group Policy Objects (GPOs) offer 3,000+ granular settings to enforce baselines automatically across domain-joined systems.',
            'Expect conflicting vendor vs. regulatory baselines—always reconcile and validate in a test environment before enterprise deployment.',
            'Pair baselines with automated drift detection to catch re-enabled ports, weakened password policies, or disabled host firewalls.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never assume one baseline fits all devices without testing—conflicting vendor and regulatory templates can break apps if pushed directly to production without a pilot phase.',
      quiz: {
        question:
          'A Windows administrator wants to import official Microsoft hardening templates, compare them against existing Active Directory settings, and resolve conflicts before deploying across 2,000 workstations. Which toolset is specifically designed for this task?',
        options: [
          'Microsoft Security Compliance Toolkit (SCT)',
          'NetSpot Wireless Site Survey',
          'CERT Basic Fuzzing Framework (BFF)',
          'Linux Tripwire Integrity Suite',
        ],
        correctIndex: 0,
        explanation:
          'The Microsoft Security Compliance Toolkit (SCT) lets administrators download, compare, edit, and test Microsoft security baselines before deploying them through Active Directory GPOs.',
      },
    },
    {
      id: '4.1-hardening-targets',
      title: 'Endpoints, Cloud & 5 Specialty Targets',
      subtitle: 'Workstations, Cloud, Net Infra, SCADA/ICS, Embedded, RTOS & IoT',
      column: 'endpoints',
      color: 'blue',
      schemaType: 'stack',
      visualIcon: 'server',
      isMissingFromBase: true,
      hotspotCoords: { x: 19, y: 37 },
      summary:
        'Hardening strategies must adapt to each platform’s constraints. Workstations and cloud hosts leverage EDR, FDE, and least privilege, while Network Infrastructure, SCADA/ICS, Embedded devices, RTOS, and IoT often require strict network segmentation, air-gapping, and prioritized patching.',
      videoTitle: 'Hardening Targets',
      videoUrl: 'https://www.youtube.com/watch?v=YQKbs0ug0XQ',
      videoDuration: '10:11',
      steps: [
        {
          id: '4.1-tgt-1',
          title: 'Workstations, Servers & Cloud Hardening',
          badge: 'EDR + FDE + CLOUD',
          packetLabel: 'WORKLOAD HARDEN',
          metric: 'LEAST PRIVILEGE',
          detail:
            'Deploy EDR/AV, Host Firewalls/HIPS, Full Disk Encryption (BitLocker/FileVault), and App Allowlisting. In the cloud, harden cloud management workstations, enforce IAM least privilege, deploy cloud workload EDR, and keep cross-provider cloud backups.',
          examHint: 'Cloud hardening starts with the administrator’s own management workstation—compromise it and the cloud control plane falls.',
        },
        {
          id: '4.1-tgt-2',
          title: 'Network Infrastructure Hardening',
          badge: 'SWITCH / ROUTER / FW',
          packetLabel: 'INFRA LOCKDOWN',
          metric: 'NO DEFAULT CREDS',
          detail:
            'Routers, switches, and firewalls are high-value targets that receive less frequent firmware patches than desktop OSes. Immediately change default credentials, disable unused switch ports/protocols (Telnet/HTTP), and restrict management interfaces.',
          examHint: 'Infrastructure firmware patches are rarer and require scheduled maintenance windows—compensate with strict management ACLs.',
        },
        {
          id: '4.1-tgt-3',
          title: 'SCADA / ICS & DCS Isolation',
          badge: 'AIR-GAPPED OT',
          packetLabel: 'OT SEGMENT',
          metric: 'SAFETY FIRST',
          detail:
            'Industrial Control Systems (ICS), SCADA, and Distributed Control Systems (DCS) control physical machinery like power grids and water plants. Patching may be impossible or unsafe, so isolate them on air-gapped or heavily firewalled OT networks.',
          examHint: 'Availability and human safety outweigh rapid patching on SCADA/ICS—use air gaps and strict segmentation.',
        },
        {
          id: '4.1-tgt-4',
          title: 'Embedded Systems, RTOS & IoT',
          badge: 'RTOS + IOT SEGMENT',
          packetLabel: 'DETERMINISTIC',
          metric: 'MINIMAL SERVICES',
          detail:
            'Embedded appliances/wearables have limited resources and live behind segmented firewalls. Real-Time Operating Systems (RTOS) require deterministic timing—strip all unnecessary services and isolate them. Segment IoT VLANs and prioritize critical firmware patches.',
          examHint: 'RTOS = deterministic, microsecond-predictable timing (avionics, medical, automotive). Heavy AV agents can break timing deadlines!',
        },
      ],
      messerNotes: [
        {
          heading: '5 Specialty Hardening Targets (Prof Messer 4.1)',
          bullets: [
            'Network Infrastructure: Switches/routers/firewalls—eliminate default credentials, disable unused ports, plan rare firmware maintenance.',
            'SCADA / ICS / DCS: High-consequence industrial controls; rely on air-gapped networks and strict OT/IT separation.',
            'Embedded Systems: Purpose-built firmware (appliances, medical devices, wearables); protect via segmented firewalls.',
            'RTOS (Real-Time OS): Deterministic timing requirements; run minimal services in strict network isolation.',
            'IoT Devices: Often lack host security controls; enforce dedicated VLAN segmentation, disable UPnP/default creds, and prioritize patching.',
            'Cloud Hardening: Harden cloud admin workstations, enforce IAM least privilege, run cloud EDR, and maintain cross-provider backups.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never recommend installing a heavy traditional endpoint EDR/AV agent onto an RTOS or legacy SCADA controller—deterministic timing and vendor certification require network segmentation or air-gapping instead.',
      quiz: {
        question:
          'A manufacturing facility operates legacy SCADA/ICS controllers and RTOS robotic arms that cannot tolerate unexpected latency or frequent reboots. What is the BEST primary hardening control for these specialty targets?',
        options: [
          'Install aggressive heuristic antivirus agents with daily real-time full-disk scans',
          'Isolate them on air-gapped or strictly segmented networks with minimal services enabled',
          'Enable automatic overnight cloud OS updates on all industrial controllers',
          'Connect the controllers directly to the corporate guest Wi-Fi for remote vendor support',
        ],
        correctIndex: 1,
        explanation:
          'SCADA/ICS and deterministic RTOS devices cannot safely run heavy agents or unvetted auto-updates; strict network isolation/air-gapping and minimal services are the primary hardening controls.',
      },
    },
    {
      id: '4.1-wireless-wpa3-8021x',
      title: 'Wireless Security: WPA3 (SAE/GCMP) & 802.1X',
      subtitle: 'Dragonfly Handshake, AAA Architecture, Spectrum Analyzers & WPS Fix',
      column: 'wireless',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'radar',
      isExamTrap: true,
      hotspotCoords: { x: 19, y: 70 },
      summary:
        'WPA3 eliminates WPA2’s offline 4-way handshake cracking via the Dragonfly SAE key exchange and encrypts frames with GCMP/GMAC. Enterprise Wi-Fi pairs WPA3-Enterprise with 802.1X/NAC (Supplicant, Authenticator, Authentication Server), RF site surveys, spectrum analysis, WPS disabled, and Guest Isolation enabled.',
      videoTitle: 'Wireless Security Settings',
      videoUrl: 'https://www.youtube.com/watch?v=KaqKoKNEKnE',
      videoDuration: '10:54',
      steps: [
        {
          id: '4.1-wifi-1',
          title: 'WPA2 4-Way Risk vs. WPA3 Dragonfly SAE',
          badge: 'KEY EXCHANGE',
          packetLabel: 'SAE HANDSHAKE',
          metric: 'NO OFFLINE CRACK',
          detail:
            'In WPA2-PSK, capturing the 4-way handshake allows attackers to brute-force the passphrase offline. WPA3 replaces PSK with Simultaneous Authentication of Equals (SAE / Dragonfly handshake), providing forward secrecy and blocking offline dictionary attacks.',
          examHint: 'SAE (Dragonfly) is the KEY EXCHANGE protocol that stops offline brute-force—it is NOT the bulk encryption cipher.',
        },
        {
          id: '4.1-wifi-2',
          title: 'WPA3 GCMP & MIC / GMAC Integrity',
          badge: 'ENCRYPTION CIPHER',
          packetLabel: 'GCMP-256 FRAME',
          metric: 'CONFIDENTIALITY',
          detail:
            'Once SAE establishes session keys, WPA3 encrypts wireless payloads using GCMP (Galois Counter Mode Protocol)—stronger and faster than WPA2’s CCMP—with GMAC providing the Message Integrity Check (MIC) against frame tampering.',
          examHint: 'Memorize the pair: WPA2 = PSK + CCMP (AES-CBC-MAC); WPA3 = SAE (Dragonfly) + GCMP (GMAC).',
        },
        {
          id: '4.1-wifi-3',
          title: '802.1X / NAC & AAA (RADIUS / LDAP / TACACS)',
          badge: '3-ROLE ENTERPRISE AUTH',
          packetLabel: 'EAP OVER 802.1X',
          metric: 'SUPPLICANT→AUTH',
          detail:
            'Enterprise networks use 802.1X port-based NAC across BOTH wired switches and wireless APs with 3 roles: Supplicant (client), Authenticator (AP/switch), and Authentication Server (AAA via RADIUS, LDAP, or TACACS+ using EAP).',
          examHint: '802.1X works on BOTH wired Ethernet and wireless Wi-Fi, giving each user individual credentials instead of a shared passphrase.',
        },
        {
          id: '4.1-wifi-4',
          title: 'Site Surveys, Spectrum Analyzers & WPS/Guest',
          badge: 'DISABLE WPS | ENABLE ISOLATION',
          packetLabel: 'RF HEAT MAP',
          metric: 'NETSPOT + RF',
          detail:
            'Use heat-map site surveys (e.g., NetSpot) to place APs and limit signal bleed outside buildings, plus Spectrum Analyzers to spot non-Wi-Fi RF interference (microwaves, cordless phones, jammers). Always DISABLE WPS and ENABLE Guest Isolation.',
          examHint: 'Wi-Fi analyzers see 802.11 frames; Spectrum Analyzers see ALL raw RF energy including non-Wi-Fi interferers.',
        },
      ],
      messerNotes: [
        {
          heading: 'Wireless Cryptography & 802.1X (Prof Messer 4.1)',
          bullets: [
            'WPA2-PSK 4-way handshake can be captured and brute-forced offline; WPA3-Personal uses SAE (Dragonfly) to defeat offline cracking.',
            'GCMP (Galois Counter Mode Protocol) handles WPA3 encryption; GMAC handles the Message Integrity Check (MIC).',
            '802.1X 3 Roles: Supplicant (endpoint) → Authenticator (AP/Switch) → Authentication Server (RADIUS/LDAP/TACACS+ via EAP).',
            'Spectrum Analyzers reveal non-Wi-Fi RF interference that normal Wi-Fi survey apps (like NetSpot) cannot decode.',
            'Hardening Checklist: Disable WPS (PIN attack vector) and Enable Client/Guest Isolation (prevents peer-to-peer attacks on guest VLANs).',
          ],
        },
      ],
      examTrap:
        'Double Exam Trap: (1) Always DISABLE WPS and ENABLE Guest Isolation—never disable Guest Isolation! (2) SAE is the WPA3 key exchange (Dragonfly), while GCMP is the WPA3 encryption cipher.',
      quiz: {
        question:
          'A wireless engineer observes severe intermittent Wi-Fi drops near a breakroom, yet a standard 802.11 packet analyzer shows normal channel utilization and zero rogue APs. Which tool best identifies non-Wi-Fi RF interference, and which WPA3 component prevents offline passphrase brute-force?',
        options: [
          'Protocol analyzer; WPA3 GCMP cipher',
          'Spectrum analyzer; WPA3 SAE (Dragonfly) handshake',
          'Port scanner; WPA2 4-way PSK handshake',
          'NetFlow collector; WPS PIN authentication',
        ],
        correctIndex: 1,
        explanation:
          'A spectrum analyzer detects raw non-802.11 RF interference (such as microwaves or jammers), while WPA3’s SAE (Dragonfly) key exchange specifically prevents offline brute-force of captured handshakes.',
      },
    },
    {
      id: '4.1-mobile-mdm-models',
      title: 'Mobile Deployment, MDM/MAM & Wireless PAN',
      subtitle: 'BYOD/COPE/CYOD/COBO, Containerization, Cellular 4G/5G & Bluetooth',
      column: 'mobile',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'layers',
      hotspotCoords: { x: 80, y: 37 },
      summary:
        'Mobile devices traverse untrusted cellular, public Wi-Fi, and Bluetooth networks. Organizations balance ownership and privacy using BYOD, COPE, CYOD, or COBO models enforced by MDM/MAM containerization, geofencing, dynamic camera disabling, and mandatory VPNs.',
      videoTitle: 'Securing Wireless and Mobile',
      videoUrl: 'https://www.youtube.com/watch?v=iAR6SgvtezY',
      videoDuration: '8:58',
      steps: [
        {
          id: '4.1-mob-1',
          title: 'Deployment Models: BYOD, COPE, CYOD & COBO',
          badge: 'OWNERSHIP MATRIX',
          packetLabel: 'FLEET POLICY',
          metric: '4 MODELS',
          detail:
            'BYOD: user-owned, lowest hardware cost, highest privacy friction. COPE (Corporate-Owned, Personally Enabled): company buys & controls device but allows personal use with corporate-only wipe. CYOD: user picks from an approved list. COBO: strictly corporate business-only.',
          examHint: 'COPE lets IT wipe ONLY the encrypted corporate partition while preserving the employee’s personal photos and apps.',
        },
        {
          id: '4.1-mob-2',
          title: 'MDM vs. MAM, Containerization & Geofencing',
          badge: 'DEVICE VS. APP CONTROL',
          packetLabel: 'MDM POLICY',
          metric: 'CAMERA + WIPE',
          detail:
            'MDM manages the entire device (OS patching, full/remote wipe, encryption, screen locks, dynamic camera disabling inside secure buildings via geofencing). MAM manages only corporate apps and data inside an isolated container.',
          examHint: 'Containerization separates corporate email/data from personal apps so selective wipe never touches personal files.',
        },
        {
          id: '4.1-mob-3',
          title: 'Cellular (4G/5G) & Public Wi-Fi Risks',
          badge: 'UNTRUSTED TRANSIT',
          packetLabel: 'ALWAYS-ON VPN',
          metric: 'ENCRYPT TUNNEL',
          detail:
            'Cellular 4G/5G networks carry carrier-level location tracking and monitoring considerations (IMSI catchers/tower logs). Public Wi-Fi exposes users to evil twins, on-path interception, and RF DoS—require always-on corporate VPN tunnels.',
          examHint: 'On untrusted public Wi-Fi, an encrypted VPN protects traffic even if the hotspot itself is malicious.',
        },
        {
          id: '4.1-mob-4',
          title: 'Bluetooth & Personal Area Network (PAN)',
          badge: 'SHORT-RANGE HARDENING',
          packetLabel: 'BT PAIRING',
          metric: 'NON-DISCOVERABLE',
          detail:
            'Bluetooth connects headsets, keyboards, and IoT sensors in a PAN. Harden Bluetooth by disabling discoverable mode when not pairing, requiring authenticated/encrypted pairing, removing stale pairings, and keeping firmware patched.',
          examHint: 'Turn off Bluetooth discoverability in public places to prevent unsolicited pairing and short-range attacks.',
        },
      ],
      messerNotes: [
        {
          heading: 'Mobile & Wireless Threat Highlights (Prof Messer 4.1)',
          bullets: [
            'BYOD vs. COPE vs. CYOD vs. COBO: Know who owns the hardware and whether personal use is permitted.',
            'MDM enforces geofencing (e.g., dynamically disabling phone cameras when entering a sensitive R&D facility) and remote wipe.',
            'Containerization + MAM isolates work data so corporate-only wipe works cleanly on BYOD and COPE devices.',
            'Cellular 4G/5G poses geolocation tracking and network monitoring risks; Public Wi-Fi carries on-path and RF DoS risks (mitigate with VPN).',
            'Bluetooth PANs require turning off discoverability and enforcing encrypted pairing.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a scenario states employees can use company-purchased smartphones for personal calls/apps while IT enforces containerization and corporate-only remote wipe, choose COPE—not COBO (strictly business-only) and not BYOD (user-owned).',
      quiz: {
        question:
          'A defense contractor issues smartphones to engineers, permits personal app use in a separate partition, and uses geofencing to automatically disable the phone camera when employees walk onto the factory floor. Which combination of model and control is implemented?',
        options: [
          'COBO with Static Application Security Testing (SAST)',
          'COPE with Mobile Device Management (MDM) containerization and geofencing',
          'BYOD with 802.1X Supplicant authentication only',
          'CYOD with electromagnetic degaussing on exit',
        ],
        correctIndex: 1,
        explanation:
          'Corporate-Owned, Personally Enabled (COPE) supplies company hardware while allowing personal use; MDM enforces hardware-level controls like geofenced camera disabling alongside containerization.',
      },
    },
    {
      id: '4.1-app-cloud-security',
      title: 'Application Security, Fuzzing & Code Signing',
      subtitle: 'Input Validation, Secure Cookies, SAST/DAST, Fuzzing & QA Monitoring',
      column: 'apps',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'terminal',
      isMissingFromBase: true,
      hotspotCoords: { x: 80, y: 70 },
      summary:
        'Application hardening catches flaws before and after deployment. Developers combine server-side input validation, bounded memory functions, HttpOnly/Secure cookies, CA-backed code signing, SAST/DAST, fault-injection fuzzing, QA security testing, sandboxing, and continuous app logging.',
      videoTitle: 'Application Security',
      videoUrl: 'https://www.youtube.com/watch?v=fFvXy3WkLpA',
      videoDuration: '8:26',
      steps: [
        {
          id: '4.1-app-1',
          title: 'Input Validation & Secure Cookies',
          badge: 'DEFENSIVE CODING',
          packetLabel: 'SANITIZE INPUT',
          metric: 'HttpOnly + Secure',
          detail:
            'Validate every user input for length, type, and format on the server (e.g., replacing unsafe unbounded C calls like gets with bounded fgets). Protect session cookies with Secure (HTTPS-only) and HttpOnly (blocks client-side script access).',
          examHint: 'HttpOnly prevents JavaScript from reading session cookies during XSS; Secure ensures cookies never traverse cleartext HTTP.',
        },
        {
          id: '4.1-app-2',
          title: 'Code Signing & Sandboxed Execution',
          badge: 'INTEGRITY + ISOLATION',
          packetLabel: 'CA SIGNATURE',
          metric: 'SIGNED BINARY',
          detail:
            'Developers sign executables with a private key backed by a trusted Certificate Authority (CA), proving both publisher authenticity and file integrity. Run untrusted or multi-tenant code inside isolated sandboxes/containers.',
          examHint: 'Code signing verifies TWO things: who created the code (authenticity) and that it was not altered in transit (integrity).',
        },
        {
          id: '4.1-app-3',
          title: 'SAST, DAST, Fuzzing & QA Security Testing',
          badge: 'MULTI-LAYER TESTING',
          packetLabel: 'FUZZ INPUTS',
          metric: 'SAST + DAST + QA',
          detail:
            'SAST scans source code without running it (great for catching unsafe functions like gets, but misses runtime logic or broken crypto). DAST tests running apps externally. Fuzzing injects malformed/random data to trigger crashes, complemented by dedicated QA security testing.',
          examHint: 'Prof Messer notes SAST often misses flawed cryptography and runtime issues—combine SAST, DAST, Fuzzing, and QA.',
        },
        {
          id: '4.1-app-4',
          title: 'App Security Monitoring & Logging',
          badge: 'RUNTIME TELEMETRY',
          packetLabel: 'APP LOGS → SIEM',
          metric: '24/7 AUDIT',
          detail:
            'Instrument applications to log authentication events, validation failures, privilege changes, and unhandled exceptions to centralized monitoring. Pair cloud apps with IAM least privilege and cross-provider backup resilience.',
          examHint: 'Application security doesn’t end at release—runtime monitoring catches active abuse missed during QA.',
        },
      ],
      messerNotes: [
        {
          heading: 'Application Hardening Details (Prof Messer 4.1)',
          bullets: [
            'Input Validation stops malformed/oversized data; Prof Messer contrasts unsafe gets() with bounded fgets() to avoid buffer issues.',
            'Secure Cookies: Secure flag forces HTTPS transport; HttpOnly prevents client-side scripts from stealing session tokens.',
            'Code Signing uses PKI/CA digital signatures to prove software authenticity and integrity before OS execution.',
            'SAST (static source review) catches syntax/function flaws early but can miss broken crypto or runtime bugs; DAST, Fuzzing, and QA test live behavior.',
            'Maintain continuous Application Security Monitoring & Logging in production.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: SAST alone will NOT catch every flaw—Prof Messer specifically highlights that static code analysis can miss broken cryptography and runtime state issues, which require DAST, fuzzing, and QA testing.',
      quiz: {
        question:
          'A software team runs Static Application Security Testing (SAST) on every commit, yet a runtime crash caused by unexpected binary input still reaches production. Which additional testing technique specifically injects malformed or randomized inputs into a running application to uncover such crashes?',
        options: [
          'Fuzzing',
          'Code signing via an internal CA',
          'Setting the HttpOnly cookie attribute',
          'Applying a CIS OS benchmark via GPO',
        ],
        correctIndex: 0,
        explanation:
          'Fuzzing (fault injection) feeds massive volumes of unexpected, invalid, or random inputs into a running application to reveal crashes, memory handling errors, and unhandled exceptions.',
      },
    },
  ],
};

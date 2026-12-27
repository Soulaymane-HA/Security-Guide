import { ObjectiveModule } from '../../types';

export const OBJ_2_4: ObjectiveModule = {
  code: '2.4',
  domainNumber: 2,
  domainTitle: 'THREATS, VULNERABILITIES & MITIGATIONS',
  domainWeight: '22%',
  title: 'OBJECTIVE 2.4: INDICATORS OF MALICIOUS ACTIVITY',
  subtitle: 'Malware & Fileless Threats, Wireless Deauth/Jamming, Network/App/Crypto Attacks & IoC Correlation',
  baseImagePath: '/images/2.4-Indicators-of-Malicious-Activity.jpg',
  examFocus:
    'Correlate attack categories—Viruses vs. Worms & Fileless RAM Malware, 802.11 Deauth & RF Jamming (NOT Evil Twin!), Environmental DoS, Amplification, ARP/MitB, Pass-the-Hash/Spraying/CSRF/SSL Stripping/MD5 Collisions—to live SOC Indicators of Compromise.',
  auditCorrections: [
    {
      id: '2.4-c1',
      severity: 'critical',
      title: 'Exam Trap Fixed: Wireless Deauth & RF Jamming Replace Evil Twin in 2.4',
      detail:
        'Professor Messer’s 2.4 Wireless Attacks lesson covers 802.11 Deauthentication (mitigated by 802.11ac+/WPA3 encrypted management frames) and RF Jamming (SNR drop, Fox Hunt)—not Evil Twin.',
    },
    {
      id: '2.4-c2',
      severity: 'critical',
      title: 'Topology Fix: Many-to-Many Attack → IoC Correlation',
      detail:
        'The base image wires attack boxes 1-to-1 to the wrong IoC buckets (e.g., Password Spraying bypassing Account Anomalies). Real SOC triage correlates multiple IoC categories per attack.',
    },
    {
      id: '2.4-c3',
      severity: 'missing',
      title: 'Added Fileless Malware, Environmental DoS, Crypto/App Attacks & Missing IoCs',
      detail:
        'Adds RAM/PowerShell fileless malware, RATs/keyloggers/bloatware, HVAC/fire-suppression DoS, SSL stripping/MD5 collisions, blocked AV/security updates, file hash changes, and published private data.',
    },
  ],
  concepts: [
    {
      id: '2.4-malware-fileless',
      title: 'Viruses, Worms, Fileless Malware, RATs & Rootkits',
      subtitle: 'User Trigger vs. Self-Propagation, In-Memory PowerShell Persistence & UEFI Secure Boot',
      column: 'malware',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'bug',
      isMissingFromBase: true,
      hotspotCoords: { x: 21, y: 35 },
      summary:
        'Malware spans user-triggered viruses, self-propagating worms, disk-evading fileless RAM infections, stealthy kernel rootkits, credential-stealing keyloggers, and remote access trojans.',
      videoTitle: 'Viruses and Worms',
      videoUrl: 'https://www.youtube.com/watch?v=Su8ANmAoerU',
      videoDuration: '5:54',
      steps: [
        {
          id: 'mf-vw',
          title: 'Virus vs. Worm (Core Exam Distinction)',
          badge: 'PROPAGATION',
          packetLabel: 'USER VS. AUTO',
          metric: 'WannaCry / SMBv1',
          detail:
            'A Virus requires human interaction to execute and spread (Executable, Boot Sector, Script, Macro), whereas a Worm self-propagates automatically across networks (e.g., WannaCry exploiting SMBv1/EternalBlue).',
          examHint: 'Zero user clicks + rapid lateral network spread = Worm.',
        },
        {
          id: 'mf-fileless',
          title: 'Fileless Malware (RAM / PowerShell / Registry)',
          badge: 'DISK EVASION',
          packetLabel: 'IN-MEMORY EXEC',
          metric: 'Evades Disk AV',
          detail:
            'Fileless malware operates entirely inside volatile RAM using built-in scripting engines like PowerShell and stores persistence entries in the Windows Registry, leaving no traditional executable file on disk.',
          examHint: 'When disk AV stays silent while PowerShell runs hidden memory routines, suspect Fileless Malware.',
        },
        {
          id: 'mf-rat-key',
          title: 'RATs, Keyloggers, Spyware & Bloatware',
          badge: 'SURVEILLANCE',
          packetLabel: 'PRE-ENCRYPT CAPTURE',
          metric: 'Bloatware Surface',
          detail:
            'RATs (Remote Access Trojans) grant covert interactive control; Keyloggers capture plaintext keystrokes, clipboards, and screenshots BEFORE VPN or disk encryption; Bloatware is vendor pre-installed software widening attack surface.',
          examHint: 'Keyloggers defeat VPN/disk encryption because they capture input in plaintext on the endpoint.',
        },
        {
          id: 'mf-rootkit',
          title: 'Rootkits, Ransomware & Logic Bombs',
          badge: 'DEEP PERSISTENCE',
          packetLabel: 'UEFI SECURE BOOT',
          metric: 'Kernel Stealth',
          detail:
            'Rootkits embed deep in the OS kernel to hide processes and files (defended by UEFI Secure Boot); Ransomware encrypts data for extortion; Logic Bombs stay dormant until a date or condition triggers.',
          examHint: 'UEFI Secure Boot verifies bootloader signatures to block persistent boot/kernel rootkits.',
        },
      ],
      messerNotes: [
        {
          heading: 'Malware Classification Anchors',
          bullets: [
            'Virus (needs user action: boot, script, macro, executable) vs. Worm (self-propagates: WannaCry/SMBv1).',
            'Fileless Malware: Runs in RAM via PowerShell and persists in the Windows Registry to evade file-based AV.',
            'Keyloggers capture plaintext before encryption; RATs give full remote takeover; Bloatware adds unpatched vendor clutter.',
            'Rootkits hide from the OS itself—prevented with UEFI Secure Boot and clean OS reimaging.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Fileless malware does NOT mean zero persistence—it avoids writing an executable file to disk by running in RAM (PowerShell) while persisting via Windows Registry keys.',
      quiz: {
        question:
          'Incident responders find no malicious executable on a compromised workstation’s hard drive, yet EDR alerts show encoded PowerShell scripts running strictly in RAM and surviving reboots via Windows Registry entries. What type of threat is this?',
        options: [
          'Boot sector virus',
          'Fileless malware',
          'Logic bomb',
          'Vendor bloatware',
        ],
        correctIndex: 1,
        explanation:
          'Operating inside volatile memory via native tools like PowerShell with Registry persistence—leaving no malware binary on disk—defines Fileless Malware.',
      },
    },
    {
      id: '2.4-wireless-physical-env',
      title: 'Wireless Deauth, RF Jamming & Physical/Environmental DoS',
      subtitle: 'CRITICAL 2.4 FIX · 802.11ac+/WPA3 Mgmt Frames, SNR/Fox Hunt, RFID & HVAC/Fire',
      column: 'network-physical',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'radar',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 21, y: 56 },
      summary:
        'Wireless availability attacks abuse unencrypted 802.11 management frames or flood RF spectrum to crush Signal-to-Noise Ratio, while physical and environmental attacks disrupt badges, power, HVAC, or fire suppression.',
      videoTitle: 'Wireless Attacks',
      videoUrl: 'https://www.youtube.com/watch?v=tSLqrKhUvts',
      videoDuration: '7:55',
      steps: [
        {
          id: 'wp-fix',
          title: 'Objective 2.4 Scope Fix (Deauth & Jamming, Not Evil Twin)',
          badge: 'AUDIT FIX',
          packetLabel: '802.11 AVAILABILITY',
          metric: 'Messer 2.4 Focus',
          detail:
            'The base infographic listed Evil Twin Wi-Fi, but Professor Messer’s 2.4 Wireless Attacks module specifically tests 802.11 Deauthentication and RF Jamming attacks.',
          examHint: 'Focus on Deauth management frames and RF Jamming SNR drops for Objective 2.4.',
        },
        {
          id: 'wp-deauth',
          title: '802.11 Wireless Deauthentication Attacks',
          badge: 'MGMT FRAME SPOOF',
          packetLabel: 'WPA3 / 802.11ac+',
          metric: 'Encrypted Mgmt',
          detail:
            'Legacy Wi-Fi sends management frames in cleartext, letting an attacker spoof deauthentication packets that repeatedly boot clients offline. Standards 802.11ac+ and WPA3 encrypt management frames to block this.',
          examHint: 'Mitigation for Wi-Fi deauthentication spoofing = Protected Management Frames (802.11ac+ / WPA3).',
        },
        {
          id: 'wp-jamming',
          title: 'RF Jamming, SNR Collapse & Fox Hunting',
          badge: 'SPECTRUM DOS',
          packetLabel: 'SNR DROP',
          metric: 'Directional Antenna',
          detail:
            'RF jammers (constant, random, frame-flood, or reactive) inject radio interference that collapses Signal-to-Noise Ratio (SNR) until Wi-Fi fails. Technicians locate the physical transmitter using directional antennas (Fox Hunt).',
          examHint: 'Sudden site-wide Wi-Fi drop with high RF noise floor = RF Jamming; locate via Fox Hunt.',
        },
        {
          id: 'wp-phys-env',
          title: 'Physical Cloning & Environmental Attacks (HVAC / Fire)',
          badge: 'FACILITY DOS',
          packetLabel: 'BADGE / POWER / HVAC',
          metric: 'MFA + Controls',
          detail:
            'Physical threats include physical brute force and inexpensive (<$50) RFID badge cloners (defeated by combining badge + PIN/biometric MFA). Environmental attacks cut external power, manipulate HVAC to overheat racks, or trigger fire suppression.',
          examHint: 'HVAC manipulation and false fire-suppression triggers are Environmental Availability attacks.',
        },
      ],
      messerNotes: [
        {
          heading: '2.4 Wireless Attack Specifics',
          bullets: [
            'Deauth Attack: Spoofs unencrypted 802.11 management frames; blocked by 802.11ac+ / WPA3 management frame protection.',
            'RF Jamming: Constant, random, frame-flood, or reactive noise reducing SNR; tracked down via directional Fox Hunt.',
          ],
        },
        {
          heading: 'Physical & Environmental Attacks',
          bullets: [
            'Low-cost RFID cloners copy proximity cards easily—mitigate with physical MFA (badge + PIN/biometric).',
            'Environmental DoS: External utility cutoffs, HVAC sabotage overheating server rooms, and fire-suppression discharge.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Users getting repeatedly disconnected from a Wi-Fi AP while signal strength looks normal points to Deauthentication (spoofed mgmt frames), whereas collapsing SNR across a frequency band points to RF Jamming.',
      quiz: {
        question:
          'Wireless users in a warehouse report their laptops keep disconnecting every few seconds even though RF spectrum analyzers show clean SNR with no interference. Which attack is occurring and what standard stops it?',
        options: [
          'RF Jamming; conduct a Fox Hunt with omni antennas',
          'Wireless Deauthentication attack; upgrade to 802.11ac+ / WPA3 encrypted management frames',
          'ARP poisoning; deploy static DNS entries',
          'SSL stripping; enable HTTP compression',
        ],
        correctIndex: 1,
        explanation:
          'Clean RF spectrum rules out jamming; repeated forced client drops indicate spoofed 802.11 Deauthentication frames, prevented by encrypted management frames in 802.11ac+ and WPA3.',
      },
    },
    {
      id: '2.4-network-ddos-onpath',
      title: 'DDoS Amplification, DNS/URL Hijacking & On-Path/MitB',
      subtitle: 'Botnets, Reflection/Amplification, Hosts Poisoning, ARP Spoofing & Session Side-Jacking',
      column: 'network-physical',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'network',
      hotspotCoords: { x: 31, y: 56 },
      summary:
        'Network-level attacks overwhelm links via amplified botnet floods, redirect users through poisoned DNS or local hosts files, or silently intercept traffic using ARP spoofing and Man-in-the-Browser hooks.',
      videoTitle: 'Denial of Service',
      videoUrl: 'https://www.youtube.com/watch?v=Z7OntvK--PQ',
      videoDuration: '6:07',
      steps: [
        {
          id: 'nd-ddos',
          title: 'DoS, Botnets (C2) & Reflection/Amplification',
          badge: 'AVAILABILITY',
          packetLabel: 'DNS / NTP / ICMP',
          metric: 'Small Req → Huge Flood',
          detail:
            'Single-source DoS (even accidental misconfigs) differs from Distributed DoS (DDoS) driven by Command-and-Control (C2) botnets. Reflection/Amplification spoofs the victim IP toward DNS, NTP, or ICMP servers to multiply traffic.',
          examHint: 'Small spoofed request triggering a massive response sent to the victim = Amplification.',
        },
        {
          id: 'nd-dns',
          title: 'DNS Poisoning, Domain/URL Hijacking & Hosts Tampering',
          badge: 'NAME REDIRECTION',
          packetLabel: 'DNS / HOSTS FILE',
          metric: 'Brandjacking',
          detail:
            'Attackers corrupt resolver caches (DNS poisoning), seize registrar accounts (Domain Hijacking), register lookalike URLs (URL Hijacking / Brandjacking), or edit an endpoint’s local `hosts` file to redirect browsers silently.',
          examHint: 'Single workstation redirected while others work fine? Check the local `hosts` file first!',
        },
        {
          id: 'nd-arp',
          title: 'ARP Poisoning & On-Path (MitM) Interception',
          badge: 'LAN INTERCEPT',
          packetLabel: 'SPOOFED MAC',
          metric: 'Layer 2 Pivot',
          detail:
            'Because ARP lacks built-in authentication, an on-LAN attacker sends forged ARP replies claiming their MAC owns the default gateway IP—routing local traffic through their host silently.',
          examHint: 'ARP Poisoning operates on the local subnet (Layer 2) to establish an On-Path position.',
        },
        {
          id: 'nd-mitb',
          title: 'Man-in-the-Browser (MitB) & Session Hijacking',
          badge: 'SESSION THEFT',
          packetLabel: 'COOKIE / BROWSER',
          metric: 'Bypasses HTTPS',
          detail:
            'Man-in-the-Browser malware (like Zeus) sits inside the user’s browser to alter banking transactions even over HTTPS, while Session Hijacking (Side-Jacking) steals active session cookies to replay authenticated sessions.',
          examHint: 'MitB happens inside the endpoint browser AFTER TLS decryption—HTTPS alone does not prevent it.',
        },
      ],
      messerNotes: [
        {
          heading: 'DDoS & DNS Attack Nuances',
          bullets: [
            'Reflection/Amplification abuses spoofed source IPs over DNS, NTP, or ICMP.',
            'DNS redirection happens at 3 layers: Registrar (Domain Hijack), Resolver (Cache Poison), or Endpoint (`hosts` file).',
          ],
        },
        {
          heading: 'On-Path & Replay Variants',
          bullets: [
            'ARP Poisoning intercepts local LAN frames by mapping gateway IP to attacker MAC.',
            'MitB (e.g., Zeus botnet) modifies web forms directly inside the browser despite valid HTTPS.',
            'Session Hijacking / Side-Jacking captures session cookies to impersonate logged-in users.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If ONLY one employee’s PC resolves `bank.example.com` to a malicious IP while every other PC on the same DNS server resolves normally, check the workstation’s local `hosts` file.',
      quiz: {
        question:
          'An attacker sends tiny spoofed UDP queries with a target company’s IP as the source address to thousands of open public NTP and DNS servers, flooding the target with 50× larger responses. What attack is this?',
        options: [
          'ARP cache poisoning',
          'Reflection and Amplification DDoS',
          'Man-in-the-Browser (MitB)',
          'Domain registration hijacking',
        ],
        correctIndex: 1,
        explanation:
          'Spoofing the victim’s source IP to bounce multiplied responses off third-party DNS or NTP servers is a Reflection and Amplification DDoS attack.',
      },
    },
    {
      id: '2.4-app-password-crypto',
      title: 'App, Password & Cryptographic Attacks',
      subtitle: 'Password Spraying, Pass-the-Hash, CSRF, PrivEsc, SSL Stripping & MD5 Collisions',
      column: 'app-crypto',
      color: 'orange',
      schemaType: 'stack',
      visualIcon: 'key',
      isMissingFromBase: true,
      hotspotCoords: { x: 21, y: 76 },
      summary:
        'Attackers combine low-and-slow password spraying and hash replay with web exploits (CSRF, privilege escalation) and cryptographic downgrade or collision flaws to gain unauthorized access.',
      videoTitle: 'Cryptographic Attacks',
      videoUrl: 'https://www.youtube.com/watch?v=7aJaEQy6Yoc',
      videoDuration: '9:31',
      steps: [
        {
          id: 'ap-pass',
          title: 'Password Spraying, Brute Force & Pass-the-Hash',
          badge: 'CREDENTIAL ATTACKS',
          packetLabel: '1 PWD × MANY ACCTS',
          metric: 'Salting + MFA',
          detail:
            'Password Spraying tries one common password across many usernames to evade lockout thresholds (vs. online/offline brute force). Pass-the-Hash replays a stolen password hash without cracking plaintext—mitigated by per-user salting and MFA.',
          examHint: 'One password across hundreds of accounts avoiding lockouts = Password Spraying.',
        },
        {
          id: 'ap-web-priv',
          title: 'CSRF, PrivEsc (Vertical/Horizontal) & DEP/ASLR',
          badge: 'APP & OS LAYER',
          packetLabel: 'ANTI-CSRF TOKEN',
          metric: 'Role Boundary',
          detail:
            'CSRF/XSRF tricks an authenticated browser into submitting unwanted actions (stopped by anti-forgery tokens). Privilege Escalation moves Vertical (user → admin) or Horizontal (User A → User B). DEP & ASLR harden memory against overflows.',
          examHint: 'Vertical = higher privilege tier; Horizontal = same privilege tier accessing another peer’s data.',
        },
        {
          id: 'ap-downgrade',
          title: 'Downgrade Attacks & SSL Stripping',
          badge: 'PROTOCOL DOWNGRADE',
          packetLabel: 'HTTPS → HTTP',
          metric: 'HSTS Defense',
          detail:
            'Downgrade attacks force clients and servers onto weaker ciphers or cleartext. SSL Stripping intercepts an initial HTTP request and keeps the user on unencrypted HTTP while proxying HTTPS to the bank.',
          examHint: 'SSL Stripping degrades encrypted HTTPS sessions down to cleartext HTTP.',
        },
        {
          id: 'ap-collision',
          title: 'MD5 Hash Collisions, Birthday & Implementation Attacks',
          badge: 'CRYPTO FLAWS',
          packetLabel: 'SHA-256 AVALANCHE',
          metric: 'Algo vs. Impl',
          detail:
            'Hash collisions occur when two different inputs produce the same digest (proven practical in MD5 via Birthday math; mitigated by SHA-256’s avalanche effect). Distinguish Algorithm flaws from Implementation flaws in software libraries.',
          examHint: 'Birthday attack = mathematical probability of finding two colliding hashes faster than brute force.',
        },
      ],
      messerNotes: [
        {
          heading: 'Password & Application Attacks',
          bullets: [
            'Password Spraying avoids account lockouts by testing 1–2 common passwords across hundreds of users.',
            'Pass-the-Hash replays stolen hashes directly; plaintext storage leaks credentials immediately.',
            'CSRF mitigated via anti-forgery tokens; Buffer Overflows mitigated via DEP & ASLR; know Vertical vs. Horizontal PrivEsc.',
          ],
        },
        {
          heading: 'Cryptographic Attack Distinctions',
          bullets: [
            'SSL Stripping = downgrade from HTTPS to cleartext HTTP.',
            'Collision / Birthday Attack = two distinct inputs sharing one hash (MD5 broken → use SHA-256).',
            'Algorithm Attack targets the math itself; Implementation Attack targets a coding bug in the crypto library.',
          ],
        },
      ],
      examTrap:
        'Do not confuse Password Spraying with Credential Stuffing or Brute Force: trying ONE password ("Spring2026!") across 500 accounts so no single account hits the 5-attempt lockout limit is Password Spraying.',
      quiz: {
        question:
          'SIEM logs show a single failed login attempt using the exact same common password against 420 different employee accounts within two minutes, triggering zero account lockouts. Which attack is underway?',
        options: [
          'Pass-the-Hash replay',
          'Password spraying',
          'SSL stripping downgrade',
          'Birthday collision attack',
        ],
        correctIndex: 1,
        explanation:
          'Testing a single common password across many distinct accounts specifically to stay below per-account lockout thresholds is Password Spraying.',
      },
    },
    {
      id: '2.4-ioc-correlation',
      title: 'Indicators of Compromise (IoCs) & Behavioral Correlation',
      subtitle: 'Impossible Travel, Blocked AV/Updates, Hash Changes, Published Private Data & Disabled Accts',
      column: 'iocs',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'alert',
      isExamTrap: true,
      hotspotCoords: { x: 76, y: 55 },
      summary:
        'Effective SOC detection correlates clues across accounts, system resources, logs, file hashes, DNS changes, blocked security tools, and public dark-web leaks—never relying on a single static indicator.',
      videoTitle: 'Indicators of Compromise',
      videoUrl: 'https://www.youtube.com/watch?v=x72hG9GvkaQ',
      videoDuration: '10:59',
      steps: [
        {
          id: 'ioc-acct',
          title: 'Account Anomalies & Admin-Disabled Accounts',
          badge: 'IDENTITY IOCS',
          packetLabel: 'IMPOSSIBLE TRAVEL',
          metric: 'Lockouts · Sessions',
          detail:
            'Watch for Impossible Travel (logins from two distant countries minutes apart), sudden lockouts, unexpected concurrent sessions (filtering out normal non-interactive service logins), and administratively disabled accounts.',
          examHint: 'Verify whether concurrent logins are benign automated service accounts before escalating.',
        },
        {
          id: 'ioc-res',
          title: 'Resource Spikes & Unexpected International Traffic',
          badge: 'TELEMETRY IOCS',
          packetLabel: 'CPU / NETFLOW',
          metric: 'Baseline Deviation',
          detail:
            'Sudden spikes in CPU, RAM, disk I/O, or outbound network bandwidth—especially unexpected data transfers to international IP ranges—signal cryptominers, DDoS bots, or active exfiltration.',
          examHint: 'A documented performance baseline is required to recognize abnormal resource spikes.',
        },
        {
          id: 'ioc-logs-hash',
          title: 'Missing Logs, File Hash Changes & Modified DNS',
          badge: 'INTEGRITY IOCS',
          packetLabel: 'HASH / LOG GAP',
          metric: 'Tamper Evidence',
          detail:
            'Cleared audit logs, out-of-cycle log gaps, altered core OS file hashes (caught by FIM), and unauthorized DNS record modifications indicate an adversary actively hiding tracks or redirecting traffic.',
          examHint: 'Unexpected file hash shifts on critical binaries are a high-confidence tampering IoC.',
        },
        {
          id: 'ioc-blocked-pub',
          title: 'Blocked AV/Updates & Published Private Data',
          badge: 'CRITICAL IOCS',
          packetLabel: 'AV KILLED / LEAKED',
          metric: 'Active Breach Signal',
          detail:
            'Malware frequently blocks security websites, kills antivirus agents, and disables OS updates so it cannot be removed. Publicly exposed or published private customer data confirms double-extortion exfiltration.',
          examHint: 'Workstation unable to reach vendor AV/update sites while normal browsing works = classic malware IoC.',
        },
      ],
      messerNotes: [
        {
          heading: 'Complete Messer 2.4 IoC Checklist',
          bullets: [
            'Account Anomalies: Impossible travel, lockouts, concurrent sessions (exclude benign service logins), admin-disabled accounts.',
            'Resource & Network: Abnormal CPU/memory/bandwidth, unexpected international outbound traffic.',
            'Integrity & Logs: Missing/cleared logs, out-of-cycle entries, unexpected file hash changes, modified DNS records.',
            'Access & Exposure: Disabled security updates, blocked AV/security websites, and publicly published private data.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: "Unexpectedly blocked content" in SY0-701 specifically refers to malware sabotaging host defenses—blocking access to antivirus vendors, security update servers, and remediation sites.',
      quiz: {
        question:
          'Several endpoints can browse general news websites normally, yet every attempt to reach Microsoft Update or the enterprise antivirus console fails and local security logs stopped recording at 02:15 AM. What do these clues indicate?',
        options: [
          'Normal ISP routing congestion',
          'High-confidence Indicators of Compromise showing active malware defense evasion',
          'A scheduled quarterly vulnerability scan',
          'Benign Shadow IT browser extension testing',
        ],
        correctIndex: 1,
        explanation:
          'Selective blocking of AV/security update sites paired with missing/stopped audit logs are classic Indicators of Compromise caused by malware disabling host defenses.',
      },
    },
  ],
};

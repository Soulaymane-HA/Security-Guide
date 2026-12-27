import { ObjectiveModule } from '../../types';

export const OBJ_4_5: ObjectiveModule = {
  code: '4.5',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.5: ENHANCING ENTERPRISE SECURITY',
  subtitle: 'Secure Protocols, Email DNS Auth, DLP/FIM/SELinux & XDR/UBA/NAC',
  baseImagePath: '/images/4.5-Enhancing-Enterprise-Security.jpg',
  examFocus:
    'Upgrade cleartext protocols to encrypted equivalents (ports alone ≠ encryption!), lock down email via DNS TXT records (SPF/DKIM/DMARC with p=none/quarantine/reject + reporting), protect data & OS integrity with 3-state DLP, FIM (SFC/Tripwire/HIPS), SELinux MAC, AD/GPO, and enforce XDR/UBA + 3-model NAC.',
  auditCorrections: [
    {
      id: '4.5-c1',
      severity: 'missing',
      title: 'Entire "Secure Protocols" Video Added (Port Numbers ≠ Encryption!)',
      detail:
        'Added Telnet→SSH (22), HTTP→HTTPS (443), FTP→SFTP, IMAP→IMAPS, WPA3, and VPN Concentrators—plus Prof Messer’s key rule: port numbers alone never guarantee encryption (always verify host config or PCAP!).',
    },
    {
      id: '4.5-c2',
      severity: 'critical',
      title: 'SPF/DKIM/DMARC Are All DNS TXT Records; Add p=none & Separate 802.1X from NAC',
      detail:
        'Broadened SPF beyond raw IPs to authorized mail servers/domains in DNS TXT; added DMARC’s third policy (p=none / Accept) and compliance reporting; separated 802.1X authentication from NAC posture checking (Persistent, Dissolvable, Agentless).',
    },
    {
      id: '4.5-c3',
      severity: 'missing',
      title: 'Core 4.5 Controls Added: 3-State DLP, FIM, SELinux MAC, XDR/UBA & Proxies',
      detail:
        'Added Data in Use/Motion/Rest DLP (2008 DoD agent.btz & 2016 Boeing SSN cases), FIM (Windows SFC, Linux Tripwire, HIPS), SELinux MAC over Linux DAC, AD/GPO, XDR/UBA, Forward/Explicit/Transparent Proxies, and 5-Tier Website Reputation.',
    },
  ],
  concepts: [
    {
      id: '4.5-secure-protocols-firewalls',
      title: 'Secure Protocols, NGFW/IPS & Web Proxies',
      subtitle: 'Encrypted Replacements, Port ≠ Encryption Trap, Proxies & DNS Security',
      column: 'perimeter',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'lock',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 15, y: 45 },
      summary:
        'Perimeter security starts by eliminating cleartext protocols (Telnet→SSH, HTTP→HTTPS, FTP→SFTP, IMAP→IMAPS) and inspecting traffic through top-down NGFW/IPS policies, Screened Subnets (DMZs), Explicit/Transparent Proxies, 5-tier reputation filters, and DNS security (Sinkholing, DNSSEC, DoH/DoT).',
      videoTitle: 'Secure Protocols',
      videoUrl: 'https://www.youtube.com/watch?v=9NAKCyOtFH0',
      videoDuration: '4:47',
      steps: [
        {
          id: '4.5-sec-1',
          title: 'Cleartext → Encrypted Protocols (Port ≠ Encryption!)',
          badge: 'UPGRADE PROTOCOLS',
          packetLabel: 'SSH / HTTPS / SFTP',
          metric: 'VERIFY PCAP',
          detail:
            'Replace Telnet→SSH (22), HTTP→HTTPS (443), FTP→SFTP, and IMAP→IMAPS, plus WPA3 & VPN Concentrators. CRITICAL: Port numbers alone never guarantee encryption—an app can run plaintext on TCP 443! Verify actual server config or packet capture (PCAP).',
          examHint: 'Know core ports (22 SSH, 53 DNS, 80 HTTP, 123 NTP, 443 HTTPS, 3389 RDP) AND remember ports don’t prove encryption.',
        },
        {
          id: '4.5-sec-2',
          title: 'Stateful Firewalls, NGFW, IPS & Screened Subnet',
          badge: 'TOP-DOWN + IMPLICIT DENY',
          packetLabel: 'DPI INSPECT',
          metric: 'DMZ + IPS',
          detail:
            'Firewalls evaluate ACLs top-down ending in an Implicit Deny. NGFWs add Layer-7 application awareness & Deep Packet Inspection (DPI). Pair with Screened Subnets (DMZs) for public servers and inline IPS (signature + anomaly detection with rule tuning).',
          examHint: 'Rule order matters! A broad Allow above a specific Deny matches first and overrides the rule beneath it.',
        },
        {
          id: '4.5-sec-3',
          title: 'Explicit vs. Transparent Proxy & 5-Tier Reputation',
          badge: 'WEB FILTERING',
          packetLabel: 'URL / URI CHECK',
          metric: '5 REPUTATION TIERS',
          detail:
            'Forward proxies cache content and enforce URL/URI access control: Explicit Proxies require browser/OS config, Transparent Proxies intercept silently inline, and Agent-Based Filtering protects remote/WFH laptops. Reputation engines score sites across 5 risk tiers.',
          examHint: 'URL is the web address locator; URI is the broader resource identifier. Agent-based web filters keep WFH devices protected off-VPN.',
        },
        {
          id: '4.5-sec-4',
          title: 'DNS Sinkholing, DNSSEC, DoH & DoT',
          badge: 'DNS DEFENSE',
          packetLabel: 'C2 BLOCK + DoH',
          metric: 'AUTH + ENCRYPT',
          detail:
            'DNS Filtering blocks malicious Command-and-Control (C2) lookups via DNS Sinkholing (redirecting bad queries to a safe internal IP). DNSSEC cryptographically validates DNS record authenticity, while DoH (HTTPS) and DoT (TLS) encrypt DNS queries in transit.',
          examHint: 'DNSSEC validates integrity/authenticity (NOT confidentiality); DoH and DoT encrypt DNS queries against eavesdropping.',
        },
      ],
      messerNotes: [
        {
          heading: 'Secure Protocols, Firewalls & Web Filtering (Prof Messer 4.5)',
          bullets: [
            'Cleartext → Encrypted: Telnet→SSH (22), HTTP→HTTPS (443), FTP→SFTP, IMAP→IMAPS; also WPA3 & VPN Concentrators.',
            'Port numbers alone do NOT guarantee encryption—always verify actual configuration or inspect a PCAP.',
            'Firewalls process rules top-down with Implicit Deny at bottom; NGFW performs application-aware DPI; IPS uses signature & anomaly detection.',
            'Proxies: Forward/Explicit (configured on client) vs. Transparent (inline/invisible) + Agent-Based Filtering for WFH + 5-Tier Website Reputation.',
            'DNS Filtering & Sinkholing block malware C2 traffic; DNSSEC authenticates DNS records; DoH/DoT encrypt DNS queries.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Seeing TCP port 443 in a firewall log does NOT prove the traffic is encrypted—services can bind cleartext to any port. Confirm encryption via service configuration or a Wireshark PCAP.',
      quiz: {
        question:
          'A firewall log shows internal finance workstations communicating with an external partner server over TCP port 443, yet a security auditor still flags a cleartext data-transmission finding. How is this possible?',
        options: [
          'TCP port 443 is reserved exclusively for unencrypted Telnet sessions',
          'Port numbers alone do not enforce encryption; an application can send cleartext over port 443 unless verified in configuration or packet captures',
          'DNSSEC automatically strips TLS encryption from TCP port 443',
          'Implicit Deny firewall rules disable TLS on outbound ports',
        ],
        correctIndex: 1,
        explanation:
          'TCP/UDP port numbers are only conventions—they do not force cryptographic encryption. Security teams must verify actual protocol configuration or inspect a PCAP.',
      },
    },
    {
      id: '4.5-email-dns-auth',
      title: 'Email Security: DNS TXT SPF, DKIM & DMARC',
      subtitle: 'Mail Gateways, Domain Verification, Crypto Signatures & Compliance Reports',
      column: 'email',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'globe',
      isExamTrap: true,
      hotspotCoords: { x: 38, y: 45 },
      summary:
        'Stopping spoofed phishing requires chaining three DNS TXT records together behind an on-prem or cloud Mail Gateway: SPF authorizes sending mail servers/domains, DKIM cryptographically signs messages verified by DNS public keys, and DMARC enforces p=none/quarantine/reject with compliance reporting.',
      videoTitle: 'Email Security',
      videoUrl: 'https://www.youtube.com/watch?v=v6ht9efsnRI',
      videoDuration: '7:05',
      steps: [
        {
          id: '4.5-mail-1',
          title: 'On-Prem & Cloud Mail Gateways',
          badge: 'FIRST CHECKPOINT',
          packetLabel: 'SMTP GATEWAY',
          metric: 'FILTER + SANDBOX',
          detail:
            'Every inbound and outbound email traverses an enterprise Mail Gateway (on-premises appliance or cloud SEG) that scans for spam, malicious URLs, attachment detonation, and executes DNS-based sender authentication checks.',
          examHint: 'Mail Gateways enforce SPF, DKIM, and DMARC checks before messages ever reach employee mailboxes.',
        },
        {
          id: '4.5-mail-2',
          title: 'SPF (Sender Policy Framework — DNS TXT)',
          badge: 'AUTHORIZED SENDERS',
          packetLabel: 'TXT: v=spf1',
          metric: 'SERVER / DOMAIN',
          detail:
            'Published as a DNS TXT record, SPF lists every mail server, IP range, and authorized third-party domain permitted to send email on behalf of your domain. Receiving gateways compare the connecting sender against the domain’s SPF TXT record.',
          examHint: 'SPF verifies WHERE the email came from (authorized servers/domains)—it does NOT cryptographically sign message contents.',
        },
        {
          id: '4.5-mail-3',
          title: 'DKIM (DomainKeys Identified Mail — DNS TXT)',
          badge: 'CRYPTO SIGNATURE',
          packetLabel: 'TXT: PUBLIC KEY',
          metric: 'TAMPER PROOF',
          detail:
            'The sending mail server digitally signs email headers and body using its private key. Receiving gateways fetch the sender’s public key from a DNS TXT record to verify the signature—proving authenticity and detecting tampering in transit.',
          examHint: 'DKIM uses asymmetric cryptography (private key signs; public key published in DNS TXT verifies).',
        },
        {
          id: '4.5-mail-4',
          title: 'DMARC Policy (none / quarantine / reject) + Reports',
          badge: 'ENFORCE & REPORT',
          packetLabel: 'TXT: v=DMARC1',
          metric: '3 ACTIONS + RUA',
          detail:
            'Also stored as a DNS TXT record, DMARC tells receivers what to do when SPF/DKIM alignment fails: p=none (Accept & monitor), p=quarantine (send to spam/junk), or p=reject (drop outright)—and sends compliance reports back to domain admins.',
          examHint: 'Start DMARC rollouts with p=none to collect compliance reports safely before tightening to quarantine or reject.',
        },
      ],
      messerNotes: [
        {
          heading: 'Email Authentication Stack (Prof Messer 4.5)',
          bullets: [
            'SPF, DKIM, and DMARC are ALL published inside DNS TXT records.',
            'SPF lists authorized sending mail servers/domains (not just a single IP).',
            'DKIM cryptographically signs email headers/content and validates using the public key stored in DNS.',
            'DMARC has THREE policy modes: None/Accept (monitor only), Quarantine (spam folder), and Reject (block)—plus automated compliance reporting.',
            'Deploy behind an on-premises or cloud Mail Gateway.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Don’t forget DMARC’s third policy (p=none / Accept) AND its reporting feature! Organizations start with p=none to receive compliance reports without accidentally blocking legitimate third-party marketing/SaaS mailers.',
      quiz: {
        question:
          'An email administrator wants receiving mail servers to verify that messages were not altered in transit using a cryptographic public key in DNS, AND wants to begin receiving compliance reports on spoofing attempts without blocking mail yet. Which two DNS TXT controls should be configured?',
        options: [
          'SPF with softfail and DNS Sinkholing',
          'DKIM for cryptographic header signing and DMARC set to p=none with reporting enabled',
          'DoH for query encryption and DMARC set to p=reject immediately',
          '802.1X Supplicant rules and an Explicit Forward Proxy',
        ],
        correctIndex: 1,
        explanation:
          'DKIM cryptographically signs messages using a private key verified via a DNS TXT public key, while DMARC p=none (Accept/Monitor) delivers compliance reports without dropping legitimate mail during rollout.',
      },
    },
    {
      id: '4.5-dlp-three-states',
      title: '3-State DLP: In Use, In Motion & At Rest',
      subtitle: 'Endpoint USB Blocks (DoD agent.btz), Email DLP (Boeing SSN) & Cloud DLP',
      column: 'data',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'shield',
      isMissingFromBase: true,
      hotspotCoords: { x: 62, y: 74 },
      summary:
        'Data Loss Prevention (DLP) detects and blocks sensitive data leaks across all three data states: Data in Use (Endpoint DLP blocking USBs—DoD agent.btz), Data in Motion (Network/Email DLP—Boeing SSN incident), and Data at Rest (Storage/Cloud DLP scanning repositories).',
      videoTitle: 'Monitoring Data',
      videoUrl: 'https://www.youtube.com/watch?v=ZDJ-BLPLWq4',
      videoDuration: '7:25',
      steps: [
        {
          id: '4.5-dlp-1',
          title: 'Data in Use — Endpoint DLP (DoD agent.btz)',
          badge: 'ENDPOINT / USB',
          packetLabel: 'BLOCK USB WRITE',
          metric: '2008 DOD CASE',
          detail:
            'Endpoint DLP agents monitor active files on workstations—blocking screenshots, clipboard copies, unauthorized printing, or copying files to USB drives. Prof Messer cites the 2008 DoD agent.btz worm (introduced via an infected USB drive) that triggered sweeping removable-media bans.',
          examHint: 'Data in Use = actively open on a workstation CPU/RAM/screen; protected by Endpoint DLP.',
        },
        {
          id: '4.5-dlp-2',
          title: 'Data in Motion — Network & Email DLP (Boeing SSN)',
          badge: 'NETWORK / EMAIL',
          packetLabel: 'SCAN OUTBOUND',
          metric: '2016 BOEING CASE',
          detail:
            'Network & Email DLP appliances inspect outbound web uploads and emails for sensitive patterns. In Prof Messer’s 2016 Boeing example, an employee emailed a spreadsheet containing hidden columns of 36,000 employee SSNs—a classic leak prevented by outbound Email DLP.',
          examHint: 'Data in Motion = traversing the network/email wire; inspected by Network and Email DLP.',
        },
        {
          id: '4.5-dlp-3',
          title: 'Data at Rest — Storage & Cloud DLP',
          badge: 'SERVERS + SAAS',
          packetLabel: 'REPO SCAN',
          metric: 'CLOUD + DB',
          detail:
            'Storage and Cloud DLP continuously scan file shares, databases, and SaaS drives (SharePoint, Google Drive, S3 buckets) to discover unencrypted PII, credit cards, or intellectual property stored in public or non-compliant folders.',
          examHint: 'Data at Rest = stored on drives, databases, or cloud buckets; protected by Storage/Cloud DLP.',
        },
        {
          id: '4.5-dlp-4',
          title: 'Pattern Detection, Fingerprinting & Actions',
          badge: 'REGEX + ALERT/BLOCK',
          packetLabel: 'PII MATCH',
          metric: 'BLOCK / QUARANTINE',
          detail:
            'DLP engines use regular expressions (SSN/PAN formats), keywords, classification tags, and exact document fingerprinting to alert admins, encrypt, quarantine, or block policy violations in real time.',
          examHint: 'Always match the DLP type to the data state described in the scenario (Endpoint=In Use, Network/Email=In Motion, Storage/Cloud=At Rest).',
        },
      ],
      messerNotes: [
        {
          heading: '3-State DLP Case Studies (Prof Messer 4.5)',
          bullets: [
            'Data in Use → Endpoint DLP (stops USB transfers, printing, clipboard leaks; 2008 DoD agent.btz USB worm lesson).',
            'Data in Motion → Network DLP & Email DLP (stops outbound leaks; 2016 Boeing hidden-column SSN spreadsheet emailed externally).',
            'Data at Rest → Storage & Cloud DLP (finds sensitive PII/PHI/PCI sitting unprotected in servers or cloud buckets).',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Don’t rely solely on Network DLP to stop a rogue employee from copying HR records to a thumb drive—USB transfers never traverse the network perimeter and require Endpoint DLP (Data in Use).',
      quiz: {
        question:
          'An HR coordinator accidentally attaches a workbook with hidden columns containing 15,000 employee Social Security Numbers to an external personal email address. Which control specifically intercepts and blocks this Data-in-Motion violation before it leaves the company?',
        options: [
          'Linux Tripwire File Integrity Monitoring (FIM)',
          'Outbound Email / Network Data Loss Prevention (DLP)',
          'SELinux Mandatory Access Control (MAC)',
          'Electromagnetic Degaussing',
        ],
        correctIndex: 1,
        explanation:
          'Email / Network DLP inspects Data in Motion (including attachments and hidden spreadsheet columns) for regulated patterns like SSNs and blocks or quarantines the message before exfiltration.',
      },
    },
    {
      id: '4.5-fim-selinux-ad',
      title: 'OS Security: FIM, SELinux MAC & AD GPO',
      subtitle: 'Windows SFC, Linux Tripwire, HIPS, Mandatory Access Control & Group Policy',
      column: 'host',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'terminal',
      isMissingFromBase: true,
      hotspotCoords: { x: 85, y: 74 },
      summary:
        'Host integrity requires knowing immediately if core OS files change and confining compromised processes. File Integrity Monitoring (Windows SFC, Linux Tripwire, HIPS) detects unauthorized modifications, SELinux enforces Mandatory Access Control (MAC) over Linux’s default DAC, and Active Directory GPOs standardize Windows fleets.',
      videoTitle: 'Operating System Security',
      videoUrl: 'https://www.youtube.com/watch?v=4dpTyRM6BU8',
      videoDuration: '3:22',
      steps: [
        {
          id: '4.5-os-1',
          title: 'File Integrity Monitoring (FIM) Hash Baselines',
          badge: 'CRYPTOGRAPHIC HASH',
          packetLabel: 'HASH COMPARE',
          metric: 'TAMPER ALERT',
          detail:
            'FIM computes cryptographic hashes of critical OS binaries, system libraries, and configuration files in a known-good state. Any unauthorized byte change alters the hash and immediately triggers an integrity alert.',
          examHint: 'FIM detects post-compromise tampering (rootkits, altered config files, trojanized binaries) via hash comparison.',
        },
        {
          id: '4.5-os-2',
          title: 'FIM Tools: Windows SFC, Linux Tripwire & HIPS',
          badge: 'OS TOOLKIT',
          packetLabel: 'SFC / TRIPWIRE',
          metric: 'DETECT + BLOCK',
          detail:
            'Windows System File Checker (SFC) verifies and repairs protected OS files; Linux Tripwire monitors file hashes against a secured baseline database; Host-based IPS (HIPS) combines FIM alerting with active blocking of unauthorized modifications.',
          examHint: 'Know all three Prof Messer FIM implementations: Windows SFC, Linux Tripwire, and HIPS.',
        },
        {
          id: '4.5-os-3',
          title: 'SELinux: Enforcing MAC over Linux DAC',
          badge: 'KERNEL LEAST PRIVILEGE',
          packetLabel: 'MAC LABEL',
          metric: 'MAC > DAC',
          detail:
            'Standard Linux uses Discretionary Access Control (DAC), where file owners can modify permissions broadly. Security-Enhanced Linux (SELinux) adds kernel-level Mandatory Access Control (MAC) and strict Least Privilege so even a hijacked daemon cannot access files outside its security context.',
          examHint: 'Exam Classic: Default Linux = DAC; SELinux adds Mandatory Access Control (MAC) enforced by the kernel.',
        },
        {
          id: '4.5-os-4',
          title: 'Active Directory (AD) & Group Policy (GPO)',
          badge: 'WINDOWS FLEET POLICY',
          packetLabel: 'AD → GPO SYNC',
          metric: 'CENTRAL LOCK',
          detail:
            'Active Directory serves as the centralized enterprise identity and directory database underlying Windows Group Policy Objects (GPOs)—enforcing password complexity, host firewall rules, app allowlisting, and audit logging across thousands of hosts automatically.',
          examHint: 'GPO relies directly on Active Directory (AD) to push uniform OS hardening policies enterprise-wide.',
        },
      ],
      messerNotes: [
        {
          heading: 'FIM & OS Hardening (Prof Messer 4.5)',
          bullets: [
            'File Integrity Monitoring (FIM) compares file hashes against a trusted baseline: Windows SFC, Linux Tripwire, and HIPS.',
            'SELinux adds Mandatory Access Control (MAC) and Least Privilege on top of Linux’s default Discretionary Access Control (DAC).',
            'Active Directory (AD) is the underlying enterprise directory engine powering Windows Group Policy (GPO) enforcement.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Standard Linux file permissions (`chmod`/`chown`) are Discretionary Access Control (DAC). When a question asks what adds Mandatory Access Control (MAC) to confine Linux processes by strict kernel labels, the answer is SELinux.',
      quiz: {
        question:
          'A Linux administrator wants to ensure that even if a web server process is compromised, kernel-enforced Mandatory Access Control (MAC) policies prevent it from reading arbitrary system files, while also monitoring core binaries for hash modifications. Which pair of technologies addresses both goals?',
        options: [
          'SELinux and Linux Tripwire (FIM)',
          'Active Directory GPO and DMARC',
          'Explicit Forward Proxy and SPF',
          'Dissolvable NAC and DNS Sinkholing',
        ],
        correctIndex: 0,
        explanation:
          'SELinux enforces kernel-level Mandatory Access Control (MAC) over default Linux DAC, and Tripwire provides File Integrity Monitoring (FIM) to detect unauthorized hash changes to binaries/configs.',
      },
    },
    {
      id: '4.5-xdr-uba-nac-models',
      title: 'XDR, UBA, EDR Rollback & 3 NAC Agent Models',
      subtitle: 'Behavioral Blocking, Cross-Layer Correlation & Persistent/Dissolvable/Agentless NAC',
      column: 'endpoint',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'network',
      isMissingFromBase: true,
      hotspotCoords: { x: 62, y: 45 },
      summary:
        'Modern endpoint and internal-network defense moves beyond static signatures. EDR blocks malicious behavior and rolls back tampered files; XDR correlates telemetry across endpoints, network, and cloud; UBA spots behavioral anomalies; and 3 NAC posture models gate network entry via quarantine VLANs.',
      videoTitle: 'Endpoint Security',
      videoUrl: 'https://www.youtube.com/watch?v=83pCkSSj1IQ',
      videoDuration: '9:25',
      steps: [
        {
          id: '4.5-ep-1',
          title: 'EDR Behavioral Blocking & Automated Rollback',
          badge: 'NEXT-GEN ENDPOINT',
          packetLabel: 'BEHAVIOR BLOCK',
          metric: 'AUTO ROLLBACK',
          detail:
            'Endpoint Detection and Response (EDR) monitors real-time process behavior rather than relying solely on static AV signatures—halting suspicious encryption/injection chains and providing automated rollback to restore modified files cleanly.',
          examHint: 'Prof Messer highlights EDR automated rollback as a key recovery edge over legacy signature-only antivirus.',
        },
        {
          id: '4.5-ep-2',
          title: 'XDR & User-Behavior Analytics (UBA)',
          badge: 'CROSS-LAYER AI',
          packetLabel: 'XDR CORRELATE',
          metric: 'ENDPOINT + NET',
          detail:
            'Extended Detection and Response (XDR) expands visibility beyond endpoints to correlate network, email, identity, and cloud telemetry together. User-Behavior Analytics (UBA) baselines normal user habits and flags anomalies like off-hours bulk downloads.',
          examHint: 'EDR focuses on endpoints; XDR correlates across endpoints + network + cloud; UBA profiles normal vs. abnormal user behavior.',
        },
        {
          id: '4.5-ep-3',
          title: '3 NAC Posture Models: Persistent, Dissolvable & Agentless',
          badge: 'POSTURE CHECKS',
          packetLabel: 'HEALTH CHECK',
          metric: '3 AGENT MODELS',
          detail:
            'Network Access Control (NAC) verifies device health (AV active, OS patched, firewall on) via 3 models: Persistent Agent (permanently installed on corporate laptops), Dissolvable Agent (runs once at login/VPN then disappears—great for guests/contractors), or Agentless NAC (uses AD/switch queries with zero software install).',
          examHint: 'Know when to pick each: Corporate fleet → Persistent; Visiting contractors/BYOD → Dissolvable; IoT/Printers → Agentless.',
        },
        {
          id: '4.5-ep-4',
          title: '802.1X Auth vs. NAC Quarantine VLAN & Dynamic ACLs',
          badge: 'REMEDIATION GATE',
          packetLabel: 'QUARANTINE VLAN',
          metric: 'AUTH ≠ POSTURE',
          detail:
            'Separate 802.1X (who are you?—authentication) from NAC posture checks (is your device healthy?). Non-compliant devices are shunted into a restricted Quarantine VLAN via dynamic ACLs where they can only reach patch/AV servers until passing re-check.',
          examHint: 'A device can PASS 802.1X authentication with valid credentials and STILL be placed in a NAC Quarantine VLAN for missing critical patches.',
        },
      ],
      messerNotes: [
        {
          heading: 'XDR, UBA & NAC Models (Prof Messer 4.5)',
          bullets: [
            'EDR provides behavioral detection, containment, and automated file rollback.',
            'XDR correlates telemetry across endpoints, network devices, email, and cloud; UBA detects anomalous user activity.',
            '3 NAC Posture Models: Persistent Agent (always installed), Dissolvable Agent (runs on connect, vanishes on disconnect), Agentless NAC (AD/network checks).',
            'Separate 802.1X authentication from NAC health posture; route unhealthy devices to a Quarantine VLAN with dynamic ACLs.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Visiting contractors who refuse permanent software installs need a DISSOLVABLE NAC agent (checks posture on connect, then removes itself)—whereas headless IoT printers need AGENTLESS NAC.',
      quiz: {
        question:
          'External auditors connect their personal laptops to a corporate visitor network. Security policy requires checking that their OS is patched and antivirus is active before granting internet access, without leaving permanent software installed afterward. Which NAC model best fits?',
        options: [
          'Persistent NAC agent',
          'Dissolvable NAC agent',
          'SELinux Mandatory Access Control',
          'DNSSEC TXT validation',
        ],
        correctIndex: 1,
        explanation:
          'A Dissolvable NAC agent executes a temporary posture check when a guest or contractor connects, verifies compliance (or routes to a Quarantine VLAN), and deletes itself upon disconnect.',
      },
    },
  ],
};

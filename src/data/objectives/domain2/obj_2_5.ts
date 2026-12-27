import { ObjectiveModule } from '../../types';

export const OBJ_2_5: ObjectiveModule = {
  code: '2.5',
  domainNumber: 2,
  domainTitle: 'THREATS, VULNERABILITIES & MITIGATIONS',
  domainWeight: '22%',
  title: 'OBJECTIVE 2.5: MITIGATION TECHNIQUES',
  subtitle: 'Defense in Depth: Segmentation & NAC Quarantine, Hardening, Host/EDR, 4 Encryption Scopes & App Control',
  baseImagePath: '/images/2.5-Mitigation-Techniques.jpg',
  examFocus:
    'Apply Defense in Depth accurately across layers: Physical/Logical/Virtual Segmentation & NAC Posture Quarantine VLANs, Concrete Hardening (ports 0–65,535, defaults, console MFA), Host Firewall/HIPS/EDR & Least Privilege (Host layer!), 4 Encryption Scopes, 4 Windows App Control rules, and EOL Decommissioning.',
  auditCorrections: [
    {
      id: '2.5-c1',
      severity: 'critical',
      title: 'Layer Misplacement Fixed: Host Firewall/HIPS, EDR & Least Privilege',
      detail:
        'The base diagram placed Host Firewall/HIPS under App & Data, EDR under Governance, and Least Privilege under Network. All three are corrected here into System & Host / Access Control layers.',
    },
    {
      id: '2.5-c2',
      severity: 'missing',
      title: 'Added Concrete Hardening Controls & NAC Pre-Login Posture Assessment',
      detail:
        'Adds Messer’s specific hardening checklist—closing ports 0–65,535 (Nmap/NGFW), changing defaults, management console MFA, removing unused software, IP filtering—plus NAC Quarantine VLAN checks.',
    },
    {
      id: '2.5-c3',
      severity: 'missing',
      title: 'Added 4 Encryption Scopes, 4 Windows Allow-List Rules & Decommissioning Sanitization',
      detail:
        'Maps EFS, BitLocker/FileVault, HTTPS, and VPN alongside Hash/Certificate/Path/Zone Windows app rules and Wipe vs. Physical Destruction disposal.',
    },
  ],
  concepts: [
    {
      id: '2.5-segmentation-nac-posture',
      title: 'Segmentation & NAC Posture Assessment',
      subtitle: 'Physical/Logical/Virtual Zones, ACLs, IP Filtering & Pre-Login Quarantine VLAN',
      column: 'network-perimeter',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'network',
      isMissingFromBase: true,
      hotspotCoords: { x: 18, y: 71 },
      summary:
        'Segmentation divides networks physically, logically, or virtually to contain lateral movement and meet PCI compliance, while NAC posture checks verify device health before granting production LAN access.',
      videoTitle: 'Segmentation and Access Control',
      videoUrl: 'https://www.youtube.com/watch?v=yDeDGCh_PDs',
      videoDuration: '6:06',
      steps: [
        {
          id: 'sn-seg',
          title: 'Physical, Logical (VLAN) & Virtual Segmentation',
          badge: '3 SEG TYPES',
          packetLabel: 'TIERED ZONES',
          metric: 'Perf · Sec · PCI',
          detail:
            'Networks segment via Physical separation (separate hardware/air gap), Logical VLANs (switch-enforced isolation), or Virtual cloud/VM subnets—supporting performance, tiered security (Users → App → DB), and PCI compliance.',
          examHint: 'Know all 3 types (Physical, Logical, Virtual) AND all 3 drivers (Performance, Tiered Security, Compliance).',
        },
        {
          id: 'sn-acl',
          title: 'Network ACLs & IP Filtering (Lockout Caution)',
          badge: 'TRAFFIC FILTER',
          packetLabel: 'ALLOW / DENY IP',
          metric: 'Verify Before Commit',
          detail:
            'Router/firewall ACLs and IP filtering restrict management or application flows to approved subnets only. Always double-check rule ordering so an overly broad deny rule does not lock administrators out.',
          examHint: 'ACL misconfiguration can cause immediate self-inflicted admin lockouts.',
        },
        {
          id: 'sn-posture',
          title: 'NAC Pre-Login Posture Assessment',
          badge: 'HEALTH CHECK',
          packetLabel: 'PATCH + AV + CERT',
          metric: '4 Compliance Checks',
          detail:
            'Before granting full network access, Network Access Control (NAC) evaluates endpoint posture: OS patch level, current AV/EDR version, active local firewall, and valid corporate device certificate.',
          examHint: 'Posture assessment checks device HEALTH—separate from user password authentication.',
        },
        {
          id: 'sn-quarantine',
          title: 'Quarantine VLAN Isolation & Remediation',
          badge: 'CONTAINMENT',
          packetLabel: 'REMEDIATION VLAN',
          metric: 'Auto Re-Check',
          detail:
            'Any non-compliant or infected host is automatically shunted into an isolated Quarantine VLAN that can reach only patch and AV update servers until it passes re-assessment.',
          examHint: 'Quarantine VLAN = restricted remediation network, NOT total bricking of the workstation.',
        },
      ],
      messerNotes: [
        {
          heading: 'Segmentation & NAC Essentials',
          bullets: [
            '3 Segmentation Modes: Physical (separate gear/air gap), Logical (VLANs), Virtual (cloud/hypervisor).',
            '3 Core Purposes: Performance optimization, Tiered Security (Users → App → DB), Regulatory Compliance (PCI DSS).',
            'NAC Posture Assessment checks OS patches, AV/EDR, host firewall, and device certificates → non-compliant devices land in Quarantine VLAN.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Do not confuse 802.1X authentication (verifying identity) with NAC Posture Assessment (checking patches, AV, local firewall, and device cert before releasing a host from the Quarantine VLAN).',
      quiz: {
        question:
          'A returning traveler connects a corporate laptop that missed two months of OS security updates. The network automatically restricts the laptop to a subnet that can only reach the internal patch server until updates finish. What mitigation is operating?',
        options: [
          'Application deny-listing',
          'NAC posture assessment with a Quarantine VLAN',
          'Full-disk BitLocker encryption',
          'Physical hardware decommissioning',
        ],
        correctIndex: 1,
        explanation:
          'Evaluating endpoint patch/AV health upon connection and isolating non-compliant machines in a remediation-only Quarantine VLAN is NAC Posture Assessment.',
      },
    },
    {
      id: '2.5-hardening-consoles',
      title: 'Concrete System Hardening & Patch Management',
      subtitle: 'Close Ports 0–65,535 (Nmap/NGFW), Change Defaults, Console MFA & Emergency Patches',
      column: 'system-host',
      color: 'teal',
      schemaType: 'stack',
      visualIcon: 'server',
      isMissingFromBase: true,
      hotspotCoords: { x: 83, y: 39 },
      summary:
        'Hardening shrinks every host’s exposed surface by closing unnecessary TCP/UDP ports, replacing vendor defaults, locking management consoles behind MFA, uninstalling bloatware, and applying timely patches.',
      videoTitle: 'Hardening Techniques',
      videoUrl: 'https://www.youtube.com/watch?v=wXoC46Qr_9Q',
      videoDuration: '12:11',
      steps: [
        {
          id: 'hc-ports',
          title: 'Closing Unused Ports (0–65,535 via Nmap & NGFW)',
          badge: 'PORT HARDENING',
          packetLabel: '0–65,535 AUDIT',
          metric: 'Nmap + NGFW',
          detail:
            'Every open listening port across TCP/UDP 0–65,535 increases risk. Disable unneeded services, verify exposed ports with Nmap scans, and restrict residual flows at the NGFW.',
          examHint: 'Use Nmap to audit open ports and shut down unnecessary daemons on the host.',
        },
        {
          id: 'hc-defaults',
          title: 'Change Default Creds & Secure Mgmt Consoles (MFA)',
          badge: 'ADMIN HYGIENE',
          packetLabel: 'CONSOLE MFA',
          metric: 'Zero Defaults',
          detail:
            'Replace default vendor configurations and passwords before deployment, restrict admin portals to management networks, and require MFA on every cloud and appliance management console.',
          examHint: 'Management consoles require both default-password removal AND strong MFA.',
        },
        {
          id: 'hc-soft-pwd',
          title: 'Remove Unused Software & Strong Password Policies',
          badge: 'SURFACE REDUCTION',
          packetLabel: 'MIN LENGTH + COMPLEX',
          metric: 'Least Functionality',
          detail:
            'Uninstall unused utilities, sample apps, and vendor bloatware so they never need emergency patching, and enforce minimum password length plus complexity policies across directories.',
          examHint: 'Removing unnecessary software eliminates future unpatched vulnerabilities permanently.',
        },
        {
          id: 'hc-patching',
          title: 'Scheduled & Out-of-Band Emergency Patching',
          badge: 'PATCH CADENCE',
          packetLabel: 'ROUTINE VS. OOB',
          metric: 'Test & Roll Out',
          detail:
            'Follow predictable monthly patch windows for routine fixes, but maintain an expedited Out-of-Band (emergency) patch workflow when critical zero-day exploits emerge in the wild.',
          examHint: 'Critical actively exploited flaws trigger Out-of-Band patches instead of waiting for Patch Tuesday.',
        },
      ],
      messerNotes: [
        {
          heading: 'Messer 2.5 Hardening Checklist',
          bullets: [
            'Close unused ports (0–65,535) and validate exposure with Nmap and NGFW rules.',
            'Change default configs/passwords and protect management consoles with MFA + IP filtering.',
            'Remove unnecessary software/services and enforce password minimum length & complexity.',
            'Combine scheduled patch cycles with Out-of-Band emergency patching for critical CVEs.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Blocking a port at the perimeter firewall does NOT replace host hardening—disable the unneeded service on the server itself so internal lateral attackers cannot reach it either.',
      quiz: {
        question:
          'An administrator runs Nmap against a newly provisioned web server and sees legacy Telnet (23) and FTP (21) services listening alongside HTTPS (443). What is the BEST hardening action?',
        options: [
          'Leave the services active and rename the host',
          'Disable and remove the unneeded Telnet and FTP services on the host, then verify closed ports with Nmap',
          'Enable wireless deauthentication protection',
          'Switch from BitLocker to EFS',
        ],
        correctIndex: 1,
        explanation:
          'Concrete host hardening disables unnecessary services and closes unused ports across 0–65,535, followed by Nmap verification.',
      },
    },
    {
      id: '2.5-host-firewall-edr-access',
      title: 'Host Firewall/HIPS, EDR & Least Privilege (Layer Fix)',
      subtitle: 'SYSTEM & HOST CONTROLS · Pre-Encryption Visibility, Behavioral Rollback & OS ACLs',
      column: 'system-host',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'shield',
      isExamTrap: true,
      hotspotCoords: { x: 18, y: 39 },
      summary:
        'Host firewalls, HIPS, EDR agents, and Least Privilege / OS ACLs operate directly at the System & Host and Access Control layers—seeing decrypted local traffic and stopping suspicious behavior automatically.',
      videoTitle: 'Mitigation Techniques',
      videoUrl: 'https://www.youtube.com/watch?v=Fc8ZJfmapbI',
      videoDuration: '6:51',
      steps: [
        {
          id: 'he-fix',
          title: 'Architecture Layer Fix (Host & Access Control)',
          badge: 'AUDIT FIX',
          packetLabel: 'CORRECT RING',
          metric: 'System / Host Layer',
          detail:
            'Unlike the base infographic (which misplaced Host Firewall/HIPS under App & Data, EDR under Governance, and Least Privilege under Network), SY0-701 groups these controls firmly at the Host and Access Control layers.',
          examHint: 'Host Firewall, HIPS, and EDR are Endpoint/Host technical controls—not Governance policies.',
        },
        {
          id: 'he-fw-hips',
          title: 'Host Firewall (Plaintext View) & HIPS Monitoring',
          badge: 'LOCAL GUARD',
          packetLabel: 'PRE-ENCRYPT VIEW',
          metric: 'Registry & Core OS',
          detail:
            'A Host Firewall inspects packets BEFORE outbound VPN/TLS encryption and AFTER inbound decryption. HIPS actively blocks host-level attacks by watching buffer overflows, registry edits, and core Windows folders.',
          examHint: 'Host firewalls see traffic in plaintext even when a network firewall only sees encrypted VPN tunnels.',
        },
        {
          id: 'he-edr',
          title: 'EDR Behavioral ML, Root-Cause & Auto-Rollback',
          badge: 'ENDPOINT RESPONSE',
          packetLabel: 'BEHAVIORAL ML',
          metric: 'Quarantine + Rollback',
          detail:
            'Endpoint Detection and Response (EDR) goes beyond static AV signatures using behavioral analysis, machine learning, process-tree root-cause analysis, automated host quarantine, rollback, and API automation.',
          examHint: 'Root-cause process trees and automated ransomware rollback are signature EDR capabilities.',
        },
        {
          id: 'he-lp',
          title: 'Least Privilege, Temp Elevation & OS File ACLs',
          badge: 'ACCESS CONTROL',
          packetLabel: 'MIN RIGHTS',
          metric: 'File/Folder ACLs',
          detail:
            'Enforce Least Privilege so daily accounts hold standard user rights—granting temporary elevation only when needed—and apply granular OS file/folder ACLs to stop malware from modifying system directories.',
          examHint: 'Temporary privilege elevation limits damage if a standard user clicks a malicious attachment.',
        },
      ],
      messerNotes: [
        {
          heading: 'Host Firewall, HIPS & EDR Distinctions',
          bullets: [
            'Host Firewall: Filters per-endpoint traffic before outbound encryption / after inbound decryption.',
            'HIPS: Watches host integrity—buffer overflows, Windows Registry changes, and protected OS folders.',
            'EDR: Behavioral analytics, ML, process monitoring, root-cause tracing, auto-quarantine/rollback, and API orchestration.',
            'Least Privilege + OS File/Folder ACLs + Temporary Elevation curb local privilege abuse.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Why deploy a Host Firewall if the company already owns an enterprise NGFW? Because the host firewall sees traffic BEFORE outbound encryption/VPN tunneling and protects roaming laptops off-network.',
      quiz: {
        question:
          'Why can a host-based firewall inspect and block malicious outbound application traffic from a remote laptop that a corporate perimeter firewall cannot inspect inside an encrypted VPN tunnel?',
        options: [
          'Host firewalls crack AES-256 keys in real time',
          'Host firewalls inspect traffic on the endpoint before outbound encryption and after inbound decryption',
          'Host firewalls operate exclusively at Layer 1 cabling',
          'Host firewalls replace the need for OS authentication',
        ],
        correctIndex: 1,
        explanation:
          'Sitting directly on the OS network stack, a host firewall examines traffic before it enters an encrypted tunnel (and after decryption on arrival).',
      },
    },
    {
      id: '2.5-encryption-scopes',
      title: '4 Defense-in-Depth Encryption Scopes',
      subtitle: 'File-Level (EFS), Full Disk (BitLocker/FileVault), Application (HTTPS) & Network (VPN)',
      column: 'app-data',
      color: 'orange',
      schemaType: 'stack',
      visualIcon: 'lock',
      isMissingFromBase: true,
      hotspotCoords: { x: 83, y: 71 },
      summary:
        'Objective 2.5 organizes encryption into four practical defensive scopes—File-Level, Full Disk, Application-Level, and Network-Level—working together in a Defense-in-Depth architecture.',
      videoTitle: 'Hardening Techniques',
      videoUrl: 'https://www.youtube.com/watch?v=wXoC46Qr_9Q',
      videoDuration: '12:11',
      steps: [
        {
          id: 'es-efs',
          title: '1. File-Level Encryption (Windows EFS)',
          badge: 'FILE SCOPE',
          packetLabel: 'EFS FOLDER',
          metric: 'Selective Protection',
          detail:
            'Encrypting File System (EFS) encrypts specific sensitive files or folders on disk transparently for an authorized OS user—ideal when selective data protection is needed on shared workstations.',
          examHint: 'Windows EFS = File/Folder-level encryption (distinct from full-volume BitLocker).',
        },
        {
          id: 'es-fde',
          title: '2. Full Disk Encryption (BitLocker / FileVault)',
          badge: 'VOLUME SCOPE',
          packetLabel: 'FDE AT REST',
          metric: 'Stolen Laptop Shield',
          detail:
            'Full Disk Encryption (Windows BitLocker, macOS FileVault) protects the entire storage drive at rest so a lost or stolen laptop cannot be read by booting external media or pulling the SSD.',
          examHint: 'Lost/stolen laptop data protection = Full Disk Encryption (BitLocker / FileVault).',
        },
        {
          id: 'es-https',
          title: '3. Application-Level Encryption (HTTPS)',
          badge: 'APP TRANSIT',
          packetLabel: 'TLS / HTTPS',
          metric: 'Browser ↔ Server',
          detail:
            'Application-level encryption such as HTTPS (HTTP over TLS) secures credentials, cookies, and form data traveling between a specific client application and web server.',
          examHint: 'HTTPS secures the specific web app session in transit without tunneling unrelated traffic.',
        },
        {
          id: 'es-vpn',
          title: '4. Network-Level Encryption (VPN) & Defense in Depth',
          badge: 'NETWORK TUNNEL',
          packetLabel: 'ALL-TRAFFIC VPN',
          metric: 'Layered Shields',
          detail:
            'Virtual Private Networks (VPNs) encrypt all network packets between a remote client or branch office and the corporate gateway—completing Defense in Depth alongside file, disk, and app encryption.',
          examHint: 'Defense in Depth stacks multiple independent layers so one control failure never exposes critical data.',
        },
      ],
      messerNotes: [
        {
          heading: 'Messer 2.5 Four Encryption Scopes',
          bullets: [
            'File-Level: Windows EFS for selective sensitive files/folders.',
            'Full Disk Encryption (FDE): Windows BitLocker and macOS FileVault against physical drive theft.',
            'Application-Level: HTTPS encrypting web application sessions in transit.',
            'Network-Level: VPN encrypting all traffic traversing untrusted networks.',
          ],
        },
      ],
      examTrap:
        'Match the exact scope to the scenario: stolen laptop hardware → BitLocker/FileVault (FDE); specific confidential folder on a shared PC → EFS (File-Level); coffee-shop remote traffic → VPN (Network).',
      quiz: {
        question:
          'A traveling consultant leaves a corporate macOS laptop in an airport lounge. Which of the four SY0-701 encryption scopes specifically prevents a thief from removing the SSD and reading company files?',
        options: [
          'Application-level HTTPS encryption',
          'Full Disk Encryption (FileVault)',
          'Network-level site-to-site VPN',
          'DNS sinkholing',
        ],
        correctIndex: 1,
        explanation:
          'Full Disk Encryption (macOS FileVault or Windows BitLocker) encrypts the entire storage volume at rest to defeat physical device theft.',
      },
    },
    {
      id: '2.5-allowlist-decommissioning',
      title: 'Application Allow/Deny Lists & EOL Decommissioning',
      subtitle: 'Default-Deny vs. Default-Allow, 4 Windows App Control Rules & Secure Media Disposal',
      column: 'app-data',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'filecheck',
      hotspotCoords: { x: 50, y: 55 },
      summary:
        'Application allow-listing blocks every unapproved binary using four Windows enforcement rules, while disciplined decommissioning removes unsupported EOSL systems and sanitizes or destroys retired media.',
      videoTitle: 'Mitigation Techniques',
      videoUrl: 'https://www.youtube.com/watch?v=Fc8ZJfmapbI',
      videoDuration: '6:51',
      steps: [
        {
          id: 'ad-lists',
          title: 'Allow Lists (Default-Deny) vs. Deny Lists (Default-Allow)',
          badge: 'EXECUTION POLICY',
          packetLabel: 'EXPLICIT PERMIT',
          metric: 'Stronger Zero-Day Stop',
          detail:
            'Deny Lists (blocklists, like traditional signature AV) permit everything except known bad items. Allow Lists invert that model to Default-Deny—blocking every executable unless explicitly approved.',
          examHint: 'Allow lists stop unknown zero-day binaries automatically; deny lists only stop known signatures.',
        },
        {
          id: 'ad-win4',
          title: '4 Windows Application Control Rules',
          badge: 'WINDOWS RULES',
          packetLabel: 'HASH · CERT · PATH · ZONE',
          metric: '4 Enforcement Keys',
          detail:
            'Windows enforces application control using four criteria: (1) File Hash (exact binary digest), (2) Digital Signature/Certificate (trusted publisher), (3) Directory/Path (e.g., Program Files), and (4) Network Zone.',
          examHint: 'Memorize all four Windows App Control rule types: Hash, Certificate, Path, Network Zone.',
        },
        {
          id: 'ad-eol',
          title: 'Decommissioning Unsupported EOSL Systems',
          badge: 'ASSET RETIREMENT',
          packetLabel: 'REMOVE LEGACY RISK',
          metric: 'Shrink Surface',
          detail:
            'Retiring End-of-Service-Life servers, switches, and workstations removes permanent unpatchable exposure from production networks before adversaries discover and exploit them.',
          examHint: 'Decommissioning eliminates the entire attack surface of aging EOSL hardware.',
        },
        {
          id: 'ad-sanitize',
          title: 'Sanitization: Wipe for Reuse vs. Physical Destruction',
          badge: 'DATA DISPOSAL',
          packetLabel: 'WIPE VS. SHRED',
          metric: 'Prevent Remanence',
          detail:
            'Before redeploying hardware internally, securely wipe/format drives to remove old data. For retired drives that held sensitive or regulated records, perform physical destruction (shredding, pulverizing, incineration).',
          examHint: 'Match disposal method to reuse vs. final retirement of sensitive media.',
        },
      ],
      messerNotes: [
        {
          heading: 'Application Control & Sanitization',
          bullets: [
            'Allow List = default-deny (strictest); Deny List = default-allow (blocks known bad like traditional AV).',
            '4 Windows App Control Rules: Hash, Digital Signature/Certificate, Directory/Path, Network Zone.',
            'Decommissioning: Wipe/format hardware slated for internal reuse; physically destroy retired sensitive storage media.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a publisher updates an approved utility frequently, a File Hash rule breaks on every patch—use a Digital Signature / Publisher Certificate rule instead.',
      quiz: {
        question:
          'An enterprise enforces Windows application allow-listing, but every time an approved accounting app receives a minor vendor patch, the strict File Hash rule blocks it from launching. Which of the four Windows allow-list rules fixes this securely?',
        options: [
          'Switching to an open deny list',
          'Digital Signature / Publisher Certificate rule',
          'Disabling UEFI Secure Boot',
          'Allowing execution from the user Downloads directory',
        ],
        correctIndex: 1,
        explanation:
          'A Digital Signature (Certificate) rule trusts any validly signed binary from that verified vendor across legitimate updates without permitting unsigned files.',
      },
    },
  ],
};

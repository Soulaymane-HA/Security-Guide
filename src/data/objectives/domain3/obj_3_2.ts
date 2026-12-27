import { ObjectiveModule } from '../../types';

export const OBJ_3_2: ObjectiveModule = {
  code: '3.2',
  domainNumber: 3,
  domainTitle: 'Security Architecture',
  domainWeight: '18%',
  title: 'Securing Enterprise Infrastructure',
  subtitle: 'L4/L7 Firewalls, WAF, UTM, Inline IPS vs. Passive IDS/TAP, VPN/SASE, Proxies, Jump Box & 802.1X',
  baseImagePath: '/images/3.2-Securing-Enterprise-Infrastructure.jpg',
  examFocus:
    'Distinguish Stateful L4 vs. L7 NGFW DPI vs. WAF (PCI DSS) vs. UTM, Inline Active IPS (Fail-Open/Fail-Closed) vs. Out-of-Band Passive IDS (SPAN/TAP), Forward vs. Reverse vs. Transparent/Open Proxy, Hardened Jump Server, SSL/IPsec/SD-WAN/SASE, and 802.1X EAP 3 roles.',
  auditCorrections: [
    {
      id: '3.2-c1',
      severity: 'typo',
      title: 'Fixed Jump Server Typo: "Admns" → "Admins" & Corrected Flow',
      detail:
        'Base graphic misspelled "Admns" on the Jump Server shield and routed the Forward Proxy arrow into the Jump Server. Corrected to "Admins" entering the Jump Server from outside/admin zones, while Forward Proxy serves outbound internal users.',
    },
    {
      id: '3.2-c2',
      severity: 'critical',
      title: 'Separated Inline Active IPS from Passive Out-of-Band IDS (SPAN/TAP)',
      detail:
        'Base graphic lumped IPS and TAP Sensors together inside one inline gateway. In SY0-701, IPS sits INLINE (active blocking, Fail-Open vs. Fail-Closed) while IDS/Collectors receive passive copies OUT-OF-BAND via Switch SPAN or Physical TAP.',
    },
    {
      id: '3.2-c3',
      severity: 'missing',
      title: 'Added UTM Drawbacks, L4 vs. L7 DPI, Explicit/Transparent/Open Proxy & 802.1X Roles',
      detail:
        'Incorporated Unified Threat Management (Layer 4 & performance hit), WAF PCI DSS mandate, SSL/TLS (TCP 443) vs. IPsec Site-to-Site encapsulation, 802.1X EAP (Supplicant/Authenticator/Auth Server), Honeypots, and Physical Cabling protection.',
    },
  ],
  concepts: [
    {
      id: '32-firewalls-waf-utm',
      title: 'Stateful L4, L7 NGFW DPI, WAF & UTM',
      subtitle: 'Packet Filtering, Deep Packet Inspection, App Layer & All-in-One Tradeoffs',
      column: 'Stage 1: Internet Edge',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'flame',
      isExamTrap: true,
      hotspotCoords: { x: 24, y: 58 },
      summary:
        'Enterprise perimeters layer OSI Layer 4 stateful filtering with Layer 7 Next-Generation Firewalls (NGFW DPI), PCI-mandated Web Application Firewalls (WAF), and compact UTM appliances for branch offices.',
      videoTitle: 'Firewall Types',
      videoUrl: 'https://www.youtube.com/watch?v=mq1HRM-zGtQ',
      videoDuration: '8:00',
      steps: [
        {
          id: 'l4-stateful',
          title: 'Stateful Layer 4 Firewall',
          badge: 'IPs · Ports · Session State',
          packetLabel: 'TCP/UDP L4',
          metric: 'Fast Port Rules',
          detail:
            'Inspects Layer 3 IPs and Layer 4 TCP/UDP port numbers while tracking active session state tables so legitimate return traffic is allowed automatically without static inverse rules.',
          examHint: 'L4 firewalls cannot tell whether traffic on TCP 443 is legitimate HTTPS banking or tunneled malware.',
        },
        {
          id: 'l7-ngfw-dpi',
          title: 'Layer 7 NGFW & Deep Packet Inspection (DPI)',
          badge: 'Application Layer Gateway',
          packetLabel: 'APP-ID DPI',
          metric: 'OSI Layer 7',
          detail:
            'Next-Generation Firewalls decrypt/inspect payload contents (DPI) at OSI Layer 7 to recognize specific applications (e.g., allow corporate Slack chat, block Slack file uploads) regardless of port number.',
          examHint: 'NGFW / Application Layer Gateway understands protocols and applications—not just TCP/UDP port numbers.',
        },
        {
          id: 'waf-pci',
          title: 'Web Application Firewall (WAF)',
          badge: 'HTTP/S · SQLi & XSS Shield',
          packetLabel: 'HTTP INSPECT',
          metric: 'PCI DSS Req.',
          detail:
            'Purpose-built reverse-proxy firewall analyzing HTTP/HTTPS requests to block SQL injection, Cross-Site Scripting (XSS), cookie tampering, and OWASP API attacks. Explicitly required by PCI DSS for public payment web apps.',
          examHint: 'See "SQLi", "XSS", "HTTP input filtering", or "PCI DSS web app" on the exam? Pick WAF!',
        },
        {
          id: 'utm-allinone',
          title: 'UTM (Unified Threat Management / Web Gateway)',
          badge: 'All-in-One Branch Box',
          packetLabel: 'MULTI-SVC',
          metric: 'Perf Hit / L4 Risk',
          detail:
            'Combines URL filtering, anti-malware, spam filter, WAN routing, IDS/IPS, QoS, and VPN in one appliance. Great for SMBs/branches, but enabling every module causes a major performance hit and some UTMs lag on deep L7 inspection.',
          examHint: 'UTM = All-in-One convenience with a Single Point of Failure and throughput performance hit when fully loaded.',
        },
      ],
      messerNotes: [
        {
          heading: 'Layer 4 vs. Layer 7 vs. WAF',
          bullets: [
            'L4 Firewall filters by IP, TCP/UDP port, and connection state only.',
            'L7 NGFW uses Deep Packet Inspection (DPI) to identify exact applications and user identities.',
            'WAF specializes in HTTP/HTTPS web payloads (SQLi, XSS) and satisfies PCI DSS Requirement 6.',
          ],
        },
        {
          heading: 'UTM / Web Security Gateway Tradeoffs',
          bullets: [
            'Bundles URL filter, AV, spam, WAN, IDS/IPS, QoS, and VPN into one box.',
            'Drawbacks: CPU/throughput performance hit and potential Layer 4 limitations compared to dedicated NGFW + WAF.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: A traditional L4 firewall allows TCP 443 even if the payload contains SQL Injection! Only a WAF (Web Application Firewall)—explicitly tied to PCI DSS—inspects HTTP parameters to block SQLi and XSS.',
      quiz: {
        question:
          'An online retailer processing credit cards must deploy a perimeter appliance specifically capable of parsing HTTP requests to block SQL injection and cross-site scripting (XSS) to maintain PCI DSS compliance. Which appliance fits BEST?',
        options: [
          'Layer 4 Stateful Packet Filter',
          'Web Application Firewall (WAF)',
          'Passive Network TAP with NetFlow',
          'Explicit Forward Caching Proxy',
        ],
        correctIndex: 1,
        explanation:
          'A Web Application Firewall (WAF) inspects Layer 7 HTTP/HTTPS payloads specifically to stop SQLi, XSS, and web attacks, and is explicitly required under PCI DSS for public web applications.',
      },
    },
    {
      id: '32-ips-ids-tap',
      title: 'Inline Active IPS vs. Passive Out-of-Band IDS (SPAN/TAP)',
      subtitle: 'Fail-Open vs. Fail-Closed, Port Mirroring, Physical TAPs & Collectors',
      column: 'Stage 3: Internal Gateway',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'radar',
      isExamTrap: true,
      hotspotCoords: { x: 54, y: 60 },
      summary:
        'Inline IPS sits directly in the wire to actively drop malicious frames (requiring a Fail-Open or Fail-Closed design choice), whereas Passive IDS and SIEM Collectors inspect copied traffic out-of-band via Switch SPAN or Physical TAPs.',
      videoTitle: 'Intrusion Prevention',
      videoUrl: 'https://www.youtube.com/watch?v=7QuYupuic3Q',
      videoDuration: '5:14',
      steps: [
        {
          id: 'inline-ips',
          title: 'Inline Active IPS (Prevention)',
          badge: 'In-Path Active Blocking',
          packetLabel: 'DROP / RESET',
          metric: 'Zero Bypass',
          detail:
            'Every packet physically traverses the IPS appliance before reaching the internal LAN. When a signature or anomaly matches, the IPS immediately drops the packet, resets the TCP session, or quarantines the source.',
          examHint: 'IPS = Prevention = Inline = Active. Because it sits in the data path, hardware failure affects live connectivity!',
        },
        {
          id: 'fail-open-closed',
          title: 'Fail-Open vs. Fail-Closed Modes',
          badge: 'Availability vs. Security',
          packetLabel: 'FAILURE POLICY',
          metric: 'High-Yield Trap',
          detail:
            'If an inline firewall/IPS loses power or crashes: Fail-Open bypasses inspection so traffic flows uninspected (prioritizes Availability, e.g., hospital life-safety); Fail-Closed drops ALL traffic (prioritizes Confidentiality/Security, e.g., defense vault).',
          examHint: 'Fail-Open = traffic passes uninspected. Fail-Closed = all traffic blocked completely.',
        },
        {
          id: 'passive-ids',
          title: 'Passive Out-of-Band IDS & SIEM Collectors',
          badge: 'Detect & Alert Only',
          packetLabel: 'ALERT -> SIEM',
          metric: 'Zero Latency',
          detail:
            'An Intrusion Detection System (IDS) sits out-of-band receiving a copy of network traffic. It alerts the SOC/SIEM Collector without adding latency or creating an inline outage risk, but it CANNOT block packets in transit.',
          examHint: 'IDS = Detection = Out-of-Band = Passive. Pair with Honeypots to lure and detect lateral attackers.',
        },
        {
          id: 'span-vs-tap',
          title: 'Switch SPAN (Port Mirror) vs. Physical TAP',
          badge: 'Traffic Replication Feeds',
          packetLabel: 'COPY STREAM',
          metric: 'SW vs. HW Tap',
          detail:
            'SPAN / Port Mirroring configures a switch CPU to copy frames to a sensor port (free, but can drop packets under heavy load). A Physical Network TAP is a dedicated inline hardware optical/copper splitter guaranteeing 100% lossless wire-speed copies.',
          examHint: 'Need guaranteed packet capture with zero dropped frames at full line rate? Choose a Physical TAP over SPAN!',
        },
      ],
      messerNotes: [
        {
          heading: 'IPS vs. IDS Placement Rules',
          bullets: [
            'IPS is INLINE (active) — blocks attacks, adds slight latency, must define Fail-Open or Fail-Closed.',
            'IDS is OUT-OF-BAND (passive) — listens to copied packets via SPAN or TAP, sends alerts to SIEM Collectors.',
          ],
        },
        {
          heading: 'SPAN vs. Physical TAP & Honeypots',
          bullets: [
            'SPAN (Port Mirror) runs in switch software and may drop packets during high utilization.',
            'Physical TAP splits light/electrical signal at Layer 1 for lossless visibility without software overhead.',
            'Honeypots act as decoy targets inside security zones to trigger high-fidelity IDS alerts.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never attach an IPS exclusively to a passive SPAN/TAP port expecting it to block attacks in transit—a passive tap only delivers a COPY! Active prevention requires INLINE placement, which immediately brings Fail-Open vs. Fail-Closed into play.',
      quiz: {
        question:
          'A financial trading firm requires zero packet loss when feeding a passive IDS and SIEM collector at 10 Gbps, and cannot risk switch CPU drops during market spikes. Which connectivity method should be deployed?',
        options: [
          'An inline Fail-Closed IPS bridge',
          'A Physical Network TAP',
          'A software-configured Switch SPAN / Port Mirror',
          'An Open Forward Proxy',
        ],
        correctIndex: 1,
        explanation:
          'A Physical Network TAP passively splits the physical copper or fiber signal at wire speed with zero switch CPU overhead and zero dropped packets—outperforming software SPAN mirrors under heavy load.',
      },
    },
    {
      id: '32-vpn-sdwan-sase',
      title: 'SSL/TLS & IPsec VPNs, SD-WAN & SASE',
      subtitle: 'Encrypted Tunnels, Encapsulation, Direct Cloud Routing & Cloud-Native Edge',
      column: 'Remote & Edge Access',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'globe',
      hotspotCoords: { x: 63, y: 26 },
      summary:
        'Modern remote and branch connectivity combines VPN Concentrators (SSL/TLS TCP 443 for clients, IPsec Tunnel Mode for site-to-site) with SD-WAN to eliminate data-center hairpinning and SASE for cloud-native edge security.',
      videoTitle: 'Secure Communication',
      videoUrl: 'https://www.youtube.com/watch?v=uU3e_ntg-3g',
      videoDuration: '9:55',
      steps: [
        {
          id: 'ssl-tls-vpn',
          title: 'VPN Concentrator & SSL/TLS Remote Access',
          badge: 'Client VPN · TCP 443',
          packetLabel: 'TLS TCP/443',
          metric: 'Firewall Friendly',
          detail:
            'A dedicated VPN Concentrator terminates thousands of remote-worker tunnels. SSL/TLS VPN runs over standard TCP port 443 (HTTPS), allowing traveling employees to connect reliably through hotel and airport firewalls.',
          examHint: 'SSL/TLS VPN (TCP 443) = ideal for remote/mobile client access across restrictive guest networks.',
        },
        {
          id: 'ipsec-s2s',
          title: 'IPsec Site-to-Site VPN & Encapsulation',
          badge: 'Branch-to-HQ Tunnel',
          packetLabel: 'ESP ENCAP',
          metric: 'OSI Layer 3',
          detail:
            'Connects permanent branch offices to headquarters over the public internet. IPsec Tunnel Mode encrypts and encapsulates the entire original IP packet inside a new outer IP header (ESP) between gateway routers/firewalls.',
          examHint: 'Site-to-Site permanent branch link + full packet encapsulation = IPsec Tunnel Mode.',
        },
        {
          id: 'sd-wan',
          title: 'SD-WAN (No More Hairpinning)',
          badge: 'App-Aware Cloud Routing',
          packetLabel: 'DIRECT CLOUD',
          metric: 'Multi-ISP Active',
          detail:
            'Traditional WANs forced branch SaaS traffic to "hairpin" back through HQ datacenters for inspection. SD-WAN dynamically routes cloud traffic directly over optimal broadband/LTE/MPLS links using centralized software policy.',
          examHint: 'SD-WAN solves data-center hairpinning latency and dynamically balances multiple ISP circuits.',
        },
        {
          id: 'sase',
          title: 'SASE (Secure Access Service Edge)',
          badge: 'SD-WAN + Cloud Security',
          packetLabel: 'ZERO TRUST EDGE',
          metric: 'Cloud-Native PoP',
          detail:
            'Merges SD-WAN networking directly with cloud-delivered security services (SWG, CASB, FWaaS, Zero Trust Network Access) at global edge PoPs closest to users—securing remote workers and branches uniformly.',
          examHint: 'SASE = Networking (SD-WAN) + Cloud-Native Security (ZTNA/SWG/FWaaS) converged at the cloud edge.',
        },
      ],
      messerNotes: [
        {
          heading: 'VPN Protocols Compared',
          bullets: [
            'SSL/TLS VPN uses TCP 443 (rarely blocked), ideal for client/browser/remote-user access.',
            'IPsec Site-to-Site uses ESP packet encapsulation to transparently link entire branch subnets to HQ.',
            'VPN Concentrators offload high-volume cryptographic tunnel termination from general firewalls.',
          ],
        },
        {
          heading: 'SD-WAN & SASE Evolution',
          bullets: [
            'SD-WAN eliminates costly MPLS lock-in and HQ datacenter hairpinning for cloud/SaaS apps.',
            'SASE converges SD-WAN connectivity with cloud-native security inspection close to every roaming user.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a scenario describes branch office users suffering latency because Microsoft 365 traffic is backhauled ("hairpinned") through headquarters before reaching the cloud, the SY0-701 answer is SD-WAN (or SASE when adding cloud-native Zero Trust inspection).',
      quiz: {
        question:
          'A retail chain wants to eliminate data-center hairpinning across 80 branch stores while unifying branch routing with cloud-delivered firewalling and Zero Trust access near every user. Which architecture delivers BOTH?',
        options: [
          'Layer 2 802.1X Port Security',
          'SASE (Secure Access Service Edge)',
          'Physical Air-Gapped Screened Subnet',
          'Explicit On-Premises Forward Proxy',
        ],
        correctIndex: 1,
        explanation:
          'SASE converges SD-WAN (eliminating hairpinning) with cloud-native security enforcement (FWaaS, SWG, ZTNA) delivered at edge PoPs closest to users and branches.',
      },
    },
    {
      id: '32-proxies-dmz-jump',
      title: 'Screened Subnet (DMZ), Proxies & Hardened Jump Server',
      subtitle: 'Load Balancers, Reverse vs. Forward/Transparent/Open Proxy & Bastion Admins',
      column: 'Stage 2 & 4: DMZ & Admin',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'server',
      isExamTrap: true,
      hotspotCoords: { x: 38, y: 56 },
      summary:
        'A Screened Subnet (DMZ) buffers public web servers behind a Reverse Proxy and Load Balancer, a Forward Proxy controls internal users going outbound to the internet, and a Hardened Jump Server funnels external Admins into sensitive internal zones.',
      videoTitle: 'Network Appliances',
      videoUrl: 'https://www.youtube.com/watch?v=WlOslEy3ztg',
      videoDuration: '11:56',
      steps: [
        {
          id: 'dmz-lb',
          title: 'Screened Subnet (DMZ) & Load Balancer',
          badge: 'Buffer Zone · SSL Offload',
          packetLabel: 'ACTIVE-ACTIVE LB',
          metric: 'Attack Surface ↓',
          detail:
            'The Screened Subnet (formerly DMZ) isolates public-facing web/mail servers between external and internal firewalls. Load Balancers distribute requests (Active-Active/Passive), perform TCP & SSL/TLS offloading, and execute L7 content switching.',
          examHint: 'SSL Offloading terminates TLS on the Load Balancer so backend web servers save CPU and security tools can inspect traffic.',
        },
        {
          id: 'reverse-proxy',
          title: 'Reverse Proxy (Protects Inbound Servers)',
          badge: 'Fronts Public Web Apps',
          packetLabel: 'INBOUND -> DMZ',
          metric: 'Hides Origin IPs',
          detail:
            'Sits on the server side in front of internal web servers. External internet users connect ONLY to the Reverse Proxy, which caches static content, terminates TLS, enforces WAF rules, and hides real backend server identities.',
          examHint: 'Reverse Proxy = protects SERVERS from inbound external internet clients.',
        },
        {
          id: 'forward-trans-open-proxy',
          title: 'Forward, Explicit, Transparent & Open Proxies',
          badge: 'Controls Outbound Users',
          packetLabel: 'LAN -> OUTBOUND',
          metric: 'Open Proxy = Risk!',
          detail:
            'Forward Proxy sits on the internal network mediating outbound user traffic to the internet (URL filtering, caching, NAT as a simple proxy). Explicit requires browser config; Transparent intercepts automatically. NEVER leave an Open Proxy exposed to the internet—attackers abuse it to hide attacks!',
          examHint: 'Forward Proxy = protects/filters INTERNAL USERS going outbound (NOT pointing to a Jump Server!).',
        },
        {
          id: 'jump-server',
          title: 'Hardened Jump Server (Bastion for Admins)',
          badge: 'Fixed: "Admins" Inbound Gate',
          packetLabel: 'MFA + SSH/RDP',
          metric: 'Audited Hop',
          detail:
            'A heavily hardened, minimal-service server placed in a Secure Administration Zone (fixing the base graphic’s "Admns" typo!). External or remote Admins authenticate with MFA to the Jump Server first, then hop to internal servers with full session logging.',
          examHint: 'Jump Server / Bastion Host = single hardened, audited entry point for Admins—drastically reducing attack surface.',
        },
      ],
      messerNotes: [
        {
          heading: 'Forward vs. Reverse vs. Transparent vs. Open Proxy',
          bullets: [
            'Forward Proxy: Mediates internal client outbound internet access (caching, access control, URL filtering).',
            'Reverse Proxy: Protects internal servers from inbound internet requests (hides backend IPs, TLS offload).',
            'Explicit Proxy needs client config; Transparent Proxy intercepts silently at the gateway; NAT is a simple proxy.',
            'Open Proxy: Misconfigured proxy accessible to anyone on the internet—major abuse/anonymization vulnerability.',
          ],
        },
        {
          heading: 'Load Balancer & Jump Server Nuances',
          bullets: [
            'Load Balancers support Active-Active/Active-Passive modes, TCP/SSL offloading, and content switching.',
            'Hardened Jump Server enforces attack surface reduction by blocking direct internet SSH/RDP to internal servers.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Direction matters! Forward Proxy protects/controls INTERNAL USERS heading OUTBOUND to the internet. Reverse Proxy protects INTERNAL SERVERS from INBOUND internet clients. And a Jump Server is the hardened bastion host external Admins log into before managing internal systems.',
      quiz: {
        question:
          'A security architect wants internal employees’ outbound web browsing automatically filtered and cached without configuring proxy settings on every workstation browser, while hiding internal server IPs from inbound customers. Which pair is needed?',
        options: [
          'Open Proxy for employees + Explicit Proxy for customers',
          'Transparent Forward Proxy for employees + Reverse Proxy for customers',
          'Reverse Proxy for employees + Jump Server for customers',
          'Physical TAP for employees + UTM for customers',
        ],
        correctIndex: 1,
        explanation:
          'A Transparent Forward Proxy intercepts and filters outbound employee web traffic without client-side configuration, while a Reverse Proxy sits in front of public servers to protect them from inbound clients.',
      },
    },
    {
      id: '32-8021x-cabling',
      title: '802.1X / EAP Port Security & Physical Cabling',
      subtitle: 'Supplicant, Authenticator, RADIUS/TACACS+ & Conference-Room Drop Protection',
      column: 'Stage 4: Internal NAC',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'key',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 74, y: 60 },
      summary:
        'IEEE 802.1X enforces Network Access Control (NAC) at every switch port and wireless AP using three EAP roles (Supplicant, Authenticator, Authentication Server), reinforced by disabling unused physical wall jacks and air-gapping critical vaults.',
      videoTitle: 'Port Security',
      videoUrl: 'https://www.youtube.com/watch?v=QhLQ6J4satw',
      videoDuration: '3:50',
      steps: [
        {
          id: 'supplicant',
          title: '1. Supplicant (Endpoint Device)',
          badge: 'Client Requesting Access',
          packetLabel: 'EAPOL REQ',
          metric: 'Laptop / Phone',
          detail:
            'The endpoint device (laptop, desktop, IP phone, mobile client) running an 802.1X client that plugs into a wall jack or joins corporate Wi-Fi and supplies credentials or a device certificate via EAP.',
          examHint: 'Supplicant = the device asking to get ON the network.',
        },
        {
          id: 'authenticator',
          title: '2. Authenticator (Switch / Wireless AP)',
          badge: 'Port Gatekeeper',
          packetLabel: 'PORT BLOCKED',
          metric: '802.1X Switch/AP',
          detail:
            'The network access device (managed switch port or enterprise WAP) that keeps the port logically blocked—allowing ONLY EAP authentication frames to pass—until the backend server approves access.',
          examHint: 'Authenticator does NOT store user passwords; it relays EAP traffic and opens/closes the gate.',
        },
        {
          id: 'auth-server',
          title: '3. Authentication Server (RADIUS / LDAP / AD)',
          badge: 'Identity Verifier',
          packetLabel: 'RADIUS ACCEPT',
          metric: 'RADIUS · TACACS+',
          detail:
            'Central backend database (RADIUS, LDAP, TACACS+, or Kerberos/Active Directory) validates user/device credentials and instructs the Authenticator to unlock the port and assign the correct VLAN (or Quarantine VLAN).',
          examHint: 'Memorize the 3 roles: Supplicant (client) → Authenticator (switch/AP) → Authentication Server (RADIUS/AD).',
        },
        {
          id: 'cabling-zones',
          title: 'Physical/Logical Cabling & Security Zones',
          badge: 'Conference Drops · Air Gap',
          packetLabel: 'PORT SHUTDOWN',
          metric: 'Zero Rogue Plugs',
          detail:
            'Unattended Ethernet jacks in lobbies and conference rooms invite rogue laptops. Admins administratively shut down unused switch ports, enforce 802.1X NAC, segregate VLANs/Security Zones, and physically air-gap ultra-sensitive vaults.',
          examHint: 'Conference-room wall drops + rogue laptop threat = disable unused ports + enforce 802.1X NAC.',
        },
      ],
      messerNotes: [
        {
          heading: 'IEEE 802.1X & EAP 3-Role Architecture',
          bullets: [
            'EAP (Extensible Authentication Protocol) provides the authentication framework across wired and wireless LANs.',
            'Supplicant = client endpoint; Authenticator = switch or AP enforcing port state; Authentication Server = RADIUS, LDAP, TACACS+, or Kerberos/AD.',
          ],
        },
        {
          heading: 'Physical & Logical Infrastructure Hardening',
          bullets: [
            'Protect physical cabling in lobbies/conference rooms by disabling unused switch ports and enforcing NAC.',
            'Combine VLAN segmentation, formal Security Zones, Attack Surface Reduction, and Air-Gapped vaults for defense in depth.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Students frequently mix up Authenticator and Authentication Server! The switch or wireless AP is the AUTHENTICATOR (the bouncer at the door), while RADIUS / Active Directory / TACACS+ is the AUTHENTICATION SERVER (the guest list database).',
      quiz: {
        question:
          'A visitor plugs a rogue laptop into an active Ethernet jack in an unattended conference room. With IEEE 802.1X enabled, which component holds the switch port blocked while relaying EAP credentials to the RADIUS server?',
        options: [
          'The Supplicant',
          'The Authenticator',
          'The Authentication Server',
          'The Reverse Proxy',
        ],
        correctIndex: 1,
        explanation:
          'In 802.1X, the switch (or wireless AP) acts as the Authenticator—keeping the port closed to regular traffic while forwarding EAP authentication frames to the Authentication Server (RADIUS/AD).',
      },
    },
  ],
};

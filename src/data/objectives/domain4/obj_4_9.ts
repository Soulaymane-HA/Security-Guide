import { ObjectiveModule } from '../../types';

export const OBJ_4_9: ObjectiveModule = {
  code: '4.9',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.9: DATA SOURCES FOR INVESTIGATIONS',
  subtitle: 'Network/Host Logs, Real-Time Dashboards vs. SIEM Reports, Wireshark 3-Pane PCAP & 4 Metadata Types',
  baseImagePath: '/images/4.9-Data-Sources-for-Investigations.jpg',
  examFocus:
    'Correlate NGFW/Snort IPS/Switch/Router/AP logs and OS `/var/log` with NTP-synced SIEM Selective Logging; distinguish Real-Time Security Dashboards (excludes long-term history!) from Automated SIEM Reports, inspect Wireshark’s 3 panes vs. NetFlow, and master all 4 Metadata types (Photo EXIF GPS, Browser, Office Docs, Email Headers).',
  auditCorrections: [
    {
      id: '4.9-c1',
      severity: 'typo',
      title: 'Broadened "Automated Compliance Reports" -> "Automated SIEM Reports"',
      detail:
        'Automated SIEM reports support broad operational security investigations—not solely compliance audits. Watch for Messer’s two big caveats: querying terabytes incurs heavy CPU/time cost, and automated reports are useless if left unread in email inboxes.',
    },
    {
      id: '4.9-c2',
      severity: 'missing',
      title: 'Added Network Infrastructure Logs (Switch/Router/AP) & Snort IPS Mechanics',
      detail:
        'Added Switch, Router, and Wireless AP logs (routing table changes, AP auth failures, switch auto-blocking Gigabit port 8 for 60s during a TCP SYN flood), Snort IPS fields, Linux/macOS `/var/log`, and Vulnerability Scan log findings (world-readable NFS, missing host FW/AV, guest access).',
    },
    {
      id: '4.9-c3',
      severity: 'missing',
      title: 'Added Real-Time Dashboard Exclusion Rule, Wireshark 3-Pane Split & All 4 Metadata Types',
      detail:
        'Clarified that Security Dashboards intentionally display current real-time posture and EXCLUDE long-term historical data; added Wireshark Summary vs. Detail vs. Raw Bytes panes; and expanded metadata beyond email headers to Mobile Photos (EXIF GPS), Web Browsers, and Word/Excel Documents.',
    },
  ],
  concepts: [
    {
      id: '49-network-infra-logs',
      title: 'Firewall/NGFW, Snort IPS, Switch/Router/AP & OS `/var/log` Collectors',
      subtitle: 'Perimeter, Layer-2/3 Infrastructure, Snort Signatures, Host Event Logs & Vuln Scan Outputs',
      column: 'Network & Host Logs',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'network',
      hotspotCoords: { x: 18, y: 40 },
      summary:
        'Investigations fuse logs across every architectural layer: Firewall/NGFW Layer-7 app & DNS sinkhole logs, Snort IPS alerts, Switch/Router/Wireless AP logs (routing changes & SYN auto-blocking), OS `/var/log` & Windows Event Logs, and Vulnerability Scan logs.',
      videoTitle: 'Log Data',
      videoUrl: 'https://www.youtube.com/watch?v=EDru1LTYDJw',
      videoDuration: '13:41',
      steps: [
        {
          id: '49-nl-1',
          title: 'Firewall & NGFW Logs (L7 App, URL & DNS Sinkhole)',
          badge: 'FW / NGFW',
          packetLabel: 'ALLOW / DENY',
          metric: 'App + MAC + URL',
          detail:
            'Stateful firewalls log src/dst IP, ports, NAT translations, and allow/deny dispositions. Next-Generation Firewalls (NGFWs) enrich logs with Layer-7 application names, blocked URL categories, client MAC addresses, and internal hosts hitting DNS sinkholes.',
          examHint: 'NGFW logs add application identity, URL categories, MAC address, and DNS sinkhole visibility.',
        },
        {
          id: '49-nl-2',
          title: 'Snort IPS / IDS Signature & Anomaly Logs',
          badge: 'SNORT IPS',
          packetLabel: 'SID-ALERT',
          metric: 'Inline Drop',
          detail:
            'Intrusion Prevention Systems like Snort log exact rule IDs (SID), attack classification, priority, protocol, source/destination IPs and ports, and whether the malicious payload was alerted or actively dropped inline.',
          examHint: 'Snort IPS logs pinpoint known exploit signatures and blocked attack payloads.',
        },
        {
          id: '49-nl-3',
          title: 'Switch, Router & Wireless AP Infrastructure Logs',
          badge: 'INFRA LOGS',
          packetLabel: 'GI0/8 BLOCK',
          metric: '60s SYN Block',
          detail:
            'Network infrastructure logs expose attacks invisible to servers: Routers log unexpected routing table changes, Wireless APs log failed 802.1X/WPA3 auth surges, and Switches log port-level attacks—such as auto-blocking Gigabit port 8 for 60 seconds during a TCP SYN flood!',
          examHint: 'Messer’s classic Switch log example: detecting a port-level TCP SYN flood and auto-blocking Gigabit port 8 for 60 seconds.',
        },
        {
          id: '49-nl-4',
          title: 'OS `/var/log`, Windows Events & Vulnerability Scan Logs',
          badge: 'HOST + VULN',
          packetLabel: '/VAR/LOG',
          metric: 'Service Stops',
          detail:
            'Inspect Windows Event Logs (Security, System, Application) and Linux/macOS `/var/log` for unexpected disabling of system services or auth failures. Pair with Vulnerability Scan logs exposing missing host firewalls/AV, enabled guest accounts, world-readable NFS shares, and EOL operating systems.',
          examHint: 'An unexpectedly disabled system service in `/var/log` or Windows System logs is a top malware tampering indicator.',
        },
      ],
      messerNotes: [
        {
          heading: 'Network, Endpoint & Vulnerability Log Data (Messer 4.9)',
          bullets: [
            'NGFW logs: L7 application name, URL categories, MAC addresses, DNS sinkhole hits, allow/deny rules.',
            'Snort IPS logs: rule signature IDs, attack type, src/dst IP+port, inline block status.',
            'Switch/Router/AP logs: routing table changes, Wi-Fi auth failures, port-level TCP SYN flood auto-blocking (e.g., Gigabit port 8 blocked 60s).',
            'OS & Vuln logs: Linux/macOS `/var/log`, Windows Event Logs, unexpectedly disabled services; vuln scans flagging missing AV/FW, guest access, world-readable NFS shares, and unsupported OSes.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Don’t overlook Layer-2/3 infrastructure logs! Unexpected routing table changes (Router), Wi-Fi auth storms (AP), and port-level SYN flood auto-shutdowns (Switch) live in network device logs—not endpoint AV.',
      quiz: {
        question:
          'An investigator notices a brief 60-second outage on a single workstation cubicle and finds a log entry reading "TCP SYN flood detected — GigabitEthernet0/8 blocked for 60 seconds." Which data source generated this log?',
        options: [
          'A Word document metadata property sheet',
          'A network infrastructure switch log',
          'An automated SIEM compliance report',
          'An external STIX/TAXII threat intelligence feed',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer highlights switch infrastructure logs recording port-level attacks such as a TCP SYN flood triggering an automatic 60-second block on Gigabit port 8.',
      },
    },
    {
      id: '49-siem-dashboards-reports',
      title: 'SIEM Selective Logging, Real-Time Dashboards & Automated Reports',
      subtitle: 'NTP Time Sync, Dashboard Real-Time Scope (No Long-Term History!) & TB Query/Inbox Caveats',
      column: 'Dashboards & SIEM Reports',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'radar',
      isExamTrap: true,
      hotspotCoords: { x: 82, y: 40 },
      summary:
        'Effective SIEM investigations balance Selective Logging with NTP clock sync—and separate Real-Time Security Dashboards (current status ONLY, excluding long-term history) from Automated SIEM Reports (powerful when narrowly scoped and actually read!).',
      videoTitle: 'Log Data',
      videoUrl: 'https://www.youtube.com/watch?v=EDru1LTYDJw',
      videoDuration: '13:41',
      steps: [
        {
          id: '49-sd-1',
          title: 'NTP Synchronization & SIEM Selective Logging',
          badge: 'SELECTIVE LOG',
          packetLabel: 'NTP + FILTER',
          metric: 'Cut Log Noise',
          detail:
            'Every log collector must synchronize timestamps via NTP so cross-device event timelines align to the millisecond. Because full verbose logging generates terabytes daily, teams apply **selective logging**—ingesting high-value security events while filtering redundant chatter.',
          examHint: 'Selective logging prevents storage exhaustion and alert overload while preserving critical forensic events.',
        },
        {
          id: '49-sd-2',
          title: 'Security Dashboards = Real-Time Current Status ONLY',
          badge: 'DASHBOARDS',
          packetLabel: 'LIVE STATUS',
          metric: 'NO Long History!',
          detail:
            'SOC wallboard Security Dashboards intentionally display live, current-moment posture (active alerts, top blocked IPs, current traffic spikes). They deliberately EXCLUDE long-term historical data because compiling months of terabyte archives creates severe lag.',
          examHint: 'CRITICAL SY0-701 RULE: Security Dashboards show current real-time status and exclude long-term historical trends!',
        },
        {
          id: '49-sd-3',
          title: 'Automated SIEM Reports & Terabyte Query CPU Cost',
          badge: 'AUTO REPORTS',
          packetLabel: 'NARROW QUERY',
          metric: 'CPU / Time Cost',
          detail:
            'Automated SIEM Reports run scheduled queries for investigations, operations, and compliance. Engineers must scope report queries tightly—running broad searches across terabytes of stored logs consumes massive SIEM CPU cycles and takes hours to compile.',
          examHint: 'Scope Automated SIEM Reports narrowly to avoid hammering SIEM CPU across terabytes of data.',
        },
        {
          id: '49-sd-4',
          title: 'The Unread-Inbox Caveat & Timeline Correlation',
          badge: 'ACTIONABLE',
          packetLabel: 'ANALYST READ',
          metric: 'Zero Blind Spots',
          detail:
            'An automated report emailed daily to an unmonitored inbox delivers zero security value! Effective teams assign named reviewers, pair real-time dashboards with targeted scheduled reports, and reconstruct unified NTP-synced attack timelines.',
          examHint: 'Automated reports are completely worthless if ignored in an unread email folder.',
        },
      ],
      messerNotes: [
        {
          heading: 'Dashboards vs. Automated SIEM Reports (Messer 4.9)',
          bullets: [
            'Selective Logging: deliberately filter massive enterprise telemetry so SIEM storage focuses on actionable security events.',
            'Security Dashboards: built for real-time current status on SOC screens; intentionally EXCLUDE long-term historical data due to compilation latency.',
            'Automated SIEM Reports: broadened beyond compliance; require narrow queries (broad TB queries spike CPU/runtime) and active human review (useless if unread in an inbox).',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a question asks why a SOC Security Dashboard does not show 18-month historical trendlines, remember Prof Messer’s rule: Security Dashboards intentionally display CURRENT real-time status and exclude long-term history to avoid compilation lag!',
      quiz: {
        question:
          'A SOC manager complains that adding 12 months of historical correlation charts directly onto the live wallboard Security Dashboard causes the screen to freeze for minutes. Why do Security Dashboards normally exclude long-term historical data?',
        options: [
          'SIEM platforms cannot store logs longer than 24 hours',
          'Security Dashboards are designed to display current real-time status; querying terabytes of historical data introduces heavy compilation lag and CPU overhead',
          'NTP cannot synchronize timestamps older than 30 days',
          'Wireshark PCAP files automatically overwrite SIEM dashboards',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer explains that Security Dashboards focus on current, real-time status and intentionally exclude long-term historical datasets because compiling massive terabyte queries causes heavy CPU load and delay.',
      },
    },
    {
      id: '49-pcap-wireshark-netflow',
      title: 'Packet Captures (Wireshark 3-Pane) vs. NetFlow Records',
      subtitle: 'Summary Pane, Protocol Detail Tree, Raw Hex/ASCII Bytes & Flow Metadata Trade-Offs',
      column: 'PCAP & NetFlow',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'terminal',
      hotspotCoords: { x: 18, y: 54 },
      summary:
        'Network investigators choose between full Packet Captures (PCAPs inspected in Wireshark’s 3 panes: Summary, Protocol Detail, and Raw Bytes) for deep payload proof, and lightweight NetFlow records for fast, enterprise-wide conversation visibility.',
      videoTitle: 'Log Data',
      videoUrl: 'https://www.youtube.com/watch?v=EDru1LTYDJw',
      videoDuration: '13:41',
      steps: [
        {
          id: '49-pw-1',
          title: 'Wireshark Top Pane: Packet Summary List',
          badge: 'PANE 1: SUMMARY',
          packetLabel: 'FRAME LIST',
          metric: '1 Line / Packet',
          detail:
            'The top Wireshark pane lists every captured frame sequentially—showing frame number, timestamp, Source IP, Destination IP, Protocol (TCP, TLS, DNS, HTTP), Length, and a one-line Info summary for rapid scanning.',
          examHint: 'Top pane = high-level Summary list of all captured packets.',
        },
        {
          id: '49-pw-2',
          title: 'Wireshark Middle Pane: Protocol Detail Tree',
          badge: 'PANE 2: DETAIL',
          packetLabel: 'OSI DECODE',
          metric: 'Layer-by-Layer',
          detail:
            'Clicking any frame expands its full layered protocol decode in the Detail pane: Frame metadata, Ethernet II MAC headers, IPv4/IPv6 fields, TCP flags/sequence numbers/ports, and application headers (HTTP URI, DNS query, TLS SNI).',
          examHint: 'Middle pane = expandable Detail view decoding every header field of the selected packet.',
        },
        {
          id: '49-pw-3',
          title: 'Wireshark Bottom Pane: Raw Hex & ASCII Bytes',
          badge: 'PANE 3: BYTES',
          packetLabel: 'HEX + ASCII',
          metric: 'Exact Payload',
          detail:
            'The bottom pane exposes the exact hexadecimal and ASCII byte stream of the selected frame—allowing forensic analysts to verify cleartext credentials, extract transferred files, or prove malware C2 payloads.',
          examHint: 'Bottom pane = raw hexadecimal and ASCII payload bytes.',
        },
        {
          id: '49-pw-4',
          title: 'PCAP (Full Payload) vs. NetFlow (Metadata Only)',
          badge: 'PCAP vs NETFLOW',
          packetLabel: 'PAYLOAD vs FLOW',
          metric: 'Depth vs Scale',
          detail:
            'PCAP records every single byte of packet payload—essential for proving exact stolen content, but enormous to store at 10+ Gbps. NetFlow records only conversation summaries (src/dst IP, ports, protocol, duration, byte/packet counts)—tiny footprint ideal for spotting exfiltration spikes across the entire WAN.',
          examHint: 'Need exact payload bytes/files? Use PCAP/Wireshark. Need lightweight who-talked-to-whom & byte volume? Use NetFlow!',
        },
      ],
      messerNotes: [
        {
          heading: 'Wireshark Inspection & NetFlow Comparison',
          bullets: [
            'Wireshark Top Pane (Summary): sequential one-line packet list (No., Time, Source, Dest, Protocol, Info).',
            'Wireshark Middle Pane (Detail): structured OSI layer-by-layer header tree for the highlighted frame.',
            'Wireshark Bottom Pane (Bytes): raw hex + ASCII payload inspection.',
            'PCAP captures full packet payload (high storage, deep proof); NetFlow captures conversation metadata (low storage, Top Talkers & exfiltration volume detection).',
          ],
        },
      ],
      examTrap:
        'Exam Trap: NetFlow CANNOT show you the contents of a stolen file or HTTP body—it only logs flow metadata (IPs, ports, protocols, byte counts). To reconstruct actual payload contents, you MUST capture PCAPs!',
      quiz: {
        question:
          'An analyst needs to inspect the exact cleartext HTTP POST body sent by a compromised workstation to prove which customer fields were exfiltrated. Which data source provides this level of detail?',
        options: [
          'NetFlow conversation summary records',
          'A raw Packet Capture (PCAP) inspected in Wireshark’s Detail and Bytes panes',
          'An NTP clock synchronization status log',
          'A wireless AP authentication failure counter',
        ],
        correctIndex: 1,
        explanation:
          'Only a full Packet Capture (PCAP) records the actual packet payload bytes; NetFlow records only flow metadata (IPs, ports, protocol, byte counts) without payload contents.',
      },
    },
    {
      id: '49-metadata-evidence',
      title: '4 Forensic Metadata Categories (Photo, Browser, Office, Email)',
      subtitle: 'EXIF GPS Coordinates, Browser Telemetry, Word/Excel Author Properties & Email Headers',
      column: 'Metadata Evidence',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'database',
      isMissingFromBase: true,
      hotspotCoords: { x: 50, y: 54 },
      summary:
        'Metadata ("data about data") hides decisive forensic clues across four Prof Messer 4.9 categories: Mobile Photos (EXIF device + GPS coordinates), Web Browsers (OS/browser/IP), Word/Excel Documents (author, address, phone, title), and Email Headers (SMTP hops & SPF/DKIM/DMARC).',
      videoTitle: 'Log Data',
      videoUrl: 'https://www.youtube.com/watch?v=EDru1LTYDJw',
      videoDuration: '13:41',
      steps: [
        {
          id: '49-md-1',
          title: 'Mobile Photo Metadata (EXIF Device & GPS)',
          badge: 'PHOTO EXIF',
          packetLabel: 'LAT / LON GPS',
          metric: 'Exact Location',
          detail:
            'Smartphone photos embed Exchangeable Image File Format (EXIF) metadata recording the exact phone model, camera lens, capture timestamp, and precise GPS latitude/longitude coordinates—capable of pinpointing where a leaked photo was snapped.',
          examHint: 'Mobile photo EXIF tags reveal both device model and exact GPS coordinates unless stripped.',
        },
        {
          id: '49-md-2',
          title: 'Web Browser Metadata (OS, Browser & Client IP)',
          badge: 'BROWSER META',
          packetLabel: 'USER-AGENT',
          metric: 'Client Profile',
          detail:
            'Every HTTP/HTTPS request leaks rich browser metadata to web servers and proxy logs: client IP address, Operating System version, browser vendor/build, language preferences, referring URL, and session cookies—helping identify compromised or rogue user agents.',
          examHint: 'Web server & proxy logs capture browser metadata (OS, browser version, IP) on every page request.',
        },
        {
          id: '49-md-3',
          title: 'Word & Spreadsheet Document Metadata',
          badge: 'OFFICE DOCS',
          packetLabel: 'AUTHOR + ORG',
          metric: 'Hidden Props',
          detail:
            'Word documents, Excel spreadsheets, and PDFs embed hidden file properties: original author name, company, street address, phone number, document title, last modifier, revision count, and local directory paths—often revealing insider leaks or attacker build machines.',
          examHint: 'Document metadata can expose author name, address, phone number, and title even when omitted from visible page text.',
        },
        {
          id: '49-md-4',
          title: 'Email Header Metadata (SMTP Hops & Auth Verdicts)',
          badge: 'EMAIL HEADERS',
          packetLabel: 'RECEIVED: HOP',
          metric: 'Read Bottom-Up',
          detail:
            'Raw email headers trace the true delivery route from bottom (originating server) to top (recipient mailbox) via `Received:` hops, exposing true sender IP, `Return-Path`, `Message-ID`, and `Authentication-Results` for SPF, DKIM, and DMARC spoofing verification.',
          examHint: 'Always read email `Received:` headers from BOTTOM to TOP to trace the originating mail server!',
        },
      ],
      messerNotes: [
        {
          heading: 'All 4 Prof Messer 4.9 Metadata Types',
          bullets: [
            'Mobile Photos: EXIF data stores smartphone model, timestamp, and exact GPS coordinates.',
            'Web Browsers: exposes client OS, browser version, referrer, and IP address in web/proxy logs.',
            'Word & Spreadsheet Documents: embeds author name, company, address, phone number, and title inside hidden properties.',
            'Email Headers: reveals originating SMTP server IP, full `Received:` hop chain (read bottom-to-top), and SPF/DKIM/DMARC verdicts.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Students often remember ONLY email headers for metadata! SY0-701 also tests Mobile Photo EXIF GPS coordinates, Web Browser metadata (OS/browser/IP), and Office Word/Excel embedded author/address/phone metadata.',
      quiz: {
        question:
          'An investigator receives a leaked prototype photo uploaded anonymously to a public forum and wants to determine the physical location and smartphone model used to capture the image. Which investigation data source should the investigator examine first?',
        options: [
          'Switch GigabitEthernet port SYN flood logs',
          'Mobile photo EXIF metadata (camera model and embedded GPS coordinates)',
          'Snort IPS signature rule IDs',
          'NetFlow Top-10 talker byte totals',
        ],
        correctIndex: 1,
        explanation:
          'Mobile photo EXIF metadata commonly embeds the smartphone model, capture timestamp, and precise GPS latitude/longitude coordinates.',
      },
    },
  ],
};

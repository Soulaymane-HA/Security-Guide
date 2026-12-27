import { ObjectiveModule } from '../../types';

export const OBJ_2_2: ObjectiveModule = {
  code: '2.2',
  domainNumber: 2,
  domainTitle: 'THREATS, VULNERABILITIES & MITIGATIONS',
  domainWeight: '22%',
  title: 'OBJECTIVE 2.2: THREAT VECTORS & ATTACK SURFACES',
  subtitle: 'Message/Web, SVG & File Vectors, Social Engineering, Network Surfaces & Supply Chain Entry',
  baseImagePath: '/images/2.2-Threat-Vectors-and-Attack-Surfaces.jpg',
  examFocus:
    'Attack surfaces are the exposed entry points (ports, defaults, forgotten systems, web apps); threat vectors are the paths attackers take—including SVG XML/JS files, PDFs/macros, brand impersonation, disinformation lifecycles, watering holes, VoIP spam, and compromised MSPs.',
  auditCorrections: [
    {
      id: '2.2-c1',
      severity: 'missing',
      title: 'Added SVG (XML/JavaScript) & File-Based Threat Vectors',
      detail:
        'The base image omits SVG image vectors (XML files capable of running browser scripts) alongside PDFs, ZIP/RAR archives, Office macros, executables, and browser add-ins.',
    },
    {
      id: '2.2-c2',
      severity: 'missing',
      title: 'Added Brand Impersonation, Typosquatting & 5-Step Disinformation Lifecycle',
      detail:
        'Supplements general Security+ labels (Quishing, Scarcity) with Messer’s core 2.2 vectors: fake branded sites, typosquatted FQDNs, influence campaigns, and independent callback verification.',
    },
    {
      id: '2.2-c3',
      severity: 'missing',
      title: 'Added Agentless Web Apps, VoIP Spam/War Dialing & Forgotten Systems',
      detail:
        'Highlights single-point risk of browser-based agentless apps, telephony abuse, and mitigating unsupported/forgotten systems via asset inventory and periodic network scans.',
    },
  ],
  concepts: [
    {
      id: '2.2-message-web-vectors',
      title: 'Messaging, Telephony, Agentless Web & Watering Holes',
      subtitle: 'Email/SMS/IM, VoIP Spam, War Dialing, Centralized Web Apps & Compromised Sites',
      column: 'message-web',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'globe',
      hotspotCoords: { x: 18, y: 38 },
      summary:
        'Attackers abuse everyday communication channels—email, SMS, instant messaging, VoIP, and trusted websites—to reach users directly or infect every browser connecting to a compromised web app.',
      videoTitle: 'Common Threat Vectors',
      videoUrl: 'https://www.youtube.com/watch?v=4lAbGpTDZ18',
      videoDuration: '17:14',
      steps: [
        {
          id: 'mw-msg',
          title: 'Email Phishing, Smishing & IM/DM Channels',
          badge: 'MESSAGE VECTORS',
          packetLabel: 'SMTP / SMS / IM',
          metric: 'Direct User Reach',
          detail:
            'Phishing uses email, Smishing abuses SMS text messages, and IM/DM campaigns deliver deceptive links across workplace chat or social platforms.',
          examHint: 'Know exact channel names: Phishing (email), Smishing (SMS), Vishing (voice).',
        },
        {
          id: 'mw-telephony',
          title: 'VoIP Spam, War Dialing & Messaging DoS',
          badge: 'TELEPHONY VECTORS',
          packetLabel: 'VOIP / PSTN',
          metric: 'Automated Calls',
          detail:
            'Threat actors blast Spam over Internet Telephony (VoIP spam), run war dialing sweeps to discover legacy modems, or flood messaging gateways to cause denial of service.',
          examHint: 'VoIP spam and war dialing remain testable SY0-701 telephony vectors.',
        },
        {
          id: 'mw-agentless',
          title: 'Agentless / Web-Based Application Risk',
          badge: 'WEB SURFACE',
          packetLabel: 'BROWSER CLIENT',
          metric: '1 Server → All Users',
          detail:
            'Agentless systems run inside a standard web browser with no local client installed—making deployment easy, but meaning one compromised web server can impact every connecting user.',
          examHint: 'Zero local installation = centralized exposure if the web server is breached.',
        },
        {
          id: 'mw-watering',
          title: 'Watering Hole Attacks & Defense in Depth',
          badge: 'TARGETED WEB',
          packetLabel: 'FW + IPS + AV',
          metric: 'Bypasses Phishing Training',
          detail:
            'In a watering hole attack (such as the 2017 Polish/Mexican/Uruguayan bank compromise), attackers infect a third-party site visited by a target group. Defend with Firewall + IPS + Endpoint AV.',
          examHint: 'Because users visit a real trusted site voluntarily, awareness training alone cannot stop watering holes.',
        },
      ],
      messerNotes: [
        {
          heading: 'Messaging & Telephony Coverage',
          bullets: [
            'Covers Email, SMS (Smishing), IM/DM, VoIP spam, War Dialing, and Messaging DoS.',
            'Agentless browser apps eliminate local installs but concentrate blast radius on the central server.',
          ],
        },
        {
          heading: 'Watering Hole Defense',
          bullets: [
            'Attackers compromise a niche site frequented by target employees (e.g., 2017 banking regulator sites).',
            'Requires layered technical controls: Firewall + IPS + Endpoint AV/EDR.',
          ],
        },
      ],
      examTrap:
        'When a question describes employees getting infected while visiting a legitimate industry news site with no phishing email involved, immediately select Watering Hole—and pick layered technical defenses (Firewall/IPS/AV).',
      quiz: {
        question:
          'Security analysts determine that finance employees were infected after browsing a legitimate regional regulatory website that attackers compromised with hidden scripts. Which vector occurred and what defense is BEST?',
        options: [
          'Typosquatting; enforce email DKIM signing',
          'Watering hole attack; layer Firewall, IPS, and Endpoint AV/EDR',
          'War dialing; disable legacy PBX lines',
          'Smishing; block external SMS gateways',
        ],
        correctIndex: 1,
        explanation:
          'Compromising a legitimate third-party site frequented by a specific group is a Watering Hole attack; Defense in Depth (Firewall + IPS + Endpoint AV) is required.',
      },
    },
    {
      id: '2.2-svg-file-vectors',
      title: 'SVG Image (XML/JS) & File-Based Vectors',
      subtitle: 'Scalable Vector Graphics, PDFs, Office Macros, ZIP/RAR Archives & Browser Add-ins',
      column: 'file-vectors',
      color: 'orange',
      schemaType: 'stack',
      visualIcon: 'filecheck',
      isMissingFromBase: true,
      hotspotCoords: { x: 50, y: 52 },
      summary:
        'Routine business files—especially XML-based SVG images, scripted PDFs, macro-enabled Office documents, compressed archives, and browser extensions—frequently smuggle malicious logic past naive filters.',
      videoTitle: 'Common Threat Vectors',
      videoUrl: 'https://www.youtube.com/watch?v=4lAbGpTDZ18',
      videoDuration: '17:14',
      steps: [
        {
          id: 'sf-svg',
          title: 'Image-Based Vectors: SVG XML + Script Risk',
          badge: 'IMAGE VECTOR',
          packetLabel: 'SVG / XML',
          metric: 'Runs in Browser',
          detail:
            'Unlike flat bitmap photos, Scalable Vector Graphics (.svg) are structured XML documents that can embed HTML and JavaScript capable of executing cross-site scripting logic when rendered.',
          examHint: 'Memorize why SVG is special: XML text format that can contain executable browser scripts.',
        },
        {
          id: 'sf-docs',
          title: 'PDFs & Office Documents with Macros',
          badge: 'DOCUMENT VECTOR',
          packetLabel: 'PDF / MACROS',
          metric: 'Embedded Scripts',
          detail:
            'Adobe PDFs can contain embedded scripting elements, and Office spreadsheets or documents can trigger macro automation when users click "Enable Content."',
          examHint: 'Disable unsigned Office macros via policy and inspect PDF attachments strictly.',
        },
        {
          id: 'sf-archives',
          title: 'Compressed Archives (ZIP/RAR) & Executables',
          badge: 'FILTER EVASION',
          packetLabel: 'ZIP / RAR / EXE',
          metric: 'Bypass Inspection',
          detail:
            'Attackers pack executables inside ZIP or RAR archives—often password-protected—to obscure contents from automated email gateway scanners before users extract them.',
          examHint: 'Block raw executables and inspect or quarantine password-protected archives at the mail gateway.',
        },
        {
          id: 'sf-addons',
          title: 'Browser Extensions / Add-ins & Hardening',
          badge: 'BROWSER LAYER',
          packetLabel: 'ADD-IN PERMS',
          metric: 'Session Visibility',
          detail:
            'Malicious browser add-ins request broad permissions to read pages, capture credentials, or hijack active sessions. Restrict installs to vetted enterprise allow-lists.',
          examHint: 'Treat third-party browser extensions as untrusted code running inside the user’s session.',
        },
      ],
      messerNotes: [
        {
          heading: 'Image & File Vector Checklist',
          bullets: [
            'SVG: XML-based image format that can carry embedded HTML/JavaScript inside browsers.',
            'PDFs & Office Docs: Trusted file formats frequently abused via embedded scripts and macros.',
            'ZIP/RAR Archives & Executables: Packaged payloads designed to evade perimeter attachment filters.',
            'Browser Add-ins: Extensions with wide page-read access can steal cookies or alter web pages.',
          ],
        },
      ],
      examTrap:
        'Users assume image files are always harmless static pixels. On SY0-701, SVG images are a classic image-based threat vector because they are XML files capable of embedding scripts.',
      quiz: {
        question:
          'Why does a security gateway flag uploaded `.svg` vector image files more strictly than plain `.bmp` images on a customer portal?',
        options: [
          'SVG files are always larger than 100 MB and exhaust disk quotas',
          'SVG files are XML documents that can embed HTML and JavaScript executed by browsers',
          'SVG files bypass TLS encryption on HTTPS websites',
          'SVG files automatically flash motherboard BIOS firmware',
        ],
        correctIndex: 1,
        explanation:
          'SVG images use XML markup and can embed executable HTML/JavaScript (XSS) when opened directly in a web browser.',
      },
    },
    {
      id: '2.2-impersonation-disinfo',
      title: 'Brand Impersonation, Typosquatting & Disinformation',
      subtitle: 'Fake Branded Sites, Lookalike Domains, 5-Step Influence Lifecycle & Callback Defense',
      column: 'social-eng',
      color: 'teal',
      schemaType: 'timeline',
      visualIcon: 'users',
      isMissingFromBase: true,
      hotspotCoords: { x: 82, y: 38 },
      summary:
        'Social engineering scales beyond one-on-one pretexting through search-indexed brand impersonation, typosquatted domains, coordinated disinformation lifecycles, and identity fraud.',
      videoTitle: 'Impersonation',
      videoUrl: 'https://www.youtube.com/watch?v=X3yoNAVuKwA',
      videoDuration: '5:52',
      steps: [
        {
          id: 'id-brand',
          title: 'Brand Impersonation & Typosquatting',
          badge: 'DOMAIN DECEPTION',
          packetLabel: 'LOOKALIKE FQDN',
          metric: 'Search-Indexed Fakes',
          detail:
            'Attackers clone trusted brands (like Coca-Cola or McDonald’s) to push fake prize pop-ups and register misspelled typosquatting domains (e.g., professormessor.com) to catch mistyped URLs.',
          examHint: 'Typosquatting relies on common keyboard misspellings of legitimate domains.',
        },
        {
          id: 'id-spoof',
          title: 'Email Spoofing & Caller ID Forgery',
          badge: 'IMPERSONATION',
          packetLabel: 'FORGED HEADER',
          metric: 'Fake Authority',
          detail:
            'Spoofing forges email sender headers or phone Caller ID displays so victims believe a fake invoice, crypto request, or password reset call came from executives or IT support.',
          examHint: 'Never trust Caller ID or display names alone for authentication.',
        },
        {
          id: 'id-disinfo',
          title: '5-Step Misinformation / Disinformation Lifecycle',
          badge: 'INFLUENCE OPS',
          packetLabel: '5-STAGE SPREAD',
          metric: 'Bot → Organic → Media',
          detail:
            'Coordinated influence campaigns progress across five stages: (1) Fake Accounts → (2) Initial Post → (3) Algorithmic Amplification → (4) Organic User Sharing → (5) Mass Media Pickup.',
          examHint: 'Know the progression from synthetic bot amplification to real organic sharing and media pickup.',
        },
        {
          id: 'id-callback',
          title: 'Identity Fraud, Eliciting Info & Callback Defense',
          badge: 'HUMAN MITIGATION',
          packetLabel: 'VERIFY OUT-OF-BAND',
          metric: 'Known Public Number',
          detail:
            'Fraudsters elicit personal details for credit card, loan, or tax refund theft. Defend by hanging up and calling back independently using a known public number—real help desks never ask for passwords.',
          examHint: 'Independent callback via an official directory number defeats voice impersonation.',
        },
      ],
      messerNotes: [
        {
          heading: 'Impersonation & Typosquatting',
          bullets: [
            'Brand Impersonation abuses consumer trust in major brands via search results and prize pop-ups.',
            'Typosquatting registers lookalike FQDNs to harvest credentials or serve malware.',
            'Independent callback using a verified public phone number stops help-desk vishing.',
          ],
        },
        {
          heading: '5-Step Disinformation Lifecycle',
          bullets: [
            '1. Fake Accounts → 2. Initial Post → 3. Algorithmic Amplification → 4. Organic Sharing → 5. Mass Media Pickup.',
            'Disinformation = intentionally false to influence perception; Misinformation = false info spread without knowing.',
          ],
        },
      ],
      examTrap:
        'Distinguish Pretexting (inventing a believable scenario) from Impersonation (pretending to be a specific person, role, or brand) and always verify suspicious calls via an independent known number.',
      quiz: {
        question:
          'An employee receives a phone call showing the corporate IT Help Desk number on Caller ID asking for their MFA code to fix an urgent mail outage. What should the employee do FIRST?',
        options: [
          'Provide the code because Caller ID matches the internal directory',
          'Hang up and independently call the Help Desk using its published internal number',
          'Email their password to the caller to verify identity',
          'Install the remote tool the caller sends over SMS',
        ],
        correctIndex: 1,
        explanation:
          'Caller ID is easily spoofed and legitimate IT staff never ask for passwords or MFA codes; independently calling back via a verified public number defeats impersonation.',
      },
    },
    {
      id: '2.2-network-forgotten-surface',
      title: 'Exposed Network Surfaces & Forgotten Systems',
      subtitle: 'Attack Surface vs. Vector, Unsecured Wireless, Default Creds & Asset Inventory Scans',
      column: 'network-surface',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'network',
      isExamTrap: true,
      hotspotCoords: { x: 18, y: 74 },
      summary:
        'Every open port, legacy wireless protocol, default router password, and forgotten server widens the organizational attack surface until discovered and hardened.',
      videoTitle: 'Common Threat Vectors',
      videoUrl: 'https://www.youtube.com/watch?v=4lAbGpTDZ18',
      videoDuration: '17:14',
      steps: [
        {
          id: 'nf-distinction',
          title: 'Attack Surface vs. Threat Vector',
          badge: 'CORE DEFINITION',
          packetLabel: 'TARGET VS. PATH',
          metric: 'Reduce Exposure',
          detail:
            'The Attack Surface is the sum of all exposed entry points (open ports, web portals, default credentials, legacy OSes), while a Threat Vector is the path an attacker travels to reach them.',
          examHint: 'Surface = exposed openings; Vector = delivery path.',
        },
        {
          id: 'nf-wireless',
          title: 'Unsecured Wireless & Rogue AP Exposure',
          badge: 'WIRELESS SURFACE',
          packetLabel: 'WPA3 + 802.1X',
          metric: 'Retire WEP/WPA',
          detail:
            'Legacy WEP/WPA networks, unprotected Bluetooth, and unauthorized Rogue APs expose internal LANs from parking lots. Upgrade to WPA3 and 802.1X port authentication.',
          examHint: 'Unauthorized access points plugged into wall jacks create an immediate wireless backdoor.',
        },
        {
          id: 'nf-defaults',
          title: 'Exposed Services & Default Credentials',
          badge: 'LOW-HANGING FRUIT',
          packetLabel: 'DEFAULT LOGIN',
          metric: 'Public Lists',
          detail:
            'Attackers routinely check exposed admin consoles against public default-password lists (like routerpasswords.com) and unpatched internet-facing services.',
          examHint: 'Change every vendor default credential before deploying any device to production.',
        },
        {
          id: 'nf-forgotten',
          title: 'Unsupported & Forgotten Systems',
          badge: 'INVENTORY GAP',
          packetLabel: 'ASSET SCANNING',
          metric: 'Find & Retire',
          detail:
            'Old test servers and unsupported legacy systems tucked in closets miss patching cycles and become easy entry points. Mitigate with a current asset inventory and periodic network scans.',
          examHint: 'You cannot patch or defend an asset you do not know exists on your network.',
        },
      ],
      messerNotes: [
        {
          heading: 'Shrinking the Network Attack Surface',
          bullets: [
            'Maintain an accurate asset inventory and run periodic network discovery scans to uncover forgotten systems.',
            'Eliminate default credentials (publicly indexed on sites such as routerpasswords.com).',
            'Retire WEP/WPA in favor of WPA3 + 802.1X and scan for rogue APs.',
          ],
        },
      ],
      examTrap:
        'When a scenario describes an old forgotten lab server running an unpatched OS that attackers pivot through, the root mitigation is an updated Asset Inventory paired with periodic network scanning.',
      quiz: {
        question:
          'During an incident review, responders discover attackers entered through an undocumented Windows test server set up three years ago in a branch closet. Which proactive practice BEST prevents this exposure?',
        options: [
          'Enforcing stronger screensaver timeouts on user laptops',
          'Maintaining a current asset inventory combined with periodic network discovery scans',
          'Deploying DMARC records on external DNS',
          'Replacing wired switches with public Wi-Fi hotspots',
        ],
        correctIndex: 1,
        explanation:
          'Unsupported and forgotten systems remain invisible to patch schedules unless tracked via an up-to-date asset inventory and regular network scans.',
      },
    },
    {
      id: '2.2-supply-chain-physical',
      title: 'Supply Chain, MSPs & Physical USB Vectors',
      subtitle: 'Third-Party Vendors, Hardware Tampering, Counterfeit Gear & Air-Gap Crossing USBs',
      column: 'supply-physical',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'shield',
      hotspotCoords: { x: 82, y: 74 },
      summary:
        'When direct perimeter defenses hold strong, adversaries pivot through trusted third-party vendors, counterfeit hardware suppliers, or malicious USB devices that bridge air-gapped networks.',
      videoTitle: 'Common Threat Vectors',
      videoUrl: 'https://www.youtube.com/watch?v=4lAbGpTDZ18',
      videoDuration: '17:14',
      steps: [
        {
          id: 'sp-msp',
          title: 'Compromised MSPs & Service Vendors',
          badge: 'VENDOR PIVOT',
          packetLabel: 'TRUSTED LINK',
          metric: '2013 Target HVAC',
          detail:
            'Managed Service Providers (MSPs) and maintenance contractors often hold persistent remote access. In the 2013 Target breach, attackers compromised an HVAC vendor first to reach POS systems.',
          examHint: 'Segment vendor access tightly—never grant contractors flat access to production networks.',
        },
        {
          id: 'sp-hardware',
          title: 'Hardware Tampering & Counterfeit Components',
          badge: 'SUPPLY CHAIN',
          packetLabel: 'FAKE GEAR',
          metric: '2020 Counterfeit Cisco',
          detail:
            'Attackers or gray-market brokers inject tampered or counterfeit hardware—like the 2020 counterfeit Cisco switch ring—introducing hidden flaws or backdoors before devices ever boot.',
          examHint: 'Buy only from authorized distributors and inspect tamper-evident seals.',
        },
        {
          id: 'sp-usb',
          title: 'Removable USB Media & Keyboard Emulation',
          badge: 'AIR-GAP BRIDGE',
          packetLabel: 'HID EMULATION',
          metric: 'Physical Entry',
          detail:
            'Dropped USB drives bypass firewalls and cross air-gapped networks. Specialized USB hardware can even emulate a keyboard (HID) to type commands instantly upon insertion.',
          examHint: 'USB devices can act as fake keyboards even when removable storage auto-run is disabled.',
        },
        {
          id: 'sp-mitigate',
          title: 'Vendor Vetting & Endpoint Port Controls',
          badge: 'DEFENSIVE BARRIER',
          packetLabel: 'USB BLOCK + ZERO TRUST',
          metric: 'Layered Control',
          detail:
            'Mitigate physical and supply-chain vectors through vendor due diligence, segmented contractor portals, endpoint DLP/USB port blocking, and physical port locks.',
          examHint: 'Disable unused USB mass-storage/HID ports on high-security and air-gapped hosts.',
        },
      ],
      messerNotes: [
        {
          heading: 'Real-World Supply Chain & Physical Anchors',
          bullets: [
            '2013 Target Breach: Attackers entered via a third-party HVAC contractor’s stolen credentials.',
            '2020 Counterfeit Cisco Switches: Fake enterprise network hardware entering production.',
            'Removable Media: Crosses air gaps and can emulate USB keyboards to run commands automatically.',
          ],
        },
      ],
      examTrap:
        'Do not assume an air-gapped network is immune to external threats: removable USB media (and keyboard-emulating USB sticks) specifically bridge air-gapped environments.',
      quiz: {
        question:
          'An attacker drops modified USB thumb drives in a defense contractor’s parking lot that identify themselves to the OS as an attached keyboard to execute commands automatically. What risk does this demonstrate?',
        options: [
          'Watering hole script injection',
          'Removable media using USB keyboard emulation to bypass air gaps and storage locks',
          'DNS cache poisoning on internal resolvers',
          'Agentless browser application compromise',
        ],
        correctIndex: 1,
        explanation:
          'Physical USB threat vectors can cross air gaps and emulate Human Interface Device (HID) keyboards even if flash storage auto-run is restricted.',
      },
    },
  ],
};

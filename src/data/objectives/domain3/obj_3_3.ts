import { ObjectiveModule } from '../../types';

export const OBJ_3_3: ObjectiveModule = {
  code: '3.3',
  domainNumber: 3,
  domainTitle: 'Security Architecture',
  domainWeight: '18%',
  title: 'Data Protection Strategies',
  subtitle: '3 Data States (RAM Risk), 5-Tier Classification, Sovereignty/Geofencing, Hashing, Tokenization & Obfuscation',
  baseImagePath: '/images/3.3-Data-Protection-Strategies.jpg',
  examFocus:
    'Match controls to all 3 Data States (remembering Data in Use is PLAINTEXT in CPU/RAM — 2013 Target POS 110M breach!), apply Data Sovereignty (ongoing jurisdiction, NOT disposal) & Geolocation/Geofencing, and separate Hashing (SHA-256) vs. Tokenization (NO encryption/hashing, NFC transit) vs. Masking vs. Obfuscation.',
  auditCorrections: [
    {
      id: '3.3-c1',
      severity: 'critical',
      title: 'Data Sovereignty Is Ongoing Jurisdiction — NOT an "Exit Gate" Disposal Step!',
      detail:
        'Base graphic placed Data Sovereignty inside the "EXIT GATE" next to Secure Disposal. In SY0-701, Data Sovereignty (e.g., EU GDPR residency) governs where data is continuously stored, processed, and hosted throughout its entire lifecycle.',
    },
    {
      id: '3.3-c2',
      severity: 'critical',
      title: 'Tokenization Protects Data IN TRANSIT Too (NFC) & Uses ZERO Encryption/Hashing!',
      detail:
        'Base graphic confined Masking & Tokenization strictly to Data in Use. In reality, Tokenization replaces sensitive PANs with random one-time tokens via a Token Service Server—widely protecting NFC mobile payments IN TRANSIT without encryption or hashing.',
    },
    {
      id: '3.3-c3',
      severity: 'missing',
      title: 'Added Geolocation (IP/GPS/SSID), Geofencing, Hashing (SHA-256), Obfuscation & Target POS RAM Breach',
      detail:
        'Filled major Professor Messer 3.3 omissions: 2013 Target POS 110M memory-scraping breach, 5-tier classification ladder, Human vs. Non-Human Readable data, Permission Restrictions, Geolocation/Geofencing, SHA-256 avalanche/collisions, and PHP code obfuscation.',
    },
  ],
  concepts: [
    {
      id: '33-data-states',
      title: '3 Data States: At Rest, In Transit & In Use (RAM)',
      subtitle: 'Storage Encryption, Transport Tunnels & The Plaintext Memory Danger Zone',
      column: 'Data Lifecycle',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'database',
      isExamTrap: true,
      hotspotCoords: { x: 50, y: 56 },
      summary:
        'Data moves continuously between three states—At Rest (storage), In Transit/Motion (network), and In Use (CPU/RAM). While AES and TLS protect storage and transit, active data in RAM must be decrypted to plaintext, making memory-scraping attacks devastating.',
      videoTitle: 'States of Data',
      videoUrl: 'https://www.youtube.com/watch?v=71RQaYQ4QSw',
      videoDuration: '6:07',
      steps: [
        {
          id: 'data-at-rest',
          title: '1. Data at Rest (Stored Media)',
          badge: 'AES · FDE · DB/File · PGP',
          packetLabel: 'CIPHERTEXT DISK',
          metric: 'HDD / SSD / Cloud',
          detail:
            'Inactive data sitting on hard drives, SSDs, cloud buckets, or backup tapes. Protected via Full Disk Encryption (AES/BitLocker/FileVault), selective database/OS file-folder encryption, PGP, and segmentation (splitting customer DBs across zones).',
          examHint: 'Encryption turns readable Plaintext into scrambled Ciphertext using Confusion to resist theft of lost drives.',
        },
        {
          id: 'data-in-transit',
          title: '2. Data in Transit (Data in Motion)',
          badge: 'TLS · IPsec · Firewall/IPS',
          packetLabel: 'TLS 1.3 PIPE',
          metric: 'Network Wire',
          detail:
            'Data actively traversing copper, fiber, Wi-Fi, or the public internet (also called Data in Motion). Protected by TLS (HTTPS), IPsec VPN tunnels, tokenization (NFC payments), and perimeter Firewalls/IPS inspecting flows.',
          examHint: 'Exam alias alert: CompTIA uses "Data in Transit" and "Data in Motion" interchangeably!',
        },
        {
          id: 'data-in-use',
          title: '3. Data in Use (CPU & RAM Plaintext Risk)',
          badge: 'Decrypted in Memory!',
          packetLabel: 'RAM PLAINTEXT',
          metric: 'Active Process',
          detail:
            'To compute, search, or authorize a transaction, the CPU must decrypt data into RAM. Because Data in Use is temporarily PLAINTEXT in system memory, malware with memory-read rights can harvest secrets even if disk and network are encrypted.',
          examHint: 'Memory encryption / secure hardware enclaves (e.g., Intel SGX / AMD SEV) and strict endpoint hardening mitigate RAM scraping.',
        },
        {
          id: 'target-pos-breach',
          title: '4. Case Study: 2013 Target POS Breach (110M Cards)',
          badge: 'RAM-Scraping Lesson',
          packetLabel: '110M STOLEN',
          metric: 'In-Use Exploit',
          detail:
            'In 2013, attackers pivoted from a third-party HVAC vendor onto Target’s Point-of-Sale terminals and deployed RAM-scraping malware. Although card numbers were encrypted at rest and in transit, attackers captured 110 million records during the split-second they sat decrypted IN USE in POS memory.',
          examHint: 'Target POS 2013 = Professor Messer’s textbook illustration of why At-Rest + In-Transit encryption alone fails to protect Data in Use.',
        },
      ],
      messerNotes: [
        {
          heading: 'Matching Controls to Each Data State',
          bullets: [
            'At Rest: AES Full Disk Encryption (FDE), selective DB encryption, OS file/folder encryption, PGP, database segmentation.',
            'In Transit (In Motion): TLS, IPsec, Firewalls/IPS, and NFC payment Tokenization.',
            'In Use: Hardware Secure Enclaves, strict endpoint hardening, least privilege, and minimizing plaintext dwell time in RAM.',
          ],
        },
        {
          heading: 'Why Data in Use Is Uniquely Vulnerable',
          bullets: [
            'CPUs generally require decrypted plaintext in RAM to process records.',
            '2013 Target breach stole 110M customer records directly from POS terminal RAM despite strong storage and network encryption.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a question says a company enabled AES-256 disk encryption AND TLS 1.3 everywhere, yet attackers STILL stole credit card numbers from Point-of-Sale terminals, the compromised state is DATA IN USE (plaintext in CPU/RAM)!',
      quiz: {
        question:
          'A retail chain encrypts all customer databases with AES-256 and transmits every payment over TLS 1.3, yet attackers steal 40 million payment cards directly from Point-of-Sale terminals during checkout. Which data state was exploited?',
        options: [
          'Data at Rest on encrypted SSD partitions',
          'Data in Transit across the TLS 1.3 payment gateway',
          'Data in Use while briefly decrypted in POS system RAM',
          'Data Sovereignty across international cloud backup regions',
        ],
        correctIndex: 2,
        explanation:
          'Just like the 2013 Target POS breach (110M records), payment data must be decrypted into plaintext in RAM to be processed—exposing Data in Use to RAM-scraping malware despite at-rest and in-transit encryption.',
      },
    },
    {
      id: '33-classification-types',
      title: '5-Tier Classification Ladder & Data Types',
      subtitle: 'PII/PHI/PCI/Trade Secrets, Human vs. Non-Human Readable & Permission Controls',
      column: 'Classification & Access',
      color: 'blue',
      schemaType: 'stack',
      visualIcon: 'filecheck',
      hotspotCoords: { x: 50, y: 26 },
      summary:
        'Data protection begins by identifying data types (regulated PII/PHI/PCI vs. proprietary/trade secrets, human vs. non-human readable), labeling sensitivity across the 5-tier classification ladder, and enforcing AuthN/AuthZ permission restrictions.',
      videoTitle: 'Data Types and Classifications',
      videoUrl: 'https://www.youtube.com/watch?v=R0W0_gZCVzk',
      videoDuration: '5:54',
      steps: [
        {
          id: 'regulated-prop-types',
          title: 'Regulated, Proprietary, Legal & Financial Types',
          badge: 'PII · PHI · PCI · IP',
          packetLabel: 'DATA CATALOG',
          metric: 'Legal Scope',
          detail:
            'Regulated data carries statutory mandates: PII (names/SSNs), PHI (HIPAA medical records), and PCI (payment cards). Corporate assets also include Trade Secrets (formulas/algorithms), Proprietary IP, Legal contracts, and Financial ledgers.',
          examHint: 'Know the difference: Trade Secrets are confidential competitive recipes/methods; Regulated Data triggers legal fines if leaked.',
        },
        {
          id: 'human-vs-nonhuman',
          title: 'Human-Readable vs. Non-Human Readable',
          badge: 'Text vs. Barcodes/Telemetry',
          packetLabel: 'BARCODE / RAW',
          metric: 'Format Scope',
          detail:
            'Human-readable data includes Word docs, PDFs, emails, and spreadsheets legible directly by eyes. Non-human readable data includes barcodes, QR codes, binary telemetry, and encoded machine logs—still requiring classification and protection!',
          examHint: 'Never ignore non-human readable formats like hospital wristband barcodes—they often encode sensitive PHI/PII.',
        },
        {
          id: 'five-tier-ladder',
          title: '5-Tier Classification Ladder',
          badge: 'Public → Critical',
          packetLabel: '5 TIERS',
          metric: 'NDA @ Private',
          detail:
            'From lowest to highest impact: (1) Public / Unclassified (press releases), (2) Sensitive (internal harm if disclosed), (3) Confidential (internal business data), (4) Private / Classified / Restricted (strict NDA, PII/PHI), and (5) Critical (crown-jewel survival assets).',
          examHint: 'Notice how Restricted / Private / Classified tiers typically require formal NDAs and strict least-privilege controls.',
        },
        {
          id: 'permission-restrictions',
          title: 'Permission Restrictions (AuthN & AuthZ)',
          badge: 'MFA · Groups · OS ACLs',
          packetLabel: 'ACL ENFORCE',
          metric: 'Least Privilege',
          detail:
            'Classification labels are enforced through layered Permission Restrictions: strong password policies and MFA (Authentication), plus user groups, role-based access, and OS file/folder permissions (Authorization).',
          examHint: 'Classification tells you HOW valuable data is; Permission Restrictions enforce WHO can actually touch it.',
        },
      ],
      messerNotes: [
        {
          heading: 'Full SY0-701 Data Types Inventory',
          bullets: [
            'Regulated (PII, PHI, PCI DSS), Trade Secrets, Intellectual Property (IP), Proprietary, Legal, and Financial.',
            'Human-Readable (plain documents/emails) vs. Non-Human Readable (barcodes, QR codes, binary device dumps).',
          ],
        },
        {
          heading: 'Classification Tiers & Enforcement',
          bullets: [
            '5-Tier Ladder: Public/Unclassified → Sensitive → Confidential → Private/Classified/Restricted (NDA) → Critical.',
            'Enforce with AuthN (passwords, MFA) and AuthZ (security groups, OS file/folder permissions, database segmentation).',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Barcodes, QR codes, and machine-generated binary telemetry are "Non-Human Readable" data—NOT encrypted data! Anyone with a free barcode scanner can decode PHI/PII unless protected by access controls.',
      quiz: {
        question:
          'A hospital prints patient IDs and medication dosages onto wristband barcodes for automated bedside scanning. How should a security architect categorize these barcodes when assessing data exposure?',
        options: [
          'Encrypted ciphertext requiring zero physical handling restrictions',
          'Non-human readable data that still contains regulated PHI requiring protection',
          'Public/unclassified telemetry exempt from HIPAA classification',
          'Obfuscated source code protected by SHA-256 hashing',
        ],
        correctIndex: 1,
        explanation:
          'Barcodes are Non-Human Readable data, not encryption. Because they encode patient healthcare info (PHI), they remain regulated data requiring proper classification and safeguards.',
      },
    },
    {
      id: '33-sovereignty-geo',
      title: 'Data Sovereignty, Geolocation & Geofencing',
      subtitle: 'Ongoing Legal Jurisdiction (GDPR), IP/GPS/SSID Tracking & Virtual Perimeters',
      column: 'Jurisdiction & Geography',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'globe',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 72, y: 80 },
      summary:
        'Data Sovereignty is an ongoing legal residency mandate (like EU GDPR)—NOT a disposal exit step—enforced alongside Geolocation (IP, GPS, 802.11 SSID databases) and Geofencing perimeters restricting where users and devices may access corporate data.',
      videoTitle: 'Protecting Data',
      videoUrl: 'https://www.youtube.com/watch?v=leX_Qa7wqB4',
      videoDuration: '14:28',
      steps: [
        {
          id: 'data-sovereignty',
          title: 'Data Sovereignty (Ongoing Jurisdiction!)',
          badge: 'GDPR · National Laws',
          packetLabel: 'EU REGION LOCK',
          metric: 'Continuous Rule',
          detail:
            'Data is subject to the laws and governance structures of the nation where it is collected and physically stored (e.g., EU GDPR residency rules). Cloud architects pin storage buckets and backups to approved country regions continuously—NOT just at disposal.',
          examHint: 'Data Sovereignty applies during collection, storage, backup, and processing—NEVER treat it as a disposal-only step!',
        },
        {
          id: 'geolocation-methods',
          title: 'Geolocation: IP, GPS & 802.11 SSID Databases',
          badge: '3 Location Signals',
          packetLabel: 'IP / GPS / SSID',
          metric: 'Triangulated',
          detail:
            'Systems verify physical location using three complementary methods: IP address/subnet registry mapping (city/country), satellite GPS receivers (meter-level outdoor precision), and 802.11 Wi-Fi SSID databases (accurate indoor location).',
          examHint: 'Remember all three Messer geolocation sources: IP/subnet, GPS, and 802.11 Wi-Fi SSID databases!',
        },
        {
          id: 'geofencing',
          title: 'Geofencing (Virtual Building Perimeter)',
          badge: 'Inside-Office Enforcement',
          packetLabel: 'FENCE CHECK',
          metric: 'MDM / App Lock',
          detail:
            'Draws a virtual geographic boundary around an office campus or country. Corporate MDM/apps permit confidential data viewing ONLY while the tablet or laptop sits physically inside the geofenced building, automatically revoking access outside.',
          examHint: 'Geofencing = restricting data/app/device functionality strictly within a defined physical perimeter.',
        },
        {
          id: 'geographic-restrictions',
          title: 'Geographic Access & Streaming Restrictions',
          badge: 'Region Allow/Block Lists',
          packetLabel: 'GEO-BLOCK',
          metric: 'Country Policy',
          detail:
            'Organizations block logins from foreign nations where they have no employees (reducing credential-stuffing surface) and enforce regional media/licensing borders (e.g., video streaming rights restricted by country).',
          examHint: 'VPNs can spoof IP-based geolocation, so high-security geofencing combines GPS/SSID signals with MDM controls.',
        },
      ],
      messerNotes: [
        {
          heading: 'Data Sovereignty vs. Geographic Controls',
          bullets: [
            'Data Sovereignty: Legal mandate dictating which nation’s laws govern stored/processed data (e.g., EU GDPR).',
            'Geolocation sources: IP/subnet tables, GPS satellites, and 802.11 wireless SSID mapping databases.',
            'Geofencing: Enforces a virtual perimeter so corporate files or device cameras only work inside approved premises.',
          ],
        },
        {
          heading: 'Operational Cloud Impact',
          bullets: [
            'Always pin cloud backups, replicas, and DR hot sites to legally compliant regions to prevent accidental cross-border sovereignty violations.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: The base infographic wrongly places Data Sovereignty inside an "EXIT GATE" next to Secure Disposal. On SY0-701, Data Sovereignty is an ONGOING legal residency requirement (e.g., keeping EU customer DBs and backups inside EU borders at all times).',
      quiz: {
        question:
          'A defense contractor requires that engineering tablets automatically block access to schematics the moment a device leaves the corporate campus, even indoors where GPS signals are weak. Which pair of technologies solves this?',
        options: [
          'SHA-256 hashing and code obfuscation',
          'Geofencing backed by 802.11 Wi-Fi SSID geolocation',
          'Data masking and secure crypto-erasure disposal',
          'Full disk encryption and PGP email signing',
        ],
        correctIndex: 1,
        explanation:
          'Geofencing enforces a virtual campus perimeter, and 802.11 SSID databases pinpoint device location accurately indoors where satellite GPS struggles.',
      },
    },
    {
      id: '33-hashing-token-mask',
      title: 'Hashing (SHA-256), Tokenization, Masking & Obfuscation',
      subtitle: 'One-Way Digests, Zero-Crypto NFC Tokens, Partial Hiding & Source Unreadability',
      column: 'Data Transforms',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'lock',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 76, y: 56 },
      summary:
        'Beyond encryption, architects protect sensitive data and integrity using four distinct transformations: One-Way Hashing (SHA-256), Non-Cryptographic Tokenization (NFC transit), Data Masking (redacted views), and Code Obfuscation (human-unreadable logic).',
      videoTitle: 'Protecting Data',
      videoUrl: 'https://www.youtube.com/watch?v=leX_Qa7wqB4',
      videoDuration: '14:28',
      steps: [
        {
          id: 'hashing-sha256',
          title: 'Hashing (SHA-256) & Avalanche Effect',
          badge: 'One-Way Message Digest',
          packetLabel: 'SHA-256 HASH',
          metric: '256-Bit Fixed',
          detail:
            'Produces a fixed-length one-way fingerprint (message digest) that CANNOT be reversed. Changing a single bit triggers the SHA-256 avalanche effect (totally different hash). Used for password storage, Linux ISO verification, and Digital Signatures. Two different inputs producing the same hash = Collision.',
          examHint: 'Hashing = Integrity & one-way verification (NOT encryption—there is no decryption key!).',
        },
        {
          id: 'tokenization',
          title: 'Tokenization (NO Encryption or Hashing!)',
          badge: 'Token Server · NFC Transit',
          packetLabel: '1-TIME TOKEN',
          metric: 'Zero Math Link',
          detail:
            'Replaces a real sensitive value (like a 16-digit credit card PAN) with a completely random placeholder token issued by a Token Service Server. Uses NO encryption and NO hashing—no math links the token to the card! Widely protects NFC mobile payments IN TRANSIT.',
          examHint: 'Exam Gold: Tokenization uses NO encryption and NO hashing, and protects Data IN TRANSIT (e.g., Apple/Google Pay NFC).',
        },
        {
          id: 'data-masking',
          title: 'Data Masking (Redacted Display)',
          badge: '****-****-****-4242',
          packetLabel: 'MASKED VIEW',
          metric: 'Least Exposure',
          detail:
            'Obscures sensitive characters when displayed to call-center reps, printed on receipts, or copied into non-production test databases—allowing business verification (last 4 digits) without exposing the full secret.',
          examHint: 'Masking hides parts of real data for authorized viewers/testers; original value stays protected in the DB.',
        },
        {
          id: 'obfuscation',
          title: 'Code Obfuscation (Human-Unreadable)',
          badge: 'PHP / JS Source Scrubbing',
          packetLabel: 'SCRAMBLED SRC',
          metric: 'Still Runs 100%',
          detail:
            'Transforms human-readable source code (like PHP or JavaScript) into tangled, nonsensical variable names and encoded strings that still execute identically. Used legitimately to protect commercial IP—and maliciously by attackers hiding script payloads.',
          examHint: 'Obfuscation makes source code unreadable to HUMANS while remaining fully executable by machines.',
        },
      ],
      messerNotes: [
        {
          heading: 'Critical Exam Distinctions',
          bullets: [
            'Encryption: Two-way (reversible with key) using Confusion to turn Plaintext into Ciphertext.',
            'Hashing (SHA-256): One-way digest (irreversible) for integrity (Linux ISO downloads, passwords, digital signatures); watch for Collisions.',
            'Tokenization: Substitutes a random value via a Token Service Server — uses NO encryption and NO hashing; protects NFC payments in transit.',
            'Masking: Hides sensitive digits (****-4242) for receipts, support screens, and test environments.',
            'Obfuscation: Scrambles source code (e.g., PHP) so humans cannot read it, while keeping execution intact.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: CompTIA loves testing Tokenization vs. Encryption! Tokenization uses ZERO encryption and ZERO hashing—an attacker who steals a one-time NFC payment token cannot mathematically crack it because the real card number lives separately inside a Token Service Server.',
      quiz: {
        question:
          'A mobile wallet generates a random one-time 16-digit number from a central vault server during an NFC tap-to-pay checkout so the merchant never receives the real card number. Neither mathematical encryption nor hashing relates the substitute value to the real card. What is this technique?',
        options: [
          'SHA-256 Cryptographic Hashing',
          'Tokenization',
          'Source Code Obfuscation',
          'Full Disk Encryption',
        ],
        correctIndex: 1,
        explanation:
          'Tokenization replaces sensitive data with a mathematically unrelated placeholder issued by a Token Service Server—using neither encryption nor hashing—to protect payment credentials in transit.',
      },
    },
  ],
};

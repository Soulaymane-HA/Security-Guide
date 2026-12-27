import { ObjectiveModule } from '../../types';

export const OBJ_1_4: ObjectiveModule = {
  code: '1.4',
  domainNumber: 1,
  domainTitle: 'General Security Concepts',
  domainWeight: '12%',
  title: 'Cryptographic Solutions',
  subtitle: 'Encryption Scopes, Key Exchange, Hardware Vaults, Hashing/Signatures, PKI, Obfuscation & Blockchain',
  baseImagePath: '/images/1.4-Cryptographic-Solutions.jpg',
  examFocus:
    'Symmetric (AES) = fast bulk data; Asymmetric = key exchange & reversed-key digital signatures; SHA-256 = 64 hex chars; Salts protect passwords; Tokenization uses NO encryption.',
  auditCorrections: [
    {
      id: '1.4-c1',
      severity: 'critical',
      title: 'SHA-256 Outputs 64 Hex Characters & Salts Protect Passwords (Not Doc Integrity)',
      detail:
        'The base image displays decimal digits (`18682056626356584`) and feeds `Document + Salt` into SHA-256. In reality, SHA-256 produces 256 bits = 64 hexadecimal characters (`0-9, a-f`), and unique per-user Salts are added to PASSWORDS to defeat Rainbow Tables—never to standard document integrity hashes.',
    },
    {
      id: '1.4-c2',
      severity: 'critical',
      title: 'Symmetric Requires Same-Key Decryption & Digital Signatures Reverse Key Flow',
      detail:
        'Symmetric encryption must show the identical shared key decrypting ciphertext back to plaintext. For Digital Signatures, the sender signs with their PRIVATE key and everyone verifies with the sender’s PUBLIC key (opposite of asymmetric confidentiality).',
    },
    {
      id: '1.4-c3',
      severity: 'missing',
      title: 'Added Encrypting Data Scopes, Key Exchange/Enclave/Escrow, Tokenization/Masking & Blockchain',
      detail:
        'Added entire missing Messer 1.4 topics: BitLocker/FileVault, EFS, TDE vs. Column DB encryption, TLS/IPsec, Key Stretching, In-Band vs. OOB Key Exchange, Secure Enclave, Key Escrow, CSR/SAN/Wildcard/OCSP Stapling, Tokenization (NFC, no crypto), Data Masking, and Blockchain.',
    },
  ],
  concepts: [
    {
      id: 'd1-4-data-encryption-scopes',
      title: 'Encrypting Data (At Rest, In Transit & Key Strength)',
      subtitle: 'FDE, EFS, TDE vs. Column DB, HTTPS/TLS/IPsec, Key Lengths & Key Stretching',
      column: 'Data Encryption',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'lock',
      isMissingFromBase: true,
      hotspotCoords: { x: 26, y: 39 },
      summary:
        'Cryptographic security relies on Public Algorithms paired with Secret Keys (never hidden algorithms). Choosing the right encryption scope—Full-Disk, File-Level, Database, or Network Tunnel—plus strong key lengths and Key Stretching protects data everywhere.',
      videoTitle: 'Encrypting Data',
      videoUrl: 'https://www.youtube.com/watch?v=jpsc4c7lntw',
      videoDuration: '9:48',
      steps: [
        {
          id: 'enc-rest',
          title: 'Data at Rest: FDE & File-Level (EFS)',
          badge: 'BITLOCKER / EFS',
          packetLabel: 'DISK + FILE',
          metric: 'Stolen-Laptop Safe',
          detail:
            'Full-Disk Encryption (FDE) encrypts the entire volume (Windows BitLocker, macOS FileVault)—protecting powered-off stolen drives. File-Level Encryption (Windows EFS) protects specific folders/files per user while leaving the OS readable.',
          examHint: 'BitLocker/FileVault = Full-Disk Encryption; EFS = File/Folder-Level Encryption.',
        },
        {
          id: 'enc-db',
          title: 'Database Encryption: TDE vs. Column-Level',
          badge: 'DB SCOPES',
          packetLabel: 'TDE VS COLUMN',
          metric: 'Granular Control',
          detail:
            'Transparent Data Encryption (TDE) encrypts the entire database file on disk transparently to apps. Column-Level Encryption selectively encrypts only high-sensitivity columns (e.g., SSN or credit card column) with separate keys and lower performance overhead.',
          examHint: 'TDE = whole DB file; Column-Level = selective sensitive fields (SSN/CC).',
        },
        {
          id: 'enc-transit',
          title: 'Data in Transit: HTTPS, TLS VPN & IPsec VPN',
          badge: 'PROTECT MOTION',
          packetLabel: 'TLS / IPSEC',
          metric: 'Encrypted Tunnels',
          detail:
            'Protect network traffic using HTTPS (TLS for web/apps), Client Remote-Access SSL/TLS VPNs (TCP 443 for roaming laptops), and Site-to-Site IPsec VPNs linking branch offices across untrusted public internet links.',
          examHint: 'Symmetric (AES) encrypts the actual bulk payload inside TLS/IPsec tunnels for speed.',
        },
        {
          id: 'enc-strength',
          title: 'Key Lengths, Scaling & Key Stretching',
          badge: '128b vs 3072b',
          packetLabel: 'STRECH + AES',
          metric: 'Public Algo / Secret Key',
          detail:
            'Symmetric ciphers (AES) use the SAME shared key to encrypt AND decrypt (fast, ≥128-bit keys, but hard to scale beyond ~10 users). Asymmetric ciphers need much longer keys (≥3072-bit). Key Stretching / Strengthening (PBKDF2/bcrypt) runs passwords + salts through thousands of slow rounds to thwart brute-force cracking.',
          examHint: 'Always trust vetted Public Algorithms + Secret Keys—never proprietary secret algorithms.',
        },
      ],
      messerNotes: [
        {
          heading: 'Encryption Scopes (Messer 1.4 — Encrypting Data)',
          bullets: [
            'Full-Disk Encryption (FDE): BitLocker (Windows), FileVault (macOS).',
            'File-Level Encryption: Encrypting File System (EFS) for individual files/folders.',
            'Database Encryption: Transparent Data Encryption (TDE = whole DB) vs. Column-Level (specific sensitive columns).',
            'Data in Transit: HTTPS, client-to-site SSL/TLS VPN, site-to-site IPsec VPN.',
            'Key Lengths: Symmetric ≥128-bit (fast, ~10-user key-scaling limit) vs. Asymmetric ≥3072-bit.',
            'Key Stretching strengthens weak human passwords by iterating hashing/salting thousands of times.',
          ],
        },
      ],
      examTrap:
        'Symmetric encryption uses ONE shared key for both encryption AND decryption (fast for bulk data), whereas Asymmetric keys are mathematically much larger (≥3072-bit vs. ≥128-bit) and far slower.',
      quiz: {
        question:
          'A database administrator needs to encrypt only the Social Security Number field in a 40-column HR table while minimizing query overhead on the remaining 39 columns. Which encryption scope is BEST?',
        options: [
          'Full-Disk Encryption (BitLocker)',
          'Column-Level Database Encryption',
          'Site-to-Site IPsec VPN',
          'Transparent Data Encryption (TDE)',
        ],
        correctIndex: 1,
        explanation:
          'Column-Level Encryption protects specific sensitive columns (such as SSNs) selectively, whereas TDE encrypts the entire database file and BitLocker encrypts the entire OS disk.',
      },
    },
    {
      id: 'd1-4-key-exchange-hardware',
      title: 'Key Exchange, Hardware Vaults & Key Escrow',
      subtitle: 'In-Band ECDHE vs. OOB, TPM, HSM, Secure Enclave & Centralized Key Management',
      column: 'Keys & Hardware',
      color: 'purple',
      schemaType: 'flow',
      visualIcon: 'cpu',
      isExamTrap: true,
      hotspotCoords: { x: 74, y: 74 },
      summary:
        'Solving symmetric key distribution requires secure In-Band or Out-of-Band Key Exchange, while protecting private root keys demands dedicated hardware vaults (TPM, HSM, Secure Enclave) paired with Centralized Key Management and Key Escrow.',
      videoTitle: 'Key Exchange & Encryption Technologies',
      videoUrl: 'https://www.youtube.com/watch?v=U6BWn81P5Ec',
      videoDuration: '3:39',
      steps: [
        {
          id: 'kx-inband-oob',
          title: 'Key Exchange: In-Band (ECDHE) vs. Out-of-Band',
          badge: 'SHARED SECRET',
          packetLabel: 'IN-BAND / OOB',
          metric: 'Never Send Raw Key',
          detail:
            'Out-of-Band (OOB) delivers a shared key over a separate channel (physical courier, phone call). In-Band uses asymmetric crypto over the same network: either wrapping an ephemeral session key (TLS/PGP/GPG) or using Diffie-Hellman / ECDHE (own private key + peer’s public key mathematically derive the identical symmetric key without ever transmitting it!).',
          examHint: 'ECDHE / Diffie-Hellman derives the exact same shared symmetric key on both ends without sending it across the wire.',
        },
        {
          id: 'kx-tpm-hsm',
          title: 'TPM (Motherboard) vs. HSM (Enterprise)',
          badge: 'HARDWARE ROOTS',
          packetLabel: 'TPM / HSM ACCEL',
          metric: 'Tamper-Resistant',
          detail:
            'TPM (Trusted Platform Module) is a security chip on an endpoint motherboard storing BitLocker disk keys, certificates, and boot integrity measurements. HSM (Hardware Security Module) is a high-speed enterprise appliance or PCIe card protecting CA/server keys with hardware cryptographic accelerators.',
          examHint: 'TPM = single endpoint motherboard chip; HSM = enterprise server/CA appliance with crypto accelerators.',
        },
        {
          id: 'kx-enclave',
          title: 'Secure Enclave',
          badge: 'ISOLATED SILICON',
          packetLabel: 'BOOT ROM + TRNG',
          metric: 'Immutable Root',
          detail:
            'A Secure Enclave is an isolated cryptographic subsystem embedded directly inside modern SoCs (smartphones/laptops) with its own secure boot ROM, true random number generator (TRNG), encrypted memory, and immutable hardware root keys inaccessible to the main OS.',
          examHint: 'Secure Enclave isolates biometric and root-key operations even if the main OS kernel is compromised.',
        },
        {
          id: 'kx-escrow-mgmt',
          title: 'Key Escrow & Centralized Key Management',
          badge: 'LIFECYCLE OPS',
          packetLabel: 'ESCROW + ROTATE',
          metric: 'Zero Data Lockout',
          detail:
            'Key Escrow securely stores recovery copies of encryption keys with a trusted third party or corporate vault so the business can decrypt files if an employee leaves or loses keys. Centralized Key Management separates keys from stored data and automates key rotation.',
          examHint: 'Departed employee encrypted critical corporate files? Key Escrow recovers them!',
        },
      ],
      messerNotes: [
        {
          heading: 'Key Exchange & Hardware Modules (Messer 1.4)',
          bullets: [
            'Out-of-Band (OOB): Physical courier, phone call, or postal delivery of shared keys.',
            'In-Band: Asymmetric encryption wrapping ephemeral session keys (TLS, PGP/GPG), or Key Exchange algorithms (own private + peer public = identical shared symmetric key).',
            'TPM: Motherboard chip for local disk encryption keys; HSM: Dedicated enterprise hardware with cryptographic accelerators.',
            'Secure Enclave: Dedicated silicon subsystem with secure boot ROM, True RNG, and immutable root keys.',
            'Key Escrow recovers departed employee data; Centralized Key Management separates keys from data and runs automatic key rotation.',
          ],
        },
      ],
      examTrap:
        'Do not confuse TPM and HSM: a laptop using BitLocker relies on its motherboard TPM, whereas a high-traffic web cluster or Certificate Authority offloads TLS/signing operations to a dedicated HSM.',
      quiz: {
        question:
          'A senior researcher abruptly leaves the company after encrypting project files on a corporate laptop. Which cryptographic governance mechanism allows the company to legally recover and decrypt those business files?',
        options: ['OCSP Stapling', 'Key Escrow', 'Steganography', 'Salting'],
        correctIndex: 1,
        explanation:
          'Key Escrow securely stores backup recovery keys with an authorized corporate vault or third party so organizations never lose permanent access to encrypted business data.',
      },
    },
    {
      id: 'd1-4-hashing-signatures',
      title: 'Hashing, Password Salting & Digital Signatures',
      subtitle: '64-char hex SHA-256 digests, per-user salts defeating Rainbow Tables & reversed-key signatures',
      column: 'Integrity & Auth',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'key',
      isExamTrap: true,
      hotspotCoords: { x: 74, y: 39 },
      summary:
        'Cryptographic hashing creates an irreversible fixed-length fingerprint for file integrity and password storage. Adding unique per-user Salts defeats Rainbow Tables, while Digital Signatures reverse asymmetric keys to prove Integrity, Authentication, and Non-Repudiation.',
      videoTitle: 'Hashing and Digital Signatures',
      videoUrl: 'https://www.youtube.com/watch?v=EcGmQjl6XEo',
      videoDuration: '10:24',
      steps: [
        {
          id: 'hash-sha256',
          title: 'One-Way Hashing & 64-Char Hex SHA-256',
          badge: '256 BITS = 64 HEX',
          packetLabel: '0x9F86D0...E1A4',
          metric: 'Avalanche Effect',
          detail:
            'Hashing maps any input size into a fixed-length one-way digest. Audit Fix: SHA-256 outputs 256 bits = exactly 64 hexadecimal characters (0–9, a–f)—NEVER decimal digits! Flipping a single input bit drastically changes the entire digest (Avalanche Effect).',
          examHint: 'MD5 is deprecated due to Hash Collisions (two different files producing the same hash).',
        },
        {
          id: 'hash-salt',
          title: 'Password Hashing + Unique Salts (NOT Docs!)',
          badge: 'DEFEAT RAINBOW',
          packetLabel: 'PWD + SALT -> HASH',
          metric: 'Per-User Random',
          detail:
            'Passwords are ALWAYS hashed—never encrypted—so even DB admins cannot read them. Audit Fix: Salts protect PASSWORDS (separate from document integrity hashing!). Appending a unique random Salt per user ensures identical passwords yield completely different hashes, defeating precomputed Rainbow Tables.',
          examHint: 'Rainbow Table attack? Mitigate with unique per-user Salts + Key Stretching.',
        },
        {
          id: 'hash-digsig',
          title: 'Digital Signatures (Reversed Asymmetric Keys)',
          badge: 'PRIV SIGN -> PUB VER',
          packetLabel: 'SIGN(PRIV) / VER(PUB)',
          metric: 'Opposite of Encrypt',
          detail:
            'To send confidential data you encrypt with the RECIPIENT’s public key. Digital Signatures REVERSE that flow: the sender hashes the document and encrypts the hash with the SENDER’s PRIVATE key. Recipients verify the hash using the SENDER’s PUBLIC key.',
          examHint: 'Encrypting for privacy = Recipient Public Key. Signing for authenticity = Sender Private Key.',
        },
        {
          id: 'hash-proofs',
          title: '3 Guarantees of Digital Signatures',
          badge: 'INT + AUTH + NON-REP',
          packetLabel: 'TAMPER = FAIL',
          metric: 'No Confidentiality',
          detail:
            'When the decrypted signature hash matches the freshly computed message hash, three guarantees are proven mathematically: (1) Integrity (unaltered message), (2) Authentication (verified sender), and (3) Non-Repudiation (sender cannot deny signing).',
          examHint: 'If a single byte is altered in transit, the recomputed hash will NOT match the signature.',
        },
      ],
      messerNotes: [
        {
          heading: 'Hashing & Salting Audit Fixes (Messer 1.4)',
          bullets: [
            'SHA-256 = 256 bits = 64 hexadecimal characters (Audit Fix: base image mistakenly drew decimal numbers).',
            'Avalanche Effect: Changing one character completely changes the hash output.',
            'Hash Collision: Two distinct inputs producing the exact same digest (reason MD5 is broken/deprecated).',
            'Passwords are hashed, never encrypted; unique per-user Salts defeat Rainbow Table lookups (keep separate from document integrity hashes!).',
          ],
        },
        {
          heading: 'Digital Signature Reversed Key Flow',
          bullets: [
            'Sender hashes message -> encrypts digest with Sender PRIVATE key -> attaches signature.',
            'Receiver computes fresh hash AND decrypts signature with Sender PUBLIC key -> match proves Integrity, Authentication, and Non-Repudiation.',
          ],
        },
      ],
      examTrap:
        'Watch for the classic SY0-701 swap: Confidentiality encrypts with the RECEIVER’s public key, whereas Digital Signatures sign with the SENDER’s private key and verify with the SENDER’s public key.',
      quiz: {
        question:
          'Two users happen to pick the exact same password on a web portal, yet the database stores two completely different hash digests for their accounts. What cryptographic technique makes this happen and defeats Rainbow Tables?',
        options: [
          'Adding a unique random Salt per user before hashing',
          'Using MD5 to trigger a hash collision',
          'Encrypting both passwords with a shared AES key',
          'Publishing the hashes to a CRL distribution point',
        ],
        correctIndex: 0,
        explanation:
          'Unique per-user random Salts appended before hashing guarantee identical passwords produce completely distinct digests, rendering precomputed Rainbow Tables useless.',
      },
    },
    {
      id: 'd1-4-pki-certificates',
      title: 'PKI Hierarchy, Certificate Lifecycle & Revocation',
      subtitle: 'Root/Intermediate CA, CSR workflow, SAN & Wildcard certs, CRL vs. OCSP Stapling',
      column: 'PKI & Trust',
      color: 'orange',
      schemaType: 'stack',
      visualIcon: 'filecheck',
      isExamTrap: true,
      hotspotCoords: { x: 26, y: 74 },
      summary:
        'Public Key Infrastructure (PKI) binds public keys to verified identities using X.509 digital certificates anchored to a Root of Trust—supporting CSR issuance, SAN/Wildcard flexibility, and fast revocation checks via CRL and OCSP Stapling.',
      videoTitle: 'Public Key Infrastructure & Certificates',
      videoUrl: 'https://www.youtube.com/watch?v=cLa94BZH_9s',
      videoDuration: '14:38',
      steps: [
        {
          id: 'pki-hierarchy',
          title: 'Root of Trust: Public CA, Internal CA & Web of Trust',
          badge: 'TRUST CHAIN',
          packetLabel: 'ROOT -> INTER -> LEAF',
          metric: 'X.509 Chain',
          detail:
            'Browsers pre-trust Root CAs (kept offline for maximum security), which sign online Intermediate CAs that issue end-entity X.509 certificates. Organizations also deploy an Internal CA for intranet hosts, while PGP/GPG uses decentralized peer-vouched Web of Trust.',
          examHint: 'Root CA stays offline; Intermediate CAs handle day-to-day certificate signing.',
        },
        {
          id: 'pki-csr',
          title: 'CSR (Certificate Signing Request) Workflow',
          badge: 'PUBLIC KEY ONLY',
          packetLabel: 'GEN PAIR -> CSR',
          metric: 'Private Key Stays Local',
          detail:
            'To obtain a certificate: (1) Server generates a public/private key pair locally, (2) Server submits a CSR containing its PUBLIC key and domain details to the CA—NEVER the private key! (3) CA validates domain ownership and signs the X.509 certificate.',
          examHint: 'NEVER transmit your private key inside a CSR—only your public key goes to the CA.',
        },
        {
          id: 'pki-san-wild',
          title: 'SAN & Wildcard (`*.domain.com`) Certificates',
          badge: 'MULTI-DOMAIN',
          packetLabel: 'SAN / *.DOMAIN',
          metric: 'Scalable TLS',
          detail:
            'A Subject Alternative Name (SAN) certificate lists multiple distinct hostnames/domains (e.g., `app.org.com`, `api.partner.net`) in one cert. A Wildcard certificate (`*.example.com`) secures unlimited first-level subdomains under one domain—convenient, though one leaked key compromises every subdomain.',
          examHint: 'Wildcard (`*.domain.com`) covers subdomains of ONE domain; SAN covers multiple distinct FQDNs/domains.',
        },
        {
          id: 'pki-revocation',
          title: 'CRL vs. OCSP & OCSP Stapling (Heartbleed)',
          badge: 'REVOCATION CHECK',
          packetLabel: 'STAPLED STATUS',
          metric: 'Real-Time & Private',
          detail:
            'When private keys leak (e.g., 2014 Heartbleed bug), certs must be revoked. CRLs (Certificate Revocation Lists at CRL Distribution Points) grow huge and lag; OCSP checks status in real time; OCSP Stapling lets the web server fetch a CA-signed timestamped status and "staple" it into the TLS handshake—faster and protects user browsing privacy.',
          examHint: 'OCSP Stapling eliminates client-to-CA round trips and hides user browsing history from the CA.',
        },
      ],
      messerNotes: [
        {
          heading: 'PKI & Certificate Lifecycle (Messer 1.4)',
          bullets: [
            'Root of Trust: Offline Root CA -> Online Intermediate CA -> X.509 Leaf Certs (Public CA vs. Internal CA vs. Web of Trust).',
            'CSR (Certificate Signing Request): Sends server’s public key + org identity to CA; private key never leaves the server.',
            'SAN (Subject Alternative Name) secures multiple distinct hostnames/domains; Wildcard (`*.domain.com`) secures subdomains under one domain.',
            'Revocation: CRL (batch list via CRL Distribution Points) vs. OCSP (real-time query) vs. OCSP Stapling (server attaches CA-signed response during TLS handshake).',
            'Real-world revocation crisis: 2014 Heartbleed OpenSSL vulnerability forced mass certificate revocations.',
          ],
        },
      ],
      examTrap:
        'A Wildcard certificate (`*.company.com`) does NOT cover multi-level subdomains (`a.b.company.com`) or a second root domain (`company.org`)—use a SAN certificate when securing multiple distinct domains.',
      quiz: {
        question:
          'A security architect wants browsers to verify certificate revocation status in real time WITHOUT forcing every client browser to contact the external CA directly (preserving client privacy and lowering latency). Which mechanism should be enabled on the web server?',
        options: [
          'Static CRL Distribution Point downloads',
          'OCSP Stapling',
          'Web of Trust peer signing',
          'Wildcard CSR regeneration',
        ],
        correctIndex: 1,
        explanation:
          'With OCSP Stapling, the web server periodically retrieves a signed, timestamped OCSP response from the CA and staples it directly into the TLS handshake—improving speed and client privacy.',
      },
    },
    {
      id: 'd1-4-obfuscation-blockchain',
      title: 'Tokenization, Data Masking, Steganography & Blockchain',
      subtitle: 'Non-cryptographic obfuscation, NFC tokens, hidden data & tamper-evident ledgers',
      column: 'Obfuscation & Ledger',
      color: 'amber',
      schemaType: 'compare',
      visualIcon: 'database',
      isMissingFromBase: true,
      hotspotCoords: { x: 84, y: 80 },
      summary:
        'Beyond classic encryption, SY0-701 covers Obfuscation (Tokenization, Data Masking, Steganography—noting Security through Obscurity alone is weak) and Blockchain’s hash-chained distributed ledger preventing retroactive tampering.',
      videoTitle: 'Obfuscation & Blockchain Technology',
      videoUrl: 'https://www.youtube.com/watch?v=LfuTMzZke4g',
      videoDuration: '8:00',
      steps: [
        {
          id: 'obf-token',
          title: 'Tokenization (NFC Mobile Pay — ZERO Crypto!)',
          badge: 'NO ENCRYPTION',
          packetLabel: 'TOKEN VAULT + NFC',
          metric: 'Single-Use Token',
          detail:
            'Tokenization replaces sensitive PANs/credit cards or SSNs with meaningless random single-use tokens stored inside a secure Token Service Server (used in Apple/Google Pay NFC tap-to-pay). Crucial SY0-701 fact: Tokenization uses NO mathematical encryption or hashing—there is zero mathematical relationship between token and real card number.',
          examHint: 'Tokenization = lookup vault substitution with NO encryption and NO hashing!',
        },
        {
          id: 'obf-masking',
          title: 'Data Masking',
          badge: 'HIDE DIGITS',
          packetLabel: '****-****-2512',
          metric: 'UI & Dev Safety',
          detail:
            'Data Masking conceals part or all of sensitive fields when displayed or copied—such as printing `****-****-****-2512` on retail receipts or masking customer records via reversible substitution before handing a dataset to software testers.',
          examHint: 'Partial masking on receipts (`****-2512`) or anonymized dev tables = Data Masking.',
        },
        {
          id: 'obf-stego',
          title: 'Steganography & Security Through Obscurity',
          badge: 'HIDDEN IN PLAIN SIGHT',
          packetLabel: 'COVERTEXT / MIC',
          metric: 'Obscurity != Security',
          detail:
            'Steganography hides secret payloads inside innocent carrier files ("covertext" such as JPEG images, audio, or network packets) or color-laser Printer Yellow Dots (Machine Identification Code / MIC). Caveat: Security through Obscurity fails the moment an attacker discovers the hiding method—pair with real encryption.',
          examHint: 'Color laser printers embed invisible yellow tracking dots (MIC) = physical steganography.',
        },
        {
          id: 'obf-blockchain',
          title: 'Blockchain Distributed Ledger',
          badge: 'HASH-CHAINED',
          packetLabel: 'BLK N -> PREV HASH',
          metric: 'Tamper Rejection',
          detail:
            'A Blockchain replicates a public/permissioned distributed ledger across every participating node. Transactions bundle into blocks linked by cryptographic hashes of the previous block—altering any historical block breaks every downstream hash so the network automatically rejects the tamper. Use cases: payments, digital ID, supply chain, voting, property titles.',
          examHint: 'Distributed copies + chained block hashes make retroactive tampering immediately detectable and rejected.',
        },
      ],
      messerNotes: [
        {
          heading: 'Obfuscation (Messer 1.4)',
          bullets: [
            'Tokenization: Replaces sensitive values (CC/SSN) with random tokens mapped in a Token Service Server (e.g., NFC mobile payments). Uses NO encryption and NO hashing.',
            'Data Masking: Obscures characters (`****-****-****-2512` on receipts) or substitutes sensitive columns for non-production environments.',
            'Steganography: Hides data inside covertext (images, docs, packets) and printer yellow dots (MIC).',
            'Security through Obscurity caveat: Relying solely on secrecy of a technique is weak once discovered.',
          ],
        },
        {
          heading: 'Blockchain Technology (Messer 1.4)',
          bullets: [
            'Distributed ledger duplicated across all nodes—no single central authority required.',
            'Each block stores transactions plus the cryptographic hash of the previous block.',
            'Any single-bit tamper breaks the hash chain and is rejected by consensus nodes.',
            'SY0-701 use cases: financial payments, digital identity, supply-chain tracking, voting records, and land/asset titles.',
          ],
        },
      ],
      examTrap:
        'Exam favorite: Tokenization does NOT encrypt or hash your credit card number! Even if a merchant is breached, a stolen single-use NFC token cannot be mathematically reversed back into the real card number.',
      quiz: {
        question:
          'When a shopper taps their smartphone at an NFC terminal, the merchant receives a random one-time substitute string mapped back to the card only inside the bank’s Token Service Server—with no encryption or hashing algorithm converting one into the other. What technique is this?',
        options: ['Symmetric AES-GCM', 'Tokenization', 'Steganography', 'Salted SHA-256'],
        correctIndex: 1,
        explanation:
          'Tokenization substitutes sensitive data (such as a credit card PAN) with a non-mathematical random token via a Token Service Server, using neither encryption nor hashing.',
      },
    },
  ],
};

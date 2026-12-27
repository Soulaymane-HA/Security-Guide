import { ObjectiveModule } from '../../types';

export const OBJ_4_6: ObjectiveModule = {
  code: '4.6',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.6: IDENTITY & ACCESS MANAGEMENT (IAM)',
  subtitle: 'Authentication Gatekeeper, 4-Factor MFA, Access Control Models & JIT PAM',
  baseImagePath: '/images/4.6-Identity-and-Access-Management-IAM.jpg',
  examFocus:
    'Distinguish Authentication (who you are) from Authorization (what you can access); enforce inline 4-Factor MFA (including Geolocation) and Password Security before SSO/Federation (SAML web vs. OAuth/OIDC mobile); master MAC/DAC/RBAC/ABAC/Rule-Based/Time-of-Day/Least Privilege and JIT Ephemeral PAM.',
  auditCorrections: [
    {
      id: '4.6-c1',
      severity: 'critical',
      title: 'Critical Flow Fix: MFA Must Sit Inline (Never Bypassed!)',
      detail:
        'In the static infographic, the top "Who are you?" arrow routes directly from Box 1 (Identity Proofing) into Box 3 (Federation & SSO Hub), bypassing Box 2 (MFA). In production IAM, MFA sits strictly inline as a mandatory checkpoint before any SSO assertion or OAuth token is minted.',
    },
    {
      id: '4.6-c2',
      severity: 'typo',
      title: 'Fixed Broken PAM Heading & Box 1 Typos',
      detail:
        'Corrected malformed heading "PAM (PRIVILEGED ACCESS MANAGEMENT (PAM)" to "PRIVILEGED ACCESS MANAGEMENT (PAM)", removed stray trailing commas in Box 1, and standardized "Directory Enrolment" to "Directory Enrollment".',
    },
    {
      id: '4.6-c3',
      severity: 'missing',
      title: 'Added Prof Messer 4.6 Deep-Dives: Password Security, 4th MFA Factor & Rule-Based/Time-of-Day',
      detail:
        'Incorporated the entire missing Password Security lesson (Entropy, Passphrases, Age/History, Password Managers, Passwordless FIDO2), the 4th MFA Factor ("Somewhere You Are" GPS/IP), 3-Stage Identity Proofing (Resolution/Validation/Attestation), LDAP X.500 DN/DIT, SAML web-vs-mobile limits, and Rule-Based / Time-of-Day / Least Privilege controls.',
    },
  ],
  concepts: [
    {
      id: '46-proofing-federation',
      title: 'Identity Proofing, Lifecycle & Federation (LDAP / SAML / OAuth)',
      subtitle: '3-Stage Identity Proofing, Provisioning/Deprovisioning, X.500 LDAP & SSO Protocols',
      column: 'Authentication & Federation',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'users',
      hotspotCoords: { x: 24, y: 55 },
      summary:
        'IAM matches the right permissions to the right user across their full lifecycle—starting with 3-stage identity proofing, provisioning/deprovisioning inside X.500 LDAP directories, and federated SSO via SAML (web) or OAuth 2.0 / OIDC (modern & mobile).',
      videoTitle: 'Identity and Access Management',
      videoUrl: 'https://www.youtube.com/watch?v=ZoOyyqhptik',
      videoDuration: '12:46',
      steps: [
        {
          id: '46-pf-1',
          title: '3-Stage Identity Proofing',
          badge: 'PROOFING',
          packetLabel: 'ID-VERIFY',
          metric: '3 Mandatory Stages',
          detail:
            'Before issuing credentials, organizations verify real-world identity in three formal stages: (1) Resolution (uniquely identifying the applicant), (2) Validation (verifying official documents/IDs are genuine), and (3) Attestation (confirming the live applicant matches the validated identity).',
          examHint: 'Memorize the exact 3 stages in order: Resolution -> Validation -> Attestation.',
        },
        {
          id: '46-pf-2',
          title: 'Provisioning, Updates & Deprovisioning',
          badge: 'LIFECYCLE',
          packetLabel: 'HR-SYNC',
          metric: 'Onboarding -> Offboarding',
          detail:
            'Provisioning creates accounts with least-privilege rights at hire, mid-lifecycle updates adjust roles on transfers (preventing privilege creep), and deprovisioning promptly disables accounts upon termination—ensuring interoperability across VPNs, AD/LDAP, and SaaS APIs.',
          examHint: 'Watch for privilege creep on job changes and stale accounts from delayed deprovisioning.',
        },
        {
          id: '46-pf-3',
          title: 'LDAP & X.500 Directory Structure',
          badge: 'DIRECTORY',
          packetLabel: 'LDAP-DN',
          metric: 'ITU X.500 DIT',
          detail:
            'Lightweight Directory Access Protocol (LDAP) is built on the ITU X.500 directory standard. Objects live in a hierarchical Directory Information Tree (DIT) composed of Container objects (OU, DC) and Leaf objects (users, printers), uniquely addressed by a Distinguished Name (DN).',
          examHint: 'DN = Distinguished Name (full path like cn=Jane,ou=SOC,dc=corp,dc=com); DIT = container + leaf tree.',
        },
        {
          id: '46-pf-4',
          title: 'SSO & Federation: SAML vs. OAuth 2.0 / OIDC',
          badge: 'FEDERATION',
          packetLabel: 'SAML / OIDC',
          metric: 'Web vs. Mobile/API',
          detail:
            'Federation links identities across separate organizations. SAML exchanges XML assertions between Identity Provider (IdP) and Service Provider (SP) for browser-based web SSO—it was NOT designed for native mobile or multi-device flows. OAuth 2.0 (authorization tokens) + OpenID Connect / OIDC (authentication identity layer) power modern web, API, and mobile apps.',
          examHint: 'SAML = XML assertions for web browsers (not mobile); OAuth 2.0 = authorization; OIDC = authentication layer on OAuth.',
        },
      ],
      messerNotes: [
        {
          heading: 'Identity Proofing & Full Account Lifecycle',
          bullets: [
            '3-Stage Identity Proofing: Resolution (uniquely identify individual) -> Validation (confirm ID authenticity) -> Attestation (confirm applicant owns the identity).',
            'Lifecycle includes Provisioning (new hire), ongoing role modifications & access monitoring, and Deprovisioning (offboarding).',
            'Interoperability: align enterprise VPNs, cloud apps, and third-party services so they speak common directory/API standards (LDAP/AD, SAML, OAuth/OIDC).',
          ],
        },
        {
          heading: 'LDAP X.500 vs. SAML vs. OAuth/OIDC',
          bullets: [
            'LDAP derives from ITU X.500 and organizes Container + Leaf objects inside a Directory Information Tree (DIT) using Distinguished Names (DN).',
            'SAML uses XML assertions across a 3-party browser redirect flow (User Agent, IdP, SP) and struggles with native mobile apps.',
            'OAuth 2.0 delegates authorization (scoped API access tokens) while OpenID Connect (OIDC) layers identity authentication on top of OAuth 2.0.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Do NOT treat OAuth 2.0 alone as an authentication protocol (OAuth = Authorization; OIDC adds Authentication), and remember SAML was designed for browser-based SSO—not native mobile apps!',
      quiz: {
        question:
          'A company is building a new native iOS and Android customer app that needs federated sign-in and scoped API access to user profiles. Why should the architect select OAuth 2.0 with OpenID Connect (OIDC) instead of SAML?',
        options: [
          'SAML cannot exchange assertions across separate organizational boundaries',
          'SAML relies on browser-based XML redirects not built for native mobile apps, whereas OAuth 2.0 + OIDC provides mobile-friendly authorization and authentication tokens',
          'OAuth 2.0 natively replaces X.500 LDAP Distinguished Names inside Active Directory',
          'SAML requires biometric attestation before every single HTTP request',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer highlights that SAML was engineered for web-browser SSO (XML assertions) and is poorly suited to native mobile/multi-device flows. OAuth 2.0 handles delegated authorization tokens and OIDC layers modern authentication on top.',
      },
    },
    {
      id: '46-mfa-biometrics',
      title: 'Inline 4-Factor MFA & Biometrics Math (FAR / FRR / CER)',
      subtitle: 'Know, Have, Are (Irreversible Math Template) & 4th Factor: Somewhere You Are',
      column: 'Authentication & Federation',
      color: 'teal',
      schemaType: 'compare',
      visualIcon: 'shield',
      isExamTrap: true,
      hotspotCoords: { x: 27, y: 55 },
      summary:
        'True MFA combines two or more distinct authentication factor categories inline before granting access—including the frequently overlooked 4th factor ("Somewhere You Are" GPS/IP geolocation) and biometric math templates governed by FAR, FRR, and CER.',
      videoTitle: 'Multifactor Authentication',
      videoUrl: 'https://www.youtube.com/watch?v=MpIzA4fNWew',
      videoDuration: '4:29',
      steps: [
        {
          id: '46-mfa-1',
          title: 'Factor 1 & 2: Know + Have',
          badge: 'KNOW + HAVE',
          packetLabel: 'PWD + TOTP',
          metric: '2+ Distinct Types',
          detail:
            'Something You Know (password, PIN, passphrase) paired with Something You Have (smart card, hardware FIDO2 key, mobile authenticator app, SMS code). Requiring a password PLUS a PIN is NOT MFA—both belong to the same "Know" category!',
          examHint: 'Two passwords or password + security question = Single-Factor, NOT MFA.',
        },
        {
          id: '46-mfa-2',
          title: 'Factor 3: Biometrics Math (FAR / FRR / CER)',
          badge: 'BIOMETRICS',
          packetLabel: 'MATH-HASH',
          metric: 'Lower CER = Better',
          detail:
            'Biometrics ("Something You Are"—fingerprint, iris, face) store an irreversible mathematical representation/template rather than a raw photo. If stolen, you CANNOT change your fingerprints! Accuracy balances False Acceptance Rate (FAR — impostor let in) vs. False Rejection Rate (FRR — valid user blocked); their intersection is the Crossover Error Rate (CER).',
          examHint: 'Biometrics store a mathematical representation (not an image) and cannot be revoked/rotated if breached.',
        },
        {
          id: '46-mfa-3',
          title: 'Factor 4: Somewhere You Are (Geolocation)',
          badge: '4TH FACTOR',
          packetLabel: 'GPS / IP-GEO',
          metric: 'Impossible Travel',
          detail:
            'The 4th Prof Messer MFA factor uses mobile GPS coordinates or IP geolocation to verify physical location—blocking logins from unauthorized countries or "impossible travel" (e.g., New York to Tokyo in 10 minutes). Watch out for IPv6 and VPN geolocation inaccuracies.',
          examHint: 'Geolocation ("Somewhere You Are") catches impossible-travel attacks, though IPv6/VPNs complicate IP-based lookup.',
        },
        {
          id: '46-mfa-4',
          title: 'Mandatory Inline Checkpoint (Zero Bypass)',
          badge: 'INLINE GATE',
          packetLabel: 'MFA-PASS',
          metric: 'Pre-Token Gate',
          detail:
            'MFA must sit directly inline between initial credential validation and the SSO/Federation Hub. Any architectural shortcut allowing direct identity-to-SSO flow without MFA verification completely collapses phishing and credential-stuffing resistance.',
          examHint: 'Never allow SSO or legacy protocols (IMAP/POP3/basic auth) to bypass inline MFA checks.',
        },
      ],
      messerNotes: [
        {
          heading: 'All 4 SY0-701 Authentication Factors',
          bullets: [
            'Something You Know: passwords, PINs, passphrases, pattern lock.',
            'Something You Have: hardware token, smart card, phone/TOTP app, SMS/push.',
            'Something You Are: fingerprint, retina/iris, facial geometry (stored as a mathematical template—never resettable if breached).',
            'Somewhere You Are (4th Factor): GPS coordinates & IP geolocation; detects impossible travel, though IPv6 geolocation can be imprecise.',
          ],
        },
        {
          heading: 'Biometric Tuning Metrics (FAR, FRR, CER)',
          bullets: [
            'FAR (False Acceptance Rate / Type II): unauthorized attacker is mistakenly accepted — most dangerous security failure.',
            'FRR (False Rejection Rate / Type I): legitimate employee is mistakenly locked out — harms usability.',
            'CER / EER (Crossover / Equal Error Rate): sensitivity point where FAR = FRR; lower CER means a more accurate biometric scanner.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Password + PIN is NOT MFA (same factor). Also remember: biometrics store a mathematical template (NOT a raw photo), cannot be changed if compromised, and "Somewhere You Are" (GPS/IP) is the 4th SY0-701 factor!',
      quiz: {
        question:
          'A security engineer increases the sensitivity threshold of a data center biometric fingerprint scanner to stop unauthorized impostors from ever getting accepted. What is the direct expected side effect of this tuning change?',
        options: [
          'False Acceptance Rate (FAR) increases while False Rejection Rate (FRR) decreases',
          'False Acceptance Rate (FAR) decreases while False Rejection Rate (FRR) increases',
          'The scanner converts stored mathematical templates back into raw bitmap photos',
          'Both FAR and FRR simultaneously drop to zero regardless of Crossover Error Rate (CER)',
        ],
        correctIndex: 1,
        explanation:
          'Making a biometric threshold stricter reduces False Acceptances (FAR) so impostors are blocked, at the trade-off of increasing False Rejections (FRR) where legitimate users must rescan.',
      },
    },
    {
      id: '46-password-security',
      title: 'Password Security, Entropy, Managers & Passwordless Auth',
      subtitle: 'Length & Passphrases, Age/History, Credential Stuffing Defense & FIDO2 Passkeys',
      column: 'Authentication & Federation',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'key',
      isMissingFromBase: true,
      hotspotCoords: { x: 35, y: 40 },
      summary:
        'Almost an entire Prof Messer 4.6 video was omitted from the static infographic: password complexity & entropy, length/passphrases, expiration & history rules, password managers defeating reuse, and cryptographic passwordless authentication.',
      videoTitle: 'Password Security',
      videoUrl: 'https://www.youtube.com/watch?v=eMOe-PLBy1k',
      videoDuration: '6:22',
      steps: [
        {
          id: '46-pwd-1',
          title: 'Complexity, Entropy & Passphrases',
          badge: 'ENTROPY',
          packetLabel: 'HIGH-ENTROPY',
          metric: 'Length > Complexity',
          detail:
            'Entropy measures password unpredictability against brute-force and password-spraying attacks. Long passphrases (e.g., 16+ characters combining random words) dramatically expand the search space while remaining easier for humans to type than short, cryptic strings.',
          examHint: 'Higher entropy & longer minimum length exponentially slow offline hash cracking and spraying.',
        },
        {
          id: '46-pwd-2',
          title: 'Password Age, Expiration & History',
          badge: 'POLICY',
          packetLabel: 'AGE / HIST',
          metric: '30/60/90d + History',
          detail:
            'Maximum password age forces periodic rotation (e.g., 30, 60, or 90 days; high-security 7 or 15 days), minimum age stops users from rapidly cycling passwords to dodge rules, and password history remembers prior hashes so old passwords cannot be reused.',
          examHint: 'Minimum password age prevents users from cycling through 5 dummy passwords in one minute to return to their old favorite.',
        },
        {
          id: '46-pwd-3',
          title: 'Password Reuse Risk & Password Managers',
          badge: 'VAULT',
          packetLabel: 'UNIQUE-CRED',
          metric: '1 Site = 1 Password',
          detail:
            'Reusing one password across websites lets a single third-party breach unlock corporate accounts via credential stuffing. Password managers solve this with an encrypted database, unique random generators, compromised-password health checks, and domain-matched auto-fill (defeating lookalike phishing URLs).',
          examHint: 'Password manager auto-fill also protects against typosquatted phishing domains because the URL fails to match.',
        },
        {
          id: '46-pwd-4',
          title: 'Passwordless Auth (FIDO2 / Passkeys / Windows PIN)',
          badge: 'PASSWORDLESS',
          packetLabel: 'FIDO2-KEY',
          metric: 'Zero Shared Secret',
          detail:
            'Passwordless authentication replaces memorable secrets with hardware-backed asymmetric cryptography (FIDO2/WebAuthn passkeys, Windows Hello PIN/TPM, mobile Face ID). The private key never leaves the user device, eliminating server-side password hash theft and phishing replay.',
          examHint: 'Windows Hello PIN stays local to the TPM chip on that single device—unlike a roaming password.',
        },
      ],
      messerNotes: [
        {
          heading: 'Password Policy Controls (Prof Messer 4.6)',
          bullets: [
            'Complexity & Entropy: mixing character classes + unpredictability thwarts brute-force and password spraying.',
            'Minimum Length & Passphrases: longer strings outperform short complex passwords in cracking resistance.',
            'Age, Expiration & History: max age (30/60/90 or 7/15 days), min age, and history enforcement block cyclic reuse.',
          ],
        },
        {
          heading: 'Password Managers & Passwordless Future',
          bullets: [
            'Password Managers store unique per-site credentials in an encrypted DB, flag weak/breached entries via health checks, and auto-fill only on exact domains.',
            'Passwordless Authentication leverages FIDO2/Passkeys, biometrics on mobile, or TPM-bound Windows PINs so no reusable password traverses the network.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If a user bypasses password history by changing their password 10 times in 5 minutes to reuse their original password, the missing control is Minimum Password Age!',
      quiz: {
        question:
          'An enterprise enforces a password history of 6 passwords and a maximum age of 60 days, yet employees immediately cycle through 6 temporary passwords in two minutes to revert back to their original favorite password. Which setting directly stops this bypass?',
        options: [
          'Increasing password complexity requirements to require two symbols',
          'Enforcing a minimum password age (e.g., 1 to 7 days between changes)',
          'Switching from LDAP to SAML XML assertions',
          'Disabling password manager browser auto-fill extensions',
        ],
        correctIndex: 1,
        explanation:
          'Minimum password age forces a waiting period before a user can change their password again, blocking rapid password cycling meant to flush out the password history list.',
      },
    },
    {
      id: '46-access-controls',
      title: 'Authorization Models: MAC, DAC, RBAC, ABAC, Rule-Based & Least Privilege',
      subtitle: 'Matching Access Control Logic to Enterprise & Government Security Requirements',
      column: 'Authorization Models',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'lock',
      isExamTrap: true,
      hotspotCoords: { x: 77, y: 44 },
      summary:
        'Once Authentication confirms who you are, Authorization decides what you can do. SY0-701 tests six distinct models—MAC, DAC, RBAC, Rule-Based, ABAC, and Time-of-Day—all grounded in the Principle of Least Privilege.',
      videoTitle: 'Access Controls',
      videoUrl: 'https://www.youtube.com/watch?v=9ANHcZwJfdQ',
      videoDuration: '7:49',
      steps: [
        {
          id: '46-ac-1',
          title: 'Least Privilege & Time-of-Day Restrictions',
          badge: 'BASELINE',
          packetLabel: 'MIN-RIGHTS',
          metric: 'Global Time Zones',
          detail:
            'Least Privilege grants users the minimum permissions required for their job (default standard user, not local admin). Time-of-Day restrictions limit logins to scheduled shift windows—architects must account for global employees operating in their native local time zones.',
          examHint: 'Always verify global native time zones when configuring logon hour restrictions for remote staff.',
        },
        {
          id: '46-ac-2',
          title: 'MAC (Mandatory) vs. DAC (Discretionary)',
          badge: 'MAC vs DAC',
          packetLabel: 'LABELS vs ACL',
          metric: 'OS vs Owner',
          detail:
            'MAC (Mandatory Access Control) enforces OS-level sensitivity labels (Confidential, Secret, Top Secret) matched against user clearances—even file creators cannot share below clearance (e.g., SELinux, military). DAC (Discretionary Access Control) lets the resource owner freely assign or delegate ACL permissions (e.g., Windows NTFS, standard Linux file permissions).',
          examHint: 'MAC = system/admin labels (Confidential/Secret/Top Secret); DAC = data owner decides permissions.',
        },
        {
          id: '46-ac-3',
          title: 'RBAC (Role-Based) vs. Rule-Based Access Control',
          badge: 'ROLE vs RULE',
          packetLabel: 'JOB vs CONDITION',
          metric: 'Exam Favorite!',
          detail:
            'RBAC assigns permissions to job roles/groups (e.g., "Help Desk", "Payroll Manager") rather than individual users. Rule-Based Access Control applies admin-defined rules to an object or resource regardless of job title—such as "computer lab open 9 AM–5 PM" or "portal accessible via Chrome browser only" or firewall ACL rules.',
          examHint: 'Don’t confuse Role-Based (RBAC: tied to job function) with Rule-Based (admin-enforced object rules like 9–5 lab or Chrome-only).',
        },
        {
          id: '46-ac-4',
          title: 'ABAC (Attribute-Based Dynamic Context)',
          badge: 'DYNAMIC ABAC',
          packetLabel: 'IF-THEN-CTX',
          metric: 'Multi-Attribute',
          detail:
            'ABAC evaluates rich combinations of dynamic attributes at request time: Subject (department, clearance), Object (file classification), Action (read vs. export), and Environment (IP range, device compliance, time of day)—ideal for Zero Trust policies.',
          examHint: 'If a scenario combines 3+ dynamic conditions (role + IP + device compliance + time + data tag), the answer is ABAC.',
        },
      ],
      messerNotes: [
        {
          heading: 'Six Core Authorization Controls (Messer 4.6)',
          bullets: [
            'Least Privilege: users run with minimal default OS rights; prevents malware from silently gaining admin control.',
            'MAC: strict system-enforced classification labels (Unclassified, Confidential, Secret, Top Secret); users cannot override.',
            'DAC: resource owner controls who accesses their files/folders via ACLs.',
            'RBAC: permissions bound to organizational job roles (fast onboarding/transfers).',
            'Rule-Based: system administrator configures explicit rules on objects (e.g., 9–5 lab access, Chrome-only browser requirement).',
            'ABAC: fine-grained dynamic policies evaluating subject + resource + environment attributes in real time.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Rule-Based Access Control and Role-Based Access Control (RBAC) sound almost identical! Job title/department group = RBAC; admin rule on an object (hours, browser, firewall ACL) = Rule-Based; multi-factor dynamic policy engine = ABAC.',
      quiz: {
        question:
          'A university security administrator configures an exam portal so that students can only access it between 09:00 and 17:00 and only when connecting with an approved Google Chrome browser version. Which access control model best describes this enforcement?',
        options: [
          'Discretionary Access Control (DAC)',
          'Mandatory Access Control (MAC)',
          'Rule-Based Access Control',
          'Identity Proofing Attestation',
        ],
        correctIndex: 2,
        explanation:
          'Professor Messer specifically uses a 9–5 computer lab window and Chrome-only application enforcement as classic examples of Rule-Based Access Control (administrator-defined rules enforced on an object/resource).',
      },
    },
    {
      id: '46-pam-jit',
      title: 'Privileged Access Management (PAM) & JIT Ephemeral Elevation',
      subtitle: 'Password Vaulting, Just-in-Time Ephemeral Credentials, Auto-Rotation & Session Recording',
      column: 'Privileged Access Management',
      color: 'amber',
      schemaType: 'flow',
      visualIcon: 'filecheck',
      isExamTrap: true,
      hotspotCoords: { x: 77, y: 70 },
      summary:
        'Privileged accounts (Domain Admins, root, cloud superusers) are attackers’ #1 target. PAM eliminates standing admin privileges via encrypted credential vaults, Just-in-Time (JIT) ephemeral credentials, automatic post-session rotation, and full session recording.',
      videoTitle: 'Password Security',
      videoUrl: 'https://www.youtube.com/watch?v=eMOe-PLBy1k',
      videoDuration: '6:22',
      steps: [
        {
          id: '46-pam-1',
          title: 'Eliminate Standing Admin Rights via PAM Vault',
          badge: 'VAULTING',
          packetLabel: 'SEALED-CRED',
          metric: 'Zero Standing Admin',
          detail:
            'Administrators log in daily with standard unprivileged accounts. Primary root/domain-admin passwords are locked inside an encrypted PAM Vault—admins never even see or memorize the underlying master password.',
          examHint: 'PAM keeps primary privileged credentials completely hidden inside the vault.',
        },
        {
          id: '46-pam-2',
          title: 'Just-in-Time (JIT) Ephemeral Elevation',
          badge: 'JIT EPHEMERAL',
          packetLabel: 'TEMP-TOKEN',
          metric: 'Auto-Expires',
          detail:
            'When an admin submits a valid change ticket, JIT grants temporary, short-lived ephemeral credentials (e.g., 30-minute scope to patch one database). Once the window closes, privileges automatically vanish—shrinking the attack window to minutes.',
          examHint: 'JIT issues temporary ephemeral credentials while keeping vault master credentials invisible.',
        },
        {
          id: '46-pam-3',
          title: 'Automated Post-Session Password Rotation',
          badge: 'AUTO-ROTATE',
          packetLabel: 'ROTATE-KEY',
          metric: 'Single-Use Secret',
          detail:
            'The moment a privileged session ends or checks back in, the PAM platform automatically rotates the target system’s privileged password to a new high-entropy secret—rendering any intercepted credentials useless.',
          examHint: 'Automatic check-in rotation blocks credential replay even if a session artifact leaks.',
        },
        {
          id: '46-pam-4',
          title: 'Privileged Session Recording & Auditing',
          badge: 'AUDIT TRAIL',
          packetLabel: 'REC-STREAM',
          metric: 'Video + Keystrokes',
          detail:
            'PAM proxies SSH/RDP/cloud console sessions through a bastion jump host, recording full screen video, command keystrokes, and ticket metadata—delivering non-repudiation for compliance audits and forensic investigations.',
          examHint: 'Session recording provides full accountability when shared break-glass or root accounts are used.',
        },
      ],
      messerNotes: [
        {
          heading: 'PAM & Just-in-Time (JIT) Architecture',
          bullets: [
            'Standing admin privileges dramatically expand blast radius if an admin workstation is phished.',
            'Just-in-Time (JIT) issues short-lived ephemeral credentials tied to an approved task while primary credentials stay sealed inside the PAM vault.',
            'Combines Password Vaulting, Automated Rotation, and full Session Recording & Auditing.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: JIT does NOT hand out the permanent master admin password for an hour—it issues temporary EPHEMERAL credentials (or brokered proxy sessions) while keeping primary credentials hidden inside the PAM vault!',
      quiz: {
        question:
          'A database administrator needs elevated privileges for 45 minutes to apply a schema migration without ever learning the master root password or retaining permanent admin access. Which IAM capability satisfies this requirement?',
        options: [
          'Discretionary Access Control (DAC) ownership delegation',
          'Privileged Access Management (PAM) with Just-in-Time (JIT) ephemeral elevation',
          'Increasing maximum password age to 90 days in Active Directory',
          'Enabling SAML browser assertions without MFA',
        ],
        correctIndex: 1,
        explanation:
          'PAM with Just-in-Time (JIT) elevation grants short-lived ephemeral credentials (or vaulted proxy access) strictly for the approved maintenance window, keeping primary credentials hidden and automatically revoking access afterward.',
      },
    },
  ],
};

<div align="center">

![Security-Guide — CompTIA Security+ (SY0-701) Visual Study Platform](./public/readme/readme-hero-banner.jpg)

# Security-Guide

**Interactive Visual Blueprints for CompTIA Security+ (SY0-701)** — turning static infographics and dense study notes into clickable, animated, exam-trap-aware architecture diagrams.

![React 19](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.13-0AE448?style=for-the-badge&logo=greensock&logoColor=black)

| Domains | Objectives | Interactive Deep-Dives | Prof Messer Lessons | Persistence |
| :---: | :---: | :---: | :---: | :---: |
| **5** | **28** (`1.1`–`5.6`) | **143** | **121** | 100% Client-Side (`localStorage`) |

</div>

---

## Why This Application Was Created

Studying for **CompTIA Security+ (SY0-701)** from traditional materials creates three common problems:

1. **Acronym Overload Without Context:** Memorizing hundreds of isolated terms (`SIEM`, `SOAR`, `SAML`, `SCAP`, `ALE`, `RPO`, `802.1X`, `DMARC`) without seeing *how they physically fit together* makes scenario-based exam questions hard to reason through.
2. **Static Notes Don't Show Flows:** Reading paragraphs about how data travels from endpoints → ingestion → correlation → response, or how Zero Trust separates the Control Plane from the Data Plane, is far slower than watching an interactive blueprint animate the exact path.
3. **Hidden Exam Traps:** The real exam frequently tests subtle distinctions — *False Negatives vs. False Positives*, *Degaussing HDDs vs. SSDs*, *PCI DSS (contractual standard) vs. law*, *MOU/MOA (non-binding) vs. SLA*, *NIST SP 800-61 vs. NIST CSF* — which easily get buried in long PDF notes.

**Security-Guide** solves all three by turning every single SY0-701 objective into:
- A **dedicated interactive Vector Live blueprint** (no generic templates — every objective has its own bespoke diagram matching its concept: matrix, concentric rings, bridge, pyramid, swimlanes, network topology, lifecycle wheel, and flowcharts).
- **User-paced Level-2 Animated Theatres** that explain one concept at a time (`Prev / Next` — zero rushed auto-timers).
- **Built-in Professor Messer notes, video links, and Quick Exam Checks** attached directly to the exact diagram card you click.
- **Explicit amber `TRAP` badges** calling out high-yield exam pitfalls right on the visual canvas.
- **100% client-side progress tracking** saved locally in your browser (`localStorage`) — no accounts, no database, no backend required.

---

## Key Features

- **5-Domain Readiness Dashboard (Home):** Tracks weighted SY0-701 mastery (`D4 28% · D2 22% · D5 20% · D3 18% · D1 12%`) and recommends what to study next.
- **Inline Domain Dropdown Rail:** Click any domain icon (`D1`–`D5`) in the left sidebar to expand its objectives inline and jump straight to any blueprint.
- **28 Bespoke Interactive Vector Stages:** Built with inline duotone SVGs, alpha-matted transparent hero illustrations (`public/assets/`), DOM-measured connectors, and smooth **GSAP `MotionPathPlugin`** data-flow animations.
- **Level-2 Deep-Dive Modal:** Clicking any card, node, or pill opens a 3-tab study popup:
  1. **Animated Schema** — Step-by-step interactive scene you control at your own pace.
  2. **Prof Messer Notes** — Concise takeaways, exam trap callouts, and direct lesson links.
  3. **Quick Exam Check** — Scenario question with instant feedback that marks the card mastered (green checkmark).
- **Global Search (`Ctrl+K` / `⌘+K`):** Jump instantly to any objective, concept, or Professor Messer lesson.
- **Drill & Math Lab:** Practice quantitative risk and resilience formulas (`SLE = AV × EF`, `ALE = SLE × ARO`, `RTO / RPO / MTBF / MTTR`).
- **`Security+ Exam Focus` Dock:** Floating bottom bar with `Prev / Next` objective arrows, Exam Trap toggle, Motion ON/OFF toggle, and a quick-launch tray of high-priority deep-dives.

---

## How to Use the Platform

### 1. First Time Opening Any Objective (No More Overwhelm)

![How to Read Any Objective Screen — No More Chaos!](./public/readme/readme-how-to-read.png)

Every objective screen follows the **exact same visual pattern**. Don't try to read the entire screen at once — read in **4 simple steps**:

1. **Read the Title (5 seconds):** Ask *"What is this page about?"* Don't click yet.
2. **Look at the Center Diagram:** This is the big picture. **1 Color = 1 Group** — the color on a ring, zone, or header always matches the cards and arrows that belong to it.
3. **Click ONE Card (Your First Real Click):** Start top-left (or pick any color). A popup opens with **1. Visual Story → 2. Notes → 3. Quiz**. Focus on *one* small piece at a time.
4. **Decode the Tiny Badges:**
   - **Amber `TRAP` pill** = High-yield exam trick CompTIA loves to test. Never skip it.
   - **Layer / Category tags** (e.g., `HOST LAYER`, `NON-BINDING TRAP`) = Clarify which layer or category a tool actually belongs to.

> **Tip:** Ignore the dark left icon rail and dark bottom bar while learning a diagram — use them only to switch objectives (`< Prev | Next >`), search (`Ctrl+K`), or toggle Exam Traps / Animations.

### 2. The 3-Click Study Habit

Repeat this loop on every objective:
1. **Click 1:** Open a single card → step through its Animated Schema & Notes.
2. **Click 2:** Switch to **Quick Exam Check** inside the popup and answer the question to earn a **green checkmark**.
3. **Click 3:** Once most cards on the screen have green checkmarks, click **Next (`>`)** in the bottom dock to move forward.

### 3. Recommended Study Loop (30–45 Min per Objective)

![Security+ (SY0-701) Study Workflow — 5-Step Learning Loop](./public/readme/readme-study-workflow.jpg)

| Step | Time | Action |
| :--- | :---: | :--- |
| **1. Scan the Map** | 5 min | Pick next objective on **Home**, read headers, color zones & arrows first. |
| **2. Deep-Dive Learn** | 15 min | Click every card, step through the Animated Theatre, read Prof Messer notes. |
| **3. Hunt Exam Traps** | 5 min | Keep **Exam Traps ON**, inspect every `TRAP` badge, explain *why* it fools people. |
| **4. Drill & Recall** | 10 min | Pass each **Quick Exam Check**, use **Drill & Math** for formulas, `Ctrl+K` to compare terms. |
| **5. Verify Mastery** | 5 min | Collect green checkmarks, pause animations, and explain the diagram from memory (**80%+** before moving on). |

**Spaced Repetition Cadence:**
`Day 1: Learn (Steps 1–5)` → `Day 3: Re-Quiz Traps` → `Day 7: Recall Flows from Memory` → `Exam Week: Drill D4 + D2 + D5 (70% of the Exam!)`

---

## Logical Connections Map — How All 28 Objectives Connect

CompTIA lists SY0-701 in 5 domains (`1.x` → `5.x`), but in real-world cybersecurity those **28 objectives form one connected system**. Studying them with this map helps you understand *cause and effect* instead of memorizing lists.

![How All 28 Security+ (SY0-701) Objectives Connect — Visual Roadmap](./public/readme/readme-logical-map.jpg)

<details>
<summary><b>Click to expand the detailed interactive Mermaid dependency graph</b></summary>

```mermaid
flowchart TD
    subgraph L1["1. FOUNDATION & TOOLKIT (Domain 1 · 12%)"]
        O11["1.1 Control Categories & Types"]
        O12["1.2 CIA Triad, AAA & Zero Trust"]
        O13["1.3 Change Management"]
        O14["1.4 Cryptographic Solutions & PKI"]
    end

    subgraph L5["2. GOVERNANCE, RISK & PEOPLE (Domain 5 · 20%)"]
        O51["5.1 Security Governance & Roles"]
        O52["5.2 Risk Management & SLE/ALE"]
        O53["5.3 Third-Party & Vendor Risk"]
        O54["5.4 Compliance & Frameworks"]
        O55["5.5 Audits, SOC & Pen Testing"]
        O56["5.6 Security Awareness & Training"]
    end

    subgraph L3["3. ARCHITECTURE & RESILIENCE (Domain 3 · 18%)"]
        O31["3.1 Architecture & Cloud Models"]
        O32["3.2 Enterprise Network & DMZ"]
        O33["3.3 Data States & Protection"]
        O34["3.4 Resilience, Backups & RTO/RPO"]
    end

    subgraph L2["4. THREAT LANDSCAPE (Domain 2 · 22%)"]
        O21["2.1 Threat Actors & Motivations"]
        O22["2.2 Threat Vectors & Surfaces"]
        O23["2.3 Vulnerabilities"]
        O24["2.4 Attacks & IoCs"]
        O25["2.5 Mitigation Techniques"]
    end

    subgraph L4["5. SECURITY OPERATIONS (Domain 4 · 28%)"]
        O41["4.1 Hardening & Baselines"]
        O42["4.2 Asset Management & CMDB"]
        O43["4.3 Vulnerability Management"]
        O44["4.4 SIEM Monitoring & Alerting"]
        O45["4.5 Enterprise Security Controls"]
        O46["4.6 IAM, Federation & PAM"]
        O47["4.7 Automation & SOAR"]
        O48["4.8 Incident Response & Forensics"]
        O49["4.9 Investigation Data Sources"]
    end

    %% Core architectural story links
    O11 --> O25
    O12 --> O32
    O12 --> O46
    O14 --> O33
    O14 --> O46
    O13 --> O41

    O51 --> O54
    O51 --> O52
    O52 --> O53
    O52 --> O34
    O54 --> O55
    O51 --> O56
    O56 --> O22

    O31 --> O32
    O31 --> O34
    O33 --> O45
    O32 --> O45

    O21 --> O22
    O22 --> O23
    O23 --> O24
    O24 --> O44
    O23 --> O43
    O25 --> O41

    O42 --> O43
    O41 --> O45
    O43 --> O55
    O44 --> O47
    O44 --> O48
    O49 --> O48
    O47 --> O48
    O46 --> O44
```

</details>

### Two Recommended Study Paths

| Goal | Recommended Order | Why |
| :--- | :--- | :--- |
| **Build True Understanding (First Pass)** | `D1` → `D5` → `D3` → `D2` → `D4` | Learn the core vocabulary (`D1`) and why rules exist (`D5`), design the system (`D3`), see how it gets attacked (`D2`), then run daily defense (`D4`). |
| **Maximize Exam Score (Review / Crunch)** | `D4 (28%)` → `D2 (22%)` → `D5 (20%)` → `D3 (18%)` → `D1 (12%)` | **Domains 4 + 2 + 5 alone account for 70% of the SY0-701 exam.** |

### Complete Objective-by-Objective Connection Guide

#### Domain 1 — General Security Concepts (`12%` · Foundation Vocabulary)
| Obj | Focus | Connects Directly To | How to Think About It |
| :---: | :--- | :--- | :--- |
| **1.1** | Control Categories & Types | `2.5`, `4.1`, `5.1` | *The toolbox* — every control in the entire exam fits inside this 4×6 matrix (how it's built × what it does). |
| **1.2** | CIA Triad, AAA, Zero Trust & Deception | `3.2`, `4.6`, `4.5` | *The goals* — CIA defines what you protect; Zero Trust (`PE/PA/PEP`) defines how modern access works. |
| **1.3** | Change Management & Backout Plans | `4.1`, `4.2`, `5.1` | *Safe change* — never touch production without CAB approval, sandbox testing, and a rollback plan. |
| **1.4** | Cryptography, Hashing & PKI | `3.3`, `4.5`, `4.6` | *The math lock* — symmetric = speed, asymmetric = keys/signatures, hash = integrity, PKI = trust. |

#### Domain 2 — Threats, Vulnerabilities & Mitigations (`22%` · The Attack Chain)
| Obj | Focus | Connects Directly To | How to Think About It |
| :---: | :--- | :--- | :--- |
| **2.1** | Threat Actors & Motivations | `2.2`, `4.9`, `5.2` | **WHO** is attacking (capability vs. resources vs. motivation). |
| **2.2** | Threat Vectors & Attack Surfaces | `2.3`, `4.5`, `5.6` | **WHERE** they get in (phishing, web, USBs, vendors, exposed services). |
| **2.3** | Types of Vulnerabilities | `2.4`, `4.3`, `4.1` | **WHAT** weakness they exploit (code flaws, misconfigs, EOL, supply chain). |
| **2.4** | Indicators of Malicious Activity | `4.4`, `4.8`, `4.9` | **HOW** the attack behaves & what clues (IoCs) it leaves behind. |
| **2.5** | Mitigation Techniques | `1.1`, `3.2`, `4.1` | **STOPPING** the attack across 4 concentric defense-in-depth layers. |

#### Domain 3 — Security Architecture (`18%` · Designing the Environment)
| Obj | Focus | Connects Directly To | How to Think About It |
| :---: | :--- | :--- | :--- |
| **3.1** | Cloud, Compute & Specialized Systems | `3.2`, `3.4`, `4.1` | Who manages what (`IaaS/PaaS/SaaS`), containers/serverless, and OT/IoT limits. |
| **3.2** | Enterprise Infrastructure & DMZ | `1.2`, `4.5`, `2.5` | Placing NGFW, WAF, DMZ, IPS/TAP, VPN/SASE, VLANs, 802.1X, and Jump Servers. |
| **3.3** | Data States, Sovereignty & Disposal | `1.4`, `4.2`, `4.5` | Protecting data *at rest*, *in transit*, and *in use* — plus legal jurisdiction & disposal. |
| **3.4** | Resilience, Backups, Sites & Power | `5.2`, `4.8`, `3.1` | **RPO** looks *backward* (data loss / backups); **RTO** looks *forward* (downtime / Cold-Warm-Hot sites). |

#### Domain 4 — Security Operations (`28%` · Highest Exam Weight!)
| Obj | Focus | Connects Directly To | How to Think About It |
| :---: | :--- | :--- | :--- |
| **4.1** | Hardening & Secure Baselines | `1.3`, `2.5`, `4.5` | Lock down endpoints, mobile (MDM), wireless (`WPA3`), apps, and cloud via CIS/STIG baselines. |
| **4.2** | Asset Management & CMDB | `4.3`, `3.3`, `5.3` | You can't protect what you don't know exists — lifecycle from purchase to `HDD` degauss / destruction. |
| **4.3** | Vulnerability Management | `2.3`, `4.2`, `5.5` | Continuous loop: Identify → Prioritize (`CVSS` + False Negatives trap) → Remediate → Validate. |
| **4.4** | Security Monitoring & Alerting (SIEM) | `2.4`, `4.7`, `4.9` | **Flagship blueprint:** Sources → NTP-synced Ingestion → SIEM Correlation → Tuned Alerts. |
| **4.5** | Enterprise Security Controls | `3.2`, `3.3`, `4.1` | 4-Gate checkpoint pipeline: Perimeter → Email (`SPF/DKIM/DMARC`) → Internal (`NAC/DLP`) → Endpoint (`XDR/FIM`). |
| **4.6** | Identity & Access Management (IAM) | `1.2`, `1.4`, `4.4` | Proofing → MFA → Federation (`SAML/OAuth/OIDC`) → AuthZ (`RBAC/ABAC/MAC/DAC`) → `PAM/JIT`. |
| **4.7** | Automation & Orchestration (SOAR) | `4.4`, `4.8`, `4.6` | Turns repeated SIEM alerts into guarded multi-tool playbooks (vs. single-task scripts). |
| **4.8** | Incident Response & Forensics | `4.4`, `4.7`, `4.9` | `NIST SP 800-61` 6-step lifecycle + Order of Volatility (most volatile captured *first*) + Chain of Custody. |
| **4.9** | Data Sources for Investigations | `4.4`, `4.8`, `2.4` | Correlating network (`PCAP/NetFlow`), endpoint logs, and threat intel into one NTP-synced timeline. |

#### Domain 5 — Security Program Management & Oversight (`20%` · Business & Law)
| Obj | Focus | Connects Directly To | How to Think About It |
| :---: | :--- | :--- | :--- |
| **5.1** | Security Governance & Roles | `1.1`, `5.4`, `5.6` | Pyramid from mandatory **Policies** down to advisory **Guidelines** + Owner vs. Custodian duties. |
| **5.2** | Risk Management & Quantitative Math | `3.4`, `5.3`, `4.3` | 5×5 Qualitative heatmap + `SLE = AV × EF`, `ALE = SLE × ARO`, and 4 Risk Responses. |
| **5.3** | Third-Party & Vendor Risk | `5.2`, `2.2`, `4.2` | Vet vendors → binding contracts (`SLA/NDA/MSA/BPA`, *not* non-binding `MOU/MOA`!) → Right-to-Audit → offboard. |
| **5.4** | Compliance & Frameworks | `5.1`, `5.5`, `3.3` | Mandatory **Laws** (`GDPR/HIPAA/SOX/FISMA`) vs. `PCI DSS` (contractual standard) vs. voluntary frameworks (`NIST CSF 2.0`, `ISO 27001`, `CIS`). |
| **5.5** | Audits, SOC Reports & Pen Testing | `5.4`, `4.3`, `5.3` | Audit vs. Assessment, `SOC 2 Type I` (point-in-time) vs. `Type II` (6+ months), plus Red/Blue/Purple recon. |
| **5.6** | Security Awareness & Human Firewall | `2.2`, `5.1`, `4.8` | Turning people into a blameless reporting layer against phishing, pretexting, tailgating, and AI scams. |

---

## Preview Inside the Platform

Every single objective has its own bespoke architecture diagram — here are three examples across different domains:

| Flagship · Objective 4.4 (SIEM) | Domain 1 · Objective 1.2 (Zero Trust) | Domain 5 · Objective 5.3 (Vendor Bridge) |
| :---: | :---: | :---: |
| ![Objective 4.4](./public/images/4.4-Security-Alerting-and-Monitoring.jpg) | ![Objective 1.2](./public/images/1.2-Fundamental-Security-Concepts.jpg) | ![Objective 5.3](./public/images/5.3-Third-Party-Risk-Management.jpg) |

---

## Tech Stack

- **UI:** React 19 (`react` `^19.1.0`, `react-dom` `^19.1.0`)
- **Language:** TypeScript (`~5.8.3`, `strict: true`)
- **Bundler / Dev Server:** Vite 6 (`^6.3.5`)
- **Styling:** Tailwind CSS v4 (`^4.1.7` via `@tailwindcss/vite`)
- **Animations:** GSAP (`^3.13.0` + `@gsap/react` `^2.1.2` `MotionPathPlugin`) & Motion (`^12.16.0`)
- **Icons & Art:** Lucide React (`^0.511.0`), custom inline duotone SVGs, and alpha-matted PNG hero sprites (`public/assets/`)
- **State & Routing:** Hash routing (`#/` for Home, `#/X.X` per objective) + browser `localStorage` (`sy0701_mastered_v2`)

---

## Running Locally

### Prerequisites
- Node.js 18+ and npm

### Commands
```bash
# Install dependencies
npm install

# Start the local dev server (http://localhost:5173/)
npm run dev

# Type-check and build for production
npm run build

# Preview the production build
npm run preview
```

### Verification Script (Windows PowerShell)
```powershell
powershell -ExecutionPolicy Bypass -File "scripts\verify_platform.ps1"
```
Checks zero forbidden patterns, zero empty source files, image integrity across `public/images/`, TypeScript type-checking (`tsc --noEmit`), and the Vite production build.

---

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── scripts/
│   └── verify_platform.ps1         # Automated quality & build gate
├── public/
│   ├── assets/                     # 16 alpha-matted transparent PNG hero sprites
│   └── images/                     # 28 objective thumbnail graphics
└── src/
    ├── App.tsx                     # Hash routing, global modals & localStorage state
    ├── data/
    │   ├── registry.ts             # Central map of all 28 objectives & stages
    │   ├── types.ts                # Shared TypeScript contracts
    │   ├── objective44.ts          # Flagship Objective 4.4 dataset (11 deep-dives)
    │   ├── generated/
    │   │   └── messerLessons.json  # 121 indexed Professor Messer lessons
    │   └── objectives/
    │       ├── domain1/ .. domain5/ # Modular datasets (obj_1_1.ts .. obj_5_6.ts)
    └── components/
        ├── HomeDashboard.tsx       # Weighted 5-Domain Readiness Dashboard
        ├── CompTiaHeader.tsx       # Brand ribbon, search, Drill & Math, mastery badge
        ├── LeftIconRail.tsx        # Collapsible rail with inline D1–D5 dropdowns
        ├── ExamFocusDock.tsx       # Bottom dock, trap/motion toggles & focus tray
        ├── Objective44VectorStage.tsx # Flagship Objective 4.4 blueprint stage
        ├── Level2DeepDiveModal.tsx # User-paced 3-tab learning & quiz modal
        ├── ProfMesserDrawer.tsx    # Study guide & exam-trap reference drawer
        ├── CommandSearchModal.tsx  # Ctrl+K search across all content & lessons
        ├── ExamDrillModal.tsx      # Formula simulator & quiz drill lab
        ├── stages/                 # 27 bespoke interactive Vector Live stages
        └── theatres/               # 7 Domain Level-2 Illustrated Theatres
```

---

## Disclaimer

This repository is an independent, personal study platform created for **CompTIA Security+ (SY0-701)** exam preparation. **CompTIA** and **Security+** are registered trademarks of CompTIA, Inc. Video study links reference **Professor Messer's** publicly available free SY0-701 training course.

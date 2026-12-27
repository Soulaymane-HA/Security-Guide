import { ObjectiveModule } from '../../types';

export const OBJ_3_1: ObjectiveModule = {
  code: '3.1',
  domainNumber: 3,
  domainTitle: 'Security Architecture',
  domainWeight: '18%',
  title: 'Security Architecture Models',
  subtitle: 'Cloud Shared Responsibility, Modern Compute, SDN Planes, ICS/IoT & HA',
  baseImagePath: '/images/3.1-Security-Architecture-Models.jpg',
  examFocus:
    'Master the Cloud Shared Responsibility boundary (Accounts & Data are ALWAYS the customer), SDN 3-plane separation (Management/Control/Data), IaC & Microservices vs. Monolithic, ICS/SCADA/RTOS segmentation, and High Availability vs. Cold Spares / MTTR / Cyber Insurance.',
  auditCorrections: [
    {
      id: '3.1-c1',
      severity: 'critical',
      title: 'Multi-Cloud Providers Do NOT Interconnect Natively',
      detail:
        'Base graphic depicts "Interconnected cloud nodes" for Hybrid/Multi-Cloud, but competing providers (AWS, Azure, GCP) rarely connect directly—traffic typically crosses the public internet with config mismatches and incompatible log schemas.',
    },
    {
      id: '3.1-c2',
      severity: 'critical',
      title: 'Add Shared/Overlapping Band — Accounts & Data ALWAYS Customer',
      detail:
        'Identity, Access Management, and Data Classification/Protection ALWAYS remain the customer’s responsibility across On-Prem, IaaS, PaaS, and SaaS—plus a Shared/Overlapping control zone exists between Customer and Provider.',
    },
    {
      id: '3.1-c3',
      severity: 'missing',
      title: 'Entire Video Missing: Network Infrastructure (Air Gap, VLANs, SDN 3 Planes)',
      detail:
        'Added Physical Isolation (Air Gap), Logical Segmentation (VLANs), and Software-Defined Networking (Data/Control/Management Planes) plus IaC, Monolithic vs. Microservices, MTTR, Image Backups, and Cyber Insurance.',
    },
    {
      id: '3.1-c4',
      severity: 'typo',
      title: 'Centralized vs. Decentralized = Management Consoles, Not Hub/Mesh',
      detail:
        'Reframed Centralized vs. Decentralized around Consolidated Management Consoles (single point of failure vs. unified visibility) rather than physical hub-and-spoke/mesh wiring diagrams.',
    },
  ],
  concepts: [
    {
      id: '31-cloud-shared-resp',
      title: 'Cloud Shared Responsibility & Multi-Cloud',
      subtitle: 'On-Prem → IaaS → PaaS → SaaS Control Boundaries & Multi-Cloud Reality',
      column: 'Cloud Models',
      color: 'blue',
      schemaType: 'stack',
      visualIcon: 'cloud',
      isExamTrap: true,
      hotspotCoords: { x: 19, y: 50 },
      summary:
        'As organizations shift from On-Premises to IaaS, PaaS, and SaaS, infrastructure duties shift to the cloud provider—but Accounts/Identities and Data ALWAYS remain the customer’s responsibility, with an overlapping shared-control band in the middle.',
      videoTitle: 'Cloud Infrastructures',
      videoUrl: 'https://www.youtube.com/watch?v=8qpQ8Q6xxiU',
      videoDuration: '9:56',
      steps: [
        {
          id: 'on-prem',
          title: 'On-Premises (100% Customer)',
          badge: 'Full Stack Ownership',
          packetLabel: '100% CUST',
          metric: 'CapEx Heavy',
          detail:
            'Customer buys, racks, powers, cools, patches, and secures every layer: physical datacenter, cabling, servers, hypervisor, OS, runtime, apps, IAM, and data.',
          examHint: 'Maximum control and customization, but highest upfront CapEx and maintenance burden.',
        },
        {
          id: 'iaas',
          title: 'IaaS (Infrastructure as a Service)',
          badge: 'Provider: Hardware · Customer: OS+',
          packetLabel: 'VM / OS / APP',
          metric: 'AWS EC2 · Azure VM',
          detail:
            'Cloud provider secures physical datacenter, networking, storage, and hypervisor. Customer patches guest OS, configures virtual firewalls, secures apps, and governs all identities & data.',
          examHint: 'Unpatched guest OS or open security group in IaaS is 100% the customer’s fault!',
        },
        {
          id: 'paas-shared',
          title: 'PaaS & Shared Responsibility Band',
          badge: 'Overlapping Control Zone',
          packetLabel: 'APP + SHARED',
          metric: 'Runtime Managed',
          detail:
            'Provider manages hardware, OS, and runtime platform; customer deploys only code and data. Identity, directory sync, and app-level network controls often fall in a Shared/Overlapping responsibility band.',
          examHint: 'Watch for the overlapping Shared Responsibility zone—verify who configures TLS, IAM, and logging.',
        },
        {
          id: 'saas-multicloud',
          title: 'SaaS & Multi-Cloud Integration Reality',
          badge: 'Accounts & Data = Always Customer',
          packetLabel: 'PUB INET LINK',
          metric: '3rd-Party Risk',
          detail:
            'Even in SaaS (Microsoft 365, Salesforce), customer still owns user accounts, MFA, permissions, and data. In Multi-Cloud, providers do NOT natively interconnect cleanly—traffic traverses the public internet with config mismatches and incompatible logs.',
          examHint: 'Multi-cloud increases monitoring complexity and third-party vendor risk; never assume native direct links.',
        },
      ],
      messerNotes: [
        {
          heading: 'Responsibility Matrix Rules (SY0-701)',
          bullets: [
            'Customer ALWAYS owns: Data governance/classification, Endpoints/Devices, and Accounts/Identities (even in SaaS).',
            'Provider ALWAYS owns: Physical datacenter security, power, cooling, and host hardware (in IaaS, PaaS, SaaS).',
            'Shared/Overlapping controls (IAM federation, client-side encryption, network policies) require explicit contract review.',
          ],
        },
        {
          heading: 'Hybrid, Multi-Cloud & Third-Party Risk',
          bullets: [
            'Hybrid blends private on-prem infrastructure with public cloud workloads.',
            'Multi-cloud (e.g., AWS + Azure) creates incompatible log formats, security policy drift, and public-internet transit.',
            'Third-party cloud tools require continuous monitoring and coordinated incident response SLAs.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never assume "SaaS means the vendor secures everything." Compromised user accounts, weak MFA, or public file shares in SaaS remain the CUSTOMER’s responsibility—and multi-cloud providers do NOT natively share a private backbone!',
      quiz: {
        question:
          'An enterprise migrates its CRM to a SaaS provider and suffers a breach because a former employee’s account remained active with overly permissive export rights. Under the Shared Responsibility Model, who is primarily responsible?',
        options: [
          'The SaaS provider, because they manage the entire application stack',
          'The customer, because accounts, access permissions, and data always remain customer responsibilities',
          'The hypervisor vendor, because identity tokens reside in virtualized memory',
          'Shared equally only if the organization runs a multi-cloud hybrid deployment',
        ],
        correctIndex: 1,
        explanation:
          'Across On-Premises, IaaS, PaaS, and SaaS, customer data and account/identity management (provisioning, MFA, deprovisioning, permissions) ALWAYS remain the customer’s responsibility.',
      },
    },
    {
      id: '31-modern-compute',
      title: 'IaC, Containers, Serverless & Microservices',
      subtitle: 'Code-Driven Infrastructure, Shared Kernels & API-Routed Architectures',
      column: 'Modern Compute',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'layers',
      hotspotCoords: { x: 50, y: 54 },
      summary:
        'Modern cloud-native stacks evolve from heavy VMs to lightweight containers sharing a host OS kernel, event-driven serverless functions with bidirectional elasticity, and API-routed microservices deployed via Infrastructure as Code (IaC).',
      videoTitle: 'Other Infrastructure Concepts',
      videoUrl: 'https://www.youtube.com/watch?v=HDiNPPrGhzE',
      videoDuration: '14:24',
      steps: [
        {
          id: 'iac-orchestration',
          title: 'Infrastructure as Code (IaC) & Orchestration',
          badge: 'Repeatable Code Templates',
          packetLabel: 'TERRAFORM / YAML',
          metric: 'Zero Drift',
          detail:
            'Defines routers, firewalls, subnets, and multi-tier server stacks in version-controlled code files. Orchestration automates on-demand spin-up, ensuring consistent hardened deployments across dev, staging, and prod.',
          examHint: 'One mistake in an IaC template automatically replicates the vulnerability everywhere—audit templates before deploy!',
        },
        {
          id: 'vm-vs-containers',
          title: 'Virtualization (VMs) vs. Containerization',
          badge: 'Hypervisor vs. Shared Kernel',
          packetLabel: 'DOCKER KERNEL',
          metric: 'OS Match Req.',
          detail:
            'Hypervisor VMs each run a full separate guest OS. Containers (e.g., Docker) package only the app and libraries while sharing the underlying Host OS kernel—meaning Linux containers run on Linux hosts and Windows on Windows.',
          examHint: 'Containers start in seconds and use less RAM, but a host kernel exploit threatens every container on that host.',
        },
        {
          id: 'serverless-elasticity',
          title: 'Serverless & Cloud Elasticity',
          badge: 'Event-Driven · Scale Up & Down',
          packetLabel: 'FaaS TRIGGER',
          metric: 'Pay-Per-Exec',
          detail:
            'Serverless (FaaS) runs short-lived code strictly on event triggers without managing servers. True elasticity automatically scales capacity UP during traffic spikes and DOWN when idle via automated monitoring.',
          examHint: 'Elasticity = scaling BOTH up AND down automatically (not just growing bigger!).',
        },
        {
          id: 'monolithic-vs-micro',
          title: 'Monolithic vs. Microservices (API Gateway)',
          badge: 'Decoupled API Services',
          packetLabel: 'API GATEWAY',
          metric: 'Independent Scale',
          detail:
            'A monolithic app bundles UI, billing, auth, and DB logic in one single executable (one bug crashes all). Microservices split each function behind an API Gateway so each module scales, patches, and isolates faults independently.',
          examHint: 'API Gateways become critical security enforcement points for auth, rate-limiting, and TLS in microservices.',
        },
      ],
      messerNotes: [
        {
          heading: 'Containers vs. Virtual Machines',
          bullets: [
            'VMs isolate at the hardware/hypervisor layer with full guest OS copies.',
            'Docker containers share the host OS kernel (Linux-on-Linux, Windows-on-Windows) for rapid deployment.',
          ],
        },
        {
          heading: 'IaC, Elasticity & Microservices',
          bullets: [
            'IaC enables identical, auditable multi-tier builds and rapid disaster re-deployment.',
            'Elasticity pairs automated telemetry monitoring with scaling both UP (peak load) and DOWN (cost savings).',
            'Microservices route traffic through an API Gateway to decoupled, independently scalable functions.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Containers do NOT include a full guest OS—they share the Host OS kernel (so a Linux container cannot run natively on a Windows kernel without a Linux VM layer). Also remember Elasticity means scaling BOTH up AND down!',
      quiz: {
        question:
          'A software team breaks a single large e-commerce executable into independent catalog, checkout, and notification services fronted by an API Gateway, deployed from versioned YAML templates. Which two architectural concepts are combined here?',
        options: [
          'RTOS and Physical Air-Gapping',
          'Microservices and Infrastructure as Code (IaC)',
          'Monolithic architecture and Cold Spare redundancy',
          'SDN Data Plane and Deterministic scheduling',
        ],
        correctIndex: 1,
        explanation:
          'Splitting a single monolithic executable into independent API-routed modules is Microservices, and provisioning infrastructure from repeatable code templates is Infrastructure as Code (IaC).',
      },
    },
    {
      id: '31-network-sdn',
      title: 'Air Gap, VLANs & SDN 3-Plane Architecture',
      subtitle: 'Physical Isolation, Logical Segmentation & Software-Defined Networking',
      column: 'Network Architecture',
      color: 'blue',
      schemaType: 'stack',
      visualIcon: 'network',
      isMissingFromBase: true,
      isExamTrap: true,
      hotspotCoords: { x: 32, y: 78 },
      summary:
        'Professor Messer’s Network Infrastructure Concepts lesson covers three core isolation and control patterns: Physical Air Gaps, Logical VLAN Segmentation, and Software-Defined Networking (SDN) separating Management, Control, and Data planes.',
      videoTitle: 'Network Infrastructure Concepts',
      videoUrl: 'https://www.youtube.com/watch?v=jd001Hj7XWM',
      videoDuration: '6:56',
      steps: [
        {
          id: 'air-gap',
          title: 'Physical Isolation (Air Gap)',
          badge: 'Zero External Connectivity',
          packetLabel: 'ISOLATED',
          metric: '0 Cables / 0 Wi-Fi',
          detail:
            'Completely separates high-security networks (classified defense systems, nuclear ICS/SCADA, offline CA root servers) with zero wired or wireless bridge to the internet or corporate LAN.',
          examHint: 'Air-gapped networks can still be breached via removable USB media (e.g., Stuxnet)—pair with physical/USB controls.',
        },
        {
          id: 'vlan-logical',
          title: 'Logical Segmentation (VLANs)',
          badge: 'Layer 2 Broadcast Isolation',
          packetLabel: '802.1Q TAG',
          metric: 'Shared Hardware',
          detail:
            'Divides a single physical switch into separate logical networks (e.g., HR VLAN, Finance VLAN, Guest Wi-Fi, VoIP). Traffic between VLANs must traverse a router or firewall enforcing ACLs.',
          examHint: 'VLANs segment logically without buying separate switches for every department.',
        },
        {
          id: 'sdn-3planes',
          title: 'SDN 3 Planes: Data, Control & Management',
          badge: 'Software-Defined Decoupling',
          packetLabel: 'API / CTRL / FWD',
          metric: '3 Distinct Planes',
          detail:
            'SDN decouples networking into three planes: (1) Data/Infrastructure Plane forwards actual packets, (2) Control Plane dynamically calculates routing tables & security policies, and (3) Management Plane configures the controller via SSH, SNMP, and APIs.',
          examHint: 'Know every plane’s job: Data = forwarding, Control = routing/policy brain, Management = SSH/SNMP/API admin.',
        },
        {
          id: 'centralized-console',
          title: 'Centralized vs. Decentralized Management',
          badge: 'Consolidated Console Risk',
          packetLabel: 'MGMT CONSOLE',
          metric: 'SPOF Warning',
          detail:
            'Centralized architecture uses a Consolidated Management Console to push policy across hundreds of devices at once—streamlining ops, but turning that console into a high-value Single Point of Failure (SPOF) if compromised or offline.',
          examHint: 'Decentralized devices are harder to manage at scale, but compromising one does not instantly own the whole fleet.',
        },
      ],
      messerNotes: [
        {
          heading: 'SDN 3-Plane Reference (Must Memorize)',
          bullets: [
            'Management Plane: Admin access and orchestration using SSH, SNMP, REST APIs, and web consoles.',
            'Control Plane: Centralized intelligence making routing decisions, topology maps, and firewall policy distribution.',
            'Data (Infrastructure) Plane: High-speed switches/routers actually forwarding, filtering, or dropping frames/packets.',
          ],
        },
        {
          heading: 'Isolation & Management Models',
          bullets: [
            'Physical isolation (Air Gap) = separate hardware & zero cables; Logical segmentation (VLANs) = shared hardware separated in software.',
            'Centralized Consolidated Management Consoles require strict MFA, network isolation, and jump-box access to avoid catastrophic SPOF.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Do NOT confuse SDN’s Control Plane (dynamic routing & policy calculations) with the Management Plane (admin configuration via SSH, SNMP, and APIs) or the Data Plane (packet forwarding). Also, Centralized vs. Decentralized in 3.1 refers to Consolidated Management Consoles—NOT hub-and-spoke cabling!',
      quiz: {
        question:
          'In a Software-Defined Networking (SDN) architecture, an engineer connects via SSH and REST APIs to update global security policies on the SDN controller. Which SDN plane is the engineer interacting with?',
        options: [
          'Data (Infrastructure) Plane',
          'Management Plane',
          'Physical Air-Gap Plane',
          'Deterministic Switching Plane',
        ],
        correctIndex: 1,
        explanation:
          'Administrative interaction via SSH, SNMP, and APIs occurs on the SDN Management Plane. The Control Plane computes routing/policies, and the Data/Infrastructure Plane forwards packets.',
      },
    },
    {
      id: '31-specialized-systems',
      title: 'ICS/SCADA, IoT, RTOS & Embedded Systems',
      subtitle: 'Operational Technology Constraints, Deterministic Timing & Segmentation',
      column: 'Specialized Systems',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'cpu',
      isExamTrap: true,
      hotspotCoords: { x: 80, y: 46 },
      summary:
        'Specialized OT and embedded devices prioritize continuous physical safety, real-time determinism, and low power over frequent patching—making network segmentation and compensating controls essential.',
      videoTitle: 'Other Infrastructure Concepts',
      videoUrl: 'https://www.youtube.com/watch?v=HDiNPPrGhzE',
      videoDuration: '14:24',
      steps: [
        {
          id: 'ics-scada',
          title: 'ICS / SCADA Industrial Control',
          badge: 'Critical Infrastructure OT',
          packetLabel: 'PLC / SCADA',
          metric: '24/7 Safety First',
          detail:
            'Industrial Control Systems (ICS) and SCADA monitor power plants, water treatment, manufacturing lines, and HVAC via PLCs. Rebooting for monthly patches can halt physical machinery or endanger human safety.',
          examHint: 'When a question states an ICS/SCADA system cannot be patched or rebooted, choose network segmentation / air-gapping.',
        },
        {
          id: 'iot-embedded',
          title: 'IoT & Embedded Systems',
          badge: 'Constrained Compute & Power',
          packetLabel: 'FIRMWARE ONLY',
          metric: 'Low CPU / RAM',
          detail:
            'Embedded controllers (printers, medical pumps, smart thermostats, IP cameras) run purpose-built firmware with minimal CPU, RAM, and battery—often lacking EDR support or vendor security updates.',
          examHint: 'Isolate IoT/embedded assets on dedicated restricted VLANs with strict egress firewall rules.',
        },
        {
          id: 'rtos-deterministic',
          title: 'RTOS: Deterministic vs. Non-Deterministic',
          badge: 'Guaranteed Timing Window',
          packetLabel: 'HARD DEADLINE',
          metric: '0 Jitter Target',
          detail:
            'General-purpose OSes (Windows, Linux) are non-deterministic—background tasks can delay execution unpredictably. A Real-Time Operating System (RTOS) in avionics, airbags, or robotics is strictly deterministic, guaranteeing exact execution deadlines.',
          examHint: 'Deterministic = predictable, fixed-deadline execution (RTOS). Non-deterministic = variable timing (Windows/Linux).',
        },
        {
          id: 'design-constraints',
          title: 'Design Constraints & Compensating Controls',
          badge: 'Cost · Power · Patch Limits',
          packetLabel: 'SEGMENT + ACL',
          metric: 'Compensating Ctrl',
          detail:
            'Architects balance Availability, Scalability/Cost, Power/Compute budgets, and Patching Limits. When native endpoint hardening is impossible, apply compensating controls: firewalls, VLANs, physical locks, and passive monitoring.',
          examHint: 'Never install heavy antivirus agents on an RTOS or fragile PLC—wrap it with network segmentation instead.',
        },
      ],
      messerNotes: [
        {
          heading: 'RTOS vs. General-Purpose OS',
          bullets: [
            'Deterministic (RTOS): Mission-critical timing guarantees (automotive braking, aerospace, factory robotics).',
            'Non-Deterministic (Windows/Linux/macOS): General scheduling where latency spikes are tolerable.',
          ],
        },
        {
          heading: 'Securing Unpatchable OT & IoT',
          bullets: [
            'ICS/SCADA and legacy embedded gear frequently have severe patching limits and multi-decade lifespans.',
            'Primary Security+ defense: Isolate via air gaps or segmented VLANs behind strict NGFWs + passive TAP monitoring.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: CompTIA loves asking how to secure an unpatchable medical embedded device or SCADA PLC. NEVER choose "install EDR agent" or "force weekly OS auto-reboots"—ALWAYS choose network segmentation / isolation as a compensating control!',
      quiz: {
        question:
          'A manufacturing plant runs a legacy RTOS robotic arm controller that requires deterministic sub-millisecond timing and cannot accept vendor patches or third-party security agents. What is the BEST architectural control?',
        options: [
          'Replace the RTOS with a standard non-deterministic desktop OS to enable auto-patching',
          'Place the controller on an isolated, segmented network zone behind a restrictive firewall',
          'Deploy an endpoint antivirus agent with real-time deep scanning on the controller',
          'Migrate the robotic controller directly into a public multi-cloud SaaS tenant',
        ],
        correctIndex: 1,
        explanation:
          'RTOS and ICS/SCADA systems require deterministic timing and often cannot be patched or run EDR agents; network segmentation/isolation behind strict firewall rules is the textbook compensating control.',
      },
    },
    {
      id: '31-ha-mttr-insurance',
      title: 'High Availability, MTTR, Image Backups & Cyber Insurance',
      subtitle: 'Active-Active Five-Nines vs. Cold Spares, Recovery Speed & Risk Transfer',
      column: 'Design Constraints',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'shield',
      isMissingFromBase: true,
      hotspotCoords: { x: 80, y: 76 },
      summary:
        'Resilient architecture balances High Availability (99.999%) against hardware costs (CapEx/OpEx), cuts Mean Time to Repair (MTTR) via image backups, and transfers residual catastrophe costs with Cybersecurity Insurance.',
      videoTitle: 'Infrastructure Considerations',
      videoUrl: 'https://www.youtube.com/watch?v=Ap3Z_0ZdqpQ',
      videoDuration: '13:48',
      steps: [
        {
          id: 'ha-vs-cold-spare',
          title: 'High Availability (HA) vs. Cold Spares',
          badge: '99.999% Five-Nines vs. Spare',
          packetLabel: 'ACTIVE-ACTIVE',
          metric: '5.26 min/yr',
          detail:
            'High Availability uses Active-Active or Active-Passive clusters with redundant power, links, and nodes to achieve 99.999% uptime (~5.26 min/yr downtime). Cold Spares sit powered-off on a shelf—much cheaper, but require manual swap and config.',
          examHint: 'HA eliminates single points of failure automatically; Cold Spares save money when brief manual downtime is acceptable.',
        },
        {
          id: 'responsiveness-mttr',
          title: 'Responsiveness, MTTR & Cost (CapEx/OpEx)',
          badge: 'Latency & Repair Velocity',
          packetLabel: 'LOW MTTR',
          metric: 'CapEx vs. OpEx',
          detail:
            'Responsiveness measures application latency experienced by users. Mean Time to Repair (MTTR) tracks how fast a failed system returns to service. Architects weigh upfront hardware CapEx against ongoing cloud/subscription OpEx.',
          examHint: 'Lower MTTR directly improves overall system availability without necessarily doubling live hardware cost.',
        },
        {
          id: 'image-backups',
          title: 'Fast Image-Based Backups vs. OS Reinstall',
          badge: 'Rapid Bare-Metal Restore',
          packetLabel: 'DISK IMAGE',
          metric: 'Minutes vs. Hours',
          detail:
            'Full disk/VM image backups capture the OS, patches, configs, and apps in one snapshot—cutting MTTR dramatically compared to installing an OS from scratch, re-patching, and rebuilding settings manually.',
          examHint: 'Image backups are a classic architecture lever for shrinking MTTR on critical servers.',
        },
        {
          id: 'risk-transfer-insurance',
          title: 'Risk Transfer & Cybersecurity Insurance',
          badge: 'Residual Financial Protection',
          packetLabel: 'RISK TRANSFER',
          metric: 'Policy Coverage',
          detail:
            'Even the strongest architecture carries residual risk. Cybersecurity insurance transfers financial impact (breach forensics, legal fees, downtime losses) to a third-party insurer—provided the org meets baseline security hygiene.',
          examHint: 'Cybersecurity insurance is Risk Transference—it never replaces preventive controls, and insurers audit MFA/backups.',
        },
      ],
      messerNotes: [
        {
          heading: 'Availability & Recovery Metrics',
          bullets: [
            'Five-Nines (99.999%) uptime allows only ~5.26 minutes of unplanned downtime per year.',
            'Active-Active HA shares live traffic across all nodes; Active-Passive keeps a hot standby ready to take over.',
            'Cold Spares reduce cost for non-critical gear where manual replacement downtime is tolerable.',
          ],
        },
        {
          heading: 'MTTR, CapEx/OpEx & Risk Transfer',
          bullets: [
            'Image-based backups drastically lower Mean Time to Repair (MTTR) compared to fresh OS/app rebuilds.',
            'CapEx = upfront capital hardware purchase; OpEx = recurring cloud/service operating spend.',
            'Cybersecurity insurance provides Risk Transfer for residual catastrophic financial exposure.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Do not confuse High Availability (automatic Active-Active/Passive failover with zero manual intervention) with Cold Spares (unpowered replacement hardware sitting in storage that increases MTTR during manual swap).',
      quiz: {
        question:
          'A hospital needs to minimize Mean Time to Repair (MTTR) on diagnostic workstations without paying for live Active-Active clustering on every desk. Which architectural strategy BEST lowers MTTR during a drive failure?',
        options: [
          'Rebuilding each workstation manually from original OS installation media',
          'Maintaining tested full-disk image backups alongside ready replacement drives',
          'Switching the workstations from logical VLANs to an air-gapped network',
          'Purchasing cybersecurity insurance to eliminate hardware failure downtime',
        ],
        correctIndex: 1,
        explanation:
          'Restoring a pre-configured image backup onto replacement hardware dramatically lowers MTTR compared to full OS reinstallation and manual configuration, without the cost of live HA clustering.',
      },
    },
  ],
};

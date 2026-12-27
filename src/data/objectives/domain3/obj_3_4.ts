import { ObjectiveModule } from '../../types';

export const OBJ_3_4: ObjectiveModule = {
  code: '3.4',
  domainNumber: 3,
  domainTitle: 'Security Architecture',
  domainWeight: '18%',
  title: 'Resilience & Recovery',
  subtitle: 'Clustering vs. LB, Hot/Warm/Cold Sites, Snapshots/Journaling, Capacity Planning, COOP & 3 UPS Types',
  baseImagePath: '/images/3.4-Resilience-and-Recovery.jpg',
  examFocus:
    'Separate Server Clustering (mutually aware, same OS, shared storage) vs. Load Balancing (unaware, mixed OS), Hot (rapid synced replica) vs. Warm vs. Cold Sites, Snapshots/Replication/Journaling, Capacity Planning (People/Tech/Infra), COOP + Failover/Parallel Testing, and all 3 UPS Types (Offline, Line-Interactive, Online 0ms) + Generators.',
  auditCorrections: [
    {
      id: '3.4-c1',
      severity: 'critical',
      title: 'Platform Diversity Moved OUT of Power Continuity & Hot Site Clarified',
      detail:
        'Base graphic placed "Platform Diversity" inside the Power Continuity Handoff box and labeled Hot Site as "Instant Active-Active Failover." Platform Diversity means mixing OSes (Windows/Linux/macOS) against single-OS exploits, and a Hot Site is a rapid-switchover synced live replica.',
    },
    {
      id: '3.4-c2',
      severity: 'missing',
      title: 'Entire Video Missing: Capacity Planning (People, Scalable Tech, Cloud Rightsizing)',
      detail:
        'Added Professor Messer’s entire Capacity Planning framework alongside Server Clustering vs. Load Balancing, Geographical Dispersion, Multi-Cloud Resilience, COOP manual fallback, Failover Testing, and Parallel Processing.',
    },
    {
      id: '3.4-c3',
      severity: 'missing',
      title: 'Added Snapshots, Replication, Journaling & 3 UPS Types (Offline / Line-Interactive / Online)',
      detail:
        'Expanded Backups with Encrypted On-Site/Off-Site/Cloud transit risks, VM Snapshots (deltas), Replication, and Filesystem Journaling (write-ahead crash protection), plus Power Anomalies (Blackout/Brownout/Surge) and all 3 UPS architectures.',
    },
  ],
  concepts: [
    {
      id: '34-ha-cluster-sites',
      title: 'Load Balancing vs. Clustering & Hot/Warm/Cold Sites',
      subtitle: 'Shared Storage vs. Independent Nodes, Geographic Dispersion, Platform Diversity & Recovery Sites',
      column: 'Site & System Resilience',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'server',
      isExamTrap: true,
      hotspotCoords: { x: 26, y: 74 },
      summary:
        'High-availability infrastructure blends Load Balancing, Server Clustering, Geographic Dispersion, Multi-Cloud, and OS Platform Diversity with a tiered disaster-recovery site strategy ranging from Cold to Warm to synced Hot Sites.',
      videoTitle: 'Resiliency',
      videoUrl: 'https://www.youtube.com/watch?v=sb0dRaQbuBA',
      videoDuration: '9:42',
      steps: [
        {
          id: 'lb-vs-cluster',
          title: 'Load Balancing vs. Server Clustering',
          badge: 'Unaware vs. Shared Storage',
          packetLabel: 'CLUSTER / LB',
          metric: 'Exam Classic',
          detail:
            'Load Balancing spreads requests across independent servers that are UNAWARE of each other (can mix OSes; LB automatically drops failed nodes). Server Clustering links mutually aware nodes running the SAME OS connected to SHARED storage acting as one logical system.',
          examHint: 'Clustered = mutually aware + same OS + shared storage. Load-balanced = unaware + mixed OS + auto health checks.',
        },
        {
          id: 'dispersion-diversity',
          title: 'Geographic Dispersion, Multi-Cloud & Platform Diversity',
          badge: 'Region · Cloud · OS Mix',
          packetLabel: 'WIN + LINUX',
          metric: 'Not Power!',
          detail:
            'Geographic Dispersion places datacenters in separate regions/power grids to survive hurricanes or quakes. Multi-Cloud spreads workloads across AWS/Azure/GCP. Platform Diversity mixes OS vendors (Windows, Linux, macOS) so one zero-day cannot wipe out every host.',
          examHint: 'Platform Diversity is OS/software diversity—it has NOTHING to do with power outlets or dual PSUs!',
        },
        {
          id: 'cold-vs-warm',
          title: 'Cold Site vs. Warm Site',
          badge: 'Low Cost vs. Pre-Racked',
          packetLabel: 'DAYS -> HOURS',
          metric: 'Cost vs. Speed',
          detail:
            'Cold Site = empty building with power, HVAC, and connectivity (lowest cost, slowest recovery—must ship hardware & load backups). Warm Site = racks, servers, and network already installed, needing only recent data restores and config cutover.',
          examHint: 'Cold = empty shell (weeks/days). Warm = hardware waiting, bring fresh backups (hours/days).',
        },
        {
          id: 'hot-site',
          title: 'Hot Site (Synced Live Replica)',
          badge: 'Rapid Switchover · High Cost',
          packetLabel: 'NEAR-REAL-TIME',
          metric: 'Minutes RTO',
          detail:
            'A fully built duplicate datacenter receiving continuous near-real-time data replication. Highest ongoing expense, but allows rapid switchover in minutes during a regional disaster (distinct from local Active-Active LAN clustering).',
          examHint: 'Hot Site = fully staffed/powered replica with live replicated data ready for rapid failover.',
        },
      ],
      messerNotes: [
        {
          heading: 'Load Balancing vs. Clustering Matrix',
          bullets: [
            'Load Balanced: Nodes unaware of peers, can run different OSes, load balancer auto-drops unhealthy nodes.',
            'Server Cluster: Nodes mutually aware via heartbeat, run identical OS, share common storage (SAN/NAS).',
          ],
        },
        {
          heading: 'Site Readiness & Diversity',
          bullets: [
            'Cold Site (empty facility) < Warm Site (hardware installed, needs data) < Hot Site (synced live replica).',
            'Geographic Dispersion defeats regional disasters; Multi-Cloud defeats single-vendor cloud outages.',
            'Platform Diversity mixes OS platforms (Windows/Linux/macOS) so a single OS zero-day cannot cause total outage.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Never confuse Platform Diversity (mixing Windows/Linux/macOS to resist single-OS exploits) with Power Redundancy (dual PSUs/UPS). And remember: Clustered servers share storage & run the same OS, while Load-Balanced nodes are unaware of each other!',
      quiz: {
        question:
          'An architect deploys two database servers that share a common SAN storage array, maintain continuous mutual heartbeat awareness, and require identical operating system versions. Which resiliency architecture is this?',
        options: [
          'Server Clustering',
          'Stateless Multi-OS Load Balancing',
          'Cold Spare Site Recovery',
          'Platform Diversity',
        ],
        correctIndex: 0,
        explanation:
          'Server Clustering uses mutually aware nodes running the same OS backed by shared storage, whereas Load Balancing distributes traffic across independent, mutually unaware servers.',
      },
    },
    {
      id: '34-backups-snapshots',
      title: 'Encrypted Backups, Snapshots, Replication & Journaling',
      subtitle: 'On-Site/Off-Site/Cloud Sets, Delta Rollbacks, Live Sync & Crash-Safe Writes',
      column: 'Data Recovery',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'database',
      isExamTrap: true,
      hotspotCoords: { x: 28, y: 34 },
      summary:
        'Resilient data recovery combines encrypted On-Site/Off-Site/Cloud backup rotations (mitigating physical tape theft) with instant VM Snapshots, continuous Replication, filesystem Journaling against power cuts, and routine restoration testing.',
      videoTitle: 'Backups',
      videoUrl: 'https://www.youtube.com/watch?v=8mGSwRScqIM',
      videoDuration: '12:16',
      steps: [
        {
          id: 'onsite-offsite-cloud',
          title: 'On-Site, Off-Site & Cloud Backups (Encrypted!)',
          badge: 'Daily · Weekly · Monthly',
          packetLabel: 'AES-256 BACKUP',
          metric: 'Transit Risk',
          detail:
            'On-Site backups restore fastest locally; Off-Site vaults survive building fires; Cloud backups add geographic scale. ALWAYS encrypt backups—unencrypted backup tapes stolen in courier transit cause massive breaches!',
          examHint: 'Stolen off-site backup tapes = classic SY0-701 risk mitigated by encrypting backups before they ever leave.',
        },
        {
          id: 'vm-snapshots',
          title: 'VM & Cloud Snapshots (Delta Rollback)',
          badge: '1-Click Pre-Patch Safety',
          packetLabel: 'DELTA SNAP',
          metric: 'Seconds Rollback',
          detail:
            'Captures the exact disk & memory state of a VM or cloud volume at a point in time, then records subsequent daily delta changes separately—enabling instant rollback if a patch or upgrade breaks production.',
          examHint: 'Snapshots are fast rollback checkpoints—they are NOT a standalone off-site backup if the host array dies!',
        },
        {
          id: 'replication',
          title: 'Continuous Data Replication',
          badge: 'Near-Real-Time Sync',
          packetLabel: 'SYNC STREAM',
          metric: 'Feeds Hot Site',
          detail:
            'Continuously copies storage blocks or database transactions over the WAN to a secondary Warm or Hot site, shrinking Recovery Point Objective (RPO) from 24 hours down to seconds.',
          examHint: 'Watch out: Real-time replication also replicates ransomware encryption fast—pair with offline/immutable backups!',
        },
        {
          id: 'journaling-restore-test',
          title: 'Filesystem Journaling & Restoration Testing',
          badge: 'Write-Ahead Log · Verify',
          packetLabel: 'JOURNAL LOG',
          metric: 'Power-Cut Safe',
          detail:
            'Journaling (e.g., NTFS, ext4) writes pending changes to a dedicated write-ahead journal BEFORE modifying main disk blocks—preventing filesystem corruption during mid-write power outages. Always run Backup Restoration Testing to verify media actually works!',
          examHint: 'An untested backup is NOT a backup! And Journaling = crash-safe write-ahead transaction log.',
        },
      ],
      messerNotes: [
        {
          heading: 'Professor Messer 3.4 Backup Essentials',
          bullets: [
            'Combine On-Site (fast restore), Off-Site (survives site disaster), and Cloud copies on Daily/Weekly/Monthly schedules.',
            'Backup Encryption protects physical tapes/drives against theft during courier transit.',
            'Snapshots track daily deltas for rapid VM/cloud rollback; Replication continuously syncs Hot Sites.',
            'Journaling logs transactions before committing to disk so sudden power loss will not corrupt the filesystem.',
            'Always perform scheduled Backup Restoration Testing—never discover unreadable media during a real outage.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Do NOT confuse Snapshots (fast delta rollbacks stored on the same hypervisor/storage) with Off-Site Backups, and remember that Journaling prevents mid-write disk corruption during sudden power failures!',
      quiz: {
        question:
          'A sudden datacenter power failure occurs while a database server is mid-write, yet upon reboot the operating system cleanly rolls back the incomplete disk transaction with zero filesystem corruption. Which resiliency feature prevented corruption?',
        options: [
          'Offline Standby UPS switching',
          'Filesystem Journaling (write-ahead logging)',
          'Platform Diversity across OS vendors',
          'Tabletop Recovery Exercises',
        ],
        correctIndex: 1,
        explanation:
          'Filesystem Journaling records intended changes in a write-ahead journal before committing them to main storage blocks, enabling clean recovery without corruption after sudden mid-write power loss.',
      },
    },
    {
      id: '34-capacity-planning',
      title: 'Capacity Planning: People, Tech & Cloud Rightsizing',
      subtitle: 'Balancing Supply vs. Demand Across HR Staffing, Scalable Systems & Infrastructure',
      column: 'Capacity Planning',
      color: 'purple',
      schemaType: 'stack',
      visualIcon: 'users',
      isMissingFromBase: true,
      hotspotCoords: { x: 50, y: 34 },
      summary:
        'Resilience fails if resources exhaust under peak demand or an incident surge. Capacity Planning continuously balances supply vs. demand across three pillars: People (HR), Scalable Technology, and Physical vs. Cloud Infrastructure Rightsizing.',
      videoTitle: 'Capacity Planning',
      videoUrl: 'https://www.youtube.com/watch?v=WGlT6-gNwqY',
      videoDuration: '3:53',
      steps: [
        {
          id: 'supply-demand',
          title: 'Balancing Supply vs. Demand',
          badge: 'Peak Load Forecasting',
          packetLabel: 'CAPACITY KPI',
          metric: 'Headroom Target',
          detail:
            'Tracks CPU, RAM, disk IOPS, WAN bandwidth, and ticket volume baselines so seasonal spikes (Black Friday, tax week) or DDoS/incident surges never starve critical applications.',
          examHint: 'Under-provisioning causes outages; extreme over-provisioning wastes CapEx/OpEx budgets.',
        },
        {
          id: 'people-hr',
          title: 'Pillar 1: People (HR & Staffing Capacity)',
          badge: 'Cross-Training · Shifts',
          packetLabel: '24/7 STAFFING',
          metric: 'Human Bottleneck',
          detail:
            'Hardware redundancy is useless if only one overworked engineer knows how to fail over the firewall. People capacity planning ensures sufficient headcount, shift rotations, cross-training, and emergency vendor escalation.',
          examHint: 'CompTIA explicitly tests PEOPLE as a core Capacity Planning pillar—never forget HR staffing!',
        },
        {
          id: 'scalable-tech',
          title: 'Pillar 2: Scalable Technology',
          badge: 'Load-Balanced Web & Multi-SQL',
          packetLabel: 'SCALE OUT',
          metric: 'Horizontal Growth',
          detail:
            'Designing application tiers so adding nodes multiplies throughput seamlessly—such as stateless load-balanced web server pools backed by multi-node SQL database clusters rather than a single maxed-out server.',
          examHint: 'Scalable tech enables smooth horizontal growth when user load doubles unexpectedly.',
        },
        {
          id: 'infra-rightsizing',
          title: 'Pillar 3: Physical Data Center vs. Cloud Rightsizing',
          badge: 'CapEx Lead Time vs. Elastic Cloud',
          packetLabel: 'RIGHTSIZE',
          metric: 'Cost + Speed',
          detail:
            'Physical datacenters require months of rack, cooling, and server procurement lead time. Cloud infrastructure scales in minutes—making Cloud Rightsizing vital to continuously match VM sizes to real utilization and eliminate waste.',
          examHint: 'Rightsizing = tuning cloud instance tiers/counts to match actual workload demand without overpaying or starving.',
        },
      ],
      messerNotes: [
        {
          heading: '3 Pillars of SY0-701 Capacity Planning',
          bullets: [
            'People: Staffing levels, shift coverage, cross-training, and HR hiring lead times.',
            'Technology: Load-balanced web farms and multi-SQL clusters engineered to scale horizontally.',
            'Infrastructure: Balancing physical datacenter CapEx/space lead times against elastic Cloud Rightsizing.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Capacity Planning is NOT just buying bigger hard drives! Professor Messer emphasizes all three pillars equally—if a company has redundant servers but zero trained night-shift staff to execute failover, that is a People Capacity Planning failure.',
      quiz: {
        question:
          'A fintech company running in AWS notices its database servers sit at 8% CPU utilization all month except for two peak billing days, causing runaway monthly cloud bills. Which Capacity Planning practice directly resolves this?',
        options: [
          'Filesystem Journaling',
          'Cloud Rightsizing and Elastic Scaling',
          'Deploying an Offline Standby UPS',
          'Increasing Cold Site real-estate square footage',
        ],
        correctIndex: 1,
        explanation:
          'Cloud Rightsizing matches cloud compute tiers to baseline utilization while leveraging elastic scaling for temporary peak billing days—balancing supply, demand, and cost.',
      },
    },
    {
      id: '34-coop-testing',
      title: 'COOP, Tabletop, Simulations, Failover & Parallel Testing',
      subtitle: 'Manual Fallback Operations & Validating Real Recovery Against RTO/RPO',
      column: 'Continuity & Testing',
      color: 'blue',
      schemaType: 'timeline',
      visualIcon: 'clipboard',
      hotspotCoords: { x: 74, y: 34 },
      summary:
        'Plans on paper fail in crises unless drilled. Organizations pair Continuity of Operations Planning (COOP) for total-IT-outage fallback with Tabletop walkthroughs, Phishing/Attack Simulations, live Failover Testing, and Parallel Processing.',
      videoTitle: 'Recovery Testing',
      videoUrl: 'https://www.youtube.com/watch?v=IhT7Odu4xHc',
      videoDuration: '5:18',
      steps: [
        {
          id: 'coop-fallback',
          title: 'COOP (Continuity of Operations Planning)',
          badge: 'Zero-IT Manual Fallback',
          packetLabel: 'PAPER + PHONE',
          metric: 'Mission Keeps Running',
          detail:
            'Defines how essential business functions keep operating when IT systems are 100% offline—using paper forms, cellular/radio phone trees, manual cash/check processing, and alternate work locations.',
          examHint: 'COOP = keeping core mission operations alive even without computers (manual paper/phone fallback).',
        },
        {
          id: 'tabletop-sim',
          title: 'Tabletop Exercises & Phishing Simulations',
          badge: 'Discussion · Live Click Test',
          packetLabel: 'WALKTHROUGH',
          metric: 'Zero Prod Impact',
          detail:
            'Tabletop Exercises gather leaders in a conference room to talk through a disaster playbook at minimal cost and zero production disruption. Simulations (including Phishing Simulations) actively measure both technical filter detection and employee click rates.',
          examHint: 'Lowest-cost, zero-disruption recovery test = Tabletop Exercise.',
        },
        {
          id: 'failover-testing',
          title: 'Failover Testing (ISP / Router / Firewall / Switch)',
          badge: 'Pull-The-Plug Verification',
          packetLabel: 'CUTOVER TEST',
          metric: 'Proves Redundancy',
          detail:
            'Deliberately disconnects primary ISPs, routers, firewalls, or switches during a controlled maintenance window to confirm backup circuits and HA standby appliances take over cleanly without breaking routing or VPNs.',
          examHint: 'Redundant hardware that has never passed a live Failover Test often hides stale configs or dead links!',
        },
        {
          id: 'parallel-rto-rpo',
          title: 'Parallel Processing & RTO / RPO Targets',
          badge: 'Multi-CPU · Downtime vs. Loss',
          packetLabel: 'RPO ← ⚡ → RTO',
          metric: 'Measurable SLAs',
          detail:
            'Parallel Processing distributes workloads across multiple CPUs/systems simultaneously (and parallel testing runs the recovery site alongside production). Every test validates RPO (max acceptable data loss looking BACK) and RTO (max acceptable downtime looking FORWARD).',
          examHint: 'RPO = backward data-loss tolerance (backups/replication). RTO = forward downtime tolerance (site/failover speed).',
        },
      ],
      messerNotes: [
        {
          heading: 'Recovery Testing Spectrum',
          bullets: [
            'Tabletop Exercise: Low-cost verbal walkthrough in a conference room — zero production impact.',
            'Simulations (incl. Phishing Simulations): Test real user behavior + technical alerting.',
            'Failover Testing: Cut primary ISP/firewall/router/switch to prove automatic backup cutover.',
            'Parallel Processing: Multi-CPU / parallel-system execution ensuring continuous workload availability.',
          ],
        },
        {
          heading: 'COOP, RPO & RTO',
          bullets: [
            'COOP keeps business running via manual paper/phone fallback when IT is totally unavailable.',
            'RPO (Recovery Point Objective) = maximum acceptable data loss; RTO (Recovery Time Objective) = maximum acceptable outage time.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Watch the direction of RPO vs. RTO! RPO looks BACKWARD from the disaster to the last clean backup (data loss tolerance). RTO looks FORWARD from the disaster until service is restored (downtime tolerance). And COOP covers manual non-IT operations!',
      quiz: {
        question:
          'A regional clinic drafts a procedure using printed intake clipboards, backup cellular walkie-talkies, and manual prescription logs so nurses can treat patients if ransomware knocks out the entire EHR network. What is this plan called?',
        options: [
          'COOP (Continuity of Operations Planning)',
          'Double-Conversion Online UPS',
          'Parallel CPU Processing',
          'Filesystem Journaling',
        ],
        correctIndex: 0,
        explanation:
          'Continuity of Operations Planning (COOP) documents manual fallback workflows (paper, phone trees, alternate sites) that keep essential business/clinical operations running even when IT is completely unavailable.',
      },
    },
    {
      id: '34-power-ups-gen',
      title: 'Power Anomalies, 3 UPS Types & Generators',
      subtitle: 'Blackout/Brownout/Surge, Offline vs. Line-Interactive vs. Online (0ms) & Fuel Generators',
      column: 'Power Continuity',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'zap',
      isExamTrap: true,
      hotspotCoords: { x: 74, y: 74 },
      summary:
        'Continuous server power requires dual PSUs on separate circuits, matching the right UPS topology (Offline, Line-Interactive, or 0ms Online Double-Conversion) to power anomalies (Blackout, Brownout, Surge), and bridging the ~1-minute generator ramp-up.',
      videoTitle: 'Power Resiliency',
      videoUrl: 'https://www.youtube.com/watch?v=-EY45MimSBM',
      videoDuration: '4:02',
      steps: [
        {
          id: 'power-anomalies',
          title: 'Power Anomalies & Dual PSUs',
          badge: 'Blackout · Brownout · Surge',
          packetLabel: 'DUAL PSU A/B',
          metric: 'Clean Voltage',
          detail:
            'Blackout = complete loss of utility power; Brownout = prolonged voltage sag (dims lights, overheats PSUs); Surge = brief high-voltage spike. Enterprise servers use Dual Power Supplies (PSUs) plugged into separate A/B power feeds.',
          examHint: 'Brownout = low voltage sag (not total loss!). Dual PSUs prevent a single power-supply or PDU failure.',
        },
        {
          id: 'offline-vs-lineint',
          title: 'Offline/Standby vs. Line-Interactive UPS',
          badge: 'Switch Delay vs. AVR Boost',
          packetLabel: 'AVR BOOST',
          metric: 'Desktop / Closet',
          detail:
            'Offline (Standby) UPS passes wall power directly and switches to battery on blackout (~4–10ms delay; cheapest, desktop use). Line-Interactive UPS adds an Automatic Voltage Regulator (AVR) transformer that boosts voltage during brownouts WITHOUT draining the battery.',
          examHint: 'Frequent brownouts on a tight budget? Line-Interactive boosts low voltage without cutting over to battery.',
        },
        {
          id: 'online-double-conv',
          title: 'Online / Double-Conversion UPS (0ms!)',
          badge: 'Zero Switchover · AC→DC→AC',
          packetLabel: '0ms BATTERY',
          metric: 'Server Rack Gold',
          detail:
            'Constantly converts incoming AC wall power to DC to charge the battery, then inverts clean DC back to pure AC for servers 100% of the time. Zero (0ms) transfer delay on blackout and total isolation from sags/surges—gold standard for critical datacenter racks.',
          examHint: 'Online / Double-Conversion = 0ms switchover time because the load ALWAYS runs off the inverter!',
        },
        {
          id: 'fuel-generator',
          title: 'Fuel Generators & Partial-Power Outlets',
          badge: '~1-Min Ramp · Long-Term',
          packetLabel: 'DIESEL / NG GEN',
          metric: 'Hours / Days',
          detail:
            'UPS batteries run for minutes (bridging graceful shutdown or generator start). Fuel generators (diesel/natural gas) take ~1 minute to crank and stabilize frequency, then carry critical racks and color-marked partial-power emergency outlets for hours or days.',
          examHint: 'UPS = short-term bridge (~minutes) covering the ~1-minute generator ramp-up. Generator = long-term power.',
        },
      ],
      messerNotes: [
        {
          heading: '3 UPS Architectures Compared (High-Yield!)',
          bullets: [
            'Offline / Standby UPS: Cheapest; runs on wall power, switches to battery during blackout (tiny switchover gap).',
            'Line-Interactive UPS: Adds voltage-boost transformer to smooth brownouts without draining battery.',
            'Online / Double-Conversion UPS: Always converts AC → DC → AC continuously; ZERO (0ms) switchover time for sensitive datacenter gear.',
          ],
        },
        {
          heading: 'Power Anomalies & Generator Handoff',
          bullets: [
            'Blackout (total loss), Brownout (low-voltage sag), Surge (voltage spike).',
            'UPS bridges the ~1-minute generator startup window; generators feed long-term power to datacenter racks and marked partial-power office outlets.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Memorize the 3 UPS types! If an exam question specifies sensitive datacenter equipment that CANNOT tolerate even a 5-millisecond power transfer gap during a blackout, ONLY an Online / Double-Conversion UPS delivers 0ms switchover.',
      quiz: {
        question:
          'A datacenter hosts sensitive storage arrays that crash if subjected to even a 4-millisecond power transfer delay during a utility blackout before the diesel generator finishes its 1-minute ramp-up. Which UPS type is REQUIRED?',
        options: [
          'Offline / Standby UPS',
          'Line-Interactive UPS',
          'Online / Double-Conversion UPS',
          'Surge Protector Strip with Dual PSUs',
        ],
        correctIndex: 2,
        explanation:
          'An Online / Double-Conversion UPS continuously powers the load via its AC→DC→AC inverter path, delivering a 0-millisecond switchover time during blackouts while bridging the ~1-minute generator ramp-up.',
      },
    },
  ],
};

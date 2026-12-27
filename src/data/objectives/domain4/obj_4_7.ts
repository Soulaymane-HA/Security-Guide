import { ObjectiveModule } from '../../types';

export const OBJ_4_7: ObjectiveModule = {
  code: '4.7',
  domainNumber: 4,
  domainTitle: 'SECURITY OPERATIONS',
  domainWeight: '28%',
  title: 'OBJECTIVE 4.7: AUTOMATION & ORCHESTRATION',
  subtitle: 'SOAR Playbooks, Guardrail Input Validation, Independent Use-Case Lanes & Technical Debt',
  baseImagePath: '/images/4.7-Automation-and-Orchestration.jpg',
  examFocus:
    'Separate single-task Automation from multi-tool SOAR Orchestration; master Prof Messer’s exact definitions of Guardrails (automated input validation blocking human mistakes) and Technical Debt (scripting around symptoms instead of fixing root causes), plus cloud security scaling and 24/7 auto-remediation.',
  auditCorrections: [
    {
      id: '4.7-c1',
      severity: 'critical',
      title: 'Fixed Guardrails & Technical Debt Definitions (SY0-701 Exam Traps!)',
      detail:
        'Per Prof Messer 4.7, Guardrails = automated input/command validation preventing human mistakes (like accidentally deleting a critical server directory). Technical Debt = writing scripts to hide/treat recurring symptoms instead of fixing the underlying root cause—not merely "updating APIs".',
    },
    {
      id: '4.7-c2',
      severity: 'critical',
      title: 'Decoupled 4 Chained Playbook Boxes into Independent Use-Case Lanes',
      detail:
        'The static infographic chained Isolate Host -> Block IP -> Provision User -> Cloud Guardrails sequentially as one pipeline. In reality, incident containment, IAM onboarding, cloud scaling, and disk remediation are independent automated use cases.',
    },
    {
      id: '4.7-c3',
      severity: 'missing',
      title: 'Added Missing Messer 4.7 Automation Use Cases',
      detail:
        'Added folder-watched patch deployment, router/remote-firewall config scripting, Cloud Security Appliance auto-scaling, 24/7 disk auto-remediation with on-call escalation, time-window service toggling, Admin-group alerts, and email-to-ticket routing.',
    },
  ],
  concepts: [
    {
      id: '47-automation-vs-soar',
      title: 'Automation vs. SOAR Orchestration & Human-in-the-Loop Governance',
      subtitle: 'Single-Task Scripts vs. Multi-Tool API Playbooks, Ticketing & Safe Approval Gates',
      column: 'Orchestration Engine',
      color: 'blue',
      schemaType: 'flow',
      visualIcon: 'zap',
      hotspotCoords: { x: 50, y: 38 },
      summary:
        'Automation executes a single scripted task reliably, while Orchestration (SOAR) chains API calls across disparate security platforms via playbooks—enabling rapid containment, email-to-ticket routing, and admin-group alerts under safe human governance.',
      videoTitle: 'Scripting and Automation',
      videoUrl: 'https://www.youtube.com/watch?v=R9ojg881dLs',
      videoDuration: '8:20',
      steps: [
        {
          id: '47-as-1',
          title: 'Automation: Single-Task Scripted Action',
          badge: 'AUTOMATION',
          packetLabel: '1-TASK SCRIPT',
          metric: 'Single System',
          detail:
            'Automation handles one targeted, repeatable job without manual clicking—such as resetting a locked password, parsing a single log file, or deploying a patch when a file drops into a watched folder.',
          examHint: 'One discrete tool or task = Automation.',
        },
        {
          id: '47-as-2',
          title: 'Orchestration / SOAR: Multi-Tool API Playbook',
          badge: 'SOAR PLAYBOOK',
          packetLabel: 'REST-API BUS',
          metric: 'Cross-Platform',
          detail:
            'Security Orchestration, Automation, and Response (SOAR) coordinates workflows across multiple separate systems using APIs—for instance, reading a SIEM alert, querying Threat Intel, isolating the host in EDR, blocking the C2 IP on the firewall, and opening a SOC ticket.',
          examHint: 'Coordinating multiple separate tools/APIs into one workflow = Orchestration (SOAR).',
        },
        {
          id: '47-as-3',
          title: 'Email-to-Ticket & Admin Security Group Alerts',
          badge: 'ITSM + IAM',
          packetLabel: 'GROUP-WATCH',
          metric: 'Instant Alert',
          detail:
            'Help desk automation parses incoming support emails to auto-create and route categorized tickets. Security automation watches directory groups and fires an immediate alert the instant any user is added to an Administrators security group.',
          examHint: 'Automated alerts on Admin security group membership catch privilege escalation in seconds.',
        },
        {
          id: '47-as-4',
          title: 'Human-in-the-Loop Playbook Governance',
          badge: 'GOVERNANCE',
          packetLabel: 'HITL-APPROVE',
          metric: 'Lab Tested First',
          detail:
            'High-impact playbooks (e.g., blocking a core BGP peer or wiping an executive server) require Human-in-the-Loop analyst approval gates and extensive pre-production lab testing so a rogue false positive never triggers a self-inflicted DoS.',
          examHint: 'Never deploy unverified destructive playbooks straight to production—require testing and approval gates.',
        },
      ],
      messerNotes: [
        {
          heading: 'Automation vs. Orchestration & API Integrations',
          bullets: [
            'Automation = single scripted action; Orchestration (SOAR) = coordinated multi-tool workflow driven by APIs and structured playbooks/runbooks.',
            'API-based automation bridges EDR, NGFW, IAM, cloud consoles, and ITSM ticketing without brittle screen-scraping.',
            'Help desk email-to-ticket automation and instant Admin-group modification alerts eliminate manual bottlenecks.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: On SY0-701, look for "multiple tools/systems/APIs working together" to choose Orchestration/SOAR vs. a single isolated script for Automation.',
      quiz: {
        question:
          'When a SIEM detects ransomware beaconing, a playbook automatically queries an EDR API to quarantine the workstation, pushes a deny rule to the perimeter firewall API, disables the user in Active Directory, and opens a high-priority ticket. What best describes this capability?',
        options: [
          'Single-task cron automation',
          'Orchestration (SOAR) coordinating multi-tool API workflows',
          'Technical debt masking a root cause',
          'Agentless compliance auditing',
        ],
        correctIndex: 1,
        explanation:
          'Orchestration (SOAR) connects multiple independent security systems (SIEM, EDR, Firewall, IAM, Ticketing) via APIs into one synchronized playbook.',
      },
    },
    {
      id: '47-guardrails-validation',
      title: 'Guardrails: Automated Input Validation & Mistake Prevention',
      subtitle: 'Blocking Dangerous Commands, Wildcards & Accidental Critical Directory Deletions',
      column: 'Guardrails',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'shield',
      isExamTrap: true,
      hotspotCoords: { x: 83, y: 58 },
      summary:
        'Professor Messer defines Guardrails as automated input and command verification that stops human administrators from executing catastrophic mistakes—such as accidentally wiping a critical server directory or pushing an invalid firewall policy.',
      videoTitle: 'Scripting and Automation',
      videoUrl: 'https://www.youtube.com/watch?v=R9ojg881dLs',
      videoDuration: '8:20',
      steps: [
        {
          id: '47-gr-1',
          title: 'Admin Invokes Bulk Automation Command',
          badge: 'INPUT',
          packetLabel: 'CMD-ARGS',
          metric: 'Human Trigger',
          detail:
            'An engineer enters parameters into an operational script—for example, selecting a directory path to purge old logs or choosing a subnet mask for a firewall ACL update.',
          examHint: 'Automation amplifies human speed—which means a single typo can break 1,000 servers in 2 seconds.',
        },
        {
          id: '47-gr-2',
          title: 'Guardrail Input & Target Allowlist Check',
          badge: 'GUARDRAIL',
          packetLabel: 'VALIDATE',
          metric: 'Zero-Typo Shield',
          detail:
            'Before executing, the guardrail layer validates syntax, rejects dangerous wildcards, and verifies targets against protected denylists (blocking accidental deletion of critical OS directories like `/etc`, `/`, or `C:\\Windows\\System32`).',
          examHint: 'Messer’s exact definition of Guardrails: automated input validation preventing accidental human errors.',
        },
        {
          id: '47-gr-3',
          title: 'Block Unsafe Action & Alert Operator',
          badge: 'SAFE ABORT',
          packetLabel: 'DENY-HALT',
          metric: 'Outage Prevented',
          detail:
            'If validation fails—such as a script trying to revoke every admin account or open `0.0.0.0/0` on port 22—the guardrail halts execution immediately and returns a clear diagnostic error.',
          examHint: 'Guardrails fail closed/safe before any production state is mutated.',
        },
        {
          id: '47-gr-4',
          title: 'Validated Execution & Baseline Consistency',
          badge: 'BASELINE',
          packetLabel: 'COMMIT-OK',
          metric: '100% Uniform',
          detail:
            'Only inputs passing every guardrail rule execute—guaranteeing repeatable, compliant baseline configurations across every server, branch firewall, and cloud VPC.',
          examHint: 'Guardrails preserve speed AND prevent self-inflicted outages.',
        },
      ],
      messerNotes: [
        {
          heading: 'What Guardrails Actually Mean in SY0-701',
          bullets: [
            'Guardrails are automated safety checks / input validation embedded in scripts and orchestration platforms.',
            'Primary purpose: block accidental human errors (e.g., mistyping a command that would delete a critical server directory or lock out administrators).',
            'Also enforce organizational security boundaries in cloud/IaC pipelines (preventing public S3 buckets or open RDP/SSH rules).',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Don’t confuse Guardrails with firewalls! On SY0-701 Objective 4.7, Guardrails specifically mean automated input/command validation inside scripts and platforms that blocks destructive human mistakes.',
      quiz: {
        question:
          'A systems administrator runs a disk-cleanup script and accidentally types the root OS folder instead of the `/tmp` cache path, but the script immediately aborts and rejects the path because it matches a protected system directory list. What automation feature prevented this outage?',
        options: [
          'Technical debt',
          'Guardrails (automated input validation)',
          'Single point of failure',
          'Cloud horizontal autoscaling',
        ],
        correctIndex: 1,
        explanation:
          'Guardrails validate user inputs and script parameters before execution so accidental human mistakes (like deleting a critical server directory) are automatically blocked.',
      },
    },
    {
      id: '47-use-case-lanes',
      title: '4 Independent Enterprise Automation Use-Case Lanes',
      subtitle: 'Provisioning & Patch/Config Scripts, Cloud Firewall Scaling, 24/7 Disk Self-Heal & Scheduled Services',
      column: 'Use-Case Lanes',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'server',
      isMissingFromBase: true,
      hotspotCoords: { x: 48, y: 58 },
      summary:
        'Instead of one falsely chained pipeline, enterprise security teams deploy four independent automation lanes: provisioning/config scripting, synchronized cloud security scaling, 24/7 resource self-healing with escalation, and scheduled service windows.',
      videoTitle: 'Scripting and Automation',
      videoUrl: 'https://www.youtube.com/watch?v=R9ojg881dLs',
      videoDuration: '8:20',
      steps: [
        {
          id: '47-uc-1',
          title: 'Lane 1: Onboarding, Folder-Watched Patches & Router/FW Configs',
          badge: 'PROVISION + PATCH',
          packetLabel: 'BASE-CONFIG',
          metric: 'Zero Manual Drift',
          detail:
            'Onboarding scripts automatically create each new hire’s home directory, printer mapping, and email mailbox. Operations scripts watch a central repository folder to push security patches and deploy standardized default router configs and remote-site firewall rules.',
          examHint: 'Folder-watched patch deployment + standardized router/remote-site firewall scripts eliminate configuration drift.',
        },
        {
          id: '47-uc-2',
          title: 'Lane 2: Cloud Security Appliance Auto-Scaling',
          badge: 'CLOUD SCALE',
          packetLabel: 'FW-AUTOSCALE',
          metric: 'Synced Security',
          detail:
            'When traffic spikes and cloud web servers or databases automatically scale up (or scale back down during off-peak hours), security automation must simultaneously spin up matching cloud virtual firewalls and load-balanced inspection rules so capacity never outruns protection.',
          examHint: 'Scaling compute without auto-scaling cloud firewalls creates either a traffic bottleneck or an unprotected bypass!',
        },
        {
          id: '47-uc-3',
          title: 'Lane 3: 24/7 Disk Auto-Remediation & On-Call Escalation',
          badge: 'SELF-HEAL 24/7',
          packetLabel: 'DISK-CLEAN',
          metric: 'Escalate On Fail',
          detail:
            'Continuous non-SIEM resource monitors watch disk utilization 24/7. If a log partition hits threshold at 3 AM, an automated script clears safe temp files first—and ONLY triggers automated escalation to on-call staff if the remediation script fails to free space.',
          examHint: 'Auto-remediate routine resource faults first; escalate to on-call humans only when automation fails.',
        },
        {
          id: '47-uc-4',
          title: 'Lane 4: Time-Window Services & Continuous Code Updates',
          badge: 'SCHEDULING',
          packetLabel: 'CRON-WINDOW',
          metric: 'Attack Surface Cut',
          detail:
            'Scheduled automation enables non-critical internal services only during approved business hours and shuts them down overnight to shrink attack surface, while CI/CD scripts continuously test and deploy validated developer code updates.',
          examHint: 'Disabling unused services outside operating windows is a classic automated attack-surface reduction control.',
        },
      ],
      messerNotes: [
        {
          heading: 'Real-World Messer 4.7 Automation Scenarios',
          bullets: [
            'Onboarding/Offboarding: auto-creates home directory, printer access, and email on hire; disables all access cleanly on departure.',
            'Infrastructure & Patching: watched patch folders + standardized default router and remote-site firewall configuration scripts.',
            'Cloud Security Scaling: virtual security appliances (firewalls) scale up and down dynamically alongside cloud servers and databases.',
            '24/7 Monitoring + Escalation: auto-clear full disk temp files automatically; page on-call engineers only if auto-remediation fails.',
            'Service Scheduling & Code Updates: toggle services by time window and automate continuous developer code integration.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: Remember these are INDEPENDENT use cases—do not expect one playbook to isolate a host AND onboard a new employee in the same sequential chain!',
      quiz: {
        question:
          'An e-commerce company configures cloud autoscaling to add 12 new application servers during holiday surges, but shoppers suddenly experience packet drops and uninspected traffic paths. What Objective 4.7 automation step was overlooked?',
        options: [
          'Running a tabletop exercise for the help desk',
          'Automatically scaling cloud security appliances (virtual firewalls) alongside server and database instances',
          'Replacing OAuth 2.0 tokens with X.500 Distinguished Names',
          'Switching from NTP to SNMP UDP port 161 polling',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer stresses that whenever cloud compute or database tiers auto-scale up or down, automation must simultaneously scale virtual security appliances (such as cloud firewalls) to match.',
      },
    },
    {
      id: '47-benefits-vs-techdebt',
      title: 'Automation Benefits vs. Technical Debt & Single Point of Failure',
      subtitle: 'Weighing Speed & Consistency Against Symptom-Masking Scripts, SPOF & Maintenance Drift',
      column: 'Benefits & Risks',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'alert',
      isExamTrap: true,
      hotspotCoords: { x: 72, y: 76 },
      summary:
        'Automation delivers massive gains in speed, consistency, and SOC fatigue reduction—but introduces high-yield exam risks: Technical Debt (scripting around symptoms rather than fixing root causes), Single Point of Failure (SPOF), setup cost, and ongoing OS/language maintenance.',
      videoTitle: 'Scripting and Automation',
      videoUrl: 'https://www.youtube.com/watch?v=R9ojg881dLs',
      videoDuration: '8:20',
      steps: [
        {
          id: '47-bt-1',
          title: 'Core Benefits: Speed, Consistency & Lower SOC Fatigue',
          badge: 'BENEFITS',
          packetLabel: 'SEC vs HRS',
          metric: 'Uniform Baseline',
          detail:
            'Automation compresses containment from hours to seconds, executes identical steps every time without human fatigue, frees Tier-1 SOC analysts from repetitive triage, and enforces uniform security baselines across thousands of endpoints.',
          examHint: 'Key SY0-701 automation benefits: Speed, Consistency, Reduced Fatigue, Baseline Enforcement.',
        },
        {
          id: '47-bt-2',
          title: 'Technical Debt: Masking Symptoms vs. Root Cause',
          badge: 'TECH DEBT',
          packetLabel: 'BAND-AID',
          metric: 'CRITICAL TRAP',
          detail:
            'Technical Debt happens when teams write scripts to hide or work around recurring symptoms—such as scheduling a nightly reboot script for a crashing database—instead of fixing the underlying bug. Over time, layered workaround scripts become fragile and expensive to untangle.',
          examHint: 'Messer’s exact Technical Debt test: scripting a workaround to treat a symptom instead of fixing the root cause!',
        },
        {
          id: '47-bt-3',
          title: 'Single Point of Failure (SPOF) & Blast Radius',
          badge: 'SPOF RISK',
          packetLabel: 'CENTRAL-FAIL',
          metric: 'Enterprise Impact',
          detail:
            'Centralizing control in one SOAR or automation server creates a Single Point of Failure: if the orchestrator goes offline, automated responses halt across every connected tool—and a buggy script can push a breaking change enterprise-wide in seconds.',
          examHint: 'One faulty playbook or downed SOAR hub affects every integrated downstream system simultaneously.',
        },
        {
          id: '47-bt-4',
          title: 'Complexity, Cost & OS/Scripting Maintenance',
          badge: 'MAINTENANCE',
          packetLabel: 'API-DRIFT',
          metric: 'Dedicated Eng.',
          detail:
            'SOAR and custom scripts require significant upfront investment, dedicated engineering staff, extensive pre-deployment testing, and continuous updates whenever operating systems, vendor APIs, or scripting languages (Python/PowerShell) release breaking changes.',
          examHint: 'Automation is never "set and forget"—OS upgrades and scripting language updates routinely break unmaintained scripts.',
        },
      ],
      messerNotes: [
        {
          heading: 'Benefits vs. Concerns of Scripting & Automation',
          bullets: [
            'Benefits: rapid execution (seconds vs. hours), repeatable consistency, lower analyst fatigue, uniform compliance/baseline enforcement.',
            'Technical Debt: choosing a fast workaround script to treat a symptom rather than investing engineering time to fix the actual root cause.',
            'Single Point of Failure (SPOF): outage or compromise of the central automation engine disrupts all linked security controls.',
            'Ongoing Support: requires extensive testing, upfront budget, and continuous updates for OS, API, and scripting language changes.',
          ],
        },
      ],
      examTrap:
        'Exam Trap: If an exam question describes writing a script to automatically restart a leaking service every 4 hours instead of patching the buggy application code, the risk being accumulated is TECHNICAL DEBT!',
      quiz: {
        question:
          'Rather than debugging why an internal web application leaks memory and crashes every afternoon, an engineer writes a cron script to kill and restart the daemon every six hours. Over the next year, three more workaround scripts are stacked on top of it. Which SY0-701 automation concern does this best illustrate?',
        options: [
          'Guardrail enforcement',
          'Technical debt (scripting around symptoms instead of fixing the root cause)',
          'Cloud security appliance scaling',
          'Just-in-Time ephemeral elevation',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer specifically defines Technical Debt in Objective 4.7 as using quick scripts to mask or treat symptoms instead of resolving the underlying root cause, creating brittle maintenance burdens.',
      },
    },
  ],
};

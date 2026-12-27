import { ObjectiveModule } from '../../types';

export const OBJ_1_3: ObjectiveModule = {
  code: '1.3',
  domainNumber: 1,
  domainTitle: 'General Security Concepts',
  domainWeight: '12%',
  title: 'Change Management & Security',
  subtitle: 'Dual Risk Analysis, CCB/CAB, Sandbox Backout Testing, Freezes, Failover & 3 Restart Levels',
  baseImagePath: '/images/1.3-Change-Management-and-Security.jpg',
  examFocus:
    'Weigh risk of changing vs. NOT changing, take a pre-change full backup, test your backout plan in sandbox before final release, obey scope restrictions, and confirm with the owner afterward.',
  auditCorrections: [
    {
      id: '1.3-c1',
      severity: 'critical',
      title: 'Allow/Deny Lists Are Technical Change Examples — Not a Sandbox Testing Step',
      detail:
        'The base infographic puts "Validating allow/deny lists" inside Step 3 (Sandbox Testing). Professor Messer teaches Allow Lists (default-deny) and Deny Lists (default-allow, e.g., antivirus) as technical examples of changes managed through change control.',
    },
    {
      id: '1.3-c2',
      severity: 'critical',
      title: 'Sandbox Testing Precedes Final Production Sign-Off & Rollback Reverts Production',
      detail:
        'Testing in a sandbox happens before final production go-live approval, and the Backout Plan reverts Production directly to the last known good state (rather than cycling back to Step 1).',
    },
    {
      id: '1.3-c3',
      severity: 'missing',
      title: 'Added Dual Risk Analysis, Full Backups, Seasonal Freezes, 24/7 Failover & 3 Restart Levels',
      detail:
        'Added risk of changing vs. NOT changing, mandatory pre-change full backups + sandbox backout tests, strict scope restrictions, retail holiday freezes, primary/secondary failover, 3 restart levels (App/Service/OS), and Owner Verification.',
    },
  ],
  concepts: [
    {
      id: 'd1-3-request-dual-risk',
      title: 'Change Request, Stakeholders & Dual Risk Analysis',
      subtitle: 'Weighing the risk of making a change against the risk of NOT making it',
      column: 'Stage 1 · Request',
      color: 'blue',
      schemaType: 'compare',
      visualIcon: 'clipboard',
      isMissingFromBase: true,
      hotspotCoords: { x: 13, y: 49 },
      summary:
        'Every controlled modification begins with a Change Control Form identifying stakeholders, ownership, legacy dependencies, and a formal Dual Risk Analysis comparing what could break if we change versus what stays exposed if we do nothing.',
      videoTitle: 'Change Management',
      videoUrl: 'https://www.youtube.com/watch?v=48wRbMdHFVI',
      videoDuration: '11:22',
      steps: [
        {
          id: 'cm-form',
          title: 'Change Control Form Fields',
          badge: 'FORMAL TICKET',
          packetLabel: 'WHO / WHAT / WHEN',
          metric: 'Full Traceability',
          detail:
            'Requesters submit a standardized Change Control Form capturing: business/security reason for change, exact technical scope, proposed date/time window, affected systems/services, and expected operational impact.',
          examHint: 'Unrecorded ad-hoc fixes bypass risk review and trigger cascading production outages.',
        },
        {
          id: 'cm-dual-risk',
          title: 'Dual Risk Analysis (Change vs. No Change)',
          badge: 'HIGH / MED / LOW',
          packetLabel: 'BREAK VS. VULN',
          metric: 'Balanced Decision',
          detail:
            'Teams assign a formal High / Medium / Low risk score weighing TWO sides: (1) Risk of MAKING the change (breaking apps, OS crashes, data corruption) vs. (2) Risk of NOT making the change (leaving critical vulnerabilities unpatched or causing future downtime).',
          examHint: 'Doing nothing ALSO carries risk—unpatched zero-days can be riskier than a reboot.',
        },
        {
          id: 'cm-owners',
          title: 'Ownership & Stakeholder Alignment',
          badge: 'APP & DATA OWNERS',
          packetLabel: 'STAKEHOLDER SIGN',
          metric: 'Clear Accountability',
          detail:
            'Identify every Business Owner, Application Owner, and Data Owner impacted by the change. Stakeholders confirm business dependencies so IT does not take down payroll, billing, or customer portals mid-quarter.',
          examHint: 'Application/Data Owners hold business accountability for approving and verifying changes.',
        },
        {
          id: 'cm-legacy',
          title: 'Dependencies & Legacy "Do Not Touch" Apps',
          badge: 'DEPENDENCY MAP',
          packetLabel: 'LEGACY GUARD',
          metric: 'Prevent Surprise Breaks',
          detail:
            'Map upstream/downstream libraries, databases, and authentication dependencies. Explicitly document fragile legacy ("do not touch") applications that require specialized handling or compensating controls rather than standard automated updates.',
          examHint: 'Documenting legacy "do not touch" systems prevents accidental breakage during routine patching.',
        },
      ],
      messerNotes: [
        {
          heading: 'Change Request & Risk Analysis (Messer 1.3)',
          bullets: [
            'Change Control Form fields: reason, scope, date/time, affected systems, and expected impact.',
            'Dual Risk Analysis assigns High/Medium/Low severity comparing Risk of Making the Change (app breakage, OS crash, data corruption) vs. Risk of NOT Making It (unpatched vulnerability, future downtime).',
            'Document stakeholders, ownership, dependencies, and fragile legacy ("do not touch") applications upfront.',
          ],
        },
      ],
      examTrap:
        'Exam questions often test the "risk of NOT changing"—skipping a critical security patch avoids reboot downtime today but leaves the enterprise exposed to ransomware tomorrow.',
      quiz: {
        question:
          'During impact analysis for an emergency firewall firmware update, the engineer evaluates both the likelihood of dropping active VPN tunnels and the likelihood of attackers exploiting the unpatched CVE if delayed. What is this process called?',
        options: [
          'Allow-list verification',
          'Dual Risk Analysis (making vs. not making a change)',
          'Version control branching',
          'Post-change audit logging',
        ],
        correctIndex: 1,
        explanation:
          'Formal Change Management Risk Analysis weighs BOTH the risk of making the change (service disruption/corruption) and the risk of NOT making it (leaving known vulnerabilities exposed).',
      },
    },
    {
      id: 'd1-3-ccb-scope',
      title: 'CCB / CAB Approval & Strict Scope Governance',
      subtitle: 'Formal board sign-off, proactive downtime notice, and zero scope creep',
      column: 'Stage 2 · Governance',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'users',
      hotspotCoords: { x: 31, y: 49 },
      summary:
        'The Change Control Board (CCB)—also called the Change Advisory Board (CAB)—reviews submitted impact and test evidence, schedules notifications, and enforces strict Scope Restrictions preventing engineers from making unauthorized extra tweaks.',
      videoTitle: 'Change Management',
      videoUrl: 'https://www.youtube.com/watch?v=48wRbMdHFVI',
      videoDuration: '11:22',
      steps: [
        {
          id: 'ccb-board',
          title: 'CCB / CAB Formal Review',
          badge: 'BOARD APPROVAL',
          packetLabel: 'CCB / CAB GATE',
          metric: 'Cross-Team Quorum',
          detail:
            'Representatives from security, networking, systems, and business units convene as the Change Control Board (CCB) or Change Advisory Board (CAB) to verify risk analysis, sandbox results, backout plans, and resource conflicts before authorizing production rollout.',
          examHint: 'Know BOTH acronyms on SY0-701: CCB (Change Control Board) and CAB (Change Advisory Board).',
        },
        {
          id: 'ccb-notice',
          title: 'Proactive Downtime Communication',
          badge: 'CHANGE CALENDAR',
          packetLabel: 'EMAIL / PORTAL',
          metric: 'Zero Surprises',
          detail:
            'Once approved, teams publish maintenance schedules to a centralized Change Calendar and send proactive downtime notices via email so help desks, SOC analysts, and end users anticipate planned interruptions.',
          examHint: 'SOC teams check the Change Calendar to distinguish approved maintenance from attacks.',
        },
        {
          id: 'ccb-scope-lock',
          title: 'Strict Scope Restrictions',
          badge: 'NO EXTRA TWEAKS',
          packetLabel: 'APPROVED SCOPE ONLY',
          metric: 'Zero Scope Creep',
          detail:
            'Technicians are strictly bound to the approved ticket scope. Making unapproved "while we’re in there" tweaks (like sneaking in an extra BIOS update or extra firewall rule) destroys root-cause visibility and invalidates the tested backout plan.',
          examHint: 'NEVER make unauthorized "while I’m logged in" changes outside the approved ticket.',
        },
        {
          id: 'ccb-expansion',
          title: 'Formal Scope Expansion Policy',
          badge: 'ESCALATION RULE',
          packetLabel: 'RE-APPROVE DELTA',
          metric: 'Controlled Pivot',
          detail:
            'If an engineer discovers a genuine prerequisite during implementation, documented Scope Expansion Policies govern who can authorize expanding the ticket—or require halting and submitting a new CCB request.',
          examHint: 'Any necessary scope expansion must follow a documented approval rule—never ad-hoc.',
        },
      ],
      messerNotes: [
        {
          heading: 'CCB / CAB & Scope Rules (Messer 1.3)',
          bullets: [
            'Professor Messer uses Change Control Board (CCB) alongside CompTIA’s Change Advisory Board (CAB).',
            'Proactive downtime notices go out via email and a centralized Change Calendar.',
            'Strict Scope Restrictions forbid engineers from performing unapproved side tasks ("while we’re in there").',
            'Documented Scope Expansion Policies dictate exactly how urgent scope changes get approved.',
          ],
        },
      ],
      examTrap:
        'A classic exam distractor says an admin notices a second minor bug during an approved maintenance window and fixes it immediately to save time—WRONG! That violates Scope Restrictions.',
      quiz: {
        question:
          'During an approved maintenance window to update TLS certificates on a web server, an engineer notices an outdated SSH package and updates it immediately without a ticket. Which change management rule was violated?',
        options: [
          'Seasonal change freeze',
          'Scope restrictions',
          'Deny-list maintenance',
          'Application-level restart',
        ],
        correctIndex: 1,
        explanation:
          'Technicians must remain strictly inside the approved change scope. Making unapproved "while we’re in there" tweaks violates Scope Restrictions and can break backout plans.',
      },
    },
    {
      id: 'd1-3-sandbox-backup-backout',
      title: 'Sandbox Testing, Pre-Change Full Backup & Backout',
      subtitle: 'Validating BOTH the change AND the rollback before touching production',
      column: 'Stage 3 · Safety Net',
      color: 'orange',
      schemaType: 'flow',
      visualIcon: 'layers',
      isExamTrap: true,
      hotspotCoords: { x: 50, y: 55 },
      summary:
        'Before final production rollout, every change is validated in an isolated Sandbox mirror, protected by a mandatory Pre-Change Full Backup, and paired with a tested Backout Plan and Version Control so production can revert cleanly if anything fails.',
      videoTitle: 'Technical Change Management',
      videoUrl: 'https://www.youtube.com/watch?v=H9TYNjcpl-0',
      videoDuration: '10:54',
      steps: [
        {
          id: 'sbx-mirror',
          title: 'Sandbox Validation (Pre-Production)',
          badge: 'TEST FIRST',
          packetLabel: 'LAB MIRROR',
          metric: 'Before Final Go-Live',
          detail:
            'Apply the change in a realistic, isolated Sandbox environment mirroring production OS, libraries, and configs. Audit Fix: Sandbox testing completes BEFORE final production approval—and Allow/Deny lists are technical change examples, not a generic sandbox step.',
          examHint: 'Record sandbox test results as evidence for final CCB/CAB production sign-off.',
        },
        {
          id: 'sbx-backout-test',
          title: 'Test the Backout Plan in Sandbox',
          badge: 'TEST ROLLBACK TOO',
          packetLabel: 'PROVE REVERSION',
          metric: 'Even When Pass',
          detail:
            'Even when the change succeeds cleanly in the sandbox, engineers MUST still execute and verify the Backout Plan in the sandbox. Untested backout procedures frequently fail under production stress at 3:00 AM.',
          examHint: 'Always test the Backout Plan in the sandbox—even if the primary change passed!',
        },
        {
          id: 'sbx-full-backup',
          title: 'Mandatory Pre-Change Full Backup',
          badge: 'LAST RESORT NET',
          packetLabel: 'FULL SNAPSHOT',
          metric: 'Before Prod Touch',
          detail:
            'Always capture a verified Full Backup of production right before starting deployment. If BOTH the change AND the backout plan fail mid-flight, the pre-change full backup guarantees recovery to the last known good state.',
          examHint: 'Pre-change Full Backup saves you when the backout script itself fails.',
        },
        {
          id: 'sbx-vcs-revert',
          title: 'Version Control & Direct Prod Rollback',
          badge: 'LAST KNOWN GOOD',
          packetLabel: 'ROUTER / REG / CODE',
          metric: 'Instant Diff & Revert',
          detail:
            'Maintain Version Control across software source code, router/firewall configurations, and Windows Registry exports. Audit Fix: If deployment fails, the Backout Plan reverts Production directly to the last known good state rather than starting over at Step 1.',
          examHint: 'Version control applies to router configs and Windows Registry—not just app source code.',
        },
      ],
      messerNotes: [
        {
          heading: 'Safety Net Controls (Messer 1.3)',
          bullets: [
            'Sandbox testing validates the change before final production release.',
            'Test the Backout Plan inside the sandbox even when the change succeeds.',
            'Always perform a Full Backup immediately before modifying production (fallback if both change and backout fail).',
            'Version Control tracks application code, router/switch configs, and Windows Registry states for exact reversion.',
          ],
        },
      ],
      examTrap:
        'If a question asks what protects production when BOTH a deployment AND its backout plan fail, the answer is the mandatory Pre-Change Full Backup.',
      quiz: {
        question:
          'A database schema update succeeds cleanly during sandbox testing. Before submitting final test evidence to the CCB, what MUST the engineer still validate in the sandbox?',
        options: [
          'The organization’s seasonal retail change freeze dates',
          'Execution of the Backout Plan to verify clean reversion',
          'Deleting the pre-change full backup to reclaim storage',
          'Replacing the application Allow List with a Deny List',
        ],
        correctIndex: 1,
        explanation:
          'Professor Messer stresses that you must test your Backout Plan in the sandbox even when the change itself succeeds, ensuring rollback works reliably if production encounters unexpected issues.',
      },
    },
    {
      id: 'd1-3-windows-freezes-failover',
      title: 'Maintenance Windows, Change Freezes & 24/7 Failover',
      subtitle: 'Timing production deployments safely around business peaks and always-on SLAs',
      column: 'Stage 4 · Rollout',
      color: 'purple',
      schemaType: 'timeline',
      visualIcon: 'clock',
      isMissingFromBase: true,
      hotspotCoords: { x: 69, y: 49 },
      summary:
        'Production deployment follows approved Standard Operating Procedures (SOPs) inside scheduled Maintenance Windows, respects seasonal Change Freezes during peak revenue periods, and uses Primary/Secondary Failover when systems must stay live 24/7.',
      videoTitle: 'Change Management',
      videoUrl: 'https://www.youtube.com/watch?v=48wRbMdHFVI',
      videoDuration: '11:22',
      steps: [
        {
          id: 'win-maint',
          title: 'Scheduled Maintenance Windows',
          badge: 'OFF-PEAK SLOTS',
          packetLabel: 'SUN 02:00 UTC',
          metric: 'Minimal User Impact',
          detail:
            'Schedule disruptive production updates during pre-negotiated low-traffic Maintenance Windows (e.g., Sunday 02:00–05:00) so planned downtime affects the fewest possible users and allows time to execute a backout if needed.',
          examHint: 'Maintenance windows must include buffer time to run the backout plan if things fail.',
        },
        {
          id: 'win-freeze',
          title: 'Seasonal Change Freezes',
          badge: 'PEAK LOCKDOWN',
          packetLabel: 'NOV–JAN FREEZE',
          metric: 'Revenue Protection',
          detail:
            'During mission-critical business seasons—such as retail organizations from Thanksgiving through New Year’s or accounting firms during tax filing—management enforces a Change Freeze prohibiting all non-emergency production changes.',
          examHint: 'Retail Thanksgiving-to-New-Year’s lockdown is the textbook Change Freeze example.',
        },
        {
          id: 'win-failover',
          title: '24/7 Primary / Secondary Failover',
          badge: 'ZERO DOWNTIME',
          packetLabel: 'SHIFT -> PATCH -> BACK',
          metric: 'Always-On SLA',
          detail:
            'For 24/7/365 systems that cannot tolerate downtime: (1) Shift live users to the Secondary cluster, (2) Update and monitor the Primary system, (3) Verify health and fail users back to Primary, then update Secondary.',
          examHint: 'Primary/Secondary failover enables rolling production changes with near-zero user outage.',
        },
        {
          id: 'win-sop',
          title: 'SOP-Driven Production Execution',
          badge: 'RUNBOOK DISCIPLINE',
          packetLabel: 'STEP-BY-STEP SOP',
          metric: 'Repeatable Rollout',
          detail:
            'Engineers execute the production rollout strictly following the approved SOP/runbook, logging exact timestamps and telemetry at every milestone while staying within the authorized ticket scope.',
          examHint: 'Standard Operating Procedures keep deployments consistent and auditable across engineers.',
        },
      ],
      messerNotes: [
        {
          heading: 'Scheduling & Continuity Controls (Messer 1.3)',
          bullets: [
            'Maintenance Windows schedule planned downtime during lowest-impact hours.',
            'Change Freezes halt non-emergency changes during critical peak windows (e.g., retail holidays Thanksgiving–New Year’s).',
            '24/7 Failover Updates: Fail traffic to Secondary -> patch & monitor Primary -> switch users back.',
          ],
        },
      ],
      examTrap:
        'A Change Freeze blocks routine/planned changes during peak business periods, but organizations still maintain an accelerated Emergency Change procedure for active zero-day exploitation.',
      quiz: {
        question:
          'A global e-commerce retailer cannot take its checkout cluster offline at any hour of the day. How should engineers deploy an OS security kernel patch safely under change management?',
        options: [
          'Wait until Black Friday and patch all nodes simultaneously',
          'Shift live traffic to the Secondary cluster, patch and monitor Primary, then switch back',
          'Skip sandbox testing to reduce total deployment duration',
          'Disable version control so the kernel updates faster',
        ],
        correctIndex: 1,
        explanation:
          'For 24/7 operations, engineers fail traffic over to the Secondary environment, update and monitor the Primary environment, verify stability, and then shift traffic back.',
      },
    },
    {
      id: 'd1-3-restarts-allowlists-verify',
      title: '3 Restart Levels, Allow/Deny Lists & Owner Verification',
      subtitle: 'Minimizing blast radius on restarts, technical change types, and closing the loop',
      column: 'Stage 5 · Verify & Docs',
      color: 'amber',
      schemaType: 'stack',
      visualIcon: 'filecheck',
      isExamTrap: true,
      hotspotCoords: { x: 87, y: 49 },
      summary:
        'Technical changes—such as updating Allow/Deny lists or applying patches—often require selecting the least disruptive of 3 Restart Levels, followed by formal Owner/End-User Verification and updating network diagrams, SOPs, and audit logs.',
      videoTitle: 'Technical Change Management',
      videoUrl: 'https://www.youtube.com/watch?v=H9TYNjcpl-0',
      videoDuration: '10:54',
      steps: [
        {
          id: 'rst-levels',
          title: '3 Restart Levels (Least to Most Disruptive)',
          badge: 'APP / SVC / OS',
          packetLabel: '3 BLAST RADII',
          metric: 'Minimize Outage',
          detail:
            'SY0-701 defines 3 Restart Levels: (1) Application Restart (closes/reopens one app—lowest impact), (2) Service / Linux Daemon Restart (restarts a background service like `httpd`/`sshd` without rebooting the host), and (3) Full OS Reboot / Power Cycle (highest impact, required for kernel/firmware patches).',
          examHint: 'Always choose the smallest restart scope that activates the change (App < Service/Daemon < OS).',
        },
        {
          id: 'rst-lists',
          title: 'Allow Lists vs. Deny Lists (Technical Changes)',
          badge: 'DEFAULT-DENY VS ALLOW',
          packetLabel: 'ALLOW / DENY LIST',
          metric: 'Controlled Updates',
          detail:
            'Audit Fix: Allow Lists and Deny Lists are technical change examples governed by change control. Allow List = default-deny (explicitly approved apps/IPs run; everything else blocked—most secure). Deny List = default-allow (known bad items blocked, e.g., signature antivirus).',
          examHint: 'Allow List = Default-Deny; Deny List = Default-Allow (like traditional AV).',
        },
        {
          id: 'rst-owner-verify',
          title: 'Post-Change Owner & End-User Verification',
          badge: 'CONFIRM SUCCESS',
          packetLabel: 'OWNER SIGN-OFF',
          metric: 'Business Validated',
          detail:
            'Technical server uptime alone does not close a change ticket! The Application/Data Owner and representative end users must formally verify that core business workflows operate correctly after deployment.',
          examHint: 'Never mark a change complete until the Application/Data Owner confirms functionality.',
        },
        {
          id: 'rst-docs',
          title: 'Update Diagrams, SOPs & Audit Trails',
          badge: 'LIVING DOCS',
          packetLabel: 'DIAGRAMS + AUDIT',
          metric: 'Closure Complete',
          detail:
            'The final stage updates network topology diagrams, asset inventories, SOPs, policies, and permanent audit trails so future responders and auditors always work from accurate documentation.',
          examHint: 'Updating documentation and diagrams is the final mandatory step of every change lifecycle.',
        },
      ],
      messerNotes: [
        {
          heading: 'Technical Change Management Details (Messer 1.3)',
          bullets: [
            '3 Restart Levels: (1) Application restart, (2) Service / Linux daemon restart, (3) Full OS reboot / power cycle.',
            'Allow List = Default-Deny (only explicitly permitted items run); Deny List = Default-Allow (blocks known bad items like antivirus signatures).',
            'Post-Change Verification requires formal confirmation from the Application/Data Owner and end users.',
            'Final Documentation updates network diagrams, SOPs, policies, and audit trails.',
          ],
        },
      ],
      examTrap:
        'If a Linux web server only needs a modified TLS cipher configuration loaded, restart the web Service/Daemon—do NOT reboot the entire OS unnecessarily.',
      quiz: {
        question:
          'An administrator updates a firewall-attached Linux web server’s configuration file to disable TLS 1.1. Which restart action minimizes disruption while applying the updated service configuration?',
        options: [
          'Full physical server power cycle',
          'Full OS kernel reboot',
          'Service / Linux daemon restart',
          'Re-imaging the operating system from backup',
        ],
        correctIndex: 2,
        explanation:
          'Restarting only the specific Service (Linux daemon) reloads the updated configuration with far less disruption than a full OS reboot or hardware power cycle.',
      },
    },
  ],
};

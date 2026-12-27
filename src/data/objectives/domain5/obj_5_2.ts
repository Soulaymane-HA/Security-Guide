import { ObjectiveModule } from '../../types';

export const OBJ_5_2: ObjectiveModule = {
  code: '5.2',
  domainNumber: 5,
  domainTitle: 'SECURITY PROGRAM MANAGEMENT & OVERSIGHT',
  domainWeight: '20%',
  title: 'OBJECTIVE 5.2: RISK MANAGEMENT',
  subtitle: '5 Assessment Types, Quantitative Math, Qualitative Matrix, Responses & BIA',
  baseImagePath: '/images/5.2-Risk-Management.jpg',
  examFocus:
    'Master all 5 Risk Assessment cadences (One-Time, Ongoing, Ad Hoc, Scheduled, Mandate-Driven), quantitative formulas (SLE = AV × EF, ALE = SLE × ARO), the 5×5 qualitative matrix (Likelihood top = Very High/Almost Certain; Impact priority: Life > Property > Safety > Financial), Risk Register + KRIs, 4 Risk Responses + Exemption vs. Exception, and BIA metrics (RPO, RTO, MTTR, MTBF = Total Uptime ÷ Breakdowns).',
  auditCorrections: [
    {
      id: '5.2-c1',
      severity: 'critical',
      title: 'Matrix Y-Axis Bug Fixed: Top Likelihood Row Is "Very High / Almost Certain" (NOT "Critical")',
      detail:
        'The base infographic mislabeled the top Likelihood row as "Critical". Critical describes Impact severity; Likelihood uses probability frequency labels from Rare / Very Low up to Very High / Almost Certain.',
    },
    {
      id: '5.2-c2',
      severity: 'missing',
      title: 'Entire Video Added: Business Impact Analysis (BIA — RTO, RPO, MTTR, MTBF)',
      detail:
        'The base infographic omitted the entire Prof Messer BIA video. Added interactive BIA Timeline visualizing RPO (looking back to last good data), RTO (looking forward to restored service), MTTR (full repair loop + 2-hr spare SLA), and MTBF (Total Uptime ÷ Breakdowns).',
    },
    {
      id: '5.2-c3',
      severity: 'missing',
      title: 'Entire Video Added: 5 Risk Assessment Types & Cadences',
      detail:
        'Added One-Time (M&A / new tech), Ongoing (embedded in Change Control), Ad Hoc ("for this" temporary task force), Scheduled/Periodic (3/6/12 months), and Mandate-Driven (e.g., annual PCI DSS).',
    },
    {
      id: '5.2-c4',
      severity: 'missing',
      title: 'Added Policy Exemption vs. Exception, KRI/Threshold Columns & Impact Priorities',
      detail:
        'Clarified that Risk Acceptance often relies on formal Policy Exemptions (cannot comply at all, e.g., air-gapped factory PC) or Exceptions (temporary conditional delay), added Risk Register KRI + Threshold columns, Appetite Postures (Conservative/Neutral/Expansionary), and Impact order (Life > Property > Safety > Financial).',
    },
  ],
  concepts: [
    {
      id: '5-2-assessment-types',
      title: '5 Risk Assessment Types & Cadences',
      subtitle: 'One-Time · Ongoing · Ad Hoc · Scheduled/Periodic · Mandate-Driven',
      column: 'assessments',
      color: 'blue',
      schemaType: 'timeline',
      visualIcon: 'radar',
      isMissingFromBase: true,
      hotspotCoords: { x: 18, y: 28 },
      summary:
        'Organizations do not evaluate risk with a single static checklist. SY0-701 tests five distinct assessment triggers—ranging from discrete M&A reviews and change-control gates to temporary "ad hoc" committees and mandatory PCI DSS annual cycles.',
      videoTitle: 'Risk Management',
      videoUrl: 'https://www.youtube.com/watch?v=cLhUMoQS1a8',
      videoDuration: '3:30',
      steps: [
        {
          id: '5-2-at-0',
          title: 'One-Time Risk Assessment (Project-Scoped)',
          badge: 'SINGLE EVENT',
          packetLabel: 'M&A · New Hardware',
          metric: 'Runs Once',
          detail:
            'Performed once for a specific, bounded business initiative—such as evaluating security liabilities before acquiring another company (M&A) or assessing a brand-new software/hardware rollout.',
          examHint: 'Keywords: merger, acquisition, new system deployment → One-Time assessment.',
        },
        {
          id: '5-2-at-1',
          title: 'Ongoing Risk Assessment (Change Control)',
          badge: 'CONTINUOUS GATE',
          packetLabel: 'Every CCB Ticket',
          metric: 'Always Active',
          detail:
            'Continuously embedded directly into daily operations—most commonly inside the Change Control process, where every proposed firewall, server, or app modification requires a mandatory risk check before approval.',
          examHint: 'If a scenario describes continuous risk checks on every change ticket, pick Ongoing.',
        },
        {
          id: '5-2-at-2',
          title: 'Ad Hoc Risk Assessment ("For This" Task Force)',
          badge: 'NARROW & TEMPORARY',
          packetLabel: 'CEO Alert → Disband',
          metric: 'Single Threat Focus',
          detail:
            'Latin for "for this purpose only." Example from Prof Messer: a CEO hears about a novel attack hitting competitors at a conference, spins up a temporary committee to evaluate exposure to that one threat, reviews the report, and immediately disbands the group.',
          examHint: 'Ad Hoc = narrow, reactive, one-purpose investigation whose committee disbands afterward.',
        },
        {
          id: '5-2-at-3',
          title: 'Scheduled/Periodic vs. Mandate-Driven',
          badge: 'CALENDAR vs. COMPLIANCE',
          packetLabel: '3/6/12 Mo vs. PCI DSS',
          metric: 'Recurring Cadence',
          detail:
            'Scheduled/Periodic assessments follow an internal recurring calendar (e.g., quarterly, semi-annually, or annually) run by internal teams. Mandate-Driven assessments are compelled by external regulations or industry standards—such as an annual PCI DSS assessment for merchants storing credit card numbers.',
          examHint: 'Internal calendar = Scheduled/Periodic; external standard/law (PCI DSS) = Mandate-Driven.',
        },
      ],
      messerNotes: [
        {
          heading: 'The 5 Risk Assessment Triggers (Prof Messer 5.2)',
          bullets: [
            'One-Time: Tied to a single project (company acquisition, deploying brand-new hardware/software).',
            'Ongoing: Continuously repeating process built straight into Change Control for every change request.',
            'Ad Hoc ("for this"): Temporary narrow-scope task force created for a specific emerging threat, then disbanded.',
            'Scheduled / Periodic: Internal recurring timetable (every 3, 6, or 12 months) maintaining live documentation.',
            'Mandate-Driven: Required by an external standard or regulation (e.g., annual PCI DSS credit-card assessment).',
          ],
        },
      ],
      examTrap:
        'Don’t confuse One-Time with Ad Hoc! One-Time is planned around a known project (M&A, new equipment); Ad Hoc is a reactive, narrow-scope "for this purpose" committee formed for a sudden specific threat and then disbanded.',
      quiz: {
        question:
          'After attending an executive summit, a CEO learns of a newly disclosed zero-day targeting companies in her sector and convenes a temporary task force solely to evaluate exposure to that attack before disbanding the group. Which risk assessment type is this?',
        options: [
          'Ongoing risk assessment',
          'Ad hoc risk assessment',
          'Mandate-driven risk assessment',
          'Periodic risk assessment',
        ],
        correctIndex: 1,
        explanation:
          'An ad hoc ("for this") risk assessment has a narrow, single-purpose scope triggered by a specific concern, produces targeted findings, and disbands once complete.',
      },
    },
    {
      id: '5-2-quantitative-math',
      title: 'Quantitative Risk Math (SLE & ALE)',
      subtitle: 'AV × EF = SLE · SLE × ARO = ALE (Financial Risk Equations)',
      column: 'quantitative',
      color: 'teal',
      schemaType: 'flow',
      visualIcon: 'cpu',
      hotspotCoords: { x: 50, y: 52 },
      summary:
        'Quantitative risk analysis translates security exposure into concrete dollar figures so leadership can compare annual expected losses (ALE) against the annual cost of security controls.',
      videoTitle: 'Risk Analysis',
      videoUrl: 'https://www.youtube.com/watch?v=Ykx7t54y-oo',
      videoDuration: '9:13',
      steps: [
        {
          id: '5-2-qm-0',
          title: 'Asset Value (AV) & Exposure Factor (EF)',
          badge: 'CORE INPUTS',
          packetLabel: 'AV ($) × EF (%)',
          metric: 'EF Range: 0.0 – 1.0',
          detail:
            'Asset Value (AV) measures total organizational worth—not just hardware sticker price, but also lost sales, regulatory fines, and sensitive data stored on the asset. Exposure Factor (EF) is the percentage of asset value destroyed by one incident (0.25 = 25% loss; 1.0 = 100% total loss).',
          examHint: 'AV includes data value, fines, and lost revenue—not merely laptop replacement cost.',
        },
        {
          id: '5-2-qm-1',
          title: 'Single Loss Expectancy (SLE = AV × EF)',
          badge: 'PER-INCIDENT COST',
          packetLabel: '$1,000 × 1.0 = $1,000',
          metric: 'SLE = AV × EF',
          detail:
            'The expected monetary loss from a single occurrence of a threat. Prof Messer example: a stolen corporate laptop with AV = $1,000 and EF = 1.0 (entire laptop gone) produces SLE = $1,000 × 1.0 = $1,000.',
          examHint: 'Memorize: SLE = AV × EF (always convert EF percentage like 25% to 0.25).',
        },
        {
          id: '5-2-qm-2',
          title: 'Annualized Rate of Occurrence (ARO)',
          badge: 'YEARLY FREQUENCY',
          packetLabel: 'Events / Year',
          metric: 'ARO = 7 / yr',
          detail:
            'How many times a specific risk event is expected to happen in one year. Geographic context matters: hurricane ARO is far lower in Montana (e.g., 0.01) than in coastal Florida. If 7 laptops are stolen per year, ARO = 7.',
          examHint: 'Once every 10 years = ARO of 0.1; seven times a year = ARO of 7.',
        },
        {
          id: '5-2-qm-3',
          title: 'Annualized Loss Expectancy (ALE = SLE × ARO)',
          badge: 'YEARLY LOSS BUDGET',
          packetLabel: '$1,000 × 7 = $7,000/yr',
          metric: 'ALE = SLE × ARO',
          detail:
            'Total expected annual financial loss: ALE = SLE × ARO. With SLE = $1,000 and ARO = 7 stolen laptops/year, ALE = $7,000/year. Quantitative math is always paired with qualitative analysis because dollar equations alone can understate non-monetary harm (e.g., stolen sensitive data).',
          examHint: 'Cost-benefit rule: don’t spend $15,000/year on a control to stop a $7,000/year ALE.',
        },
      ],
      messerNotes: [
        {
          heading: 'Quantitative Equations & Messer Laptop Example',
          bullets: [
            'SLE = AV × EF  |  ALE = SLE × ARO.',
            'Laptop example: AV = $1,000, EF = 1.0 (100% stolen) → SLE = $1,000; ARO = 7/year → ALE = $7,000/year.',
            'AV encompasses more than hardware replacement: include lost sales, regulatory fines, and sensitive data exposure.',
            'Always pair Quantitative with Qualitative analysis—a $1,000 laptop may hold millions in sensitive customer data.',
          ],
        },
      ],
      examTrap:
        'Watch fractional AROs and percentage EFs! If a flood happens once every 5 years, ARO = 0.2 (not 5). And if EF = 40%, multiply by 0.40, not 40.',
      quiz: {
        question:
          'A company owns a $200,000 server room. A localized fire causes an Exposure Factor (EF) of 30% and is statistically expected to occur once every 10 years (ARO = 0.1). What are the SLE and ALE?',
        options: [
          'SLE = $60,000; ALE = $6,000',
          'SLE = $20,000; ALE = $60,000',
          'SLE = $60,000; ALE = $600,000',
          'SLE = $200,000; ALE = $20,000',
        ],
        correctIndex: 0,
        explanation:
          'SLE = AV × EF = $200,000 × 0.30 = $60,000. Then ALE = SLE × ARO = $60,000 × 0.1 = $6,000 expected annual loss.',
      },
    },
    {
      id: '5-2-qualitative-register',
      title: 'Qualitative Matrix, Appetite & Risk Register',
      subtitle: '5×5 Matrix (Likelihood Top = Very High!) · Impact Priorities · KRIs & Postures',
      column: 'qualitative',
      color: 'purple',
      schemaType: 'compare',
      visualIcon: 'clipboard',
      isExamTrap: true,
      hotspotCoords: { x: 18, y: 60 },
      summary:
        'Qualitative risk analysis scores threats using non-numeric categories (Low/Med/High/Very High) across Likelihood and Impact, prioritizes human Life above all else, defines organizational Appetite vs. Tolerance, and tracks live KRIs inside the Risk Register.',
      videoTitle: 'Risk Analysis',
      videoUrl: 'https://www.youtube.com/watch?v=Ykx7t54y-oo',
      videoDuration: '9:13',
      steps: [
        {
          id: '5-2-qr-0',
          title: '5×5 Matrix & 4 Impact Priorities (Life First!)',
          badge: 'LIKELIHOOD ≠ CRITICAL',
          packetLabel: 'Life > Property > Safety > $',
          metric: 'Top Row: Very High',
          detail:
            'Qualitative matrices cross Likelihood (qualitative: Rare → Very High / Almost Certain—NEVER "Critical"!) with Impact (Very Low → Critical), whereas Risk Probability is a quantitative statistic. The 4 impact priorities put LIFE first (people cannot be replaced), followed by Property, Safety, and Financial impact.',
          examHint: 'Impact priority #1 is ALWAYS human LIFE; Likelihood is qualitative vs. Probability is quantitative.',
        },
        {
          id: '5-2-qr-1',
          title: 'Inherent Risk vs. Residual Risk',
          badge: 'BEFORE vs. AFTER CONTROLS',
          packetLabel: 'Inherent − Controls = Residual',
          metric: 'Never Zero Risk',
          detail:
            'Inherent Risk is the raw exposure before any security controls are deployed. After implementing firewalls, patching, or MFA, the remaining exposure is Residual Risk—which leadership must verify sits within acceptable thresholds.',
          examHint: 'Inherent Risk = pre-controls; Residual Risk = what remains AFTER controls are applied.',
        },
        {
          id: '5-2-qr-2',
          title: 'Appetite vs. Tolerance & 3 Postures',
          badge: 'HIGHWAY SPEED ANALOGY',
          packetLabel: 'Conservative · Neutral · Expansionary',
          metric: 'Strategic vs. Operational',
          detail:
            'Risk Appetite is the strategic amount of risk accepted without action (e.g., 55 mph highway speed limit), classified under 3 postures: Conservative, Neutral, or Expansionary. Risk Tolerance is operational variance around that target (e.g., police ticketing buffer or slowing down in heavy rain).',
          examHint: 'Appetite = broad strategic threshold (55 mph); Tolerance = operational variance allowed.',
        },
        {
          id: '5-2-qr-3',
          title: 'Risk Register, KRIs & Executive Reporting',
          badge: 'LIVE TRACKING LEDGER',
          packetLabel: 'Owner · KRI · Threshold',
          metric: 'Critical & Emerging Risks',
          detail:
            'The Risk Register is a living log documenting Risk ID, Description, Owner, Status, Response, Key Risk Indicator (KRI) early warning signals, and Risk Threshold limits. Consolidated Risk Reporting surfaces critical and emerging risks to executives for budget and purchase decisions.',
          examHint: 'KRIs warn leadership BEFORE a risk crosses its Risk Threshold; Risk Reporting focuses on critical & emerging risks.',
        },
      ],
      messerNotes: [
        {
          heading: 'Qualitative Scoring & Impact Categories',
          bullets: [
            'Messer Traffic-Light Examples: Legacy Windows clients (Med impact, High ARO → High risk); Untrained staff (Very Low impact, Med ARO → Med risk); No AV devices (Med impact, Large ARO → Very High risk).',
            'Likelihood = qualitative label (Rare, Possible, Almost Certain); Risk Probability = quantitative statistical measurement.',
            '4 Impact Categories: Life (always #1 priority—assets can be replaced, people cannot), Property, Safety, Financial.',
          ],
        },
        {
          heading: 'Appetite Postures, Register & Reporting',
          bullets: [
            'Risk Appetite Postures: Conservative (risk-averse), Neutral (balanced), Expansionary (willing to accept higher risk for growth).',
            'Risk Register tracks Owner, Status, Response, KRI (Key Risk Indicator), and Risk Threshold.',
            'Executive Risk Reporting consolidates dozens/hundreds of risks, highlighting critical and emerging risks.',
          ],
        },
      ],
      examTrap:
        'AUDIT FIX: Never label Likelihood as "Critical"! Likelihood runs from Rare / Very Low to Very High / Almost Certain; Critical belongs strictly to Impact severity. And remember: Life ALWAYS outranks Financial impact.',
      quiz: {
        question:
          'A startup adopts an aggressive cloud-first strategy, intentionally taking on higher technical risk to beat competitors to market. Which Risk Appetite Posture best describes this organization?',
        options: [
          'Conservative',
          'Neutral',
          'Expansionary',
          'Residual',
        ],
        correctIndex: 2,
        explanation:
          'An Expansionary risk appetite posture accepts higher levels of risk in pursuit of rapid growth or strategic advantage, whereas Conservative minimizes risk and Neutral balances both.',
      },
    },
    {
      id: '5-2-risk-responses',
      title: '4 Risk Responses + Exemption vs. Exception',
      subtitle: 'Avoid · Mitigate · Transfer · Accept + Policy Exemption vs. Temporary Exception',
      column: 'responses',
      color: 'orange',
      schemaType: 'compare',
      visualIcon: 'shield',
      isExamTrap: true,
      hotspotCoords: { x: 82, y: 48 },
      summary:
        'Once analyzed, every risk receives one of four treatments—Avoid, Mitigate, Transfer, or Accept. On SY0-701, Risk Acceptance is frequently paired with compensating controls and formal Policy Exemptions or Policy Exceptions.',
      videoTitle: 'Risk Management Strategies',
      videoUrl: 'https://www.youtube.com/watch?v=pmyuWY7Pbag',
      videoDuration: '3:12',
      steps: [
        {
          id: '5-2-rr-0',
          title: 'Avoid vs. Mitigate (Eliminate vs. Reduce)',
          badge: 'PROACTIVE ACTION',
          packetLabel: 'Stop Activity vs. NGFW',
          metric: 'Zero vs. Lower Risk',
          detail:
            'Risk Avoidance completely removes the source of risk so zero ongoing management is required (e.g., discontinuing a vulnerable legacy service). Risk Mitigation implements technical or administrative controls—such as deploying a Next-Generation Firewall (NGFW)—to lower likelihood or impact.',
          examHint: 'Avoid = stop/remove the risky activity completely; Mitigate = add controls to reduce exposure.',
        },
        {
          id: '5-2-rr-1',
          title: 'Transfer vs. Accept (Shift vs. Retain)',
          badge: 'INSURE vs. ACKNOWLEDGE',
          packetLabel: 'Cyber Insurance vs. Accept',
          metric: 'Accept = Most Common',
          detail:
            'Risk Transference shifts financial or operational risk to a third party—most classically by purchasing Cybersecurity Insurance. Risk Acceptance knowingly retains the risk (often the most common business choice when mitigation exceeds ALE), ideally documented with compensating controls.',
          examHint: 'Remember: cyber insurance transfers FINANCIAL loss, never your legal/reputational accountability!',
        },
        {
          id: '5-2-rr-2',
          title: 'Policy Exemption (Cannot Comply At All)',
          badge: 'STRUCTURAL WAIVER',
          packetLabel: 'Air-Gapped Factory PC',
          metric: 'Permanent Scope',
          detail:
            'Granted when a system fundamentally CANNOT follow an existing policy. Prof Messer example: factory manufacturing equipment runs Windows, but the machinery vendor prohibits OS patching—management grants an Exemption provided the PC stays air-gapped off the corporate network.',
          examHint: 'Exemption = system CANNOT comply at all (e.g., unsupported legacy factory controller isolated off-network).',
        },
        {
          id: '5-2-rr-3',
          title: 'Policy Exception (Temporary / Conditional Delay)',
          badge: 'TEMPORARY RELAXATION',
          packetLabel: 'Patch SLA Delay',
          metric: 'Time-Bound',
          detail:
            'Granted to temporarily or conditionally relax a policy rule during a conflict. Prof Messer example: policy mandates patching within 3 days, but testing shows this month’s patch crashes a mission-critical app—an Exception delays the 3-day SLA until the software vendor issues a compatible fix.',
          examHint: 'Exception = temporary/conditional relaxation until a normal conflict is resolved.',
        },
      ],
      messerNotes: [
        {
          heading: 'Prof Messer Exemption vs. Exception Examples',
          bullets: [
            'Exemption (Cannot comply at all): Factory floor Windows PC whose vendor forbids OS patches → exempted from monthly patch policy if kept off the network.',
            'Exception (Temporary relaxation): Monthly OS patch breaks critical app during QA → temporary exception granted past the 3-day patch SLA until app is updated.',
            'Risk Transference example: Cybersecurity insurance. Risk Mitigation example: Investing in a Next-Generation Firewall.',
            'Risk Acceptance is typically the most common strategy and often pairs with documented exemptions/exceptions + compensating controls.',
          ],
        },
      ],
      examTrap:
        'Don’t mix up Policy Exemption vs. Policy Exception! Exemption = permanently unable to follow policy (air-gapped factory Windows machine). Exception = temporary/conditional relaxation (delaying a 3-day patch SLA due to app crash).',
      quiz: {
        question:
          'Company policy mandates applying OS patches within 72 hours of release. During staging, IT discovers this month’s Windows update crashes a vital billing application, so leadership authorizes a 14-day delay until the app vendor releases a fix. What has leadership granted?',
        options: [
          'A Policy Exemption',
          'A Policy Exception',
          'Risk Avoidance',
          'Risk Transference',
        ],
        correctIndex: 1,
        explanation:
          'Because the system normally complies with patching and only needs a temporary, conditional relaxation while the vendor resolves the app conflict, this is a Policy Exception (not a permanent Exemption).',
      },
    },
    {
      id: '5-2-bia-metrics',
      title: 'Business Impact Analysis (BIA: RTO, RPO, MTTR, MTBF)',
      subtitle: 'RPO ← Failure → RTO / MTTR Timeline + MTBF Reliability Math',
      column: 'bia',
      color: 'amber',
      schemaType: 'timeline',
      visualIcon: 'clock',
      isMissingFromBase: true,
      hotspotCoords: { x: 82, y: 74 },
      summary:
        'A Business Impact Analysis (BIA) quantifies outage tolerance across four core metrics: how much data loss you can survive looking backward (RPO), how fast systems must recover looking forward (RTO), average repair cycle time (MTTR), and hardware reliability between breakdowns (MTBF).',
      videoTitle: 'Business Impact Analysis',
      videoUrl: 'https://www.youtube.com/watch?v=myI-v3mj7Kc',
      videoDuration: '2:55',
      steps: [
        {
          id: '5-2-bia-0',
          title: 'RPO (Recovery Point Objective — Looking BACK)',
          badge: 'DATA LOSS THRESHOLD',
          packetLabel: '← Last Good Backup',
          metric: 'Backup Frequency Driver',
          detail:
            'The point in time (or minimum data threshold) to which data must be restored before the business considers itself operational. Prof Messer example: if customers require at least the last 12 months of records restored into the database before reopening, that 12-month point is the RPO.',
          examHint: 'RPO looks BACKWARD from the outage to measure maximum tolerable DATA loss.',
        },
        {
          id: '5-2-bia-1',
          title: 'RTO (Recovery Time Objective — Looking FORWARD)',
          badge: 'MAX DOWNTIME TARGET',
          packetLabel: 'Failure → Service Live →',
          metric: 'Downtime Ceiling',
          detail:
            'The maximum acceptable time frame to restore full operations after an outage—one of the top numbers executives ask for. Prof Messer example: if the business isn’t operational until BOTH the database server AND web server are running, total time to restore both equals the RTO.',
          examHint: 'RTO looks FORWARD from the failure to measure maximum acceptable TIME to restore operations.',
        },
        {
          id: '5-2-bia-2',
          title: 'MTTR (Mean Time to Repair — Full Fix Cycle)',
          badge: 'DIAGNOSE → CONFIGURE',
          packetLabel: '2-Hr Spare SLA Lowers MTTR',
          metric: 'Avg Repair Duration',
          detail:
            'The average total duration to resolve a hardware/system failure—covering (1) diagnosing the issue, (2) obtaining replacement hardware, (3) physically installing it, and (4) configuring it back online. Lower MTTR by stocking on-site spares or contracting a 2-hour replacement SLA.',
          examHint: 'MTTR includes diagnose + procure + install + configure; on-site spares or 2-hr SLAs shrink MTTR.',
        },
        {
          id: '5-2-bia-3',
          title: 'MTBF (Mean Time Between Failures — Reliability)',
          badge: 'UPTIME ÷ BREAKDOWNS',
          packetLabel: 'Total Uptime ÷ Failures',
          metric: 'Reliability Predictor',
          detail:
            'Estimated operating time a device will run before suffering another failure—supplied by manufacturers on new network gear or computed historically as MTBF = Total Uptime ÷ Number of Breakdowns. Higher MTBF means more reliable hardware.',
          examHint: 'MTBF = Total Uptime ÷ Breakdowns. Higher MTBF is BETTER; lower MTTR is BETTER!',
        },
      ],
      messerNotes: [
        {
          heading: 'BIA Timeline & Formulas (Prof Messer 5.2)',
          bullets: [
            'RPO (Recovery Point Objective): Looking BACK—minimum data threshold/point required to be operational (e.g., last 12 months of customer data restored).',
            'RTO (Recovery Time Objective): Looking FORWARD—total acceptable time to bring ALL dependent services (DB + Web server) back online.',
            'MTTR (Mean Time to Repair): Average time to diagnose + obtain parts + install + configure; reduce via on-site cold/warm spares or a 2-hour vendor delivery SLA.',
            'MTBF (Mean Time Between Failures): Total Uptime ÷ Total Breakdowns (manufacturer prediction or historical performance).',
          ],
        },
      ],
      examTrap:
        'Memory anchor: RPO = Point of DATA (looks backward to backups); RTO = Time to OPS (looks forward to recovery). For equipment metrics, you want HIGH MTBF (runs longer) and LOW MTTR (fixes faster)!',
      quiz: {
        question:
          'A core network switch ran for a total of 20,000 operational hours over three years and experienced 4 hardware failures. What is its historical MTBF, and how can IT best reduce its MTTR?',
        options: [
          'MTBF = 5,000 hours; stock an on-site spare switch or sign a 2-hour replacement SLA',
          'MTBF = 80,000 hours; increase backup frequency to every 15 minutes',
          'MTBF = 5,000 hours; switch from Waterfall to Agile software updates',
          'MTBF = 4,000 hours; purchase a cybersecurity insurance policy',
        ],
        correctIndex: 0,
        explanation:
          'MTBF = Total Uptime ÷ Breakdowns = 20,000 ÷ 4 = 5,000 hours. Keeping an on-site spare or contracting a 2-hour vendor replacement SLA cuts equipment procurement time, directly lowering MTTR.',
      },
    },
  ],
};

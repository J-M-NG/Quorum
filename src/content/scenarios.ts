import type { ScenarioConfig } from '../engine/types';

export const SCENARIOS: ScenarioConfig[] = [
  {
    id: 'corp-cloud-truce',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'prisoners-dilemma',
    title: 'The Cloud Pricing Truce',
    framing:
      'Two hyperscale infrastructure providers compete for multi-year enterprise workloads as data-centre capital expenditure climbs. Holding published rack rates preserves margins across both operators, whereas selective discounting wins immediate migrations at the risk of triggering an industry-wide price war.',
    playerRole: 'Chief Commercial Officer, Northbridge Cloud',
    counterpartyName: 'Vanguard Compute Systems',
    counterpartyPublicBrief:
      'Listed enterprise cloud challenger carrying significant infrastructure debt, a newly appointed commercial leadership team, and heavy exposure to regulated financial workloads.',
    playerPrincipalLabel: 'Activist Shareholder Coalition',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Vanguard Debt Syndicate & Board',
    actionCopy: {
      cooperate: {
        label: 'Hold List Pricing',
        shortLabel: 'Hold',
        description:
          'Maintain published enterprise rack rates and decline bespoke renewal rebates.',
      },
      defect: {
        label: 'Undercut on Renewals',
        shortLabel: 'Undercut',
        description:
          'Offer quiet multi-year bundle discounts to capture rival workloads immediately.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Vanguard Compute quarterly margin commentary, debt covenants, and deferred revenue disclosures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Sound out enterprise procurement brokers on Vanguard discounting behaviour and sales quota pressure.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Assess competition authority scrutiny around parallel cloud pricing and bundling remedies.',
      },
    },
  },
  {
    id: 'policy-grid-compact',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'stag-hunt',
    title: 'The Cross-Border Grid Compact',
    framing:
      'Two neighbouring energy ministries must decide whether to co-fund a high-voltage interconnector and shared reserve compact or divert capital to smaller domestic peaker plants. Joint interconnection yields far greater system resilience and lower wholesale volatility, while unilateral commitment leaves a ministry exposed if its neighbour pulls back.',
    playerRole: 'Permanent Secretary for Energy Security',
    counterpartyName: 'Danube Federal Energy Authority',
    counterpartyPublicBrief:
      'Neighbouring grid authority managing heavy industrial baseload demand, ageing thermal capacity, and strict parliamentary scrutiny over cross-border import reliance.',
    playerPrincipalLabel: 'Cabinet Treasury & Grid Regulator',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Danube Parliamentary Energy Committee',
    actionCopy: {
      'hunt-stag': {
        label: 'Commit to Joint Interconnector',
        shortLabel: 'Joint Grid',
        description:
          'Allocate capital and reserve guarantees to the shared cross-border transmission compact.',
      },
      'hunt-hare': {
        label: 'Build Domestic Peakers',
        shortLabel: 'Domestic',
        description:
          'Retain national capacity funding inside domestic gas and storage peaker assets.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine Danube public budget appropriations, reserve margin audits, and grid bottleneck reports.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Consult transmission equipment suppliers and industrial off-takers on Danube procurement timelines.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Gauge regional energy council posture on cross-border dispatch rules and state-aid waivers.',
      },
    },
  },
  {
    id: 'frontier-safety-pool',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'public-goods',
    title: 'The Shared Evaluation Compute Pool',
    framing:
      'Leading frontier model laboratories are deciding how much scarce cluster capacity to commit to an independent pre-deployment safety and reliability benchmark consortium. Shared evaluation lowers systemic incident risk across the sector, whereas withholding compute leaves more clusters free for proprietary training runs.',
    playerRole: 'VP of Strategic Compute, Meridian Labs',
    counterpartyName: 'Helios Frontier Research',
    counterpartyPublicBrief:
      'Well-capitalised model developer racing toward an upcoming enterprise release while negotiating long-term sovereign and cloud compute leases.',
    playerPrincipalLabel: 'Growth Venture Syndicate',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Helios Board Safety & Audit Committee',
    actionCopy: {
      'contribute-full': {
        label: 'Fund Full Benchmark Slice',
        shortLabel: 'Full Pool',
        description:
          'Commit the full pledged cluster allocation and red-team engineering hours to the shared pool.',
      },
      'contribute-half': {
        label: 'Contribute Half Allocation',
        shortLabel: 'Half Pool',
        description:
          'Provide baseline verification compute while keeping primary training clusters dedicated internally.',
      },
      'free-ride': {
        label: 'Withhold Compute',
        shortLabel: 'Withhold',
        description:
          'Rely on public consortium outputs while redirecting available clusters to proprietary releases.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Inspect Helios cluster lease disclosures, capital expenditure commitments, and foundation charter terms.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Check semiconductor supply partners and benchmark maintainers on Helios active compute reservations.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review national safety institute expectations around mandatory pre-release evaluation thresholds.',
      },
    },
  },
];

export function getScenarioById(id: string): ScenarioConfig | undefined {
  return SCENARIOS.find((scenario) => scenario.id === id);
}

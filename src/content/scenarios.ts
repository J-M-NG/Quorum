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
    id: 'corp-payments-rails',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'stag-hunt',
    title: 'The Instant Settlement Standard',
    framing:
      'Two major retail banking groups must decide whether to co-fund a shared real-time clearing rail with common messaging standards or stay on separate proprietary batch networks. Joint migration cuts settlement latency and fraud across the entire system, whereas unilateral investment risks stranded integration costs if the peer bank sticks with legacy rails.',
    playerRole: 'Head of Clearing Infrastructure, Albion Retail Bank',
    counterpartyName: 'Thames Commercial Banking Group',
    counterpartyPublicBrief:
      'Established clearing bank holding deep corporate treasury balances, legacy core-ledger technical debt, and active board scrutiny over IT transformation spending.',
    playerPrincipalLabel: 'Prudential Risk & Operations Committee',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Thames Executive Audit & Capital Board',
    actionCopy: {
      'hunt-stag': {
        label: 'Co-Fund Shared Instant Rail',
        shortLabel: 'Shared Rail',
        description:
          'Commit core engineering teams and liquidity guarantees to the joint real-time clearing network.',
      },
      'hunt-hare': {
        label: 'Keep Proprietary Batch Rails',
        shortLabel: 'Legacy Rails',
        description:
          'Retain existing bilateral clearing pipes and defer multi-bank settlement migration.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Thames capitalised software amortisation notes, operational resilience disclosures, and clearing volume trends.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Consult core-banking vendors and corporate treasurers on Thames readiness for real-time ISO messaging cutovers.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Gauge payment systems regulator expectations on settlement finality timelines and interbank interoperability rules.',
      },
    },
  },
  {
    id: 'corp-cyber-threat-pool',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'public-goods',
    title: 'The Sector Threat Intelligence Exchange',
    framing:
      'Leading commercial insurers and financial market operators are deciding how openly to share live intrusion telemetry inside a sector-wide cyber defence consortium. Full contribution hardens collective resilience against coordinated ransomware campaigns, whereas withholding raw logs shields client reputation while letting peers carry the investigative load.',
    playerRole: 'Chief Information Security Officer, Sterling Mutual',
    counterpartyName: 'Caledonian Financial Services',
    counterpartyPublicBrief:
      'Multi-line insurer and asset servicer expanding rapidly across digital distribution, recently reorganised following a disruptive platform outage.',
    playerPrincipalLabel: 'Group Audit & Operational Resilience Committee',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Caledonian Commercial Risk Board',
    actionCopy: {
      'contribute-full': {
        label: 'Share Live Telemetry & Analysts',
        shortLabel: 'Full Share',
        description:
          'Stream anonymised intrusion indicators and second dedicated threat hunters to the shared sector exchange.',
      },
      'contribute-half': {
        label: 'Submit Delayed Incident Digests',
        shortLabel: 'Half Share',
        description:
          'Provide periodic post-incident summaries while retaining live logs and senior incident responders internally.',
      },
      'free-ride': {
        label: 'Consume Consortium Feeds Only',
        shortLabel: 'Free-Ride',
        description:
          'Ingest peer threat signatures without disclosing internal breaches or funding joint analysis.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine Caledonian cyber-resilience risk factors, incident materiality statements, and technology staffing disclosures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Sound out incident-response retainers and consortium coordinators on Caledonian contribution regularity.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Check financial supervisory guidance on mandatory cyber-incident reporting and third-party operational testing.',
      },
    },
  },
  {
    id: 'corp-pharma-licensing',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'ultimatum',
    title: 'The Phase III Licensing Split',
    framing:
      'A clinical-stage oncology biotech and a global pharmaceutical partner are dividing milestone royalties and co-promotion rights ahead of pivotal Phase III trials. An equitable structure keeps scientific teams aligned through regulatory review, while an overly lopsided demand risks a walk-away that delays commercialisation and drains cash runway.',
    playerRole: 'VP of Business Development, Cambridge Biotherapeutics',
    counterpartyName: 'Helvetia Pharma Holdings',
    counterpartyPublicBrief:
      'Large-cap European pharmaceutical group confronting an approaching patent cliff in legacy immunology franchises while allocating constrained late-stage licensing capital.',
    playerPrincipalLabel: 'Late-Stage Life Sciences Investor Syndicate',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Helvetia Portfolio & M&A Committee',
    actionCopy: {
      'fair-split': {
        label: 'Propose Balanced Co-Development Split',
        shortLabel: 'Fair Split',
        description:
          'Offer equitable upfront funding, shared clinical governance, and tiered commercial royalties.',
      },
      'firm-offer': {
        label: 'Table Assertive Milestone Terms',
        shortLabel: 'Firm Offer',
        description:
          'Press for weighted upfront payments and regional co-promotion rights while keeping commercial economics workable.',
      },
      'hardball-ultimatum': {
        label: 'Issue Rigid Royalty Floor Deadline',
        shortLabel: 'Hardball',
        description:
          'Demand steep non-negotiable upfront guarantees and unilateral walk-away clauses under a short exclusivity window.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Inspect Helvetia R&D pipeline disclosures, patent-expiry schedules, and recent licensing deal structures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Canvas specialist healthcare investment bankers on Helvetia competing oncology term sheets and committee patience.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review medicines regulator guidance on multi-region Phase III trial endpoints and accelerated approval criteria.',
      },
    },
  },
  {
    id: 'corp-slot-brinkmanship',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'hawk-dove',
    title: 'The Heathrow Capacity Stand-Off',
    framing:
      'Two full-service long-haul carriers are contesting prime morning transatlantic departure slots and terminal gate allocations ahead of the seasonal scheduling conference. Yielding to off-peak waves preserves route yields and slot stability, while flooding overlapping peak departures captures premium business share if the rival backs off but destroys load factors if both hold firm.',
    playerRole: 'Director of Network Planning, Sovereign Airways',
    counterpartyName: 'Atlantic Meridian Airlines',
    counterpartyPublicBrief:
      'Transatlantic alliance carrier backed by fresh wide-body leases, determined to expand corporate-contract traffic across London financial routes.',
    playerPrincipalLabel: 'Group Commercial Growth Board',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Atlantic Meridian Fleet Financing Committee',
    actionCopy: {
      'yield-dove': {
        label: 'Shift Frequencies to Off-Peak Waves',
        shortLabel: 'Yield',
        description:
          'Reallocate incremental departures to secondary schedule banks to protect route yields and terminal harmony.',
      },
      'escalate-hawk': {
        label: 'Flood Peak Morning Departures',
        shortLabel: 'Escalate',
        description:
          'Deploy wide-body capacity directly onto overlapping prime departures and dare the rival carrier to pull back.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Analyse Atlantic Meridian aircraft lease obligations, route-yield guidance, and Heathrow slot-collateral disclosures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Check corporate travel agencies and airport ground handlers for Atlantic Meridian winter schedule filings.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Assess slot coordinator use-it-or-lose-it enforcement rules and competition scrutiny on transatlantic joint ventures.',
      },
    },
  },
  {
    id: 'corp-esg-guidance',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'signalling',
    title: 'The Audited Supply-Chain Pledge',
    framing:
      'Ahead of institutional stewardship votes and stricter sustainability reporting mandates, two consumer-goods groups must choose how credibly to back tier-two supplier compliance targets. Independent third-party factory audits carry real operating expense yet verify genuine discipline, while loose guidance or selective disclosure saves near-term cash at the risk of acute reputational fallout.',
    playerRole: 'Chief Sustainability & Supply Officer, Harrogate Consumer Group',
    counterpartyName: 'Nordic Retail Brands',
    counterpartyPublicBrief:
      'Listed European household-goods rival navigating tight input margins, vocal institutional asset managers, and fragmented overseas packaging suppliers.',
    playerPrincipalLabel: 'Quarterly Earnings & Margin Committee',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Nordic Institutional Stewardship Council',
    actionCopy: {
      'costly-signal': {
        label: 'Commission Third-Party Factory Audits',
        shortLabel: 'Full Audit',
        description:
          'Publish externally verified supplier inspections linked directly to executive remuneration covenants.',
      },
      'cheap-talk': {
        label: 'Issue Non-Binding Transition Guidance',
        shortLabel: 'Guidance',
        description:
          'Release high-level multi-year compliance principles without paying for independent site verification.',
      },
      'bluff-conceal': {
        label: 'Promote Selective Flagship Metrics',
        shortLabel: 'Conceal',
        description:
          'Highlight top-performing facilities while omitting non-compliant subcontractors from headline reporting.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Nordic Retail assurance footnotes, supplier-audit scope exclusions, and margin sensitivity commentary.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Speak with tier-two packaging suppliers and independent audit firms about Nordic Retail inspection cadence.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Check market-conduct authority enforcement posture on unsubstantiated environmental claims and supply-chain due diligence.',
      },
    },
  },
  {
    id: 'corp-spectrum-auction',
    domain: 'corporate',
    domainLabel: 'Corporate Strategy & Markets',
    archetype: 'sealed-bid-auction',
    title: 'The National 6G Spectrum Tender',
    framing:
      'Two national telecom operators are submitting confidential bids for scarce mid-band 6G wireless licences in a sealed national tender. Disciplined return-capped bidding safeguards balance-sheet health and capital deployment, whereas an aggressive pre-emptive overbid secures contiguous prime blocks at the risk of severe debt overhang across the next decade.',
    playerRole: 'Chief Strategy Officer, Britel Wireless',
    counterpartyName: 'Meridian Telecom Group',
    counterpartyPublicBrief:
      'Converged mobile and fibre challenger backed by infrastructure private equity, under strong pressure to expand enterprise private-network coverage.',
    playerPrincipalLabel: 'Infrastructure Growth Shareholders',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Meridian Leverage & Credit Committee',
    actionCopy: {
      'disciplined-bid': {
        label: 'Submit Return-Capped Valuation Bid',
        shortLabel: 'Disciplined',
        description:
          'Anchor sealed offers strictly to internal hurdle-rate models and concede blocks priced above intrinsic value.',
      },
      'market-bid': {
        label: 'Bid Near Consensus Clearing Range',
        shortLabel: 'Market Bid',
        description:
          'Price target blocks around analyst clearing estimates to retain balanced nationwide spectrum holdings.',
      },
      'overbid-blitz': {
        label: 'Submit Pre-Emptive Knockout Bid',
        shortLabel: 'Overbid',
        description:
          'Bid sharply above modelled enterprise returns to lock rivals out of prime contiguous bandwidth.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine Meridian Telecom revolving credit headroom, leverage covenants, and capital expenditure guidance.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Sound out radio-access equipment vendors and debt syndicate desks on Meridian spectrum financing readiness.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review telecom regulator spectrum caps, rural coverage obligations, and wholesale access remedies.',
      },
    },
  },
  {
    id: 'policy-carbon-tariff',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'prisoners-dilemma',
    title: 'The Industrial Carbon Border Stand-Off',
    framing:
      'Two major manufacturing blocs are implementing industrial decarbonisation rules alongside contested carbon border levies on steel and chemicals. Mutual recognition of audited domestic carbon pricing keeps cross-border trade open while sustaining emissions reductions, whereas unilateral border surcharges protect domestic mills briefly at the cost of retaliatory trade fragmentation.',
    playerRole: 'Director-General for Trade & Industrial Policy',
    counterpartyName: 'Continental Trade Directorate',
    counterpartyPublicBrief:
      'Major customs union balancing export-oriented chemical producers, vocal parliamentary climate caucuses, and politically sensitive steelmaking constituencies.',
    playerPrincipalLabel: 'Industrial Competitiveness Cabinet Committee',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Continental Parliamentary Trade Council',
    actionCopy: {
      cooperate: {
        label: 'Recognise Verified Carbon Equivalence',
        shortLabel: 'Recognise',
        description:
          'Grant reciprocal border exemptions where audited domestic carbon pricing meets agreed emissions baselines.',
      },
      defect: {
        label: 'Impose Unilateral Border Surcharges',
        shortLabel: 'Tariff',
        description:
          'Levy protective customs adjustments on rival heavy-industry imports to shield domestic plant utilisation.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Continental emissions-trading allowance schedules, free-allocation phase-outs, and customs impact papers.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Consult steel and chemical trade associations on Continental lobbying pressure for retaliatory safeguards.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Assess multilateral trade dispute panels on non-discrimination standards for border carbon adjustments.',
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
    id: 'policy-pandemic-stockpile',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'public-goods',
    title: 'The Regional Vaccine Reserve Fund',
    framing:
      'Neighbouring health ministries are deciding how much multi-year funding and cold-chain manufacturing retainer capacity to commit to a pooled regional vaccine reserve. Full joint underwriting secures rapid shared supply during a biosecurity shock, while deferring contributions frees current hospital budgets at the cost of hollowing out regional preparedness.',
    playerRole: 'Chief Medical Preparedness Commissioner',
    counterpartyName: 'Northern Health Preparedness Union',
    counterpartyPublicBrief:
      'Regional coalition of health ministries facing tight fiscal rules, ageing acute-care capacity, and strong domestic voter pressure for national supply priority.',
    playerPrincipalLabel: 'Treasury & Public Health Oversight Board',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Northern Regional Finance Ministries',
    actionCopy: {
      'contribute-full': {
        label: 'Underwrite Full Standby Allocation',
        shortLabel: 'Full Fund',
        description:
          'Commit full multi-year financing and binding open-access allocation clauses to the regional facility.',
      },
      'contribute-half': {
        label: 'Co-Fund Baseline Storage Only',
        shortLabel: 'Half Fund',
        description:
          'Support routine cold-chain warehousing while deferring surge fill-and-finish manufacturing retainers.',
      },
      'free-ride': {
        label: 'Defer to Emergency Spot Buying',
        shortLabel: 'Defer',
        description:
          'Keep funds inside domestic health accounts and rely on ad-hoc procurement if an outbreak materialises.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Inspect Northern Union multi-year health appropriations, public audit office reports, and emergency reserve disclosures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Check contract vaccine manufacturers and cold-chain logistics providers on Northern Union reservation enquiries.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Gauge regional biosecurity treaty secretariats on cross-border export-control bans during declared emergencies.',
      },
    },
  },
  {
    id: 'policy-debt-restructuring',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'ultimatum',
    title: 'The Sovereign Haircut Negotiation',
    framing:
      'A sovereign finance ministry and its official creditor committee are bargaining over maturity extensions, coupon relief, and fiscal reform milestones ahead of a looming bond redemption wall. A balanced package restores debt sustainability and market access, whereas a rigid take-it-or-leave-it demand risks disorderly default and contagion across domestic lenders.',
    playerRole: 'Lead Sovereign Debt Negotiator, Treasury',
    counterpartyName: 'Multilateral Official Creditor Secretariat',
    counterpartyPublicBrief:
      'Coordinated syndicate of sovereign lenders and multilateral institutions bound by comparability-of-treatment mandates and intense domestic taxpayer scrutiny.',
    playerPrincipalLabel: 'Parliamentary Fiscal Recovery Committee',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Official Creditor Sovereign Finance Board',
    actionCopy: {
      'fair-split': {
        label: 'Offer Balanced Maturity & Reform Deal',
        shortLabel: 'Fair Split',
        description:
          'Propose proportional debt-service relief paired with verifiable medium-term primary-balance anchors.',
      },
      'firm-offer': {
        label: 'Press for Deep Coupon Relief',
        shortLabel: 'Firm Offer',
        description:
          'Seek substantial near-term cash-flow reductions while keeping official creditor seniority broadly intact.',
      },
      'hardball-ultimatum': {
        label: 'Issue Unilateral Moratorium Deadline',
        shortLabel: 'Hardball',
        description:
          'Demand an immediate deep principal haircut backed by an explicit threat to suspend scheduled repayments.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine official creditor debt-sustainability templates, sovereign exposure tables, and reserve adequacy briefings.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Sound out sovereign restructuring advisers and commercial bondholder groups on official creditor flexibility.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review multilateral lending-into-arrears policies and regional central-bank collateral eligibility rules.',
      },
    },
  },
  {
    id: 'policy-strait-transit',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'hawk-dove',
    title: 'The Maritime Corridor Transit Dispute',
    framing:
      'Two coastal authorities are contesting customs inspection rules and naval escort rights along a narrow commercial shipping strait carrying vital grain and energy cargoes. De-escalating into shared traffic protocols keeps war-risk insurance affordable and trade moving, whereas unilateral armed escorts assert control if the counterpart yields but risk collision and shipping freezes if both escalate.',
    playerRole: 'National Maritime Security Coordinator',
    counterpartyName: 'Eastern Straits Coastal Directorate',
    counterpartyPublicBrief:
      'Regional maritime authority balancing domestic nationalist expectations, port-fee revenues, and overlapping coastguard patrol mandates.',
    playerPrincipalLabel: 'National Security & Trade Continuity Council',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Eastern Straits Sovereign Defence Committee',
    actionCopy: {
      'yield-dove': {
        label: 'Accept Joint Traffic De-Escalation',
        shortLabel: 'De-Escalate',
        description:
          'Route vessels through shared international lanes and refer contested inspection claims to maritime arbitration.',
      },
      'escalate-hawk': {
        label: 'Enforce Armed Escort Transit',
        shortLabel: 'Escalate',
        description:
          'Assert unilateral right of passage with visible naval escorts and reject local boarding instructions.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Eastern Straits maritime gazettes, port-authority revenue budgets, and coastal patrol deployment notices.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Consult London maritime underwriters and dry-bulk charterers on live transit delays and hull-insurance surcharges.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Check international maritime law tribunal precedents and allied diplomatic posture on strait transit passage.',
      },
    },
  },
  {
    id: 'policy-central-bank-guidance',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'signalling',
    title: 'The Inflation Anchor Credibility Test',
    framing:
      'With supply-driven inflation unsettling sovereign bond markets ahead of national wage settlements, monetary and fiscal authorities must signal whether price stability will be defended. Pre-emptive policy tightening and explicit balance-sheet guardrails incur short-term growth pain yet anchor expectations credibly, while reassuring speeches or smoothed forecasts risk unmooring market trust.',
    playerRole: 'Deputy Governor for Monetary Stability',
    counterpartyName: 'Sovereign Fiscal & Debt Management Office',
    counterpartyPublicBrief:
      'National treasury managing an elevated refinancing calendar, coalition spending pledges, and heightened scrutiny from primary bond dealers.',
    playerPrincipalLabel: 'Monetary Policy & Financial Stability Court',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Cabinet Economic & Budget Committee',
    actionCopy: {
      'costly-signal': {
        label: 'Commit Pre-Emptive Tightening & Guardrails',
        shortLabel: 'Costly Anchor',
        description:
          'Deliver decisive rate tightening and publish binding balance-sheet milestones despite near-term output headwinds.',
      },
      'cheap-talk': {
        label: 'Issue Vigilant Forward Guidance',
        shortLabel: 'Guidance',
        description:
          'Publish stern policy minutes and conditional warnings while keeping current policy rates unchanged.',
      },
      'bluff-conceal': {
        label: 'Smooth Headline Forecast Revisions',
        shortLabel: 'Conceal',
        description:
          'Emphasise favourable core components and defer uncomfortable inflation revisions until after debt auctions close.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Inspect treasury gilt issuance calendars, independent fiscal watchdog projections, and unfunded spending commitments.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Poll primary bond dealers and collective wage negotiators on perceived inflation credibility and term premia.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review statutory central-bank remit letters and international financial stability surveillance commentary.',
      },
    },
  },
  {
    id: 'policy-offshore-wind-tender',
    domain: 'policy',
    domainLabel: 'Public Policy & Macro',
    archetype: 'sealed-bid-auction',
    title: 'The North Sea Seabed Concession',
    framing:
      'Public seabed authorities and state-backed clean-energy consortia are competing through sealed tenders for prime North Sea offshore wind zones linked to long-term electricity strike prices. Valuation-disciplined leasing supports bankable turbine construction and steady consumer tariffs, while overbidding inflates option fees and risks stalled build-outs when supply-chain costs rise.',
    playerRole: 'Chief Auction Commissioner, Crown Maritime Energy',
    counterpartyName: 'Nordic Offshore State Consortium',
    counterpartyPublicBrief:
      'State-affiliated clean-energy developer with deep sovereign capital backing, ambitious offshore capacity targets, and cross-border interconnector ambitions.',
    playerPrincipalLabel: 'Exchequer Infrastructure Revenue Committee',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Nordic Energy Transition Ministry',
    actionCopy: {
      'disciplined-bid': {
        label: 'Anchor Bids to Bankable Cost Curves',
        shortLabel: 'Disciplined',
        description:
          'Cap option fee commitments strictly to verified turbine-supply and grid-connection cost baselines.',
      },
      'market-bid': {
        label: 'Track European Clearing Benchmarks',
        shortLabel: 'Market Bid',
        description:
          'Submit competitive bids aligned with prevailing North Sea lease valuations and balanced inflation indexation.',
      },
      'overbid-blitz': {
        label: 'Bid Aggressively to Sweep Prime Zones',
        shortLabel: 'Overbid',
        description:
          'Commit headline seabed option fees far above build-cost baselines to lock competing developers out of prime sites.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Nordic Consortium sovereign guarantee terms, offshore impairment disclosures, and balance-sheet capacity.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Check turbine manufacturers and specialist cable-laying vessel operators on build-slot congestion and pricing.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Assess energy regulator strike-price caps, grid-queue connection rules, and non-delivery forfeiture penalties.',
      },
    },
  },
  {
    id: 'frontier-talent-poaching',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'prisoners-dilemma',
    title: 'The Research Lab Retention Pact',
    framing:
      'Two frontier model laboratories compete for a scarce global cohort of principal systems and alignment researchers during a critical flagship training cycle. Respecting structured hiring norms preserves research continuity across both teams, whereas targeted mid-project raids with outsized signing packages accelerate near-term delivery at the risk of sparking a destructive pay spiral.',
    playerRole: 'Chief People & Research Operations Officer, Aethelgard AI',
    counterpartyName: 'Solstice Intelligence Labs',
    counterpartyPublicBrief:
      'Rapidly scaling foundation-model developer backed by late-stage sovereign capital, rebuilding its core post-training architecture ahead of a flagship launch.',
    playerPrincipalLabel: 'Lead Venture Growth Partners',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Solstice Executive Compensation Board',
    actionCopy: {
      cooperate: {
        label: 'Honour Structured Hiring Norms',
        shortLabel: 'Hold Norms',
        description:
          'Recruit through open academic pipelines and refrain from targeted mid-cycle team raids.',
      },
      defect: {
        label: 'Launch Targeted Signing-Bonus Raids',
        shortLabel: 'Poach',
        description:
          'Deploy accelerated equity packages to pull rival core researchers away before flagship milestones.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Solstice secondary tender valuations, equity pool expansions, and recent leadership departures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Sound out specialist AI executive recruiters and academic lab leads on Solstice outbound offer terms.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Check labour competition authority scrutiny regarding informal non-solicitation understandings in technology markets.',
      },
    },
  },
  {
    id: 'frontier-open-weights-eval',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'stag-hunt',
    title: 'The Interoperable Agent Protocol',
    framing:
      'Two leading developer-platform labs must decide whether to back a shared open protocol for tool-calling, sandboxing, and agent hand-offs or ship closed proprietary runtimes. Mutual adoption unlocks broad enterprise trust and cross-ecosystem scale, while unilateral openness leaves a platform vulnerable if its peer traps developers inside a walled stack.',
    playerRole: 'VP of Developer Ecosystem, Foundry Agentic Systems',
    counterpartyName: 'Kestrel Autonomous Platforms',
    counterpartyPublicBrief:
      'Well-capitalised developer-tooling vendor with broad enterprise SDK adoption and growing board pressure to monetise managed agent hosting.',
    playerPrincipalLabel: 'Platform Ecosystem Growth Board',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Kestrel Commercial Monetisation Committee',
    actionCopy: {
      'hunt-stag': {
        label: 'Ship Open Interoperable Protocol',
        shortLabel: 'Open Spec',
        description:
          'Publish canonical tool schemas and cross-runtime sandboxing adapters under neutral standards governance.',
      },
      'hunt-hare': {
        label: 'Lock In Proprietary Runtime',
        shortLabel: 'Walled SDK',
        description:
          'Focus engineering on exclusive native connectors that bind enterprise workflows tightly to internal hosting.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine Kestrel hosted-runtime margin disclosures, open-source governance commitments, and enterprise renewal mix.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Speak with enterprise platform architects and open-source maintainers on Kestrel working-group participation.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Assess digital competition authority guidance on API portability, cloud switching barriers, and interoperability mandates.',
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
  {
    id: 'frontier-foundry-allocation',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'ultimatum',
    title: 'The Leading-Edge Wafer Allocation',
    framing:
      "A frontier AI accelerator designer and an exclusive advanced-packaging foundry are bargaining over scarce leading-edge wafer slots and non-refundable prepayment splits ahead of next year's tape-out deadlines. A balanced deal preserves yield collaboration and steady silicon delivery, whereas an aggressive take-it-or-leave-it demand risks lost cleanroom priority and stranded data-centre build-outs.",
    playerRole: 'SVP of Silicon Supply Chain, Vectora Compute',
    counterpartyName: 'Formosa Precision Foundry',
    counterpartyPublicBrief:
      'Dominant leading-edge semiconductor manufacturer operating at full advanced-packaging utilisation while fielding competing wafer orders from hyperscalers and handset makers.',
    playerPrincipalLabel: 'Gross Margin & Capex Oversight Committee',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Formosa Foundry Capacity Allocation Board',
    actionCopy: {
      'fair-split': {
        label: 'Propose Balanced Prepayment & Yield Share',
        shortLabel: 'Fair Split',
        description:
          'Pair standard wafer deposits with shared yield-learning milestones and transparent volume bands.',
      },
      'firm-offer': {
        label: 'Press for Priority Volume Discount',
        shortLabel: 'Firm Offer',
        description:
          'Use multi-generation roadmap scale to seek sharper per-wafer pricing while keeping prepayment protections intact.',
      },
      'hardball-ultimatum': {
        label: 'Threaten Dual-Foundry Pull-Out',
        shortLabel: 'Hardball',
        description:
          'Enforce a strict price ceiling and threaten immediate mask-set transfer unless exclusive capacity is guaranteed.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine Formosa advanced-packaging capital spending plans, customer-deposit balances, and fab utilisation updates.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Speak with lithography suppliers and substrate packaging houses about competing hyperscaler tape-out reservations.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Check export-control licensing timelines and sovereign semiconductor subsidy conditions affecting fab allocation.',
      },
    },
  },
  {
    id: 'frontier-autonomous-rollout',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'hawk-dove',
    title: 'The Metro Robotaxi Launch Race',
    framing:
      'Two autonomous-mobility operators are launching commercial driverless fleets into the same dense metropolitan core under probationary municipal permits. Phased, geofenced co-existence builds civic confidence and smooths fleet insurance, while racing to flood downtown corridors wins early brand lock-in if the rival pauses but invites a city-wide suspension if both escalate.',
    playerRole: 'Chief Deployment Officer, Waypoint Autonomy',
    counterpartyName: 'Stratos Urban Mobility',
    counterpartyPublicBrief:
      'Capital-intensive autonomous-fleet challenger backed by automotive OEM partners, eager to demonstrate commercial trip volume ahead of its next financing round.',
    playerPrincipalLabel: 'Late-Stage Mobility Venture Board',
    playerPrincipalBias: 'market-share',
    opponentPrincipalLabel: 'Stratos OEM Joint-Venture Steering Committee',
    actionCopy: {
      'yield-dove': {
        label: 'Stage Geofenced Phased Rollout',
        shortLabel: 'Phased',
        description:
          'Expand outer-ring and off-peak service gradually while sharing intervention telemetry with transport officials.',
      },
      'escalate-hawk': {
        label: 'Blitz City-Centre Driverless Launch',
        shortLabel: 'Blitz',
        description:
          'Deploy peak-hour uncrewed fleets across core downtown streets immediately to secure first-mover rider lock-in.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Review Stratos OEM joint-venture capital commitments, fleet depreciation schedules, and safety-incident disclosures.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Consult municipal transport planners, fleet insurers, and depot operators on Stratos active vehicle staging.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Gauge city transport commissioner tolerance for kerbside congestion incidents and emergency-response escalations.',
      },
    },
  },
  {
    id: 'frontier-benchmark-disclosure',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'signalling',
    title: 'The Pre-Release Capability Disclosure',
    framing:
      'Ahead of flagship frontier model launches, two research labs must decide how transparently to disclose hazardous capability evaluations, provenance limits, and known failure modes. Independent third-party red-team reports slow release cycles and expose real flaws yet build durable institutional trust, while glossy model cards or cherry-picked scores win launch buzz at the risk of post-release credibility collapse.',
    playerRole: 'Head of Frontier Assurance, Borealis AI',
    counterpartyName: 'Apex Generative Systems',
    counterpartyPublicBrief:
      'Fast-moving commercial model vendor preparing an enterprise launch while courting regulated banking and public-sector procurement panels.',
    playerPrincipalLabel: 'Trust, Safety & Enterprise Risk Committee',
    playerPrincipalBias: 'stability-first',
    opponentPrincipalLabel: 'Apex Go-To-Market Launch Board',
    actionCopy: {
      'costly-signal': {
        label: 'Publish External Red-Team Report',
        shortLabel: 'Full Audit',
        description:
          'Release unedited third-party safety evaluations, edge-case failures, and deployment guardrails prior to launch.',
      },
      'cheap-talk': {
        label: 'Ship Standard Internal Model Card',
        shortLabel: 'Model Card',
        description:
          'Publish summary internal benchmark tables and broad safety assurances without independent evaluator access.',
      },
      'bluff-conceal': {
        label: 'Highlight Cherry-Picked Leaderboard Scores',
        shortLabel: 'Conceal',
        description:
          'Promote best-case benchmark prompts while omitting known hallucination and refusal regressions.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Inspect Apex enterprise warranty clauses, model-governance charter updates, and prior release errata.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Sound out independent evaluation institutes and early beta customers on Apex pre-release testing transparency.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review public-sector AI procurement rules and national safety institute standards on pre-deployment audit evidence.',
      },
    },
  },
  {
    id: 'frontier-nuclear-ppa',
    domain: 'frontier',
    domainLabel: 'Frontier Tech & Capital Allocation',
    archetype: 'sealed-bid-auction',
    title: 'The Dedicated Baseload Power Tender',
    framing:
      'Two hyperscale AI infrastructure builders are submitting sealed long-term power-purchase bids for a rare co-located nuclear baseload restart feeding next-generation training campuses. Valuation-disciplined energy bidding protects long-run compute unit economics, whereas overbidding to shut out rivals locks in dedicated zero-carbon power at the cost of punishing multi-decade fixed liabilities.',
    playerRole: 'VP of Energy & Data-Centre Capital, Zenith Compute',
    counterpartyName: 'Hyperion Cloud Infrastructure',
    counterpartyPublicBrief:
      'Cash-rich AI infrastructure developer racing to secure dedicated firm grid capacity ahead of upcoming accelerator cluster deliveries.',
    playerPrincipalLabel: 'Capital Allocation & Unit-Economics Board',
    playerPrincipalBias: 'short-term-returns',
    opponentPrincipalLabel: 'Hyperion Strategic Infrastructure Committee',
    actionCopy: {
      'disciplined-bid': {
        label: 'Cap Tariff to Compute Margin Model',
        shortLabel: 'Disciplined',
        description:
          'Submit a sealed power price anchored strictly to long-run inference margin thresholds and curtailment flexibility.',
      },
      'market-bid': {
        label: 'Bid Prevailing Firm-Power Clearing Rate',
        shortLabel: 'Market Bid',
        description:
          'Offer market-aligned baseload pricing paired with balanced multi-year capacity indexation.',
      },
      'overbid-blitz': {
        label: 'Submit Pre-Emptive Take-or-Pay Bid',
        shortLabel: 'Overbid',
        description:
          'Commit unconditional long-term tariffs far above grid parity to deny the baseload site to competing labs.',
      },
    },
    diligencePrompts: {
      'filings-check': {
        label: 'Filings Check',
        scope:
          'Examine Hyperion off-balance-sheet power-purchase obligations, data-centre lease commitments, and cash burn commentary.',
      },
      'channel-check': {
        label: 'Channel Check',
        scope:
          'Consult utility restructuring advisers and substation equipment suppliers on Hyperion parallel site negotiations.',
      },
      'regulatory-sounding': {
        label: 'Regulatory Sounding',
        scope:
          'Review nuclear licensing restart timelines and grid regulator rulings on behind-the-meter co-location tariffs.',
      },
    },
  },
];

export function getScenarioById(id: string): ScenarioConfig | undefined {
  return SCENARIOS.find((scenario) => scenario.id === id);
}

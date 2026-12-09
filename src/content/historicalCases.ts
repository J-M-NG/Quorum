import type { ArchetypeId, DomainId, HistoricalCase, OutcomeTag } from '../engine/types';

export const HISTORICAL_CASES: HistoricalCase[] = [
  {
    id: 'case-airline-fare-wars',
    title: 'US Airline Value Pricing Fare Wars',
    year: '1992',
    domain: 'corporate',
    archetype: 'prisoners-dilemma',
    outcomeTags: ['defection-trap', 'regime-collapse', 'mandate-revoked'],
    summary:
      'When American Airlines introduced a simplified four-tier fare structure to stabilise industry yields, competing carriers answered with aggressive promotional undercutting. Matching discounts spread rapidly across major routes, eroding profitability across the entire sector.',
    lesson:
      'In capacity-heavy markets with transparent pricing, unilateral discounting triggers rapid retaliation and converts short-term share grabs into collective margin destruction.',
  },
  {
    id: 'case-gsm-standardisation',
    title: 'European GSM Mobile Standardisation',
    year: '1987',
    domain: 'corporate',
    archetype: 'stag-hunt',
    outcomeTags: ['cooperation', 'capture'],
    summary:
      'European telecom administrations and network operators signed the GSM Memorandum of Understanding to back a unified digital cellular standard rather than defending incompatible national analogue networks. Joint commitment unlocked cross-border roaming and equipment scale that fragmented markets could not match.',
    lesson:
      'High-reward coordination equilibria require credible shared milestones so each participant can invest without fearing abandonment into an orphaned standard.',
  },
  {
    id: 'case-bretton-woods',
    title: 'The Bretton Woods Monetary Compact',
    year: '1944',
    domain: 'policy',
    archetype: 'stag-hunt',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      'Allied nations designed a cooperative exchange-rate framework anchored to dollar-gold convertibility and multilateral liquidity support. While major signatories maintained compatible fiscal discipline, cross-border trade recovered strongly; once domestic policy divergence widened, unilateral suspension of convertibility ended the regime.',
    lesson:
      'Shared macroeconomic architecture endures only while domestic political mandates tolerate the constraints required to sustain mutual confidence.',
  },
  {
    id: 'case-montreal-protocol',
    title: 'The Montreal Protocol on Ozone Protection',
    year: '1987',
    domain: 'policy',
    archetype: 'public-goods',
    outcomeTags: ['cooperation'],
    summary:
      'Signatory governments committed to binding phase-out schedules for chlorofluorocarbons, pairing shared environmental targets with trade restrictions against non-participating states and dedicated transition financing for developing economies.',
    lesson:
      'Public-goods compacts succeed when verification is transparent and the treaty adjusts participation payoffs so free-riding carries concrete commercial penalties.',
  },
  {
    id: 'case-openssl-heartbleed',
    title: 'OpenSSL Maintenance Deficit and Heartbleed',
    year: '2014',
    domain: 'frontier',
    archetype: 'public-goods',
    outcomeTags: ['defection-trap', 'regime-collapse'],
    summary:
      'Before the Heartbleed vulnerability was disclosed, the OpenSSL cryptographic library secured a vast share of global internet traffic while relying on minimal developer funding. Commercial platforms captured the reliability benefits of the open codebase without contributing proportional audit resources until systemic failure forced joint industry sponsorship.',
    lesson:
      'Shared technical infrastructure degrades quietly when every beneficiary assumes another participant will fund core maintenance and security review.',
  },
  {
    id: 'case-browser-bundling-war',
    title: 'The Desktop Browser Bundling War',
    year: '1995 to 2001',
    domain: 'frontier',
    archetype: 'prisoners-dilemma',
    outcomeTags: ['defection-trap', 'capture', 'mandate-revoked'],
    summary:
      'Netscape and Microsoft escalated an intense distribution race through zero-price bundling, exclusivity agreements, and proprietary browser extensions. Near-term share gains fragmented web compatibility, drew sustained antitrust enforcement, and contributed to Netscape losing independent strategic control.',
    lesson:
      'Aggressive unilateral defection in platform markets can win tactical adoption while inviting regulatory intervention and eroding long-term strategic autonomy.',
  },
  {
    id: 'case-wga-residuals',
    title: 'Writers Guild Digital Residual Bargaining',
    year: '2007 to 2008',
    domain: 'corporate',
    archetype: 'ultimatum',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'cooperation'],
    summary:
      'Major Hollywood studios and the Writers Guild of America deadlocked over how revenue from emerging internet downloads and streaming distribution should be divided. When studios initially rejected online residual formulas, writers walked out across television and film production until mounting losses brought both sides back to a compromise new-media framework.',
    lesson:
      'Hardline opening offers over novel revenue pools can trigger costly rejection when the counterparty treats fairness precedent as existential for future bargaining.',
  },
  {
    id: 'case-greek-debt-standoff',
    title: 'Greek Sovereign Debt Negotiations',
    year: '2015',
    domain: 'policy',
    archetype: 'ultimatum',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'regime-collapse'],
    summary:
      'During the eurozone financing impasse, the Greek government and official European creditors confronted one another with incompatible demands over austerity conditions and sovereign debt relief ahead of binding repayment deadlines. Extended brinkmanship triggered bank closures and capital controls before Athens accepted a stricter adjustment programme than earlier drafts had offered.',
    lesson:
      'Ultimatum bargaining against a counterparty bound by rigid institutional principals can exhaust liquidity buffers and leave both sides facing worse terms than an early compromise.',
  },
  {
    id: 'case-cuban-missile-crisis',
    title: 'The Cuban Missile Crisis Naval Stand-Off',
    year: '1962',
    domain: 'policy',
    archetype: 'hawk-dove',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      'After Soviet ballistic missiles were deployed in Cuba, the United States imposed a naval quarantine while Moscow weighed challenging the blockade directly. Facing catastrophic mutual payoff from full military escalation, both leaderships used calibrated restraint and confidential diplomatic channels to reach a face-saving withdrawal arrangement.',
    lesson:
      'In high-stakes brinkmanship, preserving a credible off-ramp for the counterparty is often essential to prevent mutual commitment from locking both sides into collision.',
  },
  {
    id: 'case-bluray-hddvd-standoff',
    title: 'The Blu-ray and HD DVD Format Stand-Off',
    year: '2006 to 2008',
    domain: 'frontier',
    archetype: 'hawk-dove',
    outcomeTags: ['defection-trap', 'capture', 'mandate-revoked'],
    summary:
      'Competing hardware alliances led by Sony and Toshiba refused to yield on a unified high-definition optical disc standard, funding heavy player subsidies and exclusive studio distribution deals to outlast one another. Consumer hesitation slowed early category growth until major film studios backed a single format and forced HD DVD to exit.',
    lesson:
      'Refusing to compromise in a standards war drains capital across both camps and concentrates the eventual market only after heavy sunk losses.',
  },
  {
    id: 'case-ecb-whatever-it-takes',
    title: 'ECB Credibility Commitment in the Eurozone Crisis',
    year: '2012',
    domain: 'policy',
    archetype: 'signalling',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      "Amid acute eurozone sovereign bond stress, European Central Bank President Mario Draghi pledged to do whatever it took within the bank's mandate to preserve the euro, swiftly backed by the Outright Monetary Transactions programme. Because the commitment carried clear institutional authority and conditional fiscal guardrails, sovereign borrowing spreads narrowed markedly without activating purchases.",
    lesson:
      'A costly, institutionally backed commitment can stabilise expectations immediately where repeated verbal assurances fail to move sceptical markets.',
  },
  {
    id: 'case-asilomar-dna-conference',
    title: 'The Asilomar Recombinant DNA Conference',
    year: '1975',
    domain: 'frontier',
    archetype: 'signalling',
    outcomeTags: ['cooperation', 'capture'],
    summary:
      'Following a voluntary moratorium on contentious recombinant DNA experiments, leading molecular biologists convened at Asilomar to establish transparent biosafety containment tiers matched to experimental risk. By accepting real procedural restraint and external scrutiny early, researchers built public and regulatory trust that enabled sustained biotechnology progress.',
    lesson:
      'Voluntary, verifiable restraint in an emerging technology can serve as a credible signal that pre-empts blunt prohibitions and anchors durable governance.',
  },
  {
    id: 'case-uk-3g-spectrum',
    title: 'UK 3G Mobile Spectrum Auction',
    year: '2000',
    domain: 'corporate',
    archetype: 'sealed-bid-auction',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'capture'],
    summary:
      'In the UK third-generation mobile licence auction, incumbent telecom operators and aspiring entrants bid intensely for scarce national spectrum blocks under acute fear of strategic exclusion. Winning firms took on heavy capital commitments that strained balance sheets during the subsequent technology downturn and constrained network returns for years.',
    lesson:
      "When fear of being locked out overrides valuation discipline in competitive auctions, victory at the bidding table can turn into a lasting winner's curse.",
  },
  {
    id: 'case-us-pcs-spectrum',
    title: 'US Broadband PCS Spectrum Auctions',
    year: '1994 to 1996',
    domain: 'frontier',
    archetype: 'sealed-bid-auction',
    outcomeTags: ['cooperation', 'defection-trap', 'capture'],
    summary:
      'The US Federal Communications Commission replaced administrative licence allocation with simultaneous multi-round auctions to distribute next-generation digital mobile spectrum. Early rounds improved transparent price discovery for major wireless consortia, whereas subsequent small-entrant blocks with instalment financing drew aggressive overbidding that drove several winning firms into bankruptcy and lengthy litigation.',
    lesson:
      'Well-designed auction mechanisms improve allocation transparency, yet leveraged bidders remain vulnerable to overbidding whenever financing terms mute immediate downside.',
  },
];

export function matchHistoricalCase(
  domain: DomainId,
  archetype: ArchetypeId,
  outcomeTag: OutcomeTag,
): HistoricalCase {
  let bestCase = HISTORICAL_CASES[0];
  let bestScore = -1;

  for (const item of HISTORICAL_CASES) {
    let score = 0;
    if (item.domain === domain) {
      score += 4;
    }
    if (item.archetype === archetype) {
      score += 3;
    }
    if (item.outcomeTags.includes(outcomeTag)) {
      score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestCase = item;
    }
  }

  return bestCase;
}

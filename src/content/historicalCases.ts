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
      'In 1992, American Airlines launched a simpler four-tier fare system to steady industry yields. Rival carriers hit back with deep promotional cuts, matching discounts spread across major routes, and profits collapsed across the sector.',
    lesson:
      'In capacity-heavy markets with transparent prices, unilateral discounting invites instant retaliation and turns a grab for share into industry-wide margin destruction.',
  },
  {
    id: 'case-gsm-standardisation',
    title: 'European GSM Mobile Standardisation',
    year: '1987',
    domain: 'corporate',
    archetype: 'stag-hunt',
    outcomeTags: ['cooperation', 'capture'],
    summary:
      'European telecom agencies and network operators signed the GSM Memorandum of Understanding to back one digital cellular standard instead of defending incompatible national analogue networks. That joint bet unlocked cross-border roaming and equipment scale that fragmented markets could never match.',
    lesson:
      'High-reward coordination works when credible shared milestones let every side invest without fearing it will be stranded on an orphaned standard.',
  },
  {
    id: 'case-bretton-woods',
    title: 'The Bretton Woods Monetary Compact',
    year: '1944',
    domain: 'policy',
    archetype: 'stag-hunt',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      'Allied governments built a shared exchange-rate system anchored to dollar-gold convertibility and multilateral liquidity support. Cross-border trade recovered strongly while major signatories kept fiscal discipline roughly aligned, but widening domestic policy gaps eventually led to unilateral suspension of convertibility and the end of the regime.',
    lesson:
      'Shared macro rules survive only while domestic political mandates can live with the constraints needed to keep mutual confidence intact.',
  },
  {
    id: 'case-montreal-protocol',
    title: 'The Montreal Protocol on Ozone Protection',
    year: '1987',
    domain: 'policy',
    archetype: 'public-goods',
    outcomeTags: ['cooperation'],
    summary:
      'Signatory states agreed to binding phase-out schedules for chlorofluorocarbons, backing their environmental targets with trade restrictions on non-participants and dedicated transition funding for developing economies.',
    lesson:
      'Public-goods agreements hold when verification is transparent and the rules make free-riding carry a concrete commercial cost.',
  },
  {
    id: 'case-openssl-heartbleed',
    title: 'OpenSSL Maintenance Deficit and Heartbleed',
    year: '2014',
    domain: 'frontier',
    archetype: 'public-goods',
    outcomeTags: ['defection-trap', 'regime-collapse'],
    summary:
      'Before the Heartbleed bug came to light, the OpenSSL library secured a huge share of global internet traffic on a shoestring developer budget. Commercial platforms relied on the open codebase without funding proportional security audits until a systemic scare forced joint industry backing.',
    lesson:
      'Shared technical infrastructure wears down out of sight whenever every beneficiary assumes someone else will pay for maintenance and security review.',
  },
  {
    id: 'case-browser-bundling-war',
    title: 'The Desktop Browser Bundling War',
    year: '1995 to 2001',
    domain: 'frontier',
    archetype: 'prisoners-dilemma',
    outcomeTags: ['defection-trap', 'capture', 'mandate-revoked'],
    summary:
      'Netscape and Microsoft fought a bruising distribution war using zero-price bundling, exclusive deals, and proprietary browser extensions. Short-term share gains fractured web compatibility, triggered years of antitrust action, and helped cost Netscape its independence.',
    lesson:
      'Aggressive unilateral moves in platform markets can win fast adoption while inviting regulatory intervention and eroding long-term autonomy.',
  },
  {
    id: 'case-wga-residuals',
    title: 'Writers Guild Digital Residual Bargaining',
    year: '2007 to 2008',
    domain: 'corporate',
    archetype: 'ultimatum',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'cooperation'],
    summary:
      'Major Hollywood studios and the Writers Guild of America deadlocked over how to split revenue from early internet downloads and streaming. When studios initially refused online residual formulas, writers walked out across film and television until mounting losses forced a compromise new-media deal.',
    lesson:
      'Hardball opening offers over new revenue streams often trigger costly rejection when the other side sees the fairness precedent as existential.',
  },
  {
    id: 'case-greek-debt-standoff',
    title: 'Greek Sovereign Debt Negotiations',
    year: '2015',
    domain: 'policy',
    archetype: 'ultimatum',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'regime-collapse'],
    summary:
      'During the 2015 eurozone financing impasse, Athens and official European creditors clashed over austerity terms and debt relief ahead of hard repayment deadlines. Extended brinkmanship brought bank closures and capital controls before Greece accepted a tougher adjustment programme than earlier drafts had offered.',
    lesson:
      'Ultimatum bargaining against a counterparty tied to rigid institutional principals can drain liquidity buffers and leave both sides with worse terms than an early deal.',
  },
  {
    id: 'case-cuban-missile-crisis',
    title: 'The Cuban Missile Crisis Naval Stand-Off',
    year: '1962',
    domain: 'policy',
    archetype: 'hawk-dove',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      'After Soviet ballistic missiles appeared in Cuba, the United States imposed a naval quarantine while Moscow weighed challenging the blockade directly. Facing catastrophic mutual losses from full military escalation, both leaders used measured restraint and back-channel diplomacy to arrange a face-saving withdrawal.',
    lesson:
      'In high-stakes brinkmanship, leaving the other side a credible off-ramp is often what keeps mutual commitment from ending in collision.',
  },
  {
    id: 'case-bluray-hddvd-standoff',
    title: 'The Blu-ray and HD DVD Format Stand-Off',
    year: '2006 to 2008',
    domain: 'frontier',
    archetype: 'hawk-dove',
    outcomeTags: ['defection-trap', 'capture', 'mandate-revoked'],
    summary:
      'Rival hardware camps led by Sony and Toshiba refused to settle on one high-definition disc format, pouring cash into player subsidies and exclusive studio deals to outlast each other. Shoppers sat on their hands until major film studios lined up behind Blu-ray and forced HD DVD out.',
    lesson:
      'Refusing to compromise in a standards war burns capital on both sides and settles the market only after heavy sunk losses.',
  },
  {
    id: 'case-ecb-whatever-it-takes',
    title: 'ECB Credibility Commitment in the Eurozone Crisis',
    year: '2012',
    domain: 'policy',
    archetype: 'signalling',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      "At the height of eurozone bond stress, ECB President Mario Draghi pledged to do whatever it took within the bank's mandate to preserve the euro, backed swiftly by the Outright Monetary Transactions programme. Because the pledge carried real institutional weight and clear fiscal conditions, borrowing spreads fell sharply without a single bond purchase.",
    lesson:
      'A costly, institutionally backed commitment can steady expectations at once where repeated verbal assurances fail to convince sceptical markets.',
  },
  {
    id: 'case-asilomar-dna-conference',
    title: 'The Asilomar Recombinant DNA Conference',
    year: '1975',
    domain: 'frontier',
    archetype: 'signalling',
    outcomeTags: ['cooperation', 'capture'],
    summary:
      'After a voluntary pause on controversial recombinant DNA work, leading molecular biologists met at Asilomar to set transparent biosafety tiers matched to experimental risk. Accepting real procedural limits and outside scrutiny early built the public and regulatory trust that allowed biotechnology to grow.',
    lesson:
      'Voluntary, verifiable restraint in a new technology acts as a credible signal that heads off blunt bans and supports durable governance.',
  },
  {
    id: 'case-uk-3g-spectrum',
    title: 'UK 3G Mobile Spectrum Auction',
    year: '2000',
    domain: 'corporate',
    archetype: 'sealed-bid-auction',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'capture'],
    summary:
      'In the UK 3G mobile licence auction, incumbent operators and new entrants bid fiercely for scarce national spectrum blocks out of fear of being shut out. Winners took on heavy debt just before the tech downturn, weighing on balance sheets and network returns for years.',
    lesson:
      "When fear of exclusion overrides valuation discipline in an auction, winning at the table quickly turns into a lasting winner's curse.",
  },
  {
    id: 'case-us-pcs-spectrum',
    title: 'US Broadband PCS Spectrum Auctions',
    year: '1994 to 1996',
    domain: 'frontier',
    archetype: 'sealed-bid-auction',
    outcomeTags: ['cooperation', 'defection-trap', 'capture'],
    summary:
      'The US Federal Communications Commission replaced administrative licence allocation with simultaneous multi-round auctions for digital mobile spectrum. Early rounds improved price discovery for major wireless groups, while later small-entrant blocks with instalment financing drew reckless overbidding that ended in bankruptcies and years of litigation.',
    lesson:
      'Good auction design sharpens price discovery, but leveraged bidders will still overpay whenever financing terms soften the immediate downside.',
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

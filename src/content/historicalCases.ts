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
      'In 1992, American Airlines launched a simpler four-tier fare system to steady prices. Rival airlines hit back with steep discounts, price cuts spread across major routes, and profits collapsed across the industry.',
    lesson:
      'When rivals can see every price cut immediately, slashing fares to grab market share triggers instant retaliation and wipes out profits for everyone.',
  },
  {
    id: 'case-gsm-standardisation',
    title: 'European GSM Mobile Standardisation',
    year: '1987',
    domain: 'corporate',
    archetype: 'stag-hunt',
    outcomeTags: ['cooperation', 'capture'],
    summary:
      'European telecom agencies and phone networks signed the GSM agreement to back one digital mobile standard instead of separate national systems. That joint bet unlocked cross-border roaming and huge scale that split markets could never match.',
    lesson:
      'Big joint bets work when clear shared milestones let every side invest without fearing it will be left stranded alone.',
  },
  {
    id: 'case-bretton-woods',
    title: 'The Bretton Woods Monetary Compact',
    year: '1944',
    domain: 'policy',
    archetype: 'stag-hunt',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      'Allied governments built a shared exchange-rate system tied to the US dollar and gold. World trade grew fast while member states kept budgets roughly aligned, but widening policy gaps eventually pushed the US to end gold conversion and collapse the system.',
    lesson:
      'Shared economic rules hold only while domestic politics can live with the limits needed to keep mutual trust alive.',
  },
  {
    id: 'case-montreal-protocol',
    title: 'The Montreal Protocol on Ozone Protection',
    year: '1987',
    domain: 'policy',
    archetype: 'public-goods',
    outcomeTags: ['cooperation'],
    summary:
      'Countries agreed to binding timelines to phase out ozone-destroying chemicals. They backed the deal with trade bans on holdouts and dedicated funds to help poorer countries make the switch.',
    lesson:
      'Shared global deals hold up when checks are open and free-riding carries a real trade cost.',
  },
  {
    id: 'case-openssl-heartbleed',
    title: 'OpenSSL Maintenance Deficit and Heartbleed',
    year: '2014',
    domain: 'frontier',
    archetype: 'public-goods',
    outcomeTags: ['defection-trap', 'regime-collapse'],
    summary:
      'Before the Heartbleed bug struck, OpenSSL protected a huge share of internet traffic on a tiny budget. Big tech firms relied on the free code without paying for security checks until a major scare forced them to fund it together.',
    lesson:
      'Shared technical foundations rot out of sight when every user assumes someone else will pay to maintain them.',
  },
  {
    id: 'case-browser-bundling-war',
    title: 'The Desktop Browser Bundling War',
    year: '1995 to 2001',
    domain: 'frontier',
    archetype: 'prisoners-dilemma',
    outcomeTags: ['defection-trap', 'capture', 'mandate-revoked'],
    summary:
      'Netscape and Microsoft fought a fierce browser war using free bundling, exclusive deals, and rival web features. Short-term share gains broke web standards, triggered years of antitrust lawsuits, and helped end Netscape as an independent company.',
    lesson:
      'Aggressive land grabs in tech markets can win users fast while inviting regulators in and costing you long-term control.',
  },
  {
    id: 'case-wga-residuals',
    title: 'Writers Guild Digital Residual Bargaining',
    year: '2007 to 2008',
    domain: 'corporate',
    archetype: 'ultimatum',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'cooperation'],
    summary:
      'Hollywood studios and the Writers Guild clashed over how to split money from online downloads and streaming. When studios first refused online pay formulas, writers walked out until mounting losses forced a compromise deal.',
    lesson:
      'Hardball opening offers over new revenue often trigger costly walkouts when the other side sees fairness as non-negotiable.',
  },
  {
    id: 'case-greek-debt-standoff',
    title: 'Greek Sovereign Debt Negotiations',
    year: '2015',
    domain: 'policy',
    archetype: 'ultimatum',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'regime-collapse'],
    summary:
      'During the 2015 eurozone debt clash, Athens and European lenders fought over spending cuts and debt relief ahead of hard deadlines. Months of brinkmanship led to closed banks and cash limits before Greece accepted tougher terms than earlier offers.',
    lesson:
      'Playing chicken against lenders tied to rigid political bosses can drain cash reserves and leave both sides worse off than an early deal.',
  },
  {
    id: 'case-cuban-missile-crisis',
    title: 'The Cuban Missile Crisis Naval Stand-Off',
    year: '1962',
    domain: 'policy',
    archetype: 'hawk-dove',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      'After Soviet missiles were spotted in Cuba, the United States set up a naval blockade while Moscow weighed breaking through it. Facing the risk of nuclear war, both leaders used restraint and back-channel talks to arrange a face-saving exit.',
    lesson:
      'In a high-stakes stand-off, giving the other side a dignified way out is often what stops a clash from turning into disaster.',
  },
  {
    id: 'case-bluray-hddvd-standoff',
    title: 'The Blu-ray and HD DVD Format Stand-Off',
    year: '2006 to 2008',
    domain: 'frontier',
    archetype: 'hawk-dove',
    outcomeTags: ['defection-trap', 'capture', 'mandate-revoked'],
    summary:
      'Rival camps led by Sony and Toshiba refused to agree on one high-definition disc format, burning cash on player subsidies and exclusive studio deals. Shoppers held off buying until major film studios backed Blu-ray and ended HD DVD.',
    lesson:
      'Refusing to compromise in a format war drains cash on both sides and settles the market only after heavy losses.',
  },
  {
    id: 'case-ecb-whatever-it-takes',
    title: 'ECB Credibility Commitment in the Eurozone Crisis',
    year: '2012',
    domain: 'policy',
    archetype: 'signalling',
    outcomeTags: ['cooperation', 'regime-collapse'],
    summary:
      "At the peak of the eurozone crisis, ECB President Mario Draghi pledged to do whatever it took to save the euro, quickly backing his words with a bond-buying programme. Because the pledge carried real institutional power, borrowing costs dropped sharply without a single bond purchase.",
    lesson:
      'One credible, backed-up promise can calm markets at once where endless cheap talk fails.',
  },
  {
    id: 'case-asilomar-dna-conference',
    title: 'The Asilomar Recombinant DNA Conference',
    year: '1975',
    domain: 'frontier',
    archetype: 'signalling',
    outcomeTags: ['cooperation', 'capture'],
    summary:
      'After pausing controversial gene-editing work on their own, leading biologists met at Asilomar to set clear safety rules matched to risk. Accepting real limits and outside oversight early built the public trust that let biotech grow.',
    lesson:
      'Voluntary, checkable restraint in a new technology sends a strong signal that heads off blunt bans and builds lasting trust.',
  },
  {
    id: 'case-uk-3g-spectrum',
    title: 'UK 3G Mobile Spectrum Auction',
    year: '2000',
    domain: 'corporate',
    archetype: 'sealed-bid-auction',
    outcomeTags: ['defection-trap', 'mandate-revoked', 'capture'],
    summary:
      'In the UK 3G mobile licence auction, phone networks bid wildly for scarce airwaves out of fear of being shut out. Winners took on massive debt right before the tech crash, dragging down returns for years.',
    lesson:
      "When fear of being left out beats price discipline in an auction, winning the bid quickly turns into a lasting winner's curse.",
  },
  {
    id: 'case-us-pcs-spectrum',
    title: 'US Broadband PCS Spectrum Auctions',
    year: '1994 to 1996',
    domain: 'frontier',
    archetype: 'sealed-bid-auction',
    outcomeTags: ['cooperation', 'defection-trap', 'capture'],
    summary:
      'The US telecom regulator switched from government handouts to multi-round auctions for mobile spectrum. Early rounds set fair prices for big firms, while later small-bidder rounds with easy payment plans sparked reckless overbidding, bankruptcies, and years of lawsuits.',
    lesson:
      'Good auction rules help find fair prices, but borrowers will still overpay whenever easy credit softens the immediate hit.',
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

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

import type { EditorialDispatch } from '../engine/types';

export const POLICY_DISPATCHES: Record<string, EditorialDispatch> = {
  'policy-carbon-tariff': {
    scenarioId: 'policy-carbon-tariff',
    motif: 'carbon-border',
    kicker: 'Public Policy | Dispatch I',
    subtitle: 'When a climate border levy must prove it is an instrument of decarbonisation rather than a tariff in green livery.',
    leadPhilosophers: ['kant', 'sen'],
    openingEssay: [
      'Across the customs desks of two major manufacturing blocs, industrial decarbonisation has entered its most politically treacherous phase. Domestic steelworks and chemical complexes have absorbed years of rising emissions-trading costs, and every parliamentary trade debate now carries an urgent demand to shield local plants from cheaper, higher-carbon imports. Yet as Director-General for Trade and Industrial Policy, you know that the border mechanism sitting on your desk is as much a diplomatic instrument as an environmental one.',
      'Mutual recognition of audited domestic carbon pricing with the Continental Trade Directorate would keep cross-border supply chains open while preserving credible incentives to cut industrial emissions. Unilateral border surcharges, by contrast, offer immediate political relief to steelmaking constituencies and satisfy an impatient Industrial Competitiveness Cabinet Committee, yet they risk triggering retaliatory customs adjustments that fragment regional trade and slow the diffusion of cleaner industrial technology.',
      'Immanuel Kant and Amartya Sen illuminate the twin pressures behind this trade stand-off. Kant demands that any border rule be one you could universalise across sovereign trading partners without hypocrisy, refusing to dress protectionist advantage in the language of climate duty. Sen presses beyond formal symmetry to examine real-world consequences for human capability: a carbon regime succeeds only if it genuinely lowers emissions while protecting livelihoods and industrial transition across both blocs.',
    ],
    positionEssays: {
      cooperate: {
        heading: 'Recognise Verified Carbon Equivalence',
        argument:
          'Granting reciprocal border exemptions where audited domestic pricing meets agreed baselines treats climate policy as a universalisable rule rather than a disguised trade weapon. Under Kantian discipline, mutual recognition sustains open commerce while keeping both blocs accountable to transparent emissions verification.',
        moralCost:
          'Extending equivalence leaves domestic steel and chemical producers exposed if the Continental Trade Directorate quietly tolerates generous free allowances at home, drawing fierce fire from your cabinet committee.',
        philosopherVoice: 'kant',
      },
      defect: {
        heading: 'Impose Unilateral Border Surcharges',
        argument:
          'Levying protective customs adjustments on heavy-industry imports acknowledges the political reality that domestic decarbonisation collapses if voters watch local mills close while rivals export freely. Framed through Sen\'s attention to tangible livelihoods, defending domestic plant utilisation preserves the industrial base required for a durable green transition.',
        moralCost:
          'Acting unilaterally invites immediate retaliatory safeguards from the Continental Parliamentary Trade Council, turning climate alignment into a tit-for-tat tariff spiral that raises costs for downstream manufacturers and households.',
        philosopherVoice: 'sen',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Technical customs delegations from the Continental Trade Directorate have tabled a verifiable emissions-equivalence ledger, pairing gradual phase-outs of free industrial allowances with reciprocal border relief for certified producers. Trade associations across both blocs report cautious optimism that heavy manufacturing can decarbonise without fractured supply lines.\n\nYet diplomatic symmetry seldom quiets domestic chambers for long. Members of your Industrial Competitiveness Cabinet Committee are already asking whether reciprocal exemptions leave domestic furnaces too exposed during the next cyclical downturn in global steel demand.',
      mixedResponse:
        'Signals from the Continental customs union remain finely hedged. While its trade commissioners publicly endorse mutual carbon recognition in multilateral forums, customs impact papers reveal new administrative verification hurdles that slow clearance for foreign chemical shipments without formally imposing a headline surcharge.\n\nThat grey zone places your directorate in an exacting bind: formal cooperation remains intact on paper, yet domestic manufacturers feel the quiet friction of asymmetric enforcement at every border post.',
      defectiveResponse:
        'The Continental Trade Directorate has moved first, enacting unilateral border adjustments on imported steel and basic chemicals under intense pressure from its parliamentary climate caucus and regional plant lobbies. Exporters in your own industrial heartlands are already reporting delayed consignments and sudden margin compression.\n\nInside Whitehall, cabinet ministers are demanding swift retaliatory tariffs before factory utilisation drops further. What opened as a question of shared climate architecture has hardened into a test of sovereign nerve.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'Formal symmetry can blind policy to uneven industrial pain',
        objectionBody:
          'Immanuel Kant asks you to uphold a clean universal trade rule regardless of domestic fallout, yet carbon pricing rules never land evenly across regions. If strict adherence to reciprocal equivalence accelerates plant closures in vulnerable steel towns before alternative employment exists, moral purity may erode the very social consent climate policy requires.',
        sharpQuestion:
          'What remains of a universal climate rule if the communities asked to bear its transitional cost turn against decarbonisation altogether?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Aggregate trade volume cannot excuse quiet protectionism',
        objectionBody:
          'Utilitarian modelling can easily be tuned to justify either open exemptions or protective levies depending on whose surplus you weight more heavily. Treating border carbon rules as a flexible lever for domestic welfare invites every customs union to bend climate standards whenever political pressure rises.',
        sharpQuestion:
          'If every trade bloc invokes aggregate national welfare to alter border rules at will, how can any international climate standard remain credible?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Goodwill at the border will not defend an exposed steelworks',
        objectionBody:
          'John Rawls urges you to look first to industrial workers and low-income households bearing the sharpest edge of transition, yet unilateral openness does not guarantee reciprocal restraint from a rival customs union. Without credible willingness to impose border counter-measures, your domestic industries become the easiest target for external lobbying.',
        sharpQuestion:
          'How do you safeguard vulnerable manufacturing towns if the Continental Directorate believes you will never retaliate?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Administrative hedging corrodes the integrity of public law',
        objectionBody:
          'Aristotelian balance favours calibrated customs adjustments over stark choices, yet in trade diplomacy subtle technical barriers routinely disguise protectionism without admitting it publicly. Hannah Arendt warns that when officials hide political choices behind procedural fog, democratic accountability quietly evaporates.',
        sharpQuestion:
          'Are you exercising mature diplomatic prudence, or masking a trade barrier behind technical compliance language?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Diplomatic smoothness can delay real emissions cuts',
        objectionBody:
          'Confucian stewardship prizes steady relations and mutual face-saving between neighbouring trade blocs, yet cordial communiques do not reduce atmospheric carbon. If preserving harmony with the Continental Trade Directorate means tolerating weak verification and generous free allowances, the climate ledger pays the price.',
        sharpQuestion:
          'Does your pursuit of cross-border cordiality accelerate industrial decarbonisation, or simply postpone hard enforcement?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Multilateral frameworks can harden into brittle orthodoxies',
        objectionBody:
          'Hannah Arendt calls on public servants to defend multilateral trade rules as durable civic architecture, yet dispute panels built for an older industrial era often struggle to accommodate urgent climate transition. Clinging rigidly to inherited customs doctrine can paralyse action while industrial emissions continue unchecked.',
        sharpQuestion:
          'Are you defending living international institutions, or preserving procedural habits that no longer fit the climate emergency?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You carried your opening trade and climate standard through the entire customs stand-off, refusing to let parliamentary noise rewrite the terms of industrial stewardship. In international economic policy, trading partners study deeds far more closely than communiques, and your consistency leaves a clear marker for future climate negotiations. Whether the Continental Directorate meets you on common ground or tests the border again, your ministry leaves the chamber with a coherent doctrine.',
      revisedPrinciple:
        'Confronted by live customs friction and domestic industrial pressure, you recalibrated your border posture rather than watch an abstract trade ideal collide with factory closures. Amartya Sen would recognise the seriousness of weighing lived livelihoods alongside formal rules, yet every shift in tariff policy reshapes expectations across diplomatic capitals. The enduring task now is proving that your adjustment remains tethered to verified decarbonisation rather than permanent protection.',
      mandateLost:
        'The Industrial Competitiveness Cabinet Committee withdrew its confidence before the trade cycle could validate your line, unwilling to shoulder either the immediate plant utilisation losses or the diplomatic fallout of a wider border dispute. Trade policy sits permanently at the intersection of domestic constituencies and foreign treaties, and ministries rarely forgive a gap between the two. The border mechanism will continue under new direction, carrying the unresolved tension you left on the table.',
    },
    handCrafted: true,
  },

  'policy-grid-compact': {
    scenarioId: 'policy-grid-compact',
    motif: 'grid-pylons',
    kicker: 'Public Policy | Dispatch II',
    subtitle: 'When two neighbouring capitals must decide whether energy security is built in common or hoarded behind borders.',
    leadPhilosophers: ['confucius', 'machiavelli'],
    openingEssay: [
      'Across a windy border valley where transmission corridors have sat half-surveyed for a decade, two energy ministries face a classic infrastructure crossroads. As Permanent Secretary for Energy Security, you hold the treasury dossier for a high-voltage cross-border interconnector and shared reserve compact with the Danube Federal Energy Authority. On engineering grounds alone, pooling generation reserves across both grids dampens wholesale volatility, integrates variable renewables, and lowers the cost of keeping factories lit through winter peaks.',
      'Yet electricity is never merely a commodity; it is the lifeline of hospitals, rail networks, and political survival during a cold snap. If both capitals co-fund the interconnector and honour cross-border dispatch rules, each nation gains a sturdier, cheaper system than it could finance alone. If your ministry commits public capital while the Danube authority retreats into domestic gas peakers under parliamentary pressure, you are left defending stranded transmission expenditure and awkward questions over import dependence.',
      'Confucius and Niccolo Machiavelli define the deep fault line of this Stag Hunt. Confucius teaches that enduring regional order rests on cultivated trust and reciprocal reliability: neighbours who keep faith over shared infrastructure achieve a prosperity impossible in isolation. Machiavelli replies with the cold realism of statecraft: a minister who places vital national power supplies at the mercy of a foreign parliament mistakes noble hope for security.',
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Commit to Joint Interconnector',
        argument:
          'Allocating public capital and reserve guarantees to the shared cross-border transmission compact puts Confucian trustworthiness into concrete steel and cable. If both ministries stay the course, the interconnected grid delivers deeper winter resilience and lower wholesale power bills than fragmented national plants could ever match.',
        moralCost:
          'Unilateral commitment exposes the Treasury and domestic consumers to stranded capital and heightened supply vulnerability if the Danube parliament balks at cross-border dispatch during a crisis.',
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Build Domestic Peakers',
        argument:
          'Retaining national capacity funding inside domestic gas and storage peaker assets honours Machiavellian self-reliance by ensuring no foreign parliamentary vote can dim domestic lights. When neighbouring grid politics look uncertain, sovereign control over dispatchable generation offers an immediate floor of operational stability.',
        moralCost:
          'Choosing domestic peakers forfeits the far greater resilience and cost savings of shared interconnection, locking both countries into higher carbon emissions and pricier peak electricity.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Appropriation papers from the Danube Federal Energy Authority confirm full parliamentary clearance for its share of the high-voltage interconnector, alongside binding cross-border reserve protocols. Transmission equipment suppliers report that Danube procurement teams have already locked in transformer slots and route clearances.\n\nThat reciprocal step transforms a fragile memorandum into a shared regional asset. Still, your Cabinet Treasury and Grid Regulator now scrutinise every construction milestone, aware that any delay or winter price spike will revive domestic doubts about relying on a neighbour.',
      mixedResponse:
        'Procurement soundings from across the border reveal a cautious two-track posture. The Danube Federal Energy Authority continues to attend regional grid working groups and endorses interconnection in principle, yet its parliamentary committee has quietly ring-fenced additional funds for ageing domestic thermal units.\n\nYour ministry now stands midway through a major capital decision with an unconfirmed partner. Moving swiftly could lock in mutual commitment, while holding back risks confirming Danube fears that your own capital lacks staying power.',
      defectiveResponse:
        'The Danube Parliamentary Energy Committee has voted to prioritise sovereign thermal and storage peakers, deferring its cross-border transmission appropriation indefinitely. Official communiques cite domestic baseload anxieties, yet the practical message is unmistakable: Danube has chosen national insulation over shared resilience.\n\nInside your own Treasury review, fiscal hawks are already drafting papers to cancel interconnector commitments and redirect funds to domestic generation. The case for matching Danube retreat looks sober, even as both nations settle for a costlier, narrower energy future.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Keeping faith alone will not keep the lights on in January',
        objectionBody:
          'Kantian fidelity to a regional compact looks admirable inside diplomatic treaties, yet electric grids obey physical load balances rather than moral symmetry. If your ministry binds itself to cross-border dispatch while the Danube parliament retains sovereign override clauses, principle leaves your own citizens exposed.',
        sharpQuestion:
          'How do you justify unwavering adherence to a shared rule if a neighbour cuts the line during a severe winter freeze?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Regional efficiency gains can mask acute local vulnerability',
        objectionBody:
          'Utilitarian grid models rightly show lower aggregate wholesale costs across an interconnected region, yet average savings do not protect rural households or energy-intensive clinics if cross-border congestion hits during a shortage. Optimising system-wide totals is hollow if the worst-case failure falls on those least able to absorb it.',
        sharpQuestion:
          'Who carries the real human cost if your pursuit of regional efficiency leaves domestic reserves too thin in a crisis?',
      },
      'protect-the-vulnerable': {
        challenger: 'mill',
        objectionHeading: 'Insular caution quietly taxes every low-income household',
        objectionBody:
          'Protecting domestic grid autonomy in the name of vulnerable citizens sounds prudent, yet building duplicate national peaker fleets drives up retail electricity tariffs for years. John Stuart Mill would point out that fear-driven self-sufficiency often inflicts a guaranteed daily cost on struggling families to avoid a manageable diplomatic risk.',
        sharpQuestion:
          'Are you truly shielding vulnerable households, or charging them a permanent premium for political comfort?',
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Defensive hedging destroys the trust needed to coordinate',
        objectionBody:
          'Waiting for absolute certainty from the Danube parliament before committing treasury funds passes for practical prudence in Whitehall, yet in Stag Hunt diplomacy hesitation is read across the border as preparation to defect. Confucius warns that when neither side dares to act with visible trustworthiness, both condemn themselves to inferior outcomes.',
        sharpQuestion:
          'If both ministries insist on ironclad guarantees before moving, who is responsible when shared infrastructure never gets built?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Warm bilateral communiques are not binding reserve margins',
        objectionBody:
          'Confucian stewardship prizes patient goodwill and neighbourly harmony, yet energy ministries answer to voters during blackouts, not to regional summits. Relying on cordial diplomacy with Danube without enforceable dispatch penalties leaves your grid vulnerable the moment domestic politics turn nationalist.',
        sharpQuestion:
          'What happens to neighbourly harmony when both capitals face a simultaneous winter shortfall?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Mega-projects can lock a nation into yesterday\'s architecture',
        objectionBody:
          'Hannah Arendt urges permanent secretaries to build durable cross-border institutions that outlast election cycles, yet massive central transmission corridors carry decades of capital lock-in. Zhuangzi would ask whether pouring billions into rigid bilateral pylons blinds policymakers to more nimble, decentralised storage and local resilience.',
        sharpQuestion:
          'Are you stewarding essential public architecture, or committing taxpayers to a rigid monument while energy technology moves on?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the grid compact through without abandoning the energy doctrine you set at the outset. In infrastructure statecraft, where transmission lines outlast several parliaments, a permanent secretary known for steadiness builds institutional credit that cannot be improvised during a crisis. Whether the border now carries shared megawatts or separate domestic reserves, your ministry leaves a clear account of the security model it chose to defend.',
      revisedPrinciple:
        'As budget signals and parliamentary sentiment shifted across the border, you adjusted your capital posture to match the grid reality in front of you. Revising a national energy strategy when a neighbour hesitates is not a lapse of nerve when public reliability hangs in the balance; still, every pivot teaches regional partners how firm your commitments truly are. The next test will be whether this pragmatic turn leaves room for renewed cooperation once political winds settle.',
      mandateLost:
        'The Cabinet Treasury and Grid Regulator withdrew their backing before the transmission plan could settle, concluding that either the stranded capital risk or the domestic tariff burden had breached acceptable bounds. Energy policy sits permanently between two unforgiving nightmares: paying too much for isolation, or trusting too far across a border. Your departure leaves the unfinished corridor as a quiet testament to how fragile regional coordination remains.',
    },
    handCrafted: true,
  },

  'policy-pandemic-stockpile': {
    scenarioId: 'policy-pandemic-stockpile',
    motif: 'vaccine-vault',
    kicker: 'Public Policy | Dispatch III',
    subtitle: 'In peacetime, an unused vaccine reserve looks like fiscal waste; in an outbreak, it is the only currency that clears.',
    leadPhilosophers: ['rawls', 'mill'],
    openingEssay: [
      'Inside the cold-chain planning unit, the numbers on your desk are deceptively quiet. No novel pathogen dominates the morning news, hospital wards are focused on routine winter backlogs, and every finance ministry across the region is hunting for multi-year savings. Yet as Chief Medical Preparedness Commissioner, you are tasked with deciding how much sovereign funding and standby manufacturing capacity to commit to the pooled regional vaccine reserve alongside the Northern Health Preparedness Union.',
      'Biosecurity preparedness is the purest public-goods test in modern statecraft. Full joint underwriting funds warm fill-and-finish retainers and binding open-access allocation clauses so doses reach every participating population swiftly when an outbreak strikes. Paying only for baseline warehousing or deferring to emergency spot buying frees immediate hospital budgets for visible domestic needs, yet if enough capitals quietly free-ride, the regional vault empties and every nation is left bidding desperately against its neighbours in a crisis.',
      'John Rawls and John Stuart Mill frame the moral urgency beneath the fiscal ledger. Rawls asks what allocation treaty a health commissioner would design behind a veil of ignorance, unaware whether their own country would be hit first or sit at the back of the global supply queue. Mill weighs the unmistakable utilitarian arithmetic: modest, steady peacetime insurance prevents catastrophic mortality and economic paralysis across millions of lives.',
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Underwrite Full Standby Allocation',
        argument:
          'Committing full multi-year financing and binding open-access allocation clauses embodies Rawlsian solidarity, ensuring that regional citizens are protected by fair rules before panic begins. Under Mill\'s calculus, underwriting warm manufacturing capacity today averts immense human and economic loss when a biosecurity shock arrives.',
        moralCost:
          'Locking scarce multi-year health funds into idle standby retainers draws sharp scrutiny from Treasury auditors and leaves fewer immediate resources for pressing hospital waiting lists.',
        philosopherVoice: 'rawls',
      },
      'contribute-half': {
        heading: 'Co-Fund Baseline Storage Only',
        argument:
          'Supporting routine cold-chain warehousing while deferring costly surge fill-and-finish retainers attempts an Aristotelian balance between regional membership and domestic fiscal restraint. It keeps your ministry inside the preparedness framework without over-committing taxpayers if neighbouring capitals shrink their pledges.',
        moralCost:
          'Warehouses without contracted surge production create an illusion of readiness that fractures at the exact moment rapid dosing is required.',
        philosopherVoice: 'aristotle',
      },
      'free-ride': {
        heading: 'Defer to Emergency Spot Buying',
        argument:
          'Keeping funds inside domestic health accounts prioritises immediate acute-care needs and avoids subsidising a regional facility whose export-control pledges might buckle under political panic. In an era of tight fiscal rules, preserving national cash flexibility can appear the most realistic safeguard for domestic voters.',
        moralCost:
          'Withholding contribution hollows out collective regional preparedness and gambles public lives on chaotic emergency spot markets where smaller or slower buyers are shut out.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Audit releases from the Northern Health Preparedness Union show full multi-year appropriations clearing regional finance ministries, paired with contracted fill-and-finish retainers at European manufacturing plants. Biosecurity treaty officials note that the pooled facility now holds credible surge capacity under binding cross-border distribution rules.\n\nYet peacetime success carries a peculiar political hazard. With no visible emergency on the horizon, your Treasury Oversight Board is already asking how long taxpayers should maintain idle manufacturing lines at full readiness.',
      mixedResponse:
        'Intelligence from contract vaccine manufacturers points to a partial commitment from the Northern Health Preparedness Union. Its member ministries have funded baseline cold-chain depots and shared surveillance staff, yet they have stopped short of signing binding multi-year surge manufacturing retainers.\n\nThat half-measure leaves your commission carrying a difficult choice: underwrite the missing industrial backbone yourself, or match your neighbour\'s caution and accept a regional reserve that looks stronger in briefings than in a genuine outbreak.',
      defectiveResponse:
        'Northern Regional Finance Ministries have quietly deferred their pooled reserve contributions, citing domestic hospital pressures and opting instead for ad-hoc national procurement contingencies. Contract logistics providers report that reserved surge slots are already being released back to commercial buyers.\n\nInside your own oversight board, fiscal directors argue that continuing to fund an open-access vault alone amounts to subsidising regional neighbours who refuse to pay their share. The temptation to retreat into national stockpiling has never been more acute.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Unilateral funding can strain the very health system it aims to save',
        objectionBody:
          'Kant asks you to uphold the principle of open regional solidarity regardless of what neighbouring treasuries do, yet public health budgets are finite. If underwriting an unreciprocated regional vault starves domestic emergency wards of staffing and beds today, strict adherence to universal duty may reduce real health outcomes overall.',
        sharpQuestion:
          'Does a universal preparedness maxim still hold if unilateral generosity leaves your own hospitals weaker before an outbreak even begins?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Aggregate probability tables conceal who pays when panic hits',
        objectionBody:
          'Mill\'s utilitarian case weighs expected mortality avoided across the entire region, yet during real emergencies sovereign capitals routinely impose export bans to serve domestic voters first. Relying on aggregate regional efficiency without enforceable protection for smaller or harder-hit districts risks leaving the most vulnerable stranded.',
        sharpQuestion:
          'If an outbreak strikes and neighbouring capitals close their borders, who guarantees that your regional reserve actually reaches the most exposed?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Treaty clauses rarely survive sovereign panic without leverage',
        objectionBody:
          'John Rawls rightly places high-risk patients and under-resourced regions at the centre of biosecurity design, yet noble allocation clauses mean little if partner finance ministries withhold funding or retain national requisition powers. Without hard reciprocal conditions, generosity invites free-riding.',
        sharpQuestion:
          'How do you protect vulnerable citizens if partner capitals treat your open-access commitment as their own free insurance policy?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Half-funded preparedness is theatre dressed as caution',
        objectionBody:
          'Funding cold-chain warehouses without surge manufacturing retainers feels like prudent fiscal moderation inside a budget review, yet an empty vault cannot vaccinate a population. Hannah Arendt warns that bureaucratic half-measures allow officials to claim credit for preparedness while quietly abdicating responsibility for the outcome.',
        sharpQuestion:
          'Is co-funding baseline storage genuine prudence, or simply a way to look prepared on paper without paying for real capacity?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite regional consensus cannot replace verifiable capacity',
        objectionBody:
          'Confucian harmony prizes smooth ministerial relations and shared declarations across neighbouring health systems, yet pathogens do not respect diplomatic tact. Avoiding hard disputes with the Northern Union over missed funding tranches leaves real human capability undefended.',
        sharpQuestion:
          'Are you cultivating durable regional solidarity, or merely preserving cordial summits while the reserve quietly erodes?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Centralised stockpiles can dull nimble local response',
        objectionBody:
          'Hannah Arendt calls on public commissioners to defend treaty-backed regional institutions, yet rigid centralised vaults sometimes lock resources into specific platforms that fail to match the next pathogen. Zhuangzi would ask whether obsessing over one grand regional stockpile blinds ministries to adaptable clinical networks.',
        sharpQuestion:
          'Are you strengthening living public health resilience, or building a rigid monument to the last emergency?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You held steady to your opening public-health standard across the budget cycle, refusing to let peacetime complacency or peer hesitation dictate your threshold of preparedness. In biosecurity, the hardest courage is paying visibly for a quiet year so that a chaotic one never overwhelms the country. Whether neighbouring ministries ultimately match your commitment or return in urgency later, your commission leaves a clear institutional benchmark.',
      revisedPrinciple:
        'Watching fiscal reality and regional partner behaviour unfold, you revised your funding commitment before the multi-year appropriations closed. Adapting public health spending when neighbours step back acknowledges that shared reserves require collective underwriting, not solitary martyrdom. The lingering question is whether your adjustment preserves enough industrial readiness to rebuild a genuine regional compact before the next shock arrives.',
      mandateLost:
        'The Treasury and Public Health Oversight Board withdrew your mandate before the preparedness cycle reached steady state, judging that either the unreciprocated fiscal outlay or the exposed domestic shortfall had crossed acceptable limits. Peacetime preparedness rarely wins applause while budgets are tight, yet its absence is unforgiven once alarms sound. Your departure leaves the cold-chain ledger open for a successor facing the same unforgiving trade-off.',
    },
    handCrafted: true,
  },

  'policy-debt-restructuring': {
    scenarioId: 'policy-debt-restructuring',
    motif: 'sovereign-ledger',
    kicker: 'Public Policy | Dispatch IV',
    subtitle: 'When a sovereign debt table divides creditors and citizens, every basis point is paid in human currency.',
    leadPhilosophers: ['sen', 'machiavelli'],
    openingEssay: [
      'A sovereign bond redemption wall concentrates the mind of a finance ministry like nothing else in public life. As Lead Sovereign Debt Negotiator at the Treasury, you sit across from the Multilateral Official Creditor Secretariat with foreign reserves thinning, domestic banks holding heavy sovereign exposure, and a parliamentary fiscal recovery committee watching every draft term sheet. What is at stake is not merely a refinancing schedule, but whether schools, clinics, and public payrolls remain funded through the decade.',
      'The bargaining room obeys the stark geometry of an Ultimatum. Offering balanced maturity extensions paired with verifiable primary-balance anchors can restore debt sustainability and preserve market access, yet it requires selling painful domestic discipline to an exhausted parliament. Pressing for deep coupon relief or issuing a unilateral moratorium deadline may extract larger concessions if official creditors fear systemic contagion, but an over-aggressive demand risks a breakdown that triggers disorderly default, credit freezes, and severe hardship across domestic households.',
      'Amartya Sen and Niccolo Machiavelli bring competing truths to this sovereign ledger. Sen insists that macroeconomic agreements must be judged by their real impact on human capabilities: a tidy debt-sustainability template that starves public health and education is a failure of justice, not a triumph of arithmetic. Machiavelli counters that in negotiations with coordinated sovereign lenders bound by comparability-of-treatment rules, moral appeals move no one without credible leverage and the nerve to walk to the edge.',
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Offer Balanced Maturity & Reform Deal',
        argument:
          'Proposing proportional debt-service relief alongside verifiable medium-term fiscal anchors treats creditors and citizens as partners in a durable recovery rather than adversaries in a zero-sum raid. Under Sen\'s capability lens, restoring predictable market access protects long-term public services from the devastation of chaotic default.',
        moralCost:
          'Accepting disciplined primary-balance targets imposes immediate domestic austerity and invites sharp accusations from parliamentarians that the Treasury yielded too readily to external lenders.',
        philosopherVoice: 'sen',
      },
      'firm-offer': {
        heading: 'Press for Deep Coupon Relief',
        argument:
          'Seeking substantial near-term cash-flow reductions while keeping official creditor seniority broadly intact exercises calibrated realism at the bargaining table. It tests how far the Official Creditor Secretariat will bend to avoid arrears without slamming the door on orderly restructuring.',
        moralCost:
          'Pushing close to creditor comparability red lines stretches negotiations across anxious redemption dates, raising borrowing spreads and fraying confidence among domestic lenders.',
        philosopherVoice: 'aristotle',
      },
      'hardball-ultimatum': {
        heading: 'Issue Unilateral Moratorium Deadline',
        argument:
          'Demanding an immediate deep principal haircut backed by an explicit threat to suspend scheduled repayments applies Machiavellian leverage where polite diplomacy stalls. If the Official Creditor Secretariat blinks to avert regional contagion, the Treasury wins dramatic fiscal breathing room for domestic recovery.',
        moralCost:
          'If official creditors refuse to submit to coercion, disorderly arrears freeze multilateral liquidity, impair domestic bank collateral, and inflict acute economic shock on ordinary citizens.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'The Multilateral Official Creditor Secretariat has returned a constructive counter-proposal, signalling openness to extended maturities and modest grace periods provided fiscal milestones remain independently monitored. Sovereign restructuring advisers report that commercial bondholder groups are watching the official tone closely and softening their litigation posture.\n\nYet diplomatic progress rarely silences domestic politics. Inside your Parliamentary Fiscal Recovery Committee, vocal members already question whether an orderly compromise leaves too much debt service draining the national budget for years to come.',
      mixedResponse:
        'Signals from the Official Creditor Sovereign Finance Board remain taut and conditional. Its technical staff have accepted the need for cash-flow reprofiling, yet senior delegates are holding firm against headline principal reductions out of fear of setting a precedent for other distressed borrowers.\n\nThe negotiation now balances on a narrow ridge: close enough to an orderly deal to keep domestic banks calm, yet tight enough that a misjudged threat could collapse months of painstaking drafting.',
      defectiveResponse:
        'The Multilateral Official Creditor Secretariat has hardened its line, circulating a rigid debt-sustainability template that demands steep front-loaded primary surpluses while refusing meaningful coupon relief. Back-channel soundings suggest creditor finance ministries are under intense domestic taxpayer scrutiny not to appear soft.\n\nWith the bond redemption wall weeks away and parliamentary pressure rising by the hour, every message sent across the table carries the weight of either painful concession or sovereign default.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'Honouring every legacy covenant can crush living citizens',
        objectionBody:
          'Kantian fidelity to sovereign contracts insists that debts freely incurred must be repaid without coercive threats, yet yesterday\'s borrowing decisions cannot ethically condemn today\'s citizens to collapsing clinics and schools. Treating creditor parity as an absolute moral law ignores the human reality beneath the bond prospectus.',
        sharpQuestion:
          'When does fidelity to sovereign promises cross the line into sacrificing the basic capabilities of the public you serve?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Macro stability averages hide who bears the austerity',
        objectionBody:
          'Utilitarian arguments for rapid orderly restructuring emphasise preserving regional financial stability and aggregate growth, yet fiscal consolidation packages routinely fall hardest on low-income households reliant on public transfers. A deal praised by bond markets can still deepen domestic injustice.',
        sharpQuestion:
          'If your settlement calms sovereign spreads by squeezing essential public services, whose good have you actually maximised?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Disorderly default punishes the vulnerable most severely',
        objectionBody:
          'Standing up to foreign creditors in the name of struggling citizens stirs parliamentary applause, yet when a moratorium triggers bank runs, import shortages, and currency collapse, wealthy elites shelter their assets abroad while ordinary families pay the price. Moral defiance without a viable exit harms the very people it claims to defend.',
        sharpQuestion:
          'Can you truly protect vulnerable households if brinkmanship cuts off the country from trade finance and emergency liquidity?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Calculated pressure easily becomes coercive bad faith',
        objectionBody:
          'Pressing for deep coupon relief while hinting at arrears looks like savvy Treasury realism, yet using the threat of systemic contagion as a bargaining chip undermines the good faith that sovereign credit depends upon. Once creditors view a finance ministry as opportunistic, future borrowing costs rise for a generation.',
        sharpQuestion:
          'Where does firm sovereign advocacy end and bad-faith coercion begin?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Polite deference buys no debt relief from creditor boards',
        objectionBody:
          'Confucian stewardship values dignified mutual respect between sovereign borrowers and multilateral lenders, yet creditor secretariats answer to strict comparability rules and sceptical home parliaments. Excessive politeness signals that your Treasury will absorb domestic austerity rather than risk an impasse.',
        sharpQuestion:
          'If creditors believe you will never walk away from an unfair template, why would they offer meaningful relief?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Defending old credit norms can trap a nation in perpetual debt',
        objectionBody:
          'Hannah Arendt stresses responsibility for the international financial institutions that sustain sovereign trust, yet creditor architectures often move too slowly to grant genuine fresh starts. Clinging rigidly to standard restructuring orthodoxy can condemn a country to repeat crises cycle after cycle.',
        sharpQuestion:
          'Are you protecting a durable international financial order, or prolonging an unsustainable debt cycle in its name?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You carried your opening standard of sovereign stewardship through the final restructuring markup, refusing to let redemption-wall panic reduce public finance to mere theatre. International creditors and domestic citizens alike judge a treasury not only by the headline haircut, but by whether its word holds under acute fiscal stress. The years ahead will test whether your steadiness laid the floor for genuine recovery.',
      revisedPrinciple:
        'Facing unyielding creditor red lines and domestic parliamentary pressure, you adapted your bargaining posture before the redemption deadline passed. Revising a sovereign negotiating line under live market stress recognises that neither abstract fiscal purity nor reckless defiance feeds a nation. What matters now is whether the settlement you secured buys genuine breathing room for investment and institutional repair.',
      mandateLost:
        'The Parliamentary Fiscal Recovery Committee withdrew its mandate before the debt package could close, unwilling to endorse either the domestic austerity required by creditors or the contagion risks of a harder stand-off. Sovereign restructuring is among the most unforgiving arenas in public life because the bill for past decades falls due in a single parliamentary term. Your successor inherits the same bond calendar and the same narrow room for manoeuvre.',
    },
    handCrafted: true,
  },

  'policy-strait-transit': {
    scenarioId: 'policy-strait-transit',
    motif: 'maritime-strait',
    kicker: 'Public Policy | Dispatch V',
    subtitle: 'In a narrow shipping lane, one misread signal can turn a customs dispute into a global supply freeze.',
    leadPhilosophers: ['arendt', 'machiavelli'],
    openingEssay: [
      'On the maritime charts inside the national situation room, the contested strait looks deceptively slender: a few nautical miles of deep-water channel carrying grain bulkers, liquefied gas tankers, and container vessels bound for ports across two continents. Yet as National Maritime Security Coordinator, you know that narrow water concentrates sovereign pride as sharply as commercial tonnage. The Eastern Straits Coastal Directorate has begun asserting unilateral boarding and inspection rules, testing both international transit norms and your government\'s resolve.',
      'Maritime brinkmanship follows the unforgiving logic of Hawk-Dove escalation. Accepting joint traffic de-escalation and referring inspection claims to international arbitration keeps war-risk insurance affordable and vital food and energy cargoes moving, yet risks domestic criticism that you yielded sovereign transit rights under pressure. Deploying visible naval escorts asserts freedom of navigation if the coastal directorate backs down, but if neither side blinks, a single collision or warning shot can freeze global shipping and spike prices for millions of distant households.',
      'Hannah Arendt and Niccolo Machiavelli frame the stark burden of office on this bridge. Arendt reminds leaders that institutional responsibility means preserving the fragile web of international law and public order against the reckless momentum of escalation, refusing to let bureaucratic pride manufacture catastrophe. Machiavelli replies with the hard warning of geopolitics: in contested waters, yielding to unilateral coercion rarely purchases peace; it merely teaches an ambitious coastal authority to demand a higher toll tomorrow.',
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Accept Joint Traffic De-Escalation',
        argument:
          'Routing vessels through shared international lanes while referring contested inspection claims to maritime arbitration upholds Arendt\'s commitment to lawful public order over theatrical force. De-escalation shields commercial crews, keeps hull insurance viable, and prevents a regional customs quarrel from derailing global grain and energy flows.',
        moralCost:
          'Accepting interim traffic protocols risks appearing conciliatory toward unilateral coastal pressure, inviting domestic political backlash and encouraging further creeping claims by the Eastern Straits Directorate.',
        philosopherVoice: 'arendt',
      },
      'escalate-hawk': {
        heading: 'Enforce Armed Escort Transit',
        argument:
          'Asserting unilateral right of passage with visible naval escorts applies Machiavellian deterrence to prove that vital international sea lanes cannot be enclosed by local fiat. If the Eastern Straits Sovereign Defence Committee stands down rather than risk confrontation, freedom of navigation is vindicated decisively.',
        moralCost:
          'If both authorities hold firm in cramped waters, a miscalculation between patrol craft risks casualties, soaring war-risk surcharges, and a prolonged maritime closure.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Maritime traffic reports confirm that the Eastern Straits Coastal Directorate has pulled back its most assertive inspection cutters, routing commercial vessels through standard separation lanes while its legal advisers engage with international arbitration channels. London marine underwriters have already paused threatened war-risk surcharge hikes.\n\nYet quiet water rarely ends strategic competition. Inside your National Security Council, hawkish advisers caution that tactical restraint from the Eastern Straits may simply reflect port-revenue calculations rather than a settled acceptance of transit law.',
      mixedResponse:
        'Patrol notices from the strait reveal a calculated policy of calibrated friction. The Eastern Straits Coastal Directorate has allowed flagship energy tankers through without incident, yet its coastguard vessels continue shadowing mid-sized dry-bulk carriers and issuing selective administrative boarding delays.\n\nThat ambiguous posture puts your office on a razor edge: too restrained to justify full naval confrontation, yet too disruptive to ignore without eroding confidence among charterers and allied capitals.',
      defectiveResponse:
        'The Eastern Straits Coastal Directorate has escalated visibly, deploying additional armed coastguard cutters across the primary transit channel and issuing formal notices refusing passage to vessels that decline local inspection fees. Marine insurers have immediately widened war-risk spreads, and several dry-bulk operators are holding outside the strait.\n\nAcross your situation room, naval commanders and trade officials are pressing for an unmistakable response. Two coastal authorities are now converging on the same narrow lane, each watching to see who alters course first.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Legal purity offers thin armour in contested waters',
        objectionBody:
          'Kantian adherence to non-coercive maritime norms treats international law as self-enforcing, yet freedom of navigation has historically survived only where states were willing to back it with credible presence. If your principled refusal to escalate allows the Eastern Straits Directorate to normalise arbitrary tolls, your restraint erodes the very law you revere.',
        sharpQuestion:
          'What authority remains in international transit law if only one side feels bound to obey it?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Short-term trade calm can conceal long-term legal erosion',
        objectionBody:
          'Utilitarian calculation favours immediate de-escalation because open lanes keep grain prices steady and insurers calm this month, yet appeasing unlawful maritime claims creates a precedent that destabilises other chokepoints worldwide. Avoiding friction today can multiply systemic disorder tomorrow.',
        sharpQuestion:
          'Are you genuinely securing the widest public good, or trading away durable maritime law for a season of quiet shipping?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Vulnerable importing nations need open straits, not just calm speeches',
        objectionBody:
          'John Rawls directs attention to civilian merchant crews and food-importing households exposed to shipping shocks, yet a strait placed permanently under arbitrary nationalist tolls taxes those exact populations indefinitely. Sometimes deterring coercion early is the only way to keep essential corridors genuinely open.',
        sharpQuestion:
          'Which vulnerability weighs heavier: the acute risk of a naval stand-off today, or permanent exposure to political blackmail over vital food lanes?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Controlled brinkmanship assumes machines and sailors never err',
        objectionBody:
          'Aristotelian prudence suggests you can calibrate naval presence just short of open conflict, yet narrow shipping channels at night leave almost no margin for human error or rogue radio calls. Hannah Arendt warns that leaders routinely overestimate their command over events once armed vessels close distance.',
        sharpQuestion:
          'At what point does calibrated deterrence become reckless gambling with civilian crews and regional peace?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Diplomatic quiet must not legitimise arbitrary control',
        objectionBody:
          'Confucian stewardship prizes mutual restraint and face-saving dialogue between neighbouring coastal authorities, yet quiet accommodation can quietly ratify unfair port fees and selective harassment of smaller flag states. Real security requires transparent rules, not merely lowered voices.',
        sharpQuestion:
          'Does your pursuit of bilateral calm protect universal transit rights, or merely satisfy the louder coastal power?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Sovereign pride often wears the uniform of institutional duty',
        objectionBody:
          'Hannah Arendt calls on security coordinators to stand guard over international norms, yet nations have marched into needless crises for centuries insisting that prestige equals order. Zhuangzi would ask whether flexing warships over a contested inspection rule defends global law or merely flatters domestic pride.',
        sharpQuestion:
          'Are you upholding an essential international institution, or mistaking national vanity for strategic necessity?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You guided the maritime corridor crisis without abandoning the standard of lawful restraint or strategic resolve you declared before the first patrol notice arrived. In security coordination, where crises unfold under intense public glare, steadiness of judgement is often the surest check against miscalculation. Both merchant fleets and foreign chancelleries take quiet note of an office that keeps its compass when the waters narrow.',
      revisedPrinciple:
        'As coastguard deployments and underwriting spreads shifted in real time, you adjusted your maritime posture to meet the channel as it stood rather than as peacetime treaties sketched it. Revising course in a live stand-off is a recognised mark of practical statecraft, provided tactical adaptation does not dissolve long-term legal clarity. The lasting test will be whether shipping lanes remain both peaceful and genuinely open once the headlines move on.',
      mandateLost:
        'The National Security and Trade Continuity Council withdrew its backing before the transit dispute could settle, unable to reconcile the competing risks of diplomatic concession and naval escalation. Maritime security sits permanently on an unforgiving ridge where caution looks like weakness and firmness looks like provocation. The strait remains busy tonight, under a new coordinator facing the same narrow channel.',
    },
    handCrafted: true,
  },

  'policy-central-bank-guidance': {
    scenarioId: 'policy-central-bank-guidance',
    motif: 'anchor-pendulum',
    kicker: 'Public Policy | Dispatch VI',
    subtitle: 'When inflation expectations begin to drift, reassuring words spend credibility faster than hard rates earn it.',
    leadPhilosophers: ['kant', 'aristotle'],
    openingEssay: [
      'Ahead of national wage settlements and a crowded sovereign gilt issuance calendar, the monetary policy briefing book reads like a barometer under falling pressure. Supply-driven price shocks have begun seeping into core services and household expectations, while primary bond dealers study every adjective in your minutes for signs of hesitation. As Deputy Governor for Monetary Stability, you must decide how credibly to defend the inflation anchor while the Sovereign Fiscal and Debt Management Office juggles coalition spending pledges.',
      'Central banking is the classic arena of costly signalling. Delivering pre-emptive rate tightening and binding balance-sheet guardrails inflicts unmistakable short-term growth pain and raises government debt-service costs, yet proves beyond doubt that price stability will not be bargained away. Issuing stern forward guidance without moving rates, or smoothing uncomfortable forecast revisions until after debt auctions clear, buys temporary political calm at the risk of unmooring market trust and triggering a far costlier tightening later.',
      'Immanuel Kant and Aristotle anchor the philosophical core of monetary credibility. Kant treats institutional truthfulness as an inviolable duty: smoothing forecasts to ease a treasury auction treats bondholders, workers, and savers as instruments to be managed rather than rational citizens entitled to candid reality. Aristotle adds the discipline of character and practical wisdom: credibility is not a speech delivered in a crisis, but a habit forged through consistent, proportionate action over time.',
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Commit Pre-Emptive Tightening & Guardrails',
        argument:
          'Delivering decisive rate tightening alongside published balance-sheet milestones honours Kantian candour by backing words with verifiable, costly action. Anchoring inflation expectations early protects wage earners and savers from the silent erosion of currency trust, even when growth headwinds are politically unpopular.',
        moralCost:
          'Tightening pre-emptively squeezes mortgage holders, slows near-term employment, and heightens friction with the Cabinet Economic Committee over rising gilt refinancing costs.',
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Issue Vigilant Forward Guidance',
        argument:
          'Publishing stern policy minutes and conditional warnings while holding rates steady seeks an Aristotelian mean between premature austerity and reckless complacency. It gives supply-side inflation shocks time to fade while signalling readiness to act if domestic wage settlements break higher.',
        moralCost:
          'If bond dealers and wage negotiators conclude that vigilant speeches are a substitute for action, term premia widen and credibility decays quietly behind polite prose.',
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Smooth Headline Forecast Revisions',
        argument:
          'Emphasising benign core components and deferring uncomfortable inflation upgrades until after sovereign debt auctions clear aims to prevent disorderly gilt volatility during a fragile fiscal window. Under short-term crisis management, avoiding an immediate market shock can look like protecting financial stability.',
        moralCost:
          'Curating official forecasts to ease treasury issuance breaches public trust and invites a violent credibility reckoning once lived prices expose the gap.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'The Sovereign Fiscal and Debt Management Office has matched your monetary posture with unexpected discipline, publishing a tighter medium-term issuance calendar and backing independent fiscal watchdog baselines without public dissent. Primary bond dealers report firmer gilt auction cover and steadier long-dated inflation expectations.\n\nYet coordinated restraint carries its own political strain. Backbench coalition voices and regional business groups are already warning that joint monetary and fiscal tightness risks choking off investment just as household budgets feel the squeeze.',
      mixedResponse:
        'Signals from the Treasury remain carefully split between reassurance and fiscal ambition. While debt managers publicly affirm respect for central-bank independence, coalition spending pledges continue to expand around the edges of the budget, leaving independent fiscal watchdogs flagging wider medium-term borrowing needs.\n\nYour Monetary Policy Court now operates in an awkward twilight: fiscal policy is neither openly reckless nor fully aligned, forcing you to judge whether verbal vigilance still holds the anchor or whether markets are quietly testing your nerve.',
      defectiveResponse:
        'The Sovereign Fiscal and Debt Management Office has pressed ahead with unfunded spending commitments ahead of heavy gilt auctions, while senior treasury briefings openly hint that the central bank should look through temporary inflation pressures to protect growth. Term premia have jumped across the yield curve, and collective wage negotiators are revising their opening claims upward.\n\nInside the Monetary Policy Court, the illusion of painless consensus has vanished. Every phrase in your upcoming policy statement will be tested instantly by bond desks watching whether independence survives fiscal pressure.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Orthodox toughness can inflict avoidable human recession',
        objectionBody:
          'Immanuel Kant demands unwavering fidelity to your statutory inflation remit regardless of political pain, yet supply-driven price shocks do not originate in overheating wages. Tightening aggressively to prove institutional purity can push viable businesses into insolvency and throw ordinary workers out of jobs without fixing the underlying supply bottleneck.',
        sharpQuestion:
          'If your costly signal anchors bond yields by engineering an unnecessary downturn, have you served the public or merely protected central-bank prestige?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Managing market mood cannot justify doctoring public truth',
        objectionBody:
          'Defending smoothed forecasts on the grounds that they calm gilt auctions and protect short-term economic stability treats public honesty as a disposable instrument. Once citizens and bondholders suspect the central bank edits uncomfortable data for treasury convenience, the entire foundation of fiat trust cracks.',
        sharpQuestion:
          'Would any public institution remain trustworthy if it edited its own forecasts whenever candour became inconvenient?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Both runaway prices and harsh rates injure the exposed',
        objectionBody:
          'John Rawls urges you to judge monetary policy from the vantage of low-income households with no financial buffer, yet those families stand trapped between two hazards. Unchecked inflation erodes groceries and rent every week, while abrupt rate hikes threaten jobs and variable housing costs.',
        sharpQuestion:
          'Which injury will you answer for first: the quiet regressive tax of persistent inflation, or the sharp shock of tighter credit?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Vigilant rhetoric easily becomes institutional evasion',
        objectionBody:
          'Issuing stern minutes while keeping rates unchanged feels like Aristotelian balance inside a divided committee, yet monetary history is full of central banks that spoke sternly while inflation embedded itself into wage contracts. Hannah Arendt warns that polished caution can disguise a refusal to accept responsibility for an unpopular decision.',
        sharpQuestion:
          'How can markets tell the difference between patient practical wisdom and simple reluctance to act?',
      },
      'relational-harmony': {
        challenger: 'kant',
        objectionHeading: 'Cosy coordination with the Treasury undermines independence',
        objectionBody:
          'Confucian harmony prizes smooth alignment between monetary and fiscal organs of state, yet central-bank independence exists precisely because elected treasuries face relentless short-term spending pressures. Prioritising cordial relations with the Cabinet Economic Committee risks subordinating price stability to the electoral calendar.',
        sharpQuestion:
          'When fiscal ambition collides with price stability, does institutional harmony mean cooperation or capitulation?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'A narrow remit does not exhaust economic responsibility',
        objectionBody:
          'Hannah Arendt stresses strict fidelity to the constitutional role of one\'s own office, yet Amartya Sen reminds us that economic institutions exist to expand human freedom and security, not merely to hit a single statistical target. Treating the inflation number in isolation from employment and household resilience risks mistaking technical compliance for public stewardship.',
        sharpQuestion:
          'Does guarding your statutory remit mean ignoring the broader human fallout of how you achieve it?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the inflation credibility test through without abandoning the standard of candour and stewardship you declared before the gilt calendar peaked. In central banking, trust is built slowly over decades of unglamorous decisions and lost in a single afternoon of evasion. Whether growth softens or bond yields settle, your Monetary Policy Court leaves a legible record of what its word was worth when pressure mounted.',
      revisedPrinciple:
        'Confronted by shifting fiscal signals and live bond-market tension, you recalibrated your monetary stance before expectations could slip further. Aristotle himself recognised that practical judgement in public office requires reading live evidence rather than reciting yesterday\'s minutes. The true verdict on your pivot will be written in next year\'s wage settlements and whether markets still take the central bank\'s guidance at face value.',
      mandateLost:
        'The Monetary Policy and Financial Stability Court lost confidence in your course before the inflation cycle could turn, caught between markets demanding harder anchors and political principals resisting tighter credit. Monetary leadership sits permanently in the crossfire of competing time horizons, where every rate decision creates visible losers today to protect invisible stability tomorrow. The anchor remains contested, now resting in another pair of hands.',
    },
    handCrafted: true,
  },

  'policy-offshore-wind-tender': {
    scenarioId: 'policy-offshore-wind-tender',
    motif: 'offshore-turbines',
    kicker: 'Public Policy | Dispatch VII',
    subtitle: 'When sovereign bidders chase the wind at any price, the seabed auction can stall the very transition it promised to fund.',
    leadPhilosophers: ['mill', 'zhuangzi'],
    openingEssay: [
      'Out beyond the North Sea shipping lanes, prime seabed zones with steady winds and viable grid-connection corridors have become some of the most contested public assets in Europe. As Chief Auction Commissioner at Crown Maritime Energy, you are weighing sealed bids against the Nordic Offshore State Consortium, a sovereign-backed developer with deep state capital and sweeping clean-energy targets. Every envelope sealed in this tender ties together exchequer revenues, turbine supply chains, and household electricity bills for decades.',
      'Offshore leasing obeys the subtle hazard of a Sealed-Bid Auction under shifting industrial costs. Anchoring bids strictly to bankable turbine and cable-vessel cost curves ensures that winning zones actually get built on time and deliver affordable low-carbon power, yet risks losing prime acreage and disappointing an Exchequer Infrastructure Revenue Committee hungry for headline option fees. Bidding aggressively to sweep the best sites wins immediate political applause, but invites the winner\'s curse: inflated option payments that force projects into delay, renegotiation, or costly strike-price relief once steel and vessel rates climb.',
      'John Stuart Mill and Zhuangzi offer a remarkably apt pairing for this maritime tender. Mill widens the calculus beyond the auction night press release to the millions of ratepayers and the climate ledger: a public concession succeeds only when it produces real, bankable gigawatts of clean electricity at fair cost. Zhuangzi adds an ancient warning against acquisitive fever: grasping greedily for every prime zone turns triumph into entanglement, whereas knowing when to let an overpriced parcel pass preserves the strength to build well.',
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Anchor Bids to Bankable Cost Curves',
        argument:
          'Capping option fee commitments strictly to verified turbine-supply and grid-connection baselines reflects Zhuangzi\'s restraint, refusing to let sovereign rivalry turn clean-energy development into an unbuildable balance-sheet trap. Letting inflated parcels pass preserves capital for real steel in the water rather than paper headlines.',
        moralCost:
          'Strict cost-curve discipline risks ceding prime North Sea seabed zones to the Nordic Consortium, drawing sharp criticism from the Exchequer Infrastructure Revenue Committee.',
        philosopherVoice: 'zhuangzi',
      },
      'market-bid': {
        heading: 'Track European Clearing Benchmarks',
        argument:
          'Submitting competitive bids aligned with prevailing North Sea lease valuations and balanced inflation indexation aims for Mill\'s greatest shared good: fair public revenues for the Exchequer alongside realistic build economics for ratepayers. It keeps Crown Maritime Energy in contention without abandoning commercial gravity.',
        moralCost:
          'Tracking prevailing European benchmarks still leaves projects vulnerable if specialist vessel shortages or interest-rate shifts push actual build costs above consensus.',
        philosopherVoice: 'mill',
      },
      'overbid-blitz': {
        heading: 'Bid Aggressively to Sweep Prime Zones',
        argument:
          'Committing headline seabed option fees well above build-cost baselines seeks to lock rival state-backed developers out of the most productive wind corridors and secure long-term national energy sovereignty. In finite coastal waters, capturing prime acreage first can look like the only way to guarantee strategic scale.',
        moralCost:
          'Winning through overbidding inflates strike prices, strains public finances, and risks stalled construction or forfeiture disputes when turbine supply chains tighten.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Soundings from turbine manufacturers and specialist cable-laying vessel operators suggest that the Nordic Offshore State Consortium is bidding with unexpected valuation discipline. Despite deep sovereign backing, its transition ministry appears chastened by recent offshore impairments elsewhere in Europe and is pricing bids around realistic delivery curves.\n\nRational restraint from a state-backed rival clears the path for bankable North Sea build-out, yet it also creates a quiet temptation inside your own revenue committee: if Nordic is holding back, a sharper push could sweep the premier zones and deliver a headline windfall.',
      mixedResponse:
        'Market intelligence around the Nordic Consortium points to a calibrated middle course. Sovereign guarantee disclosures indicate ample capacity to match prevailing European clearing benchmarks, though treasury advisers in the Nordic ministry have resisted authorising an open-ended bidding war.\n\nYour commission now faces the classic sealed-tender inflection point: close enough to bankable clearing value to build responsibly, yet close enough to competitive anxiety that a small misjudgement could cost either prime seabed or future project viability.',
      defectiveResponse:
        'Channel checks across European offshore supply chains confirm that the Nordic Offshore State Consortium has secured expanded sovereign guarantees aimed at sweeping the premier North Sea zones regardless of near-term turbine congestion. Its ministry appears focused on locking up strategic clean-energy territory first and absorbing cost overruns later.\n\nInside the Exchequer Infrastructure Revenue Committee, pressure is mounting not to be outbid on national seabed. The sealed tender now tests whether you fear losing acreage today more than presiding over stranded, overpriced wind farms tomorrow.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Rigid cost formulas can miss the public stakes of control',
        objectionBody:
          'Kantian adherence to strict valuation rules treats your internal baseline as an inviolable boundary, yet if a foreign state consortium sweeps every prime domestic seabed corridor, national energy planning and grid integration grow harder to coordinate. Pure fidelity to spreadsheet discipline does not automatically safeguard public energy resilience.',
        sharpQuestion:
          'If sticking rigidly to your cost curve hands the best North Sea wind zones to a rival state consortium, have you truly fulfilled your public trust?',
      },
      'greatest-shared-good': {
        challenger: 'zhuangzi',
        objectionHeading: 'Overreaching for green scale can stall the transition itself',
        objectionBody:
          'Mill\'s utilitarian urgency for rapid offshore capacity can tempt commissioners to stretch option fees in the name of climate leadership, yet stalled, bankrupt wind tenders generate zero clean electricity. Zhuangzi observes that forcing grand outcomes beyond natural limits often breaks the very vessel meant to carry them.',
        sharpQuestion:
          'Does winning an overpriced seabed concession accelerate decarbonisation, or simply trade real turbines for years of renegotiation?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Ceding prime wind sites still leaves households exposed',
        objectionBody:
          'John Rawls asks you to protect low-income electricity consumers from inflated strike prices caused by auction fever, yet walking away from the most productive wind corridors forces domestic power systems onto pricier marginal generation. Financial restraint alone does not lower winter heating bills if cleaner supply never materialises.',
        sharpQuestion:
          'How do you shield ordinary ratepayers if your caution leaves the country reliant on costlier backup power?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Following market benchmarks can disguise collective folly',
        objectionBody:
          'Tracking prevailing European clearing prices sounds admirably prudent in a treasury briefing, yet offshore auctions have repeatedly seen entire sectors bid past buildable economics together. Borrowing consensus valuations does not make an unviable bid responsible; it merely ensures you fail in respectable company.',
        sharpQuestion:
          'Are you exercising independent public judgement, or hiding behind European benchmarks so no one can blame your bid alone?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Quiet sovereign accommodation can shortchange taxpayers',
        objectionBody:
          'Confucian restraint values balanced regional coexistence between neighbouring North Sea energy authorities, yet a sealed public concession exists to secure fair value for a shared national resource. Too much implicit deference between state bidders risks underpricing public seabed assets needed to fund wider infrastructure.',
        sharpQuestion:
          'Where does disciplined valuation end and quiet comfort at the taxpayer\'s expense begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Sweeping every parcel can turn a steward into a hostage',
        objectionBody:
          'Hannah Arendt reminds public commissioners that energy infrastructure carries generational duty beyond annual revenue tables, yet institutional pride can easily morph into territorial obsession. Winning every contested North Sea zone on punishing terms locks the public balance sheet into years of supply-chain vulnerability.',
        sharpQuestion:
          'Does responsible stewardship mean claiming the largest map, or retaining the freedom to deliver clean power that actually gets built?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You sealed Crown Maritime Energy\'s final tender without surrendering the valuation discipline or public-interest lens you set before the envelopes opened. In high-profile state auctions where political prestige routinely drowns out engineering arithmetic, keeping a clear compass is rare statecraft. Long after the option-fee press releases fade, the turbines turning steadily offshore will deliver the truer judgement.',
      revisedPrinciple:
        'Reading the competitive heat from the Nordic Consortium and the expectations of the Exchequer, you adjusted your bidding line before the tender closed. Revising valuation boundaries under live sovereign competition captures the real tension between avoiding the winner\'s curse and defending strategic energy assets. The measure of your pivot will be whether steel enters the water on schedule without passing auction fever onto household bills.',
      mandateLost:
        'The Exchequer Infrastructure Revenue Committee withdrew its backing before the concession strategy could prove itself across the build-out cycle, dissatisfied with either the foregone seabed acreage or the fiscal exposure left on the ledger. Public auctions for finite natural resources sit permanently between impatient revenue targets and slow industrial reality. Your departure leaves the North Sea horizon waiting on a successor to balance the same unforgiving equation.',
    },
    handCrafted: true,
  },
};

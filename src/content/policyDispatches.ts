import type { EditorialDispatch } from '../engine/types';

export const POLICY_DISPATCHES: Record<string, EditorialDispatch> = {
  'policy-carbon-tariff': {
    scenarioId: 'policy-carbon-tariff',
    motif: 'carbon-border',
    kicker: 'Public Policy | Dispatch I',
    subtitle: 'Prove the carbon border levy is about cutting emissions, not dressing up a steel tariff in green paint.',
    leadPhilosophers: ['kant', 'sen'],
    openingEssay: [
      'Domestic steelworks and chemical plants have spent years paying rising emissions-trading bills. Every trade debate in parliament now turns on the same demand: stop cheaper, dirtier imports from undercutting local furnaces. As Director-General for Trade and Industrial Policy, you have the border mechanism sitting on your desk, and you know it is half climate tool, half diplomatic tripwire.',
      'You have two real paths. Recognise audited domestic carbon pricing from the Continental Trade Directorate, and cross-border supply chains stay open while emissions incentives hold. Slap unilateral surcharges on heavy-industry imports, and you buy immediate relief for steelmaking constituencies and calm an impatient Industrial Competitiveness Cabinet Committee. The catch is obvious: retaliatory customs checks could split regional trade and slow down the spread of cleaner industrial kit.',
      'Immanuel Kant and Amartya Sen pull at opposite ends of this argument. Kant asks a blunt question: could you live with this exact border rule if every trading partner applied it to you? If the answer is no, it is protectionism wearing a climate badge. Sen cares less about tidy symmetry and more about what happens to actual people. A carbon regime only works if it cuts emissions without hollowing out livelihoods on either side of the customs post.',
    ],
    positionEssays: {
      cooperate: {
        heading: 'Recognise Verified Carbon Equivalence',
        argument:
          'Granting reciprocal exemptions where audited domestic carbon pricing meets agreed baselines keeps climate policy honest. On Kant\'s terms, you are setting a rule both blocs can live by without hypocrisy: trade stays open, and emissions audits still have teeth.',
        moralCost:
          'If the Continental Trade Directorate hands out generous free allowances behind closed doors, your domestic steel and chemical plants take the hit, and your cabinet committee will want your head.',
        philosopherVoice: 'kant',
      },
      defect: {
        heading: 'Impose Unilateral Border Surcharges',
        argument:
          'Putting protective customs adjustments on heavy-industry imports faces a simple political fact: voters will abandon decarbonisation if local mills shut down while foreign rivals export unchecked. Through Sen\'s lens, keeping domestic plants running protects real jobs and keeps the industrial base intact for a green transition.',
        moralCost:
          'Going it alone invites swift retaliation from the Continental Parliamentary Trade Council. What starts as climate enforcement turns into a tariff scrap that drives up prices for downstream manufacturers and households.',
        philosopherVoice: 'sen',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Technical delegations from the Continental Trade Directorate have put a verifiable emissions-equivalence ledger on the table. They are pairing a phased cut in free industrial allowances with reciprocal border relief for certified producers. Trade bodies on both sides sound cautiously relieved that heavy industry might decarbonise without breaking supply chains.\n\nDiplomatic progress does not buy much patience at home, though. Members of your Industrial Competitiveness Cabinet Committee are already asking whether reciprocal exemptions leave domestic furnaces exposed when the next global steel slump hits.',
      mixedResponse:
        'Word from the Continental customs union is hard to read. Its trade commissioners back mutual carbon recognition in public speeches, while its customs impact papers introduce fresh verification hurdles that slow foreign chemical shipments without ever announcing a headline tariff.\n\nThat leaves your directorate stuck in a messy middle. Formal cooperation holds on paper, while your manufacturers deal with lopsided delays at every border post.',
      defectiveResponse:
        'The Continental Trade Directorate moved first. Under pressure from its parliamentary climate caucus and regional plant lobbies, it imposed unilateral border adjustments on imported steel and basic chemicals. Exporters in your industrial heartlands are already reporting stalled consignments and squeezed margins.\n\nIn Whitehall, cabinet ministers want retaliatory tariffs before factory output drops any further. A negotiation about shared climate rules has turned into a straight test of nerve.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'A tidy rule can still wreck uneven local economies',
        objectionBody:
          'Kant wants you to hold a clean universal trade rule no matter the domestic fallout. Carbon pricing never lands evenly, though. If strict reciprocity speeds up plant closures in vulnerable steel towns before new jobs exist, moral purity can kill the public consent that climate policy needs to survive.',
        sharpQuestion:
          'What is a universal climate rule worth if the communities paying its upfront cost turn against decarbonisation altogether?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Trade-volume models make convenient cover for protectionism',
        objectionBody:
          'Utilitarian spreadsheets can justify open exemptions or steep tariffs depending on whose surplus you weight more heavily. Treat border carbon rules as a dial for domestic welfare, and every customs union will tweak its climate standards the moment local lobbying gets loud.',
        sharpQuestion:
          'If every trade bloc rewrites border rules whenever national welfare numbers dip, how does any international climate standard stay credible?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Goodwill at customs will not save an exposed steelworks',
        objectionBody:
          'John Rawls asks you to look first to industrial workers and low-income families carrying the sharpest edge of transition. Unilateral openness does not force a rival customs union to play fair, though. If the other side doubts you will ever hit back, your domestic plants become an easy target.',
        sharpQuestion:
          'How do you protect vulnerable manufacturing towns if the Continental Directorate assumes you will never retaliate?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Procedural fog ruins public accountability',
        objectionBody:
          'Aristotle\'s middle way favours calibrated customs adjustments over blunt fights. In trade diplomacy, however, technical compliance checks are routinely used to hide protectionism without admitting it in public. Hannah Arendt\'s warning is sharp here: when officials bury political choices in red tape, democratic accountability disappears.',
        sharpQuestion:
          'Are you showing real diplomatic judgement, or hiding a trade barrier behind technical compliance forms?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Polite summits do not cut tonnes of carbon',
        objectionBody:
          'Confucian stewardship values steady relations and mutual face-saving between neighbouring blocs. Cordial communiques do not pull carbon out of the air, though. If keeping the peace with the Continental Trade Directorate means tolerating sloppy audits and generous free allowances, the climate pays the bill.',
        sharpQuestion:
          'Does keeping cross-border talks smooth actually cut industrial emissions, or just put off real enforcement?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Old trade panels can turn into dead weight',
        objectionBody:
          'Hannah Arendt urges civil servants to guard multilateral trade rules as vital civic infrastructure. Dispute panels built for an earlier industrial era often choke on urgent climate transitions, though. Clinging to inherited customs orthodoxy can stall action while emissions keep climbing.',
        sharpQuestion:
          'Are you defending living international institutions, or keeping old procedural habits alive while the climate clock runs down?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stuck to your opening trade and climate standard all the way through the customs stand-off, refusing to let parliamentary noise rewrite your terms. Trading partners watch what a ministry does far more closely than what it says in press releases, and your consistency sets a clear marker for future climate talks. Whether the Continental Directorate meets you halfway or pushes the border again, your department leaves the room with a coherent line.',
      revisedPrinciple:
        'Live customs friction and domestic plant pressure forced a rethink, and you adjusted your border posture before an abstract trade ideal ran straight into factory closures. Amartya Sen would respect the weight you gave to real livelihoods alongside formal rules, even though every tariff shift resets expectations in foreign capitals. Now comes the harder part: showing that your adjustment stays tied to real decarbonisation instead of turning into permanent protection.',
      mandateLost:
        'The Industrial Competitiveness Cabinet Committee pulled its backing before the trade cycle could test your approach. Ministers were unwilling to absorb either immediate plant losses or the diplomatic mess of a wider border fight. Trade policy always sits right between domestic seats and foreign treaties, and cabinets rarely forgive a gap between the two. The border mechanism rolls on under new management, with the same tension still unresolved.',
    },
    handCrafted: true,
  },

  'policy-grid-compact': {
    scenarioId: 'policy-grid-compact',
    motif: 'grid-pylons',
    kicker: 'Public Policy | Dispatch II',
    subtitle: 'Two neighbouring capitals have to decide whether to share their power grid or hoard generation behind the border.',
    leadPhilosophers: ['confucius', 'machiavelli'],
    openingEssay: [
      'Survey stakes for a high-voltage interconnector have been sitting in a windy border valley for ten years. As Permanent Secretary for Energy Security, you now hold the Treasury file for that cross-border line and a shared reserve compact with the Danube Federal Energy Authority. On pure engineering, the case is open and shut: pooling reserves across both grids smooths wholesale price swings, absorbs variable wind and solar, and keeps factories running through winter peaks for less money.',
      'Electricity is never just another traded good, though. It keeps hospitals lit, trains moving, and governments in office during a cold snap. If both capitals co-fund the interconnector and honour cross-border dispatch rules, both get a tougher, cheaper grid than either could build alone. If you commit public money while the Danube parliament retreats into domestic gas peakers, you are left explaining stranded cables and awkward import dependence.',
      'Confucius and Niccolo Machiavelli map out the core dilemma of this Stag Hunt. Confucius argues that regional stability grows out of earned trust and kept promises: neighbours who honour shared infrastructure build prosperity neither could reach solo. Machiavelli cuts through with blunt statecraft: any minister who leaves vital national power supply at the mercy of a foreign parliament is confusing goodwill with security.',
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Commit to Joint Interconnector',
        argument:
          'Putting Treasury capital and reserve guarantees behind the cross-border line turns Confucian trustworthiness into steel and copper. If both ministries hold their nerve, the linked grid delivers deeper winter resilience and lower wholesale bills than separate national fleets could ever match.',
        moralCost:
          'Going first exposes taxpayers to stranded capital and tight supply margins if the Danube parliament refuses cross-border dispatch during a freeze.',
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Build Domestic Peakers',
        argument:
          'Keeping capacity funds inside domestic gas and storage peakers follows Machiavellian self-reliance: no foreign parliamentary vote can dim your lights. When a neighbour\'s grid politics look shaky, owning dispatchable generation at home gives you an immediate floor of operational control.',
        moralCost:
          'Backing domestic peakers throws away the bigger resilience and savings of shared interconnection, locking both countries into higher emissions and pricier peak power.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Appropriation papers from the Danube Federal Energy Authority show full parliamentary sign-off for its half of the interconnector, backed by binding reserve protocols. Equipment suppliers confirm Danube procurement teams have already booked transformer slots and cleared routes.\n\nThat move turns a fragile memorandum into real shared infrastructure. Even so, your Cabinet Treasury and Grid Regulator are watching every construction milestone, knowing one delay or winter price spike will bring back every doubt about relying on a neighbour.',
      mixedResponse:
        'Procurement soundings across the border show Danube hedging its bets. Its energy authority still turns up to regional grid meetings and praises interconnection, while its parliamentary committee has ring-fenced extra cash for ageing domestic thermal plants.\n\nYou are halfway into a major capital commitment with a partner who will not fully show its hand. Pushing ahead might lock in mutual commitment; holding back risks convincing Danube that your own capital is about to bolt.',
      defectiveResponse:
        'The Danube Parliamentary Energy Committee has voted to put sovereign thermal and storage peakers first, shelving its cross-border transmission budget indefinitely. Official statements talk about domestic baseload security, and the message is plain: Danube has picked national insulation over shared resilience.\n\nInside your own Treasury review, fiscal hawks are already drafting papers to scrap the interconnector and fund domestic plants instead. Matching Danube\'s retreat looks sensible on paper, even if both countries end up paying more for a weaker system.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Keeping faith will not keep the lights on in January',
        objectionBody:
          'Kantian fidelity to a regional compact reads well in a treaty, but power grids answer to physical load balances, not moral symmetry. If you bind yourself to cross-border dispatch while the Danube parliament keeps a sovereign kill-switch, principle leaves your own citizens in the dark.',
        sharpQuestion:
          'How do you defend sticking to a shared rule if a neighbour cuts the line during a severe winter freeze?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Regional average savings hide acute local pain',
        objectionBody:
          'Utilitarian grid models rightly show lower wholesale costs across a linked region. Averages do not heat rural homes or run clinics if cross-border congestion hits during a shortage, though. Optimising system-wide totals means little if the worst failure lands on people with no backup.',
        sharpQuestion:
          'Who absorbs the real damage if chasing regional efficiency leaves domestic reserves too thin in a crisis?',
      },
      'protect-the-vulnerable': {
        challenger: 'mill',
        objectionHeading: 'Insular caution taxes every low-income household',
        objectionBody:
          'Defending domestic grid autonomy in the name of vulnerable citizens sounds careful, until duplicate national peaker fleets push retail electricity bills up for years. John Stuart Mill would point out that fear-driven self-sufficiency locks struggling families into a guaranteed daily cost just to avoid a manageable diplomatic risk.',
        sharpQuestion:
          'Are you genuinely protecting vulnerable households, or charging them a permanent premium for political comfort?',
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Defensive hedging kills the trust needed to build anything',
        objectionBody:
          'Waiting for ironclad proof from the Danube parliament before releasing Treasury funds passes for prudence in Whitehall. In a Stag Hunt, though, hesitation reads across the border as preparation to walk away. Confucius warns that when neither side dares to act first with visible reliability, both settle for second-best.',
        sharpQuestion:
          'If both ministries demand total certainty before moving, who is to blame when the shared grid never gets built?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Warm bilateral communiques are not reserve margins',
        objectionBody:
          'Confucian stewardship values patient goodwill and neighbourly harmony, but energy ministers answer to voters during blackouts, not to regional summits. Banking on cordial diplomacy with Danube without enforceable dispatch penalties leaves your grid exposed the moment domestic politics turn nationalist.',
        sharpQuestion:
          'What happens to neighbourly harmony when both capitals face a winter shortfall on the same night?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Mega-projects can trap a country in yesterday\'s kit',
        objectionBody:
          'Hannah Arendt urges permanent secretaries to build cross-border institutions that outlast election cycles. Huge central transmission corridors also carry decades of capital lock-in, though. Zhuangzi would ask whether pouring billions into rigid bilateral pylons blinds you to nimbler, decentralised storage and local resilience.',
        sharpQuestion:
          'Are you stewarding essential public infrastructure, or committing taxpayers to a rigid monument while energy tech moves on?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the grid compact through without abandoning the energy doctrine you set at the start. Transmission lines outlast several parliaments, and a permanent secretary known for steadiness builds institutional credit you cannot improvise in an emergency. Whether the border now carries shared megawatts or separate domestic reserves, your ministry leaves a clear record of the security model it chose.',
      revisedPrinciple:
        'As budget signals and parliamentary moods shifted across the border, you adjusted your capital plan to match the reality in front of you. Changing course when a neighbour wavers is not weakness when public reliability is on the line, though every pivot shows regional partners how firm your commitments really are. The next test is whether this practical turn still leaves room to rebuild cooperation once the political dust settles.',
      mandateLost:
        'The Cabinet Treasury and Grid Regulator pulled their support before the transmission plan could bed in, deciding that either the stranded capital risk or the domestic tariff hit had gone too far. Energy policy always sits between two ugly outcomes: overpaying for isolation, or trusting too much across a border. Your departure leaves the half-built corridor as a blunt reminder of how hard regional coordination is to hold together.',
    },
    handCrafted: true,
  },

  'policy-pandemic-stockpile': {
    scenarioId: 'policy-pandemic-stockpile',
    motif: 'vaccine-vault',
    kicker: 'Public Policy | Dispatch III',
    subtitle: 'In peacetime, an idle vaccine reserve looks like wasted money; in an outbreak, it is the only thing that matters.',
    leadPhilosophers: ['rawls', 'mill'],
    openingEssay: [
      'The numbers in the cold-chain planning unit look deceptively calm. There is no novel pathogen on the front pages, hospitals are grinding through routine winter backlogs, and every finance ministry in the region is hunting for multi-year cuts. As Chief Medical Preparedness Commissioner, you have to decide how much sovereign cash and standby manufacturing capacity to put into the pooled regional vaccine reserve with the Northern Health Preparedness Union.',
      'Biosecurity is the starkest public-goods problem in government. Full joint underwriting pays for warm fill-and-finish retainers and binding open-access allocation clauses, so doses reach every participating country quickly when an outbreak hits. Funding only baseline storage, or gambling on emergency spot buying, frees up visible cash for hospital wards today. If enough capitals free-ride, though, the regional vault hollows out and everyone ends up bidding against their neighbours in a panic.',
      'John Rawls and John Stuart Mill lay bare the stakes behind the budget lines. Rawls asks what allocation treaty you would write behind a veil of ignorance, without knowing whether your own country gets hit first or sits at the back of the global queue. Mill brings plain utilitarian arithmetic: steady, modest peacetime insurance prevents massive loss of life and economic shutdown across millions of people.',
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Underwrite Full Standby Allocation',
        argument:
          'Committing full multi-year funding and binding open-access allocation puts Rawlsian fairness into practice before panic starts. On Mill\'s maths, paying for warm manufacturing capacity now prevents huge human and economic losses when a biosecurity shock lands.',
        moralCost:
          'Tying up scarce multi-year health money in idle standby retainers invites fierce questioning from Treasury auditors and leaves less cash for urgent hospital waiting lists.',
        philosopherVoice: 'rawls',
      },
      'contribute-half': {
        heading: 'Co-Fund Baseline Storage Only',
        argument:
          'Paying for routine cold-chain warehouses while holding off on expensive surge fill-and-finish retainers aims for an Aristotelian middle ground between regional membership and fiscal restraint. It keeps your ministry in the room without over-committing taxpayers if neighbours trim their pledges.',
        moralCost:
          'Warehouses without contracted surge production look reassuring in a briefing deck and fail the exact week rapid dosing is actually needed.',
        philosopherVoice: 'aristotle',
      },
      'free-ride': {
        heading: 'Defer to Emergency Spot Buying',
        argument:
          'Keeping funds inside domestic health budgets puts immediate acute care first and avoids bankrolling a regional facility whose export pledges might snap under political pressure. With tight fiscal rules, holding onto national cash looks like the most practical way to protect domestic voters.',
        moralCost:
          'Pulling out weakens collective regional readiness and bets public lives on chaotic emergency spot markets where smaller or slower buyers get shut out.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Audit releases from the Northern Health Preparedness Union confirm full multi-year appropriations clearing regional finance ministries, paired with contracted fill-and-finish retainers at European plants. Treaty officials report that the pooled facility now has real surge capacity backed by binding distribution rules.\n\nPeacetime success brings its own political headache. With no outbreak in sight, your Treasury Oversight Board is already asking how many years taxpayers should pay to keep manufacturing lines sitting warm and idle.',
      mixedResponse:
        'Word from contract vaccine makers points to a half-hearted commitment from the Northern Health Preparedness Union. Member ministries funded baseline cold-chain depots and shared surveillance staff, then stopped short of signing multi-year surge manufacturing retainers.\n\nThat leaves your commission with an awkward choice: pay for the missing industrial backbone yourself, or match your neighbour\'s caution and live with a reserve that looks stronger on slides than in a real emergency.',
      defectiveResponse:
        'Northern Regional Finance Ministries have deferred their pooled reserve payments, pointing to domestic hospital pressures and leaning on ad-hoc national procurement plans instead. Logistics contractors say reserved surge slots are already being released back to commercial buyers.\n\nOn your own oversight board, fiscal directors argue that bankrolling an open-access vault alone just subsidises neighbours who refuse to pay their share. The pressure to retreat into national stockpiling is intense.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Paying alone can starve the health system you mean to protect',
        objectionBody:
          'Kant asks you to uphold open regional solidarity no matter what neighbouring treasuries do, yet health budgets have hard ceilings. If bankrolling an unreciprocated regional vault drains beds and staff from domestic emergency wards today, strict duty can leave overall public health worse off.',
        sharpQuestion:
          'Does a universal preparedness rule still make sense if going it alone leaves your own hospitals weaker before an outbreak even starts?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Regional probability tables hide who loses when panic hits',
        objectionBody:
          'Mill\'s utilitarian case counts expected deaths avoided across the whole region. In real emergencies, though, capitals routinely slap on export bans to look after their own voters first. Chasing aggregate efficiency without enforceable protection for smaller or harder-hit districts risks leaving the most exposed stranded.',
        sharpQuestion:
          'If an outbreak hits and neighbouring capitals shut their borders, who makes sure your regional reserve actually reaches the worst-hit areas?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Treaty clauses snap under panic without hard leverage',
        objectionBody:
          'John Rawls rightly puts high-risk patients and under-resourced districts at the centre of biosecurity design. Noble allocation clauses count for very little, though, if partner finance ministries withhold cash or keep national requisition powers in reserve. Without tough reciprocal terms, generosity invites free-riding.',
        sharpQuestion:
          'How do you protect vulnerable citizens if partner capitals treat your open-access pledge as their free insurance policy?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Half-funded readiness is theatre dressed up as caution',
        objectionBody:
          'Funding cold-chain warehouses without surge manufacturing retainers feels like sensible moderation in a budget review, yet an empty vault cannot vaccinate anyone. Hannah Arendt warns that bureaucratic half-measures let officials claim credit for preparedness while ducking responsibility for what happens next.',
        sharpQuestion:
          'Is co-funding baseline storage real prudence, or just a cheap way to look ready on paper without buying actual capacity?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite regional consensus is no substitute for real capacity',
        objectionBody:
          'Confucian harmony prizes smooth ministerial ties and joint communiques across neighbouring health systems, but pathogens do not care about diplomatic tact. Ducking hard fights with the Northern Union over missed funding tranches leaves real human safety undefended.',
        sharpQuestion:
          'Are you building lasting regional solidarity, or just keeping summits pleasant while the reserve empties out?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Centralised stockpiles can slow down nimble local response',
        objectionBody:
          'Hannah Arendt calls on public commissioners to back treaty-backed regional institutions, yet big centralised vaults sometimes lock money into platforms that do not match the next pathogen. Zhuangzi would ask whether fixating on one grand stockpile blinds ministries to adaptable local clinical networks.',
        sharpQuestion:
          'Are you building living public-health resilience, or erecting a rigid monument to the last emergency?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You held your opening public-health standard right through the budget cycle, refusing to let peacetime complacency or peer hesitation lower your bar. In biosecurity, the hardest call is paying visibly during a calm year so a chaotic one does not break the country. Whether neighbouring ministries match your commitment or come back in a hurry later, your commission leaves a clear benchmark behind.',
      revisedPrinciple:
        'As fiscal reality and partner behaviour came into focus, you revised your funding commitment before the multi-year budgets closed. Adjusting spend when neighbours step back accepts a plain truth: shared reserves need collective backing, not solo martyrdom. What remains to be seen is whether your revised plan keeps enough industrial readiness alive to rebuild a real regional compact before the next shock.',
      mandateLost:
        'The Treasury and Public Health Oversight Board pulled your mandate before the preparedness cycle settled, concluding that either the unreciprocated bill or the domestic shortfall had crossed the line. Peacetime readiness rarely wins applause when budgets are tight, yet nobody forgives its absence once alarms go off. Your successor inherits the same cold-chain ledger and the exact same trade-off.',
    },
    handCrafted: true,
  },

  'policy-debt-restructuring': {
    scenarioId: 'policy-debt-restructuring',
    motif: 'sovereign-ledger',
    kicker: 'Public Policy | Dispatch IV',
    subtitle: 'At a sovereign debt table, every basis point argued with creditors gets paid in clinics, schools, and wages.',
    leadPhilosophers: ['sen', 'machiavelli'],
    openingEssay: [
      'Nothing concentrates a finance ministry\'s mind like a sovereign bond redemption wall. As Lead Sovereign Debt Negotiator at the Treasury, you are sitting across from the Multilateral Official Creditor Secretariat with foreign reserves running thin, domestic banks loaded with government bonds, and a parliamentary fiscal recovery committee dissecting every draft term sheet. This is about far more than a refinancing calendar; it decides whether schools, clinics, and public payrolls stay funded over the next decade.',
      'The room runs on the blunt logic of an Ultimatum. Offering balanced maturity extensions alongside verifiable primary-balance targets can restore sustainability and keep market access alive, though it means selling painful domestic discipline to a worn-out parliament. Pushing for deep coupon relief, or threatening a unilateral moratorium, might wring out bigger concessions if creditors fear contagion. Push too hard, though, and talks collapse into disorderly default, frozen credit, and severe pain for ordinary households.',
      'Amartya Sen and Niccolo Machiavelli bring two clashing truths to the table. Sen insists macroeconomic deals have to be judged by what they do to human capabilities: a tidy debt-sustainability spreadsheet that starves health and education is a failure of justice, not a victory of arithmetic. Machiavelli replies that coordinated official lenders bound by comparability rules do not budge for moral speeches; they move when they see real leverage and a negotiator willing to walk to the edge.',
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Offer Balanced Maturity & Reform Deal',
        argument:
          'Putting proportional debt-service relief together with verifiable medium-term fiscal anchors treats creditors and citizens as stakeholders in a lasting recovery instead of enemies in a smash-and-grab. Through Sen\'s lens, keeping predictable market access protects public services from the wreckage of chaotic default.',
        moralCost:
          'Signing up to tight primary-balance targets brings immediate austerity at home, and MPs will accuse the Treasury of folding too quickly to foreign lenders.',
        philosopherVoice: 'sen',
      },
      'firm-offer': {
        heading: 'Press for Deep Coupon Relief',
        argument:
          'Pushing for big near-term cash-flow cuts while leaving official creditor seniority intact uses measured realism at the table. It tests how far the Official Creditor Secretariat will bend to avoid arrears without blowing up orderly restructuring.',
        moralCost:
          'Pressing right up against creditor comparability red lines drags talks across nervous redemption dates, widening borrowing spreads and rattling domestic banks.',
        philosopherVoice: 'aristotle',
      },
      'hardball-ultimatum': {
        heading: 'Issue Unilateral Moratorium Deadline',
        argument:
          'Demanding an immediate deep principal haircut backed by an open threat to halt scheduled payments applies Machiavellian leverage where polite diplomacy stalls. If the Official Creditor Secretariat blinks to stop regional contagion, the Treasury wins serious fiscal breathing room for domestic recovery.',
        moralCost:
          'If official creditors call your bluff, disorderly arrears freeze multilateral liquidity, dent domestic bank collateral, and hit ordinary households hard.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'The Multilateral Official Creditor Secretariat has come back with a constructive counter-offer, signalling room for longer maturities and modest grace periods so long as fiscal milestones stay independently monitored. Restructuring advisers say commercial bondholders are watching the official tone and easing off litigation threats.\n\nProgress at the table rarely buys calm in parliament, though. Vocal members of your Fiscal Recovery Committee are already arguing that an orderly compromise leaves too much debt service draining the budget for years.',
      mixedResponse:
        'The Official Creditor Sovereign Finance Board is keeping its offer tight and conditional. Its technical staff accept the need for cash-flow reprofiling, while senior delegates refuse headline principal cuts for fear of setting a precedent for other distressed borrowers.\n\nNegotiations are balanced on a narrow ledge: close enough to an orderly deal to keep domestic banks steady, yet tight enough that one misjudged threat could wreck months of drafting.',
      defectiveResponse:
        'The Multilateral Official Creditor Secretariat has dug in, circulating a stiff debt-sustainability template that demands steep front-loaded primary surpluses and offers almost no coupon relief. Back-channel word is that creditor finance ministries are under heavy domestic taxpayer pressure not to look soft.\n\nWith the bond redemption wall weeks away and parliament turning furious, every note passed across the table points either toward painful concession or straight into sovereign default.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'Honouring every old covenant can crush living citizens',
        objectionBody:
          'Kantian fidelity to sovereign contracts says debts freely signed must be paid without threats. Yesterday\'s borrowing choices cannot morally condemn today\'s citizens to shuttered clinics and schools, though. Treating creditor parity as an absolute law ignores the human reality behind the bond prospectus.',
        sharpQuestion:
          'When does keeping sovereign promises cross the line into gutting the basic capabilities of the public you serve?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Macro stability numbers hide who eats the austerity',
        objectionBody:
          'Utilitarian cases for fast, orderly restructuring focus on regional financial stability and aggregate growth. Fiscal consolidation packages almost always hit low-income households hardest when public transfers get cut. A deal that calms bond markets can still deepen domestic injustice.',
        sharpQuestion:
          'If your settlement steadies sovereign spreads by squeezing essential public services, whose good did you actually maximise?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Disorderly default hits the vulnerable worst of all',
        objectionBody:
          'Standing up to foreign creditors in the name of struggling citizens wins loud applause in parliament. When a moratorium sets off bank runs, import shortages, and a currency slide, wealthy elites move their money offshore while ordinary families take the blow. Defiance without an exit plan hurts the exact people it claims to defend.',
        sharpQuestion:
          'Can you actually protect vulnerable households if brinkmanship cuts the country off from trade finance and emergency liquidity?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Calculated pressure slides easily into bad-faith coercion',
        objectionBody:
          'Pushing for deep coupon relief while hinting at arrears looks like sharp Treasury realism, yet waving systemic contagion as a bargaining chip eats away at the good faith sovereign credit rests on. Once lenders view a finance ministry as opportunistic, future borrowing stays expensive for a generation.',
        sharpQuestion:
          'Where does tough sovereign advocacy end and bad-faith coercion begin?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Polite deference wins zero debt relief from creditor boards',
        objectionBody:
          'Confucian stewardship prizes dignified mutual respect between borrowers and multilateral lenders, but creditor secretariats answer to strict comparability rules and sceptical home parliaments. Too much politeness tells them your Treasury will swallow domestic austerity before risking a walkout.',
        sharpQuestion:
          'If creditors believe you will never walk away from an unfair template, why would they offer real relief?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Defending old credit norms can trap a country in repeat crises',
        objectionBody:
          'Hannah Arendt stresses responsibility for the international financial institutions that uphold sovereign trust. Creditor frameworks often move far too slowly to grant a real fresh start, though. Sticking rigidly to restructuring orthodoxy can lock a country into rolling crises decade after decade.',
        sharpQuestion:
          'Are you protecting a workable international financial order, or keeping an unsustainable debt cycle alive in its name?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You held your opening standard of sovereign stewardship through the final markup, refusing to let redemption-wall panic turn public finance into theatre. Creditors and citizens alike judge a treasury not only by the headline haircut, but by whether its word holds under serious stress. The next few years will show whether your steadiness built a floor for real recovery.',
      revisedPrinciple:
        'Faced with hard creditor red lines and domestic parliamentary heat, you shifted your bargaining line before the redemption deadline hit. Adjusting a sovereign stance under live market pressure recognises that neither abstract fiscal purity nor reckless defiance feeds a country. What counts now is whether the deal you landed buys real space for investment and institutional repair.',
      mandateLost:
        'The Parliamentary Fiscal Recovery Committee pulled your mandate before the debt package could close, unwilling to sign off on either the creditors\' austerity terms or the contagion risks of a harder fight. Sovereign restructuring is brutal because decades of accumulated bills land in a single parliamentary term. Your successor walks into the same bond calendar with the same narrow room to move.',
    },
    handCrafted: true,
  },

  'policy-strait-transit': {
    scenarioId: 'policy-strait-transit',
    motif: 'maritime-strait',
    kicker: 'Public Policy | Dispatch V',
    subtitle: 'In a narrow shipping channel, one misread signal turns a customs row into a global supply freeze.',
    leadPhilosophers: ['arendt', 'machiavelli'],
    openingEssay: [
      'On the charts in the national situation room, the contested strait looks deceptively thin: a few nautical miles of deep water carrying grain bulkers, liquefied gas tankers, and container ships bound for two continents. As National Maritime Security Coordinator, you know narrow water concentrates national pride just as tightly as cargo tonnage. The Eastern Straits Coastal Directorate has started enforcing unilateral boarding and inspection rules, testing international transit law and your government\'s nerve.',
      'Maritime brinkmanship follows the blunt rules of Hawk-Dove escalation. Accepting joint traffic de-escalation and sending inspection claims to international arbitration keeps war-risk insurance affordable and food and energy moving, though critics at home will say you folded under pressure. Sending visible naval escorts asserts freedom of navigation if the coastal directorate blinks. If neither side turns, one collision or warning shot can freeze global shipping and push up prices for millions of households.',
      'Hannah Arendt and Niccolo Machiavelli mark the two sides of this bridge. Arendt reminds officials that institutional responsibility means guarding the fragile fabric of international law against the momentum of escalation, refusing to let bureaucratic pride spark a disaster. Machiavelli delivers the colder geopolitical warning: in contested waters, giving way to unilateral force rarely buys peace; it just teaches an ambitious coastal authority to raise the toll next month.',
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Accept Joint Traffic De-Escalation',
        argument:
          'Routing ships through shared international lanes while referring inspection claims to maritime arbitration puts Arendt\'s commitment to lawful public order ahead of theatrical force. De-escalation protects merchant crews, keeps hull insurance viable, and stops a local customs row from choking global grain and energy flows.',
        moralCost:
          'Accepting interim traffic protocols looks conciliatory in the face of unilateral coastal pressure, inviting backlash at home and encouraging further creeping claims from the Eastern Straits Directorate.',
        philosopherVoice: 'arendt',
      },
      'escalate-hawk': {
        heading: 'Enforce Armed Escort Transit',
        argument:
          'Backing right of passage with visible naval escorts uses Machiavellian deterrence to show that vital international sea lanes cannot be fenced off by local decree. If the Eastern Straits Sovereign Defence Committee backs down to avoid a clash, freedom of navigation holds decisively.',
        moralCost:
          'If both sides hold course in cramped water, one miscalculation between patrol craft risks casualties, soaring war-risk surcharges, and a long maritime closure.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Traffic reports show the Eastern Straits Coastal Directorate has pulled back its most aggressive inspection cutters, letting commercial ships use standard separation lanes while its lawyers engage with international arbitration. London marine underwriters have already paused threatened war-risk rate hikes.\n\nCalm water does not end strategic rivalry, though. Hawks on your National Security Council warn that the Directorate\'s restraint may come down to short-term port revenues rather than genuine acceptance of transit law.',
      mixedResponse:
        'Patrol notices from the strait point to calibrated harassment. The Eastern Straits Coastal Directorate is letting flagship energy tankers pass cleanly, while its coastguard cutters shadow mid-sized dry-bulk carriers and hand out selective boarding delays.\n\nThat leaves your office on a knife-edge: too measured to justify a full naval showdown, yet too disruptive to shrug off without losing the trust of charterers and allied capitals.',
      defectiveResponse:
        'The Eastern Straits Coastal Directorate has raised the stakes, putting extra armed coastguard cutters across the main channel and issuing formal notices blocking vessels that refuse local inspection fees. Marine insurers immediately widened war-risk spreads, and several dry-bulk operators have anchored outside the strait.\n\nIn your situation room, naval commanders and trade officials want an unmistakable answer. Two coastal authorities are now steaming toward the same narrow lane, watching to see who blinks first.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Legal purity is thin armour in contested waters',
        objectionBody:
          'Kantian fidelity to non-coercive maritime norms treats international law as if it enforces itself. Freedom of navigation has only ever lasted where states backed it with credible presence. If principled restraint lets the Eastern Straits Directorate normalise arbitrary tolls, your caution hollows out the very law you respect.',
        sharpQuestion:
          'What authority is left in international transit law if only one side feels bound to obey it?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Short-term shipping calm can hide long-term legal decay',
        objectionBody:
          'Utilitarian maths favours immediate de-escalation because open lanes keep grain prices flat and insurers happy this month. Appeasing unlawful maritime claims, however, sets a precedent that destabilises other chokepoints around the world. Ducking friction today can multiply disorder tomorrow.',
        sharpQuestion:
          'Are you securing the widest public good, or trading away durable maritime law for one calm season of shipping?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Food-importing nations need open straits, not polite speeches',
        objectionBody:
          'John Rawls points you toward merchant crews and food-importing households exposed to shipping shocks. A strait stuck permanently under arbitrary nationalist tolls taxes those exact people indefinitely, though. Sometimes stopping coercion early is the only way to keep vital corridors truly open.',
        sharpQuestion:
          'Which risk weighs heavier: a sharp naval stand-off today, or permanent exposure to political blackmail over food lanes?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Controlled brinkmanship assumes sailors and radios never slip',
        objectionBody:
          'Aristotelian prudence suggests you can dial naval presence right up to the edge of conflict without crossing it. Narrow channels at night leave almost no room for human error or a hot-headed radio call, though. Hannah Arendt warns that leaders routinely overestimate their control once armed ships close distance.',
        sharpQuestion:
          'Where does calibrated deterrence turn into reckless gambling with civilian crews and regional peace?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Diplomatic calm must not rubber-stamp arbitrary tolls',
        objectionBody:
          'Confucian stewardship prizes mutual restraint and face-saving talks between neighbouring coastal authorities. Smooth accommodation can easily legitimise unfair port fees and selective harassment of smaller flag states, though. Real security needs transparent rules, not just lowered voices.',
        sharpQuestion:
          'Does chasing bilateral calm protect universal transit rights, or just keep the louder coastal power happy?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'National pride often wears the uniform of institutional duty',
        objectionBody:
          'Hannah Arendt calls on security coordinators to stand guard over international norms, yet states have marched into needless crises for centuries insisting prestige equals order. Zhuangzi would ask whether flexing warships over a contested inspection rule defends global law or simply flatters domestic pride.',
        sharpQuestion:
          'Are you upholding a vital international institution, or mistaking national vanity for strategic necessity?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You steered the maritime crisis without abandoning the standard of lawful restraint or strategic resolve you set before the first patrol notice landed. In security coordination, where every move plays out under public glare, steady judgement is often the best guard against miscalculation. Merchant fleets and foreign ministries both take note of an office that holds its compass when the channel narrows.',
      revisedPrinciple:
        'As coastguard deployments and insurance spreads moved in real time, you adjusted your maritime posture to deal with the channel as it actually was, not as peacetime treaties drew it. Changing course during a live stand-off is normal statecraft, so long as tactical flexibility does not blur long-term legal clarity. The real test is whether the lanes stay peaceful and genuinely open once the headlines move on.',
      mandateLost:
        'The National Security and Trade Continuity Council withdrew its backing before the transit dispute settled, unable to square the risks of diplomatic concession with those of naval escalation. Maritime security sits on an unforgiving ridge where caution reads as weakness and firmness reads as provocation. Ships are still moving through the strait tonight, under a new coordinator facing the same narrow water.',
    },
    handCrafted: true,
  },

  'policy-central-bank-guidance': {
    scenarioId: 'policy-central-bank-guidance',
    motif: 'anchor-pendulum',
    kicker: 'Public Policy | Dispatch VI',
    subtitle: 'Once inflation expectations start to drift, soothing words burn credibility faster than rate hikes can rebuild it.',
    leadPhilosophers: ['kant', 'aristotle'],
    openingEssay: [
      'Ahead of national wage rounds and a heavy sovereign gilt calendar, the monetary policy briefing book looks ugly. Supply-driven price rises have started bleeding into core services and household expectations, while primary bond dealers are combing through every adjective in your minutes for signs of flinching. As Deputy Governor for Monetary Stability, you have to defend the inflation anchor while the Sovereign Fiscal and Debt Management Office juggles coalition spending promises.',
      'Central banking is textbook costly signalling. Pre-emptive rate rises and binding balance-sheet guardrails hurt short-term growth and push up government debt-service bills, yet they prove price stability is not up for negotiation. Issuing stern forward guidance while sitting on your hands, or smoothing awkward forecast upgrades until after debt auctions clear, buys brief political calm at the risk of losing market trust and needing a far harsher squeeze later.',
      'Immanuel Kant and Aristotle sit at the heart of monetary credibility. Kant treats institutional honesty as non-negotiable: massaging forecasts to help a treasury auction uses bondholders, workers, and savers as tools to be managed instead of citizens entitled to the truth. Aristotle adds the discipline of character: credibility is not a clever speech delivered in a crisis, it is a habit built through steady, proportionate action over time.',
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Commit Pre-Emptive Tightening & Guardrails',
        argument:
          'Delivering early rate rises alongside published balance-sheet milestones puts Kantian candour into practice by backing words with costly action. Locking down inflation expectations early shields wage earners and savers from the slow rot of currency distrust, even when slower growth is politically unpopular.',
        moralCost:
          'Tightening early squeezes mortgage holders, cools hiring, and sparks open friction with the Cabinet Economic Committee over rising gilt refinancing bills.',
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Issue Vigilant Forward Guidance',
        argument:
          'Publishing tough policy minutes and conditional warnings while holding rates flat aims for an Aristotelian balance between premature austerity and complacency. It gives supply shocks room to fade while signalling you will act if wage deals break higher.',
        moralCost:
          'If bond desks and unions decide stern speeches are replacing real action, term premia widen and credibility leaks away behind polished prose.',
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Smooth Headline Forecast Revisions',
        argument:
          'Highlighting benign core numbers and holding back uncomfortable inflation upgrades until after gilt auctions clear aims to stop disorderly bond volatility during a tight fiscal window. In short-term crisis management, heading off an immediate market wobble can look like defending financial stability.',
        moralCost:
          'Editing official forecasts to smooth treasury issuance breaks public trust and sets up a brutal credibility reckoning once shop prices expose the gap.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'The Sovereign Fiscal and Debt Management Office has matched your monetary stance with rare discipline, publishing a tighter medium-term issuance calendar and accepting independent fiscal watchdog baselines without public grumbling. Primary dealers report healthier gilt auction cover and steadier long-dated inflation expectations.\n\nCoordinated restraint brings its own political heat. Coalition backbenchers and regional business groups are already warning that joint monetary and fiscal tightness will choke off investment just as household budgets feel the pinch.',
      mixedResponse:
        'The Treasury is sending split messages. Debt managers publicly praise central-bank independence, while coalition spending pledges keep creeping wider around the edges of the budget, leaving independent watchdogs flagging bigger medium-term borrowing.\n\nYour Monetary Policy Court is stuck in an awkward grey area: fiscal policy is neither openly reckless nor properly aligned, forcing you to judge whether tough words still hold the anchor or whether bond desks are testing your nerve.',
      defectiveResponse:
        'The Sovereign Fiscal and Debt Management Office has pushed ahead with unfunded spending pledges right before heavy gilt auctions, while senior treasury briefings hint openly that the central bank should look through inflation to protect growth. Term premia have jumped across the yield curve, and unions are marking up their opening wage claims.\n\nInside the Monetary Policy Court, any hope of painless consensus is gone. Bond desks will test every line of your next statement the second it hits the wires to see if independence still holds.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Orthodox toughness can trigger an avoidable recession',
        objectionBody:
          'Kant demands strict fidelity to your statutory inflation remit regardless of political pain, yet supply-driven price shocks do not come from overheating wages. Hiking hard to prove institutional purity can push sound firms into insolvency and put ordinary workers out of jobs without fixing the supply bottleneck.',
        sharpQuestion:
          'If your costly signal anchors bond yields by engineering an unnecessary downturn, did you serve the public or just protect central-bank prestige?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Calming markets does not excuse doctoring public truth',
        objectionBody:
          'Defending smoothed forecasts because they steady gilt auctions and protect short-term stability treats public honesty as a disposable tool. Once citizens and bondholders suspect the central bank trims awkward numbers for treasury convenience, the foundation of fiat trust cracks.',
        sharpQuestion:
          'Would any public institution stay trustworthy if it edited its own forecasts whenever candour got inconvenient?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Runaway prices and harsh rates both hurt exposed families',
        objectionBody:
          'John Rawls asks you to judge monetary policy from the perspective of low-income households with zero financial cushion. Those families are caught between two fires, though: unchecked inflation eats into groceries and rent every week, while sharp rate hikes threaten jobs and variable housing bills.',
        sharpQuestion:
          'Which injury will you answer for first: the steady regressive bite of persistent inflation, or the sharp shock of tighter credit?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Stern rhetoric easily turns into institutional evasion',
        objectionBody:
          'Issuing tough minutes while leaving rates untouched feels like Aristotelian balance inside a split committee. Monetary history is packed with central banks that talked tough while inflation baked itself into wage contracts, though. Hannah Arendt warns that polished caution often masks a refusal to own an unpopular decision.',
        sharpQuestion:
          'How are markets supposed to tell the difference between patient judgement and simple reluctance to act?',
      },
      'relational-harmony': {
        challenger: 'kant',
        objectionHeading: 'Cosy alignment with the Treasury wrecks independence',
        objectionBody:
          'Confucian harmony values smooth coordination between monetary and fiscal arms of state, yet central-bank independence exists precisely because elected treasuries live under constant spending pressure. Putting cordial relations with the Cabinet Economic Committee first risks handing price stability over to the electoral calendar.',
        sharpQuestion:
          'When fiscal ambition collides with price stability, does institutional harmony mean cooperation or surrender?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'A narrow remit does not cover your whole economic duty',
        objectionBody:
          'Hannah Arendt stresses strict loyalty to the constitutional role of your office, yet Amartya Sen reminds us that economic institutions exist to widen human freedom and security, not just to hit one statistical target. Treating the inflation print in isolation from jobs and household resilience mistakes technical compliance for public stewardship.',
        sharpQuestion:
          'Does guarding your statutory remit mean tuning out the broader human fallout of how you hit the number?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the credibility test through without dropping the standard of candour and stewardship you set before the gilt calendar peaked. In central banking, trust takes decades of unglamorous calls to build and a single afternoon of evasion to blow up. Whether growth softens or yields settle, your Monetary Policy Court leaves a clear record of what its word was worth under pressure.',
      revisedPrinciple:
        'Shifting fiscal signals and live bond-market strain pushed you to adjust your monetary stance before expectations slipped further. Aristotle himself knew that practical judgement in office means reading live evidence instead of reciting last month\'s minutes. The real verdict on your pivot will show up in next year\'s wage deals and whether markets still take the bank\'s guidance at face value.',
      mandateLost:
        'The Monetary Policy and Financial Stability Court lost confidence in your line before the inflation cycle turned, squeezed between markets demanding harder anchors and ministers resisting tighter credit. Monetary leadership always sits across clashing time horizons, where every rate decision creates visible losers today to protect invisible stability tomorrow. The anchor stays contested, now in another pair of hands.',
    },
    handCrafted: true,
  },

  'policy-offshore-wind-tender': {
    scenarioId: 'policy-offshore-wind-tender',
    motif: 'offshore-turbines',
    kicker: 'Public Policy | Dispatch VII',
    subtitle: 'When sovereign bidders chase seabed leases at any price, the auction stalls the very transition it meant to fund.',
    leadPhilosophers: ['mill', 'zhuangzi'],
    openingEssay: [
      'Beyond the North Sea shipping lanes, prime seabed zones with steady wind and workable grid connections have become some of the hottest public assets in Europe. As Chief Auction Commissioner at Crown Maritime Energy, you are putting sealed bids up against the Nordic Offshore State Consortium, a state-backed developer with deep pockets and sweeping clean-energy targets. Every envelope sealed in this tender locks in exchequer receipts, turbine supply chains, and household power bills for decades.',
      'Offshore leasing carries the classic trap of a Sealed-Bid Auction when industrial costs are moving fast. Tying bids strictly to bankable turbine and cable-vessel cost curves means winning sites actually get built on time and deliver affordable clean power, though you risk losing prime acreage and angering an Exchequer Infrastructure Revenue Committee hungry for big headline option fees. Bidding hard to sweep the best plots wins applause on auction night, then invites the winner\'s curse: inflated fees that end in delays, renegotiation, or costly strike-price bailouts once steel and vessel rates climb.',
      'John Stuart Mill and Zhuangzi make an unexpectedly sharp pair for a maritime tender. Mill looks past auction-night headlines to millions of ratepayers and the climate ledger: a public concession only succeeds if it puts real, bankable gigawatts of clean power onto the grid at fair cost. Zhuangzi adds an older warning about acquisitive fever: grabbing greedily for every prime zone turns a win into a trap, while letting an overpriced parcel pass leaves you strong enough to build properly.',
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Anchor Bids to Bankable Cost Curves',
        argument:
          'Capping option fees strictly at verified turbine-supply and grid-connection baselines puts Zhuangzi\'s restraint to work, refusing to let sovereign rivalry turn clean energy into an unbuildable balance-sheet mess. Letting inflated plots go keeps capital free for real steel in the water instead of paper headlines.',
        moralCost:
          'Strict cost-curve discipline risks handing prime North Sea seabed zones to the Nordic Consortium, drawing heavy fire from the Exchequer Infrastructure Revenue Committee.',
        philosopherVoice: 'zhuangzi',
      },
      'market-bid': {
        heading: 'Track European Clearing Benchmarks',
        argument:
          'Pitching bids in line with prevailing North Sea lease valuations and balanced inflation indexation aims for Mill\'s greatest shared good: fair revenue for the Exchequer alongside workable build economics for ratepayers. It keeps Crown Maritime Energy competitive without losing touch with commercial reality.',
        moralCost:
          'Matching European benchmarks still leaves projects exposed if specialist vessel shortages or higher interest rates push real build costs past consensus.',
        philosopherVoice: 'mill',
      },
      'overbid-blitz': {
        heading: 'Bid Aggressively to Sweep Prime Zones',
        argument:
          'Putting headline option fees well above build-cost baselines tries to lock rival state-backed developers out of the best wind corridors and secure long-term national energy sovereignty. In finite coastal waters, grabbing prime acreage first can look like the only way to guarantee strategic scale.',
        moralCost:
          'Winning through overbidding drives up strike prices, strains public finances, and risks stalled construction or forfeiture rows when turbine supply chains tighten.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Soundings from turbine makers and cable-laying vessel operators suggest the Nordic Offshore State Consortium is bidding with unexpected valuation discipline. Despite deep sovereign backing, its transition ministry looks chastened by recent offshore write-downs elsewhere in Europe and is pricing bids around realistic delivery curves.\n\nSensible restraint from a state-backed rival opens the way for a bankable North Sea build-out. It also sparks an obvious temptation inside your revenue committee: if Nordic is holding back, a sharper bid could sweep the premier zones and deliver a headline windfall.',
      mixedResponse:
        'Market intelligence around the Nordic Consortium points to a middle line. Sovereign guarantee disclosures show plenty of headroom to match prevailing European clearing benchmarks, though treasury advisers in the Nordic ministry have resisted signing off on an open-ended bidding war.\n\nYour commission sits right at the sealed-tender turning point: close enough to bankable clearing value to build responsibly, yet close enough to competitive nerves that a small slip costs either prime seabed or future project viability.',
      defectiveResponse:
        'Channel checks across European offshore supply chains confirm the Nordic Offshore State Consortium has secured expanded sovereign guarantees to sweep the premier North Sea zones regardless of near-term turbine congestion. Its ministry looks set on locking up strategic clean-energy territory first and dealing with cost overruns later.\n\nInside the Exchequer Infrastructure Revenue Committee, pressure is building not to be outbid on national seabed. The tender now comes down to what you fear more: losing acreage today, or presiding over stranded, overpriced wind farms tomorrow.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Rigid cost formulas can miss the public stakes of control',
        objectionBody:
          'Kantian adherence to strict valuation rules treats your internal baseline as an untouchable line, yet if a foreign state consortium sweeps every prime domestic seabed corridor, national energy planning and grid integration get much harder. Sticking faithfully to a spreadsheet does not automatically protect public energy resilience.',
        sharpQuestion:
          'If clinging to your cost curve hands the best North Sea wind zones to a rival state consortium, have you really kept your public trust?',
      },
      'greatest-shared-good': {
        challenger: 'zhuangzi',
        objectionHeading: 'Overreaching for green scale can stall the transition itself',
        objectionBody:
          'Mill\'s utilitarian push for rapid offshore capacity can tempt commissioners to stretch option fees in the name of climate leadership, yet stalled, bankrupt wind tenders produce zero clean electricity. Zhuangzi points out that forcing grand results past natural limits breaks the very vessel meant to carry them.',
        sharpQuestion:
          'Does winning an overpriced seabed concession speed up decarbonisation, or just swap real turbines for years of renegotiation?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Giving up prime wind sites still leaves households exposed',
        objectionBody:
          'John Rawls asks you to shield low-income electricity consumers from inflated strike prices caused by auction fever. Walking away from the most productive wind corridors pushes domestic grids onto pricier marginal generation, though. Financial restraint alone does not cut winter heating bills if cheaper clean supply never arrives.',
        sharpQuestion:
          'How do you protect ordinary ratepayers if caution leaves the country leaning on costlier backup power?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Following market benchmarks can disguise group folly',
        objectionBody:
          'Tracking prevailing European clearing prices sounds admirably sensible in a treasury briefing, yet offshore auctions have repeatedly watched entire sectors bid past buildable economics together. Copying consensus valuations does not make a bad bid responsible; it just ensures you fail in respectable company.',
        sharpQuestion:
          'Are you using independent public judgement, or hiding behind European benchmarks so nobody can blame your bid alone?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Cosy sovereign accommodation can shortchange taxpayers',
        objectionBody:
          'Confucian restraint values balanced coexistence between neighbouring North Sea energy authorities, yet a sealed public concession exists to get fair value for a shared national asset. Too much unspoken deference between state bidders risks underpricing public seabed needed to fund wider infrastructure.',
        sharpQuestion:
          'Where does disciplined valuation end and comfortable underpricing at the taxpayer\'s expense begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Sweeping every parcel can turn a steward into a hostage',
        objectionBody:
          'Hannah Arendt reminds public commissioners that energy infrastructure carries generational duty beyond annual revenue tables, yet institutional pride easily turns into territorial obsession. Winning every contested North Sea zone on punishing terms locks the public balance sheet into years of supply-chain vulnerability.',
        sharpQuestion:
          'Does responsible stewardship mean claiming the biggest map, or keeping the freedom to deliver clean power that actually gets built?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You sealed Crown Maritime Energy\'s final tender without dropping the valuation discipline or public-interest lens you set before the envelopes opened. In big state auctions where political prestige routinely drowns out engineering maths, holding a steady compass is rare. Long after the option-fee press releases are forgotten, turbines actually turning offshore will deliver the real verdict.',
      revisedPrinciple:
        'Reading the competitive heat from the Nordic Consortium and the mood at the Exchequer, you adjusted your bidding line before the tender closed. Shifting valuation boundaries under live sovereign competition captures the real tug-of-war between dodging the winner\'s curse and defending strategic energy assets. The true test of your pivot is whether steel goes into the water on time without dumping auction fever onto household bills.',
      mandateLost:
        'The Exchequer Infrastructure Revenue Committee pulled its support before the concession strategy could play out across the build cycle, unhappy with either the lost seabed acreage or the fiscal risk left on the books. Public auctions for finite natural resources always sit between impatient revenue targets and slow industrial reality. Your departure leaves the North Sea horizon waiting on a successor to solve the same tough equation.',
    },
    handCrafted: true,
  },
};

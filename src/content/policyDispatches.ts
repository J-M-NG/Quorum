import type { EditorialDispatch } from '../engine/types';

export const POLICY_DISPATCHES: Record<string, EditorialDispatch> = {
  'policy-carbon-tariff': {
    scenarioId: 'policy-carbon-tariff',
    motif: 'carbon-border',
    kicker: 'Public Policy | Dispatch I',
    subtitle: 'Prove this border tax is about cutting carbon, not dressing up protectionism in green paint.',
    leadPhilosophers: ['kant', 'sen'],
    openingEssay: [
      'Home-grown steelworks and chemical plants have paid rising carbon bills for years. Now MPs want you to stop cheaper, dirtier imports from undercutting local factories. As trade chief, you have a border tax sitting on your desk, and it is half climate tool, half diplomatic trap.',
      'You have two clear options. Accept checked carbon prices from the Continental Trade Directorate, and trade keeps flowing while climate rules hold. Slap a solo tax on heavy imports, and you calm angry steel towns and impatient ministers. The risk is obvious: a tit-for-tat trade fight that slows down green tech.',
      'Immanuel Kant and Amartya Sen pull in different directions here. Kant asks a simple test: would you accept this exact border rule if every partner used it on you? Sen cares more about real lives. A climate rule only works if it cuts carbon without wrecking livelihoods on either side of the border.',
    ],
    positionEssays: {
      cooperate: {
        heading: 'Accept Checked Carbon Rules',
        argument:
          'Waiving the border tax when a partner proves real carbon pricing keeps climate policy honest. In Kant\'s terms, you set a fair rule both sides can live with, so trade stays open and carbon checks still bite.',
        moralCost:
          'If the Continental Directorate hands out free carbon passes behind closed doors, your local steelworks take the hit and ministers will blame you.',
        philosopherVoice: 'kant',
      },
      defect: {
        heading: 'Impose a Solo Border Tax',
        argument:
          'Taxing heavy imports faces a plain political fact: voters will drop climate action if local mills close while foreign rivals dodge the bill. For Sen, keeping factories running protects real jobs while industry cleans up.',
        moralCost:
          'Going it alone invites quick payback from the Continental Trade Council, turning climate policy into a tariff war that raises prices for everyone.',
        philosopherVoice: 'sen',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Talks with the Continental Trade Directorate have brought a shared carbon log onto the table. They offer to phase out free factory passes if you waive border taxes for certified firms. Industry groups on both sides sound relieved.\n\nGood diplomacy rarely buys patience at home. Your cabinet committee already worries that waivers will leave local furnaces exposed when steel prices dip.',
      mixedResponse:
        'The Continental customs union is sending mixed signals. Its leaders praise shared carbon rules in speeches, while its border teams add slow paperwork that holds up your chemical exports without naming a new tax.\n\nYour team is stuck in the middle. Cooperation looks fine on paper, while your factories face lopsided delays at the port.',
      defectiveResponse:
        'The Continental Trade Directorate struck first. Under pressure from its own plant lobbies, it put a solo border tax on imported steel and chemicals. Your exporters already report stuck shipments and shrinking margins.\n\nBack in Whitehall, ministers want payback tariffs before output falls further. Talks about shared climate rules have turned into a test of nerve.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'A neat rule can still hurt struggling towns',
        objectionBody:
          'Kant wants one clean rule for everyone, no matter the local fallout. Carbon costs never land evenly, though, and closing steelworks before new jobs arrive can turn voters against climate action for good.',
        sharpQuestion:
          'What is a fair rule worth if the towns paying for it walk away from climate policy?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Trade maths can hide plain protectionism',
        objectionBody:
          'Spreadsheets can justify either open waivers or steep taxes depending on whose profits you count first. Treat border rules as a dial for local votes, and every bloc will bend its climate standards whenever lobbies shout.',
        sharpQuestion:
          'If every country rewrites climate rules when local numbers dip, how can any global standard last?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Goodwill at customs will not save a steelworks',
        objectionBody:
          'John Rawls asks you to put factory workers and poorer families first. Staying open on your own will not make a rival bloc play fair, though, and if they think you will never hit back, your plants become easy targets.',
        sharpQuestion:
          'How do you shield steel towns if the other side assumes you will never retaliate?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Red tape hides real political choices',
        objectionBody:
          'Aristotle favours a careful middle ground over blunt fights. In trade, though, officials often use technical checks to block imports without admitting it, and Hannah Arendt warns that burying choices in paperwork kills public trust.',
        sharpQuestion:
          'Are you showing good judgement, or hiding a trade barrier behind customs forms?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Polite summits do not cut carbon',
        objectionBody:
          'Confucius values steady ties and saving face between neighbours. Warm statements do not pull carbon out of the air, though, and tolerating weak audits just to keep the peace makes the climate pay the price.',
        sharpQuestion:
          'Does keeping talks friendly actually cut factory emissions, or just delay real checks?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Old trade panels can become dead weight',
        objectionBody:
          'Hannah Arendt urges officials to protect shared trade rules as vital public groundwork. Panels built for an older world often move too slowly for climate change, though, stalling action while emissions keep rising.',
        sharpQuestion:
          'Are you defending useful rules, or clinging to old habits while the climate clock runs down?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stuck to your trade and climate line from start to finish, refusing to let parliamentary noise rewrite your terms. Partners judge a ministry by what it does under stress, and your consistency sets a clear mark for future talks.',
      revisedPrinciple:
        'Border delays and pressure from home factories forced a rethink, so you adjusted before a tidy theory caused real closures. Sen would respect putting livelihoods beside formal rules, though now you must prove the shift stays tied to real carbon cuts.',
      mandateLost:
        'The cabinet committee pulled its backing before your plan could play out, unwilling to stomach either plant losses or a wider trade fight. Trade sits right between local seats and foreign deals, and ministers rarely forgive a gap between the two.',
    },
    handCrafted: true,
  },

  'policy-grid-compact': {
    scenarioId: 'policy-grid-compact',
    motif: 'grid-pylons',
    kicker: 'Public Policy | Dispatch II',
    subtitle: 'Two neighbouring capitals must decide whether to share a power link or hoard backup plants at home.',
    leadPhilosophers: ['confucius', 'machiavelli'],
    openingEssay: [
      'Survey stakes for a cross-border power link have sat in a windy valley for ten years. As head of Energy Security, you now hold the budget for that line and a shared backup deal with the Danube Energy Authority. On pure engineering, pooling power is a clear win: it smooths out wind and solar swings and keeps winter bills lower.',
      'Power is never just another trade item, though. It keeps hospitals lit and governments in office during a cold snap. If both capitals fund the link and honour the rules, both get a stronger, cheaper grid. If you pay up while Danube retreats to local gas plants, you are left with wasted cables and awkward exposure.',
      'Confucius and Niccolo Machiavelli frame this trust test. Confucius says lasting stability grows when neighbours keep their word and build together. Machiavelli is blunter: any minister who leaves national power supply at the mercy of a foreign vote mistakes goodwill for safety.',
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Fund the Shared Power Link',
        argument:
          'Backing the cross-border cable with public money turns Confucian trust into steel and wire. If both sides hold their nerve, the linked grid gives better winter backup and lower bills than separate plants ever could.',
        moralCost:
          'Going first risks wasted public money and tight power supplies if Danube cuts the link during a freeze.',
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Build Home Backup Plants',
        argument:
          'Spending the budget on local gas and battery plants follows Machiavellian self-reliance: no foreign parliament can turn off your lights. When a neighbour\'s politics look shaky, owning your own power gives you immediate control.',
        moralCost:
          'Going solo throws away the bigger savings of a shared grid, locking both countries into higher carbon and pricier winter power.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Budget papers from the Danube Energy Authority confirm full approval for its half of the power link, backed by firm sharing rules. Suppliers say Danube has already booked cables and cleared routes.\n\nA paper promise is turning into real steel. Even so, your Treasury and grid watchdog are watching closely, knowing one winter price spike will revive doubts about relying on a neighbour.',
      mixedResponse:
        'Word across the border shows Danube playing both sides. Its energy officials still praise the shared power link at summits, while its parliament has set aside extra cash for old local power stations.\n\nYou are halfway into a huge project with a partner who will not show its hand. Pushing ahead might lock them in, while holding back could make them walk away.',
      defectiveResponse:
        'Danube\'s parliament has voted to put local backup plants first, putting its share of the cross-border cable on hold. The message is clear: Danube picked going alone over shared security.\n\nInside your Treasury, budget hawks are already drafting papers to scrap the link and build home plants instead. Matching their retreat looks safe, even if both countries end up paying more.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Keeping faith will not keep the lights on in January',
        objectionBody:
          'Kant\'s loyalty to a shared promise reads well in a treaty, but grids run on live power, not good intentions. If you lock into the link while Danube keeps a switch to cut you off, principle leaves your own citizens in the dark.',
        sharpQuestion:
          'How do you defend sticking to a shared deal if a neighbour pulls the plug in a deep freeze?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Regional averages hide sharp local pain',
        objectionBody:
          'Utilitarian models rightly show lower bills across a linked region. Averages do not heat rural homes or clinics if the line jams during a shortage, though, and the worst failures hit people with no backup.',
        sharpQuestion:
          'Who pays the real price if chasing regional savings leaves home reserves too thin in a crisis?',
      },
      'protect-the-vulnerable': {
        challenger: 'mill',
        objectionHeading: 'Playing it safe taxes every poorer household',
        objectionBody:
          'Keeping power at home in the name of safety sounds careful, until duplicate backup plants push up electricity bills for years. John Stuart Mill would point out that fear-driven isolation locks struggling families into higher bills just to avoid a manageable risk.',
        sharpQuestion:
          'Are you truly shielding poorer families, or charging them extra every month for political comfort?',
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Waiting for proof kills the trust to build anything',
        objectionBody:
          'Demanding ironclad proof from Danube before spending cash passes for caution in Whitehall. Across the border, though, hesitation looks like getting ready to quit, and Confucius warns that when neither side dares move first, both settle for worse.',
        sharpQuestion:
          'If both capitals wait for total certainty, who is to blame when the shared grid never gets built?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Friendly summits are not backup power',
        objectionBody:
          'Confucius values patient goodwill between neighbours, but energy ministers answer to voters during blackouts, not to regional dinners. Banking on warm talks with Danube without tough penalties leaves your grid exposed if their politics turn inward.',
        sharpQuestion:
          'What happens to neighbourly goodwill when both capitals face a power crunch on the same night?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Giant projects can trap you in yesterday\'s tech',
        objectionBody:
          'Hannah Arendt urges leaders to build shared systems that outlast election cycles. Huge power lines also lock up billions for decades, though, and Zhuangzi would ask if rigid pylons blind you to nimbler local batteries and storage.',
        sharpQuestion:
          'Are you building vital public groundwork, or tying taxpayers to a rigid project while energy tech moves on?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the power deal through without dropping the security standard you set at the start. Power lines outlast several parliaments, and a steady hand builds trust you cannot invent in a crisis.',
      revisedPrinciple:
        'When budget news and politics shifted across the border, you adjusted your plan to match reality. Changing course when a partner wavers is not weakness when the lights are at stake, though neighbours will remember how firm your word proved.',
      mandateLost:
        'The Treasury and grid watchdog pulled their backing before the plan could settle, deciding the wasted money or higher bills had gone too far. Energy policy always sits between overpaying to go alone and trusting too much across a border.',
    },
    handCrafted: true,
  },

  'policy-pandemic-stockpile': {
    scenarioId: 'policy-pandemic-stockpile',
    motif: 'vaccine-vault',
    kicker: 'Public Policy | Dispatch III',
    subtitle: 'In calm years, an idle vaccine reserve looks like waste; in an outbreak, it is all that matters.',
    leadPhilosophers: ['rawls', 'mill'],
    openingEssay: [
      'The charts in the health planning unit look calm. No new virus is on the front pages, hospitals are busy with routine winter backlogs, and every finance ministry wants to cut spending. As head of Health Preparedness, you must decide how much cash to put into a shared regional vaccine reserve with the Northern Health Union.',
      'Pandemic readiness is a classic shared-cost trap. Full funding pays for standby factory lines and fair sharing rules so doses arrive fast when a crisis hits. Paying only for basic cold storage, or waiting to buy in a rush, frees up cash for hospital wards today. If too many neighbours hold back, though, the shared vault empties out and everyone scrambles in a panic.',
      'John Rawls and John Stuart Mill spell out the stakes. Rawls asks what sharing treaty you would write without knowing if your country gets hit first or sits at the back of the queue. Mill uses plain maths: steady, modest insurance in calm years prevents massive loss of life and shutdowns later.',
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Fund Full Standby Production',
        argument:
          'Paying for multi-year funding and fair sharing puts Rawlsian fairness into action before panic starts. On Mill\'s maths, keeping factory lines ready now prevents huge loss of life when an outbreak hits.',
        moralCost:
          'Tying up scarce health money in idle standby factories draws fire from Treasury auditors and leaves less cash for hospital waiting lists.',
        philosopherVoice: 'rawls',
      },
      'contribute-half': {
        heading: 'Pay for Basic Storage Only',
        argument:
          'Funding routine cold warehouses while skipping pricey factory retainers aims for Aristotle\'s middle ground between regional duty and tight budgets. It keeps you in the room without over-spending if neighbours trim their share.',
        moralCost:
          'Warehouses without contracted factory lines look good in a briefing deck and fail the exact week fast vaccines are needed.',
        philosopherVoice: 'aristotle',
      },
      'free-ride': {
        heading: 'Rely on Emergency Buying',
        argument:
          'Keeping cash inside home health budgets puts today\'s wards first and avoids paying for a shared hub whose export promises might snap under pressure. With tight budgets, holding onto national funds looks like the safest bet for local voters.',
        moralCost:
          'Stepping back weakens regional readiness and gambles lives on chaotic emergency markets where smaller buyers get shut out.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Audit reports from the Northern Health Union show full multi-year budgets clearing finance ministries, paired with ready-to-run factory lines across Europe. Officials confirm the shared hub now has real surge capacity and binding sharing rules.\n\nSuccess in peacetime brings its own headache. With no outbreak in sight, your Treasury board is already asking how long taxpayers must pay for idle factory lines.',
      mixedResponse:
        'Word from vaccine makers points to a half-hearted effort from the Northern Health Union. Member states funded basic cold depots and shared tracking staff, then stopped short of paying for standby factory lines.\n\nThat leaves you with an awkward call: pay for the missing factory backbone yourself, or match your neighbours\' caution and live with a reserve that looks stronger on slides than in real life.',
      defectiveResponse:
        'Northern finance ministries have delayed their shared reserve payments, citing local hospital bills and falling back on national buying plans. Contractors say reserved factory slots are already being sold back to private buyers.\n\nYour own oversight board argues that funding an open vault alone just subsidises neighbours who refuse to pay. Pressure to retreat into a national stockpile is intense.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Paying alone can starve the hospitals you want to save',
        objectionBody:
          'Kant asks you to back open regional solidarity no matter what neighbours do, yet health budgets have hard limits. If funding a shared vault alone drains beds and staff from local wards today, strict duty can leave public health worse off.',
        sharpQuestion:
          'Does a shared rule still make sense if going it alone weakens your own hospitals before an outbreak starts?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Regional numbers hide who loses when panic hits',
        objectionBody:
          'Mill\'s maths counts total lives saved across the region. In real emergencies, though, capitals often slap on export bans to look after their own voters first, leaving smaller or harder-hit areas stranded.',
        sharpQuestion:
          'If neighbours shut their borders during an outbreak, who makes sure vaccines reach the worst-hit towns?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Treaty promises snap under panic without leverage',
        objectionBody:
          'John Rawls rightly puts high-risk patients at the centre of health planning. Noble sharing clauses mean little, though, if partner ministries hold back cash or keep emergency seizure powers up their sleeve.',
        sharpQuestion:
          'How do you protect vulnerable people if partners treat your open pledge as free insurance?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Half-funded readiness is theatre, not caution',
        objectionBody:
          'Paying for cold warehouses without standby factory lines feels like sensible moderation in a budget review, yet an empty vault cannot vaccinate anyone. Hannah Arendt warns that half-measures let officials claim credit while dodging real responsibility.',
        sharpQuestion:
          'Is funding basic storage real caution, or just a cheap way to look ready on paper?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite consensus cannot replace real doses',
        objectionBody:
          'Confucius prizes smooth ties and warm joint statements across neighbouring health systems, but viruses do not care about tact. Ducking hard fights over missed payments leaves real human safety undefended.',
        sharpQuestion:
          'Are you building real regional teamwork, or just keeping summits pleasant while the reserve empties?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Giant central vaults can slow local response',
        objectionBody:
          'Hannah Arendt urges leaders to back treaty-based regional bodies, yet big central stockpiles can lock cash into the wrong tools for the next threat. Zhuangzi would ask whether fixating on one grand hub blinds you to nimble local clinics.',
        sharpQuestion:
          'Are you building real resilience, or erecting a rigid monument to the last crisis?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You held your health standard through the whole budget fight, refusing to let calm years or hesitant neighbours lower the bar. Paying visibly in a quiet year so a chaotic one does not break the country is the hardest call in public health.',
      revisedPrinciple:
        'As budget limits and partner behaviour became clear, you adjusted your pledge before the funding window closed. Stepping back when neighbours stall accepts a plain truth: shared vaults need shared backing, not solo sacrifice.',
      mandateLost:
        'The Treasury and Health Oversight Board pulled your mandate before the cycle settled, judging that either the solo bill or the local shortfall went too far. Calm-year readiness rarely wins applause, though nobody forgives its absence once alarms ring.',
    },
    handCrafted: true,
  },

  'policy-debt-restructuring': {
    scenarioId: 'policy-debt-restructuring',
    motif: 'sovereign-ledger',
    kicker: 'Public Policy | Dispatch IV',
    subtitle: 'At a national debt table, every percentage point argued with lenders gets paid in clinics, schools, and wages.',
    leadPhilosophers: ['sen', 'machiavelli'],
    openingEssay: [
      'Nothing focuses a finance ministry like a huge wave of debt payments coming due. As Lead Debt Negotiator, you sit across from the Official Creditor Secretariat with cash reserves running low, local banks loaded with state bonds, and MPs picking apart every draft deal. This decides whether schools, clinics, and public wages stay funded for the next decade.',
      'The talks follow the stark rules of an Ultimatum. Offering more time to pay alongside strict budget targets can keep lenders calm and credit open, though selling painful cuts to a tired parliament is brutal. Pushing for deep debt relief, or threatening to stop paying, might win bigger breaks if lenders fear panic. Push too hard, though, and talks collapse into default, frozen credit, and hardship for ordinary families.',
      'Amartya Sen and Niccolo Machiavelli bring two clashing truths. Sen says debt deals must be judged by what they do to real lives: a tidy spreadsheet that starves health and schools is a failure of justice. Machiavelli replies that coordinated lenders do not bend for moral speeches; they move when they see real leverage and a negotiator willing to walk away.',
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Offer Balanced Time & Budget Deal',
        argument:
          'Pairing fair payment relief with clear budget targets treats lenders and citizens as partners in recovery, not enemies in a smash-and-grab. For Sen, keeping steady credit open shields public services from the wreck of a messy default.',
        moralCost:
          'Signing up to strict budget targets brings immediate cuts at home, and MPs will accuse you of folding too fast to foreign lenders.',
        philosopherVoice: 'sen',
      },
      'firm-offer': {
        heading: 'Push for Deep Interest Relief',
        argument:
          'Pressing for big near-term payment cuts while respecting lenders\' main claims uses measured realism at the table. It tests how far the Creditor Secretariat will bend to avoid missed payments without blowing up the talks.',
        moralCost:
          'Pushing right up against lender red lines drags talks close to payment deadlines, raising borrowing costs and rattling local banks.',
        philosopherVoice: 'aristotle',
      },
      'hardball-ultimatum': {
        heading: 'Threaten a Payment Freeze',
        argument:
          'Demanding a deep cut to the main debt backed by an open threat to halt payments uses Machiavellian leverage where polite talks stall. If lenders blink to stop wider panic, the Treasury wins vital breathing room for recovery.',
        moralCost:
          'If lenders call your bluff, missed payments freeze emergency credit, hit local bank savings, and hurt ordinary households hard.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'The Official Creditor Secretariat came back with a workable counter-offer, signalling longer timelines and short grace periods if budget targets stay checked by independent watchdogs. Private bondholders are watching the tone and easing off legal threats.\n\nProgress in the room rarely calms parliament, though. Vocal MPs already argue that an orderly deal leaves too much debt draining the budget for years.',
      mixedResponse:
        'The Creditor Board is keeping its offer tight and conditional. Its staff accept that near-term payments need stretching out, while senior delegates refuse headline debt cuts for fear other borrowers will ask for the same.\n\nTalks sit on a narrow ledge: close enough to an orderly deal to keep local banks steady, yet tight enough that one bad threat could wreck months of work.',
      defectiveResponse:
        'The Official Creditor Secretariat has dug in, handing over a stiff plan that demands steep budget cuts up front and offers almost no interest relief. Back-channel word says lender governments face heavy voter pressure not to look soft.\n\nWith payment dates weeks away and parliament turning angry, every note passed across the table points toward painful retreat or straight into default.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'Honouring every old contract can crush living citizens',
        objectionBody:
          'Kant\'s duty to contracts says debts freely signed must be paid without threats. Yesterday\'s borrowing cannot morally condemn today\'s citizens to closed clinics and schools, though, and treating lender rules as absolute ignores real human cost.',
        sharpQuestion:
          'When does keeping old debt promises cross the line into gutting the basic services people need?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Market calm hides who eats the budget cuts',
        objectionBody:
          'Utilitarian cases for fast, orderly deals focus on regional stability and overall growth. Budget cuts almost always hit poorer families hardest when public support shrinks, so a deal that calms bond markets can still deepen unfairness at home.',
        sharpQuestion:
          'If your deal steadies markets by squeezing vital public services, whose good did you really serve?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'A messy default hits poorer families worst of all',
        objectionBody:
          'Standing up to foreign lenders wins loud cheers in parliament. When a payment freeze sparks bank runs, import shortages, and a falling currency, wealthy elites move cash abroad while ordinary families take the blow.',
        sharpQuestion:
          'Can you protect struggling households if brinkmanship cuts the country off from trade and emergency cash?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Tough pressure slides easily into bad-faith threats',
        objectionBody:
          'Pushing for deep interest cuts while hinting at default looks like sharp Treasury realism, yet using market panic as a weapon eats away at the trust credit rests on. Once lenders see a ministry as opportunistic, future borrowing stays pricey for a generation.',
        sharpQuestion:
          'Where does tough bargaining end and bad-faith coercion begin?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Polite manners win zero relief from creditor boards',
        objectionBody:
          'Confucius values dignified respect between borrowers and lenders, but creditor boards answer to strict rules and sceptical parliaments at home. Too much politeness tells them your Treasury will swallow harsh cuts before ever walking out.',
        sharpQuestion:
          'If lenders think you will never walk away from an unfair offer, why would they give real relief?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Defending old credit norms can trap a country in crises',
        objectionBody:
          'Hannah Arendt stresses duty to the global financial rules that uphold trust. Creditor frameworks often move far too slowly to give a real fresh start, though, locking countries into repeat crises decade after decade.',
        sharpQuestion:
          'Are you protecting a workable global system, or keeping a broken debt cycle alive in its name?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You held your opening standard of public finance through the final markup, refusing to let deadline panic turn serious talks into theatre. Lenders and citizens alike judge a treasury by whether its word holds under stress.',
      revisedPrinciple:
        'Faced with hard lender red lines and parliamentary heat, you shifted your line before the deadline hit. Adjusting under live market pressure accepts a plain fact: neither rigid purity nor reckless defiance feeds a country.',
      mandateLost:
        'Parliament\'s recovery committee pulled your mandate before the deal could close, unwilling to back either the lenders\' cuts or the risk of a harder fight. Debt talks are brutal because decades of bills land in a single term.',
    },
    handCrafted: true,
  },

  'policy-strait-transit': {
    scenarioId: 'policy-strait-transit',
    motif: 'maritime-strait',
    kicker: 'Public Policy | Dispatch V',
    subtitle: 'In a narrow shipping lane, one misread signal turns a customs row into a global supply freeze.',
    leadPhilosophers: ['arendt', 'machiavelli'],
    openingEssay: [
      'On the charts in the situation room, the contested strait looks tiny: a few miles of deep water carrying grain, gas, and container ships for two continents. As Maritime Security Coordinator, you know narrow water concentrates national pride as tightly as cargo. The Eastern Straits Directorate has started enforcing solo ship inspections, testing sea law and your government\'s nerve.',
      'This stand-off follows the blunt rules of Hawk and Dove. Accepting shared traffic rules and taking inspection claims to international courts keeps insurance affordable and food moving, though critics at home will say you folded. Sending armed naval escorts defends free passage if the coastal authority blinks. If neither side turns, one crash or warning shot can freeze global trade and raise prices for millions.',
      'Hannah Arendt and Niccolo Machiavelli mark the two sides of this bridge. Arendt says public duty means guarding fragile international law and refusing to let pride spark a disaster. Machiavelli gives a colder warning: giving way to solo force in contested waters rarely buys peace; it just teaches a coastal power to raise the toll next month.',
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Accept Shared Traffic Rules',
        argument:
          'Routing ships through shared lanes while taking inspection rows to international courts puts Arendt\'s respect for lawful order ahead of showy force. Cooling things down protects crews, keeps insurance steady, and stops a local row from choking food and fuel supplies.',
        moralCost:
          'Accepting temporary traffic rules looks soft under pressure, drawing anger at home and inviting fresh claims from the Eastern Straits Directorate.',
        philosopherVoice: 'arendt',
      },
      'escalate-hawk': {
        heading: 'Send Armed Naval Escorts',
        argument:
          'Backing free passage with visible warships uses Machiavellian deterrence to show that vital sea lanes cannot be fenced off by local decree. If the coastal defence committee backs down to avoid a clash, free passage holds firmly.',
        moralCost:
          'If both sides hold course in tight water, one slip between patrol boats risks casualties, soaring insurance bills, and a long shutdown.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Traffic reports show the Eastern Straits Directorate has pulled back its toughest patrol boats, letting cargo ships use normal lanes while its lawyers join court talks. Marine insurers have already paused planned rate hikes.\n\nCalm water does not end rivalry, though. Hawks on your security council warn that the Directorate\'s restraint may be about short-term port fees, not real respect for sea law.',
      mixedResponse:
        'Patrol notices from the strait point to selective harassment. The Eastern Straits Directorate lets flagship gas tankers pass cleanly, while its coastguard shadows smaller grain ships and hands out targeted boarding delays.\n\nYour office sits on a knife-edge: too measured for a full naval showdown, yet too disruptive to ignore without losing the trust of shippers and allies.',
      defectiveResponse:
        'The Eastern Straits Directorate has raised the stakes, putting extra armed patrol boats across the main lane and blocking ships that refuse local inspection fees. Marine insurers immediately raised rates, and several cargo firms have anchored outside the strait.\n\nIn your situation room, naval chiefs and trade officials want a clear answer. Two coastal powers are steaming toward the same narrow lane, watching to see who blinks first.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Legal purity is thin armour in contested waters',
        objectionBody:
          'Kant\'s loyalty to peaceful sea rules treats international law as if it enforces itself. Free passage has only ever lasted when states backed it with real presence, and letting solo tolls become normal hollows out the law you respect.',
        sharpQuestion:
          'What force is left in sea law if only one side feels bound to obey it?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Short-term calm can hide long-term legal decay',
        objectionBody:
          'Utilitarian maths favours cooling things down right away because open lanes keep grain prices flat this month. Giving in to unlawful claims, though, sets a precedent that puts other vital sea lanes at risk around the world.',
        sharpQuestion:
          'Are you securing the wider good, or trading away lasting sea law for one calm season?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Food-importing nations need open lanes, not speeches',
        objectionBody:
          'John Rawls points you toward merchant crews and families hit by food-price shocks. A strait stuck under arbitrary nationalist tolls taxes those exact people forever, though, and stopping coercion early may be the only way to keep lanes open.',
        sharpQuestion:
          'Which risk is worse: a sharp stand-off today, or permanent blackmail over food routes?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Controlled brinkmanship assumes sailors never slip',
        objectionBody:
          'Aristotle\'s balance suggests you can dial naval pressure right up to the edge without crossing it. Narrow lanes at night leave almost no room for human error or a hot-headed radio call, and Hannah Arendt warns that leaders always overestimate their control once armed ships close in.',
        sharpQuestion:
          'Where does careful deterrence turn into gambling with civilian crews and peace?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Diplomatic calm must not rubber-stamp unfair tolls',
        objectionBody:
          'Confucius prizes mutual restraint and face-saving talks between neighbours. Smooth compromises can easily lock in unfair port fees and harassment of smaller nations, though, and real safety needs open rules, not just quiet voices.',
        sharpQuestion:
          'Does chasing calm talks protect everyone\'s right to pass, or just keep the louder power happy?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'National pride often wears the uniform of duty',
        objectionBody:
          'Hannah Arendt calls on officials to guard international rules, yet states have marched into needless fights for centuries insisting pride equals order. Zhuangzi would ask if flexing warships defends global law or just flatters vanity at home.',
        sharpQuestion:
          'Are you defending vital sea law, or mistaking national pride for real necessity?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You steered the crisis without dropping the standard of lawful restraint or firm resolve you set at the start. When every move plays out under public glare, steady judgement is often the best guard against a fatal slip.',
      revisedPrinciple:
        'As patrol boats and insurance costs moved in real time, you adjusted your stance to deal with the strait as it actually was. Shifting course during a live stand-off is normal statecraft, as long as flexibility does not blur long-term legal clarity.',
      mandateLost:
        'The National Security Council withdrew its backing before the row settled, unable to square the risks of giving ground with those of a naval clash. Maritime security sits on a harsh ridge where caution looks weak and firmness looks reckless.',
    },
    handCrafted: true,
  },

  'policy-central-bank-guidance': {
    scenarioId: 'policy-central-bank-guidance',
    motif: 'anchor-pendulum',
    kicker: 'Public Policy | Dispatch VI',
    subtitle: 'Once people expect prices to keep rising, soothing words burn trust faster than rate hikes can rebuild it.',
    leadPhilosophers: ['kant', 'aristotle'],
    openingEssay: [
      'Ahead of national pay talks and heavy government borrowing, the central bank briefing looks grim. Supply-driven price jumps are spilling into everyday bills, and bond traders are scanning every word in your minutes for signs of nerve. As Deputy Governor, you must keep prices steady while the Treasury juggles coalition spending promises.',
      'Central banking runs on costly signals. Raising interest rates early and setting clear limits hurts growth and pushes up government debt bills, yet it proves you are serious about inflation. Giving stern warnings while leaving rates flat, or softening ugly forecasts until debt sales finish, buys brief calm at the risk of losing trust and needing a harsher squeeze later.',
      'Immanuel Kant and Aristotle sit at the heart of monetary trust. Kant treats honesty as non-negotiable: massaging forecasts to help a Treasury sale treats workers and savers as pawns, not citizens owed the truth. Aristotle adds character: credibility is not one clever speech in a crisis, it is a habit built by steady, measured action.',
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Raise Rates Early & Set Clear Limits',
        argument:
          'Lifting rates early alongside published limits puts Kantian honesty into action by backing words with real steps. Holding down inflation expectations shields workers and savers from losing trust in their money, even when slower growth is unpopular.',
        moralCost:
          'Moving early squeezes mortgage holders, slows hiring, and sparks open rows with ministers over higher government borrowing bills.',
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Give Stern Warnings, Hold Rates',
        argument:
          'Issuing tough minutes and clear warnings while holding rates steady aims for Aristotle\'s balance between acting too soon and doing nothing. It gives supply shocks time to fade while signalling you will move if pay deals jump.',
        moralCost:
          'If traders and unions decide stern speeches are replacing real action, borrowing costs jump and trust leaks away behind polished words.',
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Soften Headline Forecast Updates',
        argument:
          'Highlighting calmer numbers and delaying ugly inflation updates until after bond sales clear tries to prevent market panic during a tight budget window. In short-term crisis handling, heading off a sudden wobble can look like keeping things steady.',
        moralCost:
          'Editing official forecasts to help government borrowing breaks public trust and sets up a harsh reckoning once shop prices show the gap.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'The Treasury has matched your stance with rare discipline, publishing a tighter borrowing plan and accepting watchdog numbers without complaint. Bond dealers report healthy demand and steadier long-term inflation expectations.\n\nJoint restraint brings its own political heat. Backbench MPs and local business groups already warn that tight rates and tight budgets will choke off investment as households feel the pinch.',
      mixedResponse:
        'The Treasury is sending split messages. Debt chiefs publicly praise central-bank independence, while coalition spending pledges keep creeping wider, leaving watchdogs flagging higher borrowing ahead.\n\nYour policy board sits in a grey area: budget policy is neither openly reckless nor lined up with yours, leaving you to judge whether tough words still hold or traders are testing your nerve.',
      defectiveResponse:
        'The Treasury has pushed ahead with unfunded spending pledges right before big bond sales, while senior briefings hint the bank should ignore inflation to help growth. Borrowing costs have jumped, and unions are raising their opening pay claims.\n\nInside the central bank, any hope of easy agreement is gone. Bond desks will test every line of your next statement the second it lands to see if independence still holds.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Strict toughness can trigger an avoidable downturn',
        objectionBody:
          'Kant demands strict loyalty to your inflation target no matter the pain, yet supply shocks do not come from booming wages. Hiking hard just to prove your resolve can push sound firms under and cost real jobs without fixing the supply crunch.',
        sharpQuestion:
          'If your rate hike steadies bond yields by causing a needless slump, did you serve the public or just protect bank prestige?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Calming markets never excuses doctoring the truth',
        objectionBody:
          'Softening forecasts to steady bond sales treats public honesty as a tool to bend when convenient. Once citizens and investors suspect the bank trims awkward numbers for the Treasury, trust in the currency cracks.',
        sharpQuestion:
          'Can any public body stay trusted if it edits its own forecasts whenever honesty gets awkward?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'High prices and high rates both hurt poorer families',
        objectionBody:
          'John Rawls asks you to judge policy through the eyes of low-income families with no cushion. Those families are caught between two fires, though: rising prices eat into food and rent every week, while sharp rate hikes threaten jobs and housing bills.',
        sharpQuestion:
          'Which harm do you answer for first: steady inflation eating wages, or tighter credit costing jobs?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Tough talk easily becomes a way to duck action',
        objectionBody:
          'Issuing stern minutes while leaving rates flat feels like sensible balance inside a split board. History is full of central banks that talked tough while inflation baked into pay deals, and Hannah Arendt warns that polished caution often hides a refusal to own an unpopular call.',
        sharpQuestion:
          'How can markets tell the difference between patient judgement and simple fear of acting?',
      },
      'relational-harmony': {
        challenger: 'kant',
        objectionHeading: 'Cosy ties with the Treasury wreck independence',
        objectionBody:
          'Confucius values smooth teamwork between arms of the state, yet central banks stay independent precisely because elected treasuries face constant pressure to spend. Putting warm ties with ministers first hands price stability over to the election calendar.',
        sharpQuestion:
          'When spending plans clash with stable prices, does harmony mean teamwork or surrender?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'One number does not cover your whole public duty',
        objectionBody:
          'Hannah Arendt stresses strict loyalty to your official role, yet Amartya Sen reminds us that economic bodies exist to support human security, not just hit one statistical target. Treating inflation in isolation from jobs mistakes box-ticking for real stewardship.',
        sharpQuestion:
          'Does guarding your official target mean tuning out the human cost of how you hit it?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the test through without dropping the honesty and discipline you set before borrowing peaked. In central banking, trust takes decades of unglamorous calls to build and one afternoon of evasion to lose.',
      revisedPrinciple:
        'Shifting budget news and live bond strain pushed you to adjust before expectations slipped further. Aristotle knew that practical judgement means reading live evidence, though next year\'s pay deals will show whether markets still take your word.',
      mandateLost:
        'The policy board lost faith in your line before inflation turned, squeezed between markets demanding firmer action and ministers resisting higher rates. Central banking always sits across clashing timelines, where visible pain today buys invisible safety tomorrow.',
    },
    handCrafted: true,
  },

  'policy-offshore-wind-tender': {
    scenarioId: 'policy-offshore-wind-tender',
    motif: 'offshore-turbines',
    kicker: 'Public Policy | Dispatch VII',
    subtitle: 'When state bidders chase seabed leases at any price, the auction stalls the clean energy it meant to fund.',
    leadPhilosophers: ['mill', 'zhuangzi'],
    openingEssay: [
      'Beyond the North Sea shipping lanes, prime seabed zones with steady wind have become some of Europe\'s hottest public assets. As Chief Auction Commissioner at Crown Maritime Energy, you are bidding against the Nordic State Consortium, a rich state-backed rival with huge green targets. Every sealed bid locks in treasury income, turbine jobs, and household power bills for decades.',
      'Offshore auctions carry the classic winner\'s curse when build costs are moving fast. Tying bids to realistic turbine and ship costs means winning sites actually get built on time for fair bills, though you risk losing prime plots and angering a revenue committee hungry for big upfront fees. Bidding high to sweep the best zones wins cheers on auction night, then leads to stalled builds or bailouts when steel and vessel prices climb.',
      'John Stuart Mill and Zhuangzi make a sharp pair for this tender. Mill looks past auction headlines to millions of bill-payers: a lease only works if it puts real, affordable clean power onto the grid. Zhuangzi adds an older warning against greed: grabbing blindly for every prime plot turns a win into a trap, while letting an overpriced site go leaves you strong enough to build properly.',
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Tie Bids to Realistic Build Costs',
        argument:
          'Capping lease fees at checked turbine and grid costs puts Zhuangzi\'s restraint to work, refusing to let rivalry turn green energy into an unbuildable mess. Letting overpriced plots go keeps cash free for real turbines in the water, not paper headlines.',
        moralCost:
          'Strict cost limits risk handing prime North Sea zones to the Nordic Consortium, drawing heavy fire from the revenue committee.',
        philosopherVoice: 'zhuangzi',
      },
      'market-bid': {
        heading: 'Match European Market Rates',
        argument:
          'Setting bids in line with current North Sea lease prices and fair inflation adjustments aims for Mill\'s widest good: solid treasury income alongside workable power bills. It keeps Crown Maritime competitive without losing touch with reality.',
        moralCost:
          'Matching market rates still leaves projects exposed if ship shortages or higher interest rates push build costs past forecasts.',
        philosopherVoice: 'mill',
      },
      'overbid-blitz': {
        heading: 'Bid High to Sweep Prime Zones',
        argument:
          'Putting upfront fees well above build-cost limits tries to lock rival state firms out of the best wind spots and secure long-term national power. In limited coastal waters, grabbing the best sites first can look like the only way to win scale.',
        moralCost:
          'Overbidding drives up power prices, strains public cash, and risks stalled builds or cancelled leases when turbine supply tightens.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Word from turbine makers and cable-ship crews suggests the Nordic Consortium is bidding with surprise restraint. Despite deep state pockets, its ministry looks shaken by recent offshore losses elsewhere and is pricing bids around real build costs.\n\nSensible restraint from a rival opens the door to a buildable North Sea plan. It also brings a clear temptation inside your revenue committee: if Nordic is holding back, a higher bid could sweep the best zones and bring a quick windfall.',
      mixedResponse:
        'Market checks around the Nordic Consortium point to a middle line. State guarantee papers show room to match European market rates, though treasury advisers in the Nordic ministry have resisted signing off on an all-out bidding war.\n\nYour team sits right at the turning point: close enough to fair value to build responsibly, yet close enough to competitive nerves that one slip costs either prime seabed or future viability.',
      defectiveResponse:
        'Supply-chain checks confirm the Nordic Consortium has extra state backing to sweep the top North Sea zones despite tight turbine supplies. Its ministry looks set on locking up prime green territory first and dealing with cost overruns later.\n\nInside your revenue committee, pressure is building not to be outbid on national seabed. The tender now comes down to what you fear more: losing prime plots today, or owning stranded, overpriced wind farms tomorrow.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Rigid cost formulas can miss the stakes of control',
        objectionBody:
          'Kant\'s loyalty to strict rules treats your cost spreadsheet as an untouchable line, yet if a foreign state firm sweeps every prime seabed corridor, national grid planning gets much harder. Sticking faithfully to a formula does not automatically protect public power.',
        sharpQuestion:
          'If clinging to your cost limit hands the best wind zones to a foreign state rival, did you keep public trust?',
      },
      'greatest-shared-good': {
        challenger: 'zhuangzi',
        objectionHeading: 'Chasing green scale too hard can stall the transition',
        objectionBody:
          'Mill\'s push for fast offshore power can tempt officials to overpay in the name of climate leadership, yet stalled, bankrupt wind farms produce zero electricity. Zhuangzi points out that forcing grand plans past real limits breaks the very vessel meant to carry them.',
        sharpQuestion:
          'Does winning an overpriced lease speed up green power, or just trade real turbines for years of renegotiation?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Giving up prime wind sites still leaves families exposed',
        objectionBody:
          'John Rawls asks you to shield poorer bill-payers from inflated power prices caused by auction fever. Walking away from the windiest sites pushes the grid onto pricier backup power, though, and restraint alone will not cut winter bills if cheap clean power never arrives.',
        sharpQuestion:
          'How do you protect ordinary bill-payers if caution leaves the country relying on costlier backup power?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Following market rates can disguise group folly',
        objectionBody:
          'Matching current European lease prices sounds sensible in a briefing, yet offshore auctions have repeatedly seen whole sectors bid past buildable costs together. Copying the crowd does not make a bad bid wise; it just lets you fail in polite company.',
        sharpQuestion:
          'Are you using your own judgement, or hiding behind market rates so nobody blames your bid alone?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Cosy restraint between states can shortchange taxpayers',
        objectionBody:
          'Confucius values balanced coexistence between neighbouring energy ministries, yet a public auction exists to get fair value for a shared national asset. Too much unspoken deference between state bidders risks selling public seabed too cheaply.',
        sharpQuestion:
          'Where does disciplined pricing end and undercharging at the taxpayer\'s expense begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Sweeping every plot can turn a steward into a hostage',
        objectionBody:
          'Hannah Arendt reminds officials that energy infrastructure carries a duty to future generations, yet institutional pride easily turns into a land grab. Winning every contested North Sea zone on harsh terms locks public finances into years of supply-chain risk.',
        sharpQuestion:
          'Does good stewardship mean claiming the biggest map, or keeping the freedom to deliver wind farms that actually get built?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You sealed Crown Maritime\'s final bid without dropping the cost discipline or public-interest lens you set before the envelopes opened. In big state auctions where prestige often drowns out simple maths, holding a steady line is rare.',
      revisedPrinciple:
        'Reading the heat from the Nordic Consortium and the mood at the Exchequer, you adjusted your bid before the tender closed. Shifting limits under live competition reflects the real tug-of-war between dodging the winner\'s curse and defending key energy sites.',
      mandateLost:
        'The revenue committee pulled its backing before the build cycle could play out, unhappy with either the lost seabed or the financial risk left on the books. Auctions for scarce natural resources always sit between impatient revenue targets and slow industrial reality.',
    },
    handCrafted: true,
  },
};

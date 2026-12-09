import type { EditorialDispatch } from '../engine/types';

export const FRONTIER_DISPATCHES: Record<string, EditorialDispatch> = {
  'frontier-talent-poaching': {
    scenarioId: 'frontier-talent-poaching',
    motif: 'talent-atelier',
    kicker: 'Frontier Tech | Dispatch I',
    subtitle:
      'When six engineers can make or break a big AI launch, playing nice on hiring starts to look expensive.',
    leadPhilosophers: ['aristotle', 'machiavelli'],
    openingEssay: [
      "At Aethelgard AI, the real shortage is no longer computer chips or power. It is the tiny group of core engineers who know how to keep huge AI training runs from crashing. Across town, Solstice Labs has fresh money and a tight launch date, and both labs have kept an unwritten truce for two years: hire from universities, and leave each other's teams alone.",
      "Once that truce breaks, the mess spreads fast. Pay spirals out of control, safety work stalls when a lead quits on a Friday, and senior staff spend half the week talking to headhunters. The snag is that holding back only works if both sides do it; if Solstice poaches two of your best people, your launch slips by six months and your investors will be furious.",
      'Aristotle and Niccolo Machiavelli see this very differently. Aristotle says a serious craft only survives when rival workshops stop raiding each other and ruining the shared trade. Machiavelli thinks gentlemanly deals collapse the moment a rival faces a deadline, leaving the polite lab to train its competitor\'s next team.',
    ],
    positionEssays: {
      cooperate: {
        heading: 'Keep to Fair Hiring Rules',
        argument:
          "Hiring from universities and leaving Solstice's teams alone keeps AI research healthy and stops pay from running wild. As Aristotle argued, a craft only lasts when rivals protect the shared rules.",
        moralCost:
          'Holding back on your own leaves your core engineers open to offers from Solstice, and your investors will lose patience if the launch slips.',
        philosopherVoice: 'aristotle',
      },
      defect: {
        heading: 'Poach Rival Leads With Big Bonuses',
        argument:
          'Offering big signing bonuses to rival leads faces up to how cut-throat the AI race really is. Machiavelli would say grabbing scarce talent first protects your launch before you fall behind.',
        moralCost:
          'Starting a poaching war wrecks industry trust, sends costs soaring at both labs, and damages the safety culture your teams need.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Word from recruiters is good: Solstice Labs has held its fire. Instead of waving big signing bonuses at Aethelgard's leads, it has stuck to university hiring and open job boards.\n\nBoth teams can get back to work for now, though peace in a tight job market never lasts by itself. Your investors are already asking if you missed a chance to slow a rival down.",
      mixedResponse:
        "Headhunters say Solstice is playing both sides. Its bosses have avoided a full raid on your safety team, while discreetly sending huge offers to two of your core engineers through outside recruiters.\n\nAethelgard is stuck in the middle: not in open war, but no longer safe under a truce. You have to decide if Solstice is filling two small gaps or testing how much you will take.",
      defectiveResponse:
        "The truce is over. Solstice Labs has sent a wave of massive signing bonuses straight to Aethelgard's core engineers, complete with 72-hour deadlines before its launch.\n\nYour team leads are fielding calls every morning, and investors want you to hit back right away. This is no longer a debate about good manners; it is a fight to keep your best people.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Polite rules will not stop a desperate rival',
        objectionBody:
          'Kant says you should follow a hiring rule you want every lab to keep. Solstice does not care about philosophy; it answers to backers who want a launch, and clean hands will not save a stalled project.',
        sharpQuestion:
          'What good is a pure hiring rule if it pushes your best safety engineers into a less careful lab?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Keeping things calm can look like fixing wages',
        objectionBody:
          'Defending a hiring truce to protect research sounds noble, though regulators investigate no-poach deals for a reason. When rival bosses agree not to hire from each other, they also keep a lid on what staff can earn.',
        sharpQuestion:
          'Are you protecting good science, or stopping talented engineers from getting paid what they are worth?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'A failing lab protects nobody',
        objectionBody:
          'John Rawls asks you to think of the junior staff and everyday users who suffer when hiring wars break up safety teams. Still, if Aethelgard falls behind and hands the market to Solstice, your safer culture loses the money it needs to matter.',
        sharpQuestion:
          'Which hurts more: messy pay fights this quarter, or handing the lead to a rival next year?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Even one small raid breaks the rule',
        objectionBody:
          'Aristotle favours a sensible middle path, but in tech hiring one targeted raid rarely stays a one-off. Hannah Arendt warned that good standards die through small, reasonable-sounding exceptions made under deadline pressure.',
        sharpQuestion:
          'Once you approve one quick raid to save a deadline, what is left of the standard you claimed to keep?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Friendly bosses can trap their own staff',
        objectionBody:
          'Confucius valued steady trust and good manners between peers. Good science also needs engineers to be free to move to better tools, clearer goals, and fair pay.',
        sharpQuestion:
          'Does your truce with Solstice help the engineers doing the work, or just the boards trying to avoid paying too much?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'No company owns the people who work there',
        objectionBody:
          'Hannah Arendt urges leaders to protect their institutions, though treating staff like assets to fence in confuses control with loyalty. Zhuangzi would ask why two labs are arguing over cages instead of building a place people want to stay.',
        sharpQuestion:
          'Are you defending a healthy lab, or using outside rules to make up for a workplace people want to leave?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You got through the training cycle without dropping the hiring rules you set at the start. Time will show if your discipline helped build a saner industry or simply left Aethelgard paying the cost alone.',
      revisedPrinciple:
        'Under pressure from Solstice and your investors, you changed your hiring stance before reality ran over your rules. Now you will see if your team reads that shift as smart defence, or as proof that rules vanish when deadlines slip.',
      mandateLost:
        'Your investors pulled their backing before your hiring plan had time to work. Running an AI lab sits right between the patience good science needs and the speed private money demands.',
    },
    handCrafted: true,
  },

  'frontier-open-weights-eval': {
    scenarioId: 'frontier-open-weights-eval',
    motif: 'protocol-rings',
    kicker: 'Frontier Tech | Dispatch II',
    subtitle:
      'An open standard grows the whole AI market, as long as neither side tries to sneak a tollbooth onto the bridge.',
    leadPhilosophers: ['confucius', 'sen'],
    openingEssay: [
      'AI agents are moving out of test demos and into real business work, touching company databases, code, and payments. At Foundry Systems, the case for an open standard so different tools work together is simple: big companies will not bet on one vendor if switching later feels like a trap. Across the market, Kestrel Platforms already has a huge user base and a board eager to lock customers into its paid cloud.',
      'This is a classic trust test dressed up in software. If Foundry and Kestrel both back open, shared rules under neutral oversight, cautious buyers open their wallets and the whole market grows. If Foundry opens up alone while Kestrel locks clients into private tools, Foundry pays the cost of fairness while Kestrel pockets the easy profits.',
      'Confucius and Amartya Sen look past the tech specs to the human choice underneath. Confucius says healthy markets rest on trust, which starts when big players hold back their own greed so smaller builders have common ground. Sen asks a simpler question: does your software give businesses and small developers real freedom to choose, or trap them inside one walled garden?',
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Build an Open Shared Standard',
        argument:
          'Publishing open rules under neutral control treats core AI plumbing as a shared public road, not a private toll. Both Confucius and Sen would say mutual openness builds trust and gives buyers real freedom.',
        moralCost:
          'Opening up on your own makes it easier for your own customers to leave, squeezing your profits if Kestrel keeps its doors shut.',
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Lock Customers Into Your Own System',
        argument:
          'Building exclusive tools protects Foundry if Kestrel refuses to play fair and keeps hosting profits funding your core work. When a rival is chasing quick money, a closed system can feel like the only safe way to stay funded.',
        moralCost:
          'Closing your doors splits the AI market in two, leaves businesses stuck with clunky workarounds, and invites regulators to step in.',
        philosopherVoice: 'sen',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Outside developers say Kestrel Platforms is actually keeping its word. Instead of hiding its best tools behind paid plans, Kestrel has put senior engineers on the neutral working group and shipped matching open connectors.\n\nBig buyers who feared lock-in are already signing deals again. Still, your growth board is watching hosting sales closely: once the walls come down, the best product wins the money.',
      mixedResponse:
        "Kestrel's public speeches and its actual product are going in opposite directions. On stage, its team praises open standards, while beta testers say Kestrel is keeping its best memory and control features locked to its own paid cloud.\n\nFoundry is halfway across an open bridge while its rival puts up a tollgate at the far end. Staying open risks helping Kestrel's game, while slamming your own doors hands them an easy PR win.",
      defectiveResponse:
        'Kestrel Platforms has chosen the walled garden. It has pulled its engineers off the shared standard and bundled private connectors into its paid software, betting that developer habit will beat open ideals.\n\nYour sales team warns that staying open alone is just free research for a rival pitch. What started as a shared bet now tests whether an open standard can survive when the other big player walks away.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'aristotle',
        objectionHeading: 'An open standard with one member is not a market',
        objectionBody:
          'Kant likes open rules that every company could follow, though shared standards only work if other big players actually join in. Spending months on neutral tools while Kestrel locks up paying clients confuses good intentions with good management.',
        sharpQuestion:
          'When does staying open alone stop helping developers and start weakening the only firm defending them?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Fast growth can hide weak security',
        objectionBody:
          'Growing the market quickly sounds great for everyone, though open connections also create more security holes for small firms without big IT teams. When an unchecked plug-in breaks live work, market growth is poor comfort to the business cleaning up the mess.',
        sharpQuestion:
          'Who pays the real price if open tools grow faster than the safety checks meant to guard them?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Goodwill alone will not beat a closed giant',
        objectionBody:
          "Rawls and Sen are right to worry about small firms trapped by one vendor, though clean open specs do not beat a rich rival on their own. If Foundry weakens its own business, Kestrel's closed system wins by sheer size.",
        sharpQuestion:
          'How do you protect developer freedom next year if playing nice wrecks Foundry this year?',
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Playing it safe causes the split you fear',
        objectionBody:
          'Cautious advisers say hold back your open standard until Kestrel proves it can be trusted. When both sides wait for proof, nobody moves, and Confucius put it plainly: trust is the step that makes teamwork possible.',
        sharpQuestion:
          'If both companies build closed walls out of caution, who answers for a broken decade of business software?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite committees can hide slow stalling',
        objectionBody:
          'Confucius prized patient talks and smooth ties between peers, though big tech firms often use endless standards meetings to delay real sharing while locking in sales. Getting along with rival bosses is not the same as giving users real choice.',
        sharpQuestion:
          'Are you building real shared rules with Kestrel, or politely letting them stall while developers stay boxed in?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Early rules can freeze young technology',
        objectionBody:
          'Hannah Arendt urges leaders to build lasting public rules, though locking AI agents into heavy committees too soon can freeze bad habits before anyone knows what works best. Zhuangzi noted that water flows best when nobody over-builds the channel.',
        sharpQuestion:
          'Does locking in one official standard help builders, or tie a fast-moving field to yesterday\'s guesses?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stuck to your plan through the whole standards fight, refusing to let short-term sales nerves rewrite what Foundry stood for. Tech ecosystems remember who kept faith when money was on the line, and your engineers know what they are building towards.',
      revisedPrinciple:
        "Seeing Kestrel's move and feeling the heat from your board, you adjusted Foundry's plan to fit the real market in front of you. Protecting your business makes sense, as long as a tactical shift does not turn into permanent lock-in.",
      mandateLost:
        'Your growth board lost patience before the open standard could pay off, unhappy with the gap between open ideals and paid hosting sales. The open spec is still out there, though someone else will steer its next chapter.',
    },
    handCrafted: true,
  },

  'frontier-safety-pool': {
    scenarioId: 'frontier-safety-pool',
    motif: 'compute-cluster',
    kicker: 'Frontier Tech | Dispatch III',
    subtitle:
      'Shared safety testing is the immune system of frontier AI, and every lab is tempted to raid it for the next launch.',
    leadPhilosophers: ['arendt', 'mill'],
    openingEssay: [
      'Inside Meridian Labs, every hour on the top computer chips is booked solid. Training new models, running fixes, and serving paying clients all fight for the same machines, while your investors count every week until launch. Now an independent safety group is asking both Meridian and Helios Research to hand over the testing computers and engineers they promised.',
      'Shared safety testing is a public good with real teeth. When top labs fund outside stress-tests before launch, dangerous flaws get caught early and regulators stay calm. Holding back your machines to rush your own release gives you a quick edge, while letting rivals and public institutes pay the safety bill.',
      'Hannah Arendt and John Stuart Mill frame the choice in plain terms. Arendt says leaders cannot hide behind market pressure or board demands when their work carries public risk; personal judgement still counts. Mill adds the simple maths: the computer time you give up today is tiny next to the harm avoided when nasty bugs are caught before launch.',
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Fund the Full Safety Share',
        argument:
          'Giving your full promised share of machines and safety engineers meets Arendt\'s call for personal duty and Mill\'s focus on preventing harm. Real outside testing gives businesses and the public a genuine shield.',
        moralCost:
          'Taking scarce chips off your main training run slows your launch and guarantees sharp pushback from investors if Helios holds back.',
        philosopherVoice: 'arendt',
      },
      'contribute-half': {
        heading: 'Give Half the Promised Share',
        argument:
          'Offering basic testing power while keeping your best machines on internal launches tries to balance public duty with staying competitive. It keeps Meridian in the safety group without wrecking your release calendar.',
        moralCost:
          'Half-sized testing budgets usually miss the hardest edge cases, turning partial support into false comfort.',
        philosopherVoice: 'mill',
      },
      'free-ride': {
        heading: 'Hold Back Your Machines',
        argument:
          'Keeping every chip for your own release while still using the group\'s public reports gives you maximum speed in a pricey race. When nobody can easily check what rivals contribute, hoarding power can look like the sharpest business move.',
        moralCost:
          'Borrowing trust from a safety pool you refuse to fund wrecks industry credibility and raises the odds of a serious failure in the wild.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Test coordinators confirm that Helios Research has delivered its full share of machines and senior safety engineers. Working together has already caught subtle tool failures that neither lab spotted on its own.\n\nSerious testing is winning real respect from national safety bodies. Back at Meridian, your investors are already grumbling that both big labs are carrying extra testing costs while smaller rivals ship unchecked.',
      mixedResponse:
        'Group logs show Helios Research playing it both ways. It has handed over basic computer time for routine checks, while keeping its newest chips and top safety leads back for its upcoming business launch.\n\nMeridian Labs is stuck with an awkward bill: paying for the deepest, slowest safety audits while a rich rival puts in just enough to keep its logo on the banner.',
      defectiveResponse:
        'Coordinators confirm that Helios Research has paused its contributions to the shared pool, pulling its machines back for a final launch sprint. In public, Helios still uses the safety group\'s name in its sales pitches.\n\nYour own engineers want to know why Meridian\'s launch should pay for a rival\'s safety badge. Without a clear answer, the shared testing pool becomes empty theatre.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Keeping your promise alone may not keep people safe',
        objectionBody:
          'Kant says you must keep your pledge no matter what Helios does, though real safety depends on which models reach users first. If Meridian slows down while a looser rival wins the market, strict rule-following can leave the public worse off.',
        sharpQuestion:
          'Does keeping your pledge alone protect the public if it hands the lead to a lab that skips testing?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Cost-benefit spreadsheets make it easy to dodge blame',
        objectionBody:
          'Mill treats testing time as a trade-off between risk avoided and speed gained, though big failures rarely come from bad maths. Hannah Arendt warned that once bosses treat safety as a number to trade against launch dates, nobody feels personally responsible when things go wrong.',
        sharpQuestion:
          'When every lab treats safety testing like a budget trade-off, who actually stands behind the release?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'You cannot set safety rules from the sidelines',
        objectionBody:
          'John Rawls asks you to put ordinary people first, since they can least afford an untested AI failure. Even so, a lab that falls behind on capability loses its seat at the table, so protecting the public long-term may mean staying strong today.',
        sharpQuestion:
          'How do you protect vulnerable users tomorrow if giving away chips leaves Meridian too small to shape the rules?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Half-measures in safety are just cheap cover',
        objectionBody:
          'Giving half your share looks like a sensible compromise in a board meeting, though powerful AI does not fail politely in half-measures. Either you test a model properly before launch, or the public becomes your test lab.',
        sharpQuestion:
          'Is a half share real wisdom, or a way to buy good PR at half price?',
      },
      'relational-harmony': {
        challenger: 'arendt',
        objectionHeading: 'Good manners cannot replace holding rivals to account',
        objectionBody:
          'Confucius valued warm ties and saving face among peers. Inside a safety group, being too polite makes it easy to look away when a rival holds back its machines.',
        sharpQuestion:
          'Are you building real trust across AI labs, or dodging a hard fight with Helios?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'Judge a safety group by the harm it actually stops',
        objectionBody:
          'Hannah Arendt calls for steady loyalty to shared institutions, while Amartya Sen insists they only count if they protect real people. Pouring scarce chips into a group that lets free-riders coast keeps the shell alive while missing the point.',
        sharpQuestion:
          'When a safety group stops enforcing its own rules, is it more responsible to keep paying or force it to change?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stood by your opening call on shared safety testing, refusing to let launch pressure lower your bar. In a field where promises often vanish three weeks before release, consistency is something regulators and scientists remember.',
      revisedPrinciple:
        'Seeing Helios hold back and feeling the heat from your investors, you adjusted Meridian\'s share instead of carrying an unfair load forever. The hard part now is stopping smart self-defence from turning into lasting cynicism about outside testing.',
      mandateLost:
        'Your investors pulled their backing before your testing plan could settle. Skipping shared safety may win a launch window, though no company can outrun a collapse in public trust.',
    },
    handCrafted: true,
  },

  'frontier-foundry-allocation': {
    scenarioId: 'frontier-foundry-allocation',
    motif: 'wafer-lattice',
    kicker: 'Frontier Tech | Dispatch IV',
    subtitle:
      'In cutting-edge chipmaking, one factory bottleneck turns every contract into a test of mutual survival.',
    leadPhilosophers: ['rawls', 'machiavelli'],
    openingEssay: [
      'Everything in modern AI eventually squeezes through a handful of chip factories running flat out. At Vectora Compute, your next AI chips have strict data-centre delivery dates, while Formosa Foundry holds near-total control over the top factory lines needed to build them. Rival tech giants and phone makers are queuing for the exact same factory slots.',
      'This deal is about much more than haggling over price. A balanced contract with fair upfront deposits keeps engineers on both sides talking openly when early chip faults appear, so supplies keep moving. Threatening to walk away to another factory might win a cheaper price if Formosa blinks, though if they call your bluff and hand your slots to a rival, Vectora is left with empty data centres and months of delay.',
      'John Rawls and Niccolo Machiavelli represent the two instincts in the room. Rawls asks what deal both sides would sign if they did not know which chair they sat in, recognising that both carry huge upfront costs. Machiavelli notes that monopolies never soften because you asked nicely: unless Vectora shows real leverage, your profits end up paying for Formosa\'s next factory.',
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Offer a Fair Deposit and Shared Risk',
        argument:
          'Pairing standard upfront deposits with shared fixes for early chip faults is a fair Rawlsian deal that respects the costs on both sides. Getting engineers aligned early solves faults faster and keeps deliveries on time.',
        moralCost:
          'Accepting standard deposits without pushing harder on price guarantees tough questions from your finance committee.',
        philosopherVoice: 'rawls',
      },
      'firm-offer': {
        heading: 'Push for a Bulk Volume Discount',
        argument:
          'Using your multi-year chip orders to push for lower prices while keeping deposits intact is sharp, disciplined bargaining. It reflects Vectora\'s value as a major buyer without pushing Formosa past breaking point.',
        moralCost:
          'Testing Formosa\'s price floor slows down the contract, makes their engineers more guarded, and leaves less room if schedules slip.',
        philosopherVoice: 'aristotle',
      },
      'hardball-ultimatum': {
        heading: 'Threaten to Move to a Rival Factory',
        argument:
          'Setting a hard price cap backed by a real threat to pull your designs uses the one thing Machiavelli trusts: leverage. If Formosa fears losing a flagship AI client, Vectora wins lower costs and guaranteed slots.',
        moralCost:
          'If Formosa calls your bluff and hands those scarce slots to a rival cloud giant, Vectora eats huge launch delays and stranded buildings.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Formosa\'s factory board has met your opening offer with rare openness, locking in dedicated packaging lines and putting senior engineers on your chip checks ahead of production. Your factory schedule looks sturdier than it has all year.\n\nWarm ties at the factory rarely satisfy the finance team at home. Your cost directors are already asking if Formosa\'s quick yes means Vectora paid more than it had to.',
      mixedResponse:
        'Formosa Foundry has kept talks polite while tightening its terms, offering small bulk discounts only in exchange for bigger upfront deposits and stricter order locks. Factory contacts say rival tech giants are bidding hard for any spare slots.\n\nVectora sits on a narrow ledge: respected enough to stay near the front of the queue, and reminded plainly that factory space carries no sentimentality.',
      defectiveResponse:
        'Formosa\'s board has dug in, holding firm on high chip prices and warning that unconfirmed slots go to rival buyers at month\'s end. The easy chats between engineering teams have turned into stiff legal letters.\n\nWith your finance committee demanding lower costs and cloud clients waiting on deliveries, every counter-offer now risks getting locked out of the factory.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Playing fair without leverage invites overcharging',
        objectionBody:
          'Kant warns against using threats to force a deal, though Formosa sits on one of the tightest bottlenecks in the world economy. Refusing to use real bargaining power against a near-monopoly does not create fairness; it locks in your dependence.',
        sharpQuestion:
          'When the other side owns the factory, how do you stop playing nice from turning into paying whatever they ask?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Steady supply should not hide one-sided risk',
        objectionBody:
          'Signing fast keeps chips flowing to the wider AI market, though one-sided upfront deposits dump all downturn risk onto Vectora. When a contract is lopsided, smaller partners usually take the first hit when demand slows.',
        sharpQuestion:
          'If you sign unfair deposits just to keep chips moving, who absorbs the blow when the market cools?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Protecting buyers takes commercial nerve',
        objectionBody:
          'Rawls points to the developers and data-centre crews whose jobs depend on timely chips. Still, a chipmaker that overpays at the factory passes higher prices straight on to every customer.',
        sharpQuestion:
          'Where is the real balance between securing supply today and keeping computing affordable tomorrow?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'An empty bluff wrecks the teamwork chipmaking needs',
        objectionBody:
          'Threatening to walk away sounds tough in a budget meeting, though cutting-edge chipmaking relies on honest, daily fixes between engineers. Treating Formosa like an enemy can kill the cooperation that keeps defect rates low.',
        sharpQuestion:
          'Even if a hardball threat trims prices on paper, what does it cost when factory engineers stop sharing problems?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Bowing to one supplier narrows your future',
        objectionBody:
          'Confucius prized long-term harmony between partners, though too much deference to one dominant factory leaves a whole industry hostage to a single choke point. Building real resilience sometimes takes uncomfortable friction.',
        sharpQuestion:
          'Are you building a healthy partnership with Formosa, or excusing a single-supplier trap you ought to challenge?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'You cannot bully a physical shortage',
        objectionBody:
          'Hannah Arendt urges leaders to defend their company\'s independence, though trying to bend a fully booked factory by sheer force ignores physical reality. Zhuangzi noted that punching a boulder bruises your hand and leaves the rock unmoved.',
        sharpQuestion:
          'Are you showing strong leadership, or mistaking table-pounding for actual control over supply?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stuck to your bargaining approach all the way through the factory deal, refusing to let chip scarcity or cost pressure knock you off course. In semiconductors, partners remember who dealt straight when slots were tight.',
      revisedPrinciple:
        'Reading Formosa\'s stance and the heat from your finance committee, you shifted your negotiating line mid-deal to protect deliveries. Now comes the patient work of turning a signed contract into working chips.',
      mandateLost:
        'Your finance committee pulled your mandate before the deal closed, unhappy with either the price paid or the supply risk left open. The chip schedule keeps moving; another executive will now walk Vectora onto the factory floor.',
    },
    handCrafted: true,
  },

  'frontier-autonomous-rollout': {
    scenarioId: 'frontier-autonomous-rollout',
    motif: 'metro-avenue',
    kicker: 'Frontier Tech | Dispatch V',
    subtitle:
      'On crowded city streets, racing to be first turns ordinary pedestrians into unwitting test subjects.',
    leadPhilosophers: ['kant', 'arendt'],
    openingEssay: [
      'Under trial city permits, central avenues have turned into a live test track for driverless cabs. At Waypoint Autonomy, your cars have logged millions of test miles, though busy streets still throw up messy surprises like blocked ambulances, sudden roadworks, and chaotic drop-offs. Across town, Stratos Mobility is lining up its own cars ahead of a big funding round.',
      'This launch race is a game of chicken on public roads. If Waypoint rolls out slowly in quieter outer districts and shares safety logs with city hall, public trust grows steadily, though Stratos may grab the downtown headlines. If both firms flood rush-hour streets at once, traffic jams and blocked emergency crews almost guarantee a city-wide ban that parks everyone.',
      'Immanuel Kant and Hannah Arendt bring plain clarity to the kerbside. Kant says you may never use people as mere tools for your own goals: turning pedestrians, cyclists, and paramedics into unwitting beta testers to win funding breaks basic respect. Arendt adds that when tech firms treat public streets as private market turf, they wear down the civic trust a city depends on.',
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Roll Out Slowly in Quieter Zones',
        argument:
          'Expanding step by step in outer districts while sharing safety logs respects residents as Kant demands and honours the civic duty Arendt describes. Proving safety in daylight earns lasting city trust.',
        moralCost:
          'Giving up immediate downtown buzz lets Stratos win early rider habits, bringing heavy heat from your venture board.',
        philosopherVoice: 'kant',
      },
      'escalate-hawk': {
        heading: 'Launch Across the City Centre Now',
        argument:
          'Putting driverless cars onto busy downtown streets at rush hour shows instant momentum and dares Stratos to blink first. In a pricey transport market, grabbing prime commuter routes can look like the only way to survive.',
        moralCost:
          'Pushing driverless cars into peak traffic forces risk onto unwilling citizens and invites a headline crash that gets every fleet banned.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'City planners say Stratos Mobility is showing real discipline. Instead of flooding central streets at morning rush hour, Stratos has kept its driverless cars in calmer outer districts and shared clean safety logs with city hall.\n\nPublic trust is rising, though patience rarely excites a board watching monthly costs. Directors are already asking if Stratos\'s caution gives Waypoint a clear shot at taking downtown first.',
      mixedResponse:
        'Insurers and street observers say Stratos is pushing city hall\'s patience. On paper it still backs a slow rollout, though it has started sending driverless demo cars onto busy central streets late at night to drum up press buzz.\n\nWaypoint faces a tough call: stick to outer zones while a rival grabs downtown headlines, or match their move and raise the odds of a street mess neither firm survives.',
      defectiveResponse:
        'Stratos Mobility has dropped all caution and launched a rush-hour blitz across the city centre, packing downtown pick-up spots with cheap rides ahead of its funding target. City officials are already taking angry calls from bus drivers and paramedics.\n\nYour board warns that giving up downtown riders now could be permanent. Two huge fleets are heading for the same jammed avenues while city permits hang by a thread.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Being patient can leave the safer cars parked',
        objectionBody:
          'Kant forbids treating commuters as tools in a business race, though transport markets often reward whoever wins rider habits first. If Waypoint\'s careful approach hands the city centre to a sloppier rival, strict ethics can put less tested cars on the road.',
        sharpQuestion:
          'Have you really protected the city if your restraint hands central streets to a less careful operator?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Future safety gains do not excuse today\'s risk',
        objectionBody:
          'Backers argue that scaling driverless cars fast saves lives later by replacing distracted human drivers. Promising fewer crashes in five years does not give you the right to expose today\'s walkers to unfinished software.',
        sharpQuestion:
          'By what right do you decide that today\'s pedestrians must carry early risk for tomorrow\'s safety numbers?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Too much caution can stall real help for residents',
        objectionBody:
          'Rawls rightly puts cyclists, older walkers, and ambulance crews first when a car misreads a junction. Staying forever in easy suburbs also denies disabled riders and night-shift workers reliable transport.',
        sharpQuestion:
          'How do you tell careful phased testing apart from fear of facing real city streets?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Copying a reckless rival is not smart judgement',
        objectionBody:
          'Speeding up your downtown launch to match Stratos sounds like flexible business sense, though Hannah Arendt warned that copying a rival\'s bad behaviour strips away personal responsibility. Once both fleets clog rush-hour streets, neither side can hide behind market pressure.',
        sharpQuestion:
          'If the city bans driverless cars after you matched Stratos\'s rush, will rival pressure excuse your choice?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Cosy ties with city hall still need real results',
        objectionBody:
          'Confucius valued polite, steady relations with officials and peers, though staying cosy on quiet suburban loops delays the hard fixes only real city driving teaches. Getting along with city hall means little if the cars never grow up.',
        sharpQuestion:
          'Are you building real public trust for full-scale service, or keeping permits safe by avoiding the streets that count?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Tidy safety plans often miss messy street life',
        objectionBody:
          'Hannah Arendt reminds leaders that streets are shared public spaces, though even earnest safety rules can turn into rigid box-ticking that confuses dashboards with street sense. Zhuangzi would ask if your cars are learning to flow with the city or forcing rigid rules onto it.',
        sharpQuestion:
          'Does your rollout listen to how people actually use the street, or just tick boxes in your control room?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You steered Waypoint through the city launch without dropping the safety bar you set at the start. In real-world AI, where one bad kerbside crash can wipe out years of work, holding steady shows regulators and residents where you stand.',
      revisedPrinciple:
        'Watching Stratos move and feeling the heat from your board, you changed Waypoint\'s launch speed to match the race outside. What counts now is whether your engineers see that shift as smart adaptation or permission to let a rival set your safety bar.',
      mandateLost:
        'Your venture board pulled your mandate before the downtown rollout could settle, unwilling to stomach either lost riders or clashes with city hall. The depots will still send cars out tomorrow, just under someone else\'s sense of speed.',
    },
    handCrafted: true,
  },

  'frontier-benchmark-disclosure': {
    scenarioId: 'frontier-benchmark-disclosure',
    motif: 'benchmark-caliper',
    kicker: 'Frontier Tech | Dispatch VI',
    subtitle:
      'In AI safety, an honest outside report costs a week of applause and buys years of real trust.',
    leadPhilosophers: ['kant', 'zhuangzi'],
    openingEssay: [
      'Days before a big AI launch, the gap between marketing hype and real testing is at its widest. Inside Borealis AI, outside testers have found stubborn errors where the model makes things up and fails basic safety checks, looking far uglier than the headline scores. Across the market, Apex Systems is preparing its own release and pitching banks and government buyers.',
      'Deciding what to share before launch is a classic trust test where truth costs money and spin is cheap. Publishing an unedited outside safety report slows launch buzz and hands rivals talking points, while proving to serious buyers that Borealis can be trusted. Shipping a glossy summary or cherry-picked scores wins launch-day headlines, though it leaves everyone exposed to a nasty trust crash once buyers hit hidden flaws in real work.',
      'Immanuel Kant and Zhuangzi look at this choice from two sharp angles. Kant treats public honesty as a flat duty: hiding known flaws uses buyers and regulators as tools to hit a launch date. Zhuangzi adds a dry take on ego: chasing top leaderboard scores blinds labs to reality, while a craftsperson who speaks plainly about a tool\'s limits keeps both clarity and freedom.',
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Publish the Full Outside Safety Report',
        argument:
          'Releasing unedited outside tests, real failures, and clear limits turns safety from PR spin into solid proof. As Kant argued, honesty treats buyers and citizens as adults who deserve to know a tool\'s limits before trusting it.',
        moralCost:
          'Putting unsolved flaws on the record slows your launch and hands Apex easy talking points in live sales pitches.',
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Ship a Standard Summary Sheet',
        argument:
          'Sharing basic internal test tables matches what most firms do without slowing the launch or exposing raw flaws. It tries to sit between full outside reporting and hiding problems.',
        moralCost:
          'Unchecked internal summaries look more and more like sales copy, leaving Borealis exposed if outside testers find hidden flaws later.',
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Promote Cherry-Picked Top Scores',
        argument:
          'Showing off your best test prompts while leaving out known errors maximises launch-day buzz in a noisy market. When buyers get dazzled by top rankings, pointing out your own flaws can look naive.',
        moralCost:
          'Hiding real failures crosses from optimism into deception, inviting angry buyers, regulator fines, and a lasting loss of trust.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Outside test groups say Apex Systems has surprised everyone by raising the bar, giving independent testers early access and publishing blunt notes on its own model flaws alongside launch.\n\nBank and government buyers have cheered that honesty, making outside testing the new normal almost overnight. It also puts Borealis under a brighter light: every flaw left in your own model now faces tougher comparison.',
      mixedResponse:
        'Beta testers say Apex has taken the polished middle road: releasing a thick internal report full of flattering averages while refusing to let outside groups test the model unedited.\n\nBorealis faces a tough spot: take the delay and blunt headlines of outside testing while a rival enjoys clean press, or match their polished summary and hope nothing breaks in live use.',
      defectiveResponse:
        'Apex Systems has launched with a loud marketing push built on cherry-picked scores, leaving out known errors that early bank testers are already muttering about in private.\n\nYour sales leads point straight to Apex\'s glowing press as proof that full outside testing only slows you down. Under that applause sits a fragile setup waiting for one public failure to wreck buyer trust.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Blunt honesty can hand sales to a noisier rival',
        objectionBody:
          'Kant demands full truth before launch no matter the business cost, though buying committees still get swayed by shiny headline scores. If publishing raw flaws stalls Borealis while Apex wins bank contracts, strict honesty may put less tested AI into live use.',
        sharpQuestion:
          'If total honesty loses the contract to a rival that hides its flaws, have you actually made things safer?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Smoother sales do not excuse selective truth',
        objectionBody:
          'Defending glossy summaries because they calm nerves and speed up AI use treats truth like a marketing dial. Even if early sales go smoothly, a market built on hidden flaws breaks the honest feedback needed to fix real bugs.',
        sharpQuestion:
          'Would you trust a hospital or airline supplier that used your exact habit of leaving out awkward safety tests?',
      },
      'protect-the-vulnerable': {
        challenger: 'zhuangzi',
        objectionHeading: 'Thick test reports can still miss everyday failures',
        objectionBody:
          'John Rawls rightly focuses on everyday people and small firms least able to spot AI errors, though formal outside reports can create a false sense of safety. Zhuangzi warned that people who worship the ruler stop looking at the real world outside its marks.',
        sharpQuestion:
          'Does your safety report show how the model actually breaks in ordinary hands, or just tick off a specialist checklist?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Standard summary sheets often hide silence',
        objectionBody:
          'Shipping a normal internal summary feels safe in a launch meeting, though when every company hides behind polite boilerplate, real accountability disappears. Hannah Arendt warned that standards rot whenever routine paperwork replaces honest judgement.',
        sharpQuestion:
          'How can a cautious bank tell your standard summary apart from a rival trying to bury awkward bugs?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Warm reassurance cannot replace proof buyers can check',
        objectionBody:
          'Confucius valued steady trust and good rapport with partners, though without outside evidence people can check, soothing words slide into wishful thinking. Giving buyers real choice takes facts they can test.',
        sharpQuestion:
          'If no outside tester checks the raw failures, how do you know trust rests on facts and not habit?',
      },
      'institutional-responsibility': {
        challenger: 'mill',
        objectionHeading: 'Endless testing also has a real public cost',
        objectionBody:
          'Hannah Arendt urges safety leads to guard standards over launch speed, though endless test loops can hold back helpful medical, science, and school tools for months. John Stuart Mill would ask if the last tiny bug caught is worth the real help delayed.',
        sharpQuestion:
          'Where does serious safety testing end and cautious delay that holds back useful tools begin?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the launch through without bending the honesty bar you set before the first score table was drafted. In a market flooded with hype, a costly truth carries weight precisely because rivals cannot fake it on the cheap.',
      revisedPrinciple:
        'Facing live heat from Apex\'s launch and tight internal deadlines, you shifted what you chose to share before shipping. The real test now is whether Borealis treats that shift as a one-off compromise or a new lower floor.',
      mandateLost:
        'Your risk committee pulled its backing before your testing plan could anchor the launch, unhappy with either the delays or the exposure. You leave knowing the real flaws are still in the model, no matter how neat the launch slides looked.',
    },
    handCrafted: true,
  },

  'frontier-nuclear-ppa': {
    scenarioId: 'frontier-nuclear-ppa',
    motif: 'baseload-dome',
    kicker: 'Frontier Tech | Dispatch VII',
    subtitle:
      'In a sealed bid for steady nuclear power, overpaying to block a rival can saddle a company with decades of debt.',
    leadPhilosophers: ['mill', 'rawls'],
    openingEssay: [
      'As AI data centres grow into massive campuses, reliable clean electricity has become even harder to get than chips. At Zenith Compute, planners are sealing a bid for a rare nuclear plant restart that can power next-generation servers round the clock. Across the table sits Hyperion Cloud, flush with cash and racing to lock down power before its next wave of servers arrives.',
      'A sealed auction for decades of nuclear power packs huge business and public stakes into one price. Bidding within what your business can actually afford protects your finances and keeps local power prices sane, though it risks losing a rare clean-energy site to Hyperion. Bidding sky-high locks out your rival on day one, though it risks strapping Zenith to crushing fixed bills for decades while driving up local electricity costs.',
      'John Stuart Mill and John Rawls bring two vital public tests to the table. Mill asks about lasting benefit: using scarce clean power for AI only helps society if the winner stays healthy enough to build useful things without warping energy prices. Rawls adds a fairness check: when rich tech firms bid hard for nuclear power, ordinary homes and local factories outside the fence must not be left paying higher bills.',
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Cap Your Bid at What You Can Afford',
        argument:
          'Keeping your sealed price tied strictly to what your servers can earn follows Mill\'s practical focus on lasting value. Refusing to chase wild prices saves cash for better hardware and keeps local power rates steady.',
        moralCost:
          'Strict price discipline risks losing a rare clean nuclear site to Hyperion, slowing your growth and drawing sharp investor fire.',
        philosopherVoice: 'mill',
      },
      'market-bid': {
        heading: 'Bid the Going Fair Market Rate',
        argument:
          'Offering a fair going rate with sensible yearly adjustments aims for a balanced Rawlsian middle ground. It funds the nuclear restart properly without using big tech cash to warp local power bills.',
        moralCost:
          'Bidding the going rate will not stop Hyperion if they throw money at a knockout bid, and it still squeezes profits if AI prices fall.',
        philosopherVoice: 'rawls',
      },
      'overbid-blitz': {
        heading: 'Submit a Knockout Bid to Block Rivals',
        argument:
          'Locking in high guaranteed payments well above normal rates aims to starve rival labs of clean power and build a wall they cannot copy. In a fierce infrastructure race, owning dedicated nuclear power can look like the winning move.',
        moralCost:
          'Overpaying traps Zenith in crushing bills for decades, risks deep debt if chips get more efficient, and pushes up power costs for local households.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Power advisers report unexpected price discipline from Hyperion Cloud. Instead of stretching its budget for a wild knockout bid, Hyperion appears to be pricing its sealed offer close to sensible market rates.\n\nCalm bidding from a rich rival keeps the nuclear restart viable without inflating local bills. It also plants an obvious temptation in your boardroom: if Hyperion is bidding sensibly, a small bump over your cap might win the site cleanly.',
      mixedResponse:
        'Grid advisers paint a tight, careful picture of Hyperion\'s bid. Its board has cleared competitive market rates while stopping short of uncapped multi-decade promises that would scare lenders.\n\nZenith sits on a knife edge: close enough to fair value to bid responsibly, and close enough to fear that one wrong number either loses rare power or weighs down costs for decades.',
      defectiveResponse:
        'Advisers confirm that Hyperion Cloud is preparing an aggressive knockout bid, ready to pay far above normal rates just to keep rival AI builders off the nuclear site. Its bosses look set on buying scarce power first and worrying about profits later.\n\nYour sales leads warn that losing dedicated power could stall your next two chip generations. The sealed envelope now comes down to one sharp question: do you fear losing the site more than winning it at a ruinous price?',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Sticking rigidly to a spreadsheet can miss the bigger picture',
        objectionBody:
          'Treating internal price caps as sacred rules ignores what happens if Hyperion wins the plant on reckless debt. Sticking purely to your own limit does not guarantee a good result for Zenith or for clean energy.',
        sharpQuestion:
          'If refusing to bend your budget hands rare clean power to a reckless rival, who actually wins?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'AI growth cannot ignore who pays the power bill',
        objectionBody:
          'Locking in clean nuclear power for AI sounds good on paper, though bidding far above normal rates ripples straight into local power prices. Ordinary households and local factories should not end up subsidising a tech bidding war.',
        sharpQuestion:
          'If your bid drives up local electricity rates, can you still claim the deal serves the wider public?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Protecting the grid takes holding a seat at the table',
        objectionBody:
          'Rawls urges you to protect local bill-payers from price spikes, though walking away from nuclear power hands the field to less careful tech giants. Staying pure on price does not give Zenith the clout to push for fairer grid deals.',
        sharpQuestion:
          'How will Zenith champion fair clean energy if it hands every prime power site to rivals?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Copying the market rate is not independent judgement',
        objectionBody:
          'Bidding the going market rate feels safe in a finance review, though in an overheated AI boom market rates often reflect crowd mania, not real value. Following the herd just spreads the blame when prices turn.',
        sharpQuestion:
          'Are you showing real financial care, or hiding behind the crowd so your bid looks safe?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Holding back together must not starve clean energy',
        objectionBody:
          'Confucius valued orderly restraint among peers, though restarting a nuclear plant takes real, long-term money to pay for complex engineering and safety checks. Too much unspoken caution among bidders can stop vital clean power from ever opening.',
        sharpQuestion:
          'Where does careful pricing end and starving a vital clean-energy project begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'A giant power moat can turn into a decades-long cage',
        objectionBody:
          'Hannah Arendt urges leaders to steward serious infrastructure, though signing fixed power bills for decades assumes today\'s chip power hunger will never drop. Zhuangzi noted that gripping a prized asset too tightly often kills the freedom you need to adapt.',
        sharpQuestion:
          'Does good stewardship mean owning the nuclear site at any price, or staying free to adapt as hardware changes?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You sealed Zenith\'s final bid without dropping the budget discipline or public-grid care you set before the auction opened. Decades from now, your balance sheet and local grid stability will deliver a truer verdict than tomorrow\'s press release.',
      revisedPrinciple:
        'Reading the heat around Hyperion\'s bid, you adjusted your price before the sealed tender closed. Your shift will be judged by whether Zenith turns that power into lasting value without straining its finances or the local grid.',
      mandateLost:
        'Your finance board pulled its backing before the power deal could play out. Your exit shows how thin the margin gets when decades-long nuclear plants meet impatient tech money.',
    },
    handCrafted: true,
  },
};

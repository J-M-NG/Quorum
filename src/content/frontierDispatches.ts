import type { EditorialDispatch } from '../engine/types';

export const FRONTIER_DISPATCHES: Record<string, EditorialDispatch> = {
  'frontier-talent-poaching': {
    scenarioId: 'frontier-talent-poaching',
    motif: 'talent-atelier',
    kicker: 'Frontier Tech | Dispatch I',
    subtitle:
      'When six engineers can make or break a flagship training run, hiring restraint stops looking polite and starts looking expensive.',
    leadPhilosophers: ['aristotle', 'machiavelli'],
    openingEssay: [
      "At Aethelgard AI, the real bottleneck on the flagship training roadmap is no longer GPUs or megawatts. It is the tiny global pool of principal systems and alignment researchers who know how to keep a frontier run stable when gradients go sideways at scale. Across town, Solstice Intelligence Labs is rebuilding its post-training stack with fresh sovereign money and an unforgiving launch date. For two years, both labs have lived by an unwritten truce: recruit hard from universities and conferences, and keep your hands off each other's core teams mid-cycle.",
      "Once that truce breaks, the damage spreads fast. Signing packages detach from reality, multi-year safety experiments stall because the lead author walked out on a Friday afternoon, and senior staff spend half their week fielding recruiter calls instead of debugging alignment failures. The catch is that restraint only works if both sides honour it. If Aethelgard plays by the old rules while Solstice lifts two irreplaceable systems architects, your flagship release slips by two quarters and your growth investors will ask why you showed up to a knife fight with a code of conduct.",
      "Aristotle and Niccolo Machiavelli sit on opposite sides of this table. Aristotle's point is practical as much as moral: a serious craft only survives when its leading workshops resist short-term raiding that wrecks the shared trade. Machiavelli has no patience for gentlemanly understandings between well-funded rivals. Informal truces last right up until someone faces a make-or-break launch deadline; wait for your competitor to honour custom, and you end up training their next engineering bench for them.",
    ],
    positionEssays: {
      cooperate: {
        heading: 'Honour Structured Hiring Norms',
        argument:
          "Recruiting through open academic pipelines and staying out of Solstice's core teams treats frontier research as a working craft, not a bidding war. Following Aristotle, holding the line keeps multi-year safety work intact and stops compensation from spiralling past anything the business can sustain.",
        moralCost:
          "Unilateral restraint leaves Aethelgard's key engineers wide open to outbound approaches from Solstice, and your venture partners will be blunt if flagship milestones slip.",
        philosopherVoice: 'aristotle',
      },
      defect: {
        heading: 'Launch Targeted Signing-Bonus Raids',
        argument:
          'Putting accelerated equity packages in front of rival leads accepts how winner-takes-most AI markets actually work. Under Machiavellian logic, locking down scarce technical leadership before a flagship launch protects your roadmap and answers the board before the gap widens.',
        moralCost:
          'Starting targeted raids blows up sector hiring norms, spikes burn rates at both labs, and shreds the collegial safety culture that frontier teams rely on.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Recruiters and academic lab leads report that Solstice Intelligence Labs has held its fire. Instead of waving accelerated equity grants at Aethelgard's post-training leads, Solstice has stuck to doctoral fellowships and open-market hiring.\n\nBoth research floors stay focused for now, though peace in a tight talent market is always rented, never owned. Your growth partners are already asking whether you passed up a rare window to slow down a rival while its new team is still finding its feet.",
      mixedResponse:
        "Executive search desks are picking up a split approach from Solstice. Its leadership has stayed clear of a full-scale raid on your alignment group, while routing bespoke, retention-busting offers to two senior infrastructure engineers through third-party headhunters.\n\nAethelgard is stuck in an awkward middle ground: not in open war, but no longer protected by a working truce. Every hiring review now comes down to one call: is Solstice filling two narrow holes, or testing how much poking you will take before hitting back?",
      defectiveResponse:
        "The truce is dead. Solstice Intelligence Labs has rolled out a coordinated wave of accelerated equity offers aimed straight at Aethelgard's principal systems architects, pairing outsized signing grants with 72-hour exploding deadlines ahead of its launch.\n\nTeam leads on your research floor are fielding approaches every morning, and venture partners are pushing for immediate retaliatory raids. This is no longer a polite debate about research culture; it is a live test of retention, burn discipline, and nerve.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Informal restraint does not bind a desperate rival',
        objectionBody:
          'Kantian duty asks you to follow a hiring rule you would want every AI lab to adopt. Solstice does not answer to a philosophy seminar; it answers to sovereign backers demanding a flagship release. If you refuse to compete hard while your rival strips out your systems bench, clean hands will not rescue a stalled roadmap.',
        sharpQuestion:
          'What good is a pure hiring rule if it puts your best alignment researchers inside a less cautious lab?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Sector stability must not turn into a wage cartel',
        objectionBody:
          "Defending hiring restraint in the name of research continuity sounds noble at an executive off-site, though competition regulators investigate informal non-solicitation pacts for a reason. When rival employers agree to cool recruitment, the line between protecting scientific focus and capping researchers' pay gets uncomfortably thin.",
        sharpQuestion:
          'Are you protecting the research ecosystem, or keeping a lid on what talented scientists can earn by moving?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'A stalled lab protects nobody',
        objectionBody:
          'John Rawls points you toward the junior engineers, academic partners, and ordinary users who pay the price when frantic hiring wars destabilise safety teams. Even so, if Aethelgard loses its training lead and hands commercial dominance to Solstice, your safer culture loses the funding it needs to matter.',
        sharpQuestion:
          'Which risk hurts more: messy pay turbulence this quarter, or handing frontier leadership to a rival next year?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Selective counter-raids still normalise predation',
        objectionBody:
          'Aristotelian moderation promises a sensible middle lane between passivity and all-out war. In executive recruiting, a single selective raid almost never stays single for long. Hannah Arendt noted that institutional norms rarely collapse through grand villainy; they die through reasonable-sounding exceptions repeated under deadline pressure.',
        sharpQuestion:
          'Once you sign off on one surgical counter-offer to save a milestone, what is left of the standard you claimed to hold?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Founder collegiality can disguise a rigid market',
        objectionBody:
          'Confucian stewardship prizes steady trust and courtesy between peer labs. Still, good science also depends on researchers being free to move toward better compute, clearer missions, and fair pay. Working too hard to keep relations smooth with Solstice leadership can put institutional comfort ahead of individual agency.',
        sharpQuestion:
          'Does your truce with Solstice serve the researchers doing the work, or the boards trying to hold down equity dilution?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'No lab owns the minds that walk through its doors',
        objectionBody:
          'Hannah Arendt urges executives to protect the continuity of the institutions they run, yet treating researchers as strategic assets to be fenced in confuses control with loyalty. Zhuangzi would ask why two labs are arguing over who gets to cage talent instead of building a workshop people choose not to leave.',
        sharpQuestion:
          'Are you defending a healthy lab, or leaning on external norms to cover for retention you should be earning inside the building?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the training cycle through without abandoning the hiring standard you set before the first headhunter called. In frontier tech, where scarcity pushes boards to rewrite their own rules overnight, holding steady sends a clear signal to scientists, regulators, and competitors. Time will tell whether your discipline anchored a saner research culture or simply left Aethelgard paying the bill alone.',
      revisedPrinciple:
        'Facing live outbound offers from Solstice and impatient venture partners, you changed your recruitment stance before principle collided head-on with operational reality. Adjusting under pressure is not cynicism, though every pivot leaves a mark inside an engineering organisation. Now you have to see whether your teams read the shift as pragmatic defence of the mission, or as proof that norms expire whenever a launch slips.',
      mandateLost:
        'Your lead venture growth partners pulled their backing before the flagship cycle could prove your talent strategy right. Running a frontier AI lab sits right between the patient culture good science needs and the quarterly velocity private capital demands. The models will still train next quarter, just under someone else\'s hiring doctrine.',
    },
    handCrafted: true,
  },

  'frontier-open-weights-eval': {
    scenarioId: 'frontier-open-weights-eval',
    motif: 'protocol-rings',
    kicker: 'Frontier Tech | Dispatch II',
    subtitle:
      'An open agent protocol grows the whole market, provided neither platform tries to sneak a tollbooth onto the bridge.',
    leadPhilosophers: ['confucius', 'sen'],
    openingEssay: [
      'Autonomous agents are moving out of toy demos and into live enterprise workflows: touching production databases, code repositories, and financial approvals. At Foundry Agentic Systems, the engineering case for an open protocol covering tool-calling, sandboxing, and agent hand-offs is straightforward. Big enterprise buyers will not bet core operations on a single vendor if switching costs look like a trap. Across the market, Kestrel Autonomous Platforms already has wide SDK adoption and a board pushing hard to monetise managed hosting inside a closed stack.',
      'This is a classic stag hunt dressed up in developer tooling. If Foundry and Kestrel both ship canonical tool schemas and cross-runtime sandboxing adapters under neutral governance, cautious buyers open their budgets, third-party toolmakers build once for everyone, and the whole category expands. If Foundry opens its runtime alone while Kestrel locks accounts into exclusive native connectors, Foundry eats the engineering cost of neutrality while Kestrel pockets high-margin hosting lock-in.',
      'Confucius and Amartya Sen cut past the spec sheet to the real choice underneath. Confucius argues that workable order rests on trustworthiness and shared rules: a healthy ecosystem only forms when the biggest players hold back narrow self-interest so smaller builders can rely on common ground. Sen frames the same question through capability: does your software architecture widen real freedom of choice for enterprises and independent developers, or funnel them into walled dependency?',
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Ship Open Interoperable Protocol',
        argument:
          'Publishing canonical tool schemas and cross-runtime sandboxing adapters under neutral governance treats developer infrastructure as shared public plumbing, not a private toll road. For Confucius and Sen alike, mutual openness builds trust and gives enterprises and independent toolmakers room to manoeuvre.',
        moralCost:
          'Opening up unilaterally drops switching costs for your own customers, leaving Foundry exposed to margin squeeze if Kestrel traps enterprise accounts inside a walled SDK.',
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Lock In Proprietary Runtime',
        argument:
          'Putting engineering effort into exclusive native connectors protects Foundry from partner defection and keeps managed hosting margins funding core reliability. When a rival is under heavy board pressure to monetise, a tight proprietary stack can look like the only reliable way to stay funded.',
        moralCost:
          'Retreating behind proprietary walls splits the agent ecosystem in two, saddles enterprises with brittle glue code, and invites regulators to step in on API portability.',
        philosopherVoice: 'sen',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Open-source maintainers and enterprise architects are reporting genuine follow-through from Kestrel Autonomous Platforms. Instead of keeping its tool-calling bindings behind paid hosting tiers, Kestrel has put senior runtime engineers onto the neutral working group and shipped compatible sandboxing adapters.\n\nInteroperability is already unfreezing enterprise buyers who had stalled procurement over lock-in fears. Even so, your Platform Ecosystem Growth Board is watching hosting conversion rates like a hawk: once the walls come down, whoever executes best takes the revenue.',
      mixedResponse:
        "Kestrel's public message and its product roadmap are pulling in different directions. Its developer-relations team praises open agent schemas on conference stages, while enterprise beta feedback shows Kestrel keeping its highest-value memory and orchestration hooks locked to its managed cloud.\n\nFoundry is halfway across an open bridge while its rival installs a tollgate at the far end. Sticking with strict neutrality risks subsidising Kestrel's hybrid play; slamming your own stack shut now hands Kestrel an easy talking point with open-source builders.",
      defectiveResponse:
        'Kestrel Autonomous Platforms has chosen the walled garden. It has bundled exclusive enterprise connectors and proprietary hand-off telemetry into its commercial SDK while pulling engineers off the neutral working-group drafts. Its monetisation committee is betting that developer inertia will beat open-standards idealism.\n\nInside Foundry, sales leads are warning that unilateral openness is becoming free R&D for a rival pitch deck. What started as a shared architectural bet now tests whether an open protocol can survive when the other major platform refuses to play.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'aristotle',
        objectionHeading: 'An open standard with one signatory is not an ecosystem',
        objectionBody:
          'Kantian principle likes open interfaces you could universalise across every software vendor, though interoperability only works if other major platforms actually adopt it. Spending scarce engineering quarters on neutral adapters while Kestrel locks up enterprise budgets confuses good intentions with sound stewardship.',
        sharpQuestion:
          'When does unilateral openness stop helping developers and start weakening the only company championing it?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Fast ecosystem scale can hide sloppy security boundaries',
        objectionBody:
          'Utilitarian optimism celebrates rapid agent adoption and lower switching friction, though open hand-off protocols also widen the attack surface for smaller firms without dedicated security teams. When an unvetted adapter breaks in production, overall category growth is cold comfort to the customer cleaning up the mess.',
        sharpQuestion:
          'Who carries the real operational damage if open interoperability outruns the security discipline of the ecosystem?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Goodwill alone will not break a proprietary moat',
        objectionBody:
          "Rawls and Sen are right to worry about smaller enterprises and independent developers stuck under vendor lock-in, yet clean specifications do not automatically beat an entrenched commercial SDK. If Foundry lets its own commercial position erode, Kestrel's walled stack becomes the default standard by sheer market weight.",
        sharpQuestion:
          "How do you defend developer freedom next year if unilateral openness guts Foundry's ability to compete this year?",
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Defensive walls cause the exact fragmentation they fear',
        objectionBody:
          'Cautious advisers say hold back open schemas until Kestrel proves good faith beyond doubt. When both platforms wait for proof, neither ever steps onto common ground. Confucius puts it plainly: trustworthiness is not a prize handed out after safety is guaranteed; it is the move that makes cooperation possible.',
        sharpQuestion:
          'If both platforms build walled runtimes out of mutual caution, who answers for a fractured decade of enterprise software?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite standards committees can mask slow capture',
        objectionBody:
          'Confucian harmony prizes patient consensus across working groups and peer architects, yet incumbent vendors routinely use polite standards processes to drag out portability while cementing commercial lock-in. Getting along with platform executives is not the same as giving users real choice.',
        sharpQuestion:
          'Are you building genuine shared governance with Kestrel, or politely accommodating its delay while developers stay boxed in?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Premature standards can freeze a young technology',
        objectionBody:
          'Hannah Arendt urges stewards to build durable public institutions, though locking agent protocols into heavy committee governance too early can calcify design choices before anyone knows how agents should work. Zhuangzi points out that water flows best when nobody over-engineers the channel.',
        sharpQuestion:
          "Does enshrining one canonical spec help builders, or tie a fast-moving craft to yesterday's assumptions?",
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stuck to your architectural line through the whole standards cycle, refusing to let short-term hosting anxiety rewrite what Foundry thought developer infrastructure should look like. Platform ecosystems have long memories for who kept faith when switching costs were on the table, and that credibility pays back across enterprise renewals. Whether the shared protocol takes off now or waits for the next wave, your engineering team walks away knowing what it stands for.',
      revisedPrinciple:
        "Reading Kestrel's commercial posture and the pressure from your growth board, you adapted Foundry's protocol strategy to the market in front of you instead of the one in the whitepaper. Adjusting a platform bet when a peer locks its stack is sensible stewardship, as long as tactical defence does not harden into permanent enclosure. The test now is whether Foundry uses its preserved leverage to reopen common ground on sturdier terms.",
      mandateLost:
        'The Platform Ecosystem Growth Board lost patience before the interoperability bet could pay off, deciding that the gap between open-standards ambition and managed-hosting revenue had grown too wide. Coordination games in developer infrastructure rarely fail on the engineering; they fail when commercial patience runs out before network effects kick in. The spec is still public, though someone else will steer its next chapter.',
    },
    handCrafted: true,
  },

  'frontier-safety-pool': {
    scenarioId: 'frontier-safety-pool',
    motif: 'compute-cluster',
    kicker: 'Frontier Tech | Dispatch III',
    subtitle:
      'Shared evaluation compute is the immune system of frontier AI, and every lab is tempted to raid it for the next launch.',
    leadPhilosophers: ['arendt', 'mill'],
    openingEssay: [
      'Inside Meridian Labs, every rack of top-end accelerators is spoken for down to the hour. Pre-training runs, post-training ablations, and enterprise inference all fight over the same finite cluster budget, while your growth syndicate counts every week between flagship checkpoints. Now an independent pre-deployment safety consortium is calling on both Meridian and Helios Frontier Research to deliver the compute allocations and red-team engineering hours they pledged.',
      'Shared evaluation compute is a classic public good with unusually sharp teeth. When leading labs fund independent stress-testing before release, nasty failure modes get caught early, regulators stay calm, and the sector avoids the sudden freeze that follows a public disaster. Withholding your clusters to rush a proprietary release buys an immediate private edge, leaving peers and public institutes to carry the verification cost while the free-rider borrows the legitimacy.',
      "Hannah Arendt and John Stuart Mill capture the two sides of this reckoning. Arendt insists on personal responsibility inside institutions: when frontier capabilities carry broad public risk, hiding behind competitive pressure or board mandates is an abdication of judgement that turns ordinary ambition into collective hazard. Mill adds the blunt utilitarian maths: the cluster hours you give up today are small next to the public damage avoided when dangerous edge cases are caught before shipping.",
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Fund Full Benchmark Slice',
        argument:
          "Delivering your full pledged cluster slice and red-team hours meets Arendt's call for civic responsibility and Mill's case for collective safety. Making pre-deployment verification genuinely independent gives enterprises and citizens a real line of defence.",
        moralCost:
          'Pulling scarce accelerators off flagship training slows your internal launch schedule and guarantees sharp pushback from your growth syndicate if Helios holds back.',
        philosopherVoice: 'arendt',
      },
      'contribute-half': {
        heading: 'Contribute Half Allocation',
        argument:
          'Supplying baseline verification compute while keeping primary clusters on internal training tries to split the difference between sector stewardship and competitive survival. It keeps Meridian inside the consortium charter without wrecking the flagship calendar.',
        moralCost:
          'Half-sized compute slices usually leave the hardest frontier capability evaluations under-tested, turning cautious participation into false comfort.',
        philosopherVoice: 'mill',
      },
      'free-ride': {
        heading: 'Withhold Compute',
        argument:
          'Putting every available cluster into proprietary releases while relying on public consortium outputs maximises near-term training speed in a capital-heavy race. Where peer contributions are hard to audit in real time, hoarding internal compute can look like the sharpest fiduciary move.',
        moralCost:
          'Borrowing credibility from an evaluation pool you refuse to fund erodes sector trust, starves independent safety institutes, and raises the odds of an unexamined failure in production.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Benchmark maintainers and lease partners confirm that Helios Frontier Research has delivered its full pledged cluster slice along with senior red-team engineers. Joint stress-testing has already turned up subtle tool-use failures that neither lab's internal suite had caught.\n\nReal rigour is lifting the consortium's standing with national safety institutes. Back inside Meridian, your growth venture syndicate is already pointing out that both leading labs are now carrying heavier pre-release verification overhead while smaller challengers ship unchecked.",
      mixedResponse:
        'Consortium telemetry shows Helios Frontier Research playing it both ways. It has contributed baseline compute for routine regression checks, while keeping its newest accelerator clusters and senior alignment leads reserved for its coming enterprise launch.\n\nMeridian Labs is left holding an awkward bill: funding the deepest, slowest pre-deployment audits while a well-funded peer puts in just enough to keep its logo on the consortium masthead.',
      defectiveResponse:
        'Channel checks with benchmark coordinators confirm that Helios Frontier Research has paused its cluster contributions to the shared pool, pulling leased capacity into a final sprint before its commercial launch. Publicly, Helios still drops the consortium name into enterprise sales decks.\n\nAt your own compute-allocation desk, engineering leads want to know why Meridian training runs should subsidise a rival\'s safety halo. Without a clear answer, the shared evaluation pool turns into empty theatre.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Unilateral sacrifice does not guarantee a safer sector',
        objectionBody:
          'Kantian duty tells you to honour your pledged compute slice no matter what Helios does, though AI safety depends on which models actually reach users first. If Meridian slows down to fund an under-resourced pool while a looser rival captures enterprise deployment, strict rule-following can leave the public worse off.',
        sharpQuestion:
          'Does keeping your pledge alone really protect the public if it hands market leadership to a lab that skips testing?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Cost-benefit spreadsheets invite moral evasion',
        objectionBody:
          'John Stuart Mill treats cluster allocation as a ledger of risk avoided versus speed gained, though public-goods breakdowns rarely come from bad arithmetic. Hannah Arendt warns that once executives treat safety testing as a variable to optimise against launch dates, nobody feels personally answerable when a failure escapes.',
        sharpQuestion:
          'When every lab treats evaluation compute as an optimisation trade-off, who actually stands behind the release?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Shaping safety norms requires staying in the race',
        objectionBody:
          "John Rawls asks you to prioritise the ordinary citizens and institutions least able to absorb an unexamined frontier failure. Even so, an under-resourced lab that falls behind on capability loses its seat at the standards table. Protecting the public over the long haul may require keeping Meridian's commercial weight intact today.",
        sharpQuestion:
          'How do you protect vulnerable users tomorrow if unilateral compute donations leave Meridian too small to shape industry norms?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Half-measures in safety are comfort dressed as balance',
        objectionBody:
          'Contributing half an allocation looks like mature moderation in a board deck, yet frontier capabilities do not fail politely in half-sized increments. Either a model gets stress-tested properly before launch or the public becomes your testbed.',
        sharpQuestion:
          'Is a partial compute slice real practical wisdom, or a way to buy reputational cover at half price?',
      },
      'relational-harmony': {
        challenger: 'arendt',
        objectionHeading: 'Polite consortium etiquette cannot replace accountability',
        objectionBody:
          'Confucian stewardship values cordial ties and mutual face-saving among peer research leaders. Inside a safety consortium, politeness makes it too easy to look away when a lab withholds its clusters. Smooth working dinners while evaluation rigs sit idle are complicity, not harmony.',
        sharpQuestion:
          'Are you preserving real solidarity across frontier labs, or ducking a necessary confrontation with Helios?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'Charter loyalty should be judged by actual risk reduction',
        objectionBody:
          'Hannah Arendt calls for steady devotion to shared civic institutions, while Amartya Sen insists institutions only matter when they deliver real protection in the world. Pouring scarce compute into a consortium whose rules let free-riders coast keeps the shell alive while missing the point.',
        sharpQuestion:
          'When a shared safety body stops enforcing reciprocal rigour, does responsibility mean funding it blindly or forcing it to change?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You stood by your opening call on shared evaluation compute, refusing to let launch velocity erode the verification bar you believed frontier models needed. In a sector where voluntary pledges routinely evaporate three weeks before a release, consistency carries weight that regulators and scientists remember. Whether peers match your discipline or wait for mandatory rules, Meridian closes this cycle with a clean account of its stewardship.',
      revisedPrinciple:
        "Seeing Helios's cluster posture and feeling the heat from your venture syndicate, you recalibrated Meridian's contribution instead of carrying an unreciprocated load forever. Revising a pledge in the face of free-riding recognises a blunt truth: public goods eventually need enforceable rules, not just goodwill. The hard part ahead is keeping pragmatic self-defence from turning into permanent cynicism about independent testing.",
      mandateLost:
        'The Growth Venture Syndicate pulled its backing before your compute-allocation strategy could settle. Frontier AI governance sits on an unforgiving edge: safety horizons stretch over years, while venture milestones are judged in quarters. Your exit leaves the board with a plain warning: skipping shared evaluation may win a launch window, yet no single balance sheet can outrun a collapse in public trust.',
    },
    handCrafted: true,
  },

  'frontier-foundry-allocation': {
    scenarioId: 'frontier-foundry-allocation',
    motif: 'wafer-lattice',
    kicker: 'Frontier Tech | Dispatch IV',
    subtitle:
      'In leading-edge silicon, one cleanroom bottleneck turns every term sheet into a test of mutual survival.',
    leadPhilosophers: ['rawls', 'machiavelli'],
    openingEssay: [
      'Everything in modern AI infrastructure eventually squeezes through a handful of cleanrooms running flat out on advanced packaging. At Vectora Compute, next-generation accelerator tape-outs are tied to strict data-centre delivery dates, while Formosa Precision Foundry holds near-exclusive mastery over the leading-edge wafer nodes and substrate lines needed to build them. Competing hyperscalers and handset makers are queued up for the exact same lithography slots.',
      'In semiconductor bargaining, the split between non-refundable wafer prepayments, per-wafer pricing, and shared yield-learning milestones is much bigger than procurement. A balanced deal keeps process engineers on both sides talking openly when early defect rates spike, which keeps silicon flowing to downstream labs and cloud customers. Threatening a dual-foundry pull-out might squeeze out a better gross margin if Formosa blinks; if the foundry calls your bluff and hands those cleanroom slots to someone else, Vectora is left with stranded data centres and months of lost ground.',
      'John Rawls and Niccolo Machiavelli represent the two competing instincts in this room. Rawls asks what allocation terms both designer and manufacturer would sign behind a veil of ignorance, recognising that neither side can ship without the other carrying huge fixed capital risk. Machiavelli points out that monopoly bottlenecks do not soften because you asked nicely: unless Vectora shows credible leverage and a real willingness to walk, your gross margin ends up funding Formosa\'s next fab.',
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Propose Balanced Prepayment & Yield Share',
        argument:
          'Pairing standard wafer deposits with shared yield-learning milestones and transparent volume bands is a Rawlsian bargain that respects the capital risk on both sides of the cleanroom. Aligning engineering incentives early speeds up defect fixes and keeps silicon ramps on track.',
        moralCost:
          'Accepting standard prepayments without pushing harder on wafer pricing guarantees sharp questioning from your Gross Margin and Capex Oversight Committee.',
        philosopherVoice: 'rawls',
      },
      'firm-offer': {
        heading: 'Press for Priority Volume Discount',
        argument:
          "Using multi-generation roadmap scale to push for sharper per-wafer pricing while keeping prepayment protections intact is disciplined commercial bargaining. It reflects Vectora's real value as an anchor AI customer without shoving Formosa's allocation board past its breaking point.",
        moralCost:
          "Testing Formosa's pricing ceiling drags out contract sign-off, chills engineering candour on early yield curves, and leaves less room for error if tape-out schedules slip.",
        philosopherVoice: 'aristotle',
      },
      'hardball-ultimatum': {
        heading: 'Threaten Dual-Foundry Pull-Out',
        argument:
          "Enforcing a hard price ceiling backed by a credible threat of mask-set transfer meets Formosa's market dominance in the only currency Machiavelli trusts: leverage. If the foundry fears losing a flagship AI roadmap to an emerging rival, Vectora wins real margin relief and guaranteed priority.",
        moralCost:
          'If Formosa calls the bluff and hands scarce advanced-packaging slots to rival hyperscalers, Vectora eats catastrophic launch delays and stranded infrastructure commitments.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Formosa's Capacity Allocation Board has met your opening stance with unusual operational candour, locking in dedicated advanced-packaging lines and assigning senior yield engineers to review Vectora's mask-set tolerances ahead of tape-out. Cleanroom scheduling looks sturdier than it has all year.\n\nSmooth relations at the fab rarely satisfy the finance committee at home. Your Capex Oversight directors are already asking whether Formosa's quick agreement means Vectora left real gross-margin points uncontested.",
      mixedResponse:
        'Formosa Precision Foundry has kept talks constructive while tightening its commercial guardrails, offering modest tiered volume rebates only in exchange for bigger non-refundable deposits and firmer take-or-pay windows. Packaging-house contacts say rival hyperscalers are bidding hard for any spare substrate capacity.\n\nVectora sits on a narrow ledge: respected enough to stay near the front of the queue, and reminded in plain terms that cleanroom slots carry zero sentimentality when margins are argued over.',
      defectiveResponse:
        "Formosa's Allocation Board has dug in, holding firm on steep wafer pricing and signalling that unconfirmed packaging slots go to competing hyperscalers at month's end. The easy back-and-forth between process teams has cooled into formal legal letters.\n\nWith your Gross Margin Committee demanding cost discipline and cloud customers waiting on accelerator delivery dates, every counter-proposal now carries the live risk of a cleanroom lockout.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Fairness without leverage invites extraction',
        objectionBody:
          'Kantian principle warns against using mask-set withdrawal threats as coercive tools, yet Formosa sits on one of the tightest industrial bottlenecks in the global economy. Refusing to use real commercial leverage against a near-monopoly does not produce moral symmetry; it locks in your dependence.',
        sharpQuestion:
          'When your counterparty controls the cleanroom, how do you stop principled restraint from turning into permanent submission?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Steady supply must not hide one-sided risk transfer',
        objectionBody:
          "Utilitarian pragmatism says close the wafer contract fast so accelerators ship on time for the wider AI ecosystem. Absorbing one-sided prepayment terms dumps cyclical downturn risk straight onto Vectora's balance sheet, and an unfair risk split usually hits smaller ecosystem partners first.",
        sharpQuestion:
          'If you sign asymmetric deposits just to keep silicon moving, who absorbs the hit when demand cycles turn?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Protecting downstream builders takes commercial nerve',
        objectionBody:
          'John Rawls points to the downstream developers, research teams, and data-centre crews whose jobs depend on timely silicon delivery. Still, a chip designer that overpays for wafers passes inflated compute costs straight onto every customer. Being generous at the foundry table is not always kind to the wider market.',
        sharpQuestion:
          'Where is the real balance between locking in wafer supply today and keeping compute affordable for builders tomorrow?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'An empty bluff poisons the trust yield ramps need',
        objectionBody:
          'Threatening a dual-foundry pull-out sounds tough in a capex review, yet leading-edge packaging depends on candid, day-to-day problem-solving between engineers. Treating Formosa like an enemy to intimidate can wreck the technical cooperation that makes high yields possible.',
        sharpQuestion:
          'Even if a hardball threat shaves wafer prices on paper, what does it cost you when yield troubleshooting turns guarded?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Deference to a dominant supplier narrows future options',
        objectionBody:
          'Confucian stewardship prizes long-term harmony and mutual obligation between designer and foundry, yet too much deference to one dominant manufacturer leaves an entire tech sector hostage to a single bottleneck. Building real resilience sometimes requires uncomfortable friction.',
        sharpQuestion:
          'Are you nurturing a healthy partnership with Formosa, or rationalising a single-supplier dependency you ought to challenge?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Trying to bully a physical bottleneck usually backfires',
        objectionBody:
          'Hannah Arendt emphasises defending the standing and autonomy of your enterprise, yet trying to bend a fully booked foundry by sheer force of will ignores the physical reality of lithography capacity. Zhuangzi observes that shoving against an immovable boulder bruises your hand and leaves the rock where it sat.',
        sharpQuestion:
          'Are you exercising responsible institutional leadership, or mistaking table-pounding for actual control over supply?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You carried your opening bargaining compass all the way through tape-out allocation, refusing to let cleanroom scarcity or margin pressure turn Vectora into an improviser. In semiconductors, where multi-generation roadmaps tie designer and foundry together for a decade, counterparties remember who dealt straight when slots were tight. The real verdict will show up in wafer invoices, sure, and even more in how fast yields climb once production starts.',
      revisedPrinciple:
        "Reading Formosa's capacity posture and the growing pressure from your Capex Oversight Committee, you shifted your negotiating stance mid-cycle to protect Vectora's delivery calendar. Adjusting terms when industrial facts move is practical judgement, though every concession or threat leaves a trace on the foundry relationship. Now comes the patient engineering work of turning a signed contract into working silicon.",
      mandateLost:
        'The Gross Margin and Capex Oversight Committee pulled your mandate before the wafer allocation could close, concluding that you left either too much margin on the table or too much supply risk exposed. Silicon supply chains sit where physical cleanroom limits collide with quarterly financial models. The tape-out calendar keeps moving; another executive will now walk Vectora across the fab floor.',
    },
    handCrafted: true,
  },

  'frontier-autonomous-rollout': {
    scenarioId: 'frontier-autonomous-rollout',
    motif: 'metro-avenue',
    kicker: 'Frontier Tech | Dispatch V',
    subtitle:
      'On crowded city streets, racing for first-mover rider share turns ordinary pedestrians into unwitting beta testers.',
    leadPhilosophers: ['kant', 'arendt'],
    openingEssay: [
      'Under probationary municipal permits, the central avenues of a major city have turned into a live test track for commercial driverless fleets. At Waypoint Autonomy, your engineers have logged millions of simulated and closed-course miles, yet dense city traffic still throws up messy edge cases: blocked ambulance lanes, erratic roadworks, and chaotic kerbside drop-offs. Across town, Stratos Urban Mobility, backed by impatient automotive OEM partners, is staging vehicles ahead of its next financing round.',
      'This launch race runs on blunt Hawk-Dove brinkmanship on public tarmac. If Waypoint sticks to a geofenced, phased rollout across outer-ring and off-peak corridors while sharing intervention logs with transport officials, public trust builds steadily and fleet insurance stays manageable, though Stratos may grab early downtown buzz. If both operators blitz peak-hour city-centre streets at once to lock in rider habits, kerbside snarl-ups and blocked emergency crews almost guarantee a city-wide permit freeze that parks the whole industry.',
      'Immanuel Kant and Hannah Arendt bring plain moral clarity to the kerbside. Kant states that human beings may never be used as mere instruments for someone else\'s commercial target: turning unconsenting pedestrians, cyclists, and paramedics into live beta testers to close a funding round violates basic respect. Arendt extends that line into civic life: when tech companies treat public streets as private market territory, they eat away at the shared institutional trust a city runs on.',
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Stage Geofenced Phased Rollout',
        argument:
          "Expanding outer-ring and off-peak service step by step while sharing intervention telemetry honours Kantian respect for residents and Arendt's view of civic stewardship. Proving safety in public view earns durable municipal legitimacy instead of gambling the whole category on a splashy launch.",
        moralCost:
          'Giving up immediate downtown visibility lets Stratos grab early rider habits and brand mindshare, bringing intense heat from your Late-Stage Mobility Venture Board.',
        philosopherVoice: 'kant',
      },
      'escalate-hawk': {
        heading: 'Blitz City-Centre Driverless Launch',
        argument:
          "Putting uncrewed fleets onto core downtown avenues at rush hour asserts commercial momentum immediately and dares Stratos's OEM steering committee to blink first. In a capital-heavy mobility market, owning prime commuter corridors can look like the only path to real fleet utilisation.",
        moralCost:
          'Pushing uncrewed cars into peak urban congestion turns citizens into unwilling risk-bearers and invites a high-profile incident that triggers a city-wide regulatory freeze.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Municipal transport planners and depot monitors report steady discipline from Stratos Urban Mobility. Instead of flooding central avenues during morning rush hour, Stratos has kept its initial driverless permits inside calmer residential rings and shared clean intervention logs with city hall.\n\nPublic confidence is climbing, though restraint rarely impresses a venture board staring at monthly burn. Directors are already asking whether Stratos\'s cautious staging gives Waypoint a clear shot at owning the downtown skyline first.',
      mixedResponse:
        'Fleet insurers and kerbside observers report Stratos pushing at the edges of municipal patience. Officially it still backs phased deployment, yet it has started routing uncrewed demo cars onto busy downtown corridors during late-evening peaks to drum up rider buzz.\n\nWaypoint Autonomy faces an awkward call: stick strictly to outer-ring staging while a rival harvests downtown press, or match its probe and raise the odds of a kerbside pile-up neither fleet can survive.',
      defectiveResponse:
        'Stratos Urban Mobility has ditched phased caution and launched a full peak-hour driverless blitz across the city core, packing downtown pick-up zones with discounted rides ahead of its OEM financing milestone. Transport officials are already taking angry calls from bus drivers and emergency dispatchers.\n\nInside Waypoint, your mobility venture board warns that surrendering downtown rider lock-in now could be permanent. Two capital-heavy fleets are bearing down on the same congested avenues while the city permit regime hangs by a thread.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Civic patience can leave your safer stack on the kerb',
        objectionBody:
          "Immanuel Kant forbids treating downtown commuters as instruments in a commercial race, yet urban mobility markets often reward whoever locks in rider habit and municipal mindshare first. If Waypoint's disciplined engineering cedes the city centre to a sloppier rival, strict ethics can leave less tested cars running the streets.",
        sharpQuestion:
          'Have you really protected the city if your restraint hands downtown corridors to an operator with weaker safety habits?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Future accident reductions do not excuse unconsented risk today',
        objectionBody:
          "Utilitarian backers argue that rushing autonomous fleets to scale saves lives eventually by replacing distracted human drivers. Projecting statistical gains five years out does not justify exposing today's pedestrians to unresolved edge cases. Moral duty refuses to trade present consent for promised future averages.",
        sharpQuestion:
          "By what right do you decide that today's commuters must absorb early deployment risk for tomorrow's fleet statistics?",
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Too much caution can stall real urban gains',
        objectionBody:
          'Rawls rightly puts cyclists, older pedestrians, and emergency crews first, since they take the hardest hit when a vehicle misreads a junction. Holding back forever inside safe outer rings also denies disabled residents and night-shift workers reliable transport. Good stewardship needs calibrated courage, not paralysis.',
        sharpQuestion:
          'How do you tell responsible phased safety apart from institutional fear of meeting real urban complexity?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Matching a reckless rival turns prudence into herd behaviour',
        objectionBody:
          "Adjusting your downtown launch to mirror Stratos's pace sounds like flexible commercial judgement, yet Hannah Arendt warns that copying a peer's recklessness strips away personal moral agency. Once both fleets clog peak avenues, neither board can hide behind market necessity.",
        sharpQuestion:
          "If a city-wide suspension hits after you matched Stratos's blitz, will competitive pressure hold up as a civic defence?",
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Smooth regulatory ties still need to deliver public utility',
        objectionBody:
          'Confucian harmony prizes polite, deference-led relations with transport commissioners and peer operators, yet cosy coexistence on quiet suburban loops postpones the hard engineering fixes that only complex city driving surfaces. Getting along with city hall is pointless if the technology never grows up.',
        sharpQuestion:
          'Are you building real civic trust for scaled autonomy, or just keeping permits safe by ducking the streets that count?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Grand plans for urban order often outrun street reality',
        objectionBody:
          'Hannah Arendt reminds leaders that public streets are civic spaces requiring humility, yet even earnest safety frameworks can turn into rigid rituals that confuse telemetry dashboards with street sense. Zhuangzi would ask whether autonomous fleets are learning to move with the city or trying to impose machine order onto it.',
        sharpQuestion:
          'Does your rollout doctrine listen to how people actually use the street, or just tick off metrics in your control room?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You steered Waypoint through the municipal launch window without dropping the civic bar you set before the first downtown permit was signed. In physical-world AI, where one bad kerbside incident can wipe out years of software progress, holding a steady line tells regulators, insurers, and residents exactly how you weigh human safety against venture speed. The street itself will render the final verdict.',
      revisedPrinciple:
        "Watching Stratos's live staging and feeling the pressure from your mobility board, you shifted Waypoint's rollout tempo to match the commercial race unfolding outside. Adapting deployment under pressure is part of leadership, though every shift in safety cadence leaves a mark on engineering culture. What counts now is whether your teams read this pivot as disciplined evolution or as permission to let a rival set your safety bar.",
      mandateLost:
        'The Late-Stage Mobility Venture Board pulled your mandate before the city-centre rollout could settle, unwilling to stomach either the lost rider share or the regulatory friction of the race. Autonomous mobility needs a rare match between patient municipal trust and impatient venture capital. The depots will still send cars out tomorrow, just under someone else\'s sense of speed.',
    },
    handCrafted: true,
  },

  'frontier-benchmark-disclosure': {
    scenarioId: 'frontier-benchmark-disclosure',
    motif: 'benchmark-caliper',
    kicker: 'Frontier Tech | Dispatch VI',
    subtitle:
      'In frontier assurance, a candid red-team report costs a week of applause and buys a decade of institutional trust.',
    leadPhilosophers: ['kant', 'zhuangzi'],
    openingEssay: [
      'Days before a flagship model launch, the gap between marketing excitement and assurance reality is at its widest. Inside Borealis AI, independent evaluators have found stubborn hallucination regressions, provenance gaps, and brittle refusal boundaries that look far uglier than the headline leaderboard scores. Across the market, Apex Generative Systems is prepping its own enterprise release and pitching regulated banks and public-sector buyers.',
      'Pre-release disclosure is a classic signalling dilemma where truth costs real money and polish is cheap. Publishing an unedited third-party red-team report slows launch momentum, hands rivals talking points, and puts genuine flaws out in daylight, while proving to regulated buyers that Borealis takes assurance seriously. Shipping a glossy internal model card or promoting cherry-picked leaderboard prompts wins launch-day buzz, yet leaves both the company and the wider sector exposed to a sudden credibility crash once enterprise teams hit hidden failures in production.',
      "Immanuel Kant and Zhuangzi come at this moment from two sharp angles. Kant treats public truthfulness as a flat duty: hiding known failure modes uses enterprise customers and regulators as mere tools to hit a launch window, wrecking informed consent. Zhuangzi adds a dry take on prestige: chasing top leaderboard vanity blinds labs to what is actually in front of them, whereas a craftsperson who speaks plainly about a tool's limits keeps both clarity and freedom.",
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Publish External Red-Team Report',
        argument:
          "Releasing unedited third-party safety evaluations, edge-case failures, and deployment guardrails turns assurance from PR copy into verifiable evidence. In Kantian terms, candour treats regulated buyers and citizens as rational adults entitled to see a system's real limits before trusting it with critical work.",
        moralCost:
          'Putting unresolved failure modes on the record slows go-to-market speed and hands Apex ready-made ammunition in live enterprise tenders.',
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Ship Standard Internal Model Card',
        argument:
          'Publishing summary internal benchmark tables and standard safety assurances matches industry habit without delaying launch or opening raw edge cases to outside eyes. It aims for a middle ground between full third-party disclosure and active concealment.',
        moralCost:
          'Unverified internal summaries look increasingly like marketing copy, leaving Borealis exposed if outside testers uncover undisclosed regressions.',
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Highlight Cherry-Picked Leaderboard Scores',
        argument:
          'Spotlighting best-case benchmark prompts while leaving out known hallucination and refusal regressions maximises launch-day buzz in a noisy market. When procurement panels are dazzled by headline rankings, voluntary self-criticism can look commercially naive.',
        moralCost:
          'Hiding material failure modes crosses from optimism into active deception, inviting enterprise warranty disputes, regulatory rebuke, and a lasting loss of trust.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Independent evaluation institutes report that Apex Generative Systems has unexpectedly raised the bar, giving external red-teamers pre-release access and publishing blunt errata on refusal drift alongside its enterprise launch.\n\nBanking and public-sector procurement panels have welcomed that openness, turning external verification into an expected baseline almost overnight. Candour also tightens the margin for error inside Borealis: every remaining edge case in your own model now sits under sharper comparison.',
      mixedResponse:
        'Beta customers and evaluation partners say Apex has taken the polished middle lane: releasing a thick internal model card full of flattering aggregate tables while declining to give outside institutes unedited pre-release access.\n\nBorealis now faces the classic bind of costly signalling: swallow the delay and unflattering headlines of independent red-teaming while a rival enjoys clean launch coverage, or match its curated summary and hope production deployments stay uneventful.',
      defectiveResponse:
        'Apex Generative Systems has launched with an aggressive leaderboard campaign built on cherry-picked prompts, leaving out known hallucination regressions that beta testers in regulated finance are already gossiping about in private channels.\n\nCommercial leads inside Borealis immediately point to Apex\'s glowing launch press as proof that full external red-teaming is a self-inflicted drag. Under that applause sits a brittle setup waiting for one public procurement failure to crack buyer confidence.',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Unvarnished candour can hand the stage to a noisier rival',
        objectionBody:
          'Immanuel Kant demands full pre-release truthfulness regardless of commercial fallout, yet enterprise procurement committees still get swayed by clean headline scores. If publishing raw red-team flaws stalls Borealis while Apex wins regulated banking contracts, austere honesty may put less audited models into production.',
        sharpQuestion:
          'If total transparency loses the enterprise contract to a rival that hides its flaws, have you actually made deployments safer?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Managed narratives are not justified by smoother adoption',
        objectionBody:
          'Defending selective model cards because they avoid alarm and speed up AI adoption treats truthfulness as a marketing knob. Even if early rollouts look smooth, a market built on curated omissions breaks the honest feedback loop needed to make frontier systems reliable.',
        sharpQuestion:
          'Would you trust a hospital or aviation supplier that used your exact standard of selective disclosure on its safety tests?',
      },
      'protect-the-vulnerable': {
        challenger: 'zhuangzi',
        objectionHeading: 'Obsessive checklists can hide real-world fragility',
        objectionBody:
          'John Rawls rightly focuses on citizens and smaller institutions least able to spot subtle model hallucinations, yet formal external audit reports can create a false sense of completeness. Zhuangzi warns that when people worship the measuring caliper, they stop watching the living reality outside its marks.',
        sharpQuestion:
          'Does your red-team report show how the model actually breaks in ordinary hands, or just satisfy a specialist checklist?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Industry-standard model cards often launder silence',
        objectionBody:
          'Shipping a conventional internal summary feels safely sensible in a launch readiness meeting, yet when every vendor hides behind polite boilerplate, real accountability vanishes. Hannah Arendt warns that institutional decay accelerates whenever standard procedure replaces honest judgement.',
        sharpQuestion:
          "How can a regulated bank tell your standard internal model card apart from a rival's attempt to bury awkward regressions?",
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Smooth reassurance is no substitute for verifiable evidence',
        objectionBody:
          'Confucian stewardship prizes steady trust and good rapport with enterprise partners and safety institutes, yet without independent evidence outsiders can check, reassuring words slide easily into wishful thinking. Real capability for buyers requires facts they can test.',
        sharpQuestion:
          'If no independent evaluator inspects the raw failure modes, how do you know trust rests on reality and not habit?',
      },
      'institutional-responsibility': {
        challenger: 'mill',
        objectionHeading: 'Endless pre-release auditing carries its own public cost',
        objectionBody:
          'Hannah Arendt urges assurance officers to guard institutional integrity above commercial haste, yet perfectionist red-team loops can hold back genuinely useful medical, scientific, and educational tools for months. John Stuart Mill would ask whether the marginal flaw caught justifies the real benefit delayed.',
        sharpQuestion:
          'Where does serious institutional assurance end and risk-averse delay that withholds real value begin?',
      },
    },
    closingReflections: {
      heldPrinciple:
        'You saw the release cycle through without bending the disclosure standard you set before the first benchmark table was drafted. In a market drowning in inflated leaderboard claims, a costly signal carries weight precisely because rivals cannot fake it on the cheap. Whether enterprise buyers reward your candour this quarter or only after a competitor stumbles in production, Borealis stands on verifiable ground.',
      revisedPrinciple:
        "Facing live commercial heat from Apex's launch narrative and tight internal deadlines, you shifted your disclosure posture before the final model shipped. Competitive launches often force hard calls between ideal transparency and timing, though every step back from external verification leaves a mark on assurance culture. The real test ahead is whether Borealis treats this shift as a one-off compromise or a new lower floor.",
      mandateLost:
        'The Trust, Safety and Enterprise Risk Committee pulled its backing before your assurance doctrine could anchor the release, deciding that either launch delays or unmitigated disclosure risks had outrun governance tolerance. Frontier assurance lives in permanent tension between marketing velocity and institutional credibility. You walk out knowing the underlying model flaws are still sitting in the weights, no matter how cleanly the launch deck was edited.',
    },
    handCrafted: true,
  },

  'frontier-nuclear-ppa': {
    scenarioId: 'frontier-nuclear-ppa',
    motif: 'baseload-dome',
    kicker: 'Frontier Tech | Dispatch VII',
    subtitle:
      'In a sealed tender for dedicated nuclear baseload, overpaying to starve a rival can saddle a compute builder with a generation of debt.',
    leadPhilosophers: ['mill', 'rawls'],
    openingEssay: [
      'As frontier training clusters scale into gigawatt campuses, reliable zero-carbon electricity has overtaken even rack space as the tightest physical bottleneck in AI infrastructure. At Zenith Compute, engineers and capital planners are finalising a sealed power-purchase bid for a rare co-located nuclear baseload restart that can feed next-generation accelerators round the clock. Across the tender table sits Hyperion Cloud Infrastructure, flush with cash and racing to lock down firm grid capacity before its next wave of clusters arrives.',
      "A sealed-bid auction for multi-decade baseload power packs huge technological and civic consequences into a single tariff number. Disciplined bidding tied to long-run compute margin models protects your balance sheet and keeps regional power markets orderly, though it risks losing a one-of-a-kind zero-carbon site to Hyperion. An aggressive pre-emptive take-or-pay bid shuts out your rival on day one, yet invites the classic winner's curse: strapping Zenith to punishing fixed liabilities while pushing up behind-the-meter power benchmarks across the public grid.",
      'John Stuart Mill and John Rawls bring two necessary public tests into this capital-allocation room. Mill looks at broad, lasting utility: dedicating scarce zero-carbon baseload to compute only serves society if the winning operator stays financially healthy enough to deliver real innovation without distorting energy affordability. Rawls adds a sharp distributional check: when cash-rich AI builders bid aggressively for firm nuclear generation, ordinary households and regional factories outside the data-centre fence must not be left paying higher tariffs or living with thinner grid margins.',
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Cap Tariff to Compute Margin Model',
        argument:
          "Tying your sealed power price strictly to long-run inference margin thresholds and curtailment flexibility follows Mill's utilitarian discipline, keeping infrastructure commitments productive over decades. Refusing to chase speculative tariffs preserves cash for efficiency gains and avoids inflating regional power benchmarks.",
        moralCost:
          'Strict valuation restraint risks losing rare co-located nuclear baseload to Hyperion, leaving Zenith with slower cluster growth and blunt investor criticism.',
        philosopherVoice: 'mill',
      },
      'market-bid': {
        heading: 'Bid Prevailing Firm-Power Clearing Rate',
        argument:
          'Offering market-aligned baseload pricing with balanced multi-year capacity indexation aims for a fair Rawlsian middle ground between securing clean power and respecting regional grid economics. It funds nuclear restart costs credibly without using balance-sheet weight to distort the energy market.',
        moralCost:
          'Tracking prevailing clearing rates gives you no shield if Hyperion launches an irrational knockout blitz, and it still squeezes unit economics if compute pricing falls.',
        philosopherVoice: 'rawls',
      },
      'overbid-blitz': {
        heading: 'Submit Pre-Emptive Take-or-Pay Bid',
        argument:
          'Committing unconditional long-term tariffs well above grid parity aims to deny scarce zero-carbon power to competing labs and lock in an unassailable physical moat. In a winner-takes-most infrastructure race, owning dedicated nuclear generation can look like the decisive stroke.',
        moralCost:
          'Overpaying locks Zenith into punishing multi-decade fixed obligations, risks severe balance-sheet strain if hardware efficiency jumps ahead, and pushes regional energy costs up for non-tech grid users.',
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        'Utility restructuring advisers and substation suppliers report unexpected valuation discipline from Hyperion Cloud Infrastructure. Instead of stretching its balance sheet for an unconditional take-or-pay sweep, Hyperion appears to be pricing its sealed tender close to realistic firm-power economics.\n\nSober bidding from a cash-rich rival keeps the nuclear restart bankable without warping regional tariff expectations. Restraint across the table also stirs an obvious temptation in your own boardroom: if Hyperion is bidding sensibly, a modest push above model caps might lock up the site cleanly.',
      mixedResponse:
        "Grid advisers paint a tight, disciplined picture of Hyperion's posture. Its infrastructure committee has board authority for competitive market-clearing tariffs, while stopping short of uncapped multi-decade guarantees that would spook credit analysts.\n\nZenith Compute sits on the razor edge of a sealed auction: close enough to fair clearing value to bid responsibly, and close enough to competitive fear that one wrong number forfeits rare baseload or weighs down unit economics for decades.",
      defectiveResponse:
        'Substation partners and utility advisers confirm that Hyperion Cloud Infrastructure is preparing an aggressive pre-emptive take-or-pay envelope, ready to bid well past grid parity just to lock rival AI builders off the nuclear campus. Its strategic committee looks set on buying physical scarcity first and worrying about compute margins later.\n\nInside Zenith, commercial leads warn that conceding dedicated baseload could bottleneck your next two accelerator generations. The sealed envelope now comes down to one nerve-wracking question: do you fear losing the power site more than winning it on ruinous terms?',
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Rigid spreadsheet rules can miss wider strategic reality',
        objectionBody:
          'Kantian adherence to internal hurdle-rate rules treats financial models as sacred, yet if Hyperion sweeps the nuclear site on reckless leverage, clean baseload gets trapped behind an unsustainable balance sheet. Sticking purely to an internal cap does not guarantee the best outcome for Zenith or the energy transition.',
        sharpQuestion:
          'If refusing to bend your margin model hands rare zero-carbon baseload to an over-leveraged rival, who actually wins?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Compute growth cannot ignore who pays the grid bill',
        objectionBody:
          "John Stuart Mill's calculus may applaud locking in clean nuclear power for AI training at steep headline tariffs, yet bidding firm generation far above grid parity ripples straight into regional electricity markets. Households and local factories should not end up subsidising a hyperscale bidding war.",
        sharpQuestion:
          'If your bid drives up regional firm-power benchmarks, can you still claim the deal serves the widest common good?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Grid stewardship requires holding a seat at the table',
        objectionBody:
          'John Rawls urges you to protect ordinary ratepayers and regional communities from energy-market distortion, yet walking away from dedicated nuclear capacity hands the field to less scrupulous infrastructure giants. Financial restraint alone does not give Zenith the leverage to push for cleaner, fairer grid co-location.',
        sharpQuestion:
          'How will Zenith champion responsible energy integration if it concedes every prime baseload site to rivals?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Hiding behind clearing benchmarks is not independent judgement',
        objectionBody:
          'Bidding near prevailing firm-power clearing rates feels safe in a capital review, yet in overheated AI infrastructure markets consensus rates often reflect herd mania instead of sustainable value. Mirroring the crowd just spreads the blame when compute economics shift.',
        sharpQuestion:
          'Are you exercising real capital prudence, or sheltering behind market consensus so your bid looks defensible?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Tacit bidder restraint must not starve clean infrastructure',
        objectionBody:
          'Confucian stewardship values orderly coexistence among infrastructure peers, yet a nuclear restart needs genuine long-term revenue certainty to justify complex engineering and regulatory licensing. Too much unspoken restraint among bidders can starve vital zero-carbon projects of the capital they need to open.',
        sharpQuestion:
          'Where does disciplined valuation end and under-pricing a vital clean-energy asset begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Owning a megawatt moat can turn into a multi-decade cage',
        objectionBody:
          "Hannah Arendt urges leaders to steward serious physical infrastructure, yet signing unconditional multi-decade power liabilities assumes today's hardware efficiency curves will never change. Zhuangzi notes that gripping a prized asset too tightly often kills the agility you need to survive.",
        sharpQuestion:
          'Does responsible stewardship mean owning the nuclear site at any price, or keeping the balance-sheet freedom to adapt as compute evolves?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You sealed Zenith's final power envelope without abandoning the capital discipline or public-grid lens you set before the tender opened. In infrastructure auctions where fear of scarcity routinely steamrolls arithmetic, holding a coherent line is an achievement in itself, whoever wins the opening press release. Decades from now, unit-economics ledgers and regional grid stability will deliver the truer verdict.",
      revisedPrinciple:
        "Reading the competitive heat around Hyperion's infrastructure committee, you adjusted your tariff posture before the sealed tender closed. Moving valuation ceilings in a live energy auction reflects the real tension between dodging the winner's curse and securing physical bottlenecks. Your pivot will be judged by whether Zenith turns dedicated power into durable compute value without straining its balance sheet or the surrounding grid.",
      mandateLost:
        'The Capital Allocation and Unit-Economics Board pulled its backing before the power-purchase strategy could play out across the build cycle. AI infrastructure leadership lives between two unforgiving verdicts: investors who punish missed capacity today and credit committees who punish ruinous fixed liabilities tomorrow. Your exit shows how thin the margin gets when multi-decade nuclear assets meet impatient tech capital.',
    },
    handCrafted: true,
  },
};

import type { EditorialDispatch } from '../engine/types';

export const CORPORATE_DISPATCHES: Record<string, EditorialDispatch> = {
  'corp-cloud-truce': {
    scenarioId: 'corp-cloud-truce',
    motif: 'pricing-pillars',
    kicker: 'Corporate Strategy | Dispatch I',
    subtitle: 'Holding list prices looks like discipline to one board and surrender to another.',
    leadPhilosophers: ['kant', 'machiavelli'],
    openingEssay: [
      "The quarterly renewal sheet at Northbridge Cloud looks calm on the surface, but nobody in the room believes it will stay that way. Published rack rates have held steady across two heavy build cycles, giving both Northbridge and Vanguard Compute Systems enough margin to expand data centres without starving reliability teams. Every big bank and insurer coming up for renewal is now testing whether one of you will crack first.",
      "Outside the two sales floors, the fallout reaches hospitals, clearing houses, and mid-sized firms that treat cloud hosting like electricity. A price war would thrill procurement teams for six months, then gut maintenance budgets, squeeze Vanguard's debt covenants, and knock smaller regional hosts out of business. Then again, an unspoken truce carries its own odour: where does sensible pricing discipline stop and cosy accommodation start?",
      "Immanuel Kant and Niccolo Machiavelli sit on opposite sides of this table. Kant argues that a commercial rule only holds up if you would accept every rival following it too, which rules out secret rebates that treat published terms as theatre. Machiavelli sees a market run by activist shareholders and leveraged competitors; if you cling to clean hands while a rival sharpens its pencils, you do not save the market, you just hand it over.",
    ],
    positionEssays: {
      cooperate: {
        heading: 'Hold List Pricing',
        argument:
          "Sticking to published rates treats your price book as a real commitment instead of an opening bid. If both operators show that restraint, margins stay healthy enough to fund the reliability engineering customers actually depend on.",
        moralCost:
          "If Vanguard starts funding migrations under the table, Northbridge loses marquee accounts and faces an angry activist shareholder coalition.",
        philosopherVoice: 'kant',
      },
      defect: {
        heading: 'Undercut on Renewals',
        argument:
          "Targeted multi-year discounts deal with the market as it really works under quota pressure. Moving first locks in anchor workloads before a debt-heavy rival uses the exact same playbook against you.",
        moralCost:
          "Once off-book rebates leak to brokers, published pricing collapses, engineering budgets get squeezed, and both firms end up fighting a margin war neither can easily exit.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Brokers are reporting an unexpected stretch of calm. Vanguard Compute Systems has stuck to its published enterprise schedule and turned down informal requests for off-book discounts, even when several regional banks shopped both providers for concessions.\n\nRestraint in a duopoly is never comfortable, though. Your activist investors are already asking why Northbridge left easy migration volume behind, and competition counsel has flagged how suspiciously tidy parallel pricing can look to regulators.",
      mixedResponse:
        "Channel chatter is muddier this month. Vanguard is still defending headline rack rates on standard compute tiers, but it has started slipping migration credits into multi-year contracts for regulated financial clients.\n\nThat puts Northbridge in an awkward spot: too restrained to call an open price war, too pointed to shrug off. Every renewal review now comes down to guessing whether Vanguard is probing your floor or just defending its most exposed accounts.",
      defectiveResponse:
        "The truce broke in the broker channels before a single word appeared in public filings. Vanguard Compute Systems has rolled out steep multi-year renewal rebates aimed straight at Northbridge's flagship accounts, trading margin today for locked-in volume.\n\nOn your sales floor, account directors want matching authority by Friday before anchor logos sign away three years of spend. What started as a debate over pricing standards is now a blunt test of nerve.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Clean principles do not pay the server bill',
        objectionBody:
          "Kant wants you to follow a pricing rule you could universalise across the industry, but your activist investors did not hire you to oversee a dignified decline. If Vanguard uses your restraint to lock up three-year banking workloads, your principles simply hand market share to a hungrier rival.",
        sharpQuestion:
          'What is a universal rule worth when your staff and shareholders take the full hit for a competitor breaking it?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Stable margins can disguise a cosy duopoly',
        objectionBody:
          "Defending sector profitability in the name of reliability sounds statesmanlike inside a boardroom, but enterprise buyers never got a vote on that deal. Whenever two dominant providers justify high prices by pointing to total surplus, public utility starts looking a lot like producer comfort.",
        sharpQuestion:
          'Are you genuinely protecting the wider market, or dressing duopoly margins up as social welfare?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Both choices hurt someone',
        objectionBody:
          "John Rawls tells you to look at the market from the standpoint of its weakest participants, but a price war and a rigid truce injure different groups. High rack rates pinch smaller enterprise tenants today; a margin collapse threatens the uptime of the cloud networks they rely on next year.",
        sharpQuestion:
          'Who do you answer to first: the mid-market client overpaying this quarter, or the hospital running on underfunded kit next year?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Pragmatism makes a handy excuse for drift',
        objectionBody:
          "Aristotle praises calibrated judgement over rigid dogma, yet in commercial pricing the middle road often hides a refusal to choose. Calling selective concessions pragmatic lets executives join a price spiral while swearing they never started it.",
        sharpQuestion:
          'Where does sensible flexibility stop and self-serving rationalisation begin?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Peace between rivals can shortchange buyers',
        objectionBody:
          "Confucian stewardship values durable trust among peers, but commercial rivals owe their first duty to customers, not to each other. Being overly considerate of Vanguard's balance sheet risks turning healthy rivalry into a comfortable shield against competition.",
        sharpQuestion:
          'If your good relations with Vanguard leave enterprise buyers paying more, whose trust have you actually kept?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'No board controls the weather of a market',
        objectionBody:
          "Hannah Arendt reminds officeholders that institutions survive only when leaders take personal responsibility for the norms they defend. Still, treating every quarterly renewal like a constitutional crisis mistakes stubborn control for stewardship when hardware costs are already shifting underneath you.",
        sharpQuestion:
          'Are you defending a healthy market norm, or clinging to a pricing order that technology has already left behind?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You closed the renewal cycle without walking back the rule you set at the start. In a sector where quarterly pressure usually turns stated values into small print, sticking to your word sends a clear message to buyers, regulators, and rivals. Time will tell whether you anchored a healthier norm or simply paid a unilateral tax that Vanguard never matched.",
      revisedPrinciple:
        "Live commercial pressure pushed you off your opening line before an abstract commitment collided with the sales ledger. Changing course under new facts is part of executive judgement, not automatic weakness, though the organisation remembers every pivot. Your team will now decide whether they just watched clear-eyed leadership or proof that principles expire whenever renewals tighten.",
      mandateLost:
        "The activist coalition pulled its backing before the pricing cycle could prove your case. Commercial ethics rarely breaks in one dramatic scene; more often, the time horizon a principle needs runs longer than the patience of the people who control your seat. Being right on paper offers little comfort once someone else is running the renewal desk.",
    },
    handCrafted: true,
  },

  'corp-payments-rails': {
    scenarioId: 'corp-payments-rails',
    motif: 'clearing-bridge',
    kicker: 'Corporate Strategy | Dispatch II',
    subtitle: 'Building shared financial plumbing takes more nerve than defending private walls.',
    leadPhilosophers: ['confucius', 'rawls'],
    openingEssay: [
      "Every evening in Britain, billions in supplier invoices, payroll runs, and treasury sweeps sit stuck in ageing batch queues built for another era of banking. At Albion Retail Bank, the engineering case for a shared real-time clearing rail with Thames Commercial Banking Group is straightforward: instant settlement, tighter fraud detection, and a messaging backbone fit for modern commerce. Big infrastructure rarely stalls on code, though. It stalls on who writes the first cheque.",
      "For a small supplier waiting three days for cleared funds, or a household hit by overdraft fees between delayed debits, settlement lag is a real daily cost. If both banks co-fund the rail, the whole system jumps forward and fraud drops. If Albion puts up capital and liquidity guarantees while Thames stays parked on proprietary batch pipes, Albion eats the stranded integration bill while its peer keeps legacy budgets intact.",
      "Confucius and John Rawls cut straight to the human stakes under the IT capital paper. Confucius argues that serious collective projects only work when partners honour shared commitments instead of retreating into narrow self-defence. Rawls adds a sharper test: judge a clearing system by how fairly it treats the smallest, least liquid participant, not by how safely it pads the biggest balance sheets.",
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Co-Fund Shared Instant Rail',
        argument:
          "Putting engineering teams and liquidity guarantees behind a common real-time rail treats payments plumbing as shared civic infrastructure instead of a private moat. If both banks step forward together, the economy gets faster settlement and lower fraud than either could build solo.",
        moralCost:
          "Moving first leaves Albion carrying heavy stranded migration costs and board scrutiny if Thames backs out and stays on legacy batch clearing.",
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Keep Proprietary Batch Rails',
        argument:
          "Holding off on joint migration protects Albion from partner abandonment and keeps operational risk inside existing prudential limits. When a peer bank is weighed down by core-ledger debt, defending your own settlement pipes can look like the safest call for depositors.",
        moralCost:
          "Staying on private batch networks keeps small businesses and households trapped in avoidable settlement delays and leaves market plumbing fragmented.",
        philosopherVoice: 'rawls',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Working groups from Albion and Thames have moved past slide decks and onto live ISO messaging testbeds. Thames Commercial Banking Group has assigned senior ledger architects and secured board backing for shared liquidity windows, giving the project real industry weight.\n\nEven good news brings tension. Your Prudential Risk Committee is watching every cutover milestone like a hawk, knowing one botched migration weekend would wipe out years of patient technical diplomacy.",
      mixedResponse:
        "Thames is talking out of both sides of its mouth. Its clearing officers praise real-time interoperability on conference panels, while vendor backchannels say Thames is slowing core-ledger spend until regulators set hard deadlines.\n\nAlbion is now halfway across an unfinished bridge. Push ahead too fast and you subsidise a reluctant partner; pull back now and you hand the sceptics inside Thames the exact excuse they want to kill the project.",
      defectiveResponse:
        "Thames Commercial Banking Group has shelved its multi-bank cutover budget and kept corporate treasury flows inside its own batch pipes. Strip away the polite language about operational prudence and the choice is obvious: bilateral safety over shared modernisation.\n\nYour risk committee wants an immediate review of stranded integration spend. Following Thames back behind private walls has never looked more sensible, or more damaging to everyone who actually uses the payments system.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'aristotle',
        objectionHeading: 'A bridge built from one bank goes nowhere',
        objectionBody:
          "Kantian duty applauds keeping faith with a high standard even when peers wobble, but a clearing rail cannot settle payments with itself. Pouring depositor funds into half a bridge confuses stubbornness with moral courage.",
        sharpQuestion:
          'When does sticking to an ideal cross the line into neglecting basic stewardship of your own bank?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'System gains do not share transition risk evenly',
        objectionBody:
          "Utilitarian maths highlights faster settlement and lower fraud across the economy, yet the operational risk lands squarely on whoever cuts over first. If a rushed migration stalls Friday payroll for ordinary households, macro efficiency gains will be cold comfort.",
        sharpQuestion:
          'Who carries the damage if your push for the widest public gain disrupts the exact payment flows people live on?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Good intentions clear zero invoices without leverage',
        objectionBody:
          "Rawls asks you to build for cash-strapped merchants and households, but goodwill alone will not pry a rival bank off profitable legacy rails. Until Albion shows it will protect its own capital, Thames has every incentive to let you absorb the transition bill.",
        sharpQuestion:
          'How do you help vulnerable payment users if you weaken your own bank carrying unshared migration costs?',
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Waiting for proof creates the distrust you fear',
        objectionBody:
          "Prudential caution says wait until the other bank proves its commitment beyond doubt. When both sides play that game, nothing shared ever gets built. For Confucius, trustworthiness is not a trophy handed out after the risk is gone; it is what makes joint action possible.",
        sharpQuestion:
          'If both banks wait for certainty before moving, who owns another decade of clunky financial plumbing?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite consensus can lock in bad inertia',
        objectionBody:
          "Confucian harmony values patient alignment between peer institutions, yet gentlemanly deference to Thames's IT timetable stalls reforms that small firms need now. Cordiality between incumbents is not the same as real capability for the public.",
        sharpQuestion:
          'Are you building genuine trust with Thames, or just excusing its reluctance to modernise?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'One giant rail creates one giant failure point',
        objectionBody:
          "Hannah Arendt calls on leaders to steward durable public institutions, yet herding every bank onto a single monolithic rail introduces its own fragility. Sometimes institutional wisdom means spotting when tight centralisation turns a local glitch into a national outage.",
        sharpQuestion:
          'Does one shared clearing corridor make the system stronger, or funnel every future shock through a single choke point?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You kept to your opening standard from the first architectural memo to the final vote, refusing to let short-term nerves rewrite Albion's view of what banking infrastructure is for. Whether the rail opened in partnership or stood as an unfinished benchmark, your institution leaves with a clear account of its own judgement. In banking, that kind of credibility outlasts most software cycles.",
      revisedPrinciple:
        "Once hard evidence came in from Thames and the vendors, you adjusted your commitment to fit the real clearing landscape instead of the original slide deck. Changing course in the face of partner risk is fair stewardship, provided Albion does not mistake a tactical pause for permanent doctrine. The real test is whether you use the breathing room to build a sturdier coalition next time.",
      mandateLost:
        "The Prudential Risk Committee stepped in before the new architecture could settle, deciding the gap between ambition and operational cover had grown too wide. Shared infrastructure rarely fails because the logic is flawed; it fails when governance patience runs out before mutual trust catches up. The half-built rail is a blunt reminder that coordination takes political capital as well as code.",
    },
    handCrafted: true,
  },

  'corp-cyber-threat-pool': {
    scenarioId: 'corp-cyber-threat-pool',
    motif: 'shield-lattice',
    kicker: 'Corporate Strategy | Dispatch III',
    subtitle: 'In collective cyber defence, staying silent shields you today and exposes everyone tomorrow.',
    leadPhilosophers: ['mill', 'arendt'],
    openingEssay: [
      "When a ransomware crew probes one commercial insurer, it is rarely a personal vendetta. They are testing a playbook for the whole sector. Inside Sterling Mutual, your threat-hunting desk holds live intrusion telemetry that could warn rival underwriting platforms within hours. Streaming raw indicators into a shared consortium, however, shows competitors, regulators, and twitchy brokers the exact shape of your own perimeter.",
      "Every corporate governance structure rewards consuming peer alerts while filing slow, scrubbed summaries in return. Full participation costs scarce analyst hours and forces candour about vulnerabilities boards prefer to keep behind closed doors. Free-riding avoids immediate embarrassment and keeps top engineers focused on internal uptime, but if enough carriers hold back, the shared shield wears thin until a sector-wide outage hits policyholders and claims desks alike.",
      "John Stuart Mill and Hannah Arendt pull this dilemma into sharp relief. Mill runs the collective tally: candid telemetry sharing protects millions of insured households and businesses at modest private cost. Arendt pushes closer to personal responsibility, warning that when institutions treat shared security as someone else's job, ordinary bureaucratic caution manufactures systemic disaster.",
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Share Live Telemetry & Analysts',
        argument:
          "Streaming anonymised live indicators and seconding threat hunters turns private vigilance into a sector-wide immune system. On Mill's maths, the extra effort for Sterling Mutual is tiny compared with the damage prevented across insurers and policyholders.",
        moralCost:
          "Opening live logs raises disclosure risk and pulls scarce security engineers off Sterling's internal resilience backlog if peers fail to reciprocate.",
        philosopherVoice: 'mill',
      },
      'contribute-half': {
        heading: 'Submit Delayed Incident Digests',
        argument:
          "Filing periodic post-incident summaries balances consortium membership against fiduciary caution over client confidentiality and legal privilege. It keeps Sterling at the table without exposing active internal incidents in real time.",
        moralCost:
          "Delayed summaries usually land after attackers have already moved on to peer networks, turning cautious participation into polite uselessness.",
        philosopherVoice: 'aristotle',
      },
      'free-ride': {
        heading: 'Consume Consortium Feeds Only',
        argument:
          "Pulling peer signatures while keeping internal telemetry locked down protects Sterling Mutual from premature disclosure and keeps every specialist focused on domestic defences. In a cut-throat insurance market, unilateral candour can feel like handing rivals free ammunition.",
        moralCost:
          "Drawing from a common defence pool without putting anything back erodes the trust that keeps collective cyber resilience alive.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Caledonian Financial Services has surprised the sceptics by turning on a live indicator feed and seconding veteran incident responders to the shared desk. Joint correlation across both carriers has already caught a credential-harvesting campaign before it reached mid-tier brokers.\n\nOpenness creates its own headaches, though. Group Audit is now combing through every anonymisation rule, reminding you that one leaked client record would wipe out months of goodwill.",
      mixedResponse:
        "Caledonian looks like a model member on paper, filing neat monthly threat digests while keeping live endpoint logs and senior incident commanders strictly in-house. Consortium coordinators privately admit that Caledonian's useful signatures still arrive days after the first compromise.\n\nSterling Mutual is stuck with an ugly imbalance: doing the heavy real-time investigative work while a fast-growing rival harvests timely alerts without showing its own scars.",
      defectiveResponse:
        "Backchannel checks confirm what your analysts already guessed: Caledonian Financial Services has been pulling consortium signatures around the clock while withholding every useful detail from its recent platform disruption. It has treated the shared pool as a free early-warning radar.\n\nInside Sterling Mutual, senior engineers are asking why their nights and weekends should subsidise a competitor's silence. Unless something changes, the exchange will turn into empty paperwork.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Unilateral candour can leave your own house unguarded',
        objectionBody:
          "Kant asks you to follow a rule every insurer ought to adopt, but your disclosure policy does not force Caledonian to match it. If your best analysts burn out triaging consortium alerts while domestic systems go unpatched, strict duty delivers worse protection all round.",
        sharpQuestion:
          'Does a universal rule still make sense when obeying it alone leaves your own policyholders less safe?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Aggregate maths hides personal accountability',
        objectionBody:
          "Mill frames the threat pool as a ledger of total harm avoided, yet collective defence breaks down not because executives miscalculate, but because nobody feels personally answerable for the gap they leave. Treating security as an optimisation problem invites endless haggling over how little you can get away with giving.",
        sharpQuestion:
          'If every insurer trims its contribution to the bare minimum, who answers when the shared shield fails?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Visible weakness is ammunition in insurance',
        objectionBody:
          "Rawls points to the smaller brokers and policyholders least able to survive a ransomware outage, but insurance markets punish exposed weakness without mercy. If rival underwriters wave your candid breach telemetry in front of brokers at renewal time, Sterling Mutual loses the financial strength to protect anyone.",
        sharpQuestion:
          'How do you defend vulnerable policyholders without handing competitors a map of your own perimeter?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Late honesty is just evasion with better manners',
        objectionBody:
          "Sending scrubbed incident digests after the threat has passed feels balanced in a boardroom, yet in live cyber defence timing is the whole point of telling the truth. A half-measure that looks sensible in minutes can hollow out a collective safeguard.",
        sharpQuestion:
          'Is a delayed summary real prudence, or a polite way to hold back what peers actually need?',
      },
      'relational-harmony': {
        challenger: 'arendt',
        objectionHeading: 'Polite silence wrecks shared defence',
        objectionBody:
          "Confucian harmony prizes saving face and smooth committee relations, but inside a cyber consortium politeness stops anyone calling out a free-rider. Keeping meetings pleasant while the threat pool decays is not stewardship; it is complicity.",
        sharpQuestion:
          'Are you protecting real sector solidarity, or dodging an awkward fight with Caledonian?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'Charters only matter if they actually protect people',
        objectionBody:
          "Hannah Arendt urges loyalty to shared civic institutions, yet Amartya Sen reminds us that rules only count when they deliver real security on the ground. Sticking blindly to a broken consortium that rewards free-riders can trap you in theatre.",
        sharpQuestion:
          'When an institution stops delivering real protection, does responsibility mean staying put or forcing the rules to change?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You held your line on collective cyber defence even after the lopsided effort across the exchange became impossible to ignore. Security norms survive because a few leaders refuse to let peer cynicism set their own standard of candour. Whether the consortium grows teeth or needs tougher rules, Sterling Mutual comes out of the episode with its word intact.",
      revisedPrinciple:
        "Once you saw how peers were treating the shared pool, you adjusted Sterling's contribution instead of funding an unreciprocated bargain. Adapting to institutional reality is not cynicism when it recognises that public goods need enforceable rules alongside goodwill. The job now is making sure tactical self-defence does not turn into permanent withdrawal from sector resilience.",
      mandateLost:
        "Group Audit and the Operational Resilience Committee pulled confidence before your approach could steady the exchange. Cyber governance sits on a thin ledge between under-sharing, which invites sector shocks, and over-exposure, which spooks fiduciaries guarding a single balance sheet. You leave behind a hard truth for the board: no insurer is an island, yet boards still grade on solo quarters.",
    },
    handCrafted: true,
  },

  'corp-pharma-licensing': {
    scenarioId: 'corp-pharma-licensing',
    motif: 'split-compass',
    kicker: 'Corporate Strategy | Dispatch IV',
    subtitle: 'Between a lab breakthrough and a hospital ward sits the blunt arithmetic of a term sheet.',
    leadPhilosophers: ['rawls', 'sen'],
    openingEssay: [
      "Cambridge Biotherapeutics has spent seven years nursing an oncology candidate from bench chemistry to the edge of Phase III trials, burning venture cash while clinical teams worked nights to keep enrolment on track. Across the table sits Helvetia Pharma Holdings: deep pockets, global regulatory muscle, a looming patent cliff in its legacy drugs, and sharp awareness that Cambridge's cash runway is counted in quarters.",
      "In late-stage biotech licensing, splitting upfront milestones, clinical governance, and royalties is about far more than two cap tables. A fair deal keeps scientists pulling together through gruelling multi-country reviews and gets a working therapy to patients without wasted months. A hardball ultimatum that triggers a walk-away can stall recruitment for a year or force a distressed raise that leaves real science stranded in the clinic.",
      "John Rawls and Amartya Sen give this negotiating room two sharp yardsticks. Rawls asks what terms you would pick behind a veil of ignorance, not knowing whether you held the short biotech runway or the big pharma balance sheet. Sen looks past fair procedure to real human outcomes: do patients actually get extra years of healthy life, or do they become collateral damage in a corporate standoff?",
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Propose Balanced Co-Development Split',
        argument:
          "Offering equitable upfront funding, shared clinical governance, and tiered royalties sets up a Rawlsian deal both sides can sign without resentment. It keeps scientific incentives aligned through Phase III and shortens the road to patient access.",
        moralCost:
          "Leaving potential upfront cash on the table invites loud complaints from late-stage life sciences investors who wanted a richer headline multiple.",
        philosopherVoice: 'rawls',
      },
      'firm-offer': {
        heading: 'Table Assertive Milestone Terms',
        argument:
          "Pushing for weighted upfront payments and regional co-promotion rights reflects how rare late-stage oncology assets really are while keeping the economics workable for Helvetia. On Sen's practical view, funding Cambridge's wider pipeline protects future scientific capability alongside this trial.",
        moralCost:
          "Pressing close to Helvetia's committee ceiling slows drafting, wears down clinical goodwill, and leaves little slack if trial timelines slip.",
        philosopherVoice: 'sen',
      },
      'hardball-ultimatum': {
        heading: 'Issue Rigid Royalty Floor Deadline',
        argument:
          "Demanding steep non-negotiable upfront guarantees on a tight exclusivity clock uses Helvetia's patent cliff to capture maximum value for the inventors who took the early scientific risk. If Helvetia blinks, Cambridge wins transformative capital and real independence.",
        moralCost:
          "If Helvetia walks out instead of swallowing coercion, Phase III recruitment stalls, cash burns down, and cancer patients waiting for new options pay the steepest bill.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Helvetia's Portfolio Committee has answered in kind, sending back a clean markup that preserves joint clinical steering and tiered royalties without punitive clawbacks. Scientific leads on both sides are already mapping trial sites across Europe and North America.\n\nSmooth talks rarely settle the room behind you, though. Your investor syndicate is already wondering aloud whether Helvetia's quick yes means Cambridge sold its breakthrough too cheaply.",
      mixedResponse:
        "Helvetia is still at the table, but its redlines have sharpened: heavier back-loaded milestones and tighter audit strings on Phase III spend. Healthcare bankers hear Helvetia is also running parallel diligence on a rival oncology asset to keep its options open.\n\nThe deal now sits on a narrow ledge. It takes steady nerves to hold your line, yet it is still salvageable if neither side mistakes a negotiating tactic for a final answer.",
      defectiveResponse:
        "Helvetia Pharma Holdings has fired back an ultimatum of its own, slashing upfront cash and threatening to let exclusivity lapse unless Cambridge hands over unilateral commercial control. The warm rapport between scientific founders has vanished behind legal memos and ticking clocks.\n\nWith your syndicate watching the cash burn and Phase III sites waiting on green-light budgets, every line you send across the table could end the deal.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'Clean bargaining rules mean little if the trial never starts',
        objectionBody:
          "Kant tells you to reject manipulative deadlines and treat Helvetia as an equal moral agent, yet big pharma committees answer to rigid capital mandates. If spotless negotiating manners leave Cambridge short of funds for future research, strict duty shrinks the very scientific capacity patients need.",
        sharpQuestion:
          'Would you rather keep a clean bargaining maxim or raise the capital that keeps the clinic open?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Speed should not buy a lopsided dependency',
        objectionBody:
          "Utilitarian urgency pushes you to sign any workable deal fast so Phase III enrolment starts on time, but handing governance to a dominant partner can warp future pricing and trial access. A quick signature on unfair terms often creates worse inequities once the drug launches.",
        sharpQuestion:
          'If you trade clinical governance for speed today, who guards fair patient access tomorrow?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Compassion still needs commercial sense',
        objectionBody:
          "Rawls and Sen rightly put oncology patients at the centre, yet a biotech that fails to lock in sustainable economics cannot fund the follow-on trials that refine dosing and broaden indications. Generosity that drains Cambridge's balance sheet can shorten its ability to help anyone.",
        sharpQuestion:
          'Where do you draw the line between helping patients today and keeping the company alive to help them tomorrow?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Leverage turns into coercion faster than people admit',
        objectionBody:
          "Table-pounding terms dressed up as prudent bargaining treat Helvetia's patent cliff as a wound to press instead of a joint problem to solve. Once both sides treat the term sheet as a test of intimidation, trust inside the joint trial committee rarely comes back.",
        sharpQuestion:
          'Can a seven-year clinical partnership really work if it starts as a contest of threats?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Warm meetings do not pay for Phase III sites',
        objectionBody:
          "Confucian harmony prizes mutual respect between scientists and executives, yet Helvetia's M&A committee answers to hard-nosed capital allocators who respect credible alternatives far more than polite dinners. Over-investing in smooth relations signals that Cambridge has nowhere else to go.",
        sharpQuestion:
          'When your cash runway is short, how do you tell real partnership apart from soft surrender?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Gripping too tight can choke the medicine',
        objectionBody:
          "Hannah Arendt emphasises duty to the institutions you lead, yet founders and boards often confuse protecting their own company with serving the science. Refusing to let go of control at the decisive moment can trap a life-saving compound inside a balance sheet too small to carry it.",
        sharpQuestion:
          'Are you protecting the science, or just the pride of the organisation that discovered it?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You carried your opening standard all the way to the final markup, refusing to let deadline heat turn a medical partnership into pure extraction. In life sciences, reputations travel faster than press releases, and clinical investigators remember how a team bargains when runway gets tight. The real score will show up in how smoothly the trial runs, not just in the headline royalty rate.",
      revisedPrinciple:
        "Faced with Helvetia's hard edge and your syndicate's expectations, you adjusted your stance mid-negotiation to keep the programme alive. Amartya Sen would recognise the sense in picking a workable clinical path over an ideological stalemate, though every concession or push reshapes trust between partners. Now comes the harder work of rebuilding shared scientific purpose around the deal you signed.",
      mandateLost:
        "The late-stage investor syndicate pulled your mandate before the term sheet closed, judging that your line left too much value or execution risk hanging. Biotech leadership sits at a brutal intersection where scientific ambition meets venture timelines. The compound still looks strong, but someone else will negotiate its next chapter.",
    },
    handCrafted: true,
  },

  'corp-slot-brinkmanship': {
    scenarioId: 'corp-slot-brinkmanship',
    motif: 'runway-horizon',
    kicker: 'Corporate Strategy | Dispatch V',
    subtitle: 'On a packed morning runway, pride is the most expensive fuel an airline burns.',
    leadPhilosophers: ['aristotle', 'machiavelli'],
    openingEssay: [
      "At Heathrow, the prime morning transatlantic wave is prized commercial real estate. Bankers, legal partners, and senior executives pay steep fares for those exact departure slots, turning a narrow slice of tarmac and terminal gates into Sovereign Airways' profit engine. Now Atlantic Meridian Airlines has leased fresh wide-bodies and signalled it wants a piece of the same peak bank.",
      "Stacking overlapping capacity into a crowded hub follows the blunt logic of Hawk-Dove brinkmanship. If Sovereign shifts extra frequencies into off-peak waves, yields stay solid and the terminal runs on time, though Atlantic Meridian picks up visible share among high-paying corporate clients. If both airlines flood the morning bank at once, half-empty jets burn kerosene on jammed taxiways, load factors tank, and passengers absorb rolling delays.",
      "Aristotle and Niccolo Machiavelli offer sharply different advice from the edge of the tarmac. Aristotle defines courage as the mean between timidity and recklessness: a seasoned operator knows when stepping back preserves strength and when vanity is posing as resolve. Machiavelli counters that yielding once on contested ground teaches an ambitious rival that pressure pays, inviting encroachment until your flagship hub is gutted.",
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Shift Frequencies to Off-Peak Waves',
        argument:
          "Moving incremental departures to secondary banks is Aristotelian moderation in action: refusing to torch route yields and airport reliability just to look tough. Keeping the terminal steady protects crew rosters, punctuality, and the balance sheet.",
        moralCost:
          "Stepping back from prime morning slots hands high-margin corporate travellers to Atlantic Meridian and draws sharp fire from your Commercial Growth Board.",
        philosopherVoice: 'aristotle',
      },
      'escalate-hawk': {
        heading: 'Flood Peak Morning Departures',
        argument:
          "Putting wide-bodies straight onto overlapping morning slots sends an unmistakable Machiavellian message that Sovereign Airways defends its core franchise at any cost. If Atlantic Meridian's financiers blink first, you lock down London's premier business corridor.",
        moralCost:
          "If neither carrier backs down, mutual escalation wrecks route profitability, jams terminal gates, and turns ordinary passengers into collateral damage of an executive ego fight.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Slot coordinator filings show real discipline from Atlantic Meridian Airlines. Instead of piling wide-bodies onto the jammed morning bank, your rival has placed its new transatlantic flights into midday and early-evening waves.\n\nLondon corridor yields are holding firm and terminal queues look normal, but your Commercial Growth Board is fidgeting. In a growth-obsessed boardroom, peace that lets a rival expand steadily in secondary banks never feels much like a win.",
      mixedResponse:
        "Ground-handling reports say Atlantic Meridian is testing your perimeter without committing the whole fleet. It has slipped one flagship wide-body into the prime morning window while keeping the rest of its winter schedule off-peak.\n\nThat probe puts Sovereign Airways on the spot. Shrug it off and more peak requests will land next season; answer with a full schedule blitz and you risk turning a border skirmish into a cash-burning capacity war.",
      defectiveResponse:
        "Atlantic Meridian Airlines has filed a combative peak-morning transatlantic schedule, parking wide-bodies directly against Sovereign's flagship corporate departures. Travel agencies are already circulating promotional fare sheets aimed at your top financial-district accounts.\n\nOn your network planning floor, everyone is shouting to match them flight for flight. Two full-service airlines are now speeding toward the same narrow runway window, daring each other to pull up.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Restraint invites permanent encroachment',
        objectionBody:
          "Kant tells you not to use passengers and airport slots as bargaining chips, yet commercial aviation has never rewarded unilateral disarmament. Once Atlantic Meridian learns Sovereign Airways will not contest peak slots, your restraint simply finances its expansion.",
        sharpQuestion:
          'How long can an airline practise universal restraint while its best routes are carved away piece by piece?',
      },
      'greatest-shared-good': {
        challenger: 'aristotle',
        objectionHeading: 'Tidy totals can cover a loss of nerve',
        objectionBody:
          "Mill's calculus favours de-escalation because avoiding a crash protects seat yields and punctuality, yet leadership is about more than dodging friction. An airline that steps aside every time it is challenged eventually loses the authority to run its own network.",
        sharpQuestion:
          'Are you really choosing the wider public good, or giving timidity a nicer name?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Weak airlines cannot protect their staff',
        objectionBody:
          "Rawls points to ground crews, cabin staff, and passengers hit by peak congestion, yet a carrier that gives up its flagship corporate margin faces ugly restructurings later. Protecting vulnerable staff tomorrow sometimes means defending profitable routes today.",
        sharpQuestion:
          'Which hurts more: short-term schedule turbulence now, or franchise erosion that threatens thousands of jobs?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Calibrated brinkmanship still gambles with public order',
        objectionBody:
          "Aristotelian prudence claims you can dial up pressure without tipping into chaos, but congested hubs leave almost no room for theatre. Once two schedules lock onto the same peak slots, delays ripple far beyond the boardrooms that signed them off.",
        sharpQuestion:
          'When does calibrated deterrence cross into reckless gambling with a national gateway?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Orderly skies should not choke competition',
        objectionBody:
          "Confucian stewardship values smooth coexistence between incumbents, yet travellers benefit when challengers test entrenched hub dominance. Keeping life calm between two flagship airlines can keep business fares artificially high.",
        sharpQuestion:
          'Does your push for hub harmony help the travelling public, or just cushion incumbent yields?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Trophy departure times do not equal real strength',
        objectionBody:
          "Hannah Arendt urges leaders to guard institutional integrity, yet airlines have gone bust for decades defending prestige slots out of pure pride. Zhuangzi would ask why two giants are fighting over the exact same hour of the morning when the sky is wide open.",
        sharpQuestion:
          'Are you defending a vital institutional pillar, or mistaking corporate vanity for duty?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You saw the scheduling conference through without ditching the standard you set before the first winter slot filing. Whether that meant holding steady on peak restraint or showing hard resolve, your planners know what Sovereign Airways stands for when the heat rises. In aviation, where fleet bets last twenty years, steady judgement is rarer than new jets.",
      revisedPrinciple:
        "Once Atlantic Meridian's filings turned from rumour into real gate requests, you adjusted your stance to match the tarmac. Aristotle himself noted that practical wisdom responds to actual facts instead of clinging to old slogans. What remains to be seen is whether your pivot protected Sovereign's network health or showed rivals they can rewrite your schedule on demand.",
      mandateLost:
        "The Commercial Growth Board pulled your mandate before the seasonal timetable settled, unwilling to stomach either the lost share or the bruised yields from the stand-off. Brinkmanship punishes misreading the directors behind you just as harshly as misreading the rival across the runway. The morning wave will still push back tomorrow, under a new planning chief.",
    },
    handCrafted: true,
  },

  'corp-esg-guidance': {
    scenarioId: 'corp-esg-guidance',
    motif: 'audit-prism',
    kicker: 'Corporate Strategy | Dispatch VI',
    subtitle: 'A costly truth outlasts a glossy brochure once supply-chain inspectors arrive.',
    leadPhilosophers: ['kant', 'aristotle'],
    openingEssay: [
      "In European consumer goods, sustainability pledges are cheap to print and expensive to prove. At Harrogate Consumer Group, institutional stewardship votes and tougher supply-chain laws are converging on one awkward fact: tier-two packaging and ingredient factories sit miles beyond head-office sightlines, where real audits cost serious money and reliably turn up ugly findings.",
      "Your rival, Nordic Retail Brands, is caught in the same vice between tight margins and vocal asset managers. Hiring independent third-party inspectors and tying results to executive pay hits operating profit immediately and invites rough headlines whenever a subcontractor fails. Publishing non-binding guidance or showing off flagship plants protects quarterly earnings, yet leaves the whole sector exposed to regulators and public cynicism the moment a hidden violation breaks.",
      "Immanuel Kant and Aristotle sharpen the stakes of costly signalling. Kant treats honesty as non-negotiable: selective disclosure that misleads investors and shoppers uses their trust as a prop for quarterly margins. Aristotle adds the habit of character: you only build ethical discipline by practising it when it costs something, never by commissioning slicker reports.",
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Commission Third-Party Factory Audits',
        argument:
          "Paying for independent tier-two factory inspections tied to executive remuneration turns sustainability from PR into verifiable fact. In Kantian terms, it treats investors, workers, and shoppers as adults entitled to the unvarnished truth.",
        moralCost:
          "Rigorous verification squeezes quarterly margins and risks exposing supplier failures before fixes are ready, spooking your Earnings Committee.",
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Issue Non-Binding Transition Guidance',
        argument:
          "Publishing broad multi-year compliance principles signals good intent while buying time to clean up fragmented overseas suppliers without shocking earnings. It tries for an Aristotelian middle ground between total silence and sudden margin pain.",
        moralCost:
          "Unverified pledges invite justified cynicism from stewardship funds and leave Harrogate exposed if a regulator or journalist checks the actual factory floor.",
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Promote Selective Flagship Metrics',
        argument:
          "Highlighting your cleanest sites while skipping troubled subcontractors shields brand equity and hits quarterly margin targets in a cut-throat retail market. When peer reporting is patchy, unilateral self-incrimination can look commercially naive.",
        moralCost:
          "Hiding known supply-chain failures crosses from caution into active deception, risking heavy regulatory penalties and a lasting collapse in trust.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Nordic Retail Brands has moved hard toward real verification, hiring independent European audit firms to inspect its tier-two packaging suppliers and printing remediation timelines alongside annual results. Stewardship councils are already calling it the new sector benchmark.\n\nThat move raises the bar in every supermarket aisle. What looked like an optional governance cost six months ago is fast becoming the minimum price of credibility, leaving little cover for vague transition pledges.",
      mixedResponse:
        "Nordic Retail Brands has rolled out an ambitious sustainability charter packed with reassuring targets, but the footnotes exclude tier-two subcontractors from independent site visits. Audit partners confirm actual inspection rates remain thin.\n\nHarrogate faces a classic signalling trap: pay real money for genuine verification while a rival grabs similar headlines for free, or copy its careful phrasing and hope nobody looks under the bonnet.",
      defectiveResponse:
        "Nordic Retail Brands has launched a polished stewardship campaign built almost entirely around two showcase European plants, saying nothing about its overseas packaging subcontractors despite persistent labour and environmental rumours in trade circles.\n\nYour Earnings Committee immediately points to Nordic's healthy margins as proof that costly audits are a luxury. Still, a shiny campaign built on ignored factories is one investigative piece away from imploding.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Public confession rarely gets thanked by quarterly markets',
        objectionBody:
          "Kant demands unvarnished disclosure no matter the commercial fallout, yet publishing raw tier-two failures before rivals face the same spotlight invites an immediate share-price hit. An executive who wrecks margins for spotless transparency may get fired before improving a single factory.",
        sharpQuestion:
          'If total candour gets you replaced by a cost-cutter, have you actually helped the workers in your supply chain?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Pleasant results do not redeem spin',
        objectionBody:
          "Defending selective guidance because it keeps markets calm treats truth as an optional input. Even if shoppers stay happy for another year, a stewardship regime built on curated half-truths rots the signals needed for real reform.",
        sharpQuestion:
          'Would you accept that same selective honesty from a supplier certifying the safety of your own ingredients?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Sudden audits can push fragile suppliers over the edge',
        objectionBody:
          "Rawls rightly puts distant factory workers first, yet harsh third-party audits often push Western buyers to dump struggling subcontractors overnight instead of helping fix them. Verification without patient remediation can hurt the exact people it claims to shield.",
        sharpQuestion:
          'Does your audit regime genuinely improve factory conditions, or just push non-compliant sites off Harrogate\'s books?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Gradualism looks identical to stalling',
        objectionBody:
          "Non-binding transition guidance sounds admirably sensible in an earnings review, yet across decades of corporate governance, gentle roadmaps have routinely substituted for enforceable action. Hannah Arendt warns that institutional decay thrives on polite deferral.",
        sharpQuestion:
          'How can outsiders tell your patient transition plan apart from a rival\'s delaying tactic?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Friendly diplomacy still needs real facts',
        objectionBody:
          "Confucian stewardship prefers constructive talks with suppliers over adversarial public audits, yet without independent checks, warm encouragement slides into wishful thinking. Real capability depends on facts outsiders can verify.",
        sharpQuestion:
          'If no independent eyes ever visit the factory floor, how do you know harmony is not just silence?',
      },
      'institutional-responsibility': {
        challenger: 'mill',
        objectionHeading: 'Compliance theatre burns money better spent on fixes',
        objectionBody:
          "Chasing formal audit perfection across every tier satisfies regulatory checklists, yet pricey external assurance regimes often enrich consultancies far more than they improve factories. John Stuart Mill would ask whether the cash spent proving virtue delivers measurable welfare.",
        sharpQuestion:
          'Are you funding real supply-chain improvements, or buying an expensive certificate of innocence?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You stuck to your verification standard across the stewardship cycle, refusing to let margin nerves dictate what Harrogate was willing to see and publish. When greenwashing claims keep unravelling under regulatory light, a costly signal works precisely because nobody can fake it on the cheap. Whether peers follow now or after a scandal forces them, your company stands on verifiable ground.",
      revisedPrinciple:
        "Caught between ideal transparency and quarterly earnings pressure, you adjusted your disclosure stance before the stewardship vote closed. Working in imperfect markets often requires tactical adjustments, though every step back from full verification leaves a mark on credibility. Harrogate now has to show whether this is a short bridge to proper audits or an excuse to settle for softer copy.",
      mandateLost:
        "The Quarterly Earnings and Margin Committee pulled its backing before your supply-chain framework could settle, judging that the upfront cost or reputational risk outran board patience. Sustainability governance is brutal because the bills land today while the payoff takes years. You leave knowing the tier-two factories have not vanished just because the committee got tired of paying to inspect them.",
    },
    handCrafted: true,
  },

  'corp-spectrum-auction': {
    scenarioId: 'corp-spectrum-auction',
    motif: 'spectrum-arch',
    kicker: 'Corporate Strategy | Dispatch VII',
    subtitle: 'In a sealed auction for national airwaves, the nastiest trap is winning at the wrong price.',
    leadPhilosophers: ['zhuangzi', 'mill'],
    openingEssay: [
      "Few boardroom decisions compress ten years of capital allocation into one sealed envelope like a national spectrum tender. At Britel Wireless, engineers and bankers have spent months modelling mid-band 6G propagation, enterprise private networks, and rural rollout obligations. Across town, Meridian Telecom Group, backed by ambitious infrastructure private equity, is sealing its own valuation for the same finite slice of airwaves.",
      "Telecom history is full of auction winners who popped champagne on Friday night and spent the next decade choking on debt covenants, delaying mast upgrades and hiking consumer bills to service licence debt. Return-capped bidding protects your balance sheet and funds real network build-out, but risks losing prime contiguous blocks to an aggressive rival. A pre-emptive knockout bid shuts Meridian out, yet invites the classic winner's curse if both operators overshoot.",
      "Zhuangzi and John Stuart Mill give the bidding room a stark contrast. Zhuangzi warns against the frantic urge to grab every prize at any price: knowing when to step back keeps your freedom of movement, while obsession turns victory into a cage. Mill pulls focus to the millions of citizens and firms relying on the spectrum: an auction only serves the public good if the winner still has the financial breath to build fast, affordable networks.",
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Submit Return-Capped Valuation Bid',
        argument:
          "Tying sealed bids strictly to internal hurdle rates puts Zhuangzi's restraint into practice, refusing to let rivalry turn a strategic asset into a debt millstone. Walking away from overpriced blocks preserves capital for fibre, radio gear, and service quality.",
        moralCost:
          "Strict valuation discipline risks losing contiguous prime bandwidth to Meridian and triggering angry pushback from growth-focused infrastructure shareholders.",
        philosopherVoice: 'zhuangzi',
      },
      'market-bid': {
        heading: 'Bid Near Consensus Clearing Range',
        argument:
          "Pricing target blocks around analyst clearing estimates aims for a sensible national split that protects Britel's footprint without reckless leverage. On Mill's view, steady market pricing gives the public treasury fair value while keeping network rollout viable.",
        moralCost:
          "Tracking consensus offers zero defence against an irrational rival blitz and still squeezes returns if enterprise 6G demand ramps slowly.",
        philosopherVoice: 'mill',
      },
      'overbid-blitz': {
        heading: 'Submit Pre-Emptive Knockout Bid',
        argument:
          "Bidding well above modelled returns aims to lock Meridian out of prime contiguous mid-band spectrum and cement long-term network superiority. In winner-takes-most infrastructure, seizing scarce physical capacity can look like the only real moat.",
        moralCost:
          "Overpaying under heavy debt risks gutting rural build-out budgets, pushing up retail tariffs, and trapping both operators in a destructive winner's curse.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Syndicate bankers and radio-kit vendors report reassuring discipline from Meridian Telecom Group. Instead of maxing out its credit lines for a headline sweep, Meridian seems to be pricing its envelopes close to cash-flow fundamentals.\n\nRestraint from a private-equity-backed rival opens room for sensible allocation, yet it also sparks a sly temptation inside your own boardroom: if Meridian is bidding cautiously, nudging your number slightly higher might sweep the prime blocks on the cheap.",
      mixedResponse:
        "Word from Meridian's financing desks is evenly balanced. Debt advisers say Meridian has lined up committed facilities for consensus clearing prices, but balked at covenant waivers that would bankroll an all-out knockout blitz.\n\nBritel Wireless sits at the classic sealed-auction crossroads: close enough to rational pricing to bid sensibly, yet close enough to competitive nerves that one misread costs either prime bandwidth or a decade of free cash flow.",
      defectiveResponse:
        "Debt syndicate checks confirm Meridian Telecom Group has assembled an aggressive war chest, ready to bid far past modelled enterprise returns to lock up contiguous mid-band 6G licences. Its private-equity sponsors look intent on buying scale first and worrying about refinancing later.\n\nInside Britel, infrastructure growth shareholders are leaning on you not to get boxed out. The sealed envelope now tests whether you fear losing the auction more than winning it on ruinous terms.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'A strict formula can miss the public cost of losing',
        objectionBody:
          "Kantian fidelity to hurdle-rate discipline treats valuation rules as untouchable, yet if a heavily leveraged private-equity challenger sweeps the prime spectrum, consumers may end up with a flakier national network. Pure loyalty to internal arithmetic does not automatically protect the public commons.",
        sharpQuestion:
          'If refusing to bend a spreadsheet hands national 6G capacity to an over-leveraged rival, who actually wins?',
      },
      'greatest-shared-good': {
        challenger: 'zhuangzi',
        objectionHeading: 'Grand public plans collapse fast under licence debt',
        objectionBody:
          "Mill's case for bidding aggressively to build a unified flagship network sounds great in treasury briefings, yet telecom history shows how fast public promises vanish once debt covenants bite. Forcing the grandest outcome often destroys the flexibility needed to deliver it.",
        sharpQuestion:
          'Can a network crushed by licence debt genuinely deliver the broad social value your deck promises?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Rural coverage needs spectrum, not just virtue',
        objectionBody:
          "Rawls asks you to guard rural communities and lower-income subscribers against higher tariffs and dead zones, yet an operator that walks away from prime mid-band blocks loses the technical reach to serve them properly. Financial prudence alone cannot carry a signal to remote towns.",
        sharpQuestion:
          'How will Britel protect underserved regions if it gives up the exact bandwidth needed to connect them?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Following the consensus crowd is not independent judgement',
        objectionBody:
          "Bidding near analyst clearing ranges feels comfortably safe, yet in speculative infrastructure tenders consensus numbers often reflect collective hype more than real value. Borrowing the crowd's price just spreads the blame when the maths breaks.",
        sharpQuestion:
          'Are you exercising real prudence, or hiding behind analyst consensus so nobody can blame your bid alone?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Cosy restraint between bidders shortchanges taxpayers',
        objectionBody:
          "Confucian restraint prizes balanced coexistence between national operators, yet a sealed public tender exists to find fair value for a finite civic resource. Overly tidy tacit restraint between two incumbents risks shortchanging the public treasury.",
        sharpQuestion:
          'Where does disciplined valuation end and cosy comfort at the taxpayer\'s expense begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Owning every block can turn a steward into a prisoner',
        objectionBody:
          "Hannah Arendt reminds leaders that national telecoms carry civic duty beyond private equity returns, yet stewardship gets strangled by hubris. Zhuangzi notes that the straightest timber tree is the first one felled; winning every contested block at a punitive price can trap Britel for a generation.",
        sharpQuestion:
          'Does institutional stewardship mean owning the most spectrum, or keeping the strength to build well with what you hold?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You sealed Britel's final envelope without abandoning the capital discipline or public lens you stated before the tender opened. In auctions where adrenaline routinely overrides arithmetic, sticking to a coherent standard is an achievement whatever the day-one press releases say. Ten years from now, balance sheets and mast maps will deliver the real verdict.",
      revisedPrinciple:
        "Reading the heat from Meridian's financing desks, you shifted your bidding line before the auction closed. Adjusting valuation bounds in a live tender reflects the genuine squeeze between avoiding the winner's curse and defending network scale. Your pivot will be judged by whether Britel can fund the radio network it promised without passing auction fever on to ordinary subscribers.",
      mandateLost:
        "Infrastructure growth shareholders withdrew their confidence before the tender strategy could play out across the build cycle. Telecom chiefs live permanently between two harsh judges: equity markets that punish under-bidding today and credit committees that punish over-bidding tomorrow. Your exit shows how thin the margin gets when scarce public airwaves meet impatient private capital.",
    },
    handCrafted: true,
  },
};

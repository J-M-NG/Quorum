import type { EditorialDispatch } from '../engine/types';

export const CORPORATE_DISPATCHES: Record<string, EditorialDispatch> = {
  'corp-cloud-truce': {
    scenarioId: 'corp-cloud-truce',
    motif: 'pricing-pillars',
    kicker: 'Corporate Strategy | Dispatch I',
    subtitle: 'Holding list prices looks like discipline to one board and surrender to another.',
    leadPhilosophers: ['kant', 'machiavelli'],
    openingEssay: [
      "The quarterly renewal sheet at Northbridge Cloud looks calm, but nobody in the room expects it to last. List prices have held steady for two years, giving both Northbridge and Vanguard Compute Systems enough profit to build data centres and keep servers running properly. Now big banks and insurers are up for renewal, testing which of you will blink first.",
      "This goes well beyond two sales floors. Hospitals, payment hubs, and mid-sized firms rely on cloud hosting like electricity. A price war would delight buyers for six months, then gut maintenance budgets, squeeze Vanguard's loan terms, and wipe out smaller hosts. Still, an unspoken truce smells fishy: when does pricing discipline turn into a cosy deal?",
      "Immanuel Kant and Niccolo Machiavelli sit on opposite sides here. Kant says a pricing rule only works if you would accept every rival following it too, which rules out secret discounts. Machiavelli sees activist investors and a debt-heavy rival: if you play clean while Vanguard cuts side deals, you do not save the market, you just lose it.",
    ],
    positionEssays: {
      cooperate: {
        heading: 'Hold List Pricing',
        argument:
          "Sticking to list prices treats your price book as a real promise, not a starting bid. If both firms show restraint, profits stay healthy enough to fund the reliability teams customers actually need.",
        moralCost:
          "If Vanguard offers secret discounts to win big moves, Northbridge loses flagship clients and faces furious activist investors.",
        philosopherVoice: 'kant',
      },
      defect: {
        heading: 'Undercut on Renewals',
        argument:
          "Targeted multi-year discounts deal with the market as it really is under sales pressure. Moving first locks in big clients before a stretched rival runs the exact same play on you.",
        moralCost:
          "Once side deals leak to brokers, list prices collapse and engineering budgets get cut. Both firms end up trapped in a price war neither can easily leave.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Brokers are seeing an unusual stretch of calm. Vanguard Compute Systems has stuck to its published rates and turned down informal asks for secret discounts, even when regional banks shopped both firms.\n\nRestraint between two big rivals is still uncomfortable. Your activist investors want to know why you left easy business behind, and competition lawyers are warning how cosy parallel pricing can look to regulators.",
      mixedResponse:
        "Word from brokers is murkier this month. Vanguard is still holding list prices on standard plans, but it has started slipping free switching credits into multi-year deals for big finance clients.\n\nThat leaves Northbridge in a bind: too subtle to call a price war, too sharp to ignore. Every renewal now means guessing whether Vanguard is testing your nerve or just defending its own patch.",
      defectiveResponse:
        "The truce broke in broker chats before a single public filing mentioned it. Vanguard Compute Systems is offering steep multi-year discounts aimed straight at Northbridge's biggest accounts, trading profit today for locked-in volume.\n\nOn your sales floor, account leads want approval to match those cuts by Friday before key clients sign away three years of spend. A debate over pricing standards is now a straight fight.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Clean rules do not pay the server bill',
        objectionBody:
          "Kant wants you to follow a rule everyone could use, but your investors did not hire you to oversee a polite decline. If Vanguard uses your restraint to lock up big banking accounts, your principles simply hand the market to a hungrier rival.",
        sharpQuestion:
          'What is a universal rule worth if your staff and shareholders pay the full bill when a rival breaks it?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Steady profits can hide a cosy club',
        objectionBody:
          "Defending industry profits in the name of reliability sounds noble in a boardroom, but business buyers never voted for that deal. When two big firms justify high prices by pointing to total benefit, public service starts looking like producer comfort.",
        sharpQuestion:
          'Are you protecting the wider market, or dressing up high prices as a public good?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Both choices hurt someone',
        objectionBody:
          "John Rawls asks you to think of the weakest buyers first, but a price war and a truce hurt different people. High list prices squeeze smaller firms today; a profit crash threatens the uptime of the cloud services they depend on next year.",
        sharpQuestion:
          'Who comes first: the mid-sized firm overpaying today, or the hospital running on underfunded kit next year?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Flexibility makes a handy excuse for drift',
        objectionBody:
          "Aristotle praises balanced judgement over rigid rules, but in pricing the middle road often hides a refusal to choose. Calling selective discounts practical lets bosses join a price war while swearing they never started it.",
        sharpQuestion:
          'Where does sensible flexibility stop and self-serving excuse-making begin?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Peace between rivals can shortchange buyers',
        objectionBody:
          "Confucius values steady trust between peers, but rival firms owe their first duty to customers, not to each other. Being too gentle with Vanguard's finances risks turning healthy competition into a comfortable shield.",
        sharpQuestion:
          'If getting along with Vanguard leaves customers paying more, whose trust have you actually kept?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'No board controls the weather of a market',
        objectionBody:
          "Hannah Arendt says institutions survive only when leaders defend their standards. Still, treating every quarterly renewal like a crisis confuses stubborn control with care, especially when hardware costs are already falling.",
        sharpQuestion:
          'Are you defending a healthy standard, or clinging to prices that technology has already left behind?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You finished the renewal cycle without backing down from the rule you set at the start. Sticking to your word sends a clear signal to buyers and rivals alike, though time will tell whether you set a better norm or just paid a price Vanguard never matched.",
      revisedPrinciple:
        "Live sales pressure pushed you off your opening line before it hit the bottom line. Changing course on new facts is part of good judgement, though your team will now decide if they saw clear-headed leadership or principles that vanish when renewals tighten.",
      mandateLost:
        "The activist investors pulled their backing before your pricing stance could pay off. In business, a good principle often needs more time than impatient shareholders will give you, and being right on paper helps little once someone else runs the sales desk.",
    },
    handCrafted: true,
  },

  'corp-payments-rails': {
    scenarioId: 'corp-payments-rails',
    motif: 'clearing-bridge',
    kicker: 'Corporate Strategy | Dispatch II',
    subtitle: 'Building shared banking plumbing takes more nerve than guarding private walls.',
    leadPhilosophers: ['confucius', 'rawls'],
    openingEssay: [
      "Every evening in Britain, billions in supplier bills and wages sit stuck in slow, ageing bank queues. At Albion Retail Bank, the case for building a shared instant payment system with Thames Commercial Banking Group is clear: faster transfers and less fraud. Big projects rarely stall on code, though. They stall on who writes the first cheque.",
      "For a small supplier waiting three days to get paid, or a family hit by overdraft fees, slow banking is a real daily cost. If both banks fund the new system, everyone wins. If Albion puts up the money while Thames sticks to its old private network, Albion eats the wasted bill while its rival saves cash.",
      "Confucius and John Rawls cut straight to the human stakes behind the IT budget. Confucius says shared projects only work when partners keep their word instead of hiding behind self-defence. Rawls adds a sharper test: judge a payment system by how fairly it treats the smallest user, not how safely it shields the biggest bank.",
    ],
    positionEssays: {
      'hunt-stag': {
        heading: 'Co-Fund Shared Instant Rail',
        argument:
          "Backing a shared instant payment system treats banking plumbing as a public utility, not a private moat. If both banks commit together, customers get faster payments and less fraud than either bank could build alone.",
        moralCost:
          "Moving first leaves Albion stuck with heavy wasted costs and board anger if Thames backs out and keeps its old system.",
        philosopherVoice: 'confucius',
      },
      'hunt-hare': {
        heading: 'Keep Proprietary Batch Rails',
        argument:
          "Holding off protects Albion from a flaky partner and keeps risk within strict safety limits. When a rival bank is weighed down by ageing IT, guarding your own network can look like the safest call for savers.",
        moralCost:
          "Sticking with old private queues keeps small businesses and families trapped in slow transfers and leaves banking plumbing split in two.",
        philosopherVoice: 'rawls',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Teams from Albion and Thames have moved past slide decks and onto live payment tests. Thames Commercial Banking Group has assigned senior engineers and won board approval for shared funding, giving the project real momentum.\n\nGood news still brings pressure. Your Risk Committee is watching every launch step like a hawk, knowing one bad switchover weekend would undo years of careful work.",
      mixedResponse:
        "Thames is sending mixed signals. Its leaders praise instant payments on conference stages, while suppliers say Thames is slowing down IT spending until regulators force its hand.\n\nAlbion is now halfway across an unfinished bridge. Push ahead too fast and you carry a reluctant partner; pull back now and you hand the doubters inside Thames the exact excuse they want.",
      defectiveResponse:
        "Thames Commercial Banking Group has shelved its shared upgrade budget and kept business payments inside its old private system. Strip away the polite talk about caution and the choice is obvious: private safety over shared progress.\n\nYour risk committee wants an immediate review of wasted spending. Retreating behind your own walls has never looked smarter, or worse for everyone who actually uses the payment system.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'aristotle',
        objectionHeading: 'A bridge built from one bank goes nowhere',
        objectionBody:
          "Kant praises keeping faith with a high standard even when peers wobble, but a payment system cannot clear transfers with itself. Pouring customer funds into half a bridge confuses stubbornness with courage.",
        sharpQuestion:
          'When does sticking to an ideal cross into neglecting basic care for your own bank?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Big gains do not share the risk fairly',
        objectionBody:
          "The maths shows faster payments and less fraud across the economy, but the launch risk lands squarely on whoever switches first. If a rushed rollout freezes Friday wages for ordinary families, national gains are cold comfort.",
        sharpQuestion:
          'Who pays the price if your push for wider gains breaks the exact payment lines people live on?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Good intentions clear zero bills without leverage',
        objectionBody:
          "Rawls asks you to build for cash-strapped shops and families, but goodwill alone will not pull a rival off profitable old systems. Until Albion shows it will guard its own cash, Thames has every reason to let you pay the bill.",
        sharpQuestion:
          'How do you help vulnerable customers if you weaken your own bank carrying unshared upgrade costs?',
      },
      'practical-prudence': {
        challenger: 'confucius',
        objectionHeading: 'Waiting for proof creates the distrust you fear',
        objectionBody:
          "Caution says wait until the other bank proves its commitment first. When both sides play that game, nothing shared ever gets built. For Confucius, trust is what makes joint action possible, not a prize handed out once the risk is gone.",
        sharpQuestion:
          'If both banks wait for certainty before moving, who owns another decade of clunky banking?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Polite agreement can lock in delay',
        objectionBody:
          "Confucius values patient alignment between peers, but polite deference to Thames's slow IT timetable stalls fixes that small firms need now. Cordiality between big banks does not put money in a supplier's account.",
        sharpQuestion:
          'Are you building real trust with Thames, or just excusing its refusal to modernise?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'One giant system creates one giant failure point',
        objectionBody:
          "Hannah Arendt urges leaders to steward strong public institutions, but herding every bank onto a single system brings its own fragility. Sometimes good judgement means spotting when centralising everything turns a local glitch into a national outage.",
        sharpQuestion:
          'Does one shared payment line make banking stronger, or push every future shock through a single choke point?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You stuck to your opening standard from the first memo to the final vote, refusing to let short-term nerves rewrite what Albion thinks banking is for. Whether the rail opened together or stood unfinished, your bank leaves with a clear record of its judgement.",
      revisedPrinciple:
        "Once hard facts came in from Thames and your suppliers, you adjusted your plan to fit reality instead of the opening slide deck. Pausing when a partner wobbles is fair care, as long as Albion does not mistake a tactical pause for giving up.",
      mandateLost:
        "The Risk Committee stepped in before the new system could settle, deciding the gap between ambition and safety had grown too wide. Shared projects rarely fail on logic; they fail when board patience runs out before trust catches up.",
    },
    handCrafted: true,
  },

  'corp-cyber-threat-pool': {
    scenarioId: 'corp-cyber-threat-pool',
    motif: 'shield-lattice',
    kicker: 'Corporate Strategy | Dispatch III',
    subtitle: 'In shared cyber defence, staying silent shields you today and exposes everyone tomorrow.',
    leadPhilosophers: ['mill', 'arendt'],
    openingEssay: [
      "When a ransomware gang probes one insurer, it is rarely personal. They are testing an attack for the whole industry. Inside Sterling Mutual, your security desk holds live attack data that could warn rival insurers within hours. Sharing raw alerts with a joint group, however, shows rivals, regulators, and nervous brokers exactly where your own walls are weak.",
      "Every company incentive pushes you to take peer alerts while sending back slow, watered-down reports. Full sharing costs scarce analyst hours and forces honesty about flaws boards prefer to keep quiet. Free-riding avoids embarrassment today, but if enough insurers hold back, the shared shield fails and customers take the hit.",
      "John Stuart Mill and Hannah Arendt sharpen this choice. Mill looks at the total outcome: honest, live sharing protects millions of insured families and firms at a modest private cost. Arendt focuses on personal responsibility, warning that when leaders treat shared safety as someone else's job, ordinary caution produces industry-wide disaster.",
    ],
    positionEssays: {
      'contribute-full': {
        heading: 'Share Live Telemetry & Analysts',
        argument:
          "Sharing stripped-down live attack data and lending security staff turns private defence into an industry-wide shield. On Mill's view, the extra effort for Sterling Mutual is tiny compared with the harm prevented across insurers and customers.",
        moralCost:
          "Opening live logs raises leak risks and pulls scarce security staff off Sterling's own systems if rivals fail to share back.",
        philosopherVoice: 'mill',
      },
      'contribute-half': {
        heading: 'Submit Delayed Incident Digests',
        argument:
          "Sending regular summaries after an attack balances group membership against client privacy and legal caution. It keeps Sterling at the table without exposing live breaches in real time.",
        moralCost:
          "Late summaries usually arrive after hackers have already hit rival networks, turning careful sharing into polite uselessness.",
        philosopherVoice: 'aristotle',
      },
      'free-ride': {
        heading: 'Consume Consortium Feeds Only',
        argument:
          "Taking peer warnings while keeping your own logs locked down shields Sterling Mutual from leaks and keeps every specialist focused on home defences. In a tough insurance market, being the only honest firm can feel like handing rivals free ammunition.",
        moralCost:
          "Drawing from a shared defence pool without putting anything back destroys the trust that keeps the group alive.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Caledonian Financial Services has surprised the doubters by turning on a live alert feed and lending veteran responders to the shared desk. Comparing notes across both insurers has already stopped a password-theft attack before it hit mid-sized brokers.\n\nOpenness brings its own headaches, though. Group Audit is now combing through every privacy rule, reminding you that one leaked client file would wipe out months of goodwill.",
      mixedResponse:
        "Caledonian looks like a model member on paper, filing neat monthly summaries while keeping live logs and senior experts strictly in-house. Group coordinators privately admit Caledonian's useful warnings still arrive days after the first break-in.\n\nSterling Mutual is stuck with an unfair split: doing the heavy live detective work while a fast-growing rival harvests timely alerts without showing its own scars.",
      defectiveResponse:
        "Backchannel checks confirm what your team already guessed: Caledonian Financial Services has been pulling shared alerts around the clock while hiding every useful detail from its own recent outage. It is treating the pool as a free radar.\n\nInside Sterling Mutual, senior engineers are asking why their nights and weekends should subsidise a rival's silence. Without a fix, the shared group will turn into empty paperwork.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'Going it alone can leave your own house unguarded',
        objectionBody:
          "Kant asks you to follow a rule every insurer should adopt, but your policy cannot force Caledonian to match it. If your best analysts burn out helping the group while your own systems go unpatched, strict duty leaves everyone less safe.",
        sharpQuestion:
          'Does a universal rule still make sense when following it alone leaves your own customers exposed?',
      },
      'greatest-shared-good': {
        challenger: 'arendt',
        objectionHeading: 'Big totals hide personal accountability',
        objectionBody:
          "Mill treats the threat pool as a sum of harm avoided, but shared defence fails because nobody feels personally answerable for the gap they leave. Turning safety into a cost-benefit sum invites endless haggling over how little you can get away with giving.",
        sharpQuestion:
          'If every insurer trims its effort to the bare minimum, who answers when the shared shield breaks?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Visible weakness is ammunition in insurance',
        objectionBody:
          "Rawls points to small brokers and families least able to survive a cyber outage, but insurance markets punish visible flaws without mercy. If rivals wave your candid breach logs in front of brokers at renewal time, Sterling loses the strength to protect anyone.",
        sharpQuestion:
          'How do you protect vulnerable customers without handing rivals a map of your own weak spots?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Late honesty is just evasion with better manners',
        objectionBody:
          "Sending scrubbed summaries after the attack has passed looks balanced in a boardroom, but in live cyber defence timing is the whole point of telling the truth. A cautious half-measure can hollow out a shared safeguard.",
        sharpQuestion:
          'Is a delayed summary real caution, or a polite way to hold back what peers actually need?',
      },
      'relational-harmony': {
        challenger: 'arendt',
        objectionHeading: 'Polite silence wrecks shared defence',
        objectionBody:
          "Confucius prizes smooth committee ties and saving face, but inside a cyber group politeness stops anyone calling out a free-rider. Keeping meetings pleasant while the shared shield rots is not care; it is complicity.",
        sharpQuestion:
          'Are you protecting real industry trust, or dodging an awkward fight with Caledonian?',
      },
      'institutional-responsibility': {
        challenger: 'sen',
        objectionHeading: 'Rules only matter if they actually protect people',
        objectionBody:
          "Hannah Arendt urges loyalty to shared institutions, but Amartya Sen reminds us that rules only count when they deliver real safety on the ground. Sticking blindly to a broken group that rewards free-riders traps you in theatre.",
        sharpQuestion:
          'When a shared group stops delivering real safety, does duty mean staying put or forcing the rules to change?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You held your line on shared cyber defence even after the lopsided effort became impossible to ignore. Security norms survive because a few leaders refuse to let a rival's cynicism lower their own standards.",
      revisedPrinciple:
        "Once you saw how peers were treating the shared pool, you scaled back Sterling's effort instead of funding a one-sided bargain. Good rules need teeth alongside goodwill, though the job now is keeping self-defence from turning into permanent withdrawal.",
      mandateLost:
        "Group Audit and the Resilience Committee pulled their backing before your plan could steady the exchange. You leave the board with a hard truth: no insurer is an island, yet boards still grade you on solo quarters.",
    },
    handCrafted: true,
  },

  'corp-pharma-licensing': {
    scenarioId: 'corp-pharma-licensing',
    motif: 'split-compass',
    kicker: 'Corporate Strategy | Dispatch IV',
    subtitle: 'Between a lab breakthrough and a hospital ward sits the blunt maths of a deal.',
    leadPhilosophers: ['rawls', 'sen'],
    openingEssay: [
      "Cambridge Biotherapeutics has spent seven years taking a cancer drug from the lab bench to final-stage trials, burning investor cash while scientists worked nights to keep patient sign-ups on track. Across the table sits Helvetia Pharma Holdings: deep pockets, global approval teams, ageing patents on its old drugs, and sharp awareness that Cambridge is running low on cash.",
      "Splitting upfront money, trial control, and future royalties affects far more than two shareholder lists. A fair deal keeps scientists pulling together through tough global reviews and gets a working treatment to patients sooner. A hardball ultimatum that triggers a walk-away can stall trials for a year and leave real medicine stranded.",
      "John Rawls and Amartya Sen give this room two clear tests. Rawls asks what deal you would pick if you did not know whether you held the short biotech runway or the big pharma chequebook. Sen looks past fair rules to real human outcomes: do patients actually get extra years of healthy life, or get caught in a corporate standoff?",
    ],
    positionEssays: {
      'fair-split': {
        heading: 'Propose Balanced Co-Development Split',
        argument:
          "Offering fair upfront cash, shared trial control, and tiered royalties sets up a Rawlsian deal both sides can sign without resentment. It keeps teams aligned through final trials and gets the drug to patients faster.",
        moralCost:
          "Leaving extra upfront cash on the table draws loud complaints from late-stage investors who wanted a richer headline price.",
        philosopherVoice: 'rawls',
      },
      'firm-offer': {
        heading: 'Table Assertive Milestone Terms',
        argument:
          "Pushing for stronger upfront payments and regional sales rights reflects how rare late-stage cancer drugs are while keeping the deal workable for Helvetia. On Sen's view, funding Cambridge's wider lab protects future treatments alongside this trial.",
        moralCost:
          "Pushing close to Helvetia's limit slows down legal drafting, wears down goodwill, and leaves little room if trial dates slip.",
        philosopherVoice: 'sen',
      },
      'hardball-ultimatum': {
        heading: 'Issue Rigid Royalty Floor Deadline',
        argument:
          "Demanding steep, non-negotiable upfront guarantees on a tight clock uses Helvetia's expiring patents to win maximum value for the inventors who took the early risk. If Helvetia blinks, Cambridge wins major funding and independence.",
        moralCost:
          "If Helvetia walks out instead of taking a threat, final trials stall, cash runs dry, and cancer patients waiting for new options pay the steepest price.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Helvetia's deal team has answered in kind, sending back a clean draft that keeps joint trial control and fair royalties without sneaky clawbacks. Scientists on both sides are already mapping hospital sites across Europe and North America.\n\nSmooth talks rarely calm the room behind you, though. Your investors are already wondering aloud whether Helvetia's quick yes means Cambridge sold its breakthrough too cheaply.",
      mixedResponse:
        "Helvetia is still at the table, but its demands have sharpened: more pay tied to distant goals and tighter checks on trial spending. Bankers hear Helvetia is also looking at a rival cancer drug to keep its options open.\n\nThe deal now sits on a narrow ledge. It takes steady nerves to hold your line, though it can still close if neither side mistakes a tough tactic for a final no.",
      defectiveResponse:
        "Helvetia Pharma Holdings has fired back an ultimatum of its own, slashing upfront cash and threatening to walk away unless Cambridge hands over full commercial control. The warm trust between scientists has vanished behind legal memos and ticking clocks.\n\nWith your investors watching the bank balance and hospital sites waiting on green-light budgets, every line you send across could end the deal.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'sen',
        objectionHeading: 'Clean bargaining rules mean little if the trial never starts',
        objectionBody:
          "Kant tells you to reject pressure tactics and treat Helvetia as an equal, but big pharma committees answer to strict financial targets. If spotless manners leave Cambridge too short of cash for future labs, strict duty shrinks the science patients need.",
        sharpQuestion:
          'Would you keep spotless bargaining manners, or raise the cash that keeps the clinic open?',
      },
      'greatest-shared-good': {
        challenger: 'rawls',
        objectionHeading: 'Speed should not buy a lopsided deal',
        objectionBody:
          "Urgency pushes you to sign any workable deal fast so trials start on time, but handing full control to a giant partner can warp future pricing and access. A quick signature on unfair terms often creates worse harm once the drug launches.",
        sharpQuestion:
          'If you trade trial control for speed today, who guards fair patient access tomorrow?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Compassion still needs commercial sense',
        objectionBody:
          "Rawls and Sen rightly put cancer patients first, but a biotech that fails to secure solid funding cannot pay for follow-on trials to refine doses. Generosity that drains Cambridge's bank account shortens its ability to help anyone.",
        sharpQuestion:
          'How do you balance helping patients today with keeping the company alive to help them tomorrow?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Leverage turns into bullying faster than people admit',
        objectionBody:
          "Hardball terms dressed up as smart bargaining treat Helvetia's expiring patents as a wound to press, not a shared problem to solve. Once a deal starts as a contest of threats, trust inside the joint trial team rarely comes back.",
        sharpQuestion:
          'Can a seven-year medical partnership really work if it starts with threats?',
      },
      'relational-harmony': {
        challenger: 'machiavelli',
        objectionHeading: 'Warm meetings do not pay for hospital trials',
        objectionBody:
          "Confucius prizes mutual respect between scientists and bosses, but Helvetia's deal team respects credible backup plans far more than polite dinners. Focusing too hard on smooth relations tells Helvetia that Cambridge has nowhere else to go.",
        sharpQuestion:
          'When your cash is running low, how do you tell real partnership apart from soft surrender?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Gripping too tight can choke the medicine',
        objectionBody:
          "Hannah Arendt stresses duty to the company you lead, but founders often confuse protecting their own firm with serving the science. Refusing to share control at the key moment can trap a life-saving drug inside a company too small to launch it.",
        sharpQuestion:
          'Are you protecting the science, or just the pride of the company that discovered it?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You carried your opening standard all the way to the final draft, refusing to let deadline heat turn a medical deal into pure extraction. In biotech, doctors and partners remember how you bargain when cash gets tight, and the real score will show up in how smoothly the trial runs.",
      revisedPrinciple:
        "Caught between Helvetia's hard edge and your investors' demands, you shifted your line mid-talk to keep the drug programme alive. Amartya Sen would see the sense in picking a workable path over a stalemate, though now you have to rebuild shared purpose around the deal you signed.",
      mandateLost:
        "Your investor group pulled your backing before the deal closed, deciding your line left too much money or risk on the table. The drug still looks strong, but someone else will now negotiate its next chapter.",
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
      "At Heathrow, the morning transatlantic rush is prized ground. Bankers, lawyers, and senior executives pay steep fares for those exact take-off slots, making a narrow slice of tarmac Sovereign Airways' main profit engine. Now Atlantic Meridian Airlines has leased new jets and wants a share of the same morning rush.",
      "Piling extra flights into a packed hub is a classic game of chicken. If Sovereign shifts extra planes to quieter hours, ticket profits hold up and flights leave on time, though Atlantic Meridian grabs high-paying business flyers. If both airlines flood the morning rush at once, half-empty jets burn fuel on jammed taxiways and passengers face rolling delays.",
      "Aristotle and Niccolo Machiavelli offer opposite advice at the runway edge. Aristotle sees courage as the middle path between weakness and recklessness: a good leader knows when stepping back saves strength and when vanity is posing as grit. Machiavelli argues that giving ground once teaches a rival that pressure pays, inviting attacks until your main hub is gutted.",
    ],
    positionEssays: {
      'yield-dove': {
        heading: 'Shift Frequencies to Off-Peak Waves',
        argument:
          "Moving extra flights to quieter hours is Aristotelian moderation in action: refusing to torch ticket profits and airport punctuality just to look tough. Keeping the terminal calm protects crew schedules, passengers, and your finances.",
        moralCost:
          "Stepping back from prime morning slots hands high-paying business flyers to Atlantic Meridian and draws sharp fire from your Growth Board.",
        philosopherVoice: 'aristotle',
      },
      'escalate-hawk': {
        heading: 'Flood Peak Morning Departures',
        argument:
          "Putting big jets straight onto overlapping morning slots sends a clear Machiavellian message that Sovereign Airways defends its core routes at any cost. If Atlantic Meridian's backers blink first, you keep London's top business corridor.",
        moralCost:
          "If neither airline backs down, both lose money on half-empty planes, jam the gates, and turn ordinary passengers into victims of an executive ego fight.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Airport slot filings show real restraint from Atlantic Meridian Airlines. Instead of piling jets into the jammed morning rush, your rival has placed its new transatlantic flights in midday and early-evening slots.\n\nLondon route profits are holding firm and terminal queues look normal, but your Growth Board is restless. In a growth-obsessed room, peace that lets a rival expand in quieter hours never feels much like a win.",
      mixedResponse:
        "Ground reports say Atlantic Meridian is testing your nerve without going all in. It has slipped one flagship jet into the prime morning window while keeping the rest of its winter flights off-peak.\n\nThat probe puts Sovereign Airways on the spot. Ignore it and more morning requests will land next season; answer with a full schedule blitz and you risk a cash-burning capacity war.",
      defectiveResponse:
        "Atlantic Meridian Airlines has filed a combative morning schedule, parking big jets directly against Sovereign's flagship business flights. Travel agents are already sharing cut-price fares aimed straight at your top City accounts.\n\nOn your planning floor, everyone is shouting to match them flight for flight. Two major airlines are now speeding toward the same narrow runway window, daring each other to pull up.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Restraint invites permanent encroachment',
        objectionBody:
          "Kant says not to use passengers and runway slots as bargaining chips, but airlines have never rewarded unilateral surrender. Once Atlantic Meridian learns Sovereign will not fight for morning slots, your restraint simply funds its growth.",
        sharpQuestion:
          'How long can an airline practise restraint while its best routes are carved away piece by piece?',
      },
      'greatest-shared-good': {
        challenger: 'aristotle',
        objectionHeading: 'Tidy maths can cover a loss of nerve',
        objectionBody:
          "Mill's view favours stepping back because avoiding a clash protects ticket profits and punctuality, but leadership is about more than dodging friction. An airline that moves aside every time it is challenged soon loses control of its own hub.",
        sharpQuestion:
          'Are you really choosing the public good, or giving timidity a nicer name?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Weak airlines cannot protect their staff',
        objectionBody:
          "Rawls points to ground crews, cabin staff, and flyers hit by delays, but an airline that gives up its flagship business profits faces ugly job cuts later. Protecting staff tomorrow sometimes means defending profitable routes today.",
        sharpQuestion:
          'Which hurts more: short-term delays now, or losing the routes that pay thousands of wages?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Calculated brinkmanship still gambles with public order',
        objectionBody:
          "Prudence claims you can dial up pressure without causing chaos, but packed airports leave almost no room for bluffs. Once two schedules lock onto the same morning slots, delays ripple far beyond the boardrooms that approved them.",
        sharpQuestion:
          'When does careful deterrence turn into reckless gambling with a national airport?',
      },
      'relational-harmony': {
        challenger: 'mill',
        objectionHeading: 'Orderly skies should not choke competition',
        objectionBody:
          "Confucius values smooth coexistence between peers, but travellers benefit when newcomers challenge an airline's grip on a hub. Keeping life calm between two big carriers can keep business fares artificially high.",
        sharpQuestion:
          'Does keeping the peace help travellers, or just cushion high ticket prices?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Trophy flight times do not equal real strength',
        objectionBody:
          "Hannah Arendt urges leaders to guard their institution's standing, but airlines have gone bust for decades defending prestige slots out of pure pride. Zhuangzi would ask why two giants are fighting over one hour of the morning when the sky is wide open.",
        sharpQuestion:
          'Are you defending a vital pillar of the airline, or mistaking corporate vanity for duty?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You saw the scheduling talks through without ditching the standard you set before the first slot filing. In aviation, where jet orders last twenty years, steady judgement under pressure is rarer than new planes.",
      revisedPrinciple:
        "Once Atlantic Meridian's filings turned from rumour into real gate requests, you adjusted your plan to match the tarmac. Aristotle knew practical wisdom responds to real facts, though time will tell if your pivot saved the hub or showed rivals they can push you around.",
      mandateLost:
        "The Growth Board pulled your backing before the winter timetable settled, unwilling to stomach either lost share or bruised profits. The morning rush will still push back tomorrow, under a new planning chief.",
    },
    handCrafted: true,
  },

  'corp-esg-guidance': {
    scenarioId: 'corp-esg-guidance',
    motif: 'audit-prism',
    kicker: 'Corporate Strategy | Dispatch VI',
    subtitle: 'A costly truth outlasts a glossy brochure once factory inspectors arrive.',
    leadPhilosophers: ['kant', 'aristotle'],
    openingEssay: [
      "In European consumer goods, green pledges are cheap to print and expensive to prove. At Harrogate Consumer Group, investor votes and tougher supply-chain laws all point to one awkward fact: second-tier packaging and ingredient factories sit far from head office, where real inspections cost serious money and reliably turn up ugly problems.",
      "Your rival, Nordic Retail Brands, faces the exact same squeeze between tight profits and vocal investors. Paying independent inspectors and tying results to executive pay hurts earnings right away and invites bad headlines when a supplier fails. Publishing vague goals or showing off clean flagship plants protects short-term profit, but leaves you exposed the moment a hidden abuse breaks.",
      "Immanuel Kant and Aristotle sharpen the choice between real proof and cheap talk. Kant treats honesty as non-negotiable: selective reporting that misleads shoppers and investors uses their trust as a prop for quarterly profits. Aristotle adds habit: you build ethical character by doing the right thing when it costs you, never by printing slicker reports.",
    ],
    positionEssays: {
      'costly-signal': {
        heading: 'Commission Third-Party Factory Audits',
        argument:
          "Paying for independent checks on second-tier factories and tying them to boss pay turns green claims into real proof. In Kant's view, it treats investors, workers, and shoppers as adults who deserve the plain truth.",
        moralCost:
          "Thorough checks squeeze quarterly profits and risk uncovering supplier abuses before fixes are ready, spooking your Earnings Committee.",
        philosopherVoice: 'kant',
      },
      'cheap-talk': {
        heading: 'Issue Non-Binding Transition Guidance',
        argument:
          "Publishing broad multi-year goals signals good intent while buying time to clean up overseas suppliers without shocking profits. It aims for an Aristotelian middle path between total silence and sudden financial pain.",
        moralCost:
          "Unchecked promises invite fair cynicism from investors and leave Harrogate exposed if a regulator or reporter visits the actual factory floor.",
        philosopherVoice: 'aristotle',
      },
      'bluff-conceal': {
        heading: 'Promote Selective Flagship Metrics',
        argument:
          "Showing off your cleanest sites while skipping troubled suppliers protects the brand and hits profit targets in a fierce retail market. When rival reporting is patchy, exposing your own flaws alone can look naive.",
        moralCost:
          "Hiding known factory abuses crosses from caution into active deceit, risking heavy fines and a lasting collapse in trust.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Nordic Retail Brands has moved hard toward real proof, hiring independent European auditors to inspect its second-tier packaging suppliers and publishing fix dates alongside annual results. Investor groups are already calling it the new benchmark.\n\nThat move raises the bar in every supermarket aisle. What looked like an optional cost six months ago is fast becoming the minimum price of trust, leaving little cover for vague pledges.",
      mixedResponse:
        "Nordic Retail Brands has launched a bold green charter full of warm targets, but the small print excludes second-tier suppliers from independent visits. Audit partners confirm actual factory checks remain rare.\n\nHarrogate faces a classic trap: pay real money for genuine checks while a rival grabs similar headlines for free, or copy its careful wording and hope nobody looks too closely.",
      defectiveResponse:
        "Nordic Retail Brands has rolled out a glossy green campaign built almost entirely around two showcase European plants, saying nothing about its overseas packaging suppliers despite persistent labour and pollution rumours.\n\nYour Earnings Committee immediately points to Nordic's healthy profits as proof that deep audits are a luxury. Still, a shiny campaign built on ignored factories is one good news story away from blowing up.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'machiavelli',
        objectionHeading: 'Public confession rarely gets thanked by markets',
        objectionBody:
          "Kant demands full honesty no matter the fallout, but publishing raw factory failures before rivals face the same spotlight invites an instant share-price drop. A boss who wrecks profits for total openness may get fired before fixing a single factory.",
        sharpQuestion:
          'If total honesty gets you replaced by a cost-cutter, have you actually helped factory workers?',
      },
      'greatest-shared-good': {
        challenger: 'kant',
        objectionHeading: 'Calm markets do not excuse spin',
        objectionBody:
          "Defending selective reporting because it keeps investors calm treats truth as optional. Even if shoppers stay happy for another year, a system built on curated half-truths rots the trust needed for real reform.",
        sharpQuestion:
          'Would you accept that same selective honesty from a supplier certifying the safety of your own ingredients?',
      },
      'protect-the-vulnerable': {
        challenger: 'aristotle',
        objectionHeading: 'Sudden audits can push fragile suppliers over the edge',
        objectionBody:
          "Rawls rightly puts distant factory workers first, but harsh inspections often push Western buyers to dump struggling suppliers overnight instead of helping fix them. Policing without patient support can hurt the exact workers it aims to shield.",
        sharpQuestion:
          'Do your checks truly improve factory life, or just push troubled sites off Harrogate\'s books?',
      },
      'practical-prudence': {
        challenger: 'arendt',
        objectionHeading: 'Going slow looks identical to stalling',
        objectionBody:
          "Non-binding goals sound sensible in an earnings meeting, but across decades of business history, gentle roadmaps have routinely replaced real action. Hannah Arendt warns that institutional decay thrives on polite delay.",
        sharpQuestion:
          'How can outsiders tell your patient plan apart from a rival\'s stalling tactic?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Friendly talks still need real facts',
        objectionBody:
          "Confucius prefers constructive talks with suppliers over harsh public audits, but without independent checks, warm encouragement slides into wishful thinking. Real progress depends on facts outsiders can verify.",
        sharpQuestion:
          'If no independent eyes ever visit the factory floor, how do you know harmony is not just silence?',
      },
      'institutional-responsibility': {
        challenger: 'mill',
        objectionHeading: 'Audit theatre burns cash better spent on fixes',
        objectionBody:
          "Chasing perfect paperwork across every supplier satisfies checklists, but pricey external audits often enrich consultants far more than they help workers. John Stuart Mill would ask whether the cash spent proving virtue actually improves lives.",
        sharpQuestion:
          'Are you funding real factory upgrades, or buying an expensive badge of innocence?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You stuck to your verification standard through the whole cycle, refusing to let profit nerves dictate what Harrogate was willing to see and publish. When greenwashing keeps falling apart in public, real proof works because nobody can fake it on the cheap.",
      revisedPrinciple:
        "Caught between full openness and quarterly profit pressure, you scaled back your reporting stance before the investor vote closed. Tactical steps happen in messy markets, though Harrogate now has to prove this is a short bridge to proper checks and not a permanent retreat.",
      mandateLost:
        "The Earnings Committee pulled its backing before your audit plan could settle, deciding the upfront bill outran board patience. You leave knowing the second-tier factories have not vanished just because the board got tired of inspecting them.",
    },
    handCrafted: true,
  },

  'corp-spectrum-auction': {
    scenarioId: 'corp-spectrum-auction',
    motif: 'spectrum-arch',
    kicker: 'Corporate Strategy | Dispatch VII',
    subtitle: 'In a sealed auction for national airwaves, the worst trap is winning at the wrong price.',
    leadPhilosophers: ['zhuangzi', 'mill'],
    openingEssay: [
      "Few business choices pack ten years of risk into one sealed envelope like a national airwaves auction. At Britel Wireless, engineers and bankers have spent months pricing 6G mobile bands, business networks, and rural coverage rules. Across town, Meridian Telecom Group, backed by aggressive private-equity money, is sealing its own bid for the same scarce airwaves.",
      "Telecom history is full of auction winners who popped champagne on Friday and spent the next decade choking on loan terms, delaying mast upgrades and hiking mobile bills to pay licence debt. Capping your bid protects your finances and funds real network building, but risks losing prime airwaves to a rival. A massive knockout bid shuts Meridian out, but risks the classic winner's curse if both firms overpay.",
      "Zhuangzi and John Stuart Mill offer a sharp contrast for the bidding room. Zhuangzi warns against the frantic urge to grab every prize at any cost: knowing when to step back keeps you free, while obsession turns victory into a cage. Mill focuses on the millions of people relying on the network: an auction only serves the public if the winner still has the cash to build fast, affordable coverage.",
    ],
    positionEssays: {
      'disciplined-bid': {
        heading: 'Submit Return-Capped Valuation Bid',
        argument:
          "Capping your sealed bid at what the numbers genuinely support puts Zhuangzi's restraint into action, refusing to let rivalry turn a useful asset into a debt trap. Walking away from overpriced airwaves saves cash for masts, fibre, and good service.",
        moralCost:
          "Strict price discipline risks losing prime airwaves to Meridian and sparking angry pushback from growth-hungry shareholders.",
        philosopherVoice: 'zhuangzi',
      },
      'market-bid': {
        heading: 'Bid Near Consensus Clearing Range',
        argument:
          "Pricing your bid around analyst estimates aims for a fair national split that protects Britel's coverage without reckless debt. On Mill's view, steady market pricing gives taxpayers fair value while keeping network rollout affordable.",
        moralCost:
          "Following market estimates offers zero defence against an irrational rival blitz and still squeezes returns if 6G demand grows slowly.",
        philosopherVoice: 'mill',
      },
      'overbid-blitz': {
        heading: 'Submit Pre-Emptive Knockout Bid',
        argument:
          "Bidding well above modelled returns aims to lock Meridian out of prime 6G airwaves and secure long-term network dominance. In telecoms, owning scarce physical airwaves can look like the only real edge.",
        moralCost:
          "Overpaying on heavy debt risks gutting rural build-out budgets, pushing up mobile bills, and trapping both firms in a painful winner's curse.",
        philosopherVoice: 'machiavelli',
      },
    },
    escalationProse: {
      cooperativeResponse:
        "Bankers and radio-kit suppliers report reassuring restraint from Meridian Telecom Group. Instead of maxing out its loans for a headline sweep, Meridian seems to be pricing its bids close to real cash flows.\n\nRestraint from a private-equity-backed rival opens room for a sensible split, though it also sparks a sly temptation inside your own boardroom: if Meridian is bidding low, nudging your number up slightly might sweep the prime blocks on the cheap.",
      mixedResponse:
        "Word from Meridian's bankers is evenly balanced. Advisers say Meridian has lined up loans for standard market prices, but balked at the extra debt needed for an all-out knockout blitz.\n\nBritel Wireless sits at the classic auction crossroads: close enough to sane pricing to bid sensibly, and close enough to competitive nerves that one misread costs either prime airwaves or a decade of spare cash.",
      defectiveResponse:
        "Bank checks confirm Meridian Telecom Group has built an aggressive war chest, ready to bid far past sensible returns to lock up prime 6G licences. Its private-equity backers look set on buying scale first and worrying about debt later.\n\nInside Britel, growth shareholders are leaning on you not to get boxed out. Your sealed envelope now tests whether you fear losing the auction more than winning it on ruinous terms.",
    },
    socraticObjections: {
      'duty-before-outcome': {
        challenger: 'mill',
        objectionHeading: 'A strict formula can miss the public cost of losing',
        objectionBody:
          "Treating your internal price cap as untouchable sounds disciplined, but if an over-leveraged rival sweeps the prime airwaves, mobile users may end up with a flakier national network. Loyalty to your spreadsheet does not automatically protect the public.",
        sharpQuestion:
          'If refusing to bend a spreadsheet hands national 6G airwaves to a debt-heavy rival, who actually wins?',
      },
      'greatest-shared-good': {
        challenger: 'zhuangzi',
        objectionHeading: 'Grand public plans collapse fast under licence debt',
        objectionBody:
          "Bidding high to build a flagship national network sounds great in briefings, but telecom history shows how fast public promises vanish once loan terms bite. Forcing the grandest win often destroys the cash needed to deliver it.",
        sharpQuestion:
          'Can a network crushed by licence debt really deliver the public value your slides promise?',
      },
      'protect-the-vulnerable': {
        challenger: 'machiavelli',
        objectionHeading: 'Rural coverage needs airwaves, not just caution',
        objectionBody:
          "Rawls asks you to guard rural towns and lower-income users from high bills and dead zones, but an operator that walks away from prime airwaves loses the reach to serve them well. Financial caution alone cannot carry a signal to remote villages.",
        sharpQuestion:
          'How will Britel protect rural communities if it gives up the exact airwaves needed to connect them?',
      },
      'practical-prudence': {
        challenger: 'kant',
        objectionHeading: 'Following the crowd is not independent judgement',
        objectionBody:
          "Bidding near analyst estimates feels safe, but in hot auctions market guesses often reflect shared hype more than real value. Borrowing the crowd's price just spreads the blame when the maths breaks.",
        sharpQuestion:
          'Are you showing real judgement, or hiding behind analyst guesses so nobody can blame your bid alone?',
      },
      'relational-harmony': {
        challenger: 'sen',
        objectionHeading: 'Cosy restraint between bidders shortchanges taxpayers',
        objectionBody:
          "Confucius prizes balanced coexistence between big operators, but a public auction exists to get fair value for a scarce national resource. Overly tidy restraint between two incumbents risks shortchanging the public purse.",
        sharpQuestion:
          'Where does disciplined pricing end and cosy comfort at the taxpayer\'s expense begin?',
      },
      'institutional-responsibility': {
        challenger: 'zhuangzi',
        objectionHeading: 'Owning every block can turn a steward into a prisoner',
        objectionBody:
          "Hannah Arendt reminds leaders that national telecoms carry civic duty beyond investor returns, but pride can strangle stewardship. Zhuangzi notes that the tallest timber tree is cut down first; winning every block at a punishing price can trap Britel for a generation.",
        sharpQuestion:
          'Does good stewardship mean owning the most airwaves, or keeping the strength to build well with what you hold?',
      },
    },
    closingReflections: {
      heldPrinciple:
        "You sealed Britel's final envelope without dropping the price discipline or public lens you stated before the auction opened. Where adrenaline usually overrides arithmetic, sticking to a clear standard is rare, and ten years of mast maps will deliver the real verdict.",
      revisedPrinciple:
        "Reading the heat from Meridian's bankers, you shifted your bid before the auction closed. Adjusting in a live tender reflects the real squeeze between avoiding the winner's curse and keeping scale, and you will be judged on whether Britel can build the network without hiking bills.",
      mandateLost:
        "Growth shareholders pulled their backing before your auction strategy could play out across the build cycle. Telecom bosses live between equity markets that punish under-bidding today and lenders that punish over-bidding tomorrow.",
    },
    handCrafted: true,
  },
};

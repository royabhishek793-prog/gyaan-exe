import type {
  ConceptFlashcard,
  MythFactItem,
  Quiz,
  TimelineEvent,
} from '../types/editorial';

export const QUIZZES: Quiz[] = [
  {
    id: 'identify-cognitive-bias',
    title: 'Identify the Cognitive Bias',
    department: 'mind',
    difficulty: 'Accessible',
    description:
      'Five everyday Indian and global scenarios. Spot the exact mental shortcut hijacking the decision.',
    questions: [
      {
        id: 'cb-1',
        prompt:
          'Rohan spends ₹8,000 on a weekend music festival pass, catches a bad cold on Saturday morning, and still forces himself to stand in the rain because "otherwise my money is wasted."',
        options: [
          'Confirmation Bias',
          'Sunk Cost Fallacy',
          'Availability Heuristic',
          'Dunning-Kruger Effect',
        ],
        correctIndex: 1,
        explanation:
          'The Sunk Cost Fallacy pushes us to keep investing time or discomfort to justify money already spent and unrecoverable. Rational choice looks only at future costs and benefits.',
        conceptTag: 'Sunk Cost Fallacy',
      },
      {
        id: 'cb-2',
        prompt:
          'After watching two viral news clips about airplane turbulence in one week, Meera decides to cancel her flight and take a 16-hour overnight highway bus instead, believing roads are safer.',
        options: [
          'Availability Heuristic',
          'Halo Effect',
          'Fundamental Attribution Error',
          'Anchoring Bias',
        ],
        correctIndex: 0,
        explanation:
          'The Availability Heuristic makes vivid, memorable events feel far more probable than dry statistics show. Statistically, commercial aviation is vastly safer per kilometre than highway travel.',
        conceptTag: 'Availability Heuristic',
      },
      {
        id: 'cb-3',
        prompt:
          'When Vikram arrives 15 minutes late to a meeting, he blames traffic and a delayed metro. When his colleague arrives 15 minutes late the next day, Vikram assumes his colleague is undisciplined.',
        options: [
          'Survivorship Bias',
          'Spotlight Effect',
          'Fundamental Attribution Error',
          'Framing Effect',
        ],
        correctIndex: 2,
        explanation:
          'The Fundamental Attribution Error (and Actor-Observer Bias) leads us to explain our own mistakes through external circumstances while blaming others’ mistakes on their character.',
        conceptTag: 'Fundamental Attribution Error',
      },
      {
        id: 'cb-4',
        prompt:
          'A furniture store prints "₹48,000" crossed out next to "₹24,999" on a sofa. Even though the sofa was never worth ₹48,000, the shopper feels they just won a bargain.',
        options: [
          'Anchoring Bias',
          'Status Quo Bias',
          'Hindsight Bias',
          'Bandwagon Effect',
        ],
        correctIndex: 0,
        explanation:
          'Anchoring Bias causes the very first number we see to warp every subsequent judgment of fair value—even when the initial anchor is arbitrary.',
        conceptTag: 'Anchoring Bias',
      },
      {
        id: 'cb-5',
        prompt:
          'During an online debate, Ananya reads a long balanced study on urban transit, remembers only the single paragraph supporting her opinion, and dismisses the other 20 pages as flawed.',
        options: [
          'Zeigarnik Effect',
          'Confirmation Bias',
          'Optimism Bias',
          'Gambler’s Fallacy',
        ],
        correctIndex: 1,
        explanation:
          'Confirmation Bias filters attention and memory toward evidence that validates our prior convictions while raising an impossibly high bar for contradicting facts.',
        conceptTag: 'Confirmation Bias',
      },
    ],
  },
  {
    id: 'indian-constitution-quiz',
    title: 'Indian Constitution Quiz',
    department: 'politics',
    difficulty: 'Thoughtful',
    description:
      'Beyond textbook mugging: test how well you grasp the architecture, cases, and democratic safeguards of India’s charter.',
    questions: [
      {
        id: 'ic-1',
        prompt:
          'Which landmark 1973 Supreme Court judgment established that Parliament cannot amend the "Basic Structure" of the Indian Constitution?',
        options: [
          'Maneka Gandhi v. Union of India',
          'Kesavananda Bharati v. State of Kerala',
          'Golaknath v. State of Punjab',
          'Minerva Mills v. Union of India',
        ],
        correctIndex: 1,
        explanation:
          'In Kesavananda Bharati (1973), a 13-judge bench ruled 7–6 that while Parliament has wide amending power under Article 368, it cannot alter or destroy the Constitution’s Basic Structure.',
        conceptTag: 'Basic Structure',
      },
      {
        id: 'ic-2',
        prompt:
          'Under the Seventh Schedule of the Constitution, "Education" currently sits on which legislative list?',
        options: [
          'Union List',
          'State List',
          'Concurrent List',
          'Residuary Powers of the President',
        ],
        correctIndex: 2,
        explanation:
          'Originally on the State List, Education was moved to the Concurrent List by the 42nd Amendment (1976), allowing both Parliament and State Legislatures to pass education laws.',
        conceptTag: 'Seventh Schedule',
      },
      {
        id: 'ic-3',
        prompt:
          'Which Article did Dr. B. R. Ambedkar call "the very soul of the Constitution and the very heart of it"?',
        options: [
          'Article 14 (Equality before Law)',
          'Article 19 (Freedom of Speech)',
          'Article 32 (Right to Constitutional Remedies)',
          'Article 356 (President’s Rule)',
        ],
        correctIndex: 2,
        explanation:
          'Article 32 empowers citizens to directly approach the Supreme Court to enforce their Fundamental Rights—because rights without enforceable remedies are empty promises.',
        conceptTag: 'Article 32',
      },
      {
        id: 'ic-4',
        prompt:
          'Which unanimous nine-judge Supreme Court verdict in 2017 affirmed the Right to Privacy as an intrinsic part of Article 21?',
        options: [
          'Justice K. S. Puttaswamy v. Union of India',
          'S. R. Bommai v. Union of India',
          'Shreya Singhal v. Union of India',
          'Navtej Singh Johar v. Union of India',
        ],
        correctIndex: 0,
        explanation:
          'In Puttaswamy (2017), all nine judges held that privacy is a Fundamental Right flowing from Article 21 (life and personal liberty), overturning earlier narrow rulings.',
        conceptTag: 'Article 21 & Privacy',
      },
    ],
  },
  {
    id: 'political-philosophy-quiz',
    title: 'Political Philosophy Quiz',
    department: 'politics',
    difficulty: 'Sharp',
    description:
      'From John Rawls’s Veil of Ignorance to Ambedkar’s constitutional morality—match the thinker to the idea.',
    questions: [
      {
        id: 'pp-1',
        prompt:
          'John Rawls asked us to design a fair society without knowing our own future caste, wealth, gender, or talent. What is this thought experiment called?',
        options: [
          'The Social Contract',
          'The Veil of Ignorance',
          'The General Will',
          'The Harm Principle',
        ],
        correctIndex: 1,
        explanation:
          'Behind Rawls’s "Veil of Ignorance" (A Theory of Justice, 1971), rational designers protect the most vulnerable because they might wake up in that position themselves.',
        conceptTag: 'Rawlsian Justice',
      },
      {
        id: 'pp-2',
        prompt:
          'According to John Stuart Mill’s "Harm Principle," when is the state justified in restricting an adult’s liberty?',
        options: [
          'Whenever the majority dislikes the opinion',
          'Only to prevent harm to others',
          'Whenever it violates ancient custom',
          'Whenever it slows economic growth',
        ],
        correctIndex: 1,
        explanation:
          'In On Liberty (1859), Mill argued that society may exercise power over an individual against their will only to prevent harm to other people.',
        conceptTag: 'Harm Principle',
      },
      {
        id: 'pp-3',
        prompt:
          'Which thinker distinguished between "Negative Liberty" (freedom from interference) and "Positive Liberty" (capacity to realise one’s potential)?',
        options: ['Thomas Hobbes', 'Isaiah Berlin', 'Niccolò Machiavelli', 'Karl Popper'],
        correctIndex: 1,
        explanation:
          'Isaiah Berlin’s 1958 lecture "Two Concepts of Liberty" remains a cornerstone of modern political theory.',
        conceptTag: 'Two Concepts of Liberty',
      },
      {
        id: 'pp-4',
        prompt:
          'What did philosopher Karl Popper mean by the "Paradox of Tolerance"?',
        options: [
          'Tolerant societies never have laws',
          'Unlimited tolerance of active intolerance can destroy tolerance itself',
          'Tolerance always produces consensus',
          'Intolerance disappears automatically with wealth',
        ],
        correctIndex: 1,
        explanation:
          'In The Open Society and Its Enemies (1945), Popper argued that a free society must protect open debate—but retains the right to defend itself against movements that use force to abolish open debate.',
        conceptTag: 'Paradox of Tolerance',
      },
    ],
  },
  {
    id: 'guess-the-concept',
    title: 'Guess the Concept',
    department: 'curiosity',
    difficulty: 'Accessible',
    description:
      'We describe a real-world phenomenon; you name the economics, sociology, or systems concept behind it.',
    questions: [
      {
        id: 'gc-1',
        prompt:
          'A software manager measures programmers solely by "lines of code written per day." Soon, engineers write bloated, fragile code just to hit the metric.',
        options: ['Goodhart’s Law', 'Moore’s Law', 'Pareto Principle', 'Occam’s Razor'],
        correctIndex: 0,
        explanation:
          'Goodhart’s Law states: "When a measure becomes a target, it ceases to be a good measure."',
        conceptTag: 'Goodhart’s Law',
      },
      {
        id: 'gc-2',
        prompt:
          'During World War II, engineers wanted to add extra armour to areas of returning bombers with the most bullet holes—until statistician Abraham Wald pointed out they should armour the undamaged spots instead.',
        options: ['Selection Bias', 'Survivorship Bias', 'Regression to the Mean', 'Placebo Effect'],
        correctIndex: 1,
        explanation:
          'Survivorship Bias occurs when we only inspect the items that survived a filter—ignoring the planes that were hit in the engines and never made it back.',
        conceptTag: 'Survivorship Bias',
      },
      {
        id: 'gc-3',
        prompt:
          'Widening an urban highway from 4 lanes to 8 lanes relieves traffic for six months, after which commuters shift from trains back to cars and congestion returns to the exact same level.',
        options: ['Induced Demand', 'Comparative Advantage', 'Moral Hazard', 'Gresham’s Law'],
        correctIndex: 0,
        explanation:
          'Induced Demand (Braess / Downs-Thomson dynamics in transport economics) shows that adding road supply lowers short-term travel cost and pulls new cars onto the road until equilibrium congestion returns.',
        conceptTag: 'Induced Demand',
      },
    ],
  },
];

export const MYTH_VS_FACT: MythFactItem[] = [
  {
    id: 'mf-1',
    statement: 'Hindi is the constitutionally designated "National Language" of India.',
    isFact: false,
    department: 'politics',
    verdictLabel: 'MYTH',
    explanation:
      'The Constitution of India does not designate any single "National Language." Article 343 names Hindi in Devanagari script as the Official Language of the Union alongside English for official purposes, and the Eighth Schedule recognises 22 scheduled languages.',
    source: 'Constitution of India, Article 343 & Eighth Schedule; Gujarat High Court observation (2010).',
  },
  {
    id: 'mf-2',
    statement: 'Humans only use about 10% of their brains at any given time.',
    isFact: false,
    department: 'mind',
    verdictLabel: 'MYTH',
    explanation:
      'Functional MRI scans show that virtually every region of the human brain has a known function and stays active across a normal day—even during sleep. Evolution would never keep an organ consuming ~20% of resting body energy if 90% sat idle.',
    source: 'Barry Beyerstein (1999), "Whence Cometh the Myth that We Only Use 10% of our Brains?", Mind Myths.',
  },
  {
    id: 'mf-3',
    statement: 'The original copies of India’s Constitution were handwritten by calligraphers rather than printed.',
    isFact: true,
    department: 'society',
    verdictLabel: 'FACT',
    explanation:
      'Both the original English copy (calligraphed by Prem Behari Narain Raizada) and Hindi copy (by Vasant Krishan Vaidya) were handwritten on parchment and illustrated by Nandalal Bose and artists from Shantiniketan, and are preserved in helium-filled cases in Parliament Library.',
    source: 'Parliament of India Museum & Library Archives.',
  },
  {
    id: 'mf-4',
    statement: 'Adding more lanes to a congested city expressway usually eliminates traffic jams permanently.',
    isFact: false,
    department: 'curiosity',
    verdictLabel: 'MYTH',
    explanation:
      'Decades of urban transport data (Duranton & Turner, 2011) show "induced demand": extra road capacity attracts new car trips and shifts riders off public transit, restoring congestion within a few years.',
    source: 'Duranton, G., & Turner, M. A. (2011), "The Fundamental Law of Road Congestion", American Economic Review.',
  },
  {
    id: 'mf-5',
    statement: 'In India’s GST Council, the states collectively hold two-thirds of the voting weight while the Centre holds one-third.',
    isFact: true,
    department: 'politics',
    verdictLabel: 'FACT',
    explanation:
      'Under Article 279A(9), every GST Council decision requires a three-fourths majority of weighted votes, where the Central Government holds 1/3 weight and all State Governments combined hold 2/3—requiring genuine Centre-State consensus.',
    source: 'Constitution of India, Article 279A (101st Constitutional Amendment Act, 2016).',
  },
  {
    id: 'mf-6',
    statement: 'Remembering an embarrassing moment from years ago means everyone else in that room remembers it too.',
    isFact: false,
    department: 'mind',
    verdictLabel: 'MYTH',
    explanation:
      'The Spotlight Effect demonstrates that other people are far too busy worrying about their own impression to catalogue your minor social slips.',
    source: 'Gilovich, Medvec & Savitsky (2000), Journal of Personality and Social Psychology.',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1',
    year: '1946',
    era: 'Constitutional India',
    title: 'First Sitting of the Constituent Assembly',
    summary: '207 members convene in New Delhi’s Constitution Hall to draft independent India’s governing charter.',
    whyItMattersToday: 'Established deliberation, committee scrutiny, and consensus as India’s democratic baseline.',
    relatedSlug: 'understanding-the-indian-constitution',
  },
  {
    id: 'tl-2',
    year: '1950',
    era: 'Constitutional India',
    title: 'Republic of India & Universal Adult Franchise',
    summary: 'The Constitution comes into force on January 26, granting every adult citizen equal voting rights immediately.',
    whyItMattersToday: 'Created the world’s largest electorate decades before many Western democracies achieved full racial or gender suffrage.',
    relatedSlug: 'understanding-the-indian-constitution',
  },
  {
    id: 'tl-3',
    year: '1973',
    era: 'Constitutional India',
    title: 'Kesavananda Bharati & The Basic Structure Doctrine',
    summary: 'A 13-judge Supreme Court bench rules that Parliament cannot amend away the Constitution’s core democratic architecture.',
    whyItMattersToday: 'Remains the ultimate legal guardrail protecting judicial independence, federalism, and elections.',
    relatedSlug: 'understanding-the-indian-constitution',
  },
  {
    id: 'tl-4',
    year: '1994',
    era: 'Constitutional India',
    title: 'S. R. Bommai Reinforces Federalism',
    summary: 'The Supreme Court makes the floor of the State Assembly—not a Governor’s subjective opinion—the test of a state government’s majority.',
    whyItMattersToday: 'Sharply curtailed arbitrary dismissals of elected state governments under Article 356.',
    relatedSlug: 'why-do-indian-states-sometimes-disagree-with-the-centre',
  },
  {
    id: 'tl-5',
    year: '1947',
    era: 'Cold War & Global Order',
    title: 'Truman Doctrine & Bipolar Superpower Order',
    summary: 'Post-WWII alliance fractures harden into a 45-year geopolitical and ideological rivalry between the US and USSR.',
    whyItMattersToday: 'Shaped NATO, nuclear deterrence treaties, and regional defence alignments still active today.',
    relatedSlug: 'how-did-the-cold-war-shape-todays-world',
  },
  {
    id: 'tl-6',
    year: '1961',
    era: 'Cold War & Global Order',
    title: 'Non-Aligned Movement Summit in Belgrade',
    summary: 'India, Yugoslavia, Egypt, Indonesia, and Ghana articulate a third path outside superpower military blocs.',
    whyItMattersToday: 'Direct ancestor of India’s contemporary multi-alignment foreign policy.',
    relatedSlug: 'how-did-the-cold-war-shape-todays-world',
  },
  {
    id: 'tl-7',
    year: '1989',
    era: 'Cold War & Global Order',
    title: 'Fall of the Berlin Wall & Start of India’s Coalition Era',
    summary: 'In the same year Europe’s ideological wall fell, India entered 25 consecutive years of coalition governments in New Delhi.',
    whyItMattersToday: 'Marked both the globalisation wave of the 1990s and the rise of powerful Indian regional parties.',
    relatedSlug: 'why-do-political-parties-form-alliances-with-their-rivals',
  },
  {
    id: 'tl-8',
    year: '1991',
    era: 'Cold War & Global Order',
    title: 'Dissolution of the USSR & Indian Economic Liberalisation',
    summary: 'Facing a balance-of-payments crisis alongside the Soviet collapse, India opens its markets and dismantles the Licence Raj.',
    whyItMattersToday: 'Triggered India’s global IT boom, urban middle-class expansion, and surging returns on English fluency.',
    relatedSlug: 'why-is-english-associated-with-social-status-in-india',
  },
  {
    id: 'tl-9',
    year: '1950',
    era: 'Internet & AI History',
    title: 'Alan Turing Publishes "Computing Machinery and Intelligence"',
    summary: 'Proposes the Imitation Game (Turing Test) to ground machine intelligence in observable capability.',
    whyItMattersToday: 'Still frames how society argues about whether AI models genuinely understand language.',
    relatedSlug: 'does-artificial-intelligence-actually-understand-us',
  },
  {
    id: 'tl-10',
    year: '1969',
    era: 'Internet & AI History',
    title: 'First ARPANET Packet Sent Between UCLA and Stanford',
    summary: 'A Cold War defence research network transmits the letters "LO" before crashing—birthing the modern internet.',
    whyItMattersToday: 'Packet-switched networking underpins every meme, UPI payment, and research archive on earth.',
    relatedSlug: 'how-did-the-cold-war-shape-todays-world',
  },
  {
    id: 'tl-11',
    year: '2016',
    era: 'Internet & AI History',
    title: 'Mobile Data Revolution & UPI Launch in India',
    summary: 'Affordable 4G data and instant digital payments bring hundreds of millions of first-time Indian users online.',
    whyItMattersToday: 'Transformed Indian meme culture from elite urban forums into a massive multilingual cultural engine.',
    relatedSlug: 'the-psychology-of-human-behaviour',
  },
  {
    id: 'tl-12',
    year: '2022–26',
    era: 'Internet & AI History',
    title: 'Generative & Reasoning AI Enters Everyday Life',
    summary: 'Frontier multimodal and reasoning models reshape coding, translation, education, and information verification.',
    whyItMattersToday: 'Makes verified human journalism, primary sourcing, and critical literacy indispensable.',
    relatedSlug: 'how-artificial-intelligence-is-changing-society',
  },
];

export const CONCEPT_FLASHCARDS: ConceptFlashcard[] = [
  {
    id: 'fc-1',
    term: 'Overton Window',
    discipline: 'Political Science',
    oneLineHook: 'The narrow range of ideas politicians consider safe to say out loud right now.',
    explanation:
      'Named after policy analyst Joseph Overton, it describes the spectrum of policies the public currently finds acceptable—from "unthinkable" to "policy." Cultural debates, memes, and movements often shift the window long before laws change.',
    indianExample: 'Digital public infrastructure and UPI went from "unrealistic for a cash-heavy economy" in 2014 to everyday consensus within five years.',
    relatedSlug: 'the-evolution-of-political-ideologies',
  },
  {
    id: 'fc-2',
    term: 'Nash Equilibrium',
    discipline: 'Game Theory',
    oneLineHook: 'A stalemate where nobody can do better by changing their move alone.',
    explanation:
      'Formulated by mathematician John Nash, it is a state in a strategic game where every player’s chosen strategy is their best response to everyone else’s—even if the joint outcome is miserable for all.',
    indianExample: 'Two competing coaching centres both spending crores on giant newspaper front-page ads—if one stops alone, it loses visibility; if both advertise, they cancel each other out.',
    relatedSlug: 'understanding-the-prisoners-dilemma',
  },
  {
    id: 'fc-3',
    term: 'Cultural Capital',
    discipline: 'Sociology',
    oneLineHook: 'Invisible social polish that quietly converts into money and prestige.',
    explanation:
      'Pierre Bourdieu’s term for non-monetary assets—accent, etiquette, literary references, alumni networks—that signal belonging to high-status groups and open institutional doors.',
    indianExample: 'Fluency in metropolitan English phrasing acting as an informal gatekeeper in job interviews beyond technical competence.',
    relatedSlug: 'why-is-english-associated-with-social-status-in-india',
  },
  {
    id: 'fc-4',
    term: 'Spotlight Effect',
    discipline: 'Social Psychology',
    oneLineHook: 'The illusion that everyone in the room is staring at your tiny blunder.',
    explanation:
      'Because we sit at the centre of our own experience, we assume others notice our appearance and awkward remarks roughly twice as much as they actually do.',
    indianExample: 'Worrying for a week about mispronouncing one word during a college presentation that nobody else remembers by lunch.',
    relatedSlug: 'why-do-we-remember-embarrassing-moments-for-years',
  },
  {
    id: 'fc-5',
    term: 'Cooperative Federalism',
    discipline: 'Constitutional Law',
    oneLineHook: 'Centre and states sharing governance rather than operating in sealed silos.',
    explanation:
      'A federal model in which national and regional governments collaborate on shared priorities—like taxation, infrastructure, and disaster relief—through joint councils and constitutional bargaining.',
    indianExample: 'The GST Council, where Finance Ministers from all Indian states and the Union negotiate indirect tax rates together.',
    relatedSlug: 'why-do-indian-states-sometimes-disagree-with-the-centre',
  },
  {
    id: 'fc-6',
    term: 'Confirmation Bias',
    discipline: 'Cognitive Psychology',
    oneLineHook: 'Hunting for evidence that agrees with you while interrogating evidence that does not.',
    explanation:
      'A universal cognitive shortcut where we absorb validating stories effortlessly and scrutinise disconfirming evidence with extreme scepticism.',
    indianExample: 'Forwarding a headline that confirms a pet political theory without clicking the article to read the methodology.',
    relatedSlug: 'the-psychology-of-confirmation-bias',
  },
  {
    id: 'fc-7',
    term: 'Minimum Winning Coalition',
    discipline: 'Political Institutions',
    oneLineHook: 'Building a majority just big enough to win, with zero spare partners to pay off.',
    explanation:
      'William Riker’s game-theoretic insight that parliamentary parties avoid oversized alliances because every additional partner shrinks each member’s share of ministries and policy influence.',
    indianExample: 'Post-poll state assembly negotiations where a 5-MLA party suddenly becomes the kingmaker holding crucial cabinet portfolios.',
    relatedSlug: 'why-do-political-parties-form-alliances-with-their-rivals',
  },
  {
    id: 'fc-8',
    term: 'Goodhart’s Law',
    discipline: 'Economics & Systems',
    oneLineHook: 'Turn a useful metric into a strict target, and people will game the metric.',
    explanation:
      'Economist Charles Goodhart observed that statistical proxies break down the moment institutions tie rewards or punishments directly to them.',
    indianExample: 'Teaching strictly to memorised board-exam marking schemes instead of genuine conceptual understanding.',
    relatedSlug: 'how-artificial-intelligence-is-changing-society',
  },
];

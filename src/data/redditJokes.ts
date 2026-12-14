export type RedditJokeCategory =
  | 'science-math'
  | 'economics-politics'
  | 'mind-philosophy'
  | 'wordplay-classics';

export interface RedditJoke {
  id: string;
  setup: string;
  punchline: string;
  category: RedditJokeCategory;
  subreddit: 'r/Jokes';
  redditUrl: string;
  editorialNote: string;
  relatedArticleSlug?: string;
  isLive?: boolean;
}

export const REDDIT_JOKES_SUBREDDIT_URL = 'https://www.reddit.com/r/Jokes/';

export const REDDIT_JOKE_CATEGORIES: Array<{
  id: 'all' | RedditJokeCategory;
  label: string;
  accentHex: string;
}> = [
  { id: 'all', label: 'All r/Jokes', accentHex: '#FF8A00' },
  { id: 'science-math', label: 'Science & Math', accentHex: '#00D6F0' },
  { id: 'economics-politics', label: 'Economics & Politics', accentHex: '#FF8A00' },
  { id: 'mind-philosophy', label: 'Mind & Philosophy', accentHex: '#C69CE3' },
  { id: 'wordplay-classics', label: 'Classic Wordplay', accentHex: '#C6F963' },
];

export const CURATED_REDDIT_JOKES: RedditJoke[] = [
  {
    id: 'rj-gdp-economists',
    setup:
      'Two economists are walking through a park and spot a pile of mud. The first says, "I’ll pay you ₹1,000 to eat a spoonful." The second agrees and takes the money. Further on, they find another pile; the second economist offers ₹1,000 back for the same dare, and the first takes it. Finally, the first says, "Wait—neither of us is richer, and we both ate mud for nothing."',
    punchline:
      '"Not at all!" replies the second economist proudly. "We just increased GDP by ₹2,000!"',
    category: 'economics-politics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Classic critique of GDP: Gross Domestic Product measures monetary transactions, not whether human well-being actually improved.',
    relatedArticleSlug: 'why-is-government-employment-so-desirable-in-india',
  },
  {
    id: 'rj-newton-pascal',
    setup:
      'Einstein, Newton, and Pascal play hide-and-seek. Einstein counts to ten while Pascal sprints behind a curtain. Newton calmly pulls out chalk, draws a 1-metre by 1-metre square on the floor, and stands right inside it. Einstein turns around and yells, "Found you, Newton!"',
    punchline:
      'Newton smiles calmly: "Nope—you found Pascal. One Newton over a square metre is a Pascal."',
    category: 'science-math',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'SI unit pressure in one punchline: 1 Pascal (Pa) is literally defined as 1 Newton of force per square metre (N/m²).',
  },
  {
    id: 'rj-infinite-mathematicians',
    setup:
      'An infinite number of mathematicians walk into a café. The first orders one cup of filter coffee. The second orders half a cup. The third orders a quarter of a cup. The fourth starts to order an eighth…',
    punchline:
      'Before anyone else can speak, the barista slams two cups on the counter and says, "Honestly, you people need to know your limits."',
    category: 'science-math',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'The geometric series 1 + 1/2 + 1/4 + 1/8 + … converges cleanly to exactly 2—a cornerstone of calculus and Zeno’s paradox.',
    relatedArticleSlug: 'understanding-the-prisoners-dilemma',
  },
  {
    id: 'rj-descartes-bar',
    setup:
      'René Descartes walks into a café after a long lecture. The server asks, "Would you like another cup of espresso, monsieur?"',
    punchline: 'Descartes replies, "I think not"—and instantly vanishes out of existence.',
    category: 'mind-philosophy',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Plays on Descartes’ famous epistemological foundation, "Cogito, ergo sum" ("I think, therefore I am")—and the classic logical fallacy of denying the antecedent.',
    relatedArticleSlug: 'the-psychology-of-human-behaviour',
  },
  {
    id: 'rj-roman-five-drinks',
    setup: 'A Roman historian walks into a tavern, holds up two fingers in a V-shape, and calls out to the bartender:',
    punchline: '"Five lemonades, please."',
    category: 'wordplay-classics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'A reminder of how numeral systems shape communication—before Hindu-Arabic positional notation transformed global mathematics, Roman V meant 5.',
    relatedArticleSlug: 'how-did-the-cold-war-shape-todays-world',
  },
  {
    id: 'rj-photon-hotel',
    setup:
      'A photon checks into a heritage hotel in Jaipur. The concierge asks politely, "Can I help carry your luggage up to the room, sir?"',
    punchline: 'The photon shakes its head: "No thanks, I’m travelling light."',
    category: 'science-math',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Photons are massless quantum packets of electromagnetic energy—which is precisely why light travels at the universal speed limit c.',
  },
  {
    id: 'rj-paranoia-library',
    setup:
      'A nervous reader walks up to the reference desk at a quiet city library and asks in a hushed voice, "Excuse me, do you have any books on paranoia?"',
    punchline: 'The librarian leans in and whispers, "They’re right behind you."',
    category: 'mind-philosophy',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Cognitive psychology calls hyper-vigilant pattern-seeking "hyperactive agency detection"—our brains would rather invent a false threat than miss a real one.',
    relatedArticleSlug: 'the-psychology-of-confirmation-bias',
  },
  {
    id: 'rj-politician-statistician-ai',
    setup:
      'A politician, a statistician, and an AI walk into a policy briefing. The politician glances at the survey chart and declares, "With the right spin, numbers can say anything we want." The statistician sighs, "Numbers never lie—only cherry-picked baselines do."',
    punchline:
      'The AI reads the transcript, blinks twice, and prints: "Have you tried turning the economy off and on again?"',
    category: 'economics-politics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'How graphs, baselines, and confidence intervals get weaponised during election cycles—and why statistical literacy is a civic superpower.',
    relatedArticleSlug: 'why-do-political-parties-form-alliances-with-their-rivals',
  },
  {
    id: 'rj-behaviorist-date',
    setup:
      'A strict behaviourist and a cognitive psychologist go on a wonderful evening walk and share a genuinely magical conversation over cutting chai.',
    punchline:
      'Walking home, the behaviourist mutters to himself: "Well, that clearly worked in practice… now I wonder if it works in theory."',
    category: 'mind-philosophy',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'A classic academic jab at the gap between tidy laboratory models and messy real-world human psychology.',
    relatedArticleSlug: 'why-do-we-remember-embarrassing-moments-for-years',
  },
  {
    id: 'rj-hearing-simpsons',
    setup:
      'A man visits his doctor looking worried: "Doctor, I think I’m losing my hearing." The doctor nods and asks, "Alright, can you describe the symptoms for me?"',
    punchline:
      'The man replies brightly, "Sure! Homer is bald and loves doughnuts, Marge has tall blue hair, and Bart rides a skateboard."',
    category: 'wordplay-classics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Linguists call this a Mondegreen or homophonic mishearing—when the brain forces ambiguous audio into the most familiar cultural schema.',
    relatedArticleSlug: 'why-is-english-associated-with-social-status-in-india',
  },
  {
    id: 'rj-h2o-chemistry',
    setup:
      'A chemistry professor and an eager first-year student walk into a diner. The professor says, "I’ll have a glass of H₂O." Trying to sound equally impressive, the student says, "I’ll have a glass of H₂O, too!"',
    punchline: 'The bartender pauses, pours plain water for both, and mutters, "Nice try—I’m not serving hydrogen peroxide on my shift."',
    category: 'science-math',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'One extra oxygen atom changes drinking water (H₂O) into hydrogen peroxide (H₂O₂)—a classic lesson in why molecular structure matters.',
  },
  {
    id: 'rj-parallel-lines',
    setup: 'Geometry teachers have been sighing over this one for two thousand years: parallel lines have so much in common.',
    punchline: 'It’s genuinely tragic they’ll never meet—unless you switch to non-Euclidean geometry.',
    category: 'wordplay-classics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'In flat Euclidean space parallel lines never cross, yet on curved spheres (like Earth’s longitudes) they meet at both poles—essential for Einstein’s relativity.',
  },
  {
    id: 'rj-uno-dos-tres',
    setup:
      'A stage magician announces to a packed auditorium that he will vanish completely on the count of three. He raises his cape dramatically and counts: "Uno… dos…"',
    punchline: 'POOF! He disappeared without a tres.',
    category: 'wordplay-classics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Bilingual punning ("tres" / "trace") shows how multilingual brains cross-activate sound patterns across languages simultaneously.',
    relatedArticleSlug: 'why-is-english-associated-with-social-status-in-india',
  },
  {
    id: 'rj-flamingo-foot',
    setup:
      'My flatmate kept telling me every single morning to stop impersonating a flamingo in the kitchen.',
    punchline: 'Eventually it got so annoying I finally had to put my foot down.',
    category: 'wordplay-classics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Classic garden-path humour: the brain commits to the idiomatic meaning ("set boundaries") before snapping back to the literal image.',
  },
  {
    id: 'rj-coalition-committee',
    setup:
      'A political science professor asks the class to define a "camel" in terms of parliamentary coalition governance.',
    punchline: 'A horse designed by a five-party coalition committee trying to satisfy every manifesto before a budget vote.',
    category: 'economics-politics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Captures the real trade-off of consensus democracies: multi-party compromises look ungainly on paper, yet they often survive deserts that lone horses cannot.',
    relatedArticleSlug: 'understanding-the-indian-constitution',
  },
  {
    id: 'rj-federalism-centre-state',
    setup:
      'A Union minister and a Chief Minister are arguing on stage over who deserves credit for a brand-new highway. Finally, the moderator asks, "Who actually paid for this road?"',
    punchline:
      'Both point simultaneously at the taxpayer in the front row and reply, "We reached a historic bipartisan consensus: you did."',
    category: 'economics-politics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Fiscal federalism in a nutshell: Centre and states regularly negotiate GST shares and Finance Commission transfers while drawing from the same citizens.',
    relatedArticleSlug: 'why-do-indian-states-sometimes-disagree-with-the-centre',
  },
  {
    id: 'rj-ideologies-compass',
    setup:
      'A political philosopher walks into a coffee shop and asks a socialist, a libertarian, and a pragmatist how to divide one last slice of cake among four people.',
    punchline:
      'The socialist suggests cutting four equal pieces, the libertarian auctions the knife, and the pragmatist quietly eats it while the other two form rival committees.',
    category: 'economics-politics',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Political ideologies are really competing answers to the same foundational question: how should a society trade off fairness, freedom, and order?',
    relatedArticleSlug: 'the-evolution-of-political-ideologies',
  },
  {
    id: 'rj-turing-test-bar',
    setup:
      'A computer scientist tells his friend excitedly, "My new language model just passed the Turing Test!" His friend asks, "Amazing—what convinced the judges it was human?"',
    punchline:
      '"When we asked a tough follow-up question, it confidently guessed the wrong answer and then blamed bad Wi-Fi."',
    category: 'science-math',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Fluency is not understanding: modern LLMs predict statistically plausible continuations, which can sound startlingly human even when hallucinating.',
    relatedArticleSlug: 'does-artificial-intelligence-actually-understand-us',
  },
  {
    id: 'rj-ai-automation-desk',
    setup:
      'A manager announces to the office, "Great news—our new AI assistant will handle 80% of the repetitive emails so you can focus on creative work!" An employee raises a hand and asks what the other 20% will be.',
    punchline:
      '"Editing the AI’s polite apologies for the 80% it sent to the wrong client."',
    category: 'science-math',
    subreddit: 'r/Jokes',
    redditUrl: REDDIT_JOKES_SUBREDDIT_URL,
    editorialNote:
      'Historically, automation rarely deletes an occupation overnight—it shifts humans from routine execution into verification, judgment, and exception-handling.',
    relatedArticleSlug: 'how-artificial-intelligence-is-changing-society',
  },
];

export function getJokeForArticle(
  articleSlug: string,
  jokes: RedditJoke[] = CURATED_REDDIT_JOKES
): RedditJoke {
  const exact = jokes.find((j) => j.relatedArticleSlug === articleSlug);
  if (exact) return exact;
  let hash = 0;
  for (let i = 0; i < articleSlug.length; i += 1) {
    hash = (hash * 31 + articleSlug.charCodeAt(i)) >>> 0;
  }
  return jokes[hash % jokes.length] ?? CURATED_REDDIT_JOKES[0];
}

export function getJokesForDepartment(
  department: string,
  jokes: RedditJoke[] = CURATED_REDDIT_JOKES
): RedditJoke[] {
  const map: Record<string, RedditJokeCategory | 'all'> = {
    all: 'all',
    politics: 'economics-politics',
    mind: 'mind-philosophy',
    curiosity: 'science-math',
    society: 'wordplay-classics',
    culture: 'wordplay-classics',
    meme: 'all',
    play: 'all',
  };
  const category = map[department] ?? 'all';
  if (category === 'all') return jokes;
  const matched = jokes.filter((j) => j.category === category);
  return matched.length > 0 ? matched : jokes;
}

export function filterRedditJokes(
  jokes: RedditJoke[],
  category: 'all' | RedditJokeCategory,
  query: string
): RedditJoke[] {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return jokes.filter((joke) => {
    if (category !== 'all' && joke.category !== category) return false;
    if (terms.length === 0) return true;
    const haystack = `${joke.setup} ${joke.punchline} ${joke.editorialNote}`.toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

export function pickNextRandomJoke(jokes: RedditJoke[], currentId?: string): RedditJoke | undefined {
  if (jokes.length === 0) return undefined;
  if (jokes.length === 1) return jokes[0];
  const pool = currentId ? jokes.filter((j) => j.id !== currentId) : jokes;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? jokes[0];
}

export function parseRedditListingJson(payload: unknown): RedditJoke[] {
  const children = (payload as { data?: { children?: Array<{ data?: Record<string, unknown> }> } })
    ?.data?.children;
  if (!Array.isArray(children)) return [];

  const parsed: RedditJoke[] = [];
  for (const child of children) {
    const d = child?.data;
    if (!d) continue;
    // Strict SFW filter & require clean setup + punchline
    if (d.over_18 === true || d.stickied === true || d.removed_by_category) continue;
    const title = typeof d.title === 'string' ? d.title.trim() : '';
    const selftext = typeof d.selftext === 'string' ? d.selftext.trim() : '';
    const permalink = typeof d.permalink === 'string' ? d.permalink : '';
    const id = typeof d.id === 'string' ? d.id : '';
    if (!id || title.length < 8 || selftext.length < 4 || selftext.length > 420) continue;
    if (selftext.toLowerCase().includes('[removed]') || selftext.toLowerCase().includes('[deleted]')) {
      continue;
    }

    parsed.push({
      id: `live-rj-${id}`,
      setup: title,
      punchline: selftext,
      category: 'wordplay-classics',
      subreddit: 'r/Jokes',
      redditUrl: permalink.startsWith('/r/')
        ? `https://www.reddit.com${permalink}`
        : REDDIT_JOKES_SUBREDDIT_URL,
      editorialNote: 'Fetched live from r/Jokes — clean community favourite.',
      isLive: true,
    });
  }
  return parsed;
}

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  EyeOff,
  Laugh,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  CURATED_REDDIT_JOKES,
  REDDIT_JOKE_CATEGORIES,
  REDDIT_JOKES_SUBREDDIT_URL,
  filterRedditJokes,
  pickNextRandomJoke,
  type RedditJoke,
  type RedditJokeCategory,
} from '../data/redditJokes';
import { GraphicPatternBand } from './GraphicAccents';

interface RedditJokesDeskProps {
  onNavigate: (path: string) => void;
}

const LIKED_JOKES_LS_KEY = 'gyaan_liked_reddit_jokes_v1';

const CATEGORY_COLORS: Record<RedditJokeCategory, { bg: string; fg: string; badge: string }> = {
  'science-math': { bg: '#E3F8FC', fg: '#2128B4', badge: 'SCIENCE & MATH' },
  'economics-politics': { bg: '#FFF0DD', fg: '#4D0F1E', badge: 'ECONOMICS & POLITICS' },
  'mind-philosophy': { bg: '#F2E7FA', fg: '#26165C', badge: 'MIND & PHILOSOPHY' },
  'wordplay-classics': { bg: '#EEFCD6', fg: '#1D4B41', badge: 'CLASSIC WORDPLAY' },
};

export function RedditJokesDesk({ onNavigate }: RedditJokesDeskProps) {
  const [jokes, setJokes] = useState<RedditJoke[]>(CURATED_REDDIT_JOKES);
  const [category, setCategory] = useState<'all' | RedditJokeCategory>('all');
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);
  const [spotlightJokeId, setSpotlightJokeId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(LIKED_JOKES_LS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Enrich with live r/Jokes endpoint if available
  useEffect(() => {
    let cancelled = false;
    fetch('/api/reddit-jokes')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.jokes) && data.jokes.length > 0) {
          setJokes(data.jokes as RedditJoke[]);
        }
      })
      .catch(() => {
        // Keep curated r/Jokes anthology seamlessly
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredJokes = useMemo(
    () => filterRedditJokes(jokes, category, query),
    [jokes, category, query]
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleRevealAll = () => {
    const next = !revealAll;
    setRevealAll(next);
    const map: Record<string, boolean> = {};
    for (const j of jokes) {
      map[j.id] = next;
    }
    setRevealedIds(map);
  };

  const handleDealRandom = () => {
    const picked = pickNextRandomJoke(
      filteredJokes.length > 0 ? filteredJokes : jokes,
      spotlightJokeId ?? undefined
    );
    if (picked) {
      setSpotlightJokeId(picked.id);
      setRevealedIds((prev) => ({ ...prev, [picked.id]: false }));
    }
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(LIKED_JOKES_LS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const spotlightJoke = spotlightJokeId
    ? jokes.find((j) => j.id === spotlightJokeId) ?? null
    : null;

  return (
    <section aria-label="r/Jokes Desk" className="space-y-8">
      {/* Orange + Burgundy Header Control Box */}
      <div className="bg-[#FFF4E5] dark:bg-[#1E1418] border-2 border-[#111618] dark:border-[#FF8A00]/35 zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern="squiggles"
          primaryHex="#FF8A00"
          secondaryHex="#4D0F1E"
          className="w-full h-9 border-b-2 border-[#111618]"
        />
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] dark:text-[#FF8A00]">
                r/JOKES · CLEAN INTERNET WIT &amp; SMART PUNCHLINES
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#111618] dark:text-[#F6F3EB]">
                Clever jokes from r/Jokes—with the real theory hiding underneath.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDealRandom}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#C6F963] transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Deal random joke</span>
              </button>
              <button
                type="button"
                onClick={handleToggleRevealAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-[#171A20] text-[#111618] dark:text-[#F6F3EB] border-2 border-[#111618] dark:border-[#F6F3EB]/25 text-xs font-display font-bold hover:bg-[#FAF7F0]"
              >
                {revealAll ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{revealAll ? 'Hide punchlines' : 'Reveal all punchlines'}</span>
              </button>
              <a
                href={REDDIT_JOKES_SUBREDDIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 bg-[#4D0F1E] text-[#FAF7F0] border-2 border-[#111618] text-xs font-mono font-semibold hover:bg-[#FF8A00] hover:text-[#111618] transition-colors"
              >
                <span>r/Jokes</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Search & Topic Filters */}
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between pt-2 border-t border-[#111618]/15 dark:border-[#F6F3EB]/15">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="r/Jokes topics">
              {REDDIT_JOKE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-display font-bold border-2 transition-colors ${
                    category === cat.id
                      ? 'bg-[#4D0F1E] text-[#FAF7F0] border-[#111618]'
                      : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#FF8A00]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="reddit-jokes-search" className="sr-only">
                Search r/Jokes
              </label>
              <Search className="w-3.5 h-3.5 text-[#525960] dark:text-[#A1A6AF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reddit-jokes-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jokes (e.g. Newton, GDP, AI)…"
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-[#171A20] border-2 border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB] focus:border-[#FF8A00] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Optional Spotlight Random Joke Card */}
      {spotlightJoke && (
        <div
          aria-live="polite"
          className="p-6 bg-[#111618] text-[#FAF7F0] border-2 border-[#111618] zine-shadow space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E9E900]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RANDOM PICK · r/Jokes</span>
            </span>
            <button
              type="button"
              onClick={handleDealRandom}
              className="font-mono text-xs text-[#C6F963] hover:underline"
            >
              Another one ↻
            </button>
          </div>
          <p className="font-serif text-xl sm:text-2xl leading-snug text-[#FAF7F0]">
            {spotlightJoke.setup}
          </p>
          {revealedIds[spotlightJoke.id] ? (
            <div className="p-4 bg-[#E9E900] text-[#111618] border-2 border-[#FAF7F0]/30 font-display font-bold text-base">
              {spotlightJoke.punchline}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => toggleReveal(spotlightJoke.id)}
              className="px-4 py-2 bg-[#E9E900] text-[#111618] text-xs font-display font-bold hover:bg-[#C6F963] transition-colors"
            >
              Reveal punchline →
            </button>
          )}
        </div>
      )}

      {/* Jokes Editorial Grid */}
      {filteredJokes.length === 0 ? (
        <div className="p-10 text-center bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 space-y-3">
          <p className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
            No r/Jokes entries matched “{query}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="px-4 py-2 bg-[#E9E900] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold"
          >
            Show all jokes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJokes.map((joke) => {
            const palette = CATEGORY_COLORS[joke.category];
            const isRevealed = Boolean(revealedIds[joke.id]);
            const isLiked = likedIds.includes(joke.id);

            return (
              <div key={joke.id} className="perspective-1200">
                <article
                  className={`grid grid-cols-1 flip-card-3d ${isRevealed ? 'is-flipped' : ''}`}
                >
                  {/* FRONT FACE: SETUP */}
                  <div
                    aria-hidden={isRevealed}
                    className={`col-start-1 row-start-1 backface-hidden bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm flex flex-col justify-between overflow-hidden ${
                      isRevealed ? 'pointer-events-none' : ''
                    }`}
                  >
                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] font-bold tracking-wider px-2 py-0.5 border border-[#111618]"
                          style={{ backgroundColor: palette.bg, color: palette.fg }}
                        >
                          {joke.subreddit} · {palette.badge}
                        </span>
                        <a
                          href={joke.redditUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isRevealed ? -1 : undefined}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF] hover:text-[#FF8A00]"
                        >
                          <span>{joke.isLive ? 'Live thread' : 'r/Jokes'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <p className="font-serif text-xl text-[#111618] dark:text-[#F6F3EB] leading-snug">
                        {joke.setup}
                      </p>

                      <button
                        type="button"
                        tabIndex={isRevealed ? -1 : undefined}
                        onClick={() => toggleReveal(joke.id)}
                        className="w-full py-2.5 px-4 bg-[#FAF7F0] dark:bg-[#101216] border-2 border-dashed border-[#111618]/40 dark:border-[#F6F3EB]/30 text-xs font-display font-bold text-[#111618] dark:text-[#E9E900] hover:bg-[#E9E900] hover:text-[#111618] hover:border-solid transition-colors inline-flex items-center justify-center gap-1.5"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Flip 3D card for punchline →</span>
                      </button>
                    </div>

                    <div className="px-5 sm:px-6 py-3 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 bg-[#FAF7F0] dark:bg-[#101216] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        tabIndex={isRevealed ? -1 : undefined}
                        onClick={() => toggleLike(joke.id)}
                        aria-pressed={isLiked}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-semibold border transition-colors ${
                          isLiked
                            ? 'bg-[#C6F963] text-[#111618] border-[#111618]'
                            : 'bg-white dark:bg-[#171A20] text-[#373E45] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/20 hover:border-[#111618]'
                        }`}
                      >
                        <Laugh className="w-3.5 h-3.5" />
                        <span>{isLiked ? 'Liked!' : 'Haha'}</span>
                      </button>

                      {joke.relatedArticleSlug && (
                        <button
                          type="button"
                          tabIndex={isRevealed ? -1 : undefined}
                          onClick={() => onNavigate(`/article/${joke.relatedArticleSlug}`)}
                          className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                        >
                          <span>Read related essay</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* BACK FACE: PUNCHLINE & GYAAN NOTE */}
                  <div
                    aria-hidden={!isRevealed}
                    className={`col-start-1 row-start-1 backface-hidden rotate-y-180 bg-[#FFFDF4] dark:bg-[#151821] border-2 border-[#111618] dark:border-[#E9E900]/45 zine-shadow-sm flex flex-col justify-between overflow-hidden ${
                      !isRevealed ? 'pointer-events-none' : ''
                    }`}
                  >
                    <div className="p-5 sm:p-6 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold tracking-wider px-2 py-0.5 bg-[#111618] text-[#E9E900]">
                          PUNCHLINE UNLOCKED · {palette.badge}
                        </span>
                        <button
                          type="button"
                          tabIndex={!isRevealed ? -1 : undefined}
                          onClick={() => toggleReveal(joke.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#525960] dark:text-[#A1A6AF] hover:text-[#111618] dark:hover:text-[#E9E900]"
                        >
                          <RotateCw className="w-3 h-3" />
                          <span>Flip back</span>
                        </button>
                      </div>

                      <div className="p-4 bg-[#E9E900] text-[#111618] border-2 border-[#111618] font-display font-bold text-sm sm:text-base leading-snug">
                        {joke.punchline}
                      </div>

                      <p className="text-xs leading-relaxed text-[#373E45] dark:text-[#C5CBD2] bg-white dark:bg-[#101216] border border-[#111618]/15 dark:border-[#F6F3EB]/15 p-3">
                        <span className="font-mono font-bold text-[#6422C9] dark:text-[#F46CE8] mr-1.5">
                          GYAAN NOTE:
                        </span>
                        {joke.editorialNote}
                      </p>
                    </div>

                    <div className="px-5 sm:px-6 py-3 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 bg-[#FAF7F0] dark:bg-[#101216] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        tabIndex={!isRevealed ? -1 : undefined}
                        onClick={() => toggleLike(joke.id)}
                        aria-pressed={isLiked}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-semibold border transition-colors ${
                          isLiked
                            ? 'bg-[#C6F963] text-[#111618] border-[#111618]'
                            : 'bg-white dark:bg-[#171A20] text-[#373E45] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/20 hover:border-[#111618]'
                        }`}
                      >
                        <Laugh className="w-3.5 h-3.5" />
                        <span>{isLiked ? 'Liked!' : 'Haha'}</span>
                      </button>

                      {joke.relatedArticleSlug && (
                        <button
                          type="button"
                          tabIndex={!isRevealed ? -1 : undefined}
                          onClick={() => onNavigate(`/article/${joke.relatedArticleSlug}`)}
                          className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                        >
                          <span>Read related essay</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

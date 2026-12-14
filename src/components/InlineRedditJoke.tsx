import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Laugh, RotateCw, Shuffle } from 'lucide-react';
import {
  CURATED_REDDIT_JOKES,
  pickNextRandomJoke,
  type RedditJoke,
} from '../data/redditJokes';

interface InlineRedditJokeProps {
  jokes?: RedditJoke[];
  initialJoke?: RedditJoke;
  accentHex?: string;
  label?: string;
  variant?: 'article' | 'banner';
  onNavigate?: (path: string) => void;
}

export function InlineRedditJoke({
  jokes = CURATED_REDDIT_JOKES,
  initialJoke,
  accentHex = '#FF8A00',
  label = 'r/Jokes · BRIEF INTERMISSION',
  variant = 'banner',
  onNavigate,
}: InlineRedditJokeProps) {
  const pool = jokes.length > 0 ? jokes : CURATED_REDDIT_JOKES;
  const startingJoke = initialJoke ?? pool[0];

  const [joke, setJoke] = useState<RedditJoke>(startingJoke);
  const [revealed, setRevealed] = useState(false);

  // Sync whenever the parent switches article or department
  useEffect(() => {
    setJoke(initialJoke ?? pool[0]);
    setRevealed(false);
  }, [initialJoke?.id, pool[0]?.id]);

  const handleNext = () => {
    const next = pickNextRandomJoke(pool, joke.id);
    if (next) {
      setJoke(next);
      setRevealed(false);
    }
  };

  if (variant === 'article') {
    return (
      <aside
        aria-label="Related r/Jokes breather"
        className="my-8 pl-5 sm:pl-6 py-4 pr-4 sm:pr-5 bg-[#FFF7EC] dark:bg-[#1A1619] border-y border-r border-[#111618]/18 dark:border-[#F6F3EB]/18 border-l-4 space-y-3"
        style={{ borderLeftColor: accentHex }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#9A3412] dark:text-[#FF8A00]">
            <Laugh className="w-3.5 h-3.5 shrink-0" />
            <span>{label}</span>
          </span>
          <div className="flex items-center gap-3">
            <a
              href={joke.redditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#525960] dark:text-[#A1A6AF] hover:underline"
            >
              <span>r/Jokes</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/jokes')}
                className="font-semibold text-[#111618] dark:text-[#E9E900] hover:underline"
              >
                All jokes →
              </button>
            )}
          </div>
        </div>

        <div className="perspective-1000">
          <div className={`grid grid-cols-1 flip-card-3d ${revealed ? 'is-flipped' : ''}`}>
            <p
              aria-hidden={revealed}
              className={`col-start-1 row-start-1 backface-hidden font-serif text-lg sm:text-[1.22rem] leading-snug text-[#111618] dark:text-[#F6F3EB] ${
                revealed ? 'pointer-events-none' : ''
              }`}
            >
              {joke.setup}
            </p>

            <div
              aria-hidden={!revealed}
              className={`col-start-1 row-start-1 backface-hidden rotate-y-180 space-y-2.5 ${
                !revealed ? 'pointer-events-none' : ''
              }`}
            >
              <p className="px-3.5 py-2.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] font-display font-bold text-sm leading-snug">
                {joke.punchline}
              </p>
              <p className="text-xs leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
                <span className="font-mono font-semibold text-[#9A3412] dark:text-[#FF8A00] mr-1.5">
                  WHY IT CONNECTS:
                </span>
                {joke.editorialNote}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-1 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold hover:bg-[#C6F963] transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{revealed ? 'Flip back to setup' : 'Flip 3D punchline →'}</span>
          </button>
          {pool.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-[#373E45] dark:text-[#C5CBD2] hover:text-[#111618] dark:hover:text-[#E9E900]"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Another r/Jokes</span>
            </button>
          )}
        </div>
      </aside>
    );
  }

  return (
    <section
      aria-label={label}
      className="bg-[#FFF4E5] dark:bg-[#1E1418] border-2 border-[#111618] dark:border-[#FF8A00]/45 zine-shadow-sm overflow-hidden"
    >
      <div
        className="px-4 sm:px-5 py-2.5 bg-[#4D0F1E] text-[#FAF7F0] border-b-2 border-[#111618] flex flex-wrap items-center justify-between gap-2 text-xs font-mono"
      >
        <span className="inline-flex items-center gap-2 font-semibold" style={{ color: accentHex }}>
          <Laugh className="w-3.5 h-3.5 shrink-0" />
          <span>{label}</span>
        </span>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('/jokes')}
            className="inline-flex items-center gap-1 text-[#E9E900] hover:underline font-semibold"
          >
            <span>Open full r/Jokes Desk ({CURATED_REDDIT_JOKES.length}+)</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-8 perspective-1000">
          <div className={`grid grid-cols-1 flip-card-3d ${revealed ? 'is-flipped' : ''}`}>
            <div
              aria-hidden={revealed}
              className={`col-start-1 row-start-1 backface-hidden flex items-center ${
                revealed ? 'pointer-events-none' : ''
              }`}
            >
              <p className="font-serif text-lg sm:text-xl text-[#111618] dark:text-[#F6F3EB] leading-snug">
                {joke.setup}
              </p>
            </div>

            <div
              aria-hidden={!revealed}
              className={`col-start-1 row-start-1 backface-hidden rotate-y-180 space-y-2 ${
                !revealed ? 'pointer-events-none' : ''
              }`}
            >
              <p className="p-3 bg-[#E9E900] text-[#111618] border-2 border-[#111618] font-display font-bold text-sm leading-snug">
                {joke.punchline}
              </p>
              <p className="text-xs leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
                <span className="font-mono font-bold text-[#9A3412] dark:text-[#FF8A00] mr-1.5">
                  GYAAN NOTE:
                </span>
                {joke.editorialNote}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-wrap sm:flex-nowrap lg:flex-col gap-2.5 lg:items-stretch">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#C6F963] transition-colors whitespace-nowrap"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{revealed ? 'Flip back' : 'Flip 3D punchline →'}</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white dark:bg-[#171A20] text-[#111618] dark:text-[#F6F3EB] border-2 border-[#111618] dark:border-[#F6F3EB]/25 text-xs font-display font-bold hover:bg-[#FAF7F0] dark:hover:bg-[#111618] whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Next r/Jokes</span>
          </button>
        </div>
      </div>
    </section>
  );
}

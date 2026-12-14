import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { AUTHENTIC_MEMES } from '../data/memes';
import { CURATED_REDDIT_JOKES, filterRedditJokes } from '../data/redditJokes';
import { getDepartmentBySlug } from '../data/departments';
import { filterArticles, getArticleInLanguage } from '../utils/editorialLogic';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/i18n';
import { trackSearchQuery } from '../utils/analytics';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function SearchOverlay({ isOpen, onClose, onNavigate }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { language } = useApp();
  const copy = UI_COPY[language];

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || query.trim().length < 2) return;
    const timer = window.setTimeout(() => {
      trackSearchQuery(query, 'overlay');
    }, 600);
    return () => window.clearTimeout(timer);
  }, [isOpen, query]);

  if (!isOpen) return null;

  const matchingArticles = filterArticles(ARTICLES, { query });
  const normalized = query.trim().toLowerCase();
  const matchingMemes = normalized
    ? AUTHENTIC_MEMES.filter((m) =>
        `${m.name} ${m.connectedConcept} ${m.originalCulturalContext}`
          .toLowerCase()
          .includes(normalized)
      )
    : [];
  const matchingJokes = normalized
    ? filterRedditJokes(CURATED_REDDIT_JOKES, 'all', normalized).slice(0, 4)
    : [];

  const go = (path: string) => {
    onClose();
    onNavigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search GYAAN.exe"
      className="fixed inset-0 z-50 bg-[#111618]/75 flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618] dark:border-[#E9E900]/40 zine-shadow overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b-2 border-[#111618] dark:border-[#F6F3EB]/15 bg-white dark:bg-[#171A20]">
          <Search className="w-5 h-5 text-[#2128B4] dark:text-[#00D6F0] shrink-0" aria-hidden="true" />
          <label htmlFor="gyaan-search-input" className="sr-only">
            Search articles and concepts
          </label>
          <input
            id="gyaan-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.labels.searchPlaceholder}
            className="w-full bg-transparent text-base text-[#111618] dark:text-[#F6F3EB] placeholder:text-[#525960] dark:placeholder:text-[#A1A6AF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-[#525960] hover:text-[#111618] dark:text-[#A1A6AF] dark:hover:text-[#E9E900]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">
            <span>
              {query.trim()
                ? `ARTICLE FOUND · ${matchingArticles.length} essays`
                : 'RANDOM ACCESS · SUGGESTED READING'}
            </span>
            <span>ESC to close</span>
          </div>

          {matchingArticles.length === 0 && matchingMemes.length === 0 && matchingJokes.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-xl text-[#111618] dark:text-[#F6F3EB]">
                No matches for “{query}”.
              </p>
              <p className="mt-1 text-sm text-[#525960] dark:text-[#A1A6AF]">
                Try searching for coalition, Prisoner’s Dilemma, Constitution, confirmation bias, or English.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {matchingArticles.slice(0, 7).map((article) => {
                const dept = getDepartmentBySlug(article.department);
                const resolved = getArticleInLanguage(article, language);
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => go(`/article/${article.slug}`)}
                    className="w-full text-left p-3.5 bg-white dark:bg-[#171A20] border border-[#111618]/18 dark:border-[#F6F3EB]/14 hover:border-[#111618] dark:hover:border-[#E9E900] transition-colors flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF] flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 inline-block shrink-0"
                          style={{ backgroundColor: dept.accentHex }}
                          aria-hidden="true"
                        />
                        <span className={`font-semibold ${dept.accentTextClass}`}>{dept.exeTitle}</span>
                        <span>·</span>
                        <span>{article.readingTimeMinutes} min read</span>
                      </div>
                      <p className="font-serif text-lg text-[#111618] dark:text-[#F6F3EB] mt-0.5">
                        {resolved.title}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#525960] dark:text-[#A1A6AF] shrink-0 mt-1" />
                  </button>
                );
              })}

              {matchingMemes.length > 0 && (
                <div className="pt-4">
                  <p className="text-xs font-mono font-semibold text-[#6422C9] dark:text-[#F46CE8] mb-2">
                    MEME.exe · VERIFIED REFERENCES
                  </p>
                  <div className="space-y-2">
                    {matchingMemes.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => go('/memes')}
                        className="w-full text-left p-3.5 bg-[#FDEBFB]/60 dark:bg-[#171A20] border border-[#6422C9]/30 hover:border-[#6422C9] dark:hover:border-[#F46CE8] transition-colors flex items-start justify-between gap-4"
                      >
                        <div>
                          <p className="font-display text-sm font-bold text-[#111618] dark:text-[#F6F3EB]">
                            {m.name}
                          </p>
                          <p className="text-xs text-[#525960] dark:text-[#A1A6AF] mt-0.5">
                            Concept: {m.connectedConcept}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#6422C9] dark:text-[#F46CE8] shrink-0 mt-1" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchingJokes.length > 0 && (
                <div className="pt-4">
                  <p className="text-xs font-mono font-semibold text-[#9A3412] dark:text-[#FF8A00] mb-2">
                    r/Jokes · COMMUNITY CLASSICS
                  </p>
                  <div className="space-y-2">
                    {matchingJokes.map((j) => (
                      <button
                        key={j.id}
                        type="button"
                        onClick={() => go('/jokes')}
                        className="w-full text-left p-3.5 bg-[#FFF4E5] dark:bg-[#171A20] border border-[#FF8A00]/40 hover:border-[#FF8A00] transition-colors flex items-start justify-between gap-4"
                      >
                        <div>
                          <p className="font-serif text-sm text-[#111618] dark:text-[#F6F3EB] line-clamp-2">
                            {j.setup}
                          </p>
                          <p className="text-xs text-[#525960] dark:text-[#A1A6AF] mt-1">
                            {j.editorialNote}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#9A3412] dark:text-[#FF8A00] shrink-0 mt-1" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

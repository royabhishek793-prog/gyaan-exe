import { useState } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { ARTICLES, getAllTags } from '../data/articles';
import { DEPARTMENTS, getDepartmentBySlug } from '../data/departments';
import type { DepartmentSlug } from '../types/editorial';
import { filterArticles } from '../utils/editorialLogic';
import { useApp } from '../context/AppContext';
import { ArticleCard } from '../components/ArticleCard';
import { GraphicPatternBand } from '../components/GraphicAccents';
import { InlineRedditJoke } from '../components/InlineRedditJoke';
import { getJokesForDepartment } from '../data/redditJokes';

interface ExplorePageProps {
  initialDepartment?: DepartmentSlug | 'all' | 'culture';
  onNavigate: (path: string) => void;
}

export function ExplorePage({
  initialDepartment = 'all',
  onNavigate,
}: ExplorePageProps) {
  const { language, bookmarks, publishedDrafts } = useApp();
  const [selectedDept, setSelectedDept] = useState<DepartmentSlug | 'all' | 'culture'>(
    initialDepartment
  );
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [translatedOnly, setTranslatedOnly] = useState(false);

  const activeDept = initialDepartment !== 'all' && selectedDept === 'all' ? initialDepartment : selectedDept;

  const filtered = filterArticles(ARTICLES, {
    department: activeDept,
    tag: selectedTag,
    query,
    translatedOnlyIn: translatedOnly && language !== 'en' ? language : null,
  });

  const allTags = getAllTags();
  const deptMeta =
    activeDept !== 'all' && activeDept !== 'culture'
      ? getDepartmentBySlug(activeDept)
      : null;

  const headingTitle =
    activeDept === 'culture'
      ? 'Culture & Everyday India'
      : deptMeta
      ? deptMeta.exeTitle
      : 'Explore the Magazine';

  const headingDescription =
    activeDept === 'culture'
      ? 'Language, class, cinema, digital life, and the unwritten social codes shaping contemporary India.'
      : deptMeta
      ? deptMeta.description
      : 'Browse every essay, deep dive, and research briefing across GYAAN.exe. Filter by department, concept tag, or reviewed translation.';

  const bannerPattern = deptMeta
    ? deptMeta.patternType
    : activeDept === 'culture'
    ? 'coral-zigzag'
    : 'wave-ribbon';
  const bannerPrimary = deptMeta
    ? deptMeta.accentHex
    : activeDept === 'culture'
    ? '#F78C80'
    : '#00D6F0';
  const bannerSecondary = deptMeta
    ? deptMeta.secondaryHex
    : activeDept === 'culture'
    ? '#252038'
    : '#2128B4';
  const deptJokes = getJokesForDepartment(activeDept);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Colour-Coded Editorial Banner */}
      <header className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern={bannerPattern}
          primaryHex={bannerPrimary}
          secondaryHex={bannerSecondary}
          className="w-full h-12 border-b-2 border-[#111618]"
        />
        <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className={`font-mono text-xs font-semibold tracking-wider mb-2 ${
                deptMeta ? deptMeta.accentTextClass : 'text-[#2128B4] dark:text-[#00D6F0]'
              }`}
            >
              ARTICLE ARCHIVE · {filtered.length} {filtered.length === 1 ? 'ESSAY' : 'ESSAYS'} FOUND
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
              {headingTitle}
            </h1>
            <p className="mt-3 text-base text-[#373E45] dark:text-[#C5CBD2] leading-relaxed">
              {headingDescription}
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="archive-search" className="sr-only">
              Filter articles by keyword
            </label>
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618] dark:border-[#F6F3EB]/25 focus-within:border-[#2128B4] dark:focus-within:border-[#E9E900]">
              <Search className="w-4 h-4 text-[#525960] dark:text-[#A1A6AF] shrink-0" />
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by topic, author, or concept…"
                className="w-full bg-transparent text-sm text-[#111618] dark:text-[#F6F3EB] placeholder:text-[#525960] dark:placeholder:text-[#A1A6AF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search filter"
                  className="text-[#525960] hover:text-[#111618] dark:text-[#A1A6AF] dark:hover:text-[#E9E900]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Department filters">
          {[
            { id: 'all', label: 'All Departments', hex: '#E9E900' },
            ...DEPARTMENTS.filter((d) => d.slug !== 'play' && d.slug !== 'meme').map((d) => ({
              id: d.slug,
              label: d.exeTitle,
              hex: d.accentHex,
            })),
            { id: 'culture', label: 'Culture', hex: '#F78C80' },
          ].map((tab) => {
            const isSelected = activeDept === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedDept(tab.id as DepartmentSlug | 'all' | 'culture');
                  if (tab.id === 'all') onNavigate('/explore');
                  else onNavigate(`/department/${tab.id}`);
                }}
                style={isSelected ? { backgroundColor: tab.hex, color: '#111618' } : undefined}
                className={`px-4 py-2 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-[#111618] zine-shadow-sm'
                    : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#111618] dark:hover:border-[#E9E900]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}

          {language !== 'en' && (
            <label className="ml-auto inline-flex items-center gap-2 text-xs font-mono text-[#111618] dark:text-[#F6F3EB] cursor-pointer">
              <input
                type="checkbox"
                checked={translatedOnly}
                onChange={(e) => setTranslatedOnly(e.target.checked)}
                className="accent-[#2128B4] dark:accent-[#E9E900]"
              />
              <span>Show only reviewed {language.toUpperCase()} translations</span>
            </label>
          )}
        </div>

        {/* Tag Filter Bar */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-[#525960] dark:text-[#A1A6AF] pt-2">
          <span>TAGS:</span>
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            className={`hover:text-[#111618] dark:hover:text-[#F6F3EB] underline-offset-4 ${
              selectedTag === null
                ? 'text-[#2128B4] dark:text-[#E9E900] underline font-semibold'
                : ''
            }`}
          >
            All
          </button>
          {allTags.slice(0, 14).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag((prev) => (prev === tag ? null : tag))}
              className={`hover:text-[#111618] dark:hover:text-[#F6F3EB] underline-offset-4 ${
                selectedTag === tag
                  ? 'text-[#6422C9] dark:text-[#F46CE8] underline font-semibold'
                  : ''
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Saved Reading List Strip (when bookmarks exist) */}
      {bookmarks.length > 0 && (
        <div className="bg-[#FCFCD4] dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#E9E900]/35 px-5 py-4 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#111618] dark:text-[#E9E900]">
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            <span>SAVED READING LIST ({bookmarks.length})</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            {bookmarks.slice(0, 5).map((b) => (
              <button
                key={b.articleSlug}
                type="button"
                onClick={() => onNavigate(`/article/${b.articleSlug}`)}
                className="font-display font-bold text-[#111618] dark:text-[#F6F3EB] hover:text-[#2128B4] dark:hover:text-[#E9E900] underline underline-offset-4"
              >
                {b.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Department-Matched r/Jokes Breather */}
      <InlineRedditJoke
        jokes={deptJokes}
        accentHex={bannerPrimary}
        label={`r/Jokes · ${headingTitle.toUpperCase()} WARM-UP`}
        variant="banner"
        onNavigate={onNavigate}
      />

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18">
          <p className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
            No essays match those filters.
          </p>
          <p className="mt-2 text-sm text-[#525960] dark:text-[#A1A6AF]">
            Try clearing your tag filter or switching back to all departments.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDept('all');
              setSelectedTag(null);
              setQuery('');
              setTranslatedOnly(false);
              onNavigate('/explore');
            }}
            className="mt-5 px-5 py-2.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article, idx) => (
            <ArticleCard
              key={article.id}
              article={article}
              onNavigate={onNavigate}
              variant={idx % 4 === 1 ? 'tinted' : 'standard'}
            />
          ))}
        </div>
      )}

      {/* Community / Editorial CMS Published Dispatches */}
      {publishedDrafts.length > 0 && (
        <section className="pt-8 border-t-2 border-[#111618]/15 dark:border-[#F6F3EB]/15 space-y-4">
          <p className="font-mono text-xs font-bold text-[#6422C9] dark:text-[#F46CE8]">
            STUDIO CMS · COMMUNITY PUBLISHED DISPATCHES ({publishedDrafts.length})
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedDrafts.map((draft) => (
              <article
                key={draft.id}
                className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 p-6 space-y-2.5"
              >
                <p className="font-mono text-[11px] text-[#6422C9] dark:text-[#F46CE8]">
                  {draft.department.toUpperCase()}.exe · {draft.language.toUpperCase()}
                </p>
                <h3 className="font-serif text-xl text-[#111618] dark:text-[#F6F3EB]">
                  {draft.title}
                </h3>
                <p className="text-sm text-[#373E45] dark:text-[#C5CBD2] leading-relaxed">
                  {draft.summary}
                </p>
                <p className="text-xs font-mono text-[#525960] dark:text-[#A1A6AF] pt-2">
                  By {draft.authorName}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FolderOpen,
  Loader2,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { AUTHENTIC_MEMES, MEME_DRIVE_FOLDER_URL } from '../data/memes';
import { CURATED_REDDIT_JOKES } from '../data/redditJokes';
import type { AuthenticMeme } from '../types/editorial';
import type { DriveMemeItem } from '../utils/driveMemeParser';
import { MemeDossierCard } from '../components/MemeDossierCard';
import { RedditJokesDesk } from '../components/RedditJokesDesk';
import { GraphicPatternBand } from '../components/GraphicAccents';

interface MemeArchivePageProps {
  onNavigate: (path: string) => void;
  initialTab?: 'drive' | 'dossiers' | 'jokes';
}

const QUICK_TOPICS = [
  'Spider-Man',
  'Spongebob',
  'Brain',
  'Drake',
  'Dog',
  'Cat',
  'Simpsons',
  'Office',
];

const SELECTED_DRIVE_MEME_KEY = 'gyaan_studio_selected_drive_meme';

export function MemeArchivePage({ onNavigate, initialTab = 'drive' }: MemeArchivePageProps) {
  const [activeTab, setActiveTab] = useState<'drive' | 'dossiers' | 'jokes'>(initialTab);
  const [category, setCategory] = useState<'all' | AuthenticMeme['category']>('all');

  // Live Google Drive Vault state
  const [searchInput, setSearchInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [driveItems, setDriveItems] = useState<DriveMemeItem[]>([]);
  const [driveTotal, setDriveTotal] = useState<number>(0);
  const [totalInFolder, setTotalInFolder] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [loadingDrive, setLoadingDrive] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [driveError, setDriveError] = useState<string | null>(null);

  // Caption preview modal state
  const [selectedMeme, setSelectedMeme] = useState<DriveMemeItem | null>(null);
  const [topCaption, setTopCaption] = useState('');
  const [bottomCaption, setBottomCaption] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredDossiers =
    category === 'all'
      ? AUTHENTIC_MEMES
      : AUTHENTIC_MEMES.filter((m) => m.category === category);

  // Debounce search input cleanly
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAppliedQuery(searchInput.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  // Fetch live memes from the user's Google Drive folder via backend API
  useEffect(() => {
    let cancelled = false;

    async function loadDrivePage() {
      if (page === 1) {
        setLoadingDrive(true);
      } else {
        setLoadingMore(true);
      }
      setDriveError(null);

      try {
        const params = new URLSearchParams({
          q: appliedQuery,
          page: String(page),
          limit: '24',
        });
        const res = await fetch(`/api/drive-memes?${params.toString()}`);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Could not load Google Drive meme library.');
        }
        if (cancelled) return;

        setTotalInFolder(Number(data.totalInFolder || 0));
        setDriveTotal(Number(data.total || 0));
        setHasMore(Boolean(data.hasMore));
        setDriveItems((prev) =>
          page === 1 ? (data.items as DriveMemeItem[]) : [...prev, ...(data.items as DriveMemeItem[])]
        );
      } catch (err) {
        if (!cancelled) {
          setDriveError(
            err instanceof Error ? err.message : 'Unable to reach the Google Drive meme folder.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingDrive(false);
          setLoadingMore(false);
        }
      }
    }

    loadDrivePage();
    return () => {
      cancelled = true;
    };
  }, [appliedQuery, page]);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedMeme) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMeme(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMeme]);

  const handleCopyDriveLink = async (item: DriveMemeItem) => {
    try {
      await navigator.clipboard.writeText(item.viewUrl);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in restricted iframe; fallback link still works
    }
  };

  const handleUseInStudio = (item: DriveMemeItem) => {
    try {
      window.sessionStorage.setItem(SELECTED_DRIVE_MEME_KEY, JSON.stringify(item));
    } catch {
      // Ignore storage error
    }
    setSelectedMeme(null);
    onNavigate('/studio');
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <header className="bg-[#FDEBFB] dark:bg-[#1A1328] border-2 border-[#111618] dark:border-[#F46CE8]/35 zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern="sunburst-rays"
          primaryHex="#F46CE8"
          secondaryHex="#6422C9"
          className="w-full h-12 border-b-2 border-[#111618]"
        />
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#6422C9] dark:text-[#F46CE8] mb-2">
              MEME.exe · LIVE GOOGLE DRIVE MEME VAULT
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
              Where authentic internet folklore meets serious theory.
            </h1>
            <p className="mt-3 text-base text-[#373E45] dark:text-[#D1D6DC] leading-relaxed max-w-2xl">
              Search and preview real meme templates streamed live from our connected Google Drive archive—plus explore the 13 curated dossiers paired directly with GYAAN.exe essays.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F46CE8]/30 p-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#6422C9] dark:text-[#F46CE8]">
              <ShieldCheck className="w-4 h-4" />
              <span>CONNECTED GOOGLE DRIVE ARCHIVE</span>
            </div>
            <p className="text-xs leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
              Zero AI-generated memes. Every visual is fetched straight from your shared Google Drive meme folder
              {totalInFolder > 0 ? ` (${totalInFolder.toLocaleString()} authentic templates indexed)` : ''}. Click any template to preview, add editorial captions, or attach it to a draft in Studio.
            </p>
            <a
              href={MEME_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Open Source Google Drive Folder</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Primary Mode Switcher */}
      <div
        className="flex flex-wrap items-center gap-3 border-b-2 border-[#111618]/15 dark:border-[#F6F3EB]/15 pb-4"
        role="tablist"
        aria-label="Meme library views"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'drive'}
          onClick={() => setActiveTab('drive')}
          className={`px-5 py-2.5 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'drive'
              ? 'bg-[#E9E900] text-[#111618] border-[#111618] zine-shadow-sm'
              : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/25 dark:border-[#F6F3EB]/20 hover:border-[#111618]'
          }`}
        >
          Live Google Drive Vault {totalInFolder > 0 ? `(${totalInFolder.toLocaleString()})` : ''}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'dossiers'}
          onClick={() => setActiveTab('dossiers')}
          className={`px-5 py-2.5 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'dossiers'
              ? 'bg-[#6422C9] text-white border-[#111618] zine-shadow-sm'
              : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/25 dark:border-[#F6F3EB]/20 hover:border-[#6422C9]'
          }`}
        >
          Essay-Paired Meme Dossiers ({AUTHENTIC_MEMES.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'jokes'}
          onClick={() => setActiveTab('jokes')}
          className={`px-5 py-2.5 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'jokes'
              ? 'bg-[#FF8A00] text-[#111618] border-[#111618] zine-shadow-sm'
              : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/25 dark:border-[#F6F3EB]/20 hover:border-[#FF8A00]'
          }`}
        >
          r/Jokes Desk ({CURATED_REDDIT_JOKES.length}+)
        </button>
      </div>

      {/* TAB 1: LIVE GOOGLE DRIVE VAULT */}
      {activeTab === 'drive' && (
        <section aria-label="Live Google Drive Meme Library" className="space-y-6">
          <div className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <label htmlFor="drive-meme-search" className="sr-only">
                  Search Google Drive memes
                </label>
                <Search className="w-4 h-4 text-[#525960] dark:text-[#A1A6AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="drive-meme-search"
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search all templates in the Google Drive folder (e.g. Spider-Man, Drake, Brain, Dog, Office)…"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB] focus:border-[#6422C9] focus:outline-none"
                />
              </div>
              <div className="font-mono text-xs text-[#525960] dark:text-[#A1A6AF] shrink-0">
                {loadingDrive
                  ? 'Syncing Drive folder…'
                  : `${driveTotal.toLocaleString()} template${driveTotal === 1 ? '' : 's'} matched`}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF] mr-1">
                QUICK FILTER:
              </span>
              {QUICK_TOPICS.map((topic) => {
                const isActive = searchInput.toLowerCase() === topic.toLowerCase();
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSearchInput(isActive ? '' : topic)}
                    className={`px-2.5 py-1 text-xs font-mono border transition-colors ${
                      isActive
                        ? 'bg-[#6422C9] text-white border-[#111618]'
                        : 'bg-[#FAF7F0] dark:bg-[#101216] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#6422C9]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  className="px-2.5 py-1 text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5] hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {driveError && (
            <div
              role="alert"
              className="p-5 bg-[#FFF1F2] dark:bg-[#2A151B] border-2 border-[#B91C1C] text-sm text-[#7F1D1D] dark:text-[#FCA5A5] flex flex-wrap items-center justify-between gap-4"
            >
              <span>{driveError}</span>
              <a
                href={MEME_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display font-bold underline"
              >
                Open Google Drive folder directly ↗
              </a>
            </div>
          )}

          {loadingDrive ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-[#171A20] border-2 border-[#111618]/15 dark:border-[#F6F3EB]/15 overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-[#111618]/10 dark:bg-[#F6F3EB]/10" />
                  <div className="p-4 space-y-2">
                    <div className="h-3.5 w-3/4 bg-[#111618]/10 dark:bg-[#F6F3EB]/10" />
                    <div className="h-3 w-1/2 bg-[#111618]/10 dark:bg-[#F6F3EB]/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : driveItems.length === 0 ? (
            <div className="p-10 text-center bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 space-y-3">
              <p className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
                No Drive meme templates matched “{appliedQuery}”.
              </p>
              <button
                type="button"
                onClick={() => setSearchInput('')}
                className="px-4 py-2 bg-[#E9E900] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold"
              >
                Show all Drive templates
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {driveItems.map((item) => (
                  <article
                    key={item.id}
                    className="group zine-lift bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm flex flex-col justify-between overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMeme(item);
                        setTopCaption('');
                        setBottomCaption('');
                      }}
                      className="text-left flex-1 flex flex-col"
                    >
                      <div className="w-full aspect-[4/3] bg-[#111618] overflow-hidden flex items-center justify-center border-b-2 border-[#111618]">
                        <img
                          src={item.thumbUrl}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4 flex-1">
                        <p className="font-mono text-[10px] font-semibold text-[#6422C9] dark:text-[#F46CE8] mb-1">
                          GOOGLE DRIVE TEMPLATE
                        </p>
                        <h3 className="font-display font-bold text-sm text-[#111618] dark:text-[#F6F3EB] leading-snug line-clamp-2 group-hover:text-[#6422C9] dark:group-hover:text-[#F46CE8] transition-colors">
                          {item.name}
                        </h3>
                      </div>
                    </button>

                    <div className="px-4 py-2.5 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 bg-[#FAF7F0] dark:bg-[#101216] flex items-center justify-between gap-2 text-[11px] font-mono">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMeme(item);
                          setTopCaption('');
                          setBottomCaption('');
                        }}
                        className="font-semibold text-[#111618] dark:text-[#E9E900] hover:underline"
                      >
                        Preview &amp; caption
                      </button>
                      <a
                        href={item.viewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                      >
                        <span>Drive</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {hasMore && (
                <div className="flex justify-center pt-4">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#C6F963] disabled:opacity-60 transition-colors"
                  >
                    {loadingMore && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>
                      {loadingMore
                        ? 'Loading more templates…'
                        : `Load more from Google Drive (${driveItems.length} of ${driveTotal.toLocaleString()})`}
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* TAB 2: 13 CURATED ESSAY-PAIRED MEME DOSSIERS */}
      {activeTab === 'dossiers' && (
        <section aria-label="Curated essay-paired meme dossiers" className="space-y-8">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Meme origin filters">
            {[
              { id: 'all', label: `All Essay-Paired (${AUTHENTIC_MEMES.length})` },
              { id: 'international-classic', label: 'Internet Classics' },
              { id: 'indian-cinema', label: 'Indian Cinema & Late-Night' },
              { id: 'indian-tv-viral', label: 'South Asian TV & Viral' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                onClick={() => setCategory(tab.id as 'all' | AuthenticMeme['category'])}
                className={`px-4 py-2 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
                  category === tab.id
                    ? 'bg-[#6422C9] text-white border-[#111618] zine-shadow-sm'
                    : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#6422C9] dark:hover:border-[#F46CE8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {filteredDossiers.map((meme) => (
              <MemeDossierCard
                key={meme.id}
                meme={meme}
                onOpenArticle={(slug) => onNavigate(`/article/${slug}`)}
              />
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: r/JOKES DESK */}
      {activeTab === 'jokes' && <RedditJokesDesk onNavigate={onNavigate} />}

      {/* INTERACTIVE DRIVE MEME PREVIEW & EDITORIAL CAPTION MODAL */}
      {selectedMeme && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-meme-modal-title"
          className="fixed inset-0 z-50 bg-[#111618]/75 p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedMeme(null);
          }}
        >
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F0] dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F46CE8]/40 zine-shadow my-auto">
            <div className="px-5 py-3.5 bg-[#6422C9] text-[#FAF7F0] border-b-2 border-[#111618] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-wider text-[#E9E900]">
                  LIVE GOOGLE DRIVE TEMPLATE · EDITORIAL CAPTION PREVIEW
                </p>
                <h2
                  id="drive-meme-modal-title"
                  className="font-display font-bold text-base sm:text-lg truncate"
                >
                  {selectedMeme.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMeme(null)}
                aria-label="Close meme preview"
                className="p-1.5 bg-[#111618] text-[#FAF7F0] hover:bg-[#E9E900] hover:text-[#111618] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Image Canvas with Image-Hugging Captions */}
              <div className="lg:col-span-7 bg-[#111618] border-2 border-[#111618] flex items-center justify-center overflow-hidden">
                <div className="relative inline-block max-w-full">
                  <img
                    src={selectedMeme.fullUrl}
                    alt={selectedMeme.name}
                    className="block max-h-[460px] w-auto max-w-full"
                  />
                  {(topCaption.trim() || bottomCaption.trim()) && (
                    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-2.5 sm:p-3">
                      {topCaption.trim() ? (
                        <div className="bg-[#111618]/92 text-[#FAF7F0] border border-[#FAF7F0]/35 px-2.5 py-1 text-center font-display font-bold text-xs sm:text-sm uppercase tracking-wide leading-snug">
                          {topCaption}
                        </div>
                      ) : (
                        <div />
                      )}
                      {bottomCaption.trim() ? (
                        <div className="bg-[#E9E900] text-[#111618] border-2 border-[#111618] px-2.5 py-1 text-center font-display font-bold text-xs sm:text-sm uppercase tracking-wide leading-snug">
                          {bottomCaption}
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Caption Sandbox & Direct Actions */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-3 bg-white dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 p-4">
                  <p className="font-mono text-[11px] font-semibold text-[#6422C9] dark:text-[#F46CE8]">
                    TEST AN EDITORIAL CAPTION
                  </p>
                  <div>
                    <label htmlFor="modal-top-caption" className="block font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF] mb-1">
                      Top setup line
                    </label>
                    <input
                      id="modal-top-caption"
                      type="text"
                      value={topCaption}
                      onChange={(e) => setTopCaption(e.target.value)}
                      placeholder="e.g. WHEN PARLIAMENTARY MATH MEETS CAMPAIGN SPEECHES"
                      className="w-full px-3 py-2 text-xs bg-[#FAF7F0] dark:bg-[#171A20] border border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-bottom-caption" className="block font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF] mb-1">
                      Bottom concept punchline
                    </label>
                    <input
                      id="modal-bottom-caption"
                      type="text"
                      value={bottomCaption}
                      onChange={(e) => setBottomCaption(e.target.value)}
                      placeholder="e.g. MINIMUM WINNING COALITION IN ACTION"
                      className="w-full px-3 py-2 text-xs bg-[#FAF7F0] dark:bg-[#171A20] border border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleUseInStudio(selectedMeme)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C6F963] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#E9E900] transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Attach to Article Draft in Studio</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopyDriveLink(selectedMeme)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white dark:bg-[#101216] border-2 border-[#111618] dark:border-[#F6F3EB]/25 text-xs font-display font-bold text-[#111618] dark:text-[#F6F3EB] hover:bg-[#FAF7F0]"
                    >
                      {copiedId === selectedMeme.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4B41] dark:text-[#C6F963]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Drive URL</span>
                        </>
                      )}
                    </button>

                    <a
                      href={selectedMeme.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#111618] text-[#FAF7F0] border-2 border-[#111618] text-xs font-display font-bold hover:bg-[#2128B4] transition-colors"
                    >
                      <span>Open in Drive</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

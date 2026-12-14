import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Brain,
  Check,
  ChevronDown,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  Share2,
  Shuffle,
} from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { getDepartmentBySlug } from '../data/departments';
import { getMemeById } from '../data/memes';
import { getJokeForArticle, getJokesForDepartment } from '../data/redditJokes';
import { SUPPORTED_LANGUAGES, UI_COPY } from '../data/i18n';
import { useApp } from '../context/AppContext';
import { getArticleInLanguage, getRelatedArticles } from '../utils/editorialLogic';
import { EditorialMedia } from '../components/EditorialMedia';
import { ArticleCard } from '../components/ArticleCard';
import { GraphicPatternBand } from '../components/GraphicAccents';
import { InlineRedditJoke } from '../components/InlineRedditJoke';
import { useAiCapability } from '../hooks/useAiCapability';
import type { AuthenticMeme, LanguageCode } from '../types/editorial';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onSurpriseMe: () => void;
}

function InlineEditorialMeme({
  meme,
  accentHex,
}: {
  meme: AuthenticMeme;
  accentHex: string;
}) {
  const [showCaptions, setShowCaptions] = useState(true);

  const hasCaptions = Boolean(
    meme.memeCaptions &&
      (meme.memeCaptions.top ||
        meme.memeCaptions.bottom ||
        (meme.memeCaptions.callouts && meme.memeCaptions.callouts.length > 0))
  );

  return (
    <figure className="my-8 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm overflow-hidden">
      <div className="h-1.5 w-full" style={{ backgroundColor: accentHex }} aria-hidden="true" />
      {meme.imageUrl && (
        <div className="bg-[#111618] flex items-center justify-center overflow-hidden">
          <div className="relative inline-block max-w-full">
            <img
              src={meme.imageUrl}
              alt={meme.imageAlt || meme.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="block max-h-[480px] w-auto max-w-full"
            />

            {showCaptions && meme.memeCaptions && (
              <div
                className="absolute inset-0 pointer-events-none flex flex-col justify-between p-2.5 sm:p-3"
                aria-label="Editorial meme caption"
              >
                {meme.memeCaptions.top ? (
                  <div className="bg-[#111618]/92 text-[#FAF7F0] border border-[#FAF7F0]/30 px-2.5 py-1 text-center font-display font-bold text-[11px] sm:text-xs tracking-wide uppercase leading-snug shadow-sm">
                    {meme.memeCaptions.top}
                  </div>
                ) : (
                  <div />
                )}

                {meme.memeCaptions.callouts?.map((c, idx) => (
                  <span
                    key={idx}
                    style={{ left: c.x, top: c.y }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 max-w-[46%] bg-[#E9E900] text-[#111618] border-2 border-[#111618] px-2 py-0.5 text-[10px] sm:text-[11px] font-display font-bold leading-tight text-center shadow-md"
                  >
                    {c.label}
                  </span>
                ))}

                {meme.memeCaptions.bottom ? (
                  <div className="bg-[#E9E900] text-[#111618] border-2 border-[#111618] px-2.5 py-1 text-center font-display font-bold text-[11px] sm:text-xs tracking-wide uppercase leading-snug shadow-sm">
                    {meme.memeCaptions.bottom}
                  </div>
                ) : (
                  <div />
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <figcaption className="px-4 sm:px-5 py-3.5 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
          <span className="font-serif italic text-sm text-[#373E45] dark:text-[#D1D6DC] leading-snug">
            {meme.name}{' '}
            <span className="not-italic font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF]">
              ({meme.approximateOriginDate})
            </span>
          </span>

          {hasCaptions && (
            <button
              type="button"
              onClick={() => setShowCaptions((prev) => !prev)}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#6422C9] dark:text-[#F46CE8] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {showCaptions ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Clean template</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>With caption</span>
                </>
              )}
            </button>
          )}
        </div>

        <details className="group text-xs text-[#525960] dark:text-[#A1A6AF]">
          <summary className="cursor-pointer list-none inline-flex items-center gap-1 font-mono text-[11px] hover:text-[#111618] dark:hover:text-[#F6F3EB] transition-colors select-none">
            <span>Source &amp; credits</span>
            <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-2.5 pt-2.5 border-t border-[#111618]/10 dark:border-[#F6F3EB]/10 space-y-1.5 leading-relaxed">
            <p>
              <strong className="text-[#111618] dark:text-[#F6F3EB]">Origin:</strong>{' '}
              {meme.originalMediaSource} · {meme.originalCreator}
            </p>
            <p>
              <strong className="text-[#111618] dark:text-[#F6F3EB]">Archive:</strong>{' '}
              {meme.imageLicense || meme.usageStatus} · {meme.attribution}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 font-display font-semibold">
              <a
                href={meme.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#6422C9] dark:text-[#F46CE8] hover:underline"
              >
                <span>{meme.referenceSourceName}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              {meme.imageSourceUrl && (
                <a
                  href={meme.imageSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                >
                  <span>Google Drive Template</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </details>
      </figcaption>
    </figure>
  );
}

export function ArticlePage({ slug, onNavigate, onSurpriseMe }: ArticlePageProps) {
  const { language, setLanguage, isBookmarked, toggleBookmark } = useApp();
  const aiEnabled = useAiCapability();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const [question, setQuestion] = useState('');
  const [thinkingAnswer, setThinkingAnswer] = useState<string | null>(null);
  const [thinkingError, setThinkingError] = useState<string | null>(null);
  const [thinkingLoading, setThinkingLoading] = useState(false);

  const article = getArticleBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setThinkingAnswer(null);
    setThinkingError(null);
    setQuestion('');
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
        <p className="font-mono text-xs text-[#6422C9] dark:text-[#E9E900]">404 · ARTICLE NOT FOUND</p>
        <h1 className="font-serif text-4xl text-[#111618] dark:text-[#F6F3EB]">
          This essay is not in the archive.
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/explore')}
          className="px-6 py-3 bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] text-sm font-display font-bold"
        >
          Return to Explore
        </button>
      </div>
    );
  }

  const copy = UI_COPY[language];
  const dept = getDepartmentBySlug(article.department);
  const resolved = getArticleInLanguage(article, language);
  const meme = getMemeById(article.memeId);
  const articleJoke = getJokeForArticle(article.slug);
  const deptJokes = getJokesForDepartment(article.department);
  const related = getRelatedArticles(article, ARTICLES, 3);
  const saved = isBookmarked(article.slug);

  const availableLanguages: LanguageCode[] = [
    article.originalLanguage,
    ...(Object.keys(article.translations ?? {}) as LanguageCode[]),
  ];

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleDeepInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim().length < 3) {
      setThinkingError('Please ask a specific question (at least 3 characters).');
      return;
    }
    setThinkingLoading(true);
    setThinkingError(null);
    setThinkingAnswer(null);
    try {
      const res = await fetch('/api/editorial/deep-think', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.trim(),
          articleTitle: resolved.title,
          articleContext: `${resolved.subtitle} ${resolved.sections.whatsActuallyHappening}`,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setThinkingError(data.error || 'Could not complete high-thinking analysis.');
      } else {
        setThinkingAnswer(data.answer);
      }
    } catch {
      setThinkingError('Network error while contacting the GYAAN.exe research desk.');
    } finally {
      setThinkingLoading(false);
    }
  };

  return (
    <article
      className="relative"
      style={
        {
          '--dropcap-color': dept.secondaryHex,
          '--dropcap-color-dark': dept.accentHex,
        } as React.CSSProperties
      }
    >
      {/* Department-Coloured Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-[72px] left-0 right-0 h-1 z-30 bg-[#111618]/10 dark:bg-[#F6F3EB]/10 pointer-events-none"
      >
        <div
          className="h-full origin-left transition-transform duration-75"
          style={{
            transform: `scaleX(${scrollProgress})`,
            backgroundColor: dept.accentHex,
          }}
        />
      </div>

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back Breadcrumb & Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#111618]/15 dark:border-[#F6F3EB]/15">
          <button
            type="button"
            onClick={() => onNavigate(`/department/${article.department}`)}
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#525960] hover:text-[#111618] dark:text-[#A1A6AF] dark:hover:text-[#E9E900] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO {dept.exeTitle}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void toggleBookmark(article)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-semibold border transition-colors ${
                saved
                  ? 'bg-[#E9E900] border-[#111618] text-[#111618]'
                  : 'border-[#111618]/25 dark:border-[#F6F3EB]/25 text-[#111618] dark:text-[#F6F3EB] hover:border-[#111618] dark:hover:border-[#E9E900]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? copy.labels.savedArticle : copy.labels.saveArticle}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopyShare()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-semibold border border-[#111618]/25 dark:border-[#F6F3EB]/25 text-[#111618] dark:text-[#F6F3EB] hover:border-[#111618] dark:hover:border-[#E9E900] transition-colors"
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-[#1D4B41] dark:text-[#C6F963]" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              <span>{copiedLink ? 'Link copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Multilingual Provenance Notice */}
        <div
          className={`mb-8 px-4 py-3 border border-[#111618]/16 dark:border-[#F6F3EB]/14 flex flex-wrap items-center justify-between gap-3 text-xs ${dept.accentBgClass}`}
        >
          <div className="flex items-center gap-2 text-[#2A3036] dark:text-[#D1D6DC]">
            <Globe className={`w-4 h-4 shrink-0 ${dept.accentTextClass}`} />
            {resolved.isTranslated ? (
              <span>
                <strong className="text-[#111618] dark:text-[#F6F3EB]">
                  {copy.labels.reviewedTranslationBadge}:
                </strong>{' '}
                Reviewed by {resolved.reviewedBy} ({resolved.reviewedDate}). Original language: English.
              </span>
            ) : language !== article.originalLanguage ? (
              <span>{copy.labels.originalLanguageNotice}</span>
            ) : (
              <span>
                Original English edition · Available reviewed editions:{' '}
                {availableLanguages.map((code) => code.toUpperCase()).join(' / ')}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const hasEdition = availableLanguages.includes(lang.code);
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 border transition-colors ${
                    language === lang.code
                      ? 'bg-[#111618] text-[#E9E900] border-[#111618] dark:bg-[#E9E900] dark:text-[#111618] dark:border-[#E9E900] font-semibold'
                      : hasEdition
                      ? 'bg-white/80 dark:bg-[#171A20] border-[#111618]/25 dark:border-[#F6F3EB]/25 text-[#111618] dark:text-[#F6F3EB]'
                      : 'border-[#111618]/12 dark:border-[#F6F3EB]/12 text-[#525960] dark:text-[#A1A6AF] opacity-65'
                  }`}
                >
                  {lang.nativeName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Article Masthead */}
        <header className="max-w-4xl mb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-4">
            <span
              className="w-2.5 h-2.5 inline-block shrink-0"
              style={{ backgroundColor: dept.accentHex }}
              aria-hidden="true"
            />
            <span className={`font-semibold ${dept.accentTextClass}`}>{dept.exeTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{article.isDeepDive ? 'DEEP DIVE MONOGRAPH' : 'EDITORIAL EXPLAINER'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {article.readingTimeMinutes} {copy.labels.minRead}
            </span>
            <span aria-hidden="true">·</span>
            <span>Published {article.publishedDate}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#111618] dark:text-[#F6F3EB]">
            {resolved.title}
          </h1>

          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
            {resolved.subtitle}
          </p>

          <div className="mt-6 pt-5 border-t border-[#111618]/14 dark:border-[#F6F3EB]/14 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div>
              <span className="font-display font-bold text-[#111618] dark:text-[#F6F3EB]">
                By {article.author}
              </span>
              <span className="mx-2 text-[#525960] dark:text-[#A1A6AF]">·</span>
              <span className="text-[#525960] dark:text-[#A1A6AF]">{article.authorRole}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">
              {article.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          </div>
        </header>

        {/* Featured Editorial Media framed with Department Pattern Ribbon */}
        <figure className="mb-12 border-2 border-[#111618] dark:border-[#F6F3EB]/20 bg-white dark:bg-[#171A20] zine-shadow-sm overflow-hidden">
          <GraphicPatternBand
            pattern={dept.patternType}
            primaryHex={dept.accentHex}
            secondaryHex={dept.secondaryHex}
            className="w-full h-8 border-b-2 border-[#111618]"
          />
          <EditorialMedia article={article} aspectClass="aspect-[16/9]" priority />
          {(article.featuredImageCaption || article.featuredImageCredit) && (
            <figcaption className="px-5 py-3 flex flex-wrap items-baseline justify-between gap-2 text-xs border-t border-[#111618]/12 dark:border-[#F6F3EB]/12">
              {article.featuredImageCaption && (
                <span className="font-serif italic text-[#525960] dark:text-[#A1A6AF]">
                  {article.featuredImageCaption}
                </span>
              )}
              {article.featuredImageCredit && (
                <span className="font-mono text-[10px] tracking-wider uppercase text-[#111618] dark:text-[#E9E900] shrink-0">
                  {article.featuredImageCredit}
                </span>
              )}
            </figcaption>
          )}
        </figure>

        {/* Asymmetric 70/30 Natural Editorial Reading Canvas (Cream paper ground) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Prose Column — Continuous Natural Magazine Flow */}
          <div className="lg:col-span-8 space-y-8 max-w-2xl">
            {/* Opening Narrative & Relatable Everyday Hook */}
            <div className="space-y-6">
              <p className="editorial-dropcap text-[1.08rem] leading-[1.85] text-[#111618] dark:text-[#F6F3EB]">
                {resolved.sections.topicIntro}
              </p>

              <p className="text-[1.045rem] leading-[1.85] text-[#1F2429] dark:text-[#E5E2D9]">
                {resolved.sections.everydaySituation}
              </p>
            </div>

            {/* Seamlessly Integrated Inline Drive Meme & Bridging Prose */}
            {meme && (
              <div className="space-y-6">
                <InlineEditorialMeme meme={meme} accentHex={dept.accentHex} />
                <p className="text-[1.045rem] leading-[1.85] text-[#1F2429] dark:text-[#E5E2D9]">
                  {meme.intellectualExplanation}
                </p>
              </div>
            )}

            {/* What's Actually Happening */}
            <section className="space-y-4 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#111618] dark:text-[#F6F3EB]">
                What&apos;s actually happening beneath the surface
              </h2>
              <p className="text-[1.045rem] leading-[1.85] text-[#1F2429] dark:text-[#E5E2D9]">
                {resolved.sections.whatsActuallyHappening}
              </p>
            </section>

            {/* Pull Quote */}
            <blockquote
              className="py-7 my-4 border-y-2"
              style={{ borderColor: dept.accentHex }}
            >
              <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-[#111618] dark:text-[#F6F3EB]">
                “{resolved.sections.pullQuote}”
              </p>
            </blockquote>

            {/* Deeper Context & Theories */}
            <section className="space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#111618] dark:text-[#F6F3EB]">
                Zooming out: theories &amp; history
              </h2>
              <p className="text-[1.045rem] leading-[1.85] text-[#1F2429] dark:text-[#E5E2D9]">
                {resolved.sections.deeperExplanation}
              </p>

              <div className="mt-5 p-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 space-y-3">
                <h3 className={`font-mono text-xs font-semibold tracking-wider ${dept.accentTextClass}`}>
                  IDEAS &amp; RESEARCH BEHIND THIS
                </h3>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#2A3036] dark:text-[#D1D6DC] list-disc pl-5">
                  {resolved.sections.theoriesAndResearch.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Natural Inline r/Jokes Breather matched to this essay */}
            <InlineRedditJoke
              initialJoke={articleJoke}
              jokes={deptJokes}
              accentHex={dept.accentHex}
              label={`r/Jokes · ${dept.exeTitle} BREATHER`}
              variant="article"
              onNavigate={onNavigate}
            />

            {/* India & Global Examples */}
            <section className="space-y-5 pt-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#111618] dark:text-[#F6F3EB]">
                How this plays out in India &amp; beyond
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {resolved.sections.indiaAndGlobalExamples.map((ex) => (
                  <div
                    key={ex.title}
                    className="p-5 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 space-y-2"
                  >
                    <p className={`font-mono text-[11px] font-semibold tracking-wider ${dept.accentTextClass}`}>
                      {ex.region.toUpperCase()}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#111618] dark:text-[#F6F3EB]">
                      {ex.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
                      {ex.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Takeaways / TL;DR */}
            <section
              className={`p-6 sm:p-8 border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm space-y-4 ${dept.accentBgClass}`}
            >
              <p className={`font-mono text-xs font-semibold tracking-wider ${dept.accentTextClass}`}>
                THE TL;DR · KEY TAKEAWAYS
              </p>
              <ol className="space-y-3 text-sm sm:text-base leading-relaxed text-[#111618] dark:text-[#F6F3EB] list-decimal pl-5">
                {resolved.sections.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>
            </section>

            {/* Further Reading & References */}
            <section className="space-y-6 pt-6 border-t border-[#111618]/15 dark:border-[#F6F3EB]/15">
              <div>
                <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB] mb-3">
                  Further Reading
                </h2>
                <ul className="space-y-3 text-sm">
                  {article.furtherReading.map((book) => (
                    <li
                      key={book.title}
                      className="pb-3 border-b border-[#111618]/10 dark:border-[#F6F3EB]/10"
                    >
                      <span className="font-display font-bold text-[#111618] dark:text-[#F6F3EB]">
                        {book.title}
                      </span>{' '}
                      <span className="text-[#525960] dark:text-[#A1A6AF]">— {book.author}.</span>
                      <p className="text-xs text-[#373E45] dark:text-[#C5CBD2] mt-1">{book.note}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs tracking-wider text-[#525960] dark:text-[#A1A6AF] mb-3">
                  PRIMARY REFERENCES &amp; SOURCES
                </h3>
                <ol className="space-y-2 text-xs text-[#373E45] dark:text-[#A1A6AF] list-decimal pl-5">
                  {article.references.map((ref) => (
                    <li key={ref.citation}>
                      {ref.url ? (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-[#2128B4] dark:hover:text-[#00D6F0]"
                        >
                          {ref.citation}
                        </a>
                      ) : (
                        ref.citation
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* High-Thinking Research Inquiry (rendered automatically when GEMINI_API_KEY is configured) */}
            {aiEnabled && (
              <section className="p-6 sm:p-8 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#00D6F0]/30 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#2128B4] dark:text-[#00D6F0]">
                    <Brain className="w-4 h-4" />
                    <span>DEEP RESEARCH DESK · HIGH-THINKING INQUIRY</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF]">
                    gemini-4-carbon
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
                  Push this argument harder
                </h3>
                <p className="text-sm text-[#373E45] dark:text-[#C5CBD2]">
                  Ask a nuanced counter-question, comparative Indian case study, or theoretical critique on this essay.
                </p>

                <form onSubmit={handleDeepInquiry} className="space-y-3">
                  <label htmlFor="article-deep-question" className="sr-only">
                    Ask a complex question about this article
                  </label>
                  <textarea
                    id="article-deep-question"
                    rows={2}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="For example: How does this theory change in Indian state-level assemblies compared to Parliament?"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB] placeholder:text-[#525960] dark:placeholder:text-[#A1A6AF] focus:outline-none focus:border-[#2128B4] dark:focus:border-[#00D6F0]"
                  />
                  <button
                    type="submit"
                    disabled={thinkingLoading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2128B4] text-white dark:bg-[#00D6F0] dark:text-[#111618] text-xs font-display font-bold hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {thinkingLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Thinking deeply…</span>
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4" />
                        <span>Run High-Thinking Analysis</span>
                      </>
                    )}
                  </button>
                </form>

                {thinkingError && (
                  <p
                    role="alert"
                    className="text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5] bg-[#B91C1C]/10 p-3"
                  >
                    {thinkingError}
                  </p>
                )}

                {thinkingAnswer && (
                  <div className="pt-4 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 whitespace-pre-line text-sm leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                    {thinkingAnswer}
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right 30% Margin Notes & Reader Rail */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div
                className={`p-6 border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm space-y-2.5 ${dept.accentBgClass}`}
              >
                <p className={`font-mono text-[11px] font-semibold tracking-wider ${dept.accentTextClass}`}>
                  MARGIN NOTE
                </p>
                <p className="font-serif text-base leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                  {resolved.sections.marginNote}
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 space-y-3">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#525960] dark:text-[#A1A6AF]">
                  EDITORIAL STANDARDS
                </p>
                <p className="text-xs leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
                  GYAAN.exe separates verified facts, academic theories, and editorial interpretation. Cultural memes woven into essays are curated authentic templates—never AI-fabricated screenshots.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/editorial-policy')}
                  className="text-xs font-display font-bold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                >
                  Read our Editorial Policy →
                </button>
              </div>

              <button
                type="button"
                onClick={onSurpriseMe}
                className="zine-lift w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#C6F963] transition-colors"
              >
                <Shuffle className="w-4 h-4" />
                <span>Surprise me with another essay</span>
              </button>
            </div>
          </aside>
        </div>

        {/* Related Recommendations */}
        <section className="mt-20 pt-12 border-t-2 border-[#111618]/15 dark:border-[#F6F3EB]/15">
          <div className="flex items-baseline justify-between mb-8">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#525960] dark:text-[#A1A6AF] mb-1">
                KEEP PULLING THE THREAD
              </p>
              <h2 className="font-serif text-3xl text-[#111618] dark:text-[#F6F3EB]">
                Related Discoveries
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item, idx) => (
              <ArticleCard
                key={item.id}
                article={item}
                onNavigate={onNavigate}
                variant={idx === 1 ? 'tinted' : 'standard'}
              />
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

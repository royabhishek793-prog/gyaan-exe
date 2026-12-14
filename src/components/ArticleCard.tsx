import { ArrowUpRight, Bookmark } from 'lucide-react';
import type { Article } from '../types/editorial';
import { getDepartmentBySlug } from '../data/departments';
import { getMemeById } from '../data/memes';
import { getArticleInLanguage } from '../utils/editorialLogic';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/i18n';
import { EditorialMedia } from './EditorialMedia';
import { Tilt3D } from './Tilt3D';

interface ArticleCardProps {
  article: Article;
  onNavigate: (path: string) => void;
  variant?: 'standard' | 'compact' | 'wide' | 'tinted';
}

export function ArticleCard({
  article,
  onNavigate,
  variant = 'standard',
}: ArticleCardProps) {
  const { language, isBookmarked, toggleBookmark } = useApp();
  const dept = getDepartmentBySlug(article.department);
  const resolved = getArticleInLanguage(article, language);
  const linkedMeme = getMemeById(article.memeId);
  const copy = UI_COPY[language];
  const saved = isBookmarked(article.slug);

  const openArticle = () => onNavigate(`/article/${article.slug}`);

  if (variant === 'compact') {
    return (
      <article className="group py-5 border-b border-[#111618]/12 dark:border-[#F6F3EB]/12 last:border-b-0 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1.5">
            <span
              className="w-2 h-2 inline-block shrink-0"
              style={{ backgroundColor: dept.accentHex }}
              aria-hidden="true"
            />
            <span className={`font-semibold ${dept.accentTextClass}`}>{dept.exeTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {article.readingTimeMinutes} {copy.labels.minRead}
            </span>
            {resolved.isTranslated && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#1D4B41] dark:text-[#C6F963]">
                  {copy.labels.reviewedTranslationBadge}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={openArticle}
            className="text-left block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2128B4]"
          >
            <h3 className="font-serif text-xl sm:text-2xl text-[#111618] dark:text-[#F6F3EB] group-hover:text-[#2128B4] dark:group-hover:text-[#E9E900] transition-colors leading-snug">
              {resolved.title}
            </h3>
          </button>
          <p className="mt-1.5 text-sm text-[#464C52] dark:text-[#A8B0BA] line-clamp-2 leading-relaxed">
            {resolved.shortDescription}
          </p>
          {linkedMeme && (
            <button
              type="button"
              onClick={openArticle}
              className="mt-2.5 inline-flex items-center gap-2 text-[11px] font-mono text-[#6422C9] dark:text-[#F46CE8] hover:underline"
            >
              {linkedMeme.imageUrl && (
                <img
                  src={linkedMeme.imageUrl}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 object-cover border border-[#111618]/25 dark:border-[#F6F3EB]/25 shrink-0"
                />
              )}
              <span className="truncate">Feat. meme: {linkedMeme.name}</span>
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={openArticle}
          aria-label={`Read ${resolved.title}`}
          className="shrink-0 mt-1 p-2 text-[#525960] hover:text-[#111618] dark:text-[#A1A6AF] dark:hover:text-[#E9E900] transition-colors"
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </article>
    );
  }

  if (variant === 'wide') {
    return (
      <Tilt3D maxTilt={2.5} scale={1.005} glareColor={`${dept.accentHex}1c`}>
        <article className="group grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm overflow-hidden">
        <div className="lg:col-span-6 overflow-hidden border-b-2 lg:border-b-0 lg:border-r-2 border-[#111618] dark:border-[#F6F3EB]/15">
          <button
            type="button"
            onClick={openArticle}
            className="block w-full h-full text-left"
            aria-label={`Read ${resolved.title}`}
          >
            <EditorialMedia article={article} aspectClass="aspect-[16/10] lg:h-full" />
          </button>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="h-2 w-full" style={{ backgroundColor: dept.accentHex }} aria-hidden="true" />
          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className={`font-semibold ${dept.accentTextClass}`}>{dept.exeTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {article.readingTimeMinutes} {copy.labels.minRead}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void toggleBookmark(article)}
                  aria-label={saved ? `Remove ${resolved.title} from reading list` : `Save ${resolved.title} to reading list`}
                  className={`p-1.5 -mr-1.5 transition-colors ${
                    saved
                      ? 'text-[#6422C9] dark:text-[#E9E900]'
                      : 'text-[#525960] dark:text-[#A1A6AF] hover:text-[#111618] dark:hover:text-[#E9E900]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button type="button" onClick={openArticle} className="text-left block w-full">
                <h3 className="font-serif text-2xl sm:text-3xl leading-[1.16] text-[#111618] dark:text-[#F6F3EB] group-hover:text-[#2128B4] dark:group-hover:text-[#E9E900] transition-colors">
                  {resolved.title}
                </h3>
              </button>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
                {resolved.shortDescription}
              </p>

              <p className="mt-4 pt-3 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 font-serif italic text-sm text-[#464C52] dark:text-[#A8B0BA]">
                “{resolved.sections.pullQuote}”
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 flex items-center justify-between gap-2">
              <span className="text-xs text-[#525960] dark:text-[#A1A6AF] truncate">
                {article.author}
              </span>
              <button
                type="button"
                onClick={openArticle}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#111618] dark:text-[#F6F3EB] hover:text-[#2128B4] dark:hover:text-[#E9E900] whitespace-nowrap shrink-0"
              >
                <span>{copy.labels.readArticle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </article>
      </Tilt3D>
    );
  }

  const isTinted = variant === 'tinted';

  return (
    <Tilt3D maxTilt={4} scale={1.008} glareColor={`${dept.accentHex}1e`} className="flex h-full">
      <article
        className={`group flex flex-col w-full border-2 border-[#111618] dark:border-[#F6F3EB]/18 overflow-hidden ${
          isTinted
            ? `${dept.accentBgClass} zine-shadow-sm`
            : 'bg-white dark:bg-[#171A20]'
        }`}
      >
      {/* Colour-coded department stripe */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: dept.accentHex }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={openArticle}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2128B4]"
      >
        <EditorialMedia article={article} aspectClass="aspect-[4/3]" />
      </button>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
              <span className={`font-semibold ${dept.accentTextClass}`}>{dept.exeTitle}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {article.readingTimeMinutes} {copy.labels.minRead}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void toggleBookmark(article)}
              aria-label={
                saved
                  ? `Remove ${resolved.title} from reading list`
                  : `Save ${resolved.title} to reading list`
              }
              className={`p-1.5 -mr-1.5 transition-colors ${
                saved
                  ? 'text-[#6422C9] dark:text-[#E9E900]'
                  : 'text-[#525960] dark:text-[#A1A6AF] hover:text-[#111618] dark:hover:text-[#E9E900]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <button
            type="button"
            onClick={openArticle}
            className="text-left block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2128B4]"
          >
            <h3 className="font-serif text-2xl leading-[1.2] text-[#111618] dark:text-[#F6F3EB] group-hover:text-[#2128B4] dark:group-hover:text-[#E9E900] transition-colors">
              {resolved.title}
            </h3>
          </button>

          <p className="mt-2.5 text-sm leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
            {resolved.shortDescription}
          </p>

          {/* Subtle Linked Visual Meme Preview */}
          {linkedMeme && (
            <button
              type="button"
              onClick={openArticle}
              className="mt-4 w-full flex items-center gap-3 p-2.5 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/20 dark:border-[#F6F3EB]/16 hover:border-[#6422C9] dark:hover:border-[#F46CE8] transition-colors text-left"
            >
              {linkedMeme.imageUrl && (
                <img
                  src={linkedMeme.imageUrl}
                  alt={linkedMeme.imageAlt || linkedMeme.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-11 h-9 object-cover object-top border border-[#111618]/20 dark:border-[#F6F3EB]/20 shrink-0 bg-[#111618]"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] tracking-wider text-[#6422C9] dark:text-[#F46CE8]">
                  MEME INSIDE
                </p>
                <p className="text-xs font-display font-semibold text-[#111618] dark:text-[#F6F3EB] truncate">
                  {linkedMeme.name}
                </p>
              </div>
            </button>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 flex items-center justify-between gap-2">
          <div className="text-xs text-[#525960] dark:text-[#A1A6AF] truncate">
            <span>{article.author}</span>
            {language !== article.originalLanguage && !resolved.isTranslated && (
              <span className="ml-2 font-mono text-[11px] text-[#8E2A0B] dark:text-[#FF8A00]">
                · Original: EN
              </span>
            )}
            {resolved.isTranslated && (
              <span className="ml-2 font-mono text-[11px] text-[#1D4B41] dark:text-[#C6F963]">
                · {language.toUpperCase()} Reviewed
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={openArticle}
            className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#111618] dark:text-[#F6F3EB] hover:text-[#2128B4] dark:hover:text-[#E9E900] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.labels.readArticle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
    </Tilt3D>
  );
}

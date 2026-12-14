import { ArrowRight, ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { DEPARTMENTS } from '../data/departments';
import { AUTHENTIC_MEMES, MEME_DRIVE_FOLDER_URL, getMemeById } from '../data/memes';
import { CURATED_REDDIT_JOKES } from '../data/redditJokes';
import { UI_COPY } from '../data/i18n';
import { useApp } from '../context/AppContext';
import { getArticleInLanguage } from '../utils/editorialLogic';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialMedia } from '../components/EditorialMedia';
import { MemeDossierCard } from '../components/MemeDossierCard';
import { InlineRedditJoke } from '../components/InlineRedditJoke';
import { NewsletterSection } from '../components/NewsletterSection';
import { Tilt3D } from '../components/Tilt3D';
import {
  DoodleSpark,
  GraphicPatternBand,
  HeadlineUnderline,
  SectionDivider,
} from '../components/GraphicAccents';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSurpriseMe: () => void;
}

export function HomePage({ onNavigate, onSurpriseMe }: HomePageProps) {
  const { language } = useApp();
  const copy = UI_COPY[language];

  const editorsPick = ARTICLES.find((a) => a.isEditorsPick) ?? ARTICLES[0];
  const resolvedPick = getArticleInLanguage(editorsPick, language);
  const editorsPickMeme = getMemeById(editorsPick.memeId);
  const latestDiscoveries = ARTICLES.filter((a) => !a.isEditorsPick && !a.isDeepDive);
  const deepDives = ARTICLES.filter((a) => a.isDeepDive);
  const featuredMeme = AUTHENTIC_MEMES[0];

  const memeCardAccents = [
    { top: '#FF8A00', ink: '#4D0F1E' },
    { top: '#00D6F0', ink: '#2128B4' },
    { top: '#C6F963', ink: '#264942' },
  ];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 sm:space-y-20">
      {/* A. ASYMMETRICAL GEN-Z EDITORIAL HERO */}
      <section aria-labelledby="hero-heading" className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-8 border-b border-[#111618]/18 dark:border-[#F6F3EB]/16 text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">
          <span className="inline-flex items-center gap-2 font-semibold text-[#111618] dark:text-[#F6F3EB]">
            <DoodleSpark color="#FF8A00" className="w-4 h-4 shrink-0" />
            <span>{copy.hero.statusLabel}</span>
          </span>
          <span>EN · हिं · ગુ · বাং · NEW DELHI &amp; EVERYWHERE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-wide text-[#2128B4] dark:text-[#00D6F0]">
                <span>{copy.hero.supportingTagline}</span>
              </p>

              <div className="space-y-2">
                <h1
                  id="hero-heading"
                  className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.03] tracking-tight text-[#111618] dark:text-[#F6F3EB]"
                >
                  {copy.hero.headline}
                </h1>
                <HeadlineUnderline color="#E9E900" className="w-56 sm:w-72 h-3.5" />
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#373E45] dark:text-[#C5CBD2] max-w-xl">
                {copy.hero.description}
              </p>
            </div>

            <div className="space-y-7">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/explore')}
                  className="zine-lift inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-sm font-display font-bold hover:bg-[#C6F963] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.exploreCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onSurpriseMe}
                  className="zine-lift inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/30 text-[#111618] dark:text-[#F6F3EB] text-sm font-display font-bold hover:bg-[#00D6F0] hover:text-[#111618] hover:border-[#111618] transition-colors whitespace-nowrap shrink-0"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>{copy.hero.surpriseCta}</span>
                </button>
              </div>

              {/* Colour-coded Editorial Fact Strip */}
              <div className="pt-5 border-t border-[#111618]/15 dark:border-[#F6F3EB]/15 grid grid-cols-1 min-[390px]:grid-cols-3 gap-2.5 sm:gap-4 text-xs">
                <div className="p-2.5 sm:p-3 bg-[#FFF2E0] dark:bg-[#4D0F1E]/35 border border-[#111618]/15 dark:border-[#FF8A00]/30">
                  <p className="font-mono text-[10px] sm:text-[11px] text-[#8E2A0B] dark:text-[#FF8A00]">ESSAYS</p>
                  <p className="font-serif text-base sm:text-xl text-[#111618] dark:text-[#F6F3EB] tabular-nums mt-0.5 whitespace-nowrap">
                    {ARTICLES.length} Editions
                  </p>
                </div>
                <div className="p-2.5 sm:p-3 bg-[#E5F9FC] dark:bg-[#2128B4]/35 border border-[#111618]/15 dark:border-[#00D6F0]/30">
                  <p className="font-mono text-[10px] sm:text-[11px] text-[#1B239E] dark:text-[#00D6F0]">LANGUAGES</p>
                  <p className="font-serif text-base sm:text-xl text-[#111618] dark:text-[#F6F3EB] mt-0.5 whitespace-nowrap">
                    4 Scripts
                  </p>
                </div>
                <div className="p-2.5 sm:p-3 bg-[#FDEBFB] dark:bg-[#6422C9]/35 border border-[#111618]/15 dark:border-[#F46CE8]/30">
                  <p className="font-mono text-[10px] sm:text-[11px] text-[#6422C9] dark:text-[#F46CE8]">MEME POLICY</p>
                  <p className="font-serif text-base sm:text-xl text-[#111618] dark:text-[#F6F3EB] mt-0.5 whitespace-nowrap">
                    100% Real
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Framed Hero Desk Photograph with Acid Lime + Forest Pattern Ribbon */}
          <div className="lg:col-span-5 flex flex-col perspective-1000">
            <Tilt3D maxTilt={3} scale={1.005} className="flex-1 flex flex-col">
              <figure className="flex-1 flex flex-col bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/25 zine-shadow overflow-hidden">
                <GraphicPatternBand
                  pattern="diagonal-stripes"
                  primaryHex="#264942"
                  secondaryHex="#C6F963"
                  className="w-full h-11 border-b-2 border-[#111618]"
                />
                <div className="relative flex-1 min-h-[260px] lg:min-h-[360px] overflow-hidden bg-[#171A20]">
                  <img
                    src="/assets/editorial/lodhi-art-mural-delhi.webp"
                    alt="Vibrant street mural of a photographer on a pastel residential block in Lodhi Art District, New Delhi, with children walking past a painted handcart"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover contrast-[1.04] saturate-[1.08]"
                  />
                  <span className="absolute top-3 left-3 bg-[#E9E900] text-[#111618] border border-[#111618] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase">
                    NEW DELHI · STREET PRESS
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 bg-[#111618]/85 text-[#FAF7F0] border border-[#FAF7F0]/20 px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase">
                    PHOTO · SOURABH BISWAS / COMMONS
                  </span>
                </div>
                <figcaption className="px-5 py-3.5 bg-[#EFFCE0] dark:bg-[#171A20] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#1D4B41] dark:text-[#C6F963] border-t-2 border-[#111618] dark:border-[#F6F3EB]/15">
                  <span>LODHI ART DISTRICT · INDIC CULTURE &amp; IDEAS</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/studio')}
                    className="text-[#111618] dark:text-[#E9E900] hover:underline font-bold"
                  >
                    Open Studio →
                  </button>
                </figcaption>
              </figure>
            </Tilt3D>
          </div>
        </div>
      </section>

      {/* PROMINENT r/Jokes WARM-UP STRIP — IMMEDIATELY VISIBLE BELOW HERO */}
      <InlineRedditJoke
        jokes={CURATED_REDDIT_JOKES}
        accentHex="#FF8A00"
        label="r/Jokes DAILY INTERMISSION · SERIOUS TOPICS, UNSERIOUS INTERNET"
        variant="banner"
        onNavigate={onNavigate}
      />

      <SectionDivider variant="squiggle" accentColor="#FF8A00" />

      {/* B. EDITOR'S PICK — CORAL + DARK NAVY LEAD FEATURE */}
      <section aria-labelledby="editors-pick-heading">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#8E2A0B] dark:text-[#F78C80] mb-1">
              NEW DISCOVERY · LEAD FEATURE
            </p>
            <h2 id="editors-pick-heading" className="font-serif text-3xl sm:text-4xl text-[#111618] dark:text-[#F6F3EB]">
              {copy.sections.editorsPick}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/department/politics')}
            className="text-xs font-mono font-semibold text-[#4D0F1E] dark:text-[#FF8A00] hover:underline whitespace-nowrap"
          >
            POLITICS.exe →
          </button>
        </div>

        <article className="group bg-[#252038] text-[#FAF7F0] border-2 border-[#111618] dark:border-[#F78C80]/35 zine-shadow overflow-hidden">
          <GraphicPatternBand
            pattern="coral-zigzag"
            primaryHex="#252038"
            secondaryHex="#F78C80"
            className="w-full h-9 border-b border-[#F78C80]/30"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 overflow-hidden border-b-2 lg:border-b-0 lg:border-r-2 border-[#111618]">
              <button
                type="button"
                onClick={() => onNavigate(`/article/${editorsPick.slug}`)}
                className="block w-full h-full text-left"
                aria-label={`Read Editor's Pick: ${resolvedPick.title}`}
              >
                <EditorialMedia article={editorsPick} aspectClass="aspect-[4/3] lg:h-full" priority />
              </button>
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#D3CFE0] mb-4">
                  <span className="text-[#F78C80] font-semibold">POLITICS.exe</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {editorsPick.readingTimeMinutes} {copy.labels.minRead}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{editorsPick.author}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/article/${editorsPick.slug}`)}
                  className="text-left block"
                >
                  <h3 className="font-serif text-3xl sm:text-[2.15rem] leading-[1.14] text-[#FAF7F0] group-hover:text-[#F78C80] transition-colors">
                    {resolvedPick.title}
                  </h3>
                </button>
                <p className="mt-4 text-base leading-relaxed text-[#D8D3E6]">
                  {resolvedPick.subtitle}
                </p>
                <p className="mt-4 text-sm italic font-serif text-[#F78C80] border-t border-[#FAF7F0]/15 pt-4">
                  “{resolvedPick.sections.pullQuote}”
                </p>

                {editorsPickMeme && (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/article/${editorsPick.slug}`)}
                    className="mt-5 w-full flex items-center gap-3 p-2.5 bg-[#181426] border border-[#F78C80]/40 hover:border-[#E9E900] transition-colors text-left"
                  >
                    {editorsPickMeme.imageUrl && (
                      <img
                        src={editorsPickMeme.imageUrl}
                        alt={editorsPickMeme.imageAlt || editorsPickMeme.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-10 object-cover object-top border border-[#F78C80]/30 shrink-0 bg-[#111618]"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-[#E9E900]">
                        MEME INSIDE THIS ESSAY
                      </p>
                      <p className="text-xs font-display font-semibold text-[#FAF7F0] truncate">
                        {editorsPickMeme.name}
                      </p>
                    </div>
                  </button>
                )}
              </div>

              <div className="mt-8 pt-4 border-t border-[#FAF7F0]/15 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#B7B0CB]">
                  Includes reviewed HI &amp; BN editions
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/article/${editorsPick.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F78C80] text-[#111618] text-xs font-display font-bold hover:bg-[#E9E900] transition-colors whitespace-nowrap"
                >
                  <span>{copy.labels.readArticle}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </section>

      <SectionDivider variant="loops" accentColor="#00D6F0" />

      {/* C. EXPLORE DEPARTMENTS — 6 DISTINCT MULTI-COLOUR GRAPHIC CARDS */}
      <section aria-labelledby="departments-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#6422C9] dark:text-[#C69CE3] mb-1">
              SIX EDITORIAL DESKS · SIX COLOUR WORLDS
            </p>
            <h2 id="departments-heading" className="font-serif text-3xl sm:text-4xl text-[#111618] dark:text-[#F6F3EB]">
              {copy.sections.exploreDepartments}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/explore')}
            className="text-xs font-mono font-semibold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
          >
            Browse complete archive →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept, idx) => {
            const targetPath =
              dept.slug === 'play'
                ? '/play'
                : dept.slug === 'meme'
                ? '/memes'
                : `/department/${dept.slug}`;
            return (
              <Tilt3D
                key={dept.slug}
                maxTilt={4}
                scale={1.01}
                glareColor={`${dept.accentHex}20`}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(targetPath)}
                  className="group w-full text-left bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm flex flex-col justify-between overflow-hidden"
                >
                  <div className="w-full">
                    <div className="relative border-b-2 border-[#111618]">
                      <GraphicPatternBand
                        pattern={dept.patternType}
                        primaryHex={dept.accentHex}
                        secondaryHex={dept.secondaryHex}
                        className="w-full h-24"
                      />
                      <span
                        className="absolute top-3 left-3 font-mono text-[10px] font-semibold tracking-wider px-2 py-0.5 border border-[#111618]"
                        style={{ backgroundColor: '#FAF7F0', color: '#111618' }}
                      >
                        0{idx + 1} · {dept.editorialTag}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#111618] dark:text-[#F6F3EB] group-hover:underline decoration-2 underline-offset-4">
                        {dept.exeTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#373E45] dark:text-[#C5CBD2]">
                        {dept.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="px-5 sm:px-6 py-3.5 border-t border-[#111618]/14 dark:border-[#F6F3EB]/14 flex items-center justify-between text-xs font-display font-bold text-[#111618] dark:text-[#F6F3EB]"
                    style={{ backgroundColor: 'transparent' }}
                  >
                    <span className={dept.accentTextClass}>{dept.subtitle}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#111618] dark:text-[#E9E900]" />
                  </div>
                </button>
              </Tilt3D>
            );
          })}
        </div>
      </section>

      <SectionDivider variant="zigzag" accentColor="#6422C9" />

      {/* D. LATEST DISCOVERIES — ASYMMETRICAL VARIED CARD LAYOUT */}
      <section aria-labelledby="latest-heading" className="space-y-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4B41] dark:text-[#C6F963] mb-1">
              KNOWLEDGE LOADED · RECENT ESSAYS
            </p>
            <h2 id="latest-heading" className="font-serif text-3xl sm:text-4xl text-[#111618] dark:text-[#F6F3EB]">
              {copy.sections.latestDiscoveries}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/explore')}
            className="text-xs font-mono font-semibold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
          >
            Filter by topic &amp; tag →
          </button>
        </div>

        {/* Lead Horizontal Feature Essay (Breaks grid uniformity) */}
        {latestDiscoveries[0] && (
          <ArticleCard
            article={latestDiscoveries[0]}
            onNavigate={onNavigate}
            variant="wide"
          />
        )}

        {/* Varied 3-column spread (2 complete rows of 3) alternating crisp paper & department-tinted zine cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestDiscoveries.slice(1, 7).map((article, idx) => (
            <ArticleCard
              key={article.id}
              article={article}
              onNavigate={onNavigate}
              variant={idx % 3 === 1 ? 'tinted' : 'standard'}
            />
          ))}
        </div>

        {/* Closing Wide Feature Essay (Eliminates orphan 7th card & frames the Meme Showcase below) */}
        {latestDiscoveries[7] && (
          <ArticleCard
            article={latestDiscoveries[7]}
            onNavigate={onNavigate}
            variant="wide"
          />
        )}
      </section>

      {/* E. THE MEME CONNECTION — PINK + VIOLET SIGNATURE SHOWCASE */}
      <section
        aria-labelledby="meme-connection-heading"
        className="p-6 sm:p-8 lg:p-10 bg-[#FDEBFB] dark:bg-[#1A1328] border-2 border-[#111618] dark:border-[#F46CE8]/35 zine-shadow space-y-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#6422C9]/25 dark:border-[#F46CE8]/25 pb-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#6422C9] dark:text-[#F46CE8]">
              MEME.exe · CURATED GOOGLE DRIVE MEME ARCHIVE
            </p>
            <h2 id="meme-connection-heading" className="font-serif text-3xl sm:text-4xl text-[#111618] dark:text-[#F6F3EB]">
              {copy.sections.memeConnection}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-semibold">
            <a
              href={MEME_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6422C9] dark:text-[#F46CE8] hover:underline"
            >
              Open Drive Library ↗
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/memes')}
              className="px-3.5 py-2 bg-[#6422C9] text-white hover:bg-[#111618] transition-colors"
            >
              Browse Live Drive Vault →
            </button>
          </div>
        </div>

        <MemeDossierCard
          meme={featuredMeme}
          onOpenArticle={(slug) => onNavigate(`/article/${slug}`)}
        />

        {/* Visual Meme Strip: 3 More Authentic Drive Memes with distinct accent bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AUTHENTIC_MEMES.slice(1, 4).map((m, idx) => {
            const accent = memeCardAccents[idx % memeCardAccents.length];
            return (
              <article
                key={m.id}
                className="group zine-lift bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="h-2 w-full" style={{ backgroundColor: accent.top }} aria-hidden="true" />
                  {m.imageUrl && (
                    <button
                      type="button"
                      onClick={() => onNavigate('/memes')}
                      className="relative block w-full aspect-[4/3] bg-[#111618] overflow-hidden border-b-2 border-[#111618] text-left"
                    >
                      <img
                        src={m.imageUrl}
                        alt={m.imageAlt || m.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {m.memeCaptions?.top && (
                        <div className="absolute top-2 inset-x-2 bg-[#111618]/92 text-[#FAF7F0] px-2 py-1 text-[10px] font-display font-bold uppercase tracking-wide text-center leading-tight">
                          {m.memeCaptions.top}
                        </div>
                      )}
                      {m.memeCaptions?.bottom && (
                        <div className="absolute bottom-2 inset-x-2 bg-[#E9E900] text-[#111618] border border-[#111618] px-2 py-1 text-[10px] font-display font-bold uppercase tracking-wide text-center leading-tight">
                          {m.memeCaptions.bottom}
                        </div>
                      )}
                    </button>
                  )}

                  <div className="p-5">
                    <p className="font-mono text-[11px] font-semibold text-[#6422C9] dark:text-[#F46CE8]">
                      MEME.exe · AUTHENTIC TEMPLATE
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#111618] dark:text-[#F6F3EB] leading-snug">
                      {m.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-display font-bold text-[#373E45] dark:text-[#D1D6DC]">
                      Explains: {m.connectedConcept}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#525960] dark:text-[#A1A6AF] line-clamp-2">
                      {m.sceneExcerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 flex items-center justify-between text-xs font-display font-bold">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/article/${m.relatedArticleSlug}`)}
                    className="text-[#111618] dark:text-[#F6F3EB] hover:text-[#6422C9] dark:hover:text-[#F46CE8] inline-flex items-center gap-1"
                  >
                    <span>Read concept essay</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/memes')}
                    className="font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF] hover:underline"
                  >
                    Dossier
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="pt-2 border-t border-[#6422C9]/20 dark:border-[#F46CE8]/20 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <span className="text-[#525960] dark:text-[#C5CBD2]">
            Want pure wordplay &amp; community punchlines alongside memes?
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/jokes')}
            className="text-[#9A3412] dark:text-[#FF8A00] hover:underline font-bold"
          >
            Jump to the r/Jokes Desk ({CURATED_REDDIT_JOKES.length}+) →
          </button>
        </div>
      </section>

      <SectionDivider variant="squiggle" accentColor="#1CE876" />

      {/* F. DEEP DIVE — MINT GREEN + SKY BLUE MONOGRAPHS */}
      <section aria-labelledby="deep-dive-heading">
        <div className="mb-8 border-2 border-[#111618] dark:border-[#1CE876]/30 bg-[#E8F8F5] dark:bg-[#0D211D] overflow-hidden">
          <GraphicPatternBand
            pattern="wave-ribbon"
            primaryHex="#8AD8FF"
            secondaryHex="#1CE876"
            className="w-full h-10 border-b-2 border-[#111618]"
          />
          <div className="px-6 py-5 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#0B5A42] dark:text-[#1CE876] mb-1">
                LONG-FORM MONOGRAPHS · 12–14 MIN READS
              </p>
              <h2 id="deep-dive-heading" className="font-serif text-3xl sm:text-4xl text-[#111618] dark:text-[#F6F3EB]">
                {copy.sections.deepDive}
              </h2>
            </div>
            <span className="font-mono text-xs text-[#0B5A42] dark:text-[#8AD8FF]">
              MINT &amp; SKY SERIES · VERIFIED CITATIONS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Deep Dive Feature */}
          {deepDives[0] && (
            <div className="lg:col-span-7">
              <ArticleCard article={deepDives[0]} onNavigate={onNavigate} variant="tinted" />
            </div>
          )}

          {/* Secondary Deep Dive Stack */}
          <div className="lg:col-span-5 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm px-6 py-2">
            {deepDives.slice(1).map((article) => (
              <ArticleCard key={article.id} article={article} onNavigate={onNavigate} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* G. PLAY.exe (BRIGHT YELLOW + NEAR-BLACK) & EDITORIAL STUDIO (ELECTRIC CYAN + DEEP BLUE) */}
      <section aria-labelledby="play-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* PLAY.exe: Bright Yellow + Near-Black */}
          <div className="lg:col-span-7 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow flex flex-col justify-between overflow-hidden">
            <div>
              <GraphicPatternBand
                pattern="zigzag"
                primaryHex="#111618"
                secondaryHex="#E9E900"
                className="w-full h-11 border-b-2 border-[#111618]"
              />
              <div className="p-7 sm:p-8">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#111618]/80 mb-2">
                  INTERACTIVE KNOWLEDGE CHALLENGES
                </p>
                <h2 id="play-heading" className="font-serif text-3xl sm:text-4xl text-[#111618]">
                  {copy.sections.playExe}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#111618]/85 max-w-xl leading-relaxed">
                  Test your instincts on cognitive biases, constitutional landmarks, political philosophy, myth-busting dossiers, interactive historical timelines, and concept flashcards.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-display">
                  {[
                    { title: 'Identify the Cognitive Bias', sub: '5 everyday scenarios', tab: 'quizzes' },
                    { title: 'Indian Constitution Quiz', sub: 'Basic Structure & Articles', tab: 'quizzes' },
                    { title: 'Myth vs Fact Desk', sub: '6 viral claims verified', tab: 'myths' },
                    { title: 'Interactive Timelines & Flashcards', sub: '1946–2026 milestones', tab: 'timelines' },
                  ].map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => onNavigate(`/play?tab=${item.tab}`)}
                      className="zine-lift text-left p-4 bg-[#FAF7F0] text-[#111618] border-2 border-[#111618] hover:bg-white transition-colors"
                    >
                      <p className="font-bold">{item.title}</p>
                      <p className="text-xs text-[#464C52] mt-1">{item.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-7 sm:px-8 py-4 bg-[#111618] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-[#D1D6DC]">
                Scores sync to your reader profile when signed in
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/play')}
                className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#E9E900] hover:underline"
              >
                <span>Launch PLAY.exe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Editorial Studio: Electric Cyan + Deep Blue */}
          <div className="lg:col-span-5 bg-[#2128B4] text-[#FAF7F0] border-2 border-[#111618] zine-shadow flex flex-col justify-between overflow-hidden">
            <div>
              <GraphicPatternBand
                pattern="globe-loops"
                primaryHex="#2128B4"
                secondaryHex="#00D6F0"
                className="w-full h-14 border-b-2 border-[#00D6F0]/40"
              />
              <div className="p-7 sm:p-8">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#00D6F0] mb-2">
                  VISUAL &amp; RESEARCH WORKBENCH
                </p>
                <h3 className="font-serif text-3xl text-[#FAF7F0]">
                  Editorial Studio &amp; Desk
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D8DCFA]">
                  Edit layered editorial SVG diagrams (toggle and reorder vector groups, edit labels live, restyle fills, and export .svg), run high-thinking inquiries, and manage article drafts with verified meme citations.
                </p>
              </div>
            </div>

            <div className="px-7 sm:px-8 pb-8 space-y-3">
              <button
                type="button"
                onClick={() => onNavigate('/studio')}
                className="zine-lift w-full inline-flex items-center justify-between px-5 py-3.5 bg-[#00D6F0] text-[#111618] border-2 border-[#111618] text-sm font-display font-bold hover:bg-[#E9E900] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Open Layered SVG &amp; Inquiry Studio</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onSurpriseMe}
                className="w-full inline-flex items-center justify-between px-5 py-3 border-2 border-[#00D6F0]/55 text-sm font-display font-semibold text-[#FAF7F0] hover:bg-[#00D6F0]/15 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Shuffle className="w-4 h-4" />
                  <span>RANDOM ACCESS · Surprise me</span>
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* H. NEWSLETTER (CORAL + DARK NAVY) */}
      <NewsletterSection />
    </div>
  );
}

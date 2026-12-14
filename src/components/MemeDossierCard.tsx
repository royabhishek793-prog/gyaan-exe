import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import type { AuthenticMeme } from '../types/editorial';
import { GraphicPatternBand } from './GraphicAccents';

interface MemeDossierCardProps {
  meme: AuthenticMeme;
  onOpenArticle?: (slug: string) => void;
  compact?: boolean;
}

export function MemeDossierCard({
  meme,
  onOpenArticle,
  compact = false,
}: MemeDossierCardProps) {
  const [showAnnotations, setShowAnnotations] = useState(true);

  const hasCaptions = Boolean(
    meme.memeCaptions &&
      (meme.memeCaptions.top ||
        meme.memeCaptions.bottom ||
        (meme.memeCaptions.callouts && meme.memeCaptions.callouts.length > 0))
  );

  return (
    <section
      aria-label={`Authentic meme reference: ${meme.name}`}
      className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F46CE8]/30 overflow-hidden"
    >
      {/* Pink + Violet Sunburst Pattern Header */}
      <GraphicPatternBand
        pattern="sunburst-rays"
        primaryHex="#F46CE8"
        secondaryHex="#6422C9"
        className="w-full h-7 border-b-2 border-[#111618]"
      />

      <div className="px-6 py-3.5 bg-[#6422C9] text-[#FAF7F0] border-b-2 border-[#111618] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono">
          <ShieldCheck className="w-4 h-4 text-[#E9E900]" />
          <span className="font-semibold">MEME.exe · VERIFIED AUTHENTIC MEME</span>
          {meme.imageLicense && (
            <span className="hidden sm:inline text-[#F6D3F4]">
              · {meme.imageLicense}
            </span>
          )}
        </div>
        <span className="text-xs font-mono text-[#F6D3F4]">
          {meme.approximateOriginDate}
        </span>
      </div>

      <div className={`p-6 ${compact ? '' : 'lg:p-8'} grid grid-cols-1 lg:grid-cols-12 gap-8`}>
        {/* Left: Authentic Visual Meme Frame + Editorial Captions */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618] dark:border-[#F6F3EB]/18 overflow-hidden">
          {meme.imageUrl ? (
            <div className="relative bg-[#111618] border-b-2 border-[#111618]">
              <div className="w-full overflow-hidden flex items-center justify-center bg-[#111618]">
                <div className="relative inline-block max-w-full">
                  <img
                    src={meme.imageUrl}
                    alt={meme.imageAlt || meme.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="block max-h-[420px] w-auto max-w-full"
                  />

                  {/* Non-destructive GYAAN.exe Meme Caption & Callout Overlay */}
                  {showAnnotations && meme.memeCaptions && (
                    <div
                      className="absolute inset-0 pointer-events-none flex flex-col justify-between p-2 sm:p-2.5"
                      aria-label="Editorial meme caption"
                    >
                      {meme.memeCaptions.top ? (
                        <div className="bg-[#111618]/92 text-[#FAF7F0] border border-[#FAF7F0]/30 px-2.5 py-1 text-center font-display font-bold text-[10px] sm:text-xs tracking-wide uppercase leading-snug shadow-sm">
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
                        <div className="bg-[#E9E900] text-[#111618] border-2 border-[#111618] px-2.5 py-1 text-center font-display font-bold text-[10px] sm:text-xs tracking-wide uppercase leading-snug shadow-sm">
                          {meme.memeCaptions.bottom}
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Image Control Strip */}
              <div className="px-3.5 py-2 bg-[#111618] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                <span className="truncate text-[#C5CBD2]">
                  {meme.imageCredit || meme.imageLicense}
                </span>
                {hasCaptions && (
                  <button
                    type="button"
                    onClick={() => setShowAnnotations((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-[#E9E900] hover:underline whitespace-nowrap shrink-0"
                  >
                    {showAnnotations ? (
                      <>
                        <EyeOff className="w-3 h-3" />
                        <span>Clean template</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3 h-3" />
                        <span>Show meme caption</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="p-5 bg-[#111618] text-[#FAF7F0] border-b border-[#FAF7F0]/14">
              <p className="font-mono text-[10px] tracking-widest text-[#E9E900] mb-2">
                ARCHIVAL BROADCAST CITATION
              </p>
              <p className="font-serif text-lg italic leading-relaxed text-[#FAF7F0]">
                “{meme.sceneExcerpt}”
              </p>
            </div>
          )}

          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#6422C9] dark:text-[#F46CE8] tracking-wider mb-1.5">
                DOCUMENTED CULTURAL REFERENCE
              </p>
              <h3 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB] leading-tight">
                {meme.name}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#373E45] dark:text-[#A8B0BA]">
                {meme.originalCulturalContext}
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 flex flex-wrap items-center gap-4 text-xs font-display font-semibold">
              <a
                href={meme.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#6422C9] dark:text-[#F46CE8] hover:underline"
              >
                <span>{meme.referenceSourceName}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              {meme.imageSourceUrl && (
                <a
                  href={meme.imageSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                >
                  <span>Google Drive File</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Concept Bridge & Structured Provenance Table */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#6422C9] dark:text-[#F46CE8] mb-1.5">
              CONNECTED INTELLECTUAL CONCEPT
            </p>
            <h4 className="font-display text-xl font-bold text-[#111618] dark:text-[#F6F3EB]">
              {meme.connectedConcept}
            </h4>
            <p className="mt-3 text-base leading-relaxed text-[#2A3036] dark:text-[#E5E2D9]">
              {meme.intellectualExplanation}
            </p>

            {/* Structured Provenance Metadata */}
            <dl className="mt-6 border-t border-[#111618]/14 dark:border-[#F6F3EB]/14 divide-y divide-[#111618]/10 dark:divide-[#F6F3EB]/10 text-xs">
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-mono text-[#525960] dark:text-[#A1A6AF]">Original media</dt>
                <dd className="sm:col-span-2 text-[#111618] dark:text-[#F6F3EB]">
                  {meme.originalMediaSource}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-mono text-[#525960] dark:text-[#A1A6AF]">Creator / Origin</dt>
                <dd className="sm:col-span-2 text-[#111618] dark:text-[#F6F3EB]">
                  {meme.originalCreator}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-mono text-[#525960] dark:text-[#A1A6AF]">Platform of origin</dt>
                <dd className="sm:col-span-2 text-[#111618] dark:text-[#F6F3EB]">
                  {meme.platformOfOrigin}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-mono text-[#525960] dark:text-[#A1A6AF]">Attribution</dt>
                <dd className="sm:col-span-2 text-[#111618] dark:text-[#F6F3EB]">
                  {meme.attribution}
                </dd>
              </div>
              <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="font-mono text-[#525960] dark:text-[#A1A6AF]">Archive status</dt>
                <dd className="sm:col-span-2 text-[#373E45] dark:text-[#C5CBD2]">
                  {meme.usageStatus}
                </dd>
              </div>
            </dl>
          </div>

          {onOpenArticle && (
            <div className="mt-6 pt-4 border-t border-[#111618]/14 dark:border-[#F6F3EB]/14 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">
                Zero AI-generated memes · Curated Drive archive
              </span>
              <button
                type="button"
                onClick={() => onOpenArticle(meme.relatedArticleSlug)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] text-xs font-display font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>Read full concept essay</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

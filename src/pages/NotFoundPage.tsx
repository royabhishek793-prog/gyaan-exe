import { ArrowLeft, Compass, Shuffle } from 'lucide-react';
import { GraphicPatternBand } from '../components/GraphicAccents';

interface NotFoundPageProps {
  missingPath: string;
  onNavigate: (path: string) => void;
  onSurpriseMe: () => void;
}

export function NotFoundPage({ missingPath, onNavigate, onSurpriseMe }: NotFoundPageProps) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#E9E900]/45 zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern="zigzag"
          primaryHex="#111618"
          secondaryHex="#E9E900"
          className="w-full h-12 border-b-2 border-[#111618]"
        />

        <div className="p-8 sm:p-12 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#E9E900] text-[#111618] border-2 border-[#111618] px-3 py-1 font-mono text-xs font-bold">
            <span>HTTP 404 · FILE_NOT_FOUND.exe</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] text-[#111618] dark:text-[#F6F3EB]">
            Even our editors haven’t written this one yet.
          </h1>

          <p className="text-base sm:text-lg text-[#373E45] dark:text-[#C5CBD2] leading-relaxed max-w-xl">
            We checked the newsroom archives for{' '}
            <code className="font-mono text-sm px-1.5 py-0.5 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#C6F963]">
              {missingPath || '/unknown'}
            </code>{' '}
            and came up empty. Good news: our actual essays, memes, and quizzes are one click away.
          </p>

          <svg viewBox="0 0 180 16" className="w-40 h-4" aria-hidden="true">
            <path
              d="M2 10 Q 16 2, 30 10 T 58 10 T 86 10 T 114 10 T 142 10 T 178 10"
              fill="none"
              stroke="#FF8A00"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="zine-lift inline-flex items-center gap-2 px-6 py-3 bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] border-2 border-[#111618] text-xs font-display font-bold hover:opacity-90 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Front Page</span>
            </button>

            <button
              type="button"
              onClick={onSurpriseMe}
              className="zine-lift inline-flex items-center gap-2 px-6 py-3 bg-[#C6F963] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#E9E900] transition-colors"
            >
              <Shuffle className="w-4 h-4" />
              <span>Surprise Me with an Essay</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/explore')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#FAF7F0] dark:bg-[#101216] text-[#111618] dark:text-[#F6F3EB] border-2 border-[#111618]/25 dark:border-[#F6F3EB]/25 text-xs font-display font-bold hover:border-[#111618] dark:hover:border-[#00D6F0] transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>Explore All Topics</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

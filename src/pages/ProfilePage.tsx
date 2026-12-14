import { ArrowUpRight, Bookmark, FileText, Layers, Loader2, LogIn, LogOut, Trash2, Trophy, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getDepartmentBySlug } from '../data/departments';
import { GraphicPatternBand } from '../components/GraphicAccents';

interface ProfilePageProps {
  onNavigate: (path: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const {
    user,
    authLoading,
    signIn,
    signOut,
    bookmarks,
    quizAttempts,
    svgProjects,
    deleteSvgProject,
    editorialDrafts,
    deleteEditorialDraft,
  } = useApp();

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Reader Header */}
      <header className="bg-[#C6F963] text-[#111618] border-2 border-[#111618] zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern="diagonal-stripes"
          primaryHex="#264942"
          secondaryHex="#C6F963"
          className="w-full h-11 border-b-2 border-[#111618]"
        />
        <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-bold tracking-wider text-[#1D4B41]">
              READER LIBRARY · PERSONAL ARCHIVE
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618]">
              {user ? `Welcome, ${user.displayName || 'GYAAN Reader'}` : 'Your Local Reading Desk'}
            </h1>
            <p className="text-sm sm:text-base text-[#111618]/85 max-w-2xl">
              {user
                ? `Signed in as ${user.email} — your bookmarks, PLAY.exe scores, Studio diagrams, and drafts sync securely to Firestore.`
                : 'Currently saved in your browser storage. Sign in with Google anytime to merge and sync your library across devices.'}
            </p>
          </div>

          <div className="shrink-0">
            {user ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#FAF7F0] border-2 border-[#111618] text-xs font-mono font-bold">
                  <UserCheck className="w-4 h-4 text-[#1D4B41]" />
                  <span>CLOUD SYNC ACTIVE</span>
                </span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111618] text-[#FAF7F0] text-xs font-display font-bold hover:bg-[#4D0F1E] transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signIn()}
                className="zine-lift inline-flex items-center gap-2 px-5 py-3 bg-[#111618] text-[#E9E900] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#2128B4] hover:text-white transition-colors disabled:opacity-60"
              >
                {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                <span>{authLoading ? 'Signing in…' : 'Sign in with Google & Sync'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'SAVED ESSAYS', count: bookmarks.length, icon: Bookmark, bg: 'bg-[#FFF2E0] dark:bg-[#4D0F1E]/35' },
          { label: 'QUIZ ATTEMPTS', count: quizAttempts.length, icon: Trophy, bg: 'bg-[#FCFCD4] dark:bg-[#E9E900]/15' },
          { label: 'SVG DIAGRAMS', count: svgProjects.length, icon: Layers, bg: 'bg-[#E5F9FC] dark:bg-[#2128B4]/35' },
          { label: 'CMS DRAFTS', count: editorialDrafts.length, icon: FileText, bg: 'bg-[#FDEBFB] dark:bg-[#6422C9]/35' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`p-5 border-2 border-[#111618] dark:border-[#F6F3EB]/20 ${stat.bg}`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#525960] dark:text-[#C5CBD2]">
                <span>{stat.label}</span>
                <Icon className="w-4 h-4 text-[#111618] dark:text-[#E9E900]" />
              </div>
              <p className="font-serif text-3xl text-[#111618] dark:text-[#F6F3EB] mt-2 tabular-nums">
                {stat.count}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Saved Articles */}
        <section className="lg:col-span-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#111618]/12 dark:border-[#F6F3EB]/12 pb-3">
            <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
              Saved Reading List
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/explore')}
              className="text-xs font-mono font-semibold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
            >
              Browse essays →
            </button>
          </div>

          {bookmarks.length === 0 ? (
            <p className="text-sm text-[#525960] dark:text-[#A1A6AF] py-4">
              No saved essays yet. Tap the bookmark icon on any article card or reader page to keep it here.
            </p>
          ) : (
            <ul className="divide-y divide-[#111618]/10 dark:divide-[#F6F3EB]/10">
              {bookmarks.map((item) => {
                const dept = getDepartmentBySlug(item.department);
                return (
                  <li key={item.articleSlug} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <span className={`font-mono text-[10px] font-bold ${dept.accentTextClass}`}>
                        {dept.exeTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/article/${item.articleSlug}`)}
                        className="block text-left font-serif text-lg text-[#111618] dark:text-[#F6F3EB] hover:text-[#2128B4] dark:hover:text-[#E9E900] truncate max-w-full"
                      >
                        {item.title}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/article/${item.articleSlug}`)}
                      aria-label={`Read ${item.title}`}
                      className="p-2 border border-[#111618]/20 dark:border-[#F6F3EB]/20 hover:bg-[#E9E900] hover:text-[#111618] shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Quiz Attempt History */}
        <section className="lg:col-span-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#111618]/12 dark:border-[#F6F3EB]/12 pb-3">
            <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
              PLAY.exe Quiz History
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/play')}
              className="text-xs font-mono font-semibold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
            >
              Launch PLAY.exe →
            </button>
          </div>

          {quizAttempts.length === 0 ? (
            <p className="text-sm text-[#525960] dark:text-[#A1A6AF] py-4">
              No completed quizzes yet. Test your instincts on cognitive biases or the Indian Constitution in PLAY.exe.
            </p>
          ) : (
            <ul className="divide-y divide-[#111618]/10 dark:divide-[#F6F3EB]/10">
              {quizAttempts.map((att) => {
                const pct = att.totalQuestions > 0 ? Math.round((att.score / att.totalQuestions) * 100) : 0;
                return (
                  <li key={att.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[#111618] dark:text-[#F6F3EB] truncate">
                        {att.quizTitle}
                      </p>
                      <p className="font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF]">
                        Quiz ID: {att.quizId}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-[#E9E900] text-[#111618] border border-[#111618] font-mono text-xs font-bold tabular-nums shrink-0">
                      {att.score}/{att.totalQuestions} ({pct}%)
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Saved SVG Diagrams */}
        <section className="lg:col-span-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#111618]/12 dark:border-[#F6F3EB]/12 pb-3">
            <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
              Saved Studio SVG Diagrams
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="text-xs font-mono font-semibold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
            >
              Open Studio →
            </button>
          </div>

          {svgProjects.length === 0 ? (
            <p className="text-sm text-[#525960] dark:text-[#A1A6AF] py-4">
              No saved diagrams yet. Customize any layered diagram in Studio and hit Save.
            </p>
          ) : (
            <ul className="space-y-3">
              {svgProjects.map((proj) => (
                <li
                  key={proj.id}
                  className="p-3.5 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/15 dark:border-[#F6F3EB]/15 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-[#111618] dark:text-[#F6F3EB] truncate">
                      {proj.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#525960] dark:text-[#A1A6AF] truncate">
                      {proj.topic}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate('/studio')}
                      className="px-2.5 py-1 bg-[#00D6F0] text-[#111618] text-[11px] font-mono font-bold border border-[#111618]"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteSvgProject(proj.id)}
                      aria-label={`Delete saved diagram ${proj.title}`}
                      className="p-1.5 text-[#525960] hover:text-[#B91C1C] dark:text-[#A1A6AF] dark:hover:text-[#FCA5A5]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Editorial CMS Drafts */}
        <section className="lg:col-span-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/20 zine-shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#111618]/12 dark:border-[#F6F3EB]/12 pb-3">
            <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
              Your CMS Drafts
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="text-xs font-mono font-semibold text-[#2128B4] dark:text-[#00D6F0] hover:underline"
            >
              Draft an essay →
            </button>
          </div>

          {editorialDrafts.length === 0 ? (
            <p className="text-sm text-[#525960] dark:text-[#A1A6AF] py-4">
              No drafts in your queue yet. Use the Editorial CMS Desk in Studio to pitch or draft a piece.
            </p>
          ) : (
            <ul className="space-y-3">
              {editorialDrafts.map((draft) => (
                <li
                  key={draft.id}
                  className="p-3.5 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/15 dark:border-[#F6F3EB]/15 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#6422C9] dark:text-[#F46CE8] uppercase">
                      {draft.department}.exe · {draft.status}
                    </p>
                    <p className="font-serif text-base text-[#111618] dark:text-[#F6F3EB] truncate">
                      {draft.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteEditorialDraft(draft.id)}
                    aria-label={`Delete draft ${draft.title}`}
                    className="p-1.5 text-[#525960] hover:text-[#B91C1C] dark:text-[#A1A6AF] dark:hover:text-[#FCA5A5] shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

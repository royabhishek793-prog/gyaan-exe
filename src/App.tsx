import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { HomePage } from './pages/HomePage';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ARTICLES } from './data/articles';
import { DEPARTMENTS } from './data/departments';
import { pickRandomArticle } from './utils/editorialLogic';
import { applyRouteSeoMeta } from './utils/seoMeta';
import { initEnhancedAnalyticsListeners, trackPageView } from './utils/analytics';
import type { DepartmentSlug } from './types/editorial';
import type { StaticPageSlug } from './pages/StaticEditorialPage';

const ExplorePage = lazy(() =>
  import('./pages/ExplorePage').then((m) => ({ default: m.ExplorePage }))
);
const ArticlePage = lazy(() =>
  import('./pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
const MemeArchivePage = lazy(() =>
  import('./pages/MemeArchivePage').then((m) => ({ default: m.MemeArchivePage }))
);
const PlayPage = lazy(() =>
  import('./pages/PlayPage').then((m) => ({ default: m.PlayPage }))
);
const StudioPage = lazy(() =>
  import('./pages/StudioPage').then((m) => ({ default: m.StudioPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const StaticEditorialPage = lazy(() =>
  import('./pages/StaticEditorialPage').then((m) => ({ default: m.StaticEditorialPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const VALID_DEPARTMENTS = new Set<string>([
  ...DEPARTMENTS.map((d) => d.slug),
  'culture',
]);

function getCurrentRoute(): string {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return hash.slice(1);
  }
  return window.location.pathname && window.location.pathname !== '/'
    ? window.location.pathname + window.location.search
    : '/';
}

function RouteFallback() {
  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 bg-white dark:bg-[#171A20] p-8 animate-pulse space-y-4">
        <div className="h-4 w-40 bg-[#111618]/10 dark:bg-[#F6F3EB]/10" />
        <div className="h-9 w-2/3 bg-[#111618]/10 dark:bg-[#F6F3EB]/10" />
        <div className="h-4 w-1/2 bg-[#111618]/10 dark:bg-[#F6F3EB]/10" />
      </div>
    </div>
  );
}

function AppStatusToasts() {
  const { appNotice, clearNotice, authError, clearAuthError } = useApp();
  const activeMessage = authError || appNotice?.message;
  if (!activeMessage) return null;

  const dismiss = () => {
    if (authError) clearAuthError();
    if (appNotice) clearNotice();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 max-w-sm bg-[#111618] text-[#FAF7F0] border-2 border-[#F78C80] px-4 py-3 zine-shadow-sm flex items-start gap-3 text-xs font-mono"
    >
      <span className="flex-1 leading-relaxed text-[#FAF7F0]">{activeMessage}</span>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notification"
        className="text-[#E9E900] hover:text-white shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function MagazineShell() {
  const [route, setRoute] = useState<string>(getCurrentRoute);
  const [searchOpen, setSearchOpen] = useState(false);

  // Normalize legacy #/... hash URLs into clean History API URLs on initial load
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const clean = window.location.hash.slice(1);
      window.history.replaceState(null, '', clean);
      setRoute(clean);
    }
  }, []);

  useEffect(() => {
    return initEnhancedAnalyticsListeners();
  }, []);

  useEffect(() => {
    const onRouteEvent = () => {
      setRoute(getCurrentRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onRouteEvent);
    window.addEventListener('popstate', onRouteEvent);
    return () => {
      window.removeEventListener('hashchange', onRouteEvent);
      window.removeEventListener('popstate', onRouteEvent);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!isTyping && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (window.location.pathname + window.location.search !== normalized || window.location.hash) {
      window.history.pushState(null, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const [pathname, searchStr] = route.split('?');
  const searchParams = new URLSearchParams(searchStr ?? '');

  useEffect(() => {
    applyRouteSeoMeta(pathname);
    trackPageView(route);
  }, [pathname, route]);

  const handleSurpriseMe = useCallback(() => {
    const currentSlug = pathname.startsWith('/article/')
      ? pathname.replace('/article/', '')
      : undefined;
    const picked = pickRandomArticle(ARTICLES, currentSlug);
    if (picked) {
      navigate(`/article/${picked.slug}`);
    }
  }, [navigate, pathname]);

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomePage onNavigate={navigate} onSurpriseMe={handleSurpriseMe} />;
    }

    if (pathname === '/explore') {
      return <ExplorePage key="explore-all" initialDepartment="all" onNavigate={navigate} />;
    }

    if (pathname.startsWith('/department/')) {
      const dept = pathname.replace('/department/', '');
      if (!VALID_DEPARTMENTS.has(dept)) {
        return (
          <NotFoundPage
            missingPath={pathname}
            onNavigate={navigate}
            onSurpriseMe={handleSurpriseMe}
          />
        );
      }
      if (dept === 'play') {
        return <PlayPage onNavigate={navigate} />;
      }
      if (dept === 'meme') {
        return <MemeArchivePage onNavigate={navigate} />;
      }
      return (
        <ExplorePage
          key={`dept-${dept}`}
          initialDepartment={dept as DepartmentSlug | 'culture'}
          onNavigate={navigate}
        />
      );
    }

    if (pathname.startsWith('/article/')) {
      const slug = pathname.replace('/article/', '');
      return (
        <ArticlePage
          slug={slug}
          onNavigate={navigate}
          onSurpriseMe={handleSurpriseMe}
        />
      );
    }

    if (pathname === '/jokes') {
      return (
        <MemeArchivePage
          key="memes-jokes"
          initialTab="jokes"
          onNavigate={navigate}
        />
      );
    }

    if (pathname === '/memes') {
      const tab = searchParams.get('tab');
      const initialTab =
        tab === 'dossiers' || tab === 'jokes' ? tab : 'drive';
      return (
        <MemeArchivePage
          key={`memes-${initialTab}`}
          initialTab={initialTab}
          onNavigate={navigate}
        />
      );
    }

    if (pathname === '/play') {
      const tab = searchParams.get('tab');
      const initialTab =
        tab === 'myths' || tab === 'timelines' || tab === 'flashcards'
          ? tab
          : 'quizzes';
      return <PlayPage key={`play-${initialTab}`} initialTab={initialTab} onNavigate={navigate} />;
    }

    if (pathname === '/studio') {
      return <StudioPage />;
    }

    if (pathname === '/profile') {
      return <ProfilePage onNavigate={navigate} />;
    }

    const staticPages: StaticPageSlug[] = [
      'about',
      'editorial-policy',
      'contact',
      'privacy',
    ];
    const cleanSlug = pathname.replace(/^\//, '') as StaticPageSlug;
    if (staticPages.includes(cleanSlug)) {
      return <StaticEditorialPage page={cleanSlug} onNavigate={navigate} />;
    }

    return (
      <NotFoundPage
        missingPath={pathname}
        onNavigate={navigate}
        onSurpriseMe={handleSurpriseMe}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] dark:bg-[#101216] text-[#111618] dark:text-[#F6F3EB] transition-colors duration-200">
      <Header
        currentPath={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>{renderPage()}</Suspense>
      </main>

      <Footer onNavigate={navigate} />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      <OfflineIndicator />
      <AppStatusToasts />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MagazineShell />
      </AppProvider>
    </ErrorBoundary>
  );
}

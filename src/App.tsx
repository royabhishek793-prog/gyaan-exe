import { useCallback, useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { ArticlePage } from './pages/ArticlePage';
import { MemeArchivePage } from './pages/MemeArchivePage';
import { PlayPage } from './pages/PlayPage';
import { StudioPage } from './pages/StudioPage';
import { StaticEditorialPage, type StaticPageSlug } from './pages/StaticEditorialPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ARTICLES } from './data/articles';
import { pickRandomArticle } from './utils/editorialLogic';
import { applyRouteSeoMeta } from './utils/seoMeta';
import type { DepartmentSlug } from './types/editorial';

function getCurrentRoute(): string {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return hash.slice(1);
  }
  return window.location.pathname && window.location.pathname !== '/'
    ? window.location.pathname + window.location.search
    : '/';
}

function MagazineShell() {
  const [route, setRoute] = useState<string>(getCurrentRoute);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getCurrentRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    const onPopState = () => {
      setRoute(getCurrentRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onPopState);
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
    window.location.hash = `#${normalized}`;
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const [pathname, searchStr] = route.split('?');
  const searchParams = new URLSearchParams(searchStr ?? '');

  useEffect(() => {
    applyRouteSeoMeta(pathname);
  }, [pathname]);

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
      const dept = pathname.replace('/department/', '') as DepartmentSlug | 'culture';
      if (dept === 'play') {
        return <PlayPage onNavigate={navigate} />;
      }
      if (dept === 'meme') {
        return <MemeArchivePage onNavigate={navigate} />;
      }
      return (
        <ExplorePage
          key={`dept-${dept}`}
          initialDepartment={dept}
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

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      <OfflineIndicator />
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

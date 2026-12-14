import { useState } from 'react';
import { Bookmark, Globe, Loader2, LogIn, LogOut, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES, UI_COPY } from '../data/i18n';
import type { LanguageCode } from '../types/editorial';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export function Header({ currentPath, onNavigate, onOpenSearch }: HeaderProps) {
  const { language, setLanguage, theme, toggleTheme, user, authLoading, signIn, signOut, bookmarks } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[language];

  const navItems = [
    { label: copy.nav.home, path: '/', accentHex: '#111618', darkAccentHex: '#E9E900' },
    { label: copy.nav.explore, path: '/explore', accentHex: '#2128B4', darkAccentHex: '#00D6F0' },
    { label: copy.nav.politics, path: '/department/politics', accentHex: '#FF8A00', darkAccentHex: '#FF8A00' },
    { label: copy.nav.psychology, path: '/department/mind', accentHex: '#6422C9', darkAccentHex: '#C69CE3' },
    { label: copy.nav.society, path: '/department/society', accentHex: '#264942', darkAccentHex: '#C6F963' },
    { label: copy.nav.culture, path: '/department/culture', accentHex: '#F78C80', darkAccentHex: '#F78C80' },
    { label: copy.nav.curiosity, path: '/department/curiosity', accentHex: '#00A7C4', darkAccentHex: '#00D6F0' },
    { label: copy.nav.memes, path: '/memes', accentHex: '#D12BC4', darkAccentHex: '#F46CE8' },
    { label: copy.nav.jokes, path: '/jokes', accentHex: '#FF8A00', darkAccentHex: '#FF8A00' },
    { label: copy.nav.play, path: '/play', accentHex: '#111618', darkAccentHex: '#E9E900' },
    { label: copy.nav.studio, path: '/studio', accentHex: '#0E8F4B', darkAccentHex: '#1CE876' },
  ];

  const isNavItemActive = (itemPath: string) => {
    const cleanPath = currentPath.split('?')[0];
    const isJokesTab = currentPath.includes('tab=jokes');
    if (itemPath === '/') return cleanPath === '/' || cleanPath === '';
    if (itemPath === '/jokes') return cleanPath === '/jokes' || (cleanPath === '/memes' && isJokesTab);
    if (itemPath === '/memes') return cleanPath === '/memes' && !isJokesTab;
    return cleanPath.startsWith(itemPath);
  };

  const handleLink = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0] dark:bg-[#101216] border-b-2 border-[#111618] dark:border-[#F6F3EB]/18">
      {/* Crisp Solid 8-Colour Editorial Registration Bar (Zero Gradients) */}
      <div className="grid grid-cols-8 h-1.5 w-full" aria-hidden="true">
        <span className="bg-[#FF8A00]" />
        <span className="bg-[#4D0F1E]" />
        <span className="bg-[#C69CE3]" />
        <span className="bg-[#C6F963]" />
        <span className="bg-[#00D6F0]" />
        <span className="bg-[#F46CE8]" />
        <span className="bg-[#E9E900]" />
        <span className="bg-[#F78C80]" />
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          className="flex items-center gap-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2128B4] dark:focus-visible:ring-[#E9E900]"
          aria-label="GYAAN.exe Home"
        >
          <span className="font-serif text-2xl sm:text-[1.65rem] tracking-tight text-[#111618] dark:text-[#F6F3EB]">
            GYAAN
          </span>
          <span className="font-mono text-xs sm:text-[13px] font-semibold bg-[#E9E900] text-[#111618] border border-[#111618] px-1.5 py-0.5 leading-none">
            .exe
          </span>
        </button>

        {/* Zone 2: Primary Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-3.5 text-[13px] font-display font-medium text-[#373E45] dark:text-[#A8B0BA]"
        >
          {navItems.map((item) => {
            const active = isNavItemActive(item.path);
            const activeBorderColor = theme === 'dark' ? item.darkAccentHex : item.accentHex;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLink(item.path)}
                aria-current={active ? 'page' : undefined}
                style={{ borderBottomColor: active ? activeBorderColor : 'transparent' }}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-[3px] ${
                  active
                    ? 'text-[#111618] dark:text-[#F6F3EB] font-semibold'
                    : 'hover:text-[#111618] dark:hover:text-[#F6F3EB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Language, Theme & Account Utility Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <PWAInstallButton />

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={copy.nav.search}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-display font-semibold text-[#111618] dark:text-[#F6F3EB] hover:bg-[#E9E900] hover:text-[#111618] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">{copy.nav.search}</span>
          </button>

          <label className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-[#111618] dark:text-[#F6F3EB] border border-[#111618]/25 dark:border-[#F6F3EB]/25 px-2 py-1.5 bg-white dark:bg-[#171A20]">
            <Globe className="w-3.5 h-3.5 text-[#2128B4] dark:text-[#00D6F0]" aria-hidden="true" />
            <span className="sr-only">Publication language</span>
            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-mono focus:outline-none cursor-pointer pr-1 text-[#111618] dark:text-[#F6F3EB]"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-[#FAF7F0] text-[#111618] dark:bg-[#171A20] dark:text-[#F6F3EB]"
                >
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="p-2 border border-transparent hover:border-[#111618]/25 dark:hover:border-[#F6F3EB]/25 text-[#111618] dark:text-[#F6F3EB] transition-colors"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#E9E900]" />}
          </button>

          <button
            type="button"
            onClick={() => handleLink('/profile')}
            aria-label="Open Reader Library"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-display font-semibold border border-[#111618]/25 dark:border-[#F6F3EB]/25 text-[#111618] dark:text-[#F6F3EB] hover:border-[#111618] dark:hover:border-[#E9E900] transition-colors whitespace-nowrap shrink-0"
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarks.length > 0 ? 'fill-current text-[#6422C9] dark:text-[#E9E900]' : ''}`} />
            <span className="hidden lg:inline">Library</span>
            {bookmarks.length > 0 && (
              <span className="font-mono text-[10px] px-1 bg-[#E9E900] text-[#111618] border border-[#111618] leading-tight">
                {bookmarks.length}
              </span>
            )}
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => void signOut()}
              title={`Signed in as ${user.email || user.displayName}`}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-display font-semibold border border-[#111618] dark:border-[#F6F3EB]/30 text-[#111618] dark:text-[#F6F3EB] hover:bg-[#111618] hover:text-[#E9E900] dark:hover:bg-[#E9E900] dark:hover:text-[#111618] transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{copy.labels.signOut}</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signIn()}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-semibold bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] hover:bg-[#2128B4] hover:text-white dark:hover:bg-[#00D6F0] dark:hover:text-[#111618] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {authLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogIn className="w-3.5 h-3.5" />}
              <span>{authLoading ? 'Signing in…' : copy.labels.signIn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden p-2 text-[#111618] dark:text-[#F6F3EB]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#111618]/15 dark:border-[#F6F3EB]/15 bg-[#FAF7F0] dark:bg-[#101216] px-4 py-5 space-y-5">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => {
              const active = isNavItemActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLink(item.path)}
                  className={`text-left px-3 py-2.5 text-sm font-display font-semibold border transition-colors ${
                    active
                      ? 'bg-[#111618] text-[#E9E900] border-[#111618] dark:bg-[#E9E900] dark:text-[#111618] dark:border-[#E9E900]'
                      : 'bg-white dark:bg-[#171A20] border-[#111618]/18 dark:border-[#F6F3EB]/16 text-[#111618] dark:text-[#F6F3EB]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#111618]/12 dark:border-[#F6F3EB]/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2.5 py-1.5 text-xs font-mono border transition-colors ${
                    language === lang.code
                      ? 'bg-[#2128B4] text-white border-[#2128B4] dark:bg-[#00D6F0] dark:text-[#111618] dark:border-[#00D6F0] font-semibold'
                      : 'border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]'
                  }`}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleLink('/profile')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-semibold border border-[#111618]/30 dark:border-[#F6F3EB]/25 bg-white dark:bg-[#171A20]"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Library ({bookmarks.length})</span>
              </button>

              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    void signOut();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-semibold border border-[#111618]/30 dark:border-[#F6F3EB]/25"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{copy.labels.signOut}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => {
                    setMobileOpen(false);
                    void signIn();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-semibold bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] disabled:opacity-60"
                >
                  {authLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogIn className="w-3.5 h-3.5" />}
                  <span>{authLoading ? 'Signing in…' : 'Sign in with Google'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

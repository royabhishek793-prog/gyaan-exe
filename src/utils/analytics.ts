export const GA4_MEASUREMENT_ID = 'G-43MMM7R7B3';

type GtagCommand = 'js' | 'config' | 'event' | 'set';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: GtagCommand, targetOrEvent: string | Date, params?: Record<string, unknown>) => void;
  }
}

let lastTrackedPath: string | null = null;
const firedScrollMilestones = new Set<number>();

export function normalizeAnalyticsPath(rawPath: string): string {
  const trimmed = (rawPath || '/').trim();
  if (!trimmed) return '/';
  const withoutHash = trimmed.startsWith('#/') ? trimmed.slice(1) : trimmed;
  return withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
}

export function resetAnalyticsDeduplication(): void {
  lastTrackedPath = null;
  firedScrollMilestones.clear();
}

function sendGtagEvent(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

/**
 * Tracks a single deduplicated SPA page_view per route navigation.
 * Uses { send_page_view: false } on initial gtag('config') to avoid duplicate hits.
 */
export function trackPageView(rawPath: string, title?: string): boolean {
  const pagePath = normalizeAnalyticsPath(rawPath);
  if (lastTrackedPath === pagePath) {
    return false;
  }
  lastTrackedPath = pagePath;
  firedScrollMilestones.clear();

  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return false;
  }

  const pageTitle = title || (typeof document !== 'undefined' ? document.title : 'GYAAN.exe');
  const pageLocation = `${window.location.origin}${pagePath}`;

  window.gtag('event', 'page_view', {
    send_to: GA4_MEASUREMENT_ID,
    page_path: pagePath,
    page_location: pageLocation,
    page_title: pageTitle,
  });

  return true;
}

export function extractOutboundLinkInfo(
  href: string,
  currentOrigin: string
): { isOutbound: boolean; url: string; domain: string } | null {
  try {
    const parsed = new URL(href, currentOrigin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (parsed.origin === currentOrigin) {
      return { isOutbound: false, url: parsed.href, domain: parsed.hostname };
    }
    return { isOutbound: true, url: parsed.href, domain: parsed.hostname };
  } catch {
    return null;
  }
}

const SCROLL_MILESTONES = [25, 50, 75, 90] as const;

/**
 * Attaches passive scroll-depth milestone tracking and outbound link click tracking
 * across SPA navigations. Returns a cleanup function.
 */
export function initEnhancedAnalyticsListeners(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  let rafPending = false;

  const checkScrollMilestones = () => {
    rafPending = false;
    const docEl = document.documentElement;
    const scrollable = docEl.scrollHeight - docEl.clientHeight;
    if (scrollable <= 0) return;

    const percent = Math.round((window.scrollY / scrollable) * 100);
    for (const milestone of SCROLL_MILESTONES) {
      if (percent >= milestone && !firedScrollMilestones.has(milestone)) {
        firedScrollMilestones.add(milestone);
        sendGtagEvent('scroll_depth', {
          percent_scrolled: milestone,
          page_path: lastTrackedPath || normalizeAnalyticsPath(window.location.pathname + window.location.search),
        });
      }
    }
  };

  const onScroll = () => {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(checkScrollMilestones);
  };

  const onDocumentClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;

    const info = extractOutboundLinkInfo(anchor.href, window.location.origin);
    if (!info || !info.isOutbound) return;

    sendGtagEvent('outbound_click', {
      link_url: info.url,
      link_domain: info.domain,
      link_text: (anchor.textContent || '').trim().slice(0, 120),
      outbound: true,
      page_path: lastTrackedPath || normalizeAnalyticsPath(window.location.pathname + window.location.search),
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('click', onDocumentClick, { capture: true });

  return () => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('click', onDocumentClick, { capture: true });
  };
}

export function trackSearchQuery(searchTerm: string, source: 'overlay' | 'explore'): void {
  const clean = searchTerm.trim().slice(0, 100);
  if (clean.length < 2) return;
  sendGtagEvent('search', {
    search_term: clean,
    search_source: source,
  });
}

export function trackSvgExport(title: string): void {
  sendGtagEvent('file_download', {
    file_name: title.slice(0, 100),
    file_extension: 'svg',
    content_type: 'editorial_diagram',
  });
}

export function trackNewsletterSignup(language: string): void {
  sendGtagEvent('generate_lead', {
    method: 'sunday_dispatch_newsletter',
    language,
  });
}

export function trackQuizComplete(quizId: string, score: number, totalQuestions: number): void {
  sendGtagEvent('quiz_complete', {
    quiz_id: quizId,
    score,
    total_questions: totalQuestions,
    percentage: totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0,
  });
}

export function trackLanguageSwitch(language: string): void {
  sendGtagEvent('language_select', {
    language,
  });
}

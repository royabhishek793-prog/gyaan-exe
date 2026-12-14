import { getArticleBySlug } from '../data/articles';
import { getDepartmentBySlug } from '../data/departments';
import type { DepartmentSlug } from '../types/editorial';

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogType: 'website' | 'article';
  image: string;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_TITLE = 'GYAAN.exe — Serious topics. Unserious internet.';
const DEFAULT_DESCRIPTION =
  'Independent Indian digital knowledge magazine exploring politics, psychology, society, science, culture, authentic memes, and interactive quizzes.';
const DEFAULT_IMAGE = '/og-card.jpg';

const STATIC_ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/explore': {
    title: 'Explore Essays — GYAAN.exe',
    description:
      'Browse every GYAAN.exe essay across politics, psychology, society, science, and culture with multilingual editions.',
  },
  '/memes': {
    title: 'MEME.exe Authentic Meme Vault — GYAAN.exe',
    description:
      'Explore the curated GYAAN.exe Google Drive meme archive and historically documented internet meme dossiers.',
  },
  '/jokes': {
    title: 'r/Jokes Desk — GYAAN.exe',
    description:
      'Smart science, politics, psychology, and wordplay jokes curated from r/Jokes and paired with GYAAN.exe essays.',
  },
  '/play': {
    title: 'PLAY.exe Quizzes & Flashcards — GYAAN.exe',
    description:
      'Test your instincts with interactive quizzes, myth-busters, timelines, and flashcards on Indian and global ideas.',
  },
  '/studio': {
    title: 'Editorial Workbench & SVG Studio — GYAAN.exe',
    description:
      'Remix layered editorial vector diagrams and draft multilingual GYAAN.exe essays with curated authentic memes.',
  },
  '/profile': {
    title: 'Reader Library & Saved Essays — GYAAN.exe',
    description:
      'Access your saved GYAAN.exe reading list, PLAY.exe quiz scores, SVG diagrams, and editorial drafts.',
  },
  '/about': {
    title: 'About GYAAN.exe — Independent Indian Knowledge Magazine',
    description:
      'Why we built GYAAN.exe: intellectually rigorous, culturally Indian, globally curious essays without the boring bits.',
  },
  '/editorial-policy': {
    title: 'Editorial & Authentic Meme Policy — GYAAN.exe',
    description:
      'Our standards for non-partisan reporting, human-reviewed Indian language editions, and strictly authentic internet memes.',
  },
  '/contact': {
    title: 'Contact the Desk — GYAAN.exe',
    description:
      'Pitch an essay, suggest a topic, or flag a correction directly to the GYAAN.exe editorial desk.',
  },
  '/privacy': {
    title: 'Reader Privacy & Data Isolation — GYAAN.exe',
    description:
      'How GYAAN.exe protects reader privacy with zero ad trackers and strict owner-isolated cloud sync.',
  },
};

export function resolveRouteSeoMeta(pathname: string): RouteSeoMeta {
  const clean = pathname === '' ? '/' : pathname;

  if (clean in STATIC_ROUTE_META) {
    const entry = STATIC_ROUTE_META[clean];
    return {
      title: entry.title,
      description: entry.description,
      ogType: 'website',
      image: DEFAULT_IMAGE,
    };
  }

  if (clean.startsWith('/department/')) {
    const slug = clean.replace('/department/', '');
    if (slug === 'culture') {
      return {
        title: 'Culture & Society — GYAAN.exe',
        description:
          'Essays unpacking Indian internet culture, language, class, and everyday modern life on GYAAN.exe.',
        ogType: 'website',
        image: DEFAULT_IMAGE,
      };
    }
    const dept = getDepartmentBySlug(slug as DepartmentSlug);
    if (dept) {
      return {
        title: `${dept.exeTitle} (${dept.navLabel}) — GYAAN.exe`,
        description: dept.description,
        ogType: 'website',
        image: DEFAULT_IMAGE,
      };
    }
  }

  if (clean.startsWith('/article/')) {
    const slug = clean.replace('/article/', '');
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        title: `${article.title} — GYAAN.exe`,
        description: article.shortDescription,
        ogType: 'article',
        image: article.featuredImage || DEFAULT_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.shortDescription,
          author: {
            '@type': 'Person',
            name: article.author,
          },
          publisher: {
            '@type': 'NewsMediaOrganization',
            name: 'GYAAN.exe',
          },
          datePublished: article.publishedDate,
          image: article.featuredImage || DEFAULT_IMAGE,
          inLanguage: article.originalLanguage,
        },
      };
    }
  }

  return {
    title: '404 · Page Not Found — GYAAN.exe',
    description:
      'This corner of GYAAN.exe does not exist yet. Head back to the front page or try a surprise essay.',
    ogType: 'website',
    image: DEFAULT_IMAGE,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeoMeta(pathname: string): void {
  if (typeof document === 'undefined') return;
  const meta = resolveRouteSeoMeta(pathname);
  const origin = window.location?.origin || '';
  const absoluteImage =
    origin && meta.image.startsWith('/') ? `${origin}${meta.image}` : meta.image;
  const cleanPath = pathname === '' ? '/' : pathname;
  const canonicalUrl = origin ? `${origin}${cleanPath}` : cleanPath;

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:type', meta.ogType);
  setMetaTag('property', 'og:image', absoluteImage);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', absoluteImage);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const scriptId = 'gyaan-route-jsonld';
  const existingScript = document.getElementById(scriptId);
  if (meta.jsonLd) {
    const script = existingScript ?? document.createElement('script');
    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      ...meta.jsonLd,
      image: absoluteImage,
      url: canonicalUrl,
    });
    if (!existingScript) {
      document.head.appendChild(script);
    }
  } else if (existingScript) {
    existingScript.remove();
  }
}

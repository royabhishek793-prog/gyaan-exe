import type {
  Article,
  DepartmentSlug,
  LanguageCode,
  Quiz,
} from '../types/editorial';

export interface ArticleFilterOptions {
  department?: DepartmentSlug | 'all' | 'culture';
  tag?: string | null;
  query?: string;
  translatedOnlyIn?: LanguageCode | null;
}

export interface ResolvedArticleView {
  title: string;
  subtitle: string;
  shortDescription: string;
  sections: Article['sections'];
  activeLanguage: LanguageCode;
  isTranslated: boolean;
  originalLanguage: LanguageCode;
  reviewedBy?: string;
  reviewedDate?: string;
}

export function getArticleInLanguage(
  article: Article,
  requestedLang: LanguageCode
): ResolvedArticleView {
  if (requestedLang === article.originalLanguage) {
    return {
      title: article.title,
      subtitle: article.subtitle,
      shortDescription: article.shortDescription,
      sections: article.sections,
      activeLanguage: article.originalLanguage,
      isTranslated: false,
      originalLanguage: article.originalLanguage,
    };
  }

  const reviewed = article.translations?.[requestedLang];
  if (reviewed) {
    return {
      title: reviewed.title,
      subtitle: reviewed.subtitle,
      shortDescription: reviewed.shortDescription,
      sections: reviewed.sections,
      activeLanguage: requestedLang,
      isTranslated: true,
      originalLanguage: article.originalLanguage,
      reviewedBy: reviewed.reviewedBy,
      reviewedDate: reviewed.reviewedDate,
    };
  }

  return {
    title: article.title,
    subtitle: article.subtitle,
    shortDescription: article.shortDescription,
    sections: article.sections,
    activeLanguage: article.originalLanguage,
    isTranslated: false,
    originalLanguage: article.originalLanguage,
  };
}

export function filterArticles(
  articles: Article[],
  options: ArticleFilterOptions
): Article[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const normalizedTag = (options.tag ?? '').trim().toLowerCase();

  return articles.filter((article) => {
    if (options.department && options.department !== 'all') {
      if (options.department === 'culture') {
        if (!article.cultureTopic && article.department !== 'society' && article.department !== 'meme') {
          return false;
        }
      } else if (article.department !== options.department) {
        return false;
      }
    }

    if (normalizedTag) {
      const hasTag = article.tags.some((t) => t.toLowerCase() === normalizedTag);
      if (!hasTag) return false;
    }

    if (options.translatedOnlyIn && options.translatedOnlyIn !== 'en') {
      const hasTranslation = Boolean(article.translations?.[options.translatedOnlyIn]);
      if (!hasTranslation) return false;
    }

    if (normalizedQuery) {
      const searchable = [
        article.title,
        article.subtitle,
        article.shortDescription,
        article.author,
        article.department,
        ...article.tags,
        ...Object.values(article.translations ?? {}).flatMap((tr) =>
          tr ? [tr.title, tr.subtitle, tr.shortDescription] : []
        ),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function pickRandomArticle(
  articles: Article[],
  excludeSlug?: string,
  rng: () => number = Math.random
): Article | null {
  if (articles.length === 0) return null;
  const pool = excludeSlug
    ? articles.filter((a) => a.slug !== excludeSlug)
    : articles;
  const candidates = pool.length > 0 ? pool : articles;
  const index = Math.min(
    candidates.length - 1,
    Math.max(0, Math.floor(rng() * candidates.length))
  );
  return candidates[index];
}

export function getRelatedArticles(
  article: Article,
  allArticles: Article[],
  maxCount = 3
): Article[] {
  const tagSet = new Set(article.tags.map((t) => t.toLowerCase()));
  return allArticles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.department === article.department) score += 3;
      for (const tag of candidate.tags) {
        if (tagSet.has(tag.toLowerCase())) score += 2;
      }
      if (candidate.isDeepDive === article.isDeepDive) score += 1;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, maxCount)
    .map((entry) => entry.candidate);
}

export interface QuizScoreResult {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  verdict: string;
}

export function scoreQuiz(
  quiz: Quiz,
  selectedIndices: Record<string, number>
): QuizScoreResult {
  const totalQuestions = quiz.questions.length;
  let correctCount = 0;
  for (const q of quiz.questions) {
    if (selectedIndices[q.id] === q.correctIndex) {
      correctCount += 1;
    }
  }
  const percentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  let verdict = 'Curious starter — the rabbit hole awaits.';
  if (percentage === 100) {
    verdict = 'Editorial board material. Suspiciously well-informed.';
  } else if (percentage >= 75) {
    verdict = 'Sharp instincts. You caught most of the subtle traps.';
  } else if (percentage >= 50) {
    verdict = 'Solid grounding, with a few classic blind spots worth revisiting.';
  }

  return {
    correctCount,
    totalQuestions,
    percentage,
    verdict,
  };
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = email.trim().toLowerCase();
  if (!normalized) {
    return {
      valid: false,
      normalized,
      error: 'Please enter an email address before subscribing.',
    };
  }
  if (normalized.length > 254) {
    return {
      valid: false,
      normalized,
      error: 'Email address exceeds maximum length.',
    };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Please enter a valid email address (for example, reader@example.com).',
    };
  }
  return { valid: true, normalized };
}

export function slugifyTitle(title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
  return slug.length >= 2 ? slug : 'editorial-draft';
}

export interface DraftValidationResult {
  valid: boolean;
  errors: string[];
  sanitized?: {
    title: string;
    slug: string;
    department: DepartmentSlug;
    language: LanguageCode;
    summary: string;
    body: string;
    memeSourceUrl?: string;
  };
}

export function validateDraftInput(input: {
  title: string;
  department: DepartmentSlug;
  language: LanguageCode;
  summary: string;
  body: string;
  memeSourceUrl?: string;
}): DraftValidationResult {
  const errors: string[] = [];
  const title = input.title.trim().slice(0, 220);
  const summary = input.summary.trim().slice(0, 600);
  const body = input.body.trim().slice(0, 25000);
  const memeSourceUrl = (input.memeSourceUrl ?? '').trim().slice(0, 500);

  if (title.length < 4) {
    errors.push('Headline must be at least 4 characters.');
  }
  if (summary.length < 10) {
    errors.push('Deck summary must be at least 10 characters.');
  }
  if (body.length < 20) {
    errors.push('Article body must be at least 20 characters.');
  }
  if (memeSourceUrl && !/^https?:\/\/.+/.test(memeSourceUrl)) {
    errors.push('Meme reference source must be a valid http(s) URL (for example, Know Your Meme).');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    sanitized: {
      title,
      slug: slugifyTitle(title),
      department: input.department,
      language: input.language,
      summary,
      body,
      ...(memeSourceUrl ? { memeSourceUrl } : {}),
    },
  };
}

export function moveArrayItem<T>(items: T[], index: number, direction: 'up' | 'down'): T[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= items.length || targetIndex < 0 || targetIndex >= items.length) {
    return items;
  }
  const copy = [...items];
  const [moved] = copy.splice(index, 1);
  copy.splice(targetIndex, 0, moved);
  return copy;
}

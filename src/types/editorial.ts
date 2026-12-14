export type LanguageCode = 'en' | 'hi' | 'gu' | 'bn';

export type DepartmentSlug =
  | 'politics'
  | 'mind'
  | 'society'
  | 'curiosity'
  | 'meme'
  | 'play';

export interface LanguageConfig {
  code: LanguageCode;
  name: string;
  nativeName: string;
  shortLabel: string;
  script: string;
  urlPrefix: string;
  editorialStatus: 'primary' | 'reviewed_partial';
}

export type GraphicPatternType =
  | 'squiggles'
  | 'diagonal-stripes'
  | 'zigzag'
  | 'globe-loops'
  | 'doodle-hearts'
  | 'sunburst-rays'
  | 'wave-ribbon'
  | 'coral-zigzag';

export interface Department {
  slug: DepartmentSlug;
  exeTitle: string;
  navLabel: string;
  subtitle: string;
  description: string;
  accentHex: string;
  secondaryHex: string;
  softTintHex: string;
  patternType: GraphicPatternType;
  accentBgClass: string;
  accentTextClass: string;
  editorialTag: string;
}

export interface MemeCaptionOverlay {
  top?: string;
  bottom?: string;
  callouts?: {
    label: string;
    x: string;
    y: string;
  }[];
}

export interface AuthenticMeme {
  id: string;
  name: string;
  originalMediaSource: string;
  originalCreator: string;
  originalPublicationUrl: string;
  referenceUrl: string;
  referenceSourceName: string;
  platformOfOrigin: string;
  originalCulturalContext: string;
  approximateOriginDate: string;
  attribution: string;
  usageStatus: string;
  relatedArticleSlug: string;
  connectedConcept: string;
  sceneExcerpt: string;
  intellectualExplanation: string;
  category: 'indian-cinema' | 'indian-tv-viral' | 'international-classic';
  imageUrl?: string;
  imageAlt?: string;
  imageLicense?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  memeCaptions?: MemeCaptionOverlay;
}

export interface ArticleSectionContent {
  topicIntro: string;
  everydaySituation: string;
  whatsActuallyHappening: string;
  deeperExplanation: string;
  theoriesAndResearch: string[];
  indiaAndGlobalExamples: {
    region: string;
    title: string;
    detail: string;
  }[];
  keyTakeaways: string[];
  pullQuote: string;
  marginNote: string;
}

export interface ArticleTranslation {
  language: LanguageCode;
  reviewedBy: string;
  reviewedDate: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  sections: ArticleSectionContent;
}

export interface ArticleReference {
  citation: string;
  url?: string;
}

export interface Article {
  id: string;
  slug: string;
  department: DepartmentSlug;
  cultureTopic?: boolean;
  isEditorsPick?: boolean;
  isDeepDive?: boolean;
  originalLanguage: LanguageCode;
  author: string;
  authorRole: string;
  publishedDate: string;
  readingTimeMinutes: number;
  featuredImage?: string;
  featuredImageAlt?: string;
  featuredImageCaption?: string;
  featuredImageCredit?: string;
  editorialPlatePattern?: 'coalition' | 'memory' | 'coldwar' | 'federalism' | 'sarkari' | 'dilemma' | 'ideology' | 'behaviour';
  tags: string[];
  memeId?: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  sections: ArticleSectionContent;
  furtherReading: { title: string; author: string; note: string }[];
  references: ArticleReference[];
  translations?: Partial<Record<LanguageCode, ArticleTranslation>>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

export interface Quiz {
  id: string;
  title: string;
  department: DepartmentSlug;
  difficulty: 'Accessible' | 'Thoughtful' | 'Sharp';
  description: string;
  questions: QuizQuestion[];
}

export interface MythFactItem {
  id: string;
  statement: string;
  isFact: boolean;
  department: DepartmentSlug;
  verdictLabel: string;
  explanation: string;
  source: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  era: 'Constitutional India' | 'Cold War & Global Order' | 'Internet & AI History';
  title: string;
  summary: string;
  whyItMattersToday: string;
  relatedSlug?: string;
}

export interface ConceptFlashcard {
  id: string;
  term: string;
  discipline: string;
  oneLineHook: string;
  explanation: string;
  indianExample: string;
  relatedSlug?: string;
}

export interface EditorialDraftRecord {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  slug: string;
  department: DepartmentSlug;
  language: LanguageCode;
  summary: string;
  body: string;
  memeSourceUrl?: string;
  status: 'draft' | 'in_review' | 'published';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BookmarkRecord {
  ownerId: string;
  articleSlug: string;
  title: string;
  department: DepartmentSlug;
  savedAt?: unknown;
}

export interface QuizAttemptRecord {
  id: string;
  ownerId: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  completedAt?: unknown;
}

export interface SvgProjectRecord {
  id: string;
  ownerId: string;
  title: string;
  topic: string;
  svgMarkup: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

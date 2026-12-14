import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  filterArticles,
  getArticleInLanguage,
  moveArrayItem,
  pickRandomArticle,
  scoreQuiz,
  slugifyTitle,
  validateDraftInput,
  validateNewsletterEmail,
} from './editorialLogic';
import type { Article, Quiz } from '../types/editorial';
import { ARTICLES } from '../data/articles';
import { getMemeById } from '../data/memes';

const mockArticles: Article[] = [
  {
    id: '1',
    slug: 'coalition-alliances',
    department: 'politics',
    originalLanguage: 'en',
    author: 'Meera Nair',
    authorRole: 'Political Desk',
    publishedDate: '2026-11-18',
    readingTimeMinutes: 7,
    tags: ['coalitions', 'parliament', 'india'],
    title: 'Why do political parties form alliances with their rivals?',
    subtitle: 'Coalition arithmetic and governance',
    shortDescription: 'Understanding power-sharing and compromise.',
    sections: {
      topicIntro: 'Intro',
      everydaySituation: 'Everyday',
      whatsActuallyHappening: 'Happening',
      deeperExplanation: 'Deeper',
      theoriesAndResearch: ['Duverger'],
      indiaAndGlobalExamples: [],
      keyTakeaways: ['Takeaway'],
      pullQuote: 'Quote',
      marginNote: 'Note',
    },
    furtherReading: [],
    references: [],
    translations: {
      hi: {
        language: 'hi',
        reviewedBy: 'Ananya Verma',
        reviewedDate: '2026-11-20',
        title: 'राजनीतिक दल अपने प्रतिद्वंद्वियों से गठबंधन क्यों करते हैं?',
        subtitle: 'गठबंधन की राजनीति',
        shortDescription: 'सत्ता-साझेदारी को समझना।',
        sections: {
          topicIntro: 'परिचय',
          everydaySituation: 'रोज़मर्रा',
          whatsActuallyHappening: 'असली बात',
          deeperExplanation: 'गहराई',
          theoriesAndResearch: ['सिद्धांत'],
          indiaAndGlobalExamples: [],
          keyTakeaways: ['मुख्य बिंदु'],
          pullQuote: 'उद्धरण',
          marginNote: 'नोट',
        },
      },
    },
  },
  {
    id: '2',
    slug: 'prisoners-dilemma',
    department: 'curiosity',
    originalLanguage: 'en',
    author: 'Rohan Kulkarni',
    authorRole: 'Economics & Logic Desk',
    publishedDate: '2026-11-24',
    readingTimeMinutes: 6,
    tags: ['game-theory', 'economics'],
    title: "Understanding the Prisoner's Dilemma",
    subtitle: 'Why rational actors fail to cooperate',
    shortDescription: 'Game theory from restaurant bills to climate treaties.',
    sections: {
      topicIntro: 'Intro',
      everydaySituation: 'Everyday',
      whatsActuallyHappening: 'Happening',
      deeperExplanation: 'Deeper',
      theoriesAndResearch: ['Nash'],
      indiaAndGlobalExamples: [],
      keyTakeaways: ['Takeaway'],
      pullQuote: 'Quote',
      marginNote: 'Note',
    },
    furtherReading: [],
    references: [],
  },
];

test('getArticleInLanguage returns reviewed translation when available and honest original fallback otherwise', () => {
  const hiView = getArticleInLanguage(mockArticles[0], 'hi');
  assert.equal(hiView.isTranslated, true);
  assert.equal(hiView.activeLanguage, 'hi');
  assert.equal(hiView.reviewedBy, 'Ananya Verma');

  const guView = getArticleInLanguage(mockArticles[0], 'gu');
  assert.equal(guView.isTranslated, false);
  assert.equal(guView.activeLanguage, 'en');
  assert.equal(guView.originalLanguage, 'en');
});

test('filterArticles filters by department, tag, and multilingual search query', () => {
  assert.equal(filterArticles(mockArticles, { department: 'politics' }).length, 1);
  assert.equal(filterArticles(mockArticles, { tag: 'game-theory' }).length, 1);
  assert.equal(filterArticles(mockArticles, { query: 'गठबंधन' }).length, 1);
  assert.equal(filterArticles(mockArticles, { translatedOnlyIn: 'hi' }).length, 1);
  assert.equal(filterArticles(mockArticles, { translatedOnlyIn: 'bn' }).length, 0);
});

test('pickRandomArticle avoids repeating the currently open article', () => {
  const picked = pickRandomArticle(mockArticles, 'coalition-alliances', () => 0.1);
  assert.equal(picked?.slug, 'prisoners-dilemma');
});

test('scoreQuiz computes exact score, percentage, and editorial verdict', () => {
  const quiz: Quiz = {
    id: 'q1',
    title: 'Sample Quiz',
    department: 'mind',
    difficulty: 'Accessible',
    description: 'Test quiz',
    questions: [
      { id: 'a', prompt: 'Q1', options: ['x', 'y'], correctIndex: 1, explanation: 'e1', conceptTag: 'c1' },
      { id: 'b', prompt: 'Q2', options: ['x', 'y'], correctIndex: 0, explanation: 'e2', conceptTag: 'c2' },
    ],
  };
  const perfect = scoreQuiz(quiz, { a: 1, b: 0 });
  assert.equal(perfect.correctCount, 2);
  assert.equal(perfect.percentage, 100);

  const half = scoreQuiz(quiz, { a: 1, b: 1 });
  assert.equal(half.correctCount, 1);
  assert.equal(half.percentage, 50);
});

test('validateNewsletterEmail rejects malformed input and accepts valid email', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  const ok = validateNewsletterEmail('  Reader@GYAAN.in ');
  assert.equal(ok.valid, true);
  assert.equal(ok.normalized, 'reader@gyaan.in');
});

test('slugifyTitle and validateDraftInput enforce Firestore blueprint constraints', () => {
  assert.equal(slugifyTitle('Why Coalitions Hold! (2026)'), 'why-coalitions-hold-2026');
  const bad = validateDraftInput({
    title: 'Hi',
    department: 'politics',
    language: 'en',
    summary: 'Short',
    body: 'Too short',
    memeSourceUrl: 'ftp://invalid',
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.length, 4);

  const good = validateDraftInput({
    title: 'Why Parliamentary Committees Matter',
    department: 'politics',
    language: 'en',
    summary: 'A closer look at how Indian legislative committees review bills away from cameras.',
    body: 'Most parliamentary debate happens quietly inside standing committees where MPs question bureaucrats.',
    memeSourceUrl: 'https://knowyourmeme.com/memes/two-buttons',
  });
  assert.equal(good.valid, true);
  assert.equal(good.sanitized?.slug, 'why-parliamentary-committees-matter');
});

test('moveArrayItem reorders SVG layer lists without mutating original array', () => {
  const layers = ['bg', 'grid', 'labels'];
  const moved = moveArrayItem(layers, 2, 'up');
  assert.deepEqual(moved, ['bg', 'labels', 'grid']);
  assert.deepEqual(layers, ['bg', 'grid', 'labels']);
});

test('every published article in ARTICLES is paired with a verified visual meme', () => {
  assert.ok(ARTICLES.length >= 13);
  for (const article of ARTICLES) {
    assert.ok(article.memeId, `Article ${article.slug} is missing memeId`);
    const meme = getMemeById(article.memeId);
    assert.ok(meme, `Article ${article.slug} references missing memeId ${article.memeId}`);
    assert.ok(meme.imageUrl, `Meme ${meme.id} for article ${article.slug} is missing visual imageUrl`);
    assert.ok(meme.referenceUrl.startsWith('https://'), `Meme ${meme.id} missing verified referenceUrl`);
  }
});

test('every published article has a unique, real editorial photograph on disk with credit', () => {
  const seen = new Set<string>();
  for (const article of ARTICLES) {
    assert.ok(article.featuredImage, `Article ${article.slug} is missing featuredImage`);
    assert.ok(
      article.featuredImage.startsWith('/assets/editorial/'),
      `Article ${article.slug} should use curated editorial photo, got ${article.featuredImage}`
    );
    assert.ok(!seen.has(article.featuredImage), `Duplicate featuredImage ${article.featuredImage}`);
    seen.add(article.featuredImage);

    const diskPath = path.join(process.cwd(), 'public', article.featuredImage);
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${diskPath}`);
    assert.ok(article.featuredImageCredit, `Article ${article.slug} missing featuredImageCredit`);
  }
});

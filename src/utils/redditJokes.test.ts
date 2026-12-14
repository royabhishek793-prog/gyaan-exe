import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURATED_REDDIT_JOKES,
  filterRedditJokes,
  getJokeForArticle,
  getJokesForDepartment,
  parseRedditListingJson,
  pickNextRandomJoke,
} from '../data/redditJokes';
import { ARTICLES } from '../data/articles';

test('filterRedditJokes filters cleanly by category and search query', () => {
  const sci = filterRedditJokes(CURATED_REDDIT_JOKES, 'science-math', '');
  assert.ok(sci.length >= 3);
  assert.ok(sci.every((j) => j.category === 'science-math'));

  const gdp = filterRedditJokes(CURATED_REDDIT_JOKES, 'all', 'economists gdp');
  assert.equal(gdp.length, 1);
  assert.equal(gdp[0].id, 'rj-gdp-economists');
});

test('pickNextRandomJoke avoids repeating the currently displayed joke', () => {
  const first = CURATED_REDDIT_JOKES[0];
  for (let i = 0; i < 15; i += 1) {
    const next = pickNextRandomJoke(CURATED_REDDIT_JOKES, first.id);
    assert.ok(next);
    assert.notEqual(next.id, first.id);
  }
});

test('parseRedditListingJson keeps only SFW jokes with valid setup and punchline', () => {
  const sample = {
    data: {
      children: [
        {
          data: {
            id: 'abc123',
            over_18: false,
            stickied: false,
            title: 'Why do programmers prefer dark mode?',
            selftext: 'Because light attracts bugs.',
            permalink: '/r/Jokes/comments/abc123/dark_mode/',
          },
        },
        {
          data: {
            id: 'nsfw99',
            over_18: true,
            title: 'An NSFW post title here',
            selftext: 'Should be skipped.',
            permalink: '/r/Jokes/comments/nsfw99/skip/',
          },
        },
        {
          data: {
            id: 'del88',
            over_18: false,
            title: 'Deleted post title here',
            selftext: '[removed]',
            permalink: '/r/Jokes/comments/del88/del/',
          },
        },
      ],
    },
  };

  const parsed = parseRedditListingJson(sample);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].id, 'live-rj-abc123');
  assert.equal(parsed[0].redditUrl, 'https://www.reddit.com/r/Jokes/comments/abc123/dark_mode/');
  assert.equal(parsed[0].isLive, true);
});

test('every relatedArticleSlug in CURATED_REDDIT_JOKES references a real article', () => {
  const validSlugs = new Set(ARTICLES.map((a) => a.slug));
  for (const joke of CURATED_REDDIT_JOKES) {
    if (joke.relatedArticleSlug) {
      assert.ok(
        validSlugs.has(joke.relatedArticleSlug),
        `Joke ${joke.id} references unknown article slug ${joke.relatedArticleSlug}`
      );
    }
  }
});

test('every published article in ARTICLES has a dedicated matched r/Jokes entry', () => {
  for (const article of ARTICLES) {
    const joke = getJokeForArticle(article.slug);
    assert.equal(
      joke.relatedArticleSlug,
      article.slug,
      `Article "${article.slug}" is missing a dedicated r/Jokes pairing`
    );
  }
});

test('getJokesForDepartment returns topic-relevant jokes for every department', () => {
  for (const dept of ['all', 'politics', 'mind', 'curiosity', 'society', 'culture', 'play']) {
    const list = getJokesForDepartment(dept);
    assert.ok(list.length >= 3, `Expected at least 3 jokes for department ${dept}`);
  }
});

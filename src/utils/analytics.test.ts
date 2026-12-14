import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractOutboundLinkInfo,
  GA4_MEASUREMENT_ID,
  normalizeAnalyticsPath,
  resetAnalyticsDeduplication,
  trackPageView,
} from './analytics';

test('GA4_MEASUREMENT_ID matches configured property', () => {
  assert.equal(GA4_MEASUREMENT_ID, 'G-43MMM7R7B3');
});

test('normalizeAnalyticsPath handles root, hash routes, and missing leading slashes', () => {
  assert.equal(normalizeAnalyticsPath(''), '/');
  assert.equal(normalizeAnalyticsPath('/explore'), '/explore');
  assert.equal(normalizeAnalyticsPath('#/article/test-slug'), '/article/test-slug');
  assert.equal(normalizeAnalyticsPath('memes?tab=jokes'), '/memes?tab=jokes');
});

test('extractOutboundLinkInfo distinguishes internal links, external links, and non-http protocols', () => {
  const origin = 'https://gyaan-exe.onrender.com';

  const internal = extractOutboundLinkInfo('/article/demo', origin);
  assert.deepEqual(internal, {
    isOutbound: false,
    url: 'https://gyaan-exe.onrender.com/article/demo',
    domain: 'gyaan-exe.onrender.com',
  });

  const external = extractOutboundLinkInfo('https://knowyourmeme.com/memes/two-buttons', origin);
  assert.deepEqual(external, {
    isOutbound: true,
    url: 'https://knowyourmeme.com/memes/two-buttons',
    domain: 'knowyourmeme.com',
  });

  assert.equal(extractOutboundLinkInfo('mailto:desk@gyaan.exe', origin), null);
  assert.equal(extractOutboundLinkInfo('javascript:void(0)', origin), null);
});

test('trackPageView deduplicates consecutive identical route hits', () => {
  resetAnalyticsDeduplication();
  const events: Array<{ cmd: string; name: unknown; params?: Record<string, unknown> }> = [];
  const prevWindow = (globalThis as { window?: unknown }).window;

  (globalThis as { window: unknown }).window = {
    location: { origin: 'https://gyaan-exe.onrender.com' },
    gtag: (cmd: string, name: unknown, params?: Record<string, unknown>) => {
      events.push({ cmd, name, params });
    },
  };

  try {
    assert.equal(trackPageView('/explore', 'Explore — GYAAN.exe'), true);
    assert.equal(trackPageView('/explore', 'Explore — GYAAN.exe'), false);
    assert.equal(trackPageView('/article/demo', 'Demo — GYAAN.exe'), true);
    assert.equal(events.length, 2);
    assert.equal(events[0].name, 'page_view');
    assert.equal(events[0].params?.page_path, '/explore');
    assert.equal(events[1].params?.page_path, '/article/demo');
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = prevWindow;
    }
    resetAnalyticsDeduplication();
  }
});

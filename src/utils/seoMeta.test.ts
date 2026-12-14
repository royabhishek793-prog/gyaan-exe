import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRouteSeoMeta } from './seoMeta';

test('resolveRouteSeoMeta returns branded default title for homepage', () => {
  const home = resolveRouteSeoMeta('/');
  assert.equal(home.title, 'GYAAN.exe — Serious topics. Unserious internet.');
  assert.equal(home.ogType, 'website');
  assert.equal(home.image, '/og-card.jpg');
});

test('resolveRouteSeoMeta returns article title, photo, and Article JSON-LD for valid essay routes', () => {
  const meta = resolveRouteSeoMeta('/article/why-do-political-parties-form-alliances-with-their-rivals');
  assert.match(meta.title, /GYAAN\.exe$/);
  assert.equal(meta.ogType, 'article');
  assert.match(meta.image, /^\/assets\/editorial\/.+\.webp$/);
  assert.equal(meta.jsonLd?.['@type'], 'Article');
});

test('resolveRouteSeoMeta returns department metadata and dedicated 404 metadata for unknown paths', () => {
  const dept = resolveRouteSeoMeta('/department/politics');
  assert.match(dept.title, /POLITICS\.exe/);

  const missing = resolveRouteSeoMeta('/some-nonexistent-page');
  assert.match(missing.title, /404/);
  assert.equal(missing.ogType, 'website');
});

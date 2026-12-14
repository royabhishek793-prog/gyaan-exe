import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const draftPath = path.resolve(process.cwd(), 'DRAFT_firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

function getRulesContent(): string {
  if (fs.existsSync(rulesPath)) return fs.readFileSync(rulesPath, 'utf-8');
  return fs.readFileSync(draftPath, 'utf-8');
}

test('Firestore rules include global default-deny catch-all and rules_version 2', () => {
  const rules = getRulesContent();
  assert.match(rules, /rules_version\s*=\s*'2';/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
});

test('Firestore rules enforce verified email, strict key checks, and immutable fields', () => {
  const rules = getRulesContent();
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /affectedKeys\(\)\.hasOnly\(/);
  assert.match(rules, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rules, /incoming\(\)\.updatedAt == request\.time/);
});

test('Firestore rules isolate PII and enforce Master Gate on subcollections', () => {
  const rules = getRulesContent();
  assert.match(rules, /match \/users\/\{userId\}/);
  assert.match(rules, /allow list: if false;/);
  assert.match(rules, /exists\(\/databases\/\$\(database\)\/documents\/users\/\$\(userId\)\)/);
  assert.match(rules, /existing\(\)\.status != 'published'/);
});

test('Firestore rules protect newsletterSubscribers and contactMessages as admin-read / write-only dropboxes', () => {
  const rules = getRulesContent();
  assert.match(rules, /match \/newsletterSubscribers\/\{subscriberId\}/);
  assert.match(rules, /function isValidNewsletterSubscriber\(data\)/);
  assert.match(rules, /match \/contactMessages\/\{messageId\}/);
  assert.match(rules, /function isValidContactMessage\(data\)/);
  assert.match(rules, /allow get: if isValidId\(subscriberId\) && isAdmin\(\);/);
  assert.match(rules, /allow get: if isValidId\(messageId\) && isAdmin\(\);/);
});

test('Blueprint entities stay synchronized with Firestore collections', () => {
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8'));
  const collections = Object.keys(blueprint.firestore);
  assert.deepEqual(collections.sort(), [
    '/contactMessages/{messageId}',
    '/editorialDrafts/{draftId}',
    '/newsletterSubscribers/{subscriberId}',
    '/users/{userId}',
    '/users/{userId}/bookmarks/{bookmarkId}',
    '/users/{userId}/quizAttempts/{attemptId}',
    '/users/{userId}/svgProjects/{projectId}',
  ]);
});

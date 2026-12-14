import test from 'node:test';
import assert from 'node:assert/strict';
import { SlidingWindowRateLimiter } from './rateLimiter';

test('SlidingWindowRateLimiter allows up to maxRequests and blocks excess until window slides', () => {
  const limiter = new SlidingWindowRateLimiter(3, 10_000);

  assert.equal(limiter.check('ip-1', 1000).allowed, true);
  assert.equal(limiter.check('ip-1', 2000).allowed, true);
  const third = limiter.check('ip-1', 3000);
  assert.equal(third.allowed, true);
  assert.equal(third.remaining, 0);

  const blocked = limiter.check('ip-1', 4000);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 7);

  // Independent key is unaffected
  assert.equal(limiter.check('ip-2', 4000).allowed, true);

  // Once the oldest request falls outside the 10s window, requests resume
  const resumed = limiter.check('ip-1', 11_001);
  assert.equal(resumed.allowed, true);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isArticleRoute, shouldShowPreferredSource } from '../src/lib/preferred-source.ts';

test('footer button is hidden on lead, eVisa and article routes', () => {
  for (const path of [
    '/contact',
    '/contact/thanks',
    '/get-started',
    '/visa',
    '/visa/australia',
    '/services/evisa',
    '/blog/some-post',
    '/blog/some-post/',
  ]) {
    assert.equal(shouldShowPreferredSource(path), false, path);
  }
});

test('footer button is shown elsewhere, including look-alike prefixes', () => {
  for (const path of ['/', '/blog', '/guides', '/guides/some-guide', '/services', '/services/work-permit', '/about', '/contactless']) {
    assert.equal(shouldShowPreferredSource(path), true, path);
  }
});

test('footer button is hidden without a pathname', () => {
  assert.equal(shouldShowPreferredSource(null), false);
  assert.equal(shouldShowPreferredSource(undefined), false);
});

test('isArticleRoute is true only for /blog/:slug', () => {
  assert.equal(isArticleRoute('/blog/some-post'), true);
  assert.equal(isArticleRoute('/blog/some-post/'), true);
  assert.equal(isArticleRoute('/blog'), false);
  assert.equal(isArticleRoute('/blog/'), false);
  assert.equal(isArticleRoute('/guides/some-guide'), false);
});

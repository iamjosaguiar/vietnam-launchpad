import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogPosts, getAllBlogPosts, getAllBlogSlugs, getBlogPostBySlug } from '../src/data/blog.ts';

const OLD_SLUG = 'how-to-legally-teach-english-in-vietnam';

test('the legally-teach post is unpublished', () => {
  assert.equal(blogPosts[OLD_SLUG]?.unpublished, true);
});

test('unpublished posts get no page, listing, sitemap or RSS entry', () => {
  assert.ok(!getAllBlogSlugs().includes(OLD_SLUG));
  assert.ok(!getAllBlogPosts().some((post) => post.slug === OLD_SLUG));
  assert.equal(getBlogPostBySlug(OLD_SLUG), null);
});

test('published posts are still listed', () => {
  const published = Object.values(blogPosts).filter((post) => !post.unpublished);
  assert.ok(published.length > 0);
  assert.equal(getAllBlogSlugs().length, published.length);
  assert.equal(getAllBlogPosts().length, published.length);
});

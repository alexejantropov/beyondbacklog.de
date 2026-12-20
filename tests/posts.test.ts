import { describe, expect, it, vi } from 'vitest';

vi.mock('astro:content', () => ({ getCollection: vi.fn() }));

import { relatedPosts, type Post } from '../src/lib/posts';

const post = (id: string, lang: 'de' | 'en', date: string): Post =>
  ({ id, data: { lang, date: new Date(date) } }) as Post;

describe('relatedPosts', () => {
  it('prefers the same language, then newest, and skips the current post', () => {
    const current = post('now', 'de', '2026-01-01');
    const related = relatedPosts(current, [
      current,
      post('en-new', 'en', '2026-06-01'),
      post('de-old', 'de', '2024-01-01'),
      post('de-new', 'de', '2025-06-01'),
      post('en-old', 'en', '2023-01-01'),
    ], 3);
    expect(related.map(p => p.id)).toEqual(['de-new', 'de-old', 'en-new']);
  });
});

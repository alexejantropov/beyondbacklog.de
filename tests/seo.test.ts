import { describe, expect, it } from 'vitest';
import { countWords, formatDate, isLegalPath, isNoindexPath, pagePath, readingTime, stripTrailingSlash, toMetaDescription } from '../src/lib/seo';
import { strokeStyle } from '../src/lib/stroke';
import { blogPosting, breadcrumbs, toJsonLd } from '../src/lib/structuredData';
import { postDates } from '../src/lib/postDates.mjs';

describe('seo helpers', () => {
  it('shortens meta descriptions at a word boundary', () => {
    const long = 'Wort '.repeat(60).trim();
    const d = toMetaDescription(long);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d.endsWith('…')).toBe(true);
    expect(toMetaDescription('  kurz   und gut ')).toBe('kurz und gut');
  });
  it('marks legal and helper pages, with or without trailing slash', () => {
    expect(isLegalPath('/impressum/')).toBe(true);
    expect(isLegalPath('/about')).toBe(false);
    expect(isNoindexPath('/newsletter-danke')).toBe(true);
    expect(isNoindexPath('/newsletter')).toBe(false);
    expect(isNoindexPath('/')).toBe(false);
  });
  it('computes reading time and German dates', () => {
    expect(readingTime(countWords('eins zwei drei'))).toBe(1);
    expect(readingTime(1000)).toBe(5);
    expect(formatDate(new Date('2025-10-13T17:02:51Z'))).toBe('13. Oktober 2025');
    expect(formatDate(new Date('2025-10-13T17:02:51Z'), 'en')).toBe('13 October 2025');
  });
  it('strips a trailing slash except on the homepage', () => {
    expect(stripTrailingSlash('/beitraege/')).toBe('/beitraege');
    expect(stripTrailingSlash('/')).toBe('/');
    expect(stripTrailingSlash('/about')).toBe('/about');
    expect(pagePath('/about.html')).toBe('/about');
    expect(pagePath('/index.html')).toBe('/');
    expect(pagePath('/index')).toBe('/');
    expect(pagePath('/')).toBe('/');
  });
  it('reads post dates from frontmatter for the sitemap', () => {
    const dates = postDates();
    expect(dates['agile-product-mindset']).toBe('2023-10-21T16:18:00.000Z');
    expect(dates['missing-slug']).toBeUndefined();
  });
  it('builds a pen stroke background without raw hashes', () => {
    const style = strokeStyle();
    expect(style.startsWith('background-image:url("data:image/svg+xml,')).toBe(true);
    expect(style).toContain('%23g');
    expect(style).not.toMatch(/url\(#g\)/);
  });
  it('escapes "<" in JSON-LD and dates posts', () => {
    const ld = blogPosting('https://www.beyondbacklog.de/', { title: 'A <b>', description: 'd', date: new Date('2025-01-01'), url: 'https://www.beyondbacklog.de/p/a', lang: 'de' });
    expect(toJsonLd(ld)).toContain('\\u003cb>');
    expect(ld.datePublished).toBe('2025-01-01T00:00:00.000Z');
    const crumbs = breadcrumbs('https://www.beyondbacklog.de/', [{ name: 'Beyond Backlog', path: '/' }, { name: 'A <b>', path: '/p/a' }]);
    expect(toJsonLd(crumbs)).toContain('\\u003cb>');
    expect(crumbs.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Beyond Backlog', item: 'https://www.beyondbacklog.de/' },
      { '@type': 'ListItem', position: 2, name: 'A <b>', item: 'https://www.beyondbacklog.de/p/a' },
    ]);
  });
});

import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import worker from '@/workers/static-spa';
import { onRequest } from '../../functions/_middleware';

function parseHeadersFile(content: string): Map<string, Record<string, string>> {
  const rules = new Map<string, Record<string, string>>();
  let currentPath: string | null = null;
  for (const rawLine of content.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (!rawLine.startsWith(' ') && !rawLine.startsWith('\t')) {
      currentPath = trimmed;
      rules.set(currentPath, {});
    } else if (currentPath) {
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx > 0) {
        const key = trimmed.slice(0, colonIdx).trim();
        const val = trimmed.slice(colonIdx + 1).trim();
        rules.get(currentPath)![key] = val;
      }
    }
  }
  return rules;
}

describe('Cloudflare hardening regression checks', () => {
  describe('public/_headers contract', () => {
    const raw = fs.readFileSync('public/_headers', 'utf8');
    const rules = parseHeadersFile(raw);

    it('configures immutable cache for /assets/* and must-revalidate for HTML routes', () => {
      expect(rules.get('/assets/*')?.['Cache-Control']).toBe('public, max-age=31536000, immutable');
      expect(rules.get('/icons/*')?.['Cache-Control']).toBe('public, max-age=86400, must-revalidate');
      expect(rules.get('/icons/*')?.['Cache-Control']).not.toContain('immutable');
      expect(rules.get('/')?.['Cache-Control']).toBe('public, max-age=0, must-revalidate');
      expect(rules.get('/*.html')?.['Cache-Control']).toBe('public, max-age=0, must-revalidate');
    });

    it('sets safe non-preload HSTS, CSP Report-Only, and security baseline on /* without X-Robots-Tag', () => {
      const globalRule = rules.get('/*');
      expect(globalRule).toBeDefined();
      expect(globalRule?.['X-Content-Type-Options']).toBe('nosniff');
      expect(globalRule?.['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
      expect(globalRule?.['X-Frame-Options']).toBe('DENY');
      expect(globalRule?.['Permissions-Policy']).toContain('camera=()');
      expect(globalRule?.['Strict-Transport-Security']).toBe('max-age=31536000; includeSubDomains');
      expect(globalRule?.['Strict-Transport-Security']).not.toContain('preload');
      expect(globalRule?.['Content-Security-Policy-Report-Only']).toContain("default-src 'self'");
      expect(globalRule?.['X-Robots-Tag']).toBeUndefined();
    });

    it('restricts X-Robots-Tag noindex exclusively to pages.dev preview hosts', () => {
      expect(rules.get('https://:project.pages.dev/*')?.['X-Robots-Tag']).toBe('noindex');
    });

    it('contains zero em-dashes or en-dashes in public/_headers and public/404.html', () => {
      const notFoundHtml = fs.readFileSync('public/404.html', 'utf8');
      expect(raw).not.toMatch(/[\u2014\u2013]/);
      expect(notFoundHtml).not.toMatch(/[\u2014\u2013]/);
    });
  });

  describe('public/404.html contract', () => {
    it('exists and sets noindex metadata', () => {
      expect(fs.existsSync('public/404.html')).toBe(true);
      const html = fs.readFileSync('public/404.html', 'utf8');
      expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    });
  });

  describe('functions/_middleware.ts selective 404 and SPA routing', () => {
    const probePaths = [
      '/xmlrpc.php',
      '/.env',
      '/.git',
      '/.git/config',
      '/wp-login.php',
      '/wp-admin/install.php',
    ];

    it.each(probePaths)('returns 404 for exploit probe %s without calling next()', async (path) => {
      const next = vi.fn();
      const assetsFetch = vi.fn();
      const res = await onRequest({
        request: new Request(`https://thelampstand.icu${path}`),
        env: { ASSETS: { fetch: assetsFetch } },
        next,
      });

      expect(res.status).toBe(404);
      expect(await res.text()).toBe('Not Found');
      expect(res.headers.get('Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains');
      expect(res.headers.get('Strict-Transport-Security')).not.toContain('preload');
      expect(res.headers.get('Permissions-Policy')).toBe('camera=(), microphone=(self), geolocation=()');
      expect(next).not.toHaveBeenCalled();
      expect(assetsFetch).not.toHaveBeenCalled();
    });

    it('returns 404 for missing /assets/* even when next() returns 200 text/html', async () => {
      const next = vi.fn().mockResolvedValue(
        new Response('<!doctype html><html></html>', {
          status: 200,
          headers: { 'content-type': 'text/html; charset=utf-8' },
        }),
      );
      const res = await onRequest({
        request: new Request('https://thelampstand.icu/assets/does-not-exist.js'),
        env: { ASSETS: { fetch: vi.fn() } },
        next,
      });

      expect(res.status).toBe(404);
      expect(await res.text()).toBe('Not Found');
      expect(res.headers.get('Cache-Control')).toBe('no-store');
      expect(res.headers.get('Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains');
      expect(res.headers.get('Permissions-Policy')).toBe('camera=(), microphone=(self), geolocation=()');
    });

    it('returns 404 for missing /assets/* when next() returns 404', async () => {
      const next = vi.fn().mockResolvedValue(new Response('missing', { status: 404 }));
      const res = await onRequest({
        request: new Request('https://thelampstand.icu/assets/does-not-exist.js'),
        env: { ASSETS: { fetch: vi.fn() } },
        next,
      });

      expect(res.status).toBe(404);
      expect(await res.text()).toBe('Not Found');
    });

    it.each(['/about', '/team', '/contact'])('returns 404 for non-existent route %s', async (path) => {
      const next = vi.fn().mockResolvedValue(new Response('<html>404</html>', { status: 404 }));
      const assetsFetch = vi.fn();
      const res = await onRequest({
        request: new Request(`https://thelampstand.icu${path}`),
        env: { ASSETS: { fetch: assetsFetch } },
        next,
      });

      expect(res.status).toBe(404);
      expect(assetsFetch).not.toHaveBeenCalled();
    });

    it.each(['/app', '/daily', '/read', '/read/1-samuel/3', '/guidance', '/circles/abc', '/legal/company'])(
      'serves SPA shell with hardened headers for known route %s on canonical host',
      async (path) => {
        const next = vi.fn().mockResolvedValue(new Response('<html>404</html>', { status: 404 }));
        const assetsFetch = vi.fn().mockResolvedValue(
          new Response('<!doctype html><html>app</html>', {
            status: 200,
            headers: { 'content-type': 'text/html; charset=utf-8' },
          }),
        );
        const res = await onRequest({
          request: new Request(`https://thelampstand.icu${path}`),
          env: { ASSETS: { fetch: assetsFetch } },
          next,
        });

        expect(res.status).toBe(200);
        expect(res.headers.get('Cache-Control')).toBe('public, max-age=0, must-revalidate');
        expect(res.headers.get('Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains');
        expect(res.headers.get('Content-Security-Policy-Report-Only')).toContain("default-src 'self'");
        expect(res.headers.get('X-Robots-Tag')).toBeNull();
      },
    );

    it('adds X-Robots-Tag: noindex on SPA fallback served on pages.dev host', async () => {
      const next = vi.fn().mockResolvedValue(new Response('<html>404</html>', { status: 404 }));
      const assetsFetch = vi.fn().mockResolvedValue(
        new Response('<!doctype html><html>app</html>', {
          status: 200,
          headers: { 'content-type': 'text/html; charset=utf-8' },
        }),
      );
      const res = await onRequest({
        request: new Request('https://lampstand.pages.dev/daily'),
        env: { ASSETS: { fetch: assetsFetch } },
        next,
      });

      expect(res.status).toBe(200);
      expect(res.headers.get('X-Robots-Tag')).toBe('noindex');
    });
  });

  describe('src/workers/static-spa.ts hardening', () => {
    it.each(['/about', '/team', '/contact'])('returns 404 without SPA fallback for unknown route %s', async (path) => {
      const assetsFetch = vi.fn().mockResolvedValue(new Response('not found', { status: 404 }));
      const env = { ASSETS: { fetch: assetsFetch } };

      const res = await worker.fetch(
        new Request(`https://thelampstand.icu${path}`, {
          headers: { accept: 'text/html' },
        }),
        env as never,
      );

      expect(res.status).toBe(404);
      expect(res.headers.get('Cache-Control')).toBe('no-store');
      expect(assetsFetch).toHaveBeenCalledTimes(1);
    });

    it('redirects *.workers.dev hostnames to https://thelampstand.icu via 301', async () => {
      const assetsFetch = vi.fn();
      const env = { ASSETS: { fetch: assetsFetch } };

      const res = await worker.fetch(
        new Request('https://lampstand.example.workers.dev/app'),
        env as never,
      );

      expect(res.status).toBe(301);
      expect(res.headers.get('location')).toBe('https://thelampstand.icu/app');
      expect(assetsFetch).not.toHaveBeenCalled();
    });

    it('sets safe non-preload HSTS header', async () => {
      const assetsFetch = vi.fn().mockResolvedValue(
        new Response('<!doctype html><html></html>', {
          status: 200,
          headers: { 'content-type': 'text/html' },
        }),
      );
      const env = { ASSETS: { fetch: assetsFetch } };

      const res = await worker.fetch(
        new Request('https://thelampstand.icu/', { headers: { accept: 'text/html' } }),
        env as never,
      );

      expect(res.headers.get('Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains');
    });

    it('preserves 24-hour cache on /robots.txt even when Accept includes text/html', async () => {
      const assetsFetch = vi.fn().mockResolvedValue(
        new Response('User-agent: *\nAllow: /', {
          status: 200,
          headers: { 'content-type': 'text/plain; charset=utf-8' },
        }),
      );
      const env = { ASSETS: { fetch: assetsFetch } };

      const res = await worker.fetch(
        new Request('https://thelampstand.icu/robots.txt', {
          headers: { accept: 'text/html,application/xhtml+xml' },
        }),
        env as never,
      );

      expect(res.status).toBe(200);
      expect(res.headers.get('Cache-Control')).toBe('public, max-age=86400, stale-while-revalidate=604800');
    });

    it('uses Cache-Control: no-store on missing MEDIA_EXT requests instead of 24-hour cache', async () => {
      const assetsFetch = vi.fn().mockResolvedValue(new Response('not found', { status: 404 }));
      const env = { ASSETS: { fetch: assetsFetch } };

      const res = await worker.fetch(
        new Request('https://thelampstand.icu/does-not-exist.mp3'),
        env as never,
      );

      expect(res.status).toBe(404);
      expect(res.headers.get('Cache-Control')).toBe('no-store');
      expect(res.headers.get('Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains');
    });

    it('sets workers_dev to false in wrangler.json to match production configs', () => {
      const cfg = JSON.parse(fs.readFileSync('wrangler.json', 'utf8')) as { workers_dev?: boolean };
      expect(cfg.workers_dev).toBe(false);
    });
  });

  describe('SEO and canonical URL integrity', () => {
    it('uses exclusively https://thelampstand.icu/ for canonical, OG, and Twitter URLs with zero legacy leaks', () => {
      const html = fs.readFileSync('index.html', 'utf8');
      const robots = fs.readFileSync('public/robots.txt', 'utf8');
      const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');

      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
      const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
      const twitterImage = html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1];

      expect(canonical).toBe('https://thelampstand.icu/');
      expect(ogUrl).toBe('https://thelampstand.icu/');
      expect(ogImage).toMatch(/^https:\/\/thelampstand\.icu\//);
      expect(twitterImage).toMatch(/^https:\/\/thelampstand\.icu\//);

      for (const content of [html, robots, sitemap]) {
        expect(content).not.toContain('pages.dev');
        expect(content).not.toContain('www.thelampstand.icu');
        expect(content).not.toContain('http://thelampstand');
        expect(content).not.toContain('gpt-engineer');
      }
    });
  });
});

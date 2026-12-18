// Upanayanam gallery: Cloudflare Worker
// Made by Dheera Jayachitra, Founder and CEO of studiosdpe.com and studio4.one
//
// Serves a cinematic photo gallery and proxies each photo from Google Drive
// (public files) through Cloudflare's edge cache, so Drive is hit once per size.

const MANIFEST = __MANIFEST__;

const IDS = new Set(MANIFEST.sections.flatMap(s => s.items.map(i => i[0])));
const WIDTHS = [400, 600, 1200, 1920, 2560];

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);

    // Image proxy: /i/<driveFileId>?w=600
    const m = url.pathname.match(/^\/i\/([\w-]{20,80})$/);
    if (m) {
      const id = m[1];
      if (!IDS.has(id)) return new Response('Not found', { status: 404 });
      const reqW = parseInt(url.searchParams.get('w') || '600', 10);
      const w = WIDTHS.includes(reqW) ? reqW : 600;
      const key = new Request(`${url.origin}/i/${id}?w=${w}`);
      const cache = caches.default;
      let hit = await cache.match(key);
      if (hit) return hit;
      const upstream = await fetch(`https://lh3.googleusercontent.com/d/${id}=w${w}`, {
        cf: { cacheEverything: true, cacheTtl: 31536000 },
        redirect: 'follow',
      });
      if (!upstream.ok) return new Response('Upstream ' + upstream.status, { status: 502 });
      const res = new Response(upstream.body, {
        headers: {
          'content-type': upstream.headers.get('content-type') || 'image/jpeg',
          'cache-control': 'public, max-age=31536000, immutable',
        },
      });
      ctx.waitUntil(cache.put(key, res.clone()));
      return res;
    }

    if (url.pathname === '/manifest.json') {
      return new Response(JSON.stringify(MANIFEST), {
        headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=3600' },
      });
    }

    if (url.pathname === '/' || url.pathname === '/index.html') {
      return new Response(HTML, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' },
      });
    }

    return new Response('Not found', { status: 404 });
  },
};

const HTML = String.raw`__HTML__`;

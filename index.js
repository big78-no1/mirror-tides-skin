/**
 * Host half of 镜海双生 · Mirror Tides.
 *
 * Serves the two mode-specific artworks bundled with the skin over same-origin
 * routes. Nothing is fetched from the network and nothing is written to disk.
 * Artwork revision 6: light mode keeps the tide-v4 composition; dark mode uses
 * the pastel dusk illustration, graded brighter over the rose-lit upper half
 * while the cool lower half recedes into deep indigo. Asset bytes are read
 * from disk on each request, so a wallpaper change never serves a stale
 * in-memory copy.
 */
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const ROUTES = [
  {
    path: '/skin-assets/mirror-tides/dusk-v6.webp',
    file: new URL('./assets/dusk-v6.webp', import.meta.url),
  },
  {
    path: '/skin-assets/mirror-tides/dusk-v5.webp',
    file: new URL('./assets/dusk-v5.webp', import.meta.url),
  },
  {
    path: '/skin-assets/mirror-tides/dusk-v4.webp',
    file: new URL('./assets/dusk.webp', import.meta.url),
  },
  {
    path: '/skin-assets/mirror-tides/tide-v4.webp',
    file: new URL('./assets/tide.webp', import.meta.url),
  },
];

/** Read the packaged artwork fresh from disk and attach a content ETag. */
async function loadAsset(route) {
  const bytes = await readFile(route.file);
  return {
    path: route.path,
    bytes,
    etag: `"${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}"`,
  };
}

export const name = 'mirror-tides-skin';
export const inject = ['webServer'];

export function apply(ctx) {
  const server = ctx.webServer;
  ctx.effect(() => {
    const disposers = ROUTES.map((route) => server.register({
      kind: 'exact',
      path: route.path,
      async handler(req, res) {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405, {
            Allow: 'GET, HEAD',
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
          });
          res.end('Method Not Allowed');
          return;
        }

        let asset;
        try {
          asset = await loadAsset(route);
        } catch (error) {
          ctx.logger?.warn?.(`[mirror-tides-skin] wallpaper could not be loaded: ${error?.message || error}`);
          res.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
          });
          res.end('Not Found');
          return;
        }

        const headers = {
          'Content-Type': 'image/webp',
          'Cache-Control': 'public, max-age=3600',
          'X-Content-Type-Options': 'nosniff',
          ETag: asset.etag,
        };
        const ifNoneMatch = req.headers['if-none-match'];
        if (typeof ifNoneMatch === 'string'
          && ifNoneMatch.split(',').some((value) => value.trim().replace(/^W\//, '') === asset.etag)) {
          res.writeHead(304, headers);
          res.end();
          return;
        }
        res.writeHead(200, { ...headers, 'Content-Length': String(asset.bytes.length) });
        res.end(req.method === 'HEAD' ? undefined : asset.bytes);
      },
    }));
    return () => {
      for (const dispose of disposers) {
        try { dispose(); } catch { /* the route is already gone */ }
      }
    };
  }, 'mirror-tides: wallpaper routes');
}

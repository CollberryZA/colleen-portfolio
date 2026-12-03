import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
let html = await readFile(resolve(root, 'source/index.html'), 'utf8');
const css = await readFile(resolve(root, 'source/styles.css'), 'utf8');
const js = await readFile(resolve(root, 'source/site.js'), 'utf8');
const favicon = await readFile(resolve(root, 'source/assets/ct-favicon.svg'), 'utf8');
const socialCard = (await readFile(resolve(root, 'source/assets/colleen-social.png'))).toString('base64');

html = html
  .replace('<link rel="stylesheet" href="styles.css">', `<style>${css}</style>`)
  .replace('<script src="site.js"></script>', `<script>${js}</script>`);

const source = `const page = ${JSON.stringify(html)};
const favicon = ${JSON.stringify(favicon)};
const socialCard = ${JSON.stringify(socialCard)};

function decodeBase64(value) {
  return Uint8Array.from(atob(value), character => character.charCodeAt(0));
}

function unauthorized() {
  return new Response('Portfolio access requires a username and password.', {
    status: 401,
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'www-authenticate': 'Basic realm="Colleen Thomas Portfolio", charset="UTF-8"',
      'cache-control': 'no-store'
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/favicon.svg') {
      return new Response(favicon, {
        headers: {'content-type': 'image/svg+xml; charset=utf-8', 'cache-control': 'public, max-age=86400'}
      });
    }
    if (url.pathname === '/social-card.png') {
      return new Response(decodeBase64(socialCard), {
        headers: {'content-type': 'image/png', 'cache-control': 'public, max-age=86400'}
      });
    }
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\\nDisallow: /\\n', {
        headers: {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600'}
      });
    }

    if (url.pathname !== '/' && url.pathname !== '/index.html') {
      return new Response('Not found', { status: 404 });
    }

    return new Response(page, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=300',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'x-frame-options': 'SAMEORIGIN'
      }
    });
  }
};
`;

await mkdir(resolve(root, 'worker'), { recursive: true });
await writeFile(resolve(root, 'worker/index.js'), source);

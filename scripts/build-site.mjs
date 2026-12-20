import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'source');
const dist = resolve(root, 'dist');
const staging = process.argv.includes('--staging');
const siteUrl = (
  process.env.SITE_URL ||
  (staging ? 'https://staging-colleen-thomas.digiberry.io' : 'https://colleen-thomas.digiberry.io')
).replace(/\/$/, '');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const [
  headTemplate,
  headerTemplate,
  footerTemplate,
  modalTemplate,
  backToTopTemplate
] = await Promise.all([
  readFile(resolve(source, 'components/head.html'), 'utf8'),
  readFile(resolve(source, 'components/header.html'), 'utf8'),
  readFile(resolve(source, 'components/footer.html'), 'utf8'),
  readFile(resolve(source, 'components/modal.html'), 'utf8'),
  readFile(resolve(source, 'components/back-to-top.html'), 'utf8')
]);

const pagesDir = resolve(source, 'pages');
const pageDirs = (await readdir(pagesDir, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

if (pageDirs.length !== 7) {
  throw new Error(`Expected 7 page directories, found ${pageDirs.length}: ${pageDirs.join(', ')}`);
}

const navItems = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'about', label: 'About', href: '/about/' },
  { key: 'experience', label: 'Exp & Edu', href: '/experience/' },
  { key: 'use-cases', label: 'Use Cases', href: '/use-cases/' },
  { key: 'contact', label: 'Contact', href: '/contact/' }
];

function replaceTokens(template, values) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{{${key}}}`, value),
    template
  );
}

function renderNav(activeNav) {
  const desktopNav = navItems.map((item) => {
    const active = item.key === activeNav ? ' is-active' : '';
    const aria = item.key === activeNav ? ' aria-current="page"' : '';
    return `<a class="ct-nav-link${active}" href="${item.href}"${aria}>${item.label}</a>`;
  }).join('\n');
  const mobileNav = navItems.map((item) => {
    const active = item.key === activeNav ? ' is-active' : '';
    const aria = item.key === activeNav ? ' aria-current="page"' : '';
    return `<a class="ct-nav-link${active}" href="${item.href}"${aria}>${item.label}</a>`;
  }).join('\n');
  return { desktopNav, mobileNav };
}

let generatedPages = 0;
const allowedOutputs = new Set();

for (const pageDir of pageDirs) {
  const dir = resolve(pagesDir, pageDir);
  const page = JSON.parse(await readFile(resolve(dir, 'page.json'), 'utf8'));
  const content = await readFile(resolve(dir, 'index.html'), 'utf8');
  for (const required of ['slug', 'path', 'output', 'title', 'description']) {
    if (!page[required]) throw new Error(`source/pages/${pageDir}/page.json is missing "${required}"`);
  }
  if (!Object.hasOwn(page, 'activeNav') || typeof page.activeNav !== 'string') {
    throw new Error(`source/pages/${pageDir}/page.json is missing string "activeNav"`);
  }
  if (!page.path.startsWith('/')) throw new Error(`${page.slug}: page path must start with "/"`);
  if (!page.output) throw new Error(`${page.slug}: output path is missing`);
  const output = resolve(dist, page.output);
  if (output === dist || !output.startsWith(`${dist}${sep}`)) {
    throw new Error(`${page.slug}: output escapes dist/`);
  }
  if (allowedOutputs.has(output)) throw new Error(`Duplicate output path: ${page.output}`);
  allowedOutputs.add(output);
  const canonicalUrl = page.path === '/'
    ? `${siteUrl}/`
    : `${siteUrl}${page.path}`;
  const pageStyles = (page.styles || [])
    .map((href) => `<link rel="stylesheet" href="${href}" />`)
    .join('\n');
  const pageScripts = (page.scripts || [])
    .map((src) => `<script src="${src}" defer></script>`)
    .join('\n');
  const nav = renderNav(page.activeNav);

  const head = replaceTokens(headTemplate, {
    title: page.title,
    description: page.description,
    canonicalUrl,
    siteUrl,
    ogType: page.ogType || 'website',
    pageStyles
  });
  const header = replaceTokens(headerTemplate, nav);
  const footer = replaceTokens(footerTemplate, {});
  const modal = replaceTokens(modalTemplate, {});
  const backToTop = replaceTokens(backToTopTemplate, {});
  const html = `<!doctype html>
<html lang="en">
<head>
${head}
</head>
<body>
${header}
${content}
${footer}
${modal}
${backToTop}
<script src="/scripts/shell.js" defer></script>
${pageScripts}
</body>
</html>
`;

  await mkdir(dirname(output), { recursive: true });
  const rendered = replaceTokens(html, { canonicalUrl, siteUrl });
  if (/\{\{[^}]*\}\}/.test(rendered)) {
    const markers = [...rendered.matchAll(/\{\{([^}]+)\}\}/g)].map((match) => match[1]);
    const openIndex = rendered.indexOf('{{');
    const closeIndex = rendered.indexOf('}}');
    const context = rendered.substring(Math.max(0, (openIndex >= 0 ? openIndex : closeIndex) - 40), (openIndex >= 0 ? openIndex : closeIndex) + 80);
    throw new Error(`${page.slug}: unresolved template markers remain after assembly: ${markers.join(', ') || '[unnamed]'} — context: ${context}`);
  }
  await writeFile(output, rendered);
  generatedPages += 1;
}

await cp(resolve(source, 'assets'), resolve(dist, 'assets'), { recursive: true });
await cp(resolve(source, 'downloads'), resolve(dist, 'downloads'), { recursive: true });
await cp(resolve(source, 'styles'), resolve(dist, 'styles'), { recursive: true });
await cp(resolve(source, 'tokens'), resolve(dist, 'tokens'), { recursive: true });
await cp(resolve(source, 'scripts'), resolve(dist, 'scripts'), { recursive: true });
await cp(resolve(source, 'static/.htaccess'), resolve(dist, '.htaccess'));
await cp(resolve(source, 'static/robots.txt'), resolve(dist, 'robots.txt'));

console.log(`Built ${generatedPages} modular pages in ${dist}`);

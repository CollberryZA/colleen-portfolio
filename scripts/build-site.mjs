import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from '../source/layout.mjs';
import { pages } from '../source/pages.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(resolve(dist, '.openai'), { recursive: true });

for (const page of pages) {
  const output = resolve(dist, page.output);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, renderPage(page));
}

await cp(resolve(root, 'source/styles.css'), resolve(dist, 'styles.css'));
await cp(resolve(root, 'source/site.js'), resolve(dist, 'site.js'));
await cp(resolve(root, '.openai/hosting.json'), resolve(dist, '.openai/hosting.json'));
await mkdir(resolve(dist, 'assets/certificates'), { recursive: true });
await mkdir(resolve(dist, 'assets/portfolio'), { recursive: true });
await mkdir(resolve(dist, 'downloads'), { recursive: true });

const assets = ['ct-favicon.svg', 'ct-favicon.png', 'ct-logo-horizontal.svg', 'ct-logo-stacked.svg', 'colleen-portfolio-share.jpg'];
for (const asset of assets) await cp(resolve(root, 'source/assets', asset), resolve(dist, 'assets', asset));
await cp(resolve(root, 'source/assets/portfolio'), resolve(dist, 'assets/portfolio'), { recursive: true });
await cp(resolve(root, 'source/assets/certificates'), resolve(dist, 'assets/certificates'), { recursive: true });
await cp(resolve(root, 'source/downloads'), resolve(dist, 'downloads'), { recursive: true });

await writeFile(resolve(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(resolve(dist, '404.html'), renderPage({
  title: 'Page not found', description: 'The requested portfolio page could not be found.', path: '/404.html', active: '',
  content: '<section class="page-hero section"><p class="eyebrow">404</p><h1>This page has wandered off the backlog.</h1><p class="lead">The useful next move is back to the portfolio home page.</p><a class="button primary" href="/">Return Home</a></section>'
}));

const generated = pages.length + 1;
console.log(`Built ${generated} pages in ${dist}`);
for (const asset of ['ct-badge.jpg','ct-vertical.jpg','ct-horizontal.jpg','ct-footer.jpg']) await cp(resolve(root, 'source/assets', asset), resolve(dist, 'assets', asset));

for(const asset of ['ct-header-cropped.svg','ct-footer-cropped.svg','ct-favicon-uat.svg','case-study-visual.svg','project-visual.svg','learning-visual.svg','resume-preview.png']) await cp(resolve(root,'source/assets',asset),resolve(dist,'assets',asset));


for(const asset of ["og-share-card.jpg","proof-photo-1.jpg","proof-photo-2.jpg","proof-photo-3.jpg"]) await cp(resolve(root,"source/assets",asset),resolve(dist,"assets",asset));
for(const css of ["prototype.css","refinements.css"]) await cp(resolve(root,"source",css),resolve(dist,css));

for(const css of ["contact-prototype.css","approved-shell.css"]) await cp(resolve(root,"source",css),resolve(dist,css));
await cp(resolve(root,"source/assets/contact-workspace.jpg"),resolve(dist,"assets/contact-workspace.jpg"));

await import('./build-consolidated.mjs');

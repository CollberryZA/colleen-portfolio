import { createHash } from 'node:crypto';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'source');
const dist = resolve(root, 'dist');
const staging = process.argv.includes('--staging');
const siteUrl = (
  process.env.SITE_URL ||
  (staging ? 'https://staging-colleen-thomas.digiberry.io' : 'https://colleen-thomas.digiberry.io')
).replace(/\/$/, '');
const failures = [];
const warnings = [];
let passedCount = 0;
let checkCount = 0;

async function exists(path) {
  try { await access(path); return true; } catch { return false; }
}

async function allFiles(directory, prefix = '') {
  const entries = await readdir(resolve(directory, prefix), { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...await allFiles(directory, relative));
    else files.push(relative);
  }
  return files;
}

function check(name, ok, detail = '', critical = true) {
  checkCount++;
  if (ok) passedCount++;
  else (critical ? failures : warnings).push(`${name}${detail ? `: ${detail}` : ''}`);
}

function resolveInternalUrl(url) {
  const path = url.split('#')[0].split('?')[0];
  if (!path.startsWith('/')) return null;
  if (path === '/') return resolve(dist, 'index.html');
  if (path === '/404.html') return resolve(dist, '404.html');
  if (path.endsWith('.html') || /\.[a-z0-9]+$/i.test(path)) return resolve(dist, '.' + path);
  return resolve(dist, '.' + path.replace(/\/$/, ''), 'index.html');
}

const routes = [
  { name: 'Home', file: 'index.html', path: '/' },
  { name: 'About', file: 'about/index.html', path: '/about/' },
  { name: 'Experience & Education', file: 'experience/index.html', path: '/experience/' },
  { name: 'Use Cases', file: 'use-cases/index.html', path: '/use-cases/' },
  { name: 'Contact', file: 'contact/index.html', path: '/contact/' },
  { name: 'Terms', file: 'terms/index.html', path: '/terms/' },
  { name: '404', file: '404.html', path: '/404.html' }
];

check('dist directory exists', await exists(dist));

for (const route of routes) {
  const file = resolve(dist, route.file);
  check(`${route.name} page exists`, await exists(file), route.file);
  if (!(await exists(file))) continue;
  const html = await readFile(file, 'utf8');
  check(`${route.name} has HTML doctype`, /^\s*<!doctype html>/i.test(html), route.file);
  check(`${route.name} has lang attribute`, /<html[^>]+lang=["'][^"']+["']/i.test(html), route.file);
  check(`${route.name} has title`, /<title>[^<]+<\/title>/i.test(html), route.file);
  check(`${route.name} has description`, /<meta\s+name=["']description["'][^>]*content=["'][^"']+["']/i.test(html), route.file);
  check(`${route.name} has viewport`, /<meta\s+name=["']viewport["']/i.test(html), route.file);
  const canonical = route.path === '/' ? `${siteUrl}/` : `${siteUrl}${route.path}`;
  check(`${route.name} canonical is correct`, html.includes(`<link rel="canonical" href="${canonical}" />`), canonical);
  check(`${route.name} has Open Graph title`, /<meta property="og:title" content="[^"]+"/i.test(html), route.file);
  check(`${route.name} has Twitter card`, /<meta name="twitter:card" content="summary_large_image"/i.test(html), route.file);
  check(`${route.name} has main landmark`, /<main(?:\s[^>]*)?>/i.test(html), route.file);
  check(`${route.name} has exactly one h1`, (html.match(/<h1(?:\s[^>]*)?>/gi) || []).length === 1, route.file);

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    check(`${route.name} image has alt`, /\balt=["'][^"']*["']/i.test(tag), tag.replace(/\s+/g, ' ').slice(0, 100));
  }

  for (const match of html.matchAll(/\b(?:src|href|action|poster|data-image)=["']([^"'#]+)["']/gi)) {
    const ref = match[1];
    if (!ref || ref.startsWith('mailto:') || ref.startsWith('tel:') || ref.startsWith('javascript:') || /^https?:\/\//i.test(ref)) continue;
    const target = resolveInternalUrl(ref);
    if (target) check(`${route.name} internal reference resolves`, await exists(target), `${ref} -> ${target.replace(dist + '\\', '')}`);
  }

  for (const match of html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["']|<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']stylesheet["']/gi)) {
    const ref = match[1] || match[2];
    if (!/^https?:\/\//i.test(ref)) {
      const target = resolveInternalUrl(ref);
      check(`${route.name} stylesheet resolves`, target ? await exists(target) : false, ref);
    }
  }
  for (const match of html.matchAll(/<script\b[^>]*src=["']([^"']+)["']/gi)) {
    const ref = match[1];
    if (!/^https?:\/\//i.test(ref)) {
      const target = resolveInternalUrl(ref);
      check(`${route.name} JavaScript resolves`, target ? await exists(target) : false, ref);
    }
  }

  check(`${route.name} no archived references`, !/(?:archive\/|legacy-pages\/|legacy-assets\/|legacy-scripts\/|legacy-worker\/|legacy-resumes)/i.test(html), route.file);
  check(`${route.name} no Tailwind CDN`, !/cdn\.tailwindcss\.com/i.test(html), route.file);
  check(`${route.name} no placeholder URLs`, !/REPLACE_WITH_|PLACEHOLDER VIMEO|Lorem Ipsum/i.test(html), route.file, false);
}

const certificatePdfs = await allFiles(resolve(source, 'downloads/certificates'));
check('certificate PDF count', certificatePdfs.length === 12, `${certificatePdfs.length} found`);
for (const pdf of certificatePdfs) check(`certificate copied: ${pdf}`, await exists(resolve(dist, 'downloads/certificates', pdf)), pdf);

const resumeNames = [
  'colleen-thomas-full-resume.pdf', 'colleen-thomas-full-resume.docx',
  'colleen-thomas-full-resume-ats.pdf', 'colleen-thomas-full-resume-ats.docx',
  'colleen-thomas-summary.pdf', 'colleen-thomas-summary.docx'
];
for (const name of resumeNames) {
  const dest = resolve(dist, 'downloads/resumes', name);
  check(`download exists: ${name}`, await exists(dest), name);
  if (name.endsWith('.pdf') && await exists(dest)) {
    check(`valid PDF: ${name}`, (await readFile(dest)).subarray(0, 5).toString() === '%PDF-', name);
  }
}

for (const relative of await allFiles(resolve(source, 'assets'))) {
  const sourceFile = resolve(source, 'assets', relative);
  const distFile = resolve(dist, 'assets', relative);
  check(`asset copied: ${relative}`, await exists(distFile), relative);
  if (await exists(distFile)) {
    check(`asset hash: ${relative}`,
      createHash('sha256').update(await readFile(sourceFile)).digest('hex') === createHash('sha256').update(await readFile(distFile)).digest('hex'),
      relative);
  }
}
for (const relative of await allFiles(resolve(source, 'downloads'))) {
  const sourceFile = resolve(source, 'downloads', relative);
  const distFile = resolve(dist, 'downloads', relative);
  check(`download copied: ${relative}`, await exists(distFile), relative);
  if (await exists(distFile)) {
    check(`download hash: ${relative}`,
      createHash('sha256').update(await readFile(sourceFile)).digest('hex') === createHash('sha256').update(await readFile(distFile)).digest('hex'),
      relative);
  }
}

check('custom 404 exists', await exists(resolve(dist, '404.html')), '404.html');
check('.htaccess exists', await exists(resolve(dist, '.htaccess')), '.htaccess');
check('robots.txt exists', await exists(resolve(dist, 'robots.txt')), 'robots.txt');

const forbiddenDistNames = ['source', 'docs', 'archive', 'package.json', 'node_modules', '.git', '.github'];
for (const name of forbiddenDistNames) check(`dist excludes ${name}`, !(await exists(resolve(dist, name))), name);

const allowedExternalHosts = new Set([
  'colleen-thomas.digiberry.io', 'staging-colleen-thomas.digiberry.io', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com', 'player.vimeo.com', 'vimeo.com',
  'coursera.org', 'www.linkedin.com', 'linkedin.com', 'github.com', 'wa.me', 'formsubmit.co'
]);
for (const htmlFile of routes.map((route) => route.file)) {
  if (!(await exists(resolve(dist, htmlFile)))) continue;
  const html = await readFile(resolve(dist, htmlFile), 'utf8');
  const externalHosts = new Set();
  for (const match of html.matchAll(/(?:src|href)=["']https?:\/\/([^/"'?#]+)/gi)) externalHosts.add(match[1].toLowerCase());
  const unexpected = [...externalHosts].filter((host) => !allowedExternalHosts.has(host));
  check(`${htmlFile} external hosts are approved`, unexpected.length === 0, unexpected.join(', '));
}

const warningsCount = warnings.length;
console.log('');
console.log('========================================');
console.log('Deployment Artifact Validation Report');
console.log('========================================');
console.log(`Checks: ${checkCount}  Passed: ${passedCount}  Failed: ${failures.length}  Warnings: ${warningsCount}`);
if (failures.length) {
  console.log('\nCRITICAL FAILURES');
  failures.forEach((failure) => console.log(`- ${failure}`));
}
if (warnings.length) {
  console.log('\nWARNINGS');
  warnings.forEach((warning) => console.log(`- ${warning}`));
}
console.log(`\n${failures.length === 0 ? 'VALIDATION PASSED' : 'VALIDATION FAILED'}\n`);
if (failures.length) process.exitCode = 1;

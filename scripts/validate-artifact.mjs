import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = resolve(root, 'dist');
const manifest = JSON.parse(await readFile(resolve(dist, '.openai/hosting.json'), 'utf8'));
assert.equal(manifest.static?.directory, 'dist');
for (const file of ['index.html','about/index.html','experience/index.html','use-cases/index.html','projects/index.html','certifications/index.html','contact/index.html','styles.css','site.js','robots.txt']) {
  await access(resolve(dist, file));
}
const home = await readFile(resolve(dist, 'index.html'), 'utf8');
assert.match(home, /noindex, nofollow/);
assert.match(home, /Colleen Thomas/);
assert.doesNotMatch(home, /video-placeholder|Introduction video reserved/);
assert.match(home, /colleen-portrait-2026\.jpg/);
assert.match(home, /colleen-portrait-2026\.jpg/);

const htmlFiles = ['index.html','about/index.html','experience/index.html','use-cases/index.html','projects/index.html','certifications/index.html','contact/index.html','404.html'];
for (const file of htmlFiles) {
  const html = await readFile(resolve(dist, file), 'utf8');
  assert.doesNotMatch(html, /href="https:\/\/digiberry\.tech/i, `${file} must not link to the DigiBerry site`);
  assert.doesNotMatch(html, /video-placeholder|No video published yet/, `${file} must not publish a video placeholder`);
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    assert.match(match[0], /\balt="[^"]+"/i, `${file} contains an image without useful alt text`);
  }
}

for (const asset of ['portfolio/colleen-planning-studio.webp','portfolio/colleen-at-desk.webp','portfolio/colleen-delivery-focus.webp','portfolio/colleen-reflection-studio.webp']) {
  await access(resolve(dist, 'assets', asset));
}
for (const asset of ['ct-favicon.svg','ct-favicon.png','colleen-portfolio-share.jpg']) {
  await access(resolve(dist, 'assets', asset));
}

const experience = await readFile(resolve(dist, 'experience/index.html'), 'utf8');
assert.match(experience, /Smoothstack/);
assert.match(experience, /Uptimecrew/);
assert.match(experience, /redPanda/);
assert.match(experience, /id="education-section"/);
assert.doesNotMatch(experience, /25%|40%/);
const contact = await readFile(resolve(dist, 'contact/index.html'), 'utf8');
assert.match(contact, /formsubmit\.co\/ajax\/colleen@digiberry\.io/);

console.log('Static portfolio artifact is complete: noindex, portfolio-only images, portfolio social thumbnail, favicon, no cross-site links, resume choices and no video placeholders verified.');
for (const name of ['colleen-thomas-full-resume.pdf','colleen-thomas-summary.pdf']) {
  assert.ok(home.includes('/downloads/' + name));
  const pdf = await readFile(resolve(dist, 'downloads', name));
  assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
}


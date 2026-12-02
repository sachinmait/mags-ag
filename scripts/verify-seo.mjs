import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const site = (process.env.SITE_URL || 'https://mags.org.in').replace(/\/+$/, '');
const base = `/${(process.env.SITE_BASE || '/').replace(/^\/+|\/+$/g, '')}`.replace(/\/?$/, '/');
const sitemapIndex = `${site}${base}sitemap-index.xml`;

const read = (file) => readFile(new URL(file, dist), 'utf8');
const locations = (xml) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

async function pages(dir = '') {
  const entries = await readdir(new URL(dir || '.', dist), { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const name = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...await pages(`${name}/`));
    else if (entry.name === 'index.html') results.push(name);
  }
  return results;
}

const robots = await read('robots.txt');
assert.match(robots, /^User-agent: \*\nAllow: \/\n/m);
assert.ok(robots.includes(`Sitemap: ${sitemapIndex}\n`));

const sitemapFiles = locations(await read('sitemap-index.xml'));
assert.ok(sitemapFiles.length > 0);
const sitemapUrls = new Set();
for (const file of sitemapFiles) {
  assert.ok(file.startsWith(`${site}${base}`), `Unexpected sitemap URL: ${file}`);
  for (const url of locations(await read(file.slice(`${site}${base}`.length)))) sitemapUrls.add(url);
}

const expected = new Set();
for (const file of await pages()) {
  const route = path.posix.dirname(file);
  const url = `${site}${base}${route === '.' ? '' : `${route}/`}`;
  const html = await read(file);
  assert.ok(html.includes(`<link rel="canonical" href="${url}">`), `Missing canonical: ${file}`);
  if (route === 'search') {
    assert.ok(html.includes('<meta name="robots" content="noindex, follow">'));
    assert.ok(!sitemapUrls.has(url));
  } else {
    expected.add(url);
  }
}
assert.deepEqual(sitemapUrls, expected);
console.log(`Verified robots.txt, sitemap and canonical URLs for ${expected.size} pages.`);

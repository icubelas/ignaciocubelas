import { readFileSync, readdirSync } from 'node:fs';

const KEY = 'a2b631c029364d9898405b08de8b1b4b';
const HOST = 'ignaciocubelas.com';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

// Collect all URLs from sitemap-*.xml files in dist
const SITEMAP_DIR = './dist/client';
const sitemapFiles = readdirSync(SITEMAP_DIR).filter(
  (f) => f.startsWith('sitemap-') && f.endsWith('.xml') && f !== 'sitemap-index.xml'
);

const urls = sitemapFiles.flatMap((file) => {
  const xml = readFileSync(`${SITEMAP_DIR}/${file}`, 'utf8');
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
});

if (urls.length === 0) {
  console.error('IndexNow: no URLs found in sitemap — aborting');
  process.exit(1);
}

console.log(`IndexNow: submitting ${urls.length} URLs to ${ENDPOINT}`);

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});

if (res.ok || res.status === 202) {
  console.log(`✓ IndexNow accepted (${res.status})`);
} else {
  const body = await res.text().catch(() => '');
  console.error(`✗ IndexNow error ${res.status}: ${body}`);
  process.exit(1);
}

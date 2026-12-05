// SEO-аудит собранного сайта (dist/). Запуск: npm run build && npm run seo:check
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://webcraft.by';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));

let errors = 0;
const fail = (file, msg) => {
  errors++;
  console.log(`✗ ${file}: ${msg}`);
};
const get = (h, re) => h.match(re)?.[1];

for (const file of htmlFiles) {
  const rel = '/' + relative(dist, file).replace(/\\/g, '/');
  const h = readFileSync(file, 'utf8');
  const isNoindex = /name="robots" content="noindex/.test(h);
  const title = get(h, /<title>([^<]*)<\/title>/);
  const desc = get(h, /name="description" content="([^"]*)"/);
  const canonical = get(h, /rel="canonical" href="([^"]*)"/);
  const ogUrl = get(h, /property="og:url" content="([^"]*)"/);
  const ogImage = get(h, /property="og:image" content="([^"]*)"/);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;

  if (!title || title.length < 15 || title.length > 70) fail(rel, `title ${title?.length ?? 0} симв.`);
  if (!desc || desc.length < 70 || desc.length > 160) fail(rel, `description ${desc?.length ?? 0} симв.`);
  if (h1 !== 1) fail(rel, `h1: ${h1}`);
  if (!isNoindex) {
    if (!canonical?.startsWith(ORIGIN + '/')) fail(rel, `canonical ${canonical}`);
    if (ogUrl !== canonical) fail(rel, 'og:url ≠ canonical');
  }
  if (!ogImage?.startsWith(ORIGIN + '/') || !/\.(png|jpe?g)$/.test(ogImage)) fail(rel, `og:image ${ogImage}`);
  else if (!existsSync(join(dist, new URL(ogImage).pathname))) fail(rel, `og:image не найден: ${ogImage}`);

  // Ни одного http:// и www в ссылках и ресурсах (кроме xmlns)
  const insecure = [...h.matchAll(/(?:href|src|content|srcset)="(http:\/\/[^"]+)"/g)].map((m) => m[1]);
  if (insecure.length) fail(rel, `http-ссылки: ${insecure.join(', ')}`);
  if (/(?:href|src|content)="https?:\/\/www\.webcraft\.by/.test(h)) fail(rel, 'ссылка на www.webcraft.by');

  // Изображения
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="[^"]+"/.test(m[0])) fail(rel, `img без alt: ${m[0].slice(0, 80)}`);
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) fail(rel, 'img без width/height');
  }

  // JSON-LD валиден
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const text = JSON.stringify(data);
      if (/"http:\/\/(?!schema\.org)/.test(text)) fail(rel, 'http в JSON-LD');
    } catch {
      fail(rel, 'битый JSON-LD');
    }
  }

  // Внутренние ссылки ведут на существующие страницы
  for (const m of h.matchAll(/href="(\/[^"#?]*)"/g)) {
    const p = m[1];
    const target = p.endsWith('/') ? join(dist, p, 'index.html') : join(dist, p);
    if (!existsSync(target)) fail(rel, `битая ссылка ${p}`);
  }
}

// sitemap
const sm = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.some((l) => !l.startsWith(ORIGIN + '/'))) fail('sitemap', 'адрес не на https://webcraft.by');
if (locs.some((l) => l.includes('404'))) fail('sitemap', '404 в карте сайта');
if ((sm.match(/<lastmod>/g) || []).length !== locs.length) fail('sitemap', 'не у всех URL есть lastmod');

for (const f of ['robots.txt', 'CNAME', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'site.webmanifest', 'og-cover.png']) {
  if (!existsSync(join(dist, f))) fail('dist', `нет ${f}`);
}
if (readFileSync(join(dist, 'CNAME'), 'utf8').trim() !== 'webcraft.by') fail('CNAME', 'должен быть webcraft.by');

console.log(`\nСтраниц: ${htmlFiles.length}, URL в sitemap: ${locs.length}, ошибок: ${errors}`);
process.exit(errors ? 1 : 0);

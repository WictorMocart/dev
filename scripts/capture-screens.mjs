// Снимает скриншоты сайтов из портфолио (десктоп + мобильный) через headless Chrome/Edge
// и сохраняет их в src/assets/work/ в формате WebP. Запуск: npm run screens
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const sites = [
  { slug: 'icosmetologist', url: 'https://icosmetologist.by/' },
  { slug: 'vdomeremont', url: 'https://vdomeremont.by/' },
];

const viewports = [
  { suffix: '', width: 1440, height: 900, scale: 2 },
  // headless Chrome не позволяет окно уже ~500px, поэтому мобильный вид снимаем на 500px
  { suffix: '-mobile', width: 500, height: 1000, scale: 2 },
];

const browserCandidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const browser = browserCandidates.find((p) => existsSync(p));
if (!browser) {
  console.error('Не найден Chrome/Edge. Укажите путь в переменной окружения CHROME_PATH.');
  process.exit(1);
}

const outDir = fileURLToPath(new URL('../src/assets/work/', import.meta.url));
mkdirSync(outDir, { recursive: true });
const tmp = join(tmpdir(), 'webcraft-screens');
mkdirSync(tmp, { recursive: true });

for (const site of sites) {
  for (const vp of viewports) {
    const raw = join(tmp, `${site.slug}${vp.suffix}.png`);
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--lang=ru-RU',
      `--force-device-scale-factor=${vp.scale}`,
      `--window-size=${vp.width},${vp.height}`,
      '--virtual-time-budget=10000',
      `--screenshot=${raw}`,
      site.url,
    ];
    const res = spawnSync(browser, args, { stdio: 'ignore' });
    if (res.status !== 0 || !existsSync(raw)) {
      console.error(`Не удалось снять ${site.url} (${vp.width}px)`);
      continue;
    }
    const target = join(outDir, `${site.slug}${vp.suffix}.webp`);
    await sharp(raw)
      .resize({ width: vp.width * vp.scale, height: vp.height * vp.scale, fit: 'cover', position: 'top' })
      .webp({ quality: 88 })
      .toFile(target);
    console.log(`✓ ${site.slug}${vp.suffix}.webp`);
  }
}

rmSync(tmp, { recursive: true, force: true });

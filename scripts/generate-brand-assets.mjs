// Генерирует растровые брендовые ассеты в public/:
//  • og-cover.png 1200×630 — превью для соцсетей и мессенджеров
//  • favicon.ico (16/32/48), apple-touch-icon.png (180), icon-192.png, icon-512.png, icon-maskable-512.png
// Запуск: npm run assets
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { ogTemplate } from './og-template.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const pub = join(root, 'public');
const tmp = join(tmpdir(), 'webcraft-assets');
mkdirSync(tmp, { recursive: true });

const browser = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
]
  .filter(Boolean)
  .find((p) => existsSync(p));

// ---------- Иконки из favicon.svg ----------
const svg = readFileSync(join(pub, 'favicon.svg'));
const pngAt = (size) => sharp(svg, { density: Math.ceil((72 * size) / 64) * 2 }).resize(size, size).png().toBuffer();

// iOS скругляет иконку сам — нужен непрозрачный квадрат без собственных скруглений
await sharp(await pngAt(180)).flatten({ background: '#121212' }).png().toFile(join(pub, 'apple-touch-icon.png'));
writeFileSync(join(pub, 'icon-192.png'), await pngAt(192));
writeFileSync(join(pub, 'icon-512.png'), await pngAt(512));

// Maskable-иконка: знак на сплошном фоне с безопасной зоной
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#121212' } })
  .composite([{ input: await pngAt(360), gravity: 'centre' }])
  .png()
  .toFile(join(pub, 'icon-maskable-512.png'));

// favicon.ico с PNG-кадрами 16/32/48
const icoSizes = [16, 32, 48];
const frames = await Promise.all(icoSizes.map((s) => pngAt(s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(frames.length, 4);
const dir = Buffer.alloc(16 * frames.length);
let offset = 6 + dir.length;
frames.forEach((buf, i) => {
  const o = i * 16;
  dir.writeUInt8(icoSizes[i], o);
  dir.writeUInt8(icoSizes[i], o + 1);
  dir.writeUInt16LE(1, o + 4);
  dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(buf.length, o + 8);
  dir.writeUInt32LE(offset, o + 12);
  offset += buf.length;
});
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([header, dir, ...frames]));
console.log('✓ favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png');

// ---------- OG-обложка ----------
if (!browser) {
  console.error('Chrome/Edge не найден — og-cover.png не создан. Укажите CHROME_PATH.');
  process.exit(1);
}
const htmlPath = join(tmp, 'og.html');
const rawPng = join(tmp, 'og.png');
writeFileSync(htmlPath, ogTemplate(root), 'utf8');
spawnSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=3000',
    `--screenshot=${rawPng}`,
    pathToFileURL(htmlPath).href,
  ],
  { stdio: 'ignore' },
);
if (!existsSync(rawPng)) {
  console.error('Не удалось отрендерить og-cover.png');
  process.exit(1);
}
await sharp(rawPng)
  .resize(1200, 630, { fit: 'cover', position: 'top' })
  .png({ compressionLevel: 9 })
  .toFile(join(pub, 'og-cover.png'));
console.log('✓ og-cover.png 1200×630');

rmSync(tmp, { recursive: true, force: true });

// HTML-шаблон OG-обложки 1200×630 с фирменными шрифтами (@fontsource)
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function ogTemplate(root) {
  const f = (pkg, file) => pathToFileURL(join(root, 'node_modules', '@fontsource', pkg, 'files', file)).href;
  const face = (family, pkg, weight, style, subset) =>
    `@font-face{font-family:'${family}';font-weight:${weight};font-style:${style};src:url('${f(pkg, `${pkg}-${subset}-${weight}-${style}.woff2`)}') format('woff2');unicode-range:${subset === 'latin' ? 'U+0000-00FF,U+2000-206F' : 'U+0400-04FF'}}`;

  const faces = ['latin', 'cyrillic']
    .flatMap((s) => [
      face('Playfair Display', 'playfair-display', 500, 'normal', s),
      face('Playfair Display', 'playfair-display', 400, 'italic', s),
      face('JetBrains Mono', 'jetbrains-mono', 400, 'normal', s),
      face('Manrope', 'manrope', 500, 'normal', s),
    ])
    .join('\n');

  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>
${faces}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;background:radial-gradient(120% 120% at 10% 0%,rgba(197,160,89,.32) 0%,transparent 45%),linear-gradient(135deg,#1c1a16 0%,#121212 60%,#2a251c 100%);color:#f7f5f0;font-family:'Manrope',sans-serif;padding:72px 80px}
.ring{position:absolute;right:-90px;top:-120px;width:460px;height:460px;border:1px solid rgba(197,160,89,.3);border-radius:50%}
.ring2{position:absolute;right:40px;top:10px;width:200px;height:200px;border:1px solid rgba(197,160,89,.18);border-radius:50%}
.eyebrow{font-family:'JetBrains Mono',monospace;font-size:22px;letter-spacing:.32em;text-transform:uppercase;color:#c5a059}
.name{font-family:'Playfair Display',serif;font-weight:500;font-size:132px;letter-spacing:.08em;line-height:1;margin-top:34px}
.name span{color:#c5a059}
.tag{font-family:'Playfair Display',serif;font-style:italic;font-size:44px;color:#e0dccf;margin-top:26px}
.rule{width:420px;height:1px;background:rgba(197,160,89,.6);margin-top:44px}
.foot{position:absolute;left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:flex-end;font-family:'JetBrains Mono',monospace;font-size:24px;letter-spacing:.06em;color:#9c978c}
.foot b{color:#f7f5f0;font-weight:400}
</style></head><body>
<div class="ring"></div><div class="ring2"></div>
<p class="eyebrow">Цифровое ателье · Гомель</p>
<p class="name">WEBCRAFT<span>.</span></p>
<p class="tag">Сайты · Интерфейсы · Приложения</p>
<div class="rule"></div>
<div class="foot"><span>Разработка сайтов и приложений</span><b>webcraft.by</b></div>
</body></html>`;
}

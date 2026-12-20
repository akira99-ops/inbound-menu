#!/usr/bin/env node
// Usage: node tools/build_menu.js samples/izakaya-demo.json [--base-url https://example.com/menus]
// Output: dist/<slug>/index.html (multilingual mobile menu), qr.png, poster.html (printable table/door QR sign)
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

const LANGS = ['en', 'zh', 'ko', 'ja'];
const LANG_LABEL = { en: 'English', zh: '繁體中文', ko: '한국어', ja: '日本語' };
const ALLERGEN = {
  egg: { en: 'Egg', zh: '蛋', ko: '달걀', ja: '卵' },
  milk: { en: 'Milk', zh: '乳', ko: '우유', ja: '乳' },
  wheat: { en: 'Wheat', zh: '小麥', ko: '밀', ja: '小麦' },
  buckwheat: { en: 'Buckwheat', zh: '蕎麥', ko: '메밀', ja: 'そば' },
  peanut: { en: 'Peanut', zh: '花生', ko: '땅콩', ja: '落花生' },
  shrimp: { en: 'Shrimp', zh: '蝦', ko: '새우', ja: 'えび' },
  crab: { en: 'Crab', zh: '蟹', ko: '게', ja: 'かに' },
  walnut: { en: 'Walnut', zh: '核桃', ko: '호두', ja: 'くるみ' },
  soy: { en: 'Soy', zh: '大豆', ko: '대두', ja: '大豆' },
  fish: { en: 'Fish', zh: '魚', ko: '생선', ja: '魚' },
  sesame: { en: 'Sesame', zh: '芝麻', ko: '참깨', ja: 'ごま' },
  pork: { en: 'Pork', zh: '豬肉', ko: '돼지고기', ja: '豚肉' },
};
const TAG = {
  popular: { en: '★ Popular', zh: '★ 人氣', ko: '★ 인기', ja: '★ 人気' },
  vegetarian: { en: 'Vegetarian', zh: '素食（蛋奶）', ko: '채식', ja: 'ベジタリアン' },
  vegan: { en: 'Vegan', zh: '純素', ko: '비건', ja: 'ヴィーガン' },
  alcohol: { en: 'Alcohol', zh: '含酒精', ko: '알코올', ja: 'アルコール' },
  spicy: { en: 'Spicy', zh: '辣', ko: '매움', ja: '辛い' },
  'raw-egg': { en: 'Raw egg', zh: '生蛋', ko: '날달걀', ja: '生卵' },
  'raw-fish': { en: 'Raw fish', zh: '生魚', ko: '날생선', ja: '生魚' },
};
const UI = {
  rules: { en: 'Good to know', zh: '用餐須知', ko: '알아두세요', ja: 'ご案内' },
  allergens: { en: 'Contains', zh: '含有', ko: '포함', ja: '含む' },
  order: { en: 'How to order', zh: '點餐方式', ko: '주문 방법', ja: 'ご注文方法' },
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (obj) => LANGS.map((l) => `<span lang="${l}" data-l="${l}">${esc(obj?.[l] || obj?.en || '')}</span>`).join('');
const yen = (n) => '¥' + Number(n).toLocaleString('ja-JP');

function validate(m) {
  const errs = [];
  if (!m.slug || !/^[a-z0-9-]+$/.test(m.slug)) errs.push('slug must be lowercase a-z0-9-');
  for (const s of m.sections || []) for (const it of s.items || []) {
    for (const a of it.allergens || []) if (!ALLERGEN[a]) errs.push(`unknown allergen "${a}" in item ${it.no}`);
    for (const g of it.tags || []) if (!TAG[g]) errs.push(`unknown tag "${g}" in item ${it.no}`);
    for (const l of LANGS) if (!it.name?.[l]) errs.push(`missing name.${l} in item ${it.no}`);
    if (typeof it.price !== 'number') errs.push(`price must be number in item ${it.no}`);
  }
  if (errs.length) { console.error('Validation failed:\n- ' + errs.join('\n- ')); process.exit(1); }
}

function renderMenu(m) {
  const items = (s) => s.items.map((it) => `
      <article class="item" id="item-${esc(it.no)}">
        <div class="row"><span class="no">${esc(it.no)}</span><h3>${t(it.name)}</h3><span class="price">${yen(it.price)}</span></div>
        <p class="ja-name" lang="ja">${esc(it.name.ja)}</p>
        ${it.desc && (it.desc.en || it.desc.ja) ? `<p class="desc">${t(it.desc)}</p>` : ''}
        <div class="chips">
          ${(it.tags || []).map((g) => `<span class="chip tag-${esc(g)}">${t(TAG[g])}</span>`).join('')}
          ${(it.allergens || []).length ? `<span class="chip allergen">${t(UI.allergens)}: ${(it.allergens).map((a) => t(ALLERGEN[a])).join(', ')}</span>` : ''}
        </div>
      </article>`).join('');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(m.name.en)} — Menu</title>
<meta name="description" content="${esc(m.tagline?.en || '')}">
<style>
:root{--ink:#1d1b18;--muted:#6b645b;--line:#e6dfd4;--bg:#fbf8f3;--accent:#b4441f}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,-apple-system,"Hiragino Sans","Noto Sans JP","PingFang TC","Apple SD Gothic Neo",sans-serif;color:var(--ink);background:var(--bg)}
header{padding:20px 16px 8px;max-width:720px;margin:auto}h1{margin:0;font-size:1.5rem}.tagline{color:var(--muted);margin:4px 0 0}
nav.langs{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);display:flex;gap:6px;padding:8px 16px;overflow-x:auto;z-index:2}
nav.langs button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:.9rem;cursor:pointer;white-space:nowrap}
nav.langs button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
main{max-width:720px;margin:auto;padding:0 16px 48px}
.box{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:16px 0}.box h2{font-size:1rem;margin:0 0 6px}.box ul{margin:0;padding-left:1.2em}
section h2.sec{font-size:1.15rem;margin:28px 0 8px;border-bottom:2px solid var(--ink);padding-bottom:4px}
.item{padding:12px 0;border-bottom:1px solid var(--line)}.row{display:flex;gap:10px;align-items:baseline}
.no{flex:none;min-width:2.2em;text-align:center;font-weight:700;background:var(--ink);color:#fff;border-radius:6px;padding:0 6px}
.item h3{flex:1;margin:0;font-size:1.05rem}.price{font-weight:700;white-space:nowrap}
.ja-name{margin:2px 0 0 calc(2.2em + 22px);color:var(--muted);font-size:.85rem}.desc{margin:4px 0 0 calc(2.2em + 22px);color:#3b3731}
.chips{margin:6px 0 0 calc(2.2em + 22px);display:flex;flex-wrap:wrap;gap:6px}.chip{font-size:.78rem;border-radius:6px;padding:1px 8px;background:#f1ece4}
.chip.allergen{background:#fdecea;color:#8a1c12}.tag-vegan,.tag-vegetarian{background:#e7f4e4;color:#24561c}.tag-popular{background:#fff3d6;color:#7a5200}
footer{color:var(--muted);font-size:.85rem;max-width:720px;margin:auto;padding:0 16px 40px}
[data-l]{display:none}html[data-lang=en] [data-l=en],html[data-lang=zh] [data-l=zh],html[data-lang=ko] [data-l=ko],html[data-lang=ja] [data-l=ja]{display:inline}
html[data-lang=ja] .ja-name{display:none}
</style></head>
<body>
<header><h1>${t(m.name)}</h1><p class="tagline">${t(m.tagline)}</p></header>
<nav class="langs" aria-label="Language">${LANGS.map((l) => `<button data-set="${l}" aria-pressed="false">${LANG_LABEL[l]}</button>`).join('')}</nav>
<main>
  <div class="box"><h2>${t(UI.rules)}</h2><ul>${(m.house_rules || []).map((r) => `<li>${t(r)}</li>`).join('')}<li>${t(m.currency_note)}</li></ul></div>
  <div class="box"><h2>${t(UI.order)}</h2><p style="margin:0">${t(m.how_to_order)}</p></div>
  ${m.sections.map((s) => `<section><h2 class="sec">${t(s.title)}</h2>${items(s)}</section>`).join('')}
</main>
<footer><p>${t(m.footer)}</p></footer>
<script>
(function(){var L=${JSON.stringify(LANGS)};function set(l){document.documentElement.dataset.lang=l;document.documentElement.lang=l==='zh'?'zh-Hant':l;
document.querySelectorAll('[data-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l)});try{localStorage.setItem('menu-lang',l)}catch(e){}}
var q=new URLSearchParams(location.search).get('lang');var saved=null;try{saved=localStorage.getItem('menu-lang')}catch(e){}
var nav=(navigator.language||'en').slice(0,2);set(L.indexOf(q)>=0?q:L.indexOf(saved)>=0?saved:L.indexOf(nav)>=0?nav:'en');
document.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){set(b.dataset.set)}});})();
</script>
</body></html>`;
}

function renderPoster(m, qrDataUrl, url) {
  return `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>QR poster — ${esc(m.name.ja)}</title>
<style>@page{size:A5;margin:12mm}body{font-family:system-ui,"Hiragino Sans","Noto Sans JP",sans-serif;text-align:center;color:#1d1b18}
h1{font-size:28px;margin:8mm 0 2mm}p{margin:1mm 0;font-size:16px}img{width:70mm;height:70mm;margin:6mm auto}.url{font-size:10px;color:#777;word-break:break-all}</style></head>
<body><h1>MENU</h1><p>English / 繁體中文 / 한국어</p><img src="${qrDataUrl}" alt="QR code"><p><b>Scan for our menu in your language</b></p>
<p>掃描查看中文菜單 ・ 스캔하여 한국어 메뉴 보기</p><p style="margin-top:6mm">${esc(m.name.ja)}</p><p class="url">${esc(url)}</p></body></html>`;
}

(async () => {
  const [, , file, ...rest] = process.argv;
  if (!file) { console.error('usage: build_menu.js <menu.json> [--base-url URL]'); process.exit(2); }
  const bi = rest.indexOf('--base-url');
  const base = bi >= 0 ? rest[bi + 1].replace(/\/$/, '') : 'https://example.com/menus';
  const m = JSON.parse(fs.readFileSync(file, 'utf8'));
  validate(m);
  const out = path.join(__dirname, '..', 'dist', m.slug);
  fs.mkdirSync(out, { recursive: true });
  const url = `${base}/${m.slug}/`;
  fs.writeFileSync(path.join(out, 'index.html'), renderMenu(m));
  await QRCode.toFile(path.join(out, 'qr.png'), url, { width: 1024, margin: 2, errorCorrectionLevel: 'M' });
  fs.writeFileSync(path.join(out, 'poster.html'), renderPoster(m, await QRCode.toDataURL(url, { width: 600, margin: 1 }), url));
  const n = m.sections.reduce((a, s) => a + s.items.length, 0);
  console.log(`Built ${out} (${n} items, ${LANGS.length} languages) → ${url}`);
})();

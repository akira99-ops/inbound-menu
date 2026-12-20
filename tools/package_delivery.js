// Package a built menu for delivery: dist/<slug>/ → deliveries/<slug>.zip (index.html, qr.png, poster.pdf, README.txt)
// Usage: node tools/package_delivery.js <slug>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
(async () => {
  const slug = process.argv[2];
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) { console.error('usage: package_delivery.js <slug>'); process.exit(2); }
  const root = path.join(__dirname, '..'), src = path.join(root, 'dist', slug);
  if (!fs.existsSync(src)) { console.error('build first: node tools/build_menu.js samples/<file>.json'); process.exit(1); }
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(src, 'poster.html'));
  await p.pdf({ path: path.join(src, 'poster.pdf'), format: 'A5', printBackground: true });
  await b.close();
  fs.writeFileSync(path.join(src, 'README.txt'),
`納品物
- index.html : 多言語Webメニュー（公開URLはトークルームでお知らせしたもの）
- qr.png     : QRコード画像（メニューやPOPに貼り付けて使えます）
- poster.pdf : A5サイズの掲示用ポスター（そのまま印刷できます）
アレルゲン表示はいただいた原材料情報に基づいています。掲示前に必ず内容をご確認ください。
`);
  fs.mkdirSync(path.join(root, 'deliveries'), { recursive: true });
  const zip = path.join(root, 'deliveries', `${slug}.zip`);
  execFileSync('python3', ['-I', '-c', `import zipfile,sys,os
src,zp=sys.argv[1],sys.argv[2]
with zipfile.ZipFile(zp,'w',zipfile.ZIP_DEFLATED) as z:
  for f in ['index.html','qr.png','poster.pdf','README.txt']: z.write(os.path.join(src,f),f)`, src, zip]);
  console.log('packaged', zip);
})();

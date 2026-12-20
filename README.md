# インバウンド・メニュー

訪日客が来る個人経営の飲食店向けに、**英語・繁体字・韓国語のQRメニュー**（料理説明・アレルゲン・お通し等のルール付き）と**Googleマップ英語対応**を代行する事業。

## 現状（2026-12-20）
- Stage 2（商品はほぼ完成）。**売上 ¥0**。公開・出品・営業はオーナー承認待ち（TASKS.md の🔒）。

## ファイル
| パス | 内容 |
|---|---|
| BUSINESS_PLAN.md | 事業計画 |
| MARKET_RESEARCH.md | 市場調査・競合（出典付き） |
| IDEAS.md | アイデア31件と評価 |
| ROADMAP.md / TASKS.md | 計画・タスク |
| FINANCIALS.md | 実績値・ユニットエコノミクス |
| DECISION_LOG.md | 意思決定の記録 |
| WEEKLY_REPORT.md | 週次報告 |
| tools/build_menu.js | メニューJSON → 多言語Webメニュー＋QR＋ポスター |
| tools/score_ideas.py | アイデア評価表の生成 |
| samples/ | デモ用メニューデータ（架空店舗） |
| site/ | LP・法務ページ |
| sales/ | ココナラ出品原稿・出品画像・トークルーム定型文・営業テンプレート |
| tools/render_listing_images.js | 出品画像（1220×1240）の書き出し |
| tools/package_delivery.js | 納品ZIP（HTML・QR・ポスターPDF）の作成 |
| ops/ | ヒアリングシート |

## 使い方
```bash
npm install
node tools/build_menu.js samples/izakaya-demo.json --base-url https://<公開先>/menus
# → dist/izakaya-demo/{index.html, qr.png, poster.html}

# 公開用サイト一式（LP＋法務ページ＋全メニュー）を _site/ に作る
./tools/build_site.sh
```

## 公開
`main` へのpushで `.github/workflows/pages.yml` がGitHub Pagesにデプロイする（リポジトリがPublicで、Settings → Pages → Source が「GitHub Actions」の場合のみ実行）。
- LP: https://akira99-ops.github.io/inbound-menu/
- デモ: https://akira99-ops.github.io/inbound-menu/menus/izakaya-demo/

## 納品フロー
1. 顧客からメニューの写真とヒアリングシート（ops/intake_form.md）を受け取る
2. AIで書き起こしと翻訳の下書き → samples/ の形式でJSONを作る
3. 人が確認（アレルゲンは店主の申告どおりか）→ `build_menu.js` でビルド
4. 公開し、QR・ポスターを納品 → 店主が最終確認

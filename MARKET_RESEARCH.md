# MARKET_RESEARCH.md — 市場調査・競合分析

調査日：2026-12-20（第1回）。**[事実]** は情報源で確認したもの、**[推定]** は自分の推論、**[未確認]** は要検証。

## 1. 需要
- [事実] 2025年の訪日外客数は4,268万3,600人、前年比+15.8%で過去最高。訪日客の消費額は9兆4,559億円で過去最高。— [JNTO 2026-01-21 発表](https://www.jnto.go.jp/news/press/20260121_monthly.html)、[訪日ラボ](https://honichi.com/news/2026/01/23/chokankaiken/)
- [事実・反証] 2026年上半期の累計は2,108万人、前年同期比-2.0%。中国からの訪日が大きく減少（2025年12月単月で-45%）。成長は鈍化しているが、規模は2019年を大きく上回る。— [Travel Voice](https://www.travelvoice.jp/20260121-159116)、[やまとごころ](https://yamatogokoro.jp/inbound_data/59128/)
- [事実] 東京都の訪日外国人調査（n=845）では、約6割が飲食店で多言語対応に困った経験あり。上位は「メニューが翻訳されていない」「写真がない」「店員と言葉が通じない」。発行年は未確認。— [東京都産業労働局PDF](https://www.sangyo-rodo.metro.tokyo.lg.jp/tourism/c84296395f1a24f175de7ff55ee5d373.pdf)
- [事実] 2026年1月、英語メニューの価格を日本語の約2倍にしたラーメン店が報道された。英語メニューと価格表示は関心の高い話題。— [SoraNews24](https://soranews24.com/2026/01/08/ramen-restaurants-english-menu-prices-are-nearly-double-its-japanese-ones-denies-discriminating/amp)
- [事実] 訪日客は英語でのGoogle検索・Googleマップで店を探すという指摘がある（集客業者のブログで、定量データはない）。— [utsubo](https://www.utsubo.com/ja/blog/inbound-multilingual-sns-google-maps-guide)、[0120.co.jp](https://0120.co.jp/blog/shobai-ai-132/)

## 2. 競合・代替手段
| 種類 | 例 | 価格 | 弱み（＝当方の余地） |
|---|---|---|---|
| 無料の自治体ツール | EAT東京（13言語、印刷用メニュー） | 無料 | 機械翻訳で料理説明が弱い。店主が自分で作る必要がある — [Money Forward](https://biz.moneyforward.com/restaurant/basic/3415/) |
| 旅行者側のアプリ | Google翻訳カメラ、Lens、Yumini等 | 無料〜 | 料理名の直訳が中心で、お通し・だし・注文ルールは分からない — [Google blog](https://blog.google/intl/ja-jp/company-news/technology/2017_01_wordlens/) |
| QRメニューSaaS | Restsify €9.99/月、IAMenu €39/月、Menuxio €49〜99/月、MyQRMenu $19〜 | 月額 | 店主のセルフサービスで、日本語サポートが弱い。解約するとQRが無効になる — [比較記事](https://omidsaffari.com/ja/blog/iamenu-vs-menuxio-ja) |
| 口コミ管理SaaS | 口コミコム（多言語フードメニュー機能 2025年9月〜） | 未確認 | 多店舗・チェーン向け — [訪日ラボ](https://honichi.com/news/2025/09/25/kcom_mlfoodmenu/) |
| ココナラ個人出品 | 英訳 1,500円/100字、外国語メニュー作成 | 数千〜数万円 | 販売実績0の出品もあり、競争はまだ緩い [推定] — [例1](https://coconala.com/services/362387)、[例2](https://coconala.com/services/4278158) |
| MEO代行 | 月1〜3万円（基本）、2〜8万円（固定型）、49,800円〜 | 月額 | 高価で、英語・インバウンドに特化していない — [NTT東日本](https://business.ntt-east.co.jp/column/service/hpsupport/meo-hiyou.html)、[atsoho](https://atsoho.com/blog/restaurant-meo-service-cost) |
| 海外のAI口コミ返信 | ReviewVoice $11/月、RightResponse $19/拠点/月 | 月額 | 日本語UI・日本の店舗向けではない — [Capterra](https://www.capterra.com/p/10188768/Review-Voice/) |

## 3. 補助金（営業トークに使える可能性）
- [事実] 観光庁の受入環境整備高度化事業：多言語化を含み、補助率1/2以内。ただし地域の計画を通じて実施する枠組み。— [観光庁PDF](https://www.mlit.go.jp/kankocho/content/001909639.pdf)
- [事実] 自治体ごとに多言語化の支援がある（例：上越市）。— [上越市PDF](https://www.city.joetsu.niigata.jp/uploaded/attachment/249384.pdf)
- [未確認] 2027年度の公募内容。営業前に、対象地域ごとに確認する。

## 4. 手数料・コスト
- [事実] ココナラの販売手数料は22%（税込）。— [ココナラ公式](https://coconala.com/news/532)
- [事実] Stripeの国内カード手数料は3.6%（料金ページ）。ただし3.5%と書かれたページもあり、申込前に確認する。— [Stripe](https://stripe.com/jp/payments/pricing)
- [推定] ホスティングはGitHub Pages／Cloudflare Pagesの無料枠で¥0。独自ドメインは年1,500〜3,000円程度。

## 5. 顧客の声・リスク
- [事実] 「小さなツールに月額は払いにくいが、買い切りなら払う」という声（HN）。→ 入口を買い切りにする根拠。— [HN](https://hn.nuxt.dev/item/44019193)
- [リスク] アレルゲン表示の誤りは健康被害につながる → 原材料は店主が申告し、最終確認も店主が行うことを規約と納品フローに明記。
- [リスク] 繁体字・韓国語の品質 → ネイティブのチェック体制が未確保（TASKS参照）。

## 次回の調査項目（週次）
- ココナラ「英語メニュー」カテゴリの出品数・販売実績・価格帯を一覧化する
- 浅草・難波などの個人店で、英語メニューがない店の割合をサンプル調査する（Googleマップ目視、20店）
- 口コミコムなど国内競合の価格

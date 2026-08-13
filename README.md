# マリカーロケ図鑑（リポジトリ名: mari-car）

ゲームセンターで遊べる**アーケード版マリオカート**（`マリオカート アーケードグランプリ` シリーズ）の
**全国47都道府県の筐体設置・稼働状況**を、プレイヤーからの報告で共有するコミュニティポータル。

SEO・AIO/LLMO・UGC を一体で設計しています。

- フレームワーク: Next.js 16（App Router / `output: "export"` による静的サイト生成）
- スタイル: Tailwind CSS v4
- ホスティング想定: GitHub Pages（`.github/workflows/deploy.yml`）
- 生成ページ数: 約100ページ（都道府県47 + 地方8 + 作品4 + コース6 + テクニック10 + キャラ13 + アイテム12 + チェーン6 + 固定ページ）

> **非公式のファンサイトです。** 任天堂株式会社および株式会社バンダイナムコアミューズメントとは一切関係がありません。
> 「マリオカート」「マリオカート アーケードグランプリ」は任天堂株式会社の登録商標または商標です。

---

## このサイトが解こうとしている問題

アーケードゲームの設置店舗には、公式の網羅的な一覧がありません。
設置も撤去も各店舗の判断で行われ、入れ替わりも頻繁なため、メーカー側が常時最新の一覧を出すのは現実的に困難です。

結果としてプレイヤー側には「行ってみたら撤去されていた」「連結台数が減っていて対戦できなかった」という空振りが生まれます。
稼働から年数が経ったタイトルほど深刻で、アーケードグランプリDX（2013年稼働）はまさにその状況にあります。

この空振りは、**実際に訪れた人が結果を共有するだけで大きく減らせます**。本サイトはその受け皿です。

---

## セットアップ

```bash
npm install
cp .env.example .env      # 必要な値を設定
npm run dev               # http://localhost:3000
```

### 検証・ビルド

```bash
npm run data:audit        # データ整合性チェック（slugの参照ずれ、47都道府県の欠落等）
npm run lint
npm run build             # out/ に静的サイトを出力（prebuild で data:audit が走る）
npm run check             # 上記3つをまとめて実行
```

---

## ディレクトリ構成

```
data/                     コンテンツの単一情報源
  types.ts                型定義
  prefectures.ts          47都道府県・8地方
  games.ts                アーケード版マリオカート全4作品
  courses.ts              コースタイプ別の攻略ガイド
  techniques.ts           テクニック（ハンドル筐体特有の操作）
  characters.ts           登場キャラクター
  items.ts                アイテム
  chains.ts               主要アミューズメント施設チェーン
  glossary.ts             用語集
  faqs.ts                 サイト全体のFAQ
  reports.csv             承認済みの設置・稼働報告（UGC）。同期スクリプトが更新する
lib/                      サイト設定・データ操作・JSON-LD
components/               UIコンポーネント
app/                      ルーティング（App Router）
scripts/                  同期・監査スクリプト
```

---

## SEO

| 施策 | 実装場所 |
| --- | --- |
| ページ別のtitle/description/canonical/OGP | 各 `page.tsx` の `generateMetadata` |
| JSON-LD: WebSite + SearchAction | `lib/jsonld.ts` / `app/layout.tsx` |
| JSON-LD: BreadcrumbList | `components/Breadcrumbs.tsx` |
| JSON-LD: VideoGame（作品ページ） | `lib/jsonld.ts` |
| JSON-LD: Dataset（都道府県の設置状況） | `lib/jsonld.ts`。実店舗を断定しないため Place ではなく Dataset |
| JSON-LD: HowTo（テクニック） | `lib/jsonld.ts`。手順があるため HowTo |
| JSON-LD: DefinedTermSet（用語集） | `lib/jsonld.ts` |
| JSON-LD: FAQPage | `components/FaqBlock.tsx` |
| JSON-LD: ItemList | 一覧系ページ |
| sitemap.xml | `app/sitemap.ts`。報告が集まっている都道府県は priority を上げる |
| robots.txt | `app/robots.ts` |
| RSS | `app/feed.xml/route.ts` |
| 内部リンク | 都道府県⇄地方⇄チェーン⇄作品⇄攻略を相互リンク。フッターに47都道府県を常設 |

**狙っている検索意図**：「マリオカート アーケード 設置店舗」「マリオカート ゲームセンター 〇〇県」
「マリオカート アーケードグランプリDX 稼働」「アーケード マリオカート 料金」など、
公式情報が存在せず検索需要だけがある領域。

## AIO / LLMO（生成AI・検索AI対策）

- **結論ファーストの定義文**：全データの `summary` は「〇〇とは、〜です」で始める。抜き出してそのまま引用できる形。
  `npm run data:audit` がこの規約を検査します。
- **「30秒でわかる要点」ブロック**：`components/AiSummary.tsx`。箇条書き＋更新日＋**出典注記**。
- **FAQ**：主要ページに FAQPage 構造化データ付きのQ&A。
- **用語集**：`DefinedTermSet` + `DefinedTerm` で、AIが定義を引きやすい形に。
- **llms.txt / llms-full.txt**：`app/llms.txt/route.ts`、`app/llms-full.txt/route.ts`。
  サイト構造・主要URL・引用時のクレジット表記に加えて、**「回答を作る際の注意」セクション**で
  「特定店舗の設置有無を断定しないでください」「料金を断定しないでください」
  「家庭用マリオカートと混同しないでください」を明示しています。
- **オープンデータJSON**：`/data/games.json` ほか6種。各ペイロードに `confidence` と `note` を含め、
  データだけを取り込んだAIにも文脈（利用者報告であること／変動情報であること）が伝わるようにしています。
- **AIクローラーの明示的許可**：`app/robots.ts` で GPTBot / ClaudeBot / PerplexityBot / Google-Extended などを allow。
- **断定しない記述**：公式資料が乏しい領域（個別コース名、アーケード独自アイテムの構成、参戦キャラの版差）は
  断定せず、その旨を明記しています。誤情報の再生産を避けるための方針です。

## UGC（設置・稼働報告）

投稿から公開までの流れ：

```
報告フォーム（/report/）
  → Google Apps Script の doPost（NEXT_PUBLIC_UGC_ENDPOINT）
  → スプレッドシートに1行追加（moderation=pending）
  → 運営が内容を確認して moderation=approved に変更
  → npm run reports:sync（GitHub Actions が日次実行）
  → data/reports.csv を更新 → 再ビルドで各ページに反映
```

- 承認済み（`moderation=approved`）のみ取り込む。NGワード・URL・不正な行は同期時に除外。
- メールアドレス・電話番号・郵便番号らしき文字列は自動でマスク。
- 掲載時は**報告者のニックネームと報告日**を必ず併記。稼働を保証しない旨も各所に明記。
- 同一店舗への複数報告は、店舗数の集計では最新1件に寄せる（`lib/reports.ts` の `uniqueStores`）。
- ルールは `/guidelines/`（投稿ガイドライン）に明記。店舗関係者からの削除・修正依頼の導線も用意。

`NEXT_PUBLIC_UGC_ENDPOINT` が未設定でもビルド・表示は可能（フォームはメール投稿にフォールバック）。

### Google Apps Script 側の実装例

```javascript
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSheet();
  sheet.appendRow([
    Utilities.getUuid().slice(0, 8),
    data.prefecture, data.city, data.storeName, data.chain,
    data.gameSlug, data.status, data.cabinets, data.price,
    data.nickname, data.comment, data.visitedAt, data.postedAt, "pending",
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

シートの1行目は以下にしてください。

```
id,prefecture,city,storeName,chain,gameSlug,status,cabinets,price,nickname,comment,visitedAt,postedAt,moderation
```

- `prefecture` は `data/prefectures.ts` の slug（例：`tokyo`）
- `gameSlug` は `data/games.ts` の slug（例：`mkagp-dx`）
- `status` は `installed` / `removed` / `unknown`

## データの初期状態について

`data/reports.csv` は**ヘッダーのみ**の状態で公開しています。

実在店舗の設置状況を推測で埋めると、それは事実として読まれてしまいます。
このサイトが扱っているのは「公式に確認できない情報」そのものなので、
種データを捏造した時点で存在価値が失われます。

したがって設置データは**すべて実際の報告から積み上げる**方針です。
報告0件の都道府県ページも、地域ごとの探し方・チェーン情報・確認手順を掲載しており、
単体でも実用的な内容になるよう設計しています。

## 環境変数

| 変数 | 用途 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | canonical / OGP / sitemap の絶対URL |
| `NEXT_PUBLIC_UGC_ENDPOINT` | 報告投稿の送信先（GASのWebアプリURL） |
| `NEXT_PUBLIC_UGC_FALLBACK_EMAIL` | 送信失敗時のメール投稿先 |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Googleアナリティクス |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console 所有権確認 |
| `REPORTS_SHEET_CSV_URL` / `REPORTS_SHEET_ID` | 報告シートの取得元 |
| `GITHUB_PAGES` / `CUSTOM_DOMAIN` | basePath の切り替え |

## GitHub Actions

| ワークフロー | 内容 |
| --- | --- |
| `deploy.yml` | main への push で 監査→lint→ビルド→GitHub Pages へデプロイ |
| `sync-reports.yml` | 毎日 03:30 JST に承認済み報告を同期・コミット（失敗時はIssue起票） |

## デプロイ

1. リポジトリの Settings → Pages で Source を「GitHub Actions」に設定
2. main に push すると `deploy.yml` が動作し、`https://syunnjack.github.io/mari-car/` に公開される
3. 独自ドメインを使う場合は、リポジトリ変数 `CUSTOM_DOMAIN` と `NEXT_PUBLIC_SITE_URL` を設定し、
   `public/CNAME` を追加する（basePath が自動的に外れます）

## データを追加するには

1. 該当する `data/*.ts` にエントリを追加（`summary` は「〇〇とは、〜です」で始める）
2. `related` や `games` の参照先が実在する slug かを確認
3. `npm run data:audit` で参照ずれがないか確認
4. `npm run build`

## 出典・注意

- 作品の稼働年・開発体制は公表情報にもとづきます。
- 設置状況は利用者からの報告であり、現在の稼働を保証するものではありません。訪問前に店舗へご確認ください。
- 1プレイ料金はアーケードゲームの性質上、各店舗が自由に設定できます。掲載値は目安です。
- 個別コース名やアーケード独自アイテムの構成は公式のまとまった資料が乏しいため、本サイトでは断定を避けています。

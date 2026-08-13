#!/usr/bin/env node
/**
 * データ整合性チェック。
 * ビルド前（prebuild）に走らせ、slug の参照ずれや必須項目の欠落で
 * 静かに壊れたページが公開されるのを防ぐ。
 *
 * TypeScript のデータファイルを直接読まず、正規表現で slug を拾う軽量な方式にしている。
 * （ビルド前に走る前提なので、依存を増やさず素の Node で完結させる）
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const errors = [];
const warnings = [];

function read(relativePath) {
  const full = path.join(ROOT, relativePath);
  if (!fs.existsSync(full)) {
    errors.push(`ファイルがありません: ${relativePath}`);
    return "";
  }
  return fs.readFileSync(full, "utf8");
}

/** `slug: "..."` を順に拾う */
function collectSlugs(source) {
  return [...source.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/** `related: [...]` の中身を拾う */
function collectRelated(source) {
  return [...source.matchAll(/related:\s*\[([^\]]*)\]/g)].flatMap((m) =>
    [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]),
  );
}

function checkDuplicates(label, slugs) {
  const seen = new Set();
  for (const slug of slugs) {
    if (seen.has(slug)) errors.push(`${label}: slug が重複しています → ${slug}`);
    seen.add(slug);
  }
}

// ---- 各データファイルの slug を集める --------------------------------------

const gamesSource = read("data/games.ts");
const coursesSource = read("data/courses.ts");
const charactersSource = read("data/characters.ts");
const itemsSource = read("data/items.ts");
const techniquesSource = read("data/techniques.ts");
const chainsSource = read("data/chains.ts");

// prefectures.ts には regions と prefectures の2つの配列が入っているので、
// slug を拾う前に prefectures 側だけを切り出す（regions の slug と重複するため）
const prefecturesFile = read("data/prefectures.ts");
const prefecturesSplit = prefecturesFile.split("export const prefectures");
const regionsSource = prefecturesSplit[0] ?? "";
const prefecturesSource = prefecturesSplit[1] ?? "";
if (prefecturesSplit.length < 2) {
  errors.push("data/prefectures.ts に `export const prefectures` が見つかりません");
}

const gameSlugs = collectSlugs(gamesSource);
const courseSlugs = collectSlugs(coursesSource);
const characterSlugs = collectSlugs(charactersSource);
const itemSlugs = collectSlugs(itemsSource);
const techniqueSlugs = collectSlugs(techniquesSource);
const chainSlugs = collectSlugs(chainsSource);
const prefectureSlugs = collectSlugs(prefecturesSource);
const regionSlugs = collectSlugs(regionsSource);

// 都道府県の region 参照が、実在する地方 slug を指しているか
for (const [, region] of prefecturesSource.matchAll(/region:\s*"([^"]+)"/g)) {
  if (!regionSlugs.includes(region)) {
    errors.push(`prefectures: region の参照先が存在しません → ${region}`);
  }
}

checkDuplicates("games", gameSlugs);
checkDuplicates("courses", courseSlugs);
checkDuplicates("characters", characterSlugs);
checkDuplicates("items", itemSlugs);
checkDuplicates("techniques", techniqueSlugs);
checkDuplicates("chains", chainSlugs);
checkDuplicates("prefectures", prefectureSlugs);

if (prefectureSlugs.length !== 47) {
  errors.push(`prefectures: 47都道府県そろっていません（現在 ${prefectureSlugs.length}件）`);
}

// ---- related の参照先が実在するか -----------------------------------------

for (const slug of collectRelated(gamesSource)) {
  if (!gameSlugs.includes(slug)) errors.push(`games: related の参照先が存在しません → ${slug}`);
}
for (const slug of collectRelated(coursesSource)) {
  if (!courseSlugs.includes(slug)) errors.push(`courses: related の参照先が存在しません → ${slug}`);
}
for (const slug of collectRelated(techniquesSource)) {
  // テクニックは他カテゴリ（アイテム等）を参照することがあるため、横断で照合する
  const known = [...techniqueSlugs, ...itemSlugs, ...courseSlugs];
  if (!known.includes(slug)) {
    errors.push(`techniques: related の参照先が存在しません → ${slug}`);
  }
}

// ---- games への参照（characters / items の games 配列）---------------------

function checkGameRefs(label, source) {
  for (const match of source.matchAll(/games:\s*\[([^\]]*)\]/g)) {
    for (const [, slug] of match[1].matchAll(/"([^"]+)"/g)) {
      if (!gameSlugs.includes(slug)) {
        errors.push(`${label}: games の参照先が存在しません → ${slug}`);
      }
    }
  }
}
checkGameRefs("characters", charactersSource);
checkGameRefs("items", itemsSource);

// ---- 用語集のリンク先 -------------------------------------------------------

const glossarySource = read("data/glossary.ts");
for (const [, link] of glossarySource.matchAll(/link:\s*"([^"]+)"/g)) {
  if (!link.startsWith("/") || !link.endsWith("/")) {
    warnings.push(`glossary: link は「/」で始まり「/」で終わる形にしてください → ${link}`);
  }
}

// ---- 報告CSV ---------------------------------------------------------------

const REPORT_HEADER = [
  "id",
  "prefecture",
  "city",
  "storeName",
  "chain",
  "gameSlug",
  "status",
  "cabinets",
  "price",
  "nickname",
  "comment",
  "visitedAt",
  "postedAt",
  "moderation",
];

const reportsCsv = read("data/reports.csv");
if (reportsCsv) {
  const [headerLine, ...lines] = reportsCsv.trim().split("\n");
  const header = headerLine.split(",").map((h) => h.trim());
  const missing = REPORT_HEADER.filter((column) => !header.includes(column));
  if (missing.length > 0) {
    errors.push(`data/reports.csv に必須列がありません: ${missing.join(", ")}`);
  }

  const idIndex = header.indexOf("id");
  const prefIndex = header.indexOf("prefecture");
  const gameIndex = header.indexOf("gameSlug");
  const ids = new Set();

  lines
    .filter((line) => line.trim())
    .forEach((line, index) => {
      // 引用符を含む行の厳密なパースは lib/reports.ts に任せ、
      // ここでは参照ずれの検出だけを目的に単純分割する
      const cells = line.split(",");
      const id = (cells[idIndex] ?? "").trim();
      const prefecture = (cells[prefIndex] ?? "").trim();
      const gameSlug = (cells[gameIndex] ?? "").trim();

      if (id && ids.has(id)) {
        errors.push(`data/reports.csv: id が重複しています（${index + 2}行目） → ${id}`);
      }
      ids.add(id);

      if (prefecture && !prefectureSlugs.includes(prefecture)) {
        warnings.push(
          `data/reports.csv: 未知の都道府県 slug（${index + 2}行目） → ${prefecture}`,
        );
      }
      if (gameSlug && !gameSlugs.includes(gameSlug)) {
        warnings.push(`data/reports.csv: 未知の作品 slug（${index + 2}行目） → ${gameSlug}`);
      }
    });
}

// ---- 定義文が「〜とは、」で始まっているか（AIO 方針の担保）-----------------

for (const [label, source] of [
  ["games", gamesSource],
  ["courses", coursesSource],
  ["characters", charactersSource],
  ["items", itemsSource],
  ["techniques", techniquesSource],
]) {
  for (const [, summary] of source.matchAll(/summary:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g)) {
    if (!summary.includes("とは、")) {
      warnings.push(
        `${label}: summary は「〇〇とは、〜です」で始めてください → ${summary.slice(0, 30)}…`,
      );
    }
  }
}

// ---- 結果 -------------------------------------------------------------------

for (const warning of warnings) console.warn(`[warn] ${warning}`);
for (const error of errors) console.error(`[error] ${error}`);

console.log(
  [
    "--- データ監査 ---",
    `作品: ${gameSlugs.length}件`,
    `コースタイプ: ${courseSlugs.length}件`,
    `キャラクター: ${characterSlugs.length}件`,
    `アイテム: ${itemSlugs.length}件`,
    `テクニック: ${techniqueSlugs.length}件`,
    `チェーン: ${chainSlugs.length}件`,
    `都道府県: ${prefectureSlugs.length}件`,
    `警告: ${warnings.length}件 / エラー: ${errors.length}件`,
  ].join("\n"),
);

if (errors.length > 0) process.exit(1);

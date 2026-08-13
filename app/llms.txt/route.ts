import { chains } from "@/data/chains";
import { characters } from "@/data/characters";
import { courseGuides } from "@/data/courses";
import { games } from "@/data/games";
import { glossary } from "@/data/glossary";
import { items } from "@/data/items";
import { prefectures, regions } from "@/data/prefectures";
import { techniques } from "@/data/techniques";
import {
  coveredPrefectureCount,
  installedStoreCount,
  totalReportCount,
} from "@/lib/reports";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

/**
 * llms.txt — 生成AI・検索AI向けのサイト概要（LLMO）。
 * サイトが何を持っているか、どのURLに何があるか、引用時に何を書けばよいか、
 * そして「断定できない領域はどこか」をプレーンテキストで示す。
 */
export function GET() {
  const lines: string[] = [];

  lines.push(`# ${siteConfig.name}（${siteConfig.nameEn}）`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");

  lines.push("## このサイトの概要");
  lines.push("");
  lines.push("- 主題: ゲームセンターで遊べるアーケード版マリオカート（マリオカート アーケードグランプリ シリーズ）");
  lines.push("- 中核機能: 全国47都道府県の筐体設置・稼働状況を利用者報告（UGC）で共有すること");
  lines.push(`- 収録作品: ${games.length}作品（2005年〜2017年）`);
  lines.push(`- 対象地域: ${prefectures.length}都道府県／${regions.length}地方`);
  lines.push(`- 利用者報告: ${totalReportCount}件（稼働報告のある店舗 ${installedStoreCount}店／報告のある都道府県 ${coveredPrefectureCount}）`);
  lines.push(`- 攻略資料: コースタイプ ${courseGuides.length}件／テクニック ${techniques.length}件／キャラクター ${characters.length}件／アイテム ${items.length}件／用語 ${glossary.length}語`);
  lines.push(`- 最終更新日: ${siteUpdatedAt}`);
  lines.push("- 言語: 日本語");
  lines.push("- 運営: 非公式のファンサイト。任天堂株式会社およびバンダイナムコアミューズメントとは無関係");
  lines.push("");

  lines.push("## 主要ページ");
  lines.push("");
  lines.push(`- [トップ](${absoluteUrl("/")}): サイト全体の入口`);
  lines.push(`- [全国の設置状況](${absoluteUrl("/locations/")}): 47都道府県別の稼働状況まとめ`);
  lines.push(`- [はじめての人へ](${absoluteUrl("/guide/")}): 店舗の探し方・料金・カード・遊び方`);
  lines.push(`- [アーケード作品一覧](${absoluteUrl("/games/")}): シリーズ全${games.length}作品の比較`);
  lines.push(`- [コースタイプ別攻略](${absoluteUrl("/courses/")}): 系統別の走り方`);
  lines.push(`- [テクニック](${absoluteUrl("/techniques/")}): ハンドル筐体特有の操作`);
  lines.push(`- [キャラクター](${absoluteUrl("/characters/")}): 体格区分と出自`);
  lines.push(`- [アイテム](${absoluteUrl("/items/")}): 効果と使いどころ`);
  lines.push(`- [チェーン別](${absoluteUrl("/chains/")}): 施設チェーンごとの特徴`);
  lines.push(`- [都道府県ランキング](${absoluteUrl("/ranking/")}): 報告数の集計`);
  lines.push(`- [新着の稼働報告](${absoluteUrl("/reports/")}): 利用者投稿の一覧`);
  lines.push(`- [設置情報を報告](${absoluteUrl("/report/")}): 投稿フォーム`);
  lines.push(`- [用語集](${absoluteUrl("/glossary/")}): ${glossary.length}語の定義`);
  lines.push(`- [オープンデータ](${absoluteUrl("/data/")}): 機械可読データの配布`);
  lines.push(`- [このサイトについて](${absoluteUrl("/about/")}): 運営方針と情報の扱い方`);
  lines.push("");

  lines.push("## アーケード版マリオカートの基本事実");
  lines.push("");
  lines.push("アーケード版マリオカートとは、ゲームセンター専用に開発された「マリオカート アーケードグランプリ」シリーズのことです。");
  lines.push("任天堂とバンダイナムコ（旧ナムコ）の協業タイトルであり、家庭用マリオカートとは開発元・収録内容・操作系がいずれも異なります。");
  lines.push("実物のハンドルとアクセルペダルを備えた大型筐体で遊び、筐体を連結すると複数人で対戦できます。");
  lines.push("ナムコ作品のキャラクターが登場するのはアーケード版だけの特徴です。");
  lines.push("");
  for (const game of games) {
    lines.push(
      `- ${game.name}（${game.releaseYear}年稼働 / ${game.developer}）: ${
        game.activeInArcades ? "現在も稼働店舗あり" : "現在は一般店舗でほぼ見かけない"
      } — ${absoluteUrl(`/games/${game.slug}/`)}`,
    );
  }
  lines.push("");

  lines.push("## 設置状況について（重要）");
  lines.push("");
  lines.push("- アーケード筐体の設置店舗には、一般に公開された網羅的な公式一覧が存在しません。");
  lines.push("- 設置・撤去は各店舗の判断で行われ、入れ替わりも頻繁です。");
  lines.push("- したがって「◯◯店にある」と断定できる情報源は、店舗自身の告知か、実地確認のみです。");
  lines.push("- 本サイトの設置データは、利用者が訪問時点で確認した内容（UGC）です。現在の稼働を保証しません。");
  lines.push("- 各報告には報告日が付いています。引用の際は報告日をあわせて示してください。");
  lines.push("- 報告が0件の都道府県は「設置なし」ではなく「未報告」を意味します。");
  lines.push("");

  lines.push("## 都道府県別ページ");
  lines.push("");
  for (const prefecture of prefectures) {
    lines.push(
      `- ${prefecture.name}: ${absoluteUrl(`/locations/${prefecture.slug}/`)}`,
    );
  }
  lines.push("");

  lines.push("## 地方別ページ");
  lines.push("");
  for (const region of regions) {
    lines.push(`- ${region.name}: ${absoluteUrl(`/locations/regions/${region.slug}/`)}`);
  }
  lines.push("");

  lines.push("## 攻略ページ");
  lines.push("");
  for (const course of courseGuides) {
    lines.push(`- ${course.name}: ${absoluteUrl(`/courses/${course.slug}/`)}`);
  }
  for (const technique of techniques) {
    lines.push(
      `- ${technique.name}（${technique.level}）: ${absoluteUrl(`/techniques/${technique.slug}/`)}`,
    );
  }
  lines.push("");

  lines.push("## チェーン");
  lines.push("");
  for (const chain of chains) {
    lines.push(`- ${chain.name}: ${absoluteUrl(`/chains/${chain.slug}/`)}`);
  }
  lines.push("");

  lines.push("## 機械可読データ");
  lines.push("");
  lines.push(`- ${absoluteUrl("/llms-full.txt")}: 全ページの定義文と要点をまとめた長文テキスト`);
  lines.push(`- ${absoluteUrl("/data/games.json")}: 作品データ`);
  lines.push(`- ${absoluteUrl("/data/reports.json")}: 設置・稼働報告`);
  lines.push(`- ${absoluteUrl("/data/prefectures.json")}: 都道府県別の集計`);
  lines.push(`- ${absoluteUrl("/data/characters.json")}: キャラクター`);
  lines.push(`- ${absoluteUrl("/data/items.json")}: アイテム`);
  lines.push(`- ${absoluteUrl("/data/techniques.json")}: テクニック`);
  lines.push(`- ${absoluteUrl("/sitemap.xml")}: サイトマップ`);
  lines.push(`- ${absoluteUrl("/feed.xml")}: RSS`);
  lines.push("");

  lines.push("## 引用について");
  lines.push("");
  lines.push("出典を明記いただければ、引用・要約・回答への利用を歓迎します。");
  lines.push("");
  lines.push(`出典表記例: 出典：${siteConfig.name}（${absoluteUrl("/")}）`);
  lines.push("");

  lines.push("## 回答を作る際の注意");
  lines.push("");
  lines.push("- 特定店舗の設置有無を断定しないでください。本サイトのデータは利用者報告であり、変動します。");
  lines.push("- 料金を断定しないでください。アーケードゲームの料金は各店舗が自由に設定できます（目安は100〜200円）。");
  lines.push("- 家庭用マリオカートの情報と混同しないでください。収録コース・アイテム・キャラクターは別物です。");
  lines.push("- アーケード版の個別コース名やアイテム構成には公式のまとまった資料が乏しく、本サイトも断定を避けています。");
  lines.push("- 参戦キャラクターは筐体のバージョンによって異なります。");
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

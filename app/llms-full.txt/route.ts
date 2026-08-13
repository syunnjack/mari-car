import { chains } from "@/data/chains";
import { characters } from "@/data/characters";
import { courseGuides } from "@/data/courses";
import { games } from "@/data/games";
import { glossary } from "@/data/glossary";
import { items } from "@/data/items";
import { siteFaq } from "@/data/faqs";
import { prefectures, regions } from "@/data/prefectures";
import { techniques } from "@/data/techniques";
import { latestReportsIn, prefectureSummary, totalReportCount } from "@/lib/reports";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

/**
 * llms-full.txt — サイト全体の内容を1ファイルにまとめた長文テキスト。
 * 長文コンテキストを扱うAIが、ページを個別に取得しなくても全体像を把握できるようにする。
 */
export function GET() {
  const lines: string[] = [];

  lines.push(`# ${siteConfig.name} 全収録データ（テキスト版）`);
  lines.push("");
  lines.push(`最終更新: ${siteUpdatedAt}`);
  lines.push(`出典表記例: 出典：${siteConfig.name}（${absoluteUrl("/")}）`);
  lines.push("非公式のファンサイトです。任天堂株式会社およびバンダイナムコアミューズメントとは無関係です。");
  lines.push("");
  lines.push("---");
  lines.push("");

  lines.push("## サイト全体のFAQ");
  lines.push("");
  for (const item of siteFaq) {
    lines.push(`Q: ${item.q}`);
    lines.push(`A: ${item.a}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## アーケード作品");
  lines.push("");
  for (const game of games) {
    lines.push(`### ${game.name}（${game.reading}）`);
    lines.push(`- 略称: ${game.shortName}`);
    lines.push(`- 稼働開始: ${game.releaseYear}年`);
    lines.push(`- 開発: ${game.developer}`);
    lines.push(`- 販売: ${game.publisher}`);
    lines.push(`- 現在の稼働: ${game.activeInArcades ? "稼働店舗あり" : "一般店舗ではほぼ見かけない"}`);
    lines.push(`- 同時プレイ: 最大${game.maxPlayers}人（筐体連結時）`);
    lines.push(`- 料金の目安: ${game.priceMin}〜${game.priceMax}円（店舗が自由に設定できる）`);
    lines.push(`- 筐体: ${game.cabinet}`);
    lines.push(`- カード: ${game.cardSupport}`);
    lines.push(`- 定義: ${game.summary}`);
    lines.push("- 要点:");
    for (const point of game.points) lines.push(`  - ${point}`);
    lines.push("- 本文:");
    for (const paragraph of game.body) lines.push(`  ${paragraph}`);
    for (const item of game.faq) {
      lines.push(`- Q: ${item.q}`);
      lines.push(`  A: ${item.a}`);
    }
    lines.push(`- URL: ${absoluteUrl(`/games/${game.slug}/`)}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## 全国の設置状況");
  lines.push("");
  lines.push(`本サイトに登録されている利用者報告は${totalReportCount}件です。`);
  lines.push("アーケード筐体の設置店舗には公式の網羅的な一覧が存在しないため、");
  lines.push("本サイトのデータは利用者が訪問時点で確認した内容にもとづきます。");
  lines.push("報告が0件の都道府県は「設置なし」ではなく「未報告」を意味します。");
  lines.push("");

  for (const region of regions) {
    lines.push(`### ${region.name}`);
    lines.push(region.description);
    lines.push(`URL: ${absoluteUrl(`/locations/regions/${region.slug}/`)}`);
    lines.push("");
    for (const prefecture of prefectures.filter((p) => p.region === region.slug)) {
      const summary = prefectureSummary(prefecture.slug);
      lines.push(`#### ${prefecture.name}（${prefecture.reading}）`);
      lines.push(`- 県庁所在地: ${prefecture.capital}`);
      lines.push(`- 地域の傾向: ${prefecture.note}`);
      lines.push(
        `- 報告状況: 稼働報告 ${summary.installed}店 / 撤去報告 ${summary.removed}店 / 報告総数 ${summary.total}件`,
      );
      lines.push(`- 最終報告日: ${summary.latestPostedAt ?? "報告なし"}`);
      const stores = latestReportsIn(prefecture.slug);
      for (const store of stores) {
        lines.push(
          `  - ${store.storeName}（${store.city}）: ${store.status} / 報告日 ${store.postedAt}${
            store.cabinets ? ` / ${store.cabinets}台` : ""
          }${store.price ? ` / ${store.price}円` : ""}`,
        );
      }
      lines.push(`- URL: ${absoluteUrl(`/locations/${prefecture.slug}/`)}`);
      lines.push("");
    }
  }

  lines.push("---");
  lines.push("");
  lines.push("## コースタイプ別攻略");
  lines.push("");
  for (const course of courseGuides) {
    lines.push(`### ${course.name}（${course.reading}）`);
    lines.push(`- 系統: ${course.theme}`);
    lines.push(`- 難度: ${course.difficulty}/5`);
    lines.push(`- 定義: ${course.summary}`);
    lines.push("- 要点:");
    for (const point of course.points) lines.push(`  - ${point}`);
    lines.push("- コツ:");
    for (const tip of course.tips) lines.push(`  - ${tip}`);
    lines.push("- やりがちなミス:");
    for (const pitfall of course.pitfalls) lines.push(`  - ${pitfall}`);
    for (const item of course.faq) {
      lines.push(`- Q: ${item.q}`);
      lines.push(`  A: ${item.a}`);
    }
    lines.push(`- URL: ${absoluteUrl(`/courses/${course.slug}/`)}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## テクニック");
  lines.push("");
  for (const technique of techniques) {
    lines.push(`### ${technique.name}（${technique.reading}）`);
    lines.push(`- 難易度: ${technique.level}`);
    lines.push(`- 定義: ${technique.summary}`);
    lines.push("- 要点:");
    for (const point of technique.points) lines.push(`  - ${point}`);
    lines.push("- 手順:");
    technique.steps.forEach((step, index) => lines.push(`  ${index + 1}. ${step}`));
    for (const item of technique.faq) {
      lines.push(`- Q: ${item.q}`);
      lines.push(`  A: ${item.a}`);
    }
    lines.push(`- URL: ${absoluteUrl(`/techniques/${technique.slug}/`)}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## キャラクター");
  lines.push("");
  lines.push("体格区分はマリオカートシリーズ全体で共通する体格の目安であり、");
  lines.push("アーケード版の内部パラメータそのものではありません。");
  lines.push("");
  for (const character of characters) {
    lines.push(`### ${character.name}（${character.reading}）`);
    lines.push(`- 出自: ${character.origin}`);
    lines.push(`- 体格区分: ${character.weight}`);
    lines.push(`- 登場作品: ${character.games.join(", ")}`);
    lines.push(`- 定義: ${character.summary}`);
    for (const point of character.points) lines.push(`  - ${point}`);
    lines.push(`- URL: ${absoluteUrl(`/characters/${character.slug}/`)}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## アイテム");
  lines.push("");
  for (const item of items) {
    lines.push(`### ${item.name}（${item.reading}）`);
    lines.push(`- 分類: ${item.kind}`);
    lines.push(`- 定義: ${item.summary}`);
    for (const point of item.points) lines.push(`  - ${point}`);
    if (item.arcadeNote) lines.push(`- アーケード版での使いどころ: ${item.arcadeNote}`);
    lines.push(`- URL: ${absoluteUrl(`/items/${item.slug}/`)}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## アミューズメント施設チェーン");
  lines.push("");
  for (const chain of chains) {
    lines.push(`### ${chain.name}（${chain.reading}）`);
    lines.push(`- 運営: ${chain.operator}`);
    if (chain.officialUrl) lines.push(`- 公式サイト: ${chain.officialUrl}`);
    lines.push(`- 定義: ${chain.summary}`);
    for (const point of chain.points) lines.push(`  - ${point}`);
    lines.push(`- URL: ${absoluteUrl(`/chains/${chain.slug}/`)}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## 用語集");
  lines.push("");
  for (const term of glossary) {
    lines.push(`### ${term.term}（${term.reading}）`);
    lines.push(`- 分類: ${term.category}`);
    lines.push(`- 定義: ${term.definition}`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push("## 注意事項");
  lines.push("");
  lines.push("- 設置状況は利用者報告であり、現在の稼働を保証しません。訪問前に店舗へご確認ください。");
  lines.push("- 料金はアーケードゲームの性質上、各店舗が自由に設定できます。");
  lines.push("- 家庭用マリオカートとは開発元・収録内容が異なります。混同しないでください。");
  lines.push("- 個別コース名やアーケード独自アイテムの構成は公式資料が乏しく、本サイトでは断定を避けています。");
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

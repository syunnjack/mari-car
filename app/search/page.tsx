import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchClient, type SearchEntry } from "@/components/SearchClient";
import { chains } from "@/data/chains";
import { characters } from "@/data/characters";
import { courseGuides } from "@/data/courses";
import { games } from "@/data/games";
import { glossary } from "@/data/glossary";
import { items } from "@/data/items";
import { prefectures, regions } from "@/data/prefectures";
import { techniques } from "@/data/techniques";
import { absoluteUrl, openGraphFor } from "@/lib/site";

const title = "サイト内検索";
const description =
  "アーケード版マリオカートの設置状況・攻略・用語をサイト内から検索できます。都道府県名、テクニック名、アイテム名などで絞り込めます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/search/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/search/") }),
  robots: { index: false, follow: true },
};

/** ビルド時に全ページの検索インデックスを作る（静的サイトなのでクライアント側で絞り込む） */
function buildIndex(): SearchEntry[] {
  return [
    {
      title: "全国の設置状況",
      path: "/locations/",
      category: "設置状況",
      description:
        "47都道府県別のアーケード版マリオカート設置・稼働状況のまとめ。",
      keywords: "設置店舗 稼働 ゲームセンター 全国",
    },
    {
      title: "はじめての人へ",
      path: "/guide/",
      category: "ガイド",
      description: "店舗の探し方、料金、カード、筐体の座り方までの入門ガイド。",
      keywords: "初心者 料金 カード 遊び方 バナパスポート",
    },
    {
      title: "設置情報を報告する",
      path: "/report/",
      category: "投稿",
      description: "見かけた筐体の稼働状況を投稿するフォーム。",
      keywords: "投稿 報告 UGC 稼働 撤去",
    },
    {
      title: "都道府県ランキング",
      path: "/ranking/",
      category: "設置状況",
      description: "稼働報告が多い都道府県のランキング。",
      keywords: "ランキング 集計 統計",
    },
    {
      title: "用語集",
      path: "/glossary/",
      category: "資料",
      description: "アーケードとゲームセンターの用語をまとめた辞典。",
      keywords: "用語 意味 とは",
    },
    ...regions.map((region) => ({
      title: `${region.name}の設置状況`,
      path: `/locations/regions/${region.slug}/`,
      category: "設置状況（地方）",
      description: region.description,
      keywords: `${region.reading} 地方`,
    })),
    ...prefectures.map((prefecture) => ({
      title: `${prefecture.name}の設置状況`,
      path: `/locations/${prefecture.slug}/`,
      category: "設置状況（都道府県）",
      description: prefecture.note,
      keywords: `${prefecture.reading} ${prefecture.capital} ゲームセンター 設置店舗`,
    })),
    ...games.map((game) => ({
      title: game.name,
      path: `/games/${game.slug}/`,
      category: "作品",
      description: game.summary,
      keywords: `${game.reading} ${game.shortName} ${game.releaseYear}`,
    })),
    ...courseGuides.map((course) => ({
      title: `${course.name}の攻略`,
      path: `/courses/${course.slug}/`,
      category: "コース攻略",
      description: course.summary,
      keywords: `${course.reading} ${course.theme} 攻略`,
    })),
    ...techniques.map((technique) => ({
      title: `${technique.name}のやり方`,
      path: `/techniques/${technique.slug}/`,
      category: "テクニック",
      description: technique.summary,
      keywords: `${technique.reading} ${technique.level} 攻略 コツ`,
    })),
    ...characters.map((character) => ({
      title: character.name,
      path: `/characters/${character.slug}/`,
      category: "キャラクター",
      description: character.summary,
      keywords: `${character.reading} ${character.weight} ${character.origin}`,
    })),
    ...items.map((item) => ({
      title: `${item.name}の使い方`,
      path: `/items/${item.slug}/`,
      category: "アイテム",
      description: item.summary,
      keywords: `${item.reading} ${item.kind}`,
    })),
    ...chains.map((chain) => ({
      title: `${chain.name}の設置状況`,
      path: `/chains/${chain.slug}/`,
      category: "チェーン",
      description: chain.summary,
      keywords: `${chain.reading} ${chain.operator}`,
    })),
    ...glossary.map((term) => ({
      title: term.term,
      path: term.link ?? "/glossary/",
      category: "用語",
      description: term.definition,
      keywords: `${term.reading} ${term.category} とは`,
    })),
  ];
}

export default function SearchPage() {
  const entries = buildIndex();

  return (
    <div className="space-y-10">
      <Breadcrumbs items={[{ name: "サイト内検索", path: "/search/" }]} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold leading-tight">サイト内検索</h1>
        <p className="text-[15px] leading-relaxed">
          都道府県名、テクニック名、アイテム名、用語などで検索できます。
        </p>
      </header>

      <Suspense fallback={<p className="text-sm muted">読み込み中…</p>}>
        <SearchClient entries={entries} />
      </Suspense>
    </div>
  );
}

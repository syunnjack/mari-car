import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { characters } from "@/data/characters";
import { games } from "@/data/games";
import { items } from "@/data/items";
import { prefectures } from "@/data/prefectures";
import { techniques } from "@/data/techniques";
import { totalReportCount } from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteConfig, siteUpdatedAt } from "@/lib/site";

const title = "オープンデータ｜機械可読データの配布";
const description =
  "本サイトが収録するアーケード版マリオカートの作品情報・設置報告・キャラクター・アイテムのデータを、JSONとテキストで配布しています。生成AI・検索AI向けの llms.txt も用意しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/data/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/data/") }),
};

const files = [
  {
    path: "/data/games.json",
    label: "games.json",
    description: "アーケード版マリオカート全4作品の稼働年・筐体仕様・料金の目安。",
    count: `${games.length}件`,
  },
  {
    path: "/data/reports.json",
    label: "reports.json",
    description: "利用者から寄せられた設置・稼働報告（承認済みのみ）。",
    count: `${totalReportCount}件`,
  },
  {
    path: "/data/prefectures.json",
    label: "prefectures.json",
    description: "47都道府県・8地方の区分と、都道府県ごとの報告集計。",
    count: `${prefectures.length}件`,
  },
  {
    path: "/data/characters.json",
    label: "characters.json",
    description: "登場キャラクターの体格区分・出自・登場作品。",
    count: `${characters.length}件`,
  },
  {
    path: "/data/items.json",
    label: "items.json",
    description: "アイテムの分類・効果・登場作品。",
    count: `${items.length}件`,
  },
  {
    path: "/data/techniques.json",
    label: "techniques.json",
    description: "テクニックの手順と難易度。",
    count: `${techniques.length}件`,
  },
];

const textFiles = [
  {
    path: "/llms.txt",
    label: "llms.txt",
    description: "生成AI・検索AI向けのサイト概要。何がどこにあるかを平文で示しています。",
  },
  {
    path: "/llms-full.txt",
    label: "llms-full.txt",
    description: "全ページの定義文と要点を1ファイルにまとめた長文テキスト。",
  },
  {
    path: "/feed.xml",
    label: "feed.xml",
    description: "更新情報のRSSフィード。",
  },
  {
    path: "/sitemap.xml",
    label: "sitemap.xml",
    description: "サイトマップ。",
  },
];

export default function DataPage() {
  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "オープンデータ", path: "/data/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">オープンデータ</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          本サイトが収録するデータを、機械可読な形式で配布しています。
          出典を明記いただければ、研究・分析・アプリケーションへの利用を歓迎します。
          最終更新：{siteUpdatedAt}
        </p>
      </header>

      <section aria-labelledby="json-heading">
        <h2 id="json-heading" className="mb-4 text-xl font-bold">
          JSON
        </h2>
        <ul className="space-y-3">
          {files.map((file) => (
            <li key={file.path} className="surface rounded-2xl p-5">
              <div className="flex flex-wrap items-baseline gap-2">
                <a href={file.path} className="text-[15px] font-bold link-underline">
                  {file.label}
                </a>
                <span className="text-xs muted">{file.count}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{file.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="text-heading">
        <h2 id="text-heading" className="mb-4 text-xl font-bold">
          テキスト・フィード
        </h2>
        <ul className="space-y-3">
          {textFiles.map((file) => (
            <li key={file.path} className="surface rounded-2xl p-5">
              <a href={file.path} className="text-[15px] font-bold link-underline">
                {file.label}
              </a>
              <p className="mt-2 text-sm leading-relaxed">{file.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">利用条件</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          <li>
            ・出典を明記のうえ、自由にご利用ください。表記例：出典：{siteConfig.name}（
            {absoluteUrl("/")}）
          </li>
          <li>
            ・設置状況のデータは利用者報告にもとづく変動情報です。転載・引用の際は、
            取得日と「利用者報告にもとづく」旨をあわせて示してください。
          </li>
          <li>
            ・データはビルド時点のスナップショットです。更新頻度は日次を想定しています。
          </li>
          <li>
            ・本サイトはゲーム画面の画像・音声など権利者の著作物を含みません。
            配布データにも含まれません。
          </li>
        </ul>
        <Link href="/about/" className="mt-4 inline-flex text-sm link-underline">
          運営方針について
        </Link>
      </section>
    </div>
  );
}

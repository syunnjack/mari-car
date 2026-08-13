import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { games } from "@/data/games";
import { itemListJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "アーケード版マリオカート シリーズ一覧｜歴代4作品の違い";
const description =
  "ゲームセンター専用のマリオカート「マリオカート アーケードグランプリ」シリーズ全4作品を、稼働年・筐体仕様・現在の稼働状況の観点から整理しています。家庭用シリーズとの違いも解説。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/games/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/games/") }),
};

const faq = [
  {
    q: "アーケード版マリオカートは何作ありますか？",
    a: "『マリオカート アーケードグランプリ』（2005年）、『同2』（2007年）、『同DX』（2013年）、そしてVR施設向けの『同VR』（2017年）の4作です。このうち一般のゲームセンターで現在も見かける機会があるのはDXが中心です。",
  },
  {
    q: "家庭用マリオカートとの一番の違いは何ですか？",
    a: "開発元です。家庭用は任天堂が開発していますが、アーケード版は任天堂とバンダイナムコ（旧ナムコ）の協業タイトルで、収録コース・アイテム・キャラクターの構成が別物になっています。ナムコ作品のキャラクターが登場するのもアーケード版だけの特徴です。",
  },
  {
    q: "どの作品から遊べばいいですか？",
    a: "現在も稼働している店舗が最も多いDXが実質的な選択肢になります。過去作は一般的な店舗ではほぼ見かけないため、見つけたら貴重です。",
  },
];

export default function GamesPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          "アーケード版マリオカート シリーズ",
          games.map((game) => ({ name: game.name, path: `/games/${game.slug}/` })),
        )}
      />
      <Breadcrumbs items={[{ name: "アーケード作品", path: "/games/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          アーケード版マリオカート シリーズ一覧
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          ゲームセンター専用に開発された「マリオカート アーケードグランプリ」シリーズは、
          2005年の第1作から数えて4作あります。それぞれの稼働年・筐体の仕様・
          現在の稼働状況を整理しました。
        </p>
      </header>

      <AiSummary
        definition="マリオカート アーケードグランプリ シリーズとは、任天堂とバンダイナムコ（旧ナムコ）の協業によってゲームセンター向けに開発されたマリオカートのシリーズで、2005年から2017年までに4作が稼働しました。"
        points={[
          "第1作『マリオカート アーケードグランプリ』：2005年稼働",
          "第2作『マリオカート アーケードグランプリ2』：2007年稼働",
          "第3作『マリオカート アーケードグランプリDX』：2013年稼働。現在も稼働店舗がある",
          "『マリオカート アーケードグランプリVR』：2017年、VR施設向けに登場",
          "いずれも家庭用シリーズとは開発元が異なり、収録内容も別物",
          "ナムコ作品のキャラクターが登場するのはアーケード版だけの特徴",
        ]}
        sourceNote="出典：各作品の稼働年・開発体制は公表情報にもとづきます。"
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="list-heading">
        <h2 id="list-heading" className="mb-4 text-xl font-bold">
          作品一覧
        </h2>
        <div className="space-y-3">
          {games.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}/`}
              className="surface block rounded-2xl p-5 transition hover:border-brand-300"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold">{game.name}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    game.activeInArcades ? "bg-brand-600 text-white" : "surface muted"
                  }`}
                >
                  {game.activeInArcades ? "稼働店舗あり" : "現在は希少"}
                </span>
              </div>
              <p className="text-xs muted">
                {game.releaseYear}年稼働／{game.developer}／最大{game.maxPlayers}人
              </p>
              <p className="mt-2 text-sm leading-relaxed">{game.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="compare-heading">
        <h2 id="compare-heading" className="mb-4 text-xl font-bold">
          作品の比較
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: "var(--border)" }}>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  作品
                </th>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  稼働年
                </th>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  最大人数
                </th>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  料金の目安
                </th>
                <th scope="col" className="py-2 font-semibold">
                  現在の稼働
                </th>
              </tr>
            </thead>
            <tbody>
              {games.map((game) => (
                <tr key={game.slug} className="border-b" style={{ borderColor: "var(--border)" }}>
                  <th scope="row" className="py-2 pr-3 text-left font-normal">
                    <Link href={`/games/${game.slug}/`} className="font-semibold hover:text-brand-600">
                      {game.shortName}
                    </Link>
                  </th>
                  <td className="py-2 pr-3">{game.releaseYear}年</td>
                  <td className="py-2 pr-3">{game.maxPlayers}人</td>
                  <td className="py-2 pr-3">
                    {game.priceMin}〜{game.priceMax}円
                  </td>
                  <td className="py-2 muted">
                    {game.activeInArcades ? "稼働店舗あり" : "ほぼ見かけない"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs muted">
          料金は一般的な設定の目安です。アーケードゲームの料金は各店舗が自由に設定できます。
        </p>
      </section>

      <FaqBlock faq={faq} title="アーケード版マリオカートについてよくある質問" />
    </div>
  );
}

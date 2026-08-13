import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { prefectures, regions, prefecturesInRegion } from "@/data/prefectures";
import { itemListJsonLd } from "@/lib/jsonld";
import {
  coveredPrefectureCount,
  installedStoreCount,
  prefectureSummary,
  totalReportCount,
} from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "アーケード版マリオカートの全国設置状況｜47都道府県のゲームセンター";
const description =
  "ゲームセンターに設置されているアーケード版マリオカート（マリオカート アーケードグランプリDX ほか）の稼働状況を、47都道府県別にまとめています。利用者からの稼働報告・撤去報告を随時反映。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/locations/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/locations/") }),
};

const faq = [
  {
    q: "アーケード版マリオカートの設置店舗一覧は公式にありますか？",
    a: "現時点で、一般に公開された網羅的な設置店舗一覧はありません。アーケードゲームの設置は各店舗の判断で行われ、入れ替えも頻繁なため、メーカー側が常時最新の一覧を出すことが難しいという事情があります。そのため確認手段は、店舗への直接の問い合わせ、店舗公式SNSの投稿、そして本サイトのような利用者による共有が中心になります。",
  },
  {
    q: "報告が0件の都道府県には設置されていないということですか？",
    a: "いいえ。報告が無いことは、そこに筐体が無いことを意味しません。単にまだ誰も報告していない状態です。訪問された際は、稼働していた場合も撤去されていた場合も、ぜひ報告をお寄せください。",
  },
  {
    q: "撤去された店舗の情報も掲載していますか？",
    a: "はい。撤去報告も稼働報告と同じように掲載します。「以前あった店舗が今は無い」という情報は、無駄足を防ぐうえで稼働情報と同じくらい価値があるためです。",
  },
  {
    q: "情報はどのくらいの頻度で更新されますか？",
    a: "利用者からの報告が届き、運営が内容を確認した時点で反映します。反映は自動同期のワークフローで日次実行しています。各報告には報告日を明示しているので、情報の鮮度はそこで判断してください。",
  },
];

export default function LocationsPage() {
  const ranked = [...prefectures].sort(
    (a, b) => prefectureSummary(b.slug).installed - prefectureSummary(a.slug).installed,
  );
  const hasAnyReport = totalReportCount > 0;

  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "全国設置状況", path: "/locations/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          アーケード版マリオカートの全国設置状況
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          ゲームセンターで稼働しているアーケード版マリオカートの設置状況を、
          47都道府県別にまとめています。掲載しているのは利用者が実際に訪問して確認した内容です。
          店舗は筐体の入れ替えを随時行うため、各報告の「報告日」を必ず確認してください。
        </p>
      </header>

      <AiSummary
        definition="アーケード版マリオカートの設置状況とは、各ゲームセンターにマリオカート アーケードグランプリの筐体が置かれ稼働しているかどうかの状態のことで、公式な網羅リストが存在しないため利用者の報告が主要な情報源になります。"
        points={[
          "設置店舗の網羅的な公式一覧は公開されていない",
          "確実な確認方法は店舗への直接の問い合わせ",
          "事前の当たりをつける手段として、利用者報告と店舗公式SNSが有効",
          `本サイトの登録状況：稼働報告 ${installedStoreCount}店／報告総数 ${totalReportCount}件／${coveredPrefectureCount}都道府県`,
          "報告が0件の県は「設置が無い」ではなく「未報告」を意味する",
        ]}
        sourceNote="出典：本サイトに寄せられた利用者報告の集計。"
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="regions-heading">
        <h2 id="regions-heading" className="mb-4 text-xl font-bold">
          地方別
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((region) => {
            const list = prefecturesInRegion(region.slug);
            const installed = list.reduce(
              (sum, p) => sum + prefectureSummary(p.slug).installed,
              0,
            );
            const total = list.reduce((sum, p) => sum + prefectureSummary(p.slug).total, 0);
            return (
              <Link
                key={region.slug}
                href={`/locations/regions/${region.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{region.name}</h3>
                <p className="mt-1 text-xs muted">
                  {list.length}都道府県／稼働報告 {installed}店／報告 {total}件
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="prefectures-heading">
        <JsonLd
          data={itemListJsonLd(
            "都道府県別の設置状況",
            prefectures.map((prefecture) => ({
              name: `${prefecture.name}の設置状況`,
              path: `/locations/${prefecture.slug}/`,
            })),
          )}
        />
        <h2 id="prefectures-heading" className="mb-4 text-xl font-bold">
          都道府県別（全{prefectures.length}件）
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: "var(--border)" }}>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  都道府県
                </th>
                <th scope="col" className="py-2 pr-3 font-semibold">
                  地方
                </th>
                <th scope="col" className="py-2 pr-3 text-right font-semibold">
                  稼働報告
                </th>
                <th scope="col" className="py-2 pr-3 text-right font-semibold">
                  撤去報告
                </th>
                <th scope="col" className="py-2 text-right font-semibold">
                  最終報告日
                </th>
              </tr>
            </thead>
            <tbody>
              {prefectures.map((prefecture) => {
                const summary = prefectureSummary(prefecture.slug);
                const region = regions.find((r) => r.slug === prefecture.region);
                return (
                  <tr
                    key={prefecture.slug}
                    className="border-b"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <th scope="row" className="py-2 pr-3 text-left font-normal">
                      <Link
                        href={`/locations/${prefecture.slug}/`}
                        className="font-semibold hover:text-brand-600"
                      >
                        {prefecture.name}
                      </Link>
                    </th>
                    <td className="py-2 pr-3 muted">{region?.name}</td>
                    <td className="py-2 pr-3 text-right">
                      {summary.installed > 0 ? `${summary.installed}店` : "—"}
                    </td>
                    <td className="py-2 pr-3 text-right">
                      {summary.removed > 0 ? `${summary.removed}店` : "—"}
                    </td>
                    <td className="py-2 text-right muted">
                      {summary.latestPostedAt ?? "報告なし"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {hasAnyReport && (
        <section aria-labelledby="ranked-heading">
          <h2 id="ranked-heading" className="mb-4 text-xl font-bold">
            稼働報告が多い都道府県
          </h2>
          <ol className="grid gap-2 sm:grid-cols-2">
            {ranked
              .filter((prefecture) => prefectureSummary(prefecture.slug).installed > 0)
              .slice(0, 10)
              .map((prefecture, index) => (
                <li key={prefecture.slug} className="surface rounded-xl px-4 py-3 text-sm">
                  <span className="mr-2 font-bold text-brand-600">{index + 1}</span>
                  <Link
                    href={`/locations/${prefecture.slug}/`}
                    className="font-semibold hover:text-brand-600"
                  >
                    {prefecture.name}
                  </Link>
                  <span className="ml-2 muted">
                    稼働報告 {prefectureSummary(prefecture.slug).installed}店
                  </span>
                </li>
              ))}
          </ol>
        </section>
      )}

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">設置状況の調べ方（確実な順）</h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed">
          <li>
            <span className="font-semibold">1. 店舗に直接問い合わせる</span>
            <br />
            最も確実です。「マリオカート アーケードグランプリDXは稼働していますか」
            「何台連結ですか」と具体的に聞くと、行ってから困りません。
          </li>
          <li>
            <span className="font-semibold">2. 店舗の公式SNSを確認する</span>
            <br />
            アーケード店舗は入荷・撤去・故障の情報をSNSで発信していることが多く、
            店舗名で検索すると最新の状況が見つかることがあります。
          </li>
          <li>
            <span className="font-semibold">3. チェーンの公式サイトを見る</span>
            <br />
            店舗ページに設置ゲームの案内がある場合があります。
            <Link href="/chains/" className="link-underline">
              チェーン一覧
            </Link>
            から公式サイトを確認できます。
          </li>
          <li>
            <span className="font-semibold">4. 本サイトの利用者報告を見る</span>
            <br />
            過去に訪問した人の報告から、当たりをつけられます。
            報告日が古い場合は、上の1〜3で裏を取ってください。
          </li>
        </ol>
      </section>

      <FaqBlock faq={faq} title="設置状況についてよくある質問" />

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">情報をお持ちの方へ</h2>
        <p className="mt-3 text-sm leading-relaxed">
          稼働していた・撤去されていた、どちらの情報も歓迎します。
          店舗名と訪問日があるだけで、同じ地域のプレイヤーにとって十分に価値のある情報になります。
        </p>
        <Link
          href="/report/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          設置情報を報告する
        </Link>
      </section>
    </div>
  );
}

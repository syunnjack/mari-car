import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { prefectureBySlug, prefectures, regionBySlug } from "@/data/prefectures";
import {
  installedStoreCount,
  medianPrice,
  prefectureRanking,
  prefectureSummary,
  totalReportCount,
} from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "都道府県ランキング｜アーケード版マリオカートの設置状況";
const description =
  "利用者からの報告にもとづく、アーケード版マリオカートの稼働報告が多い都道府県のランキングです。報告件数・稼働店舗数・1プレイ料金の傾向をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ranking/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/ranking/") }),
};

export default function RankingPage() {
  const ranking = prefectureRanking();
  const price = medianPrice();
  const unreported = prefectures.filter((p) => prefectureSummary(p.slug).total === 0);

  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "都道府県ランキング", path: "/ranking/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          稼働報告が多い都道府県ランキング
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          本サイトに寄せられた報告のみを集計したランキングです。
          報告が多い＝設置が多い、とは限りません。報告者の多い地域が上位に来やすい点にご注意ください。
          報告が届いていない都道府県も一覧の下に掲載しています。
        </p>
        <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="muted">報告総数</dt>
            <dd className="font-semibold">{totalReportCount}件</dd>
          </div>
          <div className="flex gap-2">
            <dt className="muted">稼働報告のある店舗</dt>
            <dd className="font-semibold">{installedStoreCount}店</dd>
          </div>
          <div className="flex gap-2">
            <dt className="muted">1プレイ料金の中央値</dt>
            <dd className="font-semibold">{price === null ? "報告なし" : `${price}円`}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="muted">集計日</dt>
            <dd className="font-semibold">{siteUpdatedAt}</dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="ranking-heading">
        <h2 id="ranking-heading" className="mb-4 text-xl font-bold">
          ランキング
        </h2>
        {ranking.length === 0 ? (
          <div className="surface rounded-2xl p-6 text-sm">
            <p className="mb-3">
              まだ報告が集まっていないため、ランキングを作成できません。
              最初の報告をお待ちしています。
            </p>
            <Link
              href="/report/"
              className="inline-flex rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
            >
              設置情報を報告する
            </Link>
          </div>
        ) : (
          <ol className="space-y-2">
            {ranking.map((entry, index) => {
              const prefecture = prefectureBySlug.get(entry.prefecture);
              const region = prefecture ? regionBySlug.get(prefecture.region) : undefined;
              if (!prefecture) return null;
              return (
                <li
                  key={entry.prefecture}
                  className="surface flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl px-4 py-3 text-sm"
                >
                  <span className="w-8 font-bold text-brand-600">{index + 1}</span>
                  <Link
                    href={`/locations/${prefecture.slug}/`}
                    className="font-semibold hover:text-brand-600"
                  >
                    {prefecture.name}
                  </Link>
                  <span className="text-xs muted">{region?.name}</span>
                  <span className="ml-auto text-xs muted">
                    稼働 {entry.summary.installed}店／撤去 {entry.summary.removed}店／報告{" "}
                    {entry.summary.total}件
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {unreported.length > 0 && (
        <section aria-labelledby="unreported-heading">
          <h2 id="unreported-heading" className="mb-4 text-xl font-bold">
            報告を募集している都道府県（{unreported.length}件）
          </h2>
          <p className="mb-4 text-sm leading-relaxed">
            以下の都道府県には、まだ報告が届いていません。
            設置が無いという意味ではなく、単に未報告の状態です。
          </p>
          <ul className="flex flex-wrap gap-2 text-sm">
            {unreported.map((prefecture) => (
              <li key={prefecture.slug}>
                <Link
                  href={`/locations/${prefecture.slug}/`}
                  className="surface inline-flex rounded-full px-4 py-2 hover:border-brand-300"
                >
                  {prefecture.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">この数値の読み方</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          <li>
            ・集計対象は本サイトに寄せられた利用者報告のみで、外部サイトの情報は含みません。
          </li>
          <li>
            ・同じ店舗への複数回の報告は、店舗数の集計では最新1件に寄せています。
          </li>
          <li>
            ・報告が0件の都道府県は「設置が無い」ではなく「まだ誰も報告していない」状態です。
          </li>
          <li>
            ・1プレイ料金はアーケードゲームの性質上、各店舗が自由に設定できます。中央値はあくまで傾向です。
          </li>
        </ul>
      </section>
    </div>
  );
}

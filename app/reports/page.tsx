import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReportList } from "@/components/ReportList";
import { reports, totalReportCount, installedStoreCount } from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "新着の稼働報告｜アーケード版マリオカート";
const description =
  "アーケード版マリオカートの設置・稼働について、利用者から届いた報告の一覧です。稼働報告・撤去報告ともに、報告日つきで新しい順に掲載しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/reports/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/reports/") }),
};

export default function ReportsPage() {
  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "新着の稼働報告", path: "/reports/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">新着の稼働報告</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          利用者から届いた設置・稼働報告を新しい順に掲載しています。
          各報告には報告日を明示しているので、情報の鮮度はそこで判断してください。
          店舗は筐体の入れ替えを随時行うため、掲載内容が現在の稼働を保証するものではありません。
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
            <dt className="muted">最終更新</dt>
            <dd className="font-semibold">{reports[0]?.postedAt ?? siteUpdatedAt}</dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="list-heading">
        <h2 id="list-heading" className="mb-4 text-xl font-bold">
          報告一覧
        </h2>
        <ReportList
          reports={reports}
          showPrefecture
          emptyMessage="まだ報告が集まっていません。あなたの1件目が、同じ地域のプレイヤーの空振りを減らします。"
        />
      </section>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">報告を投稿する</h2>
        <p className="mt-3 text-sm leading-relaxed">
          稼働していた・撤去されていた、どちらの情報も歓迎します。
          店舗名と訪問日だけでも構いません。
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

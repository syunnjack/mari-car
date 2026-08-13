import Link from "next/link";
import type { Report } from "@/data/types";
import { statusLabel } from "@/lib/reports";
import { gameBySlug } from "@/data/games";
import { prefectureBySlug } from "@/data/prefectures";
import { chainBySlug } from "@/data/chains";

const statusStyle: Record<Report["status"], string> = {
  installed: "bg-brand-600 text-white",
  removed: "bg-accent-600 text-white",
  unknown: "bg-slate-500 text-white",
};

export function StatusBadge({ status }: { status: Report["status"] }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle[status]}`}
    >
      {statusLabel[status]}
    </span>
  );
}

export function ReportList({
  reports,
  showPrefecture = false,
  emptyMessage = "まだ報告がありません。",
}: {
  reports: Report[];
  showPrefecture?: boolean;
  emptyMessage?: string;
}) {
  if (reports.length === 0) {
    return (
      <div className="surface rounded-2xl p-6 text-sm">
        <p className="mb-3">{emptyMessage}</p>
        <Link
          href="/report/"
          className="inline-flex rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
        >
          最初の報告を投稿する
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {reports.map((report) => {
        const game = gameBySlug.get(report.gameSlug);
        const prefecture = prefectureBySlug.get(report.prefecture);
        const chain = report.chain ? chainBySlug.get(report.chain) : undefined;
        return (
          <li key={report.id} className="surface rounded-2xl p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <StatusBadge status={report.status} />
              {game && (
                <Link
                  href={`/games/${game.slug}/`}
                  className="text-xs muted hover:text-brand-600"
                >
                  {game.shortName}
                </Link>
              )}
              {showPrefecture && prefecture && (
                <Link
                  href={`/locations/${prefecture.slug}/`}
                  className="text-xs muted hover:text-brand-600"
                >
                  {prefecture.name}
                </Link>
              )}
            </div>

            <h3 className="text-[15px] font-bold">{report.storeName}</h3>
            <p className="text-xs muted">
              {[prefecture?.name, report.city].filter(Boolean).join(" ")}
              {chain && ` ／ ${chain.name}`}
            </p>

            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs">
              {typeof report.cabinets === "number" && (
                <div className="flex gap-1">
                  <dt className="muted">設置台数</dt>
                  <dd className="font-semibold">{report.cabinets}台</dd>
                </div>
              )}
              {typeof report.price === "number" && (
                <div className="flex gap-1">
                  <dt className="muted">1プレイ</dt>
                  <dd className="font-semibold">{report.price}円</dd>
                </div>
              )}
              {report.visitedAt && (
                <div className="flex gap-1">
                  <dt className="muted">訪問日</dt>
                  <dd className="font-semibold">{report.visitedAt}</dd>
                </div>
              )}
            </dl>

            {report.comment && (
              <p className="mt-3 text-sm leading-relaxed">{report.comment}</p>
            )}

            <p className="mt-3 text-xs muted">
              報告：{report.nickname}さん／{report.postedAt} 時点の情報（利用者報告）
            </p>
          </li>
        );
      })}
    </ul>
  );
}

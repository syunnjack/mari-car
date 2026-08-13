import { reports } from "@/lib/reports";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

/**
 * 設置・稼働報告のオープンデータ。
 * 変動情報であることを payload 自身に明記しておく（AIが引用したときに文脈が失われないように）。
 */
export function GET() {
  const payload = {
    source: siteConfig.name,
    sourceUrl: absoluteUrl("/"),
    license: "CC BY 4.0",
    updatedAt: siteUpdatedAt,
    confidence: "community",
    note: "各行は利用者が訪問時点で確認した内容です。現在の稼働を保証するものではありません。引用時は postedAt をあわせて示してください。",
    count: reports.length,
    reports: reports.map((report) => ({
      id: report.id,
      prefecture: report.prefecture,
      city: report.city,
      storeName: report.storeName,
      chain: report.chain ?? null,
      gameSlug: report.gameSlug,
      status: report.status,
      cabinets: report.cabinets ?? null,
      pricePerPlayYen: report.price ?? null,
      visitedAt: report.visitedAt ?? null,
      postedAt: report.postedAt,
      comment: report.comment,
      reportedBy: report.nickname,
    })),
  };

  return Response.json(payload);
}

import { items } from "@/data/items";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    source: siteConfig.name,
    sourceUrl: absoluteUrl("/"),
    license: "CC BY 4.0",
    updatedAt: siteUpdatedAt,
    note: "アーケード独自アイテムの構成は作品・筐体バージョンにより異なり、公式の一覧は公開されていません。",
    count: items.length,
    items: items.map((item) => ({
      slug: item.slug,
      name: item.name,
      reading: item.reading,
      kind: item.kind,
      games: item.games,
      summary: item.summary,
      points: item.points,
      arcadeNote: item.arcadeNote ?? null,
      url: absoluteUrl(`/items/${item.slug}/`),
    })),
  };

  return Response.json(payload);
}

import { games } from "@/data/games";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    source: siteConfig.name,
    sourceUrl: absoluteUrl("/"),
    license: "CC BY 4.0",
    updatedAt: siteUpdatedAt,
    note: "稼働年・開発体制は公表情報にもとづきます。料金は店舗が自由に設定できるため目安です。",
    count: games.length,
    games: games.map((game) => ({
      slug: game.slug,
      name: game.name,
      shortName: game.shortName,
      reading: game.reading,
      releaseYear: game.releaseYear,
      developer: game.developer,
      publisher: game.publisher,
      activeInArcades: game.activeInArcades,
      maxPlayers: game.maxPlayers,
      priceRangeYen: { min: game.priceMin, max: game.priceMax },
      cabinet: game.cabinet,
      cardSupport: game.cardSupport,
      summary: game.summary,
      features: game.features,
      url: absoluteUrl(`/games/${game.slug}/`),
    })),
  };

  return Response.json(payload);
}

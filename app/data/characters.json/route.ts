import { characters } from "@/data/characters";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const payload = {
    source: siteConfig.name,
    sourceUrl: absoluteUrl("/"),
    license: "CC BY 4.0",
    updatedAt: siteUpdatedAt,
    note: "体格区分はマリオカートシリーズ全体で共通する体格の目安であり、アーケード版の内部パラメータではありません。参戦キャラクターは筐体のバージョンにより異なります。",
    count: characters.length,
    characters: characters.map((character) => ({
      slug: character.slug,
      name: character.name,
      reading: character.reading,
      origin: character.origin,
      weightClass: character.weight,
      games: character.games,
      summary: character.summary,
      url: absoluteUrl(`/characters/${character.slug}/`),
    })),
  };

  return Response.json(payload);
}

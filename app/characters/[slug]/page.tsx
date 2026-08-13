import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { characterBySlug, characters, charactersByWeight } from "@/data/characters";
import { gameBySlug } from "@/data/games";
import { characterJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return characters.map((character) => ({ slug: character.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const character = characterBySlug.get(slug);
  if (!character) return {};

  const title = `${character.name}｜アーケード版マリオカートのキャラクター`;
  const description = `${character.summary} 体格区分・登場作品・使いどころをまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: `/characters/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/characters/${slug}/`),
      type: "article",
    }),
  };
}

export default async function CharacterPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const character = characterBySlug.get(slug);
  if (!character) notFound();

  const appearsIn = character.games
    .map((gameSlug) => gameBySlug.get(gameSlug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const sameWeight = charactersByWeight(character.weight).filter((c) => c.slug !== slug);

  return (
    <div className="space-y-12">
      <JsonLd data={characterJsonLd(character)} />
      <Breadcrumbs
        items={[
          { name: "キャラクター", path: "/characters/" },
          { name: character.name, path: `/characters/${character.slug}/` },
        ]}
      />

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {character.weight}
          </span>
          <span className="text-xs muted">{character.origin}</span>
        </div>
        <h1 className="text-3xl font-bold leading-tight">{character.name}</h1>
        <p className="text-xs muted">{character.reading}</p>
      </header>

      <AiSummary
        definition={character.summary}
        points={character.points}
        sourceNote="体格区分はマリオカートシリーズ全体で共通する体格の目安です。アーケード版の内部パラメータは公開されていません。"
        updatedAt={siteUpdatedAt}
      />

      {appearsIn.length > 0 && (
        <section aria-labelledby="games-heading">
          <h2 id="games-heading" className="mb-4 text-xl font-bold">
            登場が確認されている作品
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {appearsIn.map((game) => (
              <li key={game.slug}>
                <Link
                  href={`/games/${game.slug}/`}
                  className="surface block rounded-2xl p-4 transition hover:border-brand-300"
                >
                  <span className="text-[15px] font-bold">{game.name}</span>
                  <p className="mt-1 text-xs muted">{game.releaseYear}年稼働</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs muted">
            実際に選択できるかは筐体のバージョンによって異なります。店頭の選択画面が正になります。
          </p>
        </section>
      )}

      <FaqBlock faq={character.faq} title={`${character.name}についてよくある質問`} />

      {sameWeight.length > 0 && (
        <section aria-labelledby="same-weight-heading">
          <h2 id="same-weight-heading" className="mb-4 text-xl font-bold">
            同じ{character.weight}のキャラクター
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {sameWeight.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/characters/${other.slug}/`}
                  className="surface inline-flex rounded-full px-4 py-2 hover:border-brand-300"
                >
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

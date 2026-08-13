import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { itemBySlug, items } from "@/data/items";
import { gameBySlug } from "@/data/games";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = itemBySlug.get(slug);
  if (!item) return {};

  const title = `${item.name}の使い方｜アーケード版マリオカート`;
  const description = `${item.summary} 効果と使いどころ、ハンドル筐体での注意点をまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: `/items/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/items/${slug}/`),
      type: "article",
    }),
  };
}

export default async function ItemPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = itemBySlug.get(slug);
  if (!item) notFound();

  const appearsIn = item.games
    .map((gameSlug) => gameBySlug.get(gameSlug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const sameKind = items.filter((other) => other.kind === item.kind && other.slug !== slug);

  return (
    <div className="space-y-12">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "ホーム", path: "/" },
          { name: "アイテム", path: "/items/" },
          { name: item.name, path: `/items/${item.slug}/` },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "アイテム", path: "/items/" },
          { name: item.name, path: `/items/${item.slug}/` },
        ]}
      />

      <header className="space-y-3">
        <span className="inline-flex rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
          {item.kind}系
        </span>
        <h1 className="text-3xl font-bold leading-tight">{item.name}</h1>
        <p className="text-xs muted">{item.reading}</p>
      </header>

      <AiSummary definition={item.summary} points={item.points} updatedAt={siteUpdatedAt} />

      {item.arcadeNote && (
        <section className="surface rounded-2xl p-6">
          <h2 className="text-lg font-bold">アーケード版での使いどころ</h2>
          <p className="mt-3 text-sm leading-relaxed">{item.arcadeNote}</p>
        </section>
      )}

      {appearsIn.length > 0 && (
        <section aria-labelledby="games-heading">
          <h2 id="games-heading" className="mb-4 text-xl font-bold">
            登場が確認されている作品
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {appearsIn.map((game) => (
              <li key={game.slug}>
                <Link
                  href={`/games/${game.slug}/`}
                  className="surface inline-flex rounded-full px-4 py-2 hover:border-brand-300"
                >
                  {game.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sameKind.length > 0 && (
        <section aria-labelledby="same-kind-heading">
          <h2 id="same-kind-heading" className="mb-4 text-xl font-bold">
            同じ{item.kind}系のアイテム
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {sameKind.map((other) => (
              <Link
                key={other.slug}
                href={`/items/${other.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{other.name}</h3>
                <p className="mt-2 text-sm leading-relaxed">{other.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

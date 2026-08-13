import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { techniqueBySlug, techniques } from "@/data/techniques";
import { courseGuideBySlug } from "@/data/courses";
import { itemBySlug } from "@/data/items";
import { techniqueJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return techniques.map((technique) => ({ slug: technique.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const technique = techniqueBySlug.get(slug);
  if (!technique) return {};

  const title = `${technique.name}のやり方｜アーケード版マリオカート`;
  const description = `${technique.summary} 手順とつまずきやすいポイントを解説しています。`;

  return {
    title,
    description,
    alternates: { canonical: `/techniques/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/techniques/${slug}/`),
      type: "article",
    }),
  };
}

/** related は他カテゴリ（コース・アイテム）も指すため、種類を判定してリンク先を決める */
function resolveRelated(slug: string) {
  const technique = techniqueBySlug.get(slug);
  if (technique) {
    return { name: technique.name, path: `/techniques/${slug}/`, note: technique.level };
  }
  const course = courseGuideBySlug.get(slug);
  if (course) {
    return { name: course.name, path: `/courses/${slug}/`, note: "コース攻略" };
  }
  const item = itemBySlug.get(slug);
  if (item) {
    return { name: item.name, path: `/items/${slug}/`, note: "アイテム" };
  }
  return null;
}

export default async function TechniquePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const technique = techniqueBySlug.get(slug);
  if (!technique) notFound();

  const related = technique.related
    .map(resolveRelated)
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <div className="space-y-12">
      <JsonLd data={techniqueJsonLd(technique)} />
      <Breadcrumbs
        items={[
          { name: "テクニック", path: "/techniques/" },
          { name: technique.name, path: `/techniques/${technique.slug}/` },
        ]}
      />

      <header className="space-y-3">
        <span className="inline-flex rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
          {technique.level}
        </span>
        <h1 className="text-3xl font-bold leading-tight">{technique.name}</h1>
        <p className="text-xs muted">{technique.reading}</p>
      </header>

      <AiSummary
        definition={technique.summary}
        points={technique.points}
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="mb-4 text-xl font-bold">
          手順
        </h2>
        <ol className="space-y-3">
          {technique.steps.map((step, index) => (
            <li key={step.slice(0, 20)} className="surface flex gap-4 rounded-2xl p-5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <FaqBlock faq={technique.faq} title={`${technique.name}についてよくある質問`} />

      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-xl font-bold">
            あわせて読みたい
          </h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {related.map((entry) => (
              <li key={entry.path}>
                <Link
                  href={entry.path}
                  className="surface inline-flex items-center gap-2 rounded-full px-4 py-2 hover:border-brand-300"
                >
                  <span>{entry.name}</span>
                  <span className="text-xs muted">{entry.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

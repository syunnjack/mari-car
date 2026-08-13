import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { courseGuideBySlug, courseGuides } from "@/data/courses";
import { courseGuideJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return courseGuides.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courseGuideBySlug.get(slug);
  if (!course) return {};

  const title = `${course.name}の攻略｜アーケード版マリオカート`;
  const description = `${course.summary} 走り方のコツと、初心者がやりがちなミスをまとめています。`;

  return {
    title,
    description,
    alternates: { canonical: `/courses/${slug}/` },
    openGraph: openGraphFor({
      title,
      description,
      path: absoluteUrl(`/courses/${slug}/`),
      type: "article",
    }),
  };
}

export default async function CoursePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const course = courseGuideBySlug.get(slug);
  if (!course) notFound();

  const related = course.related
    .map((s) => courseGuideBySlug.get(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="space-y-12">
      <JsonLd data={courseGuideJsonLd(course)} />
      <Breadcrumbs
        items={[
          { name: "コース攻略", path: "/courses/" },
          { name: course.name, path: `/courses/${course.slug}/` },
        ]}
      />

      <header className="space-y-3">
        <p className="text-xs muted">
          {course.theme}／難度 {"★".repeat(course.difficulty)}
          {"☆".repeat(5 - course.difficulty)}
        </p>
        <h1 className="text-3xl font-bold leading-tight">{course.name}の攻略</h1>
      </header>

      <AiSummary
        definition={course.summary}
        points={course.points}
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="tips-heading">
        <h2 id="tips-heading" className="mb-4 text-xl font-bold">
          走り方のコツ
        </h2>
        <ol className="space-y-3">
          {course.tips.map((tip, index) => (
            <li key={tip.slice(0, 20)} className="surface rounded-2xl p-5">
              <span className="mb-1 block text-xs font-bold text-brand-600">
                コツ {index + 1}
              </span>
              <p className="text-sm leading-relaxed">{tip}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="pitfalls-heading">
        <h2 id="pitfalls-heading" className="mb-4 text-xl font-bold">
          やりがちなミス
        </h2>
        <ul className="space-y-2">
          {course.pitfalls.map((pitfall) => (
            <li key={pitfall} className="surface rounded-xl px-4 py-3 text-sm">
              <span className="mr-2 font-bold text-accent-600" aria-hidden="true">
                ×
              </span>
              {pitfall}
            </li>
          ))}
        </ul>
      </section>

      <FaqBlock faq={course.faq} title={`${course.name}についてよくある質問`} />

      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-xl font-bold">
            関連するコースタイプ
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((other) => (
              <Link
                key={other.slug}
                href={`/courses/${other.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{other.name}</h3>
                <p className="mt-2 text-sm leading-relaxed">{other.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">走れる店舗を探す</h2>
        <p className="mt-3 text-sm leading-relaxed">
          攻略を試すには、まず稼働している筐体を見つける必要があります。
          都道府県別の設置状況から、近くの店舗を探してください。
        </p>
        <Link
          href="/locations/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          全国の設置状況を見る
        </Link>
      </section>
    </div>
  );
}

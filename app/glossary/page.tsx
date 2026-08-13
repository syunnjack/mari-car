import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { glossary, glossaryCategories } from "@/data/glossary";
import { glossaryJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "用語集｜アーケード版マリオカートとゲームセンターの言葉";
const description =
  "アーケード版マリオカートとゲームセンターに関する用語を、筐体・設備／ゲーム内／料金・カード／コミュニティの4分野に分けて定義しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/glossary/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/glossary/") }),
};

export default function GlossaryPage() {
  return (
    <div className="space-y-12">
      <JsonLd data={glossaryJsonLd(glossary)} />
      <Breadcrumbs items={[{ name: "用語集", path: "/glossary/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">用語集</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          アーケード版マリオカートとゲームセンターに関する用語を、
          分野ごとに整理しました。全{glossary.length}語。
          最終更新：{siteUpdatedAt}
        </p>
      </header>

      {glossaryCategories.map((category) => {
        const list = glossary.filter((term) => term.category === category);
        if (list.length === 0) return null;
        return (
          <section key={category} aria-labelledby={`category-${category}`}>
            <h2 id={`category-${category}`} className="mb-4 text-xl font-bold">
              {category}
            </h2>
            <dl className="space-y-3">
              {list.map((term) => (
                <div key={term.term} className="surface rounded-2xl p-5">
                  <dt className="text-[15px] font-bold">
                    {term.term}
                    <span className="ml-2 text-xs font-normal muted">{term.reading}</span>
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    {term.definition}
                    {term.link && (
                      <>
                        {" "}
                        <Link href={term.link} className="link-underline">
                          詳しく見る
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}
    </div>
  );
}

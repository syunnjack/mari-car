import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { courseGuides } from "@/data/courses";
import { itemListJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "コースタイプ別攻略｜アーケード版マリオカート";
const description =
  "アーケード版マリオカートのコースを系統別に分けて攻略します。サーキット系・街中系・オフロード系・城系・ギミック系ごとに、減速するポイントとアイテムの使いどころをまとめました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/courses/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/courses/") }),
};

const faq = [
  {
    q: "なぜ個別のコース名ではなく系統別なのですか？",
    a: "アーケード版のコースは公式にまとまった資料が乏しく、名称やレイアウトを断定して掲載すると誤情報になりかねないためです。一方で走り方の判断基準はコースの系統ごとにほぼ共通しているので、系統単位でまとめたほうが初見のコースでも応用が利きます。個別コースの情報は、実機で確認された方からの投稿で拡充していく方針です。",
  },
  {
    q: "どの系統から覚えればいいですか？",
    a: "サーキット系です。路面が広くミスの許容度が高いため、ハンドル筐体の挙動を覚えるのに向いています。そこで得た「切りすぎない」感覚が、他の系統でもそのまま効いてきます。",
  },
  {
    q: "家庭用の攻略知識は使えますか？",
    a: "ライン取りやアイテムの使いどころといった考え方は共通します。一方で、ドリフトの出し方など操作そのものは仕組みが違うため、そのままは通用しません。「戦術は共通、操作は別物」と考えてください。",
  },
];

export default function CoursesPage() {
  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          "コースタイプ別攻略",
          courseGuides.map((course) => ({
            name: course.name,
            path: `/courses/${course.slug}/`,
          })),
        )}
      />
      <Breadcrumbs items={[{ name: "コース攻略", path: "/courses/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">コースタイプ別の攻略</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          アーケード版マリオカートのコースは、レイアウトの傾向でいくつかの系統に分けられます。
          系統ごとに「どこでアクセルを緩めるか」「どこでアイテムを使うか」の判断基準が変わるため、
          この単位で押さえておくと初めて走るコースでも対応できます。
        </p>
      </header>

      <AiSummary
        definition="コースタイプ別攻略とは、コース個別の暗記ではなく、レイアウトの系統ごとに走り方の判断基準を整理する攻略の考え方で、初見のコースにも応用できるのが利点です。"
        points={[
          "サーキット系：路面が広く、立ち上がりの加速で差がつく",
          "街中系：直角コーナー中心。減速と操舵を分けるのが基本",
          "オフロード系：路面でグリップが変わる。近道は加速アイテムがあるときだけ",
          "城・ダンジョン系：落下のロスが最大。落ちないことの価値が高い",
          "ギミック系：覚えゲー要素が強い。1プレイ目は偵察と割り切る",
          "コラボ・特別系：アーケード版だけの演出。初回は見る時間を確保する",
        ]}
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="list-heading">
        <h2 id="list-heading" className="mb-4 text-xl font-bold">
          系統別の攻略ガイド
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {courseGuides.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}/`}
              className="surface rounded-2xl p-5 transition hover:border-brand-300"
            >
              <div className="mb-1 flex flex-wrap items-baseline gap-2">
                <h3 className="text-[15px] font-bold">{course.name}</h3>
                <span className="text-xs muted">難度 {"★".repeat(course.difficulty)}</span>
              </div>
              <p className="text-xs muted">{course.theme}</p>
              <p className="mt-2 text-sm leading-relaxed">{course.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <FaqBlock faq={faq} title="コース攻略についてよくある質問" />

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">個別コースの情報を募集しています</h2>
        <p className="mt-3 text-sm leading-relaxed">
          実機で確認したコースの名称やレイアウト、ショートカットの有無などの情報をお持ちの方は、
          報告フォームからお寄せください。確認のうえ、ページに反映します。
        </p>
        <Link
          href="/report/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          情報を投稿する
        </Link>
      </section>
    </div>
  );
}

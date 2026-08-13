import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { absoluteUrl, openGraphFor, siteConfig, siteUpdatedAt } from "@/lib/site";

const title = "プライバシーポリシー";
const description =
  "本サイトにおける投稿情報・アクセス解析の取り扱いについて説明しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/privacy/") }),
};

const sections = [
  {
    heading: "取得する情報",
    body: [
      "本サイトは会員登録の仕組みを持たず、閲覧にあたって個人情報の入力を求めません。",
      "設置情報の投稿フォームでは、ニックネーム・店舗名・訪問日・設置状況などをお預かりします。本名や連絡先の入力は求めていません。",
      "投稿はいったん外部のフォーム処理サービス（Google Apps Script およびスプレッドシート）に保存され、運営が確認したうえでサイトに掲載されます。",
    ],
  },
  {
    heading: "投稿情報の掲載",
    body: [
      "掲載する際は、ニックネーム・報告日・報告内容を表示します。",
      "コメント内にメールアドレス・電話番号・郵便番号らしき文字列が含まれていた場合、掲載前に自動でマスクします。",
      "掲載後の削除をご希望の場合は、報告フォームからご連絡ください。",
    ],
  },
  {
    heading: "アクセス解析",
    body: [
      "本サイトでは、利用状況の把握のためにGoogleアナリティクスを利用する場合があります。",
      "Googleアナリティクスはクッキーを使用して匿名のトラフィックデータを収集します。個人を特定する情報は含まれません。",
      "ブラウザの設定でクッキーを無効にすることで、収集を拒否できます。",
    ],
  },
  {
    heading: "外部リンク",
    body: [
      "本サイトはアミューズメント施設チェーンの公式サイトなど、外部サイトへのリンクを含みます。",
      "リンク先のプライバシーポリシーについては、各サイトの記載をご確認ください。",
    ],
  },
  {
    heading: "免責事項",
    body: [
      "掲載している設置状況は、利用者からの報告および公表情報にもとづくもので、正確性・最新性を保証するものではありません。",
      "店舗は筐体の入れ替えを随時行うため、掲載内容が現在の稼働を保証するものではありません。訪問前に店舗へ直接ご確認ください。",
      "本サイトの情報を利用したことによって生じた損害について、運営者は責任を負いかねます。",
    ],
  },
  {
    heading: "権利表記",
    body: [
      "本サイトは非公式のファンサイトであり、任天堂株式会社および株式会社バンダイナムコアミューズメントとは一切関係がありません。",
      "「マリオカート」「マリオカート アーケードグランプリ」は任天堂株式会社の登録商標または商標です。その他の会社名・製品名は各社の商標または登録商標です。",
    ],
  },
  {
    heading: "改定",
    body: [
      "本ポリシーの内容は、必要に応じて予告なく変更する場合があります。",
      "重要な変更を行う場合は、サイト上で告知します。",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "プライバシーポリシー", path: "/privacy/" }]} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold leading-tight">プライバシーポリシー</h1>
        <p className="text-sm muted">
          {siteConfig.name}／最終更新：{siteUpdatedAt}
        </p>
      </header>

      <div className="space-y-6">
        {sections.map((section) => (
          <section key={section.heading} className="surface rounded-2xl p-6">
            <h2 className="text-lg font-bold">{section.heading}</h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 20)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

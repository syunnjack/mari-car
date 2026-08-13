import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { ReportForm } from "@/components/ReportForm";
import { chains } from "@/data/chains";
import { games } from "@/data/games";
import { prefectures } from "@/data/prefectures";
import { absoluteUrl, openGraphFor, siteConfig } from "@/lib/site";

const title = "設置情報を報告する｜アーケード版マリオカート";
const description =
  "ゲームセンターで見かけたアーケード版マリオカートの稼働状況を投稿するフォームです。稼働していた情報も、撤去されていた情報も歓迎します。投稿は運営の確認後に掲載されます。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/report/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/report/") }),
};

const faq = [
  {
    q: "うろ覚えの情報でも投稿していいですか？",
    a: "確実に見た内容だけをお寄せください。不確かな情報が混ざると、サイト全体の信頼性が落ちてしまいます。「台数までは覚えていない」といった部分的な情報は、空欄のままで構いません。",
  },
  {
    q: "投稿はいつ掲載されますか？",
    a: "運営が内容を確認したうえで掲載します。反映は日次の同期処理で行うため、掲載まで数日いただく場合があります。",
  },
  {
    q: "撤去されていた場合も報告すべきですか？",
    a: "ぜひお願いします。「以前あった店舗が今は無い」という情報は、無駄足を防ぐうえで稼働情報と同じくらい価値があります。",
  },
  {
    q: "個人情報は必要ですか？",
    a: "不要です。ニックネームのみで投稿できます。本名・連絡先は入力しないでください。コメント欄にメールアドレスや電話番号らしき文字列が含まれていた場合、掲載前に自動でマスクします。",
  },
];

export default function ReportPage() {
  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "設置情報を報告", path: "/report/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">設置情報を報告する</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          ゲームセンターで見かけたアーケード版マリオカートの状況をお寄せください。
          稼働していた情報も、撤去されていた情報も同じくらい役に立ちます。
          店舗名と訪問日だけでも十分に価値のある情報になります。
        </p>
      </header>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">投稿の前に</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          <li>・実際に自分で確認した内容だけを投稿してください。</li>
          <li>・本名や連絡先は入力しないでください。ニックネームのみで投稿できます。</li>
          <li>・店舗や他の利用者を誹謗中傷する内容は掲載しません。</li>
          <li>・宣伝・勧誘目的の投稿は掲載しません。</li>
          <li>
            ・詳しくは
            <Link href="/guidelines/" className="link-underline">
              投稿ガイドライン
            </Link>
            をご確認ください。
          </li>
        </ul>
      </section>

      <section aria-labelledby="form-heading">
        <h2 id="form-heading" className="mb-4 text-xl font-bold">
          報告フォーム
        </h2>
        <ReportForm
          prefectures={prefectures.map((p) => ({ value: p.slug, label: p.name }))}
          games={games.map((g) => ({ value: g.slug, label: g.name }))}
          chains={chains.map((c) => ({ value: c.slug, label: c.name }))}
          endpoint={siteConfig.ugcEndpoint}
          fallbackEmail={siteConfig.ugcFallbackEmail}
        />
      </section>

      <FaqBlock faq={faq} title="投稿についてよくある質問" />
    </div>
  );
}

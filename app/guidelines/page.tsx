import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "投稿ガイドライン";
const description =
  "設置・稼働報告を投稿する際のルールです。掲載する情報・しない情報の基準、個人情報の扱い、掲載までの流れを明記しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guidelines/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/guidelines/") }),
};

export default function GuidelinesPage() {
  return (
    <div className="space-y-12">
      <Breadcrumbs items={[{ name: "投稿ガイドライン", path: "/guidelines/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">投稿ガイドライン</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          設置・稼働報告を投稿する前に、以下をご確認ください。
          最終更新：{siteUpdatedAt}
        </p>
      </header>

      <section aria-labelledby="welcome-heading">
        <h2 id="welcome-heading" className="mb-4 text-xl font-bold">
          歓迎する投稿
        </h2>
        <ul className="space-y-2">
          {[
            "実際に訪問して確認した設置・稼働状況",
            "撤去されていた、または見当たらなかったという情報",
            "設置台数・連結台数の情報",
            "1プレイの料金",
            "設置フロアや、店内で見つけやすい目印",
            "カードの取り扱い有無",
            "混雑しやすい時間帯など、訪問時に役立つ情報",
          ].map((entry) => (
            <li key={entry} className="surface rounded-xl px-4 py-3 text-sm">
              <span className="mr-2 font-bold text-brand-600" aria-hidden="true">
                ○
              </span>
              {entry}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reject-heading">
        <h2 id="reject-heading" className="mb-4 text-xl font-bold">
          掲載しない投稿
        </h2>
        <ul className="space-y-2">
          {[
            "自分で確認していない伝聞・推測の情報",
            "店舗や従業員、他の利用者を誹謗中傷する内容",
            "宣伝・勧誘・アフィリエイト目的の内容",
            "第三者の個人情報（本名、連絡先、顔写真など）を含む内容",
            "外部サイトへのURL（出典として必要な場合は運営が個別に判断します）",
            "他サイトの文章をそのまま転載した内容",
            "法令や店舗の規約に反する行為を促す内容",
          ].map((entry) => (
            <li key={entry} className="surface rounded-xl px-4 py-3 text-sm">
              <span className="mr-2 font-bold text-accent-600" aria-hidden="true">
                ×
              </span>
              {entry}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="flow-heading">
        <h2 id="flow-heading" className="mb-4 text-xl font-bold">
          掲載までの流れ
        </h2>
        <ol className="space-y-3">
          {[
            {
              title: "1. 投稿",
              body: "報告フォームから送信された内容は、保留状態で保存されます。この時点ではサイトに表示されません。",
            },
            {
              title: "2. 確認",
              body: "運営が内容を確認します。ガイドラインに反する内容、または明らかに不確かな内容は掲載を見送ります。",
            },
            {
              title: "3. 自動処理",
              body: "掲載が決まった投稿は、メールアドレス・電話番号らしき文字列を自動でマスクしたうえでサイトのデータに取り込まれます。",
            },
            {
              title: "4. 掲載",
              body: "日次の同期処理でサイトに反映されます。掲載時には、報告者のニックネームと報告日を添えて表示します。",
            },
          ].map((step) => (
            <li key={step.title} className="surface rounded-2xl p-5">
              <h3 className="text-[15px] font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="privacy-heading">
        <h2 id="privacy-heading" className="mb-4 text-xl font-bold">
          個人情報について
        </h2>
        <div className="surface rounded-2xl p-6 text-sm leading-relaxed">
          <p className="mb-3">
            投稿に本名・住所・電話番号・メールアドレスを含めないでください。
            ニックネームのみで投稿できます。
          </p>
          <p className="mb-3">
            コメント欄にメールアドレス・電話番号・郵便番号らしき文字列が含まれていた場合、
            掲載前に自動でマスクします。ただし、投稿しないことが最も確実です。
          </p>
          <p>
            詳しくは
            <Link href="/privacy/" className="link-underline">
              プライバシーポリシー
            </Link>
            をご確認ください。
          </p>
        </div>
      </section>

      <section aria-labelledby="store-heading">
        <h2 id="store-heading" className="mb-4 text-xl font-bold">
          店舗関係者の方へ
        </h2>
        <div className="surface rounded-2xl p-6 text-sm leading-relaxed">
          <p className="mb-3">
            掲載内容に誤りがある場合、または掲載自体を望まれない場合は、
            報告フォームからご連絡ください。確認のうえ、速やかに修正・削除いたします。
          </p>
          <p>
            設置状況の更新（新規設置・撤去）のご連絡も歓迎します。
            店舗の方からの情報は「公式に確認された情報」として区別して扱います。
          </p>
        </div>
      </section>

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">同意して投稿する</h2>
        <p className="mt-3 text-sm leading-relaxed">
          上記の内容に同意いただける場合、報告フォームからご投稿ください。
        </p>
        <Link
          href="/report/"
          className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          設置情報を報告する
        </Link>
      </section>
    </div>
  );
}

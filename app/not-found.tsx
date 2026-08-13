import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-6 py-12">
      <h1 className="text-3xl font-bold">ページが見つかりませんでした</h1>
      <p className="text-[15px]">
        URLが変更されたか、削除された可能性があります。以下から目的のページをお探しください。
      </p>
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/" className="surface rounded-full px-4 py-2 hover:border-brand-300">
          トップページ
        </Link>
        <Link
          href="/locations/"
          className="surface rounded-full px-4 py-2 hover:border-brand-300"
        >
          全国の設置状況
        </Link>
        <Link href="/games/" className="surface rounded-full px-4 py-2 hover:border-brand-300">
          アーケード作品一覧
        </Link>
        <Link href="/search/" className="surface rounded-full px-4 py-2 hover:border-brand-300">
          検索する
        </Link>
      </div>
    </div>
  );
}

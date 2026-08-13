"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export type SearchEntry = {
  title: string;
  path: string;
  category: string;
  description: string;
  /** 検索対象にする追加のキーワード */
  keywords: string;
};

export function SearchClient({ entries }: { entries: SearchEntry[] }) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    const terms = normalized.split(/\s+/);
    return entries
      .filter((entry) => {
        const haystack =
          `${entry.title} ${entry.description} ${entry.category} ${entry.keywords}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 50);
  }, [entries, query]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const result of results) {
      counts.set(result.category, (counts.get(result.category) ?? 0) + 1);
    }
    return [...counts.entries()];
  }, [results]);

  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="search" className="mb-2 block text-sm font-semibold">
          キーワードで検索
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="例：東京　ドリフト　料金　バナパスポート"
          className="w-full rounded-xl border bg-transparent px-4 py-3 text-sm"
          style={{ borderColor: "var(--border)" }}
        />
        <p className="mt-2 text-xs muted">
          サイト内の全{entries.length}ページから検索します。スペース区切りで絞り込めます。
        </p>
      </div>

      {query.trim() === "" ? (
        <div className="surface rounded-2xl p-6 text-sm">
          <p className="mb-3 font-semibold">よく検索されるキーワード</p>
          <ul className="flex flex-wrap gap-2">
            {["設置状況", "東京", "大阪", "料金", "ドリフト", "バナパスポート", "DX", "連結"].map(
              (keyword) => (
                <li key={keyword}>
                  <button
                    type="button"
                    onClick={() => setQuery(keyword)}
                    className="surface rounded-full px-4 py-2 text-xs hover:border-brand-300"
                  >
                    {keyword}
                  </button>
                </li>
              ),
            )}
          </ul>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm muted">
            「{query}」の検索結果：{results.length}件
            {categories.length > 0 && (
              <span className="ml-2">
                （{categories.map(([name, count]) => `${name} ${count}`).join(" / ")}）
              </span>
            )}
          </p>

          {results.length === 0 ? (
            <div className="surface rounded-2xl p-6 text-sm">
              <p>
                一致するページが見つかりませんでした。
                別のキーワードでお試しください。
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {results.map((result) => (
                <li key={result.path} className="surface rounded-2xl p-5">
                  <p className="text-xs muted">{result.category}</p>
                  <Link
                    href={result.path}
                    className="text-[15px] font-bold hover:text-brand-600"
                  >
                    {result.title}
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed">{result.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

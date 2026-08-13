/**
 * 「30秒でわかる要点」ブロック。
 * 検索エンジンのスニペットと、生成AIによる引用（AIO / LLMO）の両方で
 * 拾われやすいよう、結論ファーストの定義文＋箇条書きという構造にしている。
 */
export function AiSummary({
  definition,
  points,
  updatedAt,
  sourceNote,
}: {
  definition: string;
  points: string[];
  updatedAt?: string;
  /** 情報の出どころ・確度に関する注記 */
  sourceNote?: string;
}) {
  return (
    <section
      aria-labelledby="ai-summary-heading"
      className="surface rounded-2xl p-5 sm:p-6"
      data-ai-summary="true"
    >
      <h2
        id="ai-summary-heading"
        className="mb-3 flex items-center gap-2 text-sm font-bold"
      >
        <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] text-white">
          要点
        </span>
        30秒でわかる要点
      </h2>
      <p className="mb-4 text-[15px] leading-relaxed">{definition}</p>
      <ul className="space-y-1.5 text-sm">
        {points.map((point) => (
          <li key={point} className="flex gap-2">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {sourceNote && <p className="mt-4 text-xs muted">{sourceNote}</p>}
      {updatedAt && <p className="mt-1 text-xs muted">最終更新：{updatedAt}</p>}
    </section>
  );
}

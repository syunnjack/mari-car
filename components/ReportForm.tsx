"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type ReportFormOption = { value: string; label: string };

type Status = "idle" | "sending" | "done" | "error";

const fieldClass = "w-full rounded-lg border bg-transparent px-3 py-2 text-sm";
const fieldStyle = { borderColor: "var(--border)" };

/**
 * 設置・稼働報告フォーム（UGC）。
 *
 * 送信先は Google Apps Script の doPost を想定し、text/plain で送ることで
 * CORS プリフライトを回避する。エンドポイント未設定・送信失敗時は
 * メール投稿にフォールバックするので、静的サイトのままでも運用できる。
 */
export function ReportForm({
  prefectures,
  games,
  chains,
  defaultPrefecture = "",
  defaultGame = "",
  endpoint,
  fallbackEmail,
}: {
  prefectures: ReportFormOption[];
  games: ReportFormOption[];
  chains: ReportFormOption[];
  defaultPrefecture?: string;
  defaultGame?: string;
  endpoint: string;
  fallbackEmail: string;
}) {
  const [prefecture, setPrefecture] = useState(defaultPrefecture);
  const [city, setCity] = useState("");
  const [storeName, setStoreName] = useState("");
  const [chain, setChain] = useState("");
  const [gameSlug, setGameSlug] = useState(defaultGame || games[0]?.value || "");
  const [statusValue, setStatusValue] = useState("installed");
  const [cabinets, setCabinets] = useState("");
  const [price, setPrice] = useState("");
  const [nickname, setNickname] = useState("");
  const [comment, setComment] = useState("");
  const [visitedAt, setVisitedAt] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const canSubmit =
    prefecture && storeName.trim().length >= 2 && gameSlug && nickname.trim() && agreed;

  const payload = useMemo(
    () => ({
      prefecture,
      city: city.trim(),
      storeName: storeName.trim(),
      chain,
      gameSlug,
      status: statusValue,
      cabinets: cabinets.trim(),
      price: price.trim(),
      nickname: nickname.trim(),
      comment: comment.trim(),
      visitedAt,
    }),
    [prefecture, city, storeName, chain, gameSlug, statusValue, cabinets, price, nickname, comment, visitedAt],
  );

  const mailtoHref = useMemo(() => {
    if (!fallbackEmail) return "";
    const subject = encodeURIComponent(`[設置報告] ${storeName || "店舗名未入力"}`);
    const lines = [
      `都道府県: ${prefecture}`,
      `市区町村: ${city}`,
      `店舗名: ${storeName}`,
      `チェーン: ${chain}`,
      `作品: ${gameSlug}`,
      `状況: ${statusValue}`,
      `設置台数: ${cabinets}`,
      `1プレイ料金: ${price}`,
      `訪問日: ${visitedAt}`,
      `ニックネーム: ${nickname}`,
      "",
      comment,
    ].join("\n");
    return `mailto:${fallbackEmail}?subject=${subject}&body=${encodeURIComponent(lines)}`;
  }, [fallbackEmail, prefecture, city, storeName, chain, gameSlug, statusValue, cabinets, price, visitedAt, nickname, comment]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || status === "sending") return;

    if (!endpoint) {
      setStatus("error");
      setError(
        "投稿の送信先が設定されていません。お手数ですが、メールでの報告をご利用ください。",
      );
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ...payload,
          postedAt: new Date().toISOString().slice(0, 10),
          moderation: "pending",
        }),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      setStatus("done");
    } catch {
      setStatus("error");
      setError(
        "送信に失敗しました。時間をおいて再度お試しいただくか、メールでの報告をご利用ください。",
      );
    }
  }

  if (status === "done") {
    return (
      <div className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">報告ありがとうございました</h2>
        <p className="mt-2 text-sm">
          いただいた情報は、投稿ガイドラインに沿って運営が確認したうえで掲載します。
          掲載までに数日いただく場合があります。
        </p>
        <Link href="/locations/" className="mt-4 inline-flex text-sm link-underline">
          全国の設置状況を見る
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface space-y-5 rounded-2xl p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="prefecture" className="mb-1 block text-sm font-semibold">
            都道府県 <span className="text-accent-600">必須</span>
          </label>
          <select
            id="prefecture"
            value={prefecture}
            onChange={(e) => setPrefecture(e.target.value)}
            required
            className={fieldClass}
            style={fieldStyle}
          >
            <option value="">選択してください</option>
            {prefectures.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="city" className="mb-1 block text-sm font-semibold">
            市区町村
          </label>
          <input
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            maxLength={30}
            placeholder="例：札幌市中央区"
            className={fieldClass}
            style={fieldStyle}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="storeName" className="mb-1 block text-sm font-semibold">
            店舗名 <span className="text-accent-600">必須</span>
          </label>
          <input
            id="storeName"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            maxLength={60}
            required
            placeholder="例：〇〇アミューズメント △△店"
            className={fieldClass}
            style={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="chain" className="mb-1 block text-sm font-semibold">
            チェーン（分かれば）
          </label>
          <select
            id="chain"
            value={chain}
            onChange={(e) => setChain(e.target.value)}
            className={fieldClass}
            style={fieldStyle}
          >
            <option value="">選択しない</option>
            {chains.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gameSlug" className="mb-1 block text-sm font-semibold">
            対象の作品 <span className="text-accent-600">必須</span>
          </label>
          <select
            id="gameSlug"
            value={gameSlug}
            onChange={(e) => setGameSlug(e.target.value)}
            required
            className={fieldClass}
            style={fieldStyle}
          >
            {games.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="statusValue" className="mb-1 block text-sm font-semibold">
            設置状況 <span className="text-accent-600">必須</span>
          </label>
          <select
            id="statusValue"
            value={statusValue}
            onChange={(e) => setStatusValue(e.target.value)}
            className={fieldClass}
            style={fieldStyle}
          >
            <option value="installed">稼働していた</option>
            <option value="removed">撤去されていた／見当たらなかった</option>
            <option value="unknown">不明（未確認・故障中など）</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="cabinets" className="mb-1 block text-sm font-semibold">
            設置台数
          </label>
          <input
            id="cabinets"
            type="number"
            min={0}
            max={16}
            value={cabinets}
            onChange={(e) => setCabinets(e.target.value)}
            placeholder="例：2"
            className={fieldClass}
            style={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="price" className="mb-1 block text-sm font-semibold">
            1プレイ料金（円）
          </label>
          <input
            id="price"
            type="number"
            min={0}
            max={2000}
            step={10}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="例：100"
            className={fieldClass}
            style={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="visitedAt" className="mb-1 block text-sm font-semibold">
            訪問日
          </label>
          <input
            id="visitedAt"
            type="date"
            value={visitedAt}
            onChange={(e) => setVisitedAt(e.target.value)}
            className={fieldClass}
            style={fieldStyle}
          />
        </div>
      </div>

      <div>
        <label htmlFor="nickname" className="mb-1 block text-sm font-semibold">
          ニックネーム <span className="text-accent-600">必須</span>
        </label>
        <input
          id="nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          maxLength={20}
          required
          placeholder="例：ロケ巡り好き"
          className={fieldClass}
          style={fieldStyle}
        />
        <p className="mt-1 text-xs muted">本名は入力しないでください。</p>
      </div>

      <div>
        <label htmlFor="comment" className="mb-1 block text-sm font-semibold">
          補足コメント
          <span className="ml-2 text-xs muted">{comment.length}/500文字</span>
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={5}
          maxLength={500}
          placeholder="連結台数、設置フロア、カードの取り扱い、混雑状況など、これから行く人の役に立つ情報を書いてください。"
          className={fieldClass}
          style={fieldStyle}
        />
      </div>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1"
        />
        <span>
          <Link href="/guidelines/" className="link-underline">
            投稿ガイドライン
          </Link>
          に同意します（掲載は運営の確認後になります）
        </span>
      </label>

      {status === "error" && (
        <p className="rounded-lg bg-brand-50 p-3 text-sm text-brand-800">
          {error}
          {mailtoHref && (
            <>
              {" "}
              <a href={mailtoHref} className="link-underline">
                メールで報告する
              </a>
            </>
          )}
        </p>
      )}

      <button
        type="submit"
        disabled={!canSubmit || status === "sending"}
        className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {status === "sending" ? "送信中…" : "この内容で報告する"}
      </button>

      {!endpoint && (
        <p className="text-xs muted">
          ※ 現在、投稿フォームの送信先（NEXT_PUBLIC_UGC_ENDPOINT）が未設定です。
          {fallbackEmail
            ? "メールでの報告をご利用ください。"
            : "運営者にお問い合わせください。"}
        </p>
      )}
    </form>
  );
}

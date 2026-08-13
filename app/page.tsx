import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { ReportList } from "@/components/ReportList";
import { activeGames, games } from "@/data/games";
import { courseGuides } from "@/data/courses";
import { techniques } from "@/data/techniques";
import { chains } from "@/data/chains";
import { regions, prefectures, prefecturesInRegion } from "@/data/prefectures";
import { siteFaq } from "@/data/faqs";
import { itemListJsonLd } from "@/lib/jsonld";
import {
  coveredPrefectureCount,
  installedStoreCount,
  medianPrice,
  prefectureSummary,
  reports,
  totalReportCount,
} from "@/lib/reports";
import { absoluteUrl, openGraphFor, siteConfig, siteUpdatedAt } from "@/lib/site";

const title = `${siteConfig.name}｜${siteConfig.tagline}`;
const description = siteConfig.description;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/") }),
};

export default function Home() {
  const price = medianPrice();
  const latestReports = reports.slice(0, 5);

  return (
    <div className="space-y-14">
      <section className="space-y-6">
        <p className="text-xs muted">
          アーケード版マリオカート／全国{prefectures.length}都道府県対応／
          コミュニティ運営
        </p>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          ゲームセンターの
          <span className="text-brand-600">マリオカート</span>
          、
          <br className="hidden sm:block" />
          どこで動いているかを共有する
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          アーケード版マリオカート（マリオカート アーケードグランプリDX ほか）は、
          設置店舗の一覧が公式に公開されていません。行ってみたら撤去されていた、
          連結台数が減っていて対戦できなかった——そうした空振りを減らすために、
          プレイヤー同士で稼働状況を持ち寄るのがこのサイトです。
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/locations/"
            className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            全国の設置状況を見る
          </Link>
          <Link
            href="/report/"
            className="surface rounded-full px-6 py-2.5 text-sm font-semibold hover:border-brand-300"
          >
            設置情報を報告する
          </Link>
          <Link
            href="/guide/"
            className="surface rounded-full px-6 py-2.5 text-sm font-semibold hover:border-brand-300"
          >
            はじめての人へ
          </Link>
        </div>
      </section>

      <AiSummary
        definition="アーケード版マリオカートとは、ゲームセンター専用に開発された「マリオカート アーケードグランプリ」シリーズのことで、実物のハンドルとアクセルペダルを備えた大型筐体で遊ぶレースゲームです。家庭用マリオカートとは開発元も収録内容も異なります。"
        points={[
          `現在も一般店舗で稼働している可能性が高いのは『${activeGames[0]?.name}』（${activeGames[0]?.releaseYear}年稼働）`,
          "設置店舗の公式一覧は公開されておらず、稼働状況の確認は利用者報告か店舗への問い合わせが現実的",
          "1プレイの目安は100〜200円。アーケードゲームの料金は各店舗が自由に設定できる",
          "筐体を連結している店舗では複数人での同時対戦ができる（連結台数は店舗による）",
          "バナパスポートカードを使うと、プレイ成績やランクを保存して継続的に遊べる",
          `本サイトには現在${totalReportCount}件の利用者報告が登録されている（${coveredPrefectureCount}都道府県）`,
        ]}
        sourceNote="出典：作品の稼働年・仕様は公表情報、設置状況は本サイトへの利用者報告にもとづきます。"
        updatedAt={siteUpdatedAt}
      />

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="mb-4 text-xl font-bold">
          いまのデータ
        </h2>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">稼働報告のある店舗</dt>
            <dd className="mt-1 text-2xl font-bold">{installedStoreCount}店</dd>
          </div>
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">報告が届いている都道府県</dt>
            <dd className="mt-1 text-2xl font-bold">
              {coveredPrefectureCount}
              <span className="text-sm muted"> / {prefectures.length}</span>
            </dd>
          </div>
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">報告の総数</dt>
            <dd className="mt-1 text-2xl font-bold">{totalReportCount}件</dd>
          </div>
          <div className="surface rounded-2xl p-5">
            <dt className="text-xs muted">報告された1プレイ料金の中央値</dt>
            <dd className="mt-1 text-2xl font-bold">
              {price === null ? "—" : `${price}円`}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs muted">
          数値は利用者からの報告のみを集計したものです。報告が無い地域に筐体が無いことを意味しません。
        </p>
      </section>

      <section aria-labelledby="regions-heading">
        <JsonLd
          data={itemListJsonLd(
            "全国の設置状況",
            regions.map((region) => ({
              name: region.name,
              path: `/locations/regions/${region.slug}/`,
            })),
          )}
        />
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="regions-heading" className="text-xl font-bold">
            地方から設置状況を探す
          </h2>
          <Link href="/locations/" className="text-sm link-underline">
            全国一覧
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((region) => {
            const list = prefecturesInRegion(region.slug);
            const installed = list.reduce(
              (sum, p) => sum + prefectureSummary(p.slug).installed,
              0,
            );
            return (
              <Link
                key={region.slug}
                href={`/locations/regions/${region.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{region.name}</h3>
                <p className="mt-1 text-xs muted">
                  {list.length}都道府県／稼働報告 {installed}店
                </p>
                <p className="mt-2 text-sm leading-relaxed">{region.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="latest-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="latest-heading" className="text-xl font-bold">
            新着の稼働報告
          </h2>
          <Link href="/reports/" className="text-sm link-underline">
            すべて見る
          </Link>
        </div>
        <ReportList
          reports={latestReports}
          showPrefecture
          emptyMessage="まだ報告が集まっていません。あなたの1件目が、同じ地域のプレイヤーの空振りを減らします。"
        />
      </section>

      <section aria-labelledby="games-heading">
        <JsonLd
          data={itemListJsonLd(
            "アーケード版マリオカート シリーズ",
            games.map((game) => ({ name: game.name, path: `/games/${game.slug}/` })),
          )}
        />
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="games-heading" className="text-xl font-bold">
            アーケード版マリオカートの作品
          </h2>
          <Link href="/games/" className="text-sm link-underline">
            作品一覧
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {games.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}/`}
              className="surface rounded-2xl p-5 transition hover:border-brand-300"
            >
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h3 className="text-[15px] font-bold">{game.name}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    game.activeInArcades
                      ? "bg-brand-600 text-white"
                      : "surface muted"
                  }`}
                >
                  {game.activeInArcades ? "稼働店舗あり" : "現在は希少"}
                </span>
              </div>
              <p className="text-xs muted">{game.releaseYear}年稼働／{game.developer}</p>
              <p className="mt-2 text-sm leading-relaxed">{game.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="strategy-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="strategy-heading" className="text-xl font-bold">
            ハンドル筐体で速く走る
          </h2>
          <Link href="/techniques/" className="text-sm link-underline">
            テクニック一覧
          </Link>
        </div>
        <p className="mb-4 max-w-3xl text-sm leading-relaxed">
          アーケード版はボタンでドリフトを開始する家庭用とは操作の仕組みが違います。
          家庭用で速い人でも、最初はハンドルの切りすぎで失速しがちです。
          まずは以下の入門テクニックから確認してください。
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {techniques
            .filter((technique) => technique.level === "入門")
            .slice(0, 6)
            .map((technique) => (
              <Link
                key={technique.slug}
                href={`/techniques/${technique.slug}/`}
                className="surface rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{technique.name}</h3>
                <p className="mt-2 text-sm leading-relaxed">{technique.summary}</p>
              </Link>
            ))}
        </div>
      </section>

      <section aria-labelledby="courses-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="courses-heading" className="text-xl font-bold">
            コースタイプ別の攻略
          </h2>
          <Link href="/courses/" className="text-sm link-underline">
            すべて見る
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courseGuides.map((course) => (
            <li key={course.slug}>
              <Link
                href={`/courses/${course.slug}/`}
                className="surface block rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{course.name}</h3>
                <p className="mt-1 text-xs muted">
                  {course.theme}／難度 {"★".repeat(course.difficulty)}
                </p>
                <p className="mt-2 text-sm leading-relaxed">{course.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="chains-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 id="chains-heading" className="text-xl font-bold">
            チェーンから当たりをつける
          </h2>
          <Link href="/chains/" className="text-sm link-underline">
            チェーン一覧
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chains.map((chain) => (
            <li key={chain.slug}>
              <Link
                href={`/chains/${chain.slug}/`}
                className="surface block rounded-2xl p-5 transition hover:border-brand-300"
              >
                <h3 className="text-[15px] font-bold">{chain.name}</h3>
                <p className="mt-2 text-sm leading-relaxed">{chain.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FaqBlock faq={siteFaq} title="ゲームセンターのマリオカートについてよくある質問" />

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">情報の正確性について</h2>
        <p className="mt-3 text-sm leading-relaxed">
          本サイトの設置状況は、利用者が訪問時点で確認した内容の共有です。
          店舗は筐体の入れ替えを随時行うため、掲載内容が現在の稼働を保証するものではありません。
          確実に確認したい場合は、店舗へ直接お問い合わせください。
          誤りを見つけた場合は
          <Link href="/report/" className="link-underline">
            報告フォーム
          </Link>
          からお知らせいただければ、確認のうえ修正します。
        </p>
      </section>
    </div>
  );
}

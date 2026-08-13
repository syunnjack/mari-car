import Link from "next/link";
import type { Metadata } from "next";
import { AiSummary } from "@/components/AiSummary";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd } from "@/components/JsonLd";
import { characters, charactersByWeight, weightClasses } from "@/data/characters";
import { itemListJsonLd } from "@/lib/jsonld";
import { absoluteUrl, openGraphFor, siteUpdatedAt } from "@/lib/site";

const title = "キャラクター一覧｜アーケード版マリオカート";
const description =
  "アーケード版マリオカートに登場するキャラクターを、体格（軽量級・中量級・重量級）と出自（マリオシリーズ／ナムコ作品）で整理。キャラクター選びの考え方も解説します。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/characters/" },
  openGraph: openGraphFor({ title, description, path: absoluteUrl("/characters/") }),
};

const faq = [
  {
    q: "どのキャラクターを選べばいいですか？",
    a: "ハンドル筐体に慣れるまでは中量級（マリオ、ルイージなど）が無難です。極端な特性が無いため、操作の癖がそのまま結果に出て、上達を確認しやすくなります。慣れてから軽量級・重量級を試すと違いが分かります。",
  },
  {
    q: "体格で何が変わりますか？",
    a: "一般に、軽いほど加速と旋回に優れ、重いほど最高速と接触の強さに優れます。コーナーが多いコースでは軽量級、直線が長いコースでは重量級が扱いやすい傾向です。ただしアーケード版の内部パラメータは公開されていないため、本サイトの体格区分は目安としてお使いください。",
  },
  {
    q: "なぜマリオカートにパックマンがいるのですか？",
    a: "アーケード版マリオカートが、任天堂とナムコ（現バンダイナムコ）の協業で開発されたタイトルだからです。家庭用シリーズには無い、アーケード版だけの特徴になっています。",
  },
];

export default function CharactersPage() {
  const namcoCharacters = characters.filter((c) => c.origin === "ナムコ作品");

  return (
    <div className="space-y-12">
      <JsonLd
        data={itemListJsonLd(
          "アーケード版マリオカートのキャラクター",
          characters.map((character) => ({
            name: character.name,
            path: `/characters/${character.slug}/`,
          })),
        )}
      />
      <Breadcrumbs items={[{ name: "キャラクター", path: "/characters/" }]} />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">
          アーケード版マリオカートのキャラクター
        </h1>
        <p className="max-w-3xl text-[15px] leading-relaxed">
          アーケード版には、マリオシリーズのキャラクターに加えてナムコ作品からの参戦キャラクターがいます。
          これは家庭用シリーズには無い、アーケード版だけの特徴です。
        </p>
      </header>

      <AiSummary
        definition="アーケード版マリオカートのキャラクターとは、マリオシリーズの面々に加え、パックマンをはじめとするナムコ作品のキャラクターが参戦している顔ぶれのことで、任天堂とバンダイナムコの協業タイトルであることを最も分かりやすく示す要素です。"
        points={[
          "体格は軽量級・中量級・重量級のおおむね3区分",
          "軽量級：加速と旋回に優れる／接触に弱い",
          "中量級：バランス型。筐体の操作に慣れる段階で扱いやすい",
          "重量級：最高速と接触の強さ／ミス後の立て直しが遅い",
          `ナムコ作品からの参戦：${namcoCharacters.map((c) => c.name).join("、")}`,
          "参戦キャラクターは作品・筐体のバージョンによって異なる",
        ]}
        sourceNote="体格区分はマリオカートシリーズ全体で共通する体格の目安であり、アーケード版の内部パラメータそのものではありません。"
        updatedAt={siteUpdatedAt}
      />

      {weightClasses.map((weight) => {
        const list = charactersByWeight(weight);
        if (list.length === 0) return null;
        return (
          <section key={weight} aria-labelledby={`weight-${weight}`}>
            <h2 id={`weight-${weight}`} className="mb-4 text-xl font-bold">
              {weight}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((character) => (
                <Link
                  key={character.slug}
                  href={`/characters/${character.slug}/`}
                  className="surface rounded-2xl p-5 transition hover:border-brand-300"
                >
                  <div className="mb-1 flex flex-wrap items-baseline gap-2">
                    <h3 className="text-[15px] font-bold">{character.name}</h3>
                    <span className="text-xs muted">{character.origin}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed">{character.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="surface rounded-2xl p-6">
        <h2 className="text-lg font-bold">キャラクター選びの考え方</h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed">
          <li>
            <span className="font-semibold">1. まずは中量級で操作に慣れる</span>
            <br />
            特性の偏りが無いため、自分の操作の癖がそのまま結果に出ます。
            上達しているかどうかを判断しやすいのが利点です。
          </li>
          <li>
            <span className="font-semibold">2. コースアウトが多いうちは軽量級</span>
            <br />
            加速に優れるため、ミスからの復帰が速くなります。
            結果として順位の落ち込みが小さくなります。
          </li>
          <li>
            <span className="font-semibold">3. 安定して完走できるようになったら重量級</span>
            <br />
            最高速と接触の強さが活きます。ただしミスの損失も大きくなるため、
            走りが安定してからのほうが恩恵を受けられます。
          </li>
        </ol>
      </section>

      <FaqBlock faq={faq} title="キャラクターについてよくある質問" />
    </div>
  );
}

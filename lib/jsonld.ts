import type {
  ArcadeGame,
  Character,
  CourseGuide,
  Faq,
  GlossaryTerm,
  Prefecture,
  Technique,
} from "@/data/types";
import { absoluteUrl, siteConfig, siteUpdatedAt } from "./site";
import { latestReportsIn, prefectureSummary } from "./reports";

type Json = Record<string, unknown>;

export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.nameEn,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: "ja",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/search/")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faq: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; path: string }[],
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

/**
 * アーケード作品ページ。
 * ゲームソフトそのものは VideoGame として記述する。
 * 評価（AggregateRating）は実体のある集計が無いので出さない。
 */
export function gameJsonLd(game: ArcadeGame): Json {
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.name,
    alternateName: game.shortName,
    description: game.summary,
    inLanguage: "ja",
    url: absoluteUrl(`/games/${game.slug}/`),
    gamePlatform: "アーケード（業務用筐体）",
    playMode: game.maxPlayers > 1 ? "MultiPlayer" : "SinglePlayer",
    numberOfPlayers: {
      "@type": "QuantitativeValue",
      minValue: 1,
      maxValue: game.maxPlayers,
    },
    author: { "@type": "Organization", name: game.developer },
    publisher: { "@type": "Organization", name: game.publisher },
    datePublished: `${game.releaseYear}`,
    genre: ["レースゲーム", "アーケードゲーム"],
  };
}

/**
 * 都道府県の設置状況ページ。
 * 実在店舗の情報を断定しないため Place ではなく、
 * 「地域の設置状況をまとめたデータセット」として記述する。
 */
export function prefectureJsonLd(prefecture: Prefecture): Json {
  const summary = prefectureSummary(prefecture.slug);
  const stores = latestReportsIn(prefecture.slug);

  const base: Json = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: `${prefecture.name}のアーケード版マリオカート設置状況`,
    description: `${prefecture.name}でアーケード版マリオカート（マリオカート アーケードグランプリ）が設置・稼働しているゲームセンターの、利用者報告にもとづく状況まとめ。`,
    url: absoluteUrl(`/locations/${prefecture.slug}/`),
    inLanguage: "ja",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: { "@type": "Organization", name: siteConfig.name },
    spatialCoverage: {
      "@type": "Place",
      name: prefecture.name,
      address: {
        "@type": "PostalAddress",
        addressRegion: prefecture.name,
        addressCountry: "JP",
      },
    },
    variableMeasured: [
      { "@type": "PropertyValue", name: "稼働報告のある店舗数", value: summary.installed },
      { "@type": "PropertyValue", name: "撤去報告のある店舗数", value: summary.removed },
      { "@type": "PropertyValue", name: "報告総数", value: summary.total },
    ],
    dateModified: summary.latestPostedAt ?? siteUpdatedAt,
  };

  if (stores.length > 0) {
    base.hasPart = stores.slice(0, 20).map((report) => ({
      "@type": "Place",
      name: report.storeName,
      address: {
        "@type": "PostalAddress",
        addressRegion: prefecture.name,
        addressLocality: report.city,
        addressCountry: "JP",
      },
    }));
  }

  return base;
}

/** テクニック解説は HowTo として記述する（手順があるため） */
export function techniqueJsonLd(technique: Technique): Json {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${technique.name}のやり方`,
    description: technique.summary,
    inLanguage: "ja",
    url: absoluteUrl(`/techniques/${technique.slug}/`),
    step: technique.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `手順${index + 1}`,
      text: step,
    })),
  };
}

export function courseGuideJsonLd(course: CourseGuide): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${course.name}の攻略｜アーケード版マリオカート`,
    description: course.summary,
    inLanguage: "ja",
    mainEntityOfPage: absoluteUrl(`/courses/${course.slug}/`),
    author: { "@type": "Organization", name: siteConfig.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    dateModified: siteUpdatedAt,
    keywords: ["マリオカート", "アーケード", "攻略", course.name, course.theme].join(", "),
  };
}

export function characterJsonLd(character: Character): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${character.name}｜アーケード版マリオカートのキャラクター`,
    description: character.summary,
    inLanguage: "ja",
    mainEntityOfPage: absoluteUrl(`/characters/${character.slug}/`),
    author: { "@type": "Organization", name: siteConfig.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    about: {
      "@type": "Thing",
      name: character.name,
      alternateName: character.reading,
      description: character.summary,
    },
  };
}

/** 用語集は DefinedTermSet として記述する（AIが定義を引きやすい） */
export function glossaryJsonLd(terms: GlossaryTerm[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: `${siteConfig.name} 用語集`,
    url: absoluteUrl("/glossary/"),
    inLanguage: "ja",
    hasDefinedTerm: terms.map((term) => ({
      "@type": "DefinedTerm",
      name: term.term,
      description: term.definition,
      inDefinedTermSet: absoluteUrl("/glossary/"),
    })),
  };
}

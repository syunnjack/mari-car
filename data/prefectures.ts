import type { Prefecture, Region } from "./types";

export const regions: Region[] = [
  {
    slug: "hokkaido",
    name: "北海道",
    reading: "ほっかいどう",
    description:
      "札幌圏に大型アミューズメント施設が集中し、地方都市ではショッピングモール併設店が中心になる地域です。",
  },
  {
    slug: "tohoku",
    name: "東北",
    reading: "とうほく",
    description:
      "仙台をはじめとする県庁所在地の駅前店と、幹線道路沿いのロードサイド店に分かれる地域です。",
  },
  {
    slug: "kanto",
    name: "関東",
    reading: "かんとう",
    description:
      "秋葉原・池袋・新宿などの繁華街に専門店が密集し、郊外は大型複合施設が中心の、国内で最も店舗数が多い地域です。",
  },
  {
    slug: "chubu",
    name: "中部",
    reading: "ちゅうぶ",
    description:
      "名古屋圏を中心に大型店が多く、北陸・甲信越はロードサイド型の複合アミューズメント施設が主力の地域です。",
  },
  {
    slug: "kinki",
    name: "近畿",
    reading: "きんき",
    description:
      "大阪・日本橋や梅田、京都、神戸の繁華街に有力店が集まり、レトロ筐体を残す店舗も比較的多い地域です。",
  },
  {
    slug: "chugoku",
    name: "中国",
    reading: "ちゅうごく",
    description:
      "広島・岡山の都市部に大型店が集中し、山陰はモール併設店が地域の受け皿になっている地域です。",
  },
  {
    slug: "shikoku",
    name: "四国",
    reading: "しこく",
    description:
      "高松・松山を中心に店舗が点在し、県をまたいでの遠征プレイが珍しくない地域です。",
  },
  {
    slug: "kyushu-okinawa",
    name: "九州・沖縄",
    reading: "きゅうしゅう・おきなわ",
    description:
      "福岡・天神や中洲周辺に大型店が集まり、沖縄は米軍基地周辺を含む独自のアミューズメント文化がある地域です。",
  },
];

export const prefectures: Prefecture[] = [
  { code: 1, slug: "hokkaido", name: "北海道", reading: "ほっかいどう", region: "hokkaido", capital: "札幌市", note: "札幌駅周辺・すすきの・大型ショッピングモール併設店が主な設置候補です。" },
  { code: 2, slug: "aomori", name: "青森県", reading: "あおもりけん", region: "tohoku", capital: "青森市", note: "青森市・八戸市・弘前市のロードサイド型複合施設が中心です。" },
  { code: 3, slug: "iwate", name: "岩手県", reading: "いわてけん", region: "tohoku", capital: "盛岡市", note: "盛岡市周辺の大型店と、県内主要都市のモール併設店が候補です。" },
  { code: 4, slug: "miyagi", name: "宮城県", reading: "みやぎけん", region: "tohoku", capital: "仙台市", note: "仙台駅周辺の繁華街店と郊外の大型店に二極化しています。" },
  { code: 5, slug: "akita", name: "秋田県", reading: "あきたけん", region: "tohoku", capital: "秋田市", note: "秋田市中心部と幹線道路沿いのロードサイド店が中心です。" },
  { code: 6, slug: "yamagata", name: "山形県", reading: "やまがたけん", region: "tohoku", capital: "山形市", note: "山形市・鶴岡市・酒田市のモール併設店が主な候補です。" },
  { code: 7, slug: "fukushima", name: "福島県", reading: "ふくしまけん", region: "tohoku", capital: "福島市", note: "郡山市・いわき市を含め、県内3方面に店舗が分散しています。" },
  { code: 8, slug: "ibaraki", name: "茨城県", reading: "いばらきけん", region: "kanto", capital: "水戸市", note: "水戸・つくば・県南の大型ロードサイド店が中心です。" },
  { code: 9, slug: "tochigi", name: "栃木県", reading: "とちぎけん", region: "kanto", capital: "宇都宮市", note: "宇都宮市周辺に大型店が集まり、車移動が前提の地域です。" },
  { code: 10, slug: "gunma", name: "群馬県", reading: "ぐんまけん", region: "kanto", capital: "前橋市", note: "高崎・前橋・太田のロードサイド型大型店が主力です。" },
  { code: 11, slug: "saitama", name: "埼玉県", reading: "さいたまけん", region: "kanto", capital: "さいたま市", note: "大宮・川口・所沢など、駅前店と大型モール併設店の両方が豊富です。" },
  { code: 12, slug: "chiba", name: "千葉県", reading: "ちばけん", region: "kanto", capital: "千葉市", note: "千葉・船橋・柏の駅前と、湾岸エリアの大型施設が候補です。" },
  { code: 13, slug: "tokyo", name: "東京都", reading: "とうきょうと", region: "kanto", capital: "新宿区", note: "秋葉原・池袋・新宿・渋谷に専門店が密集し、国内で最も設置候補が多い都道府県です。" },
  { code: 14, slug: "kanagawa", name: "神奈川県", reading: "かながわけん", region: "kanto", capital: "横浜市", note: "横浜・川崎の駅前大型店に加え、相模原・湘南エリアにも店舗があります。" },
  { code: 15, slug: "niigata", name: "新潟県", reading: "にいがたけん", region: "chubu", capital: "新潟市", note: "新潟市中心部と長岡市のロードサイド店が主な候補です。" },
  { code: 16, slug: "toyama", name: "富山県", reading: "とやまけん", region: "chubu", capital: "富山市", note: "富山市・高岡市の大型複合施設が中心です。" },
  { code: 17, slug: "ishikawa", name: "石川県", reading: "いしかわけん", region: "chubu", capital: "金沢市", note: "金沢市周辺に店舗が集まり、北陸エリアの拠点になっています。" },
  { code: 18, slug: "fukui", name: "福井県", reading: "ふくいけん", region: "chubu", capital: "福井市", note: "福井市・敦賀市のロードサイド店が主な候補です。" },
  { code: 19, slug: "yamanashi", name: "山梨県", reading: "やまなしけん", region: "chubu", capital: "甲府市", note: "甲府盆地の大型ロードサイド店に集約されています。" },
  { code: 20, slug: "nagano", name: "長野県", reading: "ながのけん", region: "chubu", capital: "長野市", note: "長野市・松本市・上田市に分散し、県内移動距離が長い地域です。" },
  { code: 21, slug: "gifu", name: "岐阜県", reading: "ぎふけん", region: "chubu", capital: "岐阜市", note: "岐阜市・各務原市の大型店と、名古屋圏への遠征が現実的な地域です。" },
  { code: 22, slug: "shizuoka", name: "静岡県", reading: "しずおかけん", region: "chubu", capital: "静岡市", note: "静岡・浜松・沼津の3拠点に店舗が分かれています。" },
  { code: 23, slug: "aichi", name: "愛知県", reading: "あいちけん", region: "chubu", capital: "名古屋市", note: "名古屋・栄・大須に有力店が集まり、中部の設置状況の中心地です。" },
  { code: 24, slug: "mie", name: "三重県", reading: "みえけん", region: "kinki", capital: "津市", note: "四日市・津・鈴鹿のロードサイド型大型店が主力です。" },
  { code: 25, slug: "shiga", name: "滋賀県", reading: "しがけん", region: "kinki", capital: "大津市", note: "草津・守山周辺のモール併設店が中心です。" },
  { code: 26, slug: "kyoto", name: "京都府", reading: "きょうとふ", region: "kinki", capital: "京都市", note: "京都駅・河原町周辺と、伏見・山科の郊外店が候補です。" },
  { code: 27, slug: "osaka", name: "大阪府", reading: "おおさかふ", region: "kinki", capital: "大阪市", note: "日本橋・梅田・難波に専門店が集まり、関西の設置状況の中心地です。" },
  { code: 28, slug: "hyogo", name: "兵庫県", reading: "ひょうごけん", region: "kinki", capital: "神戸市", note: "三宮・姫路・尼崎に店舗が分散しています。" },
  { code: 29, slug: "nara", name: "奈良県", reading: "ならけん", region: "kinki", capital: "奈良市", note: "奈良市・橿原市のモール併設店が中心で、大阪への遠征も一般的です。" },
  { code: 30, slug: "wakayama", name: "和歌山県", reading: "わかやまけん", region: "kinki", capital: "和歌山市", note: "和歌山市周辺のロードサイド店に集約されています。" },
  { code: 31, slug: "tottori", name: "鳥取県", reading: "とっとりけん", region: "chugoku", capital: "鳥取市", note: "鳥取市・米子市の大型店が主な候補です。" },
  { code: 32, slug: "shimane", name: "島根県", reading: "しまねけん", region: "chugoku", capital: "松江市", note: "松江市・出雲市のモール併設店が中心です。" },
  { code: 33, slug: "okayama", name: "岡山県", reading: "おかやまけん", region: "chugoku", capital: "岡山市", note: "岡山駅周辺と倉敷市に店舗が集まっています。" },
  { code: 34, slug: "hiroshima", name: "広島県", reading: "ひろしまけん", region: "chugoku", capital: "広島市", note: "広島市中心部・八丁堀周辺が中国地方の拠点エリアです。" },
  { code: 35, slug: "yamaguchi", name: "山口県", reading: "やまぐちけん", region: "chugoku", capital: "山口市", note: "下関・周南・宇部に分散し、福岡への遠征も選択肢になります。" },
  { code: 36, slug: "tokushima", name: "徳島県", reading: "とくしまけん", region: "shikoku", capital: "徳島市", note: "徳島市周辺の大型店が主な候補です。" },
  { code: 37, slug: "kagawa", name: "香川県", reading: "かがわけん", region: "shikoku", capital: "高松市", note: "高松市周辺に集中し、四国の中では設置候補が多い県です。" },
  { code: 38, slug: "ehime", name: "愛媛県", reading: "えひめけん", region: "shikoku", capital: "松山市", note: "松山市中心部と郊外の複合施設が候補です。" },
  { code: 39, slug: "kochi", name: "高知県", reading: "こうちけん", region: "shikoku", capital: "高知市", note: "高知市周辺に店舗が集約されています。" },
  { code: 40, slug: "fukuoka", name: "福岡県", reading: "ふくおかけん", region: "kyushu-okinawa", capital: "福岡市", note: "天神・博多・小倉に有力店が集まり、九州の設置状況の中心地です。" },
  { code: 41, slug: "saga", name: "佐賀県", reading: "さがけん", region: "kyushu-okinawa", capital: "佐賀市", note: "佐賀市・鳥栖市のロードサイド店が中心です。" },
  { code: 42, slug: "nagasaki", name: "長崎県", reading: "ながさきけん", region: "kyushu-okinawa", capital: "長崎市", note: "長崎市・佐世保市に店舗が分かれています。" },
  { code: 43, slug: "kumamoto", name: "熊本県", reading: "くまもとけん", region: "kyushu-okinawa", capital: "熊本市", note: "熊本市中心部と郊外の大型店が候補です。" },
  { code: 44, slug: "oita", name: "大分県", reading: "おおいたけん", region: "kyushu-okinawa", capital: "大分市", note: "大分市・別府市のロードサイド店が主力です。" },
  { code: 45, slug: "miyazaki", name: "宮崎県", reading: "みやざきけん", region: "kyushu-okinawa", capital: "宮崎市", note: "宮崎市・都城市の大型店が主な候補です。" },
  { code: 46, slug: "kagoshima", name: "鹿児島県", reading: "かごしまけん", region: "kyushu-okinawa", capital: "鹿児島市", note: "鹿児島市中心部と郊外の複合施設が候補です。" },
  { code: 47, slug: "okinawa", name: "沖縄県", reading: "おきなわけん", region: "kyushu-okinawa", capital: "那覇市", note: "那覇市・沖縄市を中心に、独自のアミューズメント文化が根づく地域です。" },
];

// ルートパラメータ（string）からそのまま引けるよう、キーは string で持つ
export const prefectureBySlug = new Map<string, Prefecture>(
  prefectures.map((p) => [p.slug, p]),
);
export const regionBySlug = new Map<string, Region>(regions.map((r) => [r.slug, r]));

export function prefecturesInRegion(region: string): Prefecture[] {
  return prefectures.filter((p) => p.region === region);
}

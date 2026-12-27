// /cards の検索・絞り込み・並び替えで使うURLパラメータ名の一覧。
// next.config.tsは、この一覧のどれかが付いたリクエストだけを検索用の動的ページへ振り分ける
// (付いていなければ静的ページを返す)。ここに無いキーは型エラーになるので、
// 絞り込み条件を増やす時は必ずここに追加する。
export const CARD_SEARCH_KEYS = [
  "q",
  "type",
  "rarity",
  "category",
  "stage",
  "series",
  "pack",
  "acquisition",
  "hpMin",
  "hpMax",
  "damageMin",
  "damageMax",
  "ability",
  "cardFlag",
  "retreatCost",
  "sort",
  "dir",
  "page",
] as const;

export type CardSearchParams = Partial<
  Record<(typeof CARD_SEARCH_KEYS)[number], string | string[]>
>;

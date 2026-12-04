import type { Metadata } from "next";
import { getDict, type Dict } from "./dict";
import { resolveLocale } from "./i18n";

export function makeMetadata(key: keyof Dict["meta"]) {
  return async ({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> => {
    const locale = await resolveLocale(params);
    const m = getDict(locale).meta[key];
    return { title: m.title, description: m.description };
  };
}

import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("./dictionaries/es").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
  pt: () => import("./dictionaries/pt").then((m) => m.default),
};

export const getDictionaryFor = (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();

/** Solo en Server Components: el locale se lee del segmento raíz [lang]. */
export const getLocale = async (): Promise<Locale> => {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
};

export const getDictionary = async (): Promise<Dictionary> =>
  getDictionaryFor(await getLocale());

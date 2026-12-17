export const locales = ["es", "en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export const hasLocale = (value: string | undefined): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/** Valor del atributo lang y del hreflang. */
export const htmlLang: Record<Locale, string> = {
  es: "es-CL",
  en: "en",
  pt: "pt-BR",
};

export const ogLocale: Record<Locale, string> = {
  es: "es_CL",
  en: "en_US",
  pt: "pt_BR",
};

export const localeCookie = "NEXT_LOCALE";

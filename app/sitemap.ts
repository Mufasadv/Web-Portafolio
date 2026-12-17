import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';
import { htmlLang, locales } from '@/lib/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [htmlLang[locale], `${siteConfig.url}/${locale}`])
  );

  return locales.map((locale) => ({
    url: `${siteConfig.url}/${locale}`,
    lastModified: '2026-12-17',
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }));
}

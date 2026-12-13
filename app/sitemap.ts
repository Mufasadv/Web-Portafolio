import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: '2026-12-13',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}

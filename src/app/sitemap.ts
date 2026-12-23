import type { MetadataRoute } from 'next';
import { guides } from '@/lib/guides';
import { origin } from '@/lib/site';

const updated = new Date('2026-12-23');

const pages = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/stations', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/from', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/tours', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/plan', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/compare', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/photo-credits', changeFrequency: 'yearly', priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const guidePages = guides.map(({ path }) => ({
    path,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...pages, ...guidePages].map(({ path, changeFrequency, priority }) => ({
    url: new URL(path, origin).href,
    lastModified: updated,
    changeFrequency,
    priority,
  }));
}

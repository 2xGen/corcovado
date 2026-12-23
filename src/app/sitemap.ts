import type { MetadataRoute } from 'next';
import { guides } from '@/lib/guides';
import { origin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/plan', '/tours', '/compare', '/stations', '/from', '/about', '/privacy', '/photo-credits', ...guides.map(({ path }) => path)];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}

import type {MetadataRoute} from 'next';

const SITE_URL = process.env.SITE_URL || 'https://alisherov.com';

// /for/<program> pages are private links and stay out of the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: 'weekly', priority});
  return [page('/', 1), page('/uz', 0.9), page('/press', 0.7), page('/resume', 0.7)];
}

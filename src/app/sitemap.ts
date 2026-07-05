import { MetadataRoute } from 'next';
import { HUBS } from '../data/hubs';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://konnectdrive.com';

  const staticRoutes = [
    '',
    '/about',
    '/community',
    '/careers',
    '/contact',
    '/community/ambassador/apply',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const dynamicHubRoutes = HUBS.map((hub) => ({
    url: `${baseUrl}/community/hub/${hub.id}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...dynamicHubRoutes];
}

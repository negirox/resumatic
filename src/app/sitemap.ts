import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-posts';

const BASE_URL = 'https://www.resumatic.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${BASE_URL}/build`, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/blog`, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${BASE_URL}/faq`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/about`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/contact`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/privacy`, priority: 0.4, changeFrequency: 'yearly' },
    { url: `${BASE_URL}/terms`, priority: 0.4, changeFrequency: 'yearly' },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    priority: 0.7,
    changeFrequency: 'monthly',
  }));

  return [...staticRoutes, ...blogRoutes];
}

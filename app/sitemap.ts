import type { MetadataRoute } from 'next';

const BASE = 'https://www.reino360.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{ path: string; priority: number; freq: 'daily' | 'weekly' | 'monthly' }> = [
    { path: '/', priority: 1.0, freq: 'daily' },
    { path: '/igrejas', priority: 0.9, freq: 'daily' },
    { path: '/produtos', priority: 0.9, freq: 'daily' },
    { path: '/noticias', priority: 0.8, freq: 'daily' },
    { path: '/tv', priority: 0.8, freq: 'daily' },
    { path: '/radio', priority: 0.7, freq: 'weekly' },
    { path: '/podcast', priority: 0.7, freq: 'weekly' },
    { path: '/estudos', priority: 0.8, freq: 'weekly' },
    { path: '/artigos', priority: 0.7, freq: 'weekly' },
    { path: '/cursos', priority: 0.6, freq: 'weekly' },
    { path: '/eventos', priority: 0.7, freq: 'daily' },
    { path: '/oracao', priority: 0.7, freq: 'monthly' },
    { path: '/aconselhamento', priority: 0.7, freq: 'monthly' },
    { path: '/livro', priority: 0.8, freq: 'monthly' },
    { path: '/anuncios', priority: 0.5, freq: 'monthly' },
    { path: '/cadastrar-igreja', priority: 0.8, freq: 'monthly' },
    { path: '/entrar', priority: 0.4, freq: 'monthly' },
    { path: '/termos', priority: 0.3, freq: 'monthly' },
    { path: '/privacidade', priority: 0.3, freq: 'monthly' },
  ];
  return routes.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}

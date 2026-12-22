import type { MetadataRoute } from 'next';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://www.viesstudios.com.br';

// Lista as subpastas de uma rota que têm page.tsx (cases do portfólio, artigos do blog).
// Assim, cada projeto ou artigo novo entra no sitemap sem precisar editar este arquivo.
function childRoutes(segment: string): string[] {
  const dir = path.join(process.cwd(), 'src', 'app', segment);
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'page.tsx')))
    .map((d) => `/${segment}/${d.name}`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const main: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/portfolio`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/o-que-fazemos`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/quem-somos`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/fale-conosco`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/termos`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/privacidade`, changeFrequency: 'yearly', priority: 0.2 },
  ].map((r) => ({ ...r, lastModified: now }) as MetadataRoute.Sitemap[number]);

  const cases = childRoutes('portfolio').map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const articles = childRoutes('blog').map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...main, ...cases, ...articles];
}

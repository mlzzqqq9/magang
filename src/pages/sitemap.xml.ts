import type { APIRoute } from 'astro';
import { programs } from '../content';
import { articles, portal, projects } from '../portal';

const PER_PAGE = 9;

export const GET: APIRoute = ({ site }) => {
  const totalPages = Math.ceil(articles.length / PER_PAGE);
  const blogPages = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => `/blog/page/${i + 2}/`);

  const routes = [
    '/',
    '/tempat-pkl-malang/',
    '/tempat-magang-malang/',
    '/panduan-peserta-luar-kota/',
    '/daftar/',
    ...Object.values(portal).map(({ path }) => path),
    ...blogPages,
    ...programs.map(({ slug }) => '/program/' + slug + '/'),
    ...projects.map(({ slug }) => '/portofolio/' + slug + '/'),
    ...articles.map(({ slug }) => '/blog/' + slug + '/'),
  ];
  const urls = routes.map((path) => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('');
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};

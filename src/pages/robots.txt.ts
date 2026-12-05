import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://magang.web.id');
  const sitemapUrl = new URL('/sitemap.xml', base).href;
  const llmsUrl = new URL('/llms.txt', base).href;
  const body = [
    '# magang.web.id — Terbuka untuk Search Engine & AI Crawlers',
    '# Panduan ringkas untuk AI/LLM: ' + llmsUrl,
    '',
    'User-agent: *',
    'Allow: /',
    '',
    '# AI Search & LLM Crawlers (Explicitly Allowed)',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Claude-Web',
    'Allow: /',
    '',
    'User-agent: anthropic-ai',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    'User-agent: Meta-ExternalAgent',
    'Allow: /',
    '',
    'User-agent: cohere-ai',
    'Allow: /',
    '',
    'Sitemap: ' + sitemapUrl,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

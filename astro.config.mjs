import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://magang.web.id',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
});

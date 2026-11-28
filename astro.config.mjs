// @ts-check
import { defineConfig } from 'astro/config';

/*
 * GITHUB PAGES — nothing to edit.
 * When the site is built on GitHub, the workflow (.github/workflows/deploy.yml)
 * passes in the correct address and sub-folder automatically, whatever you
 * named your repository.
 *
 * Only if you later use a custom domain (e.g. imrankhan.design), you can
 * replace the fallback values below.
 */
export default defineConfig({
  site: process.env.SITE_URL || 'https://your-username.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});

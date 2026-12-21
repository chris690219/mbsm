// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.BASE_PATH ?? '/';

/** Dodaje prefiks `base` do linków wewnętrznych w treściach Markdown (np. /dokumenty/…). */
function rehypeBaseLinks() {
  const prefix = base.replace(/\/$/, '');
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = node.properties?.href;
      if (prefix && typeof href === 'string' && href.startsWith('/') && !href.startsWith('//') && !href.startsWith(prefix + '/')) {
        node.properties.href = prefix + href;
      }
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}

// SITE_URL i BASE_PATH ustawia workflow wersji testowej (GitHub Pages).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://mbsm.org.pl',
  base,
  markdown: { rehypePlugins: [rehypeBaseLinks] },
  trailingSlash: 'always',
  i18n: {
    locales: ['pl', 'en'],
    defaultLocale: 'pl',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pl', locales: { pl: 'pl-PL', en: 'en-GB' } },
    }),
  ],
});

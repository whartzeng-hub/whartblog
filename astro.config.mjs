import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://whartzeng-hub.github.io',
  base: '/whartblog/',
  trailingSlash: 'always',
  integrations: [mdx()],
});
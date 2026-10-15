// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://microsoft.github.io',
  base: '/agent-experience',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});

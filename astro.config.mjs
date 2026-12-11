import { defineConfig } from 'astro/config';

// En GitHub Pages el sitio vive en /gio-cv; en local y con dominio propio, en la raíz.
export default defineConfig({
  site: process.env.SITE,
  base: process.env.BASE_PATH || '/',
});

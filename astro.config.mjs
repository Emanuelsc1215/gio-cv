import { readdir, readFile, rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

// Quita del sitio publicado los PNG originales y el juego de imágenes que no se está usando.
const limpiar = {
  name: 'limpiar-imagenes',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const html = await readFile(new URL('index.html', dir), 'utf8');
      const carpeta = new URL('_astro/', dir);
      for (const f of await readdir(carpeta)) {
        if (/\.(png|jpe?g)$/.test(f) && !html.includes(f)) await rm(new URL(f, carpeta));
      }
    },
  },
};

// En GitHub Pages el sitio vive en /gio-cv; en local y con dominio propio, en la raíz.
export default defineConfig({
  // Dirección pública: WhatsApp y las redes la necesitan completa para mostrar la imagen.
  site: process.env.SITE || 'https://gio-cv.vercel.app',
  base: process.env.BASE_PATH || '/',
  integrations: [limpiar],
});

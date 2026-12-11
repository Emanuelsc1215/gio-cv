import { defineConfig } from 'astro/config';

// En GitHub Pages el sitio vive en /gio-cv; en local y con dominio propio, en la raíz.
export default defineConfig({
  // Dirección pública: WhatsApp y las redes la necesitan completa para mostrar la imagen.
  site: process.env.SITE || 'https://gio-cv.vercel.app',
  base: process.env.BASE_PATH || '/',
});

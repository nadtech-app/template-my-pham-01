import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';

const PAGES = ['san-pham', 'chi-tiet', 'gioi-thieu', 'lien-he'];

// One shell (index.html) serves every page; React picks the page from the URL.
const pageShells = {
  name: 'page-shells',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (PAGES.some((p) => req.url.startsWith(`/${p}.html`))) req.url = '/index.html' + req.url.slice(req.url.indexOf('.html') + 5);
      next();
    });
  },
  closeBundle() { PAGES.forEach((p) => copyFileSync('dist/index.html', `dist/${p}.html`)); },
};

export default defineConfig({ base: './', plugins: [react(), pageShells] });

import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MPA_ROUTES = new Set(['/technology', '/products', '/esg', '/investors']);

function mpaTrailingSlashPlugin(): Plugin {
  const redirect = (
    req: { url?: string },
    res: { writeHead: (code: number, headers: Record<string, string>) => void; end: () => void },
    next: () => void
  ) => {
    const rawUrl = req.url || '';
    const [pathname, search] = rawUrl.split('?');
    if (MPA_ROUTES.has(pathname)) {
      res.writeHead(301, { Location: `${pathname}/${search ? `?${search}` : ''}` });
      res.end();
      return;
    }
    next();
  };

  return {
    name: 'oryxsaf-mpa-trailing-slash',
    configureServer(server) {
      server.middlewares.use(redirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect);
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  appType: 'mpa',
  plugins: [mpaTrailingSlashPlugin(), react(), tailwindcss()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        technology: resolve(__dirname, 'technology/index.html'),
        products: resolve(__dirname, 'products/index.html'),
        esg: resolve(__dirname, 'esg/index.html'),
        investors: resolve(__dirname, 'investors/index.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});

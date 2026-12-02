import { defineConfig } from 'vite';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PAGE_MODULE = '/src/render/page.js';
const RENDER_SOURCES = /[\\/]src[\\/](content|render)[\\/]/;

// Gera o HTML das seções a partir de src/content + src/render, sem framework:
// - dev: carrega o módulo pelo grafo do Vite (invalida ao salvar) e recarrega a página;
// - build: importa o módulo no Node e grava o HTML estático em dist/index.html.
function renderPortfolio() {
  let server;
  const load = () =>
    server
      ? server.ssrLoadModule(PAGE_MODULE)
      : import(pathToFileURL(fileURLToPath(new URL(`.${PAGE_MODULE}`, import.meta.url))).href);

  return {
    name: 'portfolio-render',
    configureServer(devServer) {
      server = devServer;
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const page = await load();
        return html
          .replace('<!--app-body-->', () => page.renderBody())
          .replace('<!--app-jsonld-->', () => page.renderJsonLd());
      },
    },
    handleHotUpdate({ file, server: devServer }) {
      if (!RENDER_SOURCES.test(file)) return undefined;
      devServer.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}

export default defineConfig({
  plugins: [renderPortfolio()],
  build: { target: 'es2020' },
});

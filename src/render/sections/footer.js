import { html, external } from '../html.js';
import { profile, links } from '../../content/profile.js';

export const footer = () => html`
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p>© ${new Date().getFullYear()} ${profile.fullName}</p>
      <p class="site-footer__build">
        Feito com Vite e JavaScript puro: conteúdo como dados, HTML gerado no build.
        <a href="${links.sourceCode}" ${external}>Ver o código</a>
      </p>
      <a class="site-footer__top" href="#topo">Voltar ao topo ↑</a>
    </div>
  </footer>
`;

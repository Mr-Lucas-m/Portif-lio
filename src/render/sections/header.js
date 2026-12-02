import { html } from '../html.js';
import { icon } from '../icons.js';
import { links } from '../../content/profile.js';

export const navItems = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'cases', label: 'Cases' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' },
];

const navLinks = (className) =>
  navItems.map(({ id, label }) => html`<li><a class="${className}" href="#${id}" data-nav="${id}">${label}</a></li>`);

export const header = () => html`
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="site-header" data-header>
    <div class="container site-header__inner">
      <a class="brand" href="#topo" aria-label="LM, Lucas Marques: voltar ao início">
        <span class="brand__mark" aria-hidden="true">LM</span><span class="brand__dot" aria-hidden="true"></span>
      </a>
      <nav class="nav" aria-label="Seções">
        <ul class="nav__list">${navLinks('nav__link')}</ul>
      </nav>
      <div class="site-header__actions">
        <a class="btn btn--ghost btn--small" href="${links.cv}" download="${links.cvDownloadName}">
          <span>Currículo</span>${icon('download')}
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-mobile" data-menu-toggle>
          <span class="visually-hidden" data-menu-label>Abrir menu</span>
          <span class="menu-toggle__bars" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>
    <div class="scroll-progress" aria-hidden="true"><span data-progress></span></div>
  </header>
  <div class="menu-mobile" id="menu-mobile" data-menu inert>
    <nav aria-label="Seções (menu)">
      <ul class="menu-mobile__list">${navLinks('menu-mobile__link')}</ul>
    </nav>
    <a class="btn btn--primary" href="${links.cv}" download="${links.cvDownloadName}"><span>Baixar currículo</span>${icon('download')}</a>
  </div>
`;

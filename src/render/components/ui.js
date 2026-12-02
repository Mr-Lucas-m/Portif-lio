import { html, rich, external } from '../html.js';
import { icon } from '../icons.js';

// Cabeçalho comum das seções: índice em mono, título com ênfase em serifa e texto de apoio.
export const sectionHead = ({ index, eyebrow, title, lead, id }) => html`
  <header class="section-head">
    <p class="eyebrow" data-reveal><span class="eyebrow__index">${index}</span>${eyebrow}</p>
    <h2 class="section-title" id="${id}" data-reveal>${rich(title)}</h2>
    ${lead ? html`<p class="section-lead" data-reveal>${rich(lead)}</p>` : ''}
  </header>
`;

export const chips = (items, { label = 'Tecnologias' } = {}) => html`
  <ul class="chips" aria-label="${label}">
    ${items.map((item) => html`<li class="chip">${item}</li>`)}
  </ul>
`;

export const button = ({ href, label, iconName, variant = 'primary', download, externalLink = false }) => html`
  <a class="btn btn--${variant}" href="${href}" ${download ? html`download="${download}"` : ''} ${externalLink ? external : ''}>
    <span>${label}</span>${iconName ? icon(iconName) : ''}
  </a>
`;

export const textLink = ({ href, label, iconName = 'arrowUpRight' }) => html`
  <a class="text-link" href="${href}" ${external}>${label}${icon(iconName)}</a>
`;

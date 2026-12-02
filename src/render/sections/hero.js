import { html, rich, external } from '../html.js';
import { icon } from '../icons.js';
import { button } from '../components/ui.js';
import { profile, links, metrics, layers } from '../../content/profile.js';

const socials = [
  { href: links.github, label: 'GitHub', iconName: 'github' },
  { href: links.linkedin, label: 'LinkedIn', iconName: 'linkedin' },
  { href: `mailto:${links.email}`, label: 'E-mail', iconName: 'mail' },
];

// Pilha de camadas: as seis cores da paleta viram as camadas de um sistema.
const layerStack = () => html`
  <figure class="layers" data-layers>
    <ol class="layers__stack">
      ${layers.map(
        (layer, i) => html`
          <li class="layer" style="--i: ${i}">
            <span class="layer__id">${layer.id}</span>
            <span class="layer__name">${layer.name}</span>
            <span class="layer__tech">${layer.tech}</span>
          </li>
        `,
      )}
    </ol>
    <figcaption class="layers__caption">Da infraestrutura à interface: as camadas que eu construo.</figcaption>
  </figure>
`;

export const hero = () => html`
  <section class="hero" id="topo" aria-labelledby="hero-title">
    <div class="hero__light" aria-hidden="true"></div>
    <div class="container hero__grid">
      <div class="hero__copy">
        <p class="hero__status" data-enter style="--d: 0">
          <span class="pulse" aria-hidden="true"></span>
          ${profile.currentStatus} · ${profile.location}
        </p>
        <p class="hero__role" data-enter style="--d: 1">${profile.role} <span>${profile.focus}</span></p>
        <h1 class="hero__title" id="hero-title" data-enter style="--d: 2">
          <span class="hero__name">${profile.name}</span>
        </h1>
        <p class="hero__headline" data-enter style="--d: 3">${rich(profile.headline)}</p>
        <p class="hero__summary" data-enter style="--d: 4">${profile.summary}</p>
        <div class="hero__actions" data-enter style="--d: 5">
          ${button({ href: '#cases', label: 'Ver cases', iconName: 'arrowRight' })}
          ${button({ href: links.cv, label: 'Baixar currículo', iconName: 'download', variant: 'ghost', download: links.cvDownloadName })}
          <ul class="socials" aria-label="Perfis">
            ${socials.map(
              (s) => html`
                <li>
                  <a class="icon-btn" href="${s.href}" aria-label="${s.label}" ${s.href.startsWith('http') ? external : ''}>${icon(s.iconName)}</a>
                </li>
              `,
            )}
          </ul>
        </div>
      </div>
      ${layerStack()}
    </div>
    <div class="container">
      <dl class="metrics" aria-label="Números do trabalho atual">
        ${metrics.map(
          (m, i) => html`
            <div class="metric" data-enter style="--d: ${6 + i}">
              <dt class="metric__label">${m.label}</dt>
              <dd class="metric__value">${m.value}${m.suffix ? html`<span class="metric__suffix">${m.suffix}</span>` : ''}</dd>
            </div>
          `,
        )}
      </dl>
    </div>
  </section>
`;

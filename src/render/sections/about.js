import { html, rich, external } from '../html.js';
import { icon } from '../icons.js';
import { sectionHead } from '../components/ui.js';
import { about } from '../../content/profile.js';

export const aboutSection = () => html`
  <section class="section about" id="sobre" aria-labelledby="sobre-title">
    <div class="container split">
      ${sectionHead({
        index: '01',
        eyebrow: 'Sobre',
        id: 'sobre-title',
        title: 'Do modelo de dados *à tela.*',
      })}
      <div class="split__body">
        <div class="prose" data-reveal>
          ${about.paragraphs.map((p) => html`<p>${rich(p)}</p>`)}
        </div>

        <ol class="principles">
          ${about.principles.map(
            (item, i) => html`
              <li class="principle" data-reveal style="--d: ${i}">
                <span class="principle__index">0${i + 1}</span>
                <h3 class="principle__title">${item.title}</h3>
                <p class="principle__text">${item.text}</p>
              </li>
            `,
          )}
        </ol>

        <div class="credentials" data-reveal>
          <div class="credential">
            ${icon('book', 'credential__icon')}
            <div>
              <p class="credential__title">${about.education.course}</p>
              <p class="credential__meta">${about.education.institution} · ${about.education.detail}</p>
            </div>
          </div>
          <a class="credential credential--link" href="${about.certification.url}" ${external}>
            ${icon('award', 'credential__icon')}
            <div>
              <p class="credential__title">${about.certification.title}</p>
              <p class="credential__meta">${about.certification.issuer} · ver credencial ${icon('arrowUpRight')}</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>
`;

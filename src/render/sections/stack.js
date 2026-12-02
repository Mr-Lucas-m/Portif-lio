import { html } from '../html.js';
import { sectionHead } from '../components/ui.js';
import { stack } from '../../content/stack.js';

export const stackSection = () => html`
  <section class="section stack" id="stack" aria-labelledby="stack-title">
    <div class="container split">
      ${sectionHead({
        index: '05',
        eyebrow: 'Stack',
        id: 'stack-title',
        title: 'Ferramentas escolhidas *pelo problema.*',
        lead: 'Em destaque, o que uso no trabalho atual. O restante vem de experiências anteriores e projetos pessoais.',
      })}
      <div class="split__body">
        <p class="legend" data-reveal>
          <span class="chip chip--daily">Uso diário</span>
          <span class="chip">Experiência anterior</span>
        </p>
        <ol class="strata">
          ${stack.map(
            (group, i) => html`
              <li class="stratum" style="--i: ${i}" data-reveal>
                <h3 class="stratum__name"><span class="stratum__index">0${i + 1}</span>${group.layer}</h3>
                <ul class="chips" aria-label="${group.layer}">
                  ${group.items.map(
                    (item) => html`<li class="chip ${item.daily ? 'chip--daily' : ''}">${item.name}${item.daily ? html`<span class="visually-hidden"> (uso diário)</span>` : ''}</li>`,
                  )}
                </ul>
              </li>
            `,
          )}
        </ol>
      </div>
    </div>
  </section>
`;

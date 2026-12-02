import { html } from '../html.js';
import { icon } from '../icons.js';
import { sectionHead, chips, textLink } from '../components/ui.js';
import { diagram } from '../components/diagrams.js';
import { featuredCases, moreCases } from '../../content/cases.js';
import { profile } from '../../content/profile.js';

const caseMeta = (item, index) => html`
  <p class="case__meta">
    ${index ? html`<span class="case__index">${index}</span>` : ''}
    <span class="tag">${item.kind}</span>
    <span>${item.company}</span>
    ${item.status ? html`<span class="tag tag--live"><span class="pulse" aria-hidden="true"></span>${item.status}</span>` : ''}
  </p>
`;

const featured = (item, i) => html`
  <article class="case case--featured card card--feature" id="case-${item.id}" aria-labelledby="case-${item.id}-title" data-spotlight data-reveal>
    <header class="case__head">
      ${caseMeta(item, `0${i + 1}`)}
      <h3 class="case__title" id="case-${item.id}-title">${item.title}</h3>
      <p class="case__lead">${item.lead}</p>
    </header>
    <div class="case__grid">
      <dl class="case__story">
        <div><dt>Problema</dt><dd>${item.problem}</dd></div>
        <div><dt>Solução</dt><dd>${item.solution}</dd></div>
        <div><dt>Minha contribuição</dt><dd>${item.contribution}</dd></div>
      </dl>
      <div class="case__aside">
        ${diagram(item.diagram)}
        <dl class="numbers">
          ${item.numbers.map((n) => html`<div class="numbers__item"><dt>${n.label}</dt><dd>${n.value}</dd></div>`)}
        </dl>
      </div>
    </div>
    <details class="disclosure">
      <summary class="disclosure__summary">
        <span>Decisões técnicas</span><span class="disclosure__icon">${icon('plus')}</span>
      </summary>
      <div class="disclosure__body">
        <ul class="decisions">${item.decisions.map((d) => html`<li>${d}</li>`)}</ul>
      </div>
    </details>
    ${chips(item.stack, { label: `Stack do case ${item.title}` })}
  </article>
`;

const compact = (item) => html`
  <article class="case case--compact card" id="case-${item.id}" aria-labelledby="case-${item.id}-title" data-spotlight data-reveal>
    ${caseMeta(item)}
    <h3 class="case__title" id="case-${item.id}-title">${item.title}</h3>
    <dl class="case__story case__story--compact">
      <div><dt>Problema</dt><dd>${item.problem}</dd></div>
      <div><dt>Solução</dt><dd>${item.solution}</dd></div>
      <div><dt>Minha parte</dt><dd>${item.contribution}</dd></div>
    </dl>
    <div class="case__foot">
      ${chips(item.stack, { label: `Stack do case ${item.title}` })}
      ${item.repo ? textLink({ href: item.repo, label: 'Código no GitHub' }) : ''}
    </div>
  </article>
`;

export const casesSection = () => {
  const current = moreCases.filter((c) => c.company === profile.currentCompany);
  const previous = moreCases.filter((c) => c.company !== profile.currentCompany);
  return html`
    <section class="section cases" id="cases" aria-labelledby="cases-title">
      <div class="container">
        ${sectionHead({
          index: '03',
          eyebrow: 'Cases',
          id: 'cases-title',
          title: 'Problemas reais, *soluções em código.*',
          lead: 'Trabalho profissional primeiro, por relevância. Sem prints de sistemas internos nem dados de clientes: o que aparece aqui é a engenharia.',
        })}
        <div class="cases__featured">${featuredCases.map(featured)}</div>

        <div class="cases__group">
          <h3 class="group-title" data-reveal>Também na empresa atual</h3>
          <div class="cases__grid cases__grid--two">${current.map(compact)}</div>
        </div>

        <div class="cases__group">
          <h3 class="group-title" data-reveal>Antes, em outras empresas</h3>
          <div class="cases__grid cases__grid--three">${previous.map(compact)}</div>
        </div>
      </div>
    </section>
  `;
};

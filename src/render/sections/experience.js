import { html } from '../html.js';
import { icon } from '../icons.js';
import { sectionHead, chips } from '../components/ui.js';
import { experience } from '../../content/experience.js';

const fronts = (items) => html`
  <ul class="fronts" aria-label="Frentes de trabalho">
    ${items.map(
      (front, i) => html`
        <li>
          <a class="front" href="#case-${front.caseId}">
            <span class="front__index">0${i + 1}</span>
            <span class="front__name">${front.name}${icon('arrowRight')}</span>
            <span class="front__text">${front.text}</span>
          </a>
        </li>
      `,
    )}
  </ul>
`;

const job = (item) => html`
  <li class="job ${item.current ? 'job--current' : ''}" data-reveal>
    <div class="job__rail" aria-hidden="true"><span class="job__node"></span></div>
    <article class="job__body ${item.current ? 'card card--feature' : ''}" ${item.current ? 'data-spotlight' : ''}>
      <header class="job__head">
        <div>
          <h3 class="job__company">${item.company}</h3>
          <p class="job__role">${item.role}${item.note ? html` <span class="job__note">· ${item.note}</span>` : ''}</p>
        </div>
        ${item.current
          ? html`<span class="tag tag--live"><span class="pulse" aria-hidden="true"></span>${item.period}</span>`
          : item.period
            ? html`<span class="tag">${item.period}</span>`
            : ''}
      </header>
      <p class="job__summary">${item.summary}</p>
      ${item.fronts ? fronts(item.fronts) : ''}
      ${item.highlights
        ? html`<ul class="job__highlights">${item.highlights.map((h) => html`<li>${h}</li>`)}</ul>`
        : ''}
      ${chips(item.stack, { label: `Tecnologias usadas em ${item.company}` })}
    </article>
  </li>
`;

export const experienceSection = () => html`
  <section class="section experience" id="experiencia" aria-labelledby="experiencia-title">
    <div class="container split">
      ${sectionHead({
        index: '02',
        eyebrow: 'Experiência',
        id: 'experiencia-title',
        title: 'Sistemas feitos para *quem opera* o negócio.',
        lead: 'Do estágio em TI à plataforma de uma assessoria de investimentos, sempre construindo as ferramentas que o time usa para trabalhar.',
      })}
      <ol class="timeline split__body">${experience.map(job)}</ol>
    </div>
  </section>
`;

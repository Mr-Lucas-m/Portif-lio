import { html, external } from '../html.js';
import { icon } from '../icons.js';

const monthYear = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' });

const formatDate = (iso) => monthYear.format(new Date(iso)).replace('.', '').replace(' de ', '/');

// Mesmo template no build (skeleton) e no navegador (dados do GitHub), para o skeleton
// ocupar exatamente o lugar do conteúdo real.
export const repoCard = (repo, notes = {}) => {
  const note = notes[repo.name] || {};
  const description = note.text || repo.description || 'Repositório público, sem descrição.';
  return html`
    <li class="repo card" data-spotlight>
      <div class="repo__head">
        <span class="repo__lang"><span class="repo__dot" aria-hidden="true"></span>${repo.language || 'Código'}</span>
        ${repo.stargazers_count > 0
          ? html`<span class="repo__stars" aria-label="${repo.stargazers_count} estrelas">${icon('star')}${repo.stargazers_count}</span>`
          : ''}
      </div>
      <h3 class="repo__name">
        <a href="${repo.html_url}" ${external}>${note.title || repo.name}${icon('arrowUpRight')}</a>
      </h3>
      <p class="repo__desc">${description}</p>
      <p class="repo__meta">
        <span>Atualizado em <time datetime="${repo.pushed_at}">${formatDate(repo.pushed_at)}</time></span>
        ${note.demo ? html`<a class="repo__demo" href="${note.demo}" ${external}>Demo${icon('arrowUpRight')}</a>` : ''}
      </p>
    </li>
  `;
};

export const repoSkeleton = () => html`
  <li class="repo card repo--skeleton" aria-hidden="true">
    <div class="repo__head"><span class="skel skel--text" style="--w: 5.5rem"></span></div>
    <span class="skel skel--title" style="--w: 9rem"></span>
    <span class="skel skel--text" style="--w: 100%"></span>
    <span class="skel skel--text" style="--w: 70%"></span>
    <span class="skel skel--text skel--meta" style="--w: 8rem"></span>
  </li>
`;

export const repoSkeletons = (count = 6) => Array.from({ length: count }, repoSkeleton);

import { html } from '../html.js';
import { sectionHead, textLink } from '../components/ui.js';
import { repoSkeletons } from '../components/repo-card.js';
import { privateProjects } from '../../content/cases.js';
import { links } from '../../content/profile.js';

export const REPO_LIMIT = 6;

// A lista nasce como skeleton no HTML e é preenchida no navegador (src/client/github.js).
export const projectsSection = () => html`
  <section class="section projects" id="projetos" aria-labelledby="projetos-title">
    <div class="container">
      ${sectionHead({
        index: '04',
        eyebrow: 'Projetos pessoais',
        id: 'projetos-title',
        title: 'Código aberto, *lido ao vivo.*',
        lead: 'Projetos pessoais e de estudo, carregados agora da API do GitHub, do mais recente para o mais antigo.',
      })}
      <div class="repos" data-repos data-user="${links.githubUser}" data-limit="${REPO_LIMIT}" aria-busy="true">
        <ul class="repos__grid" data-repos-list>${repoSkeletons(REPO_LIMIT)}</ul>
        <div class="state" data-repos-state role="status" hidden></div>
        <noscript>
          <p class="state">Ative o JavaScript para ver os repositórios aqui, ou abra o <a href="${links.github}">perfil no GitHub</a>.</p>
        </noscript>
      </div>
      <div class="projects__foot" data-reveal>
        ${privateProjects.map(
          (p) => html`<p class="private-note"><span class="tag">Repositório privado</span><strong>${p.title}</strong> — ${p.text}</p>`,
        )}
        ${textLink({ href: links.github, label: 'Ver todos no GitHub' })}
      </div>
    </div>
  </section>
`;

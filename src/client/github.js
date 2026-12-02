import { html } from '../render/html.js';
import { icon } from '../render/icons.js';
import { repoCard, repoSkeletons } from '../render/components/repo-card.js';
import { repoNotes, hiddenRepos } from '../content/cases.js';

// Repositórios públicos lidos da API do GitHub, com skeleton, cache de sessão,
// timeout e estados de vazio e erro. Carrega só quando a seção se aproxima da tela.

const CACHE_KEY = 'gh-repos-v1';
const CACHE_TTL_MS = 60 * 60 * 1000;
const TIMEOUT_MS = 8000;

const readCache = () => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    return cached && Date.now() - cached.savedAt < CACHE_TTL_MS ? cached.repos : null;
  } catch {
    return null;
  }
};

const writeCache = (repos) => {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }));
  } catch {
    /* Armazenamento indisponível (modo privado): segue sem cache. */
  }
};

async function fetchRepos(user) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=30`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      const limited = response.status === 403 || response.status === 429;
      throw new Error(limited ? 'rate-limit' : `http-${response.status}`);
    }
    const data = await response.json();
    // Guarda só o que a interface usa.
    return data.map(({ name, html_url, description, language, stargazers_count, pushed_at, fork, archived }) => ({
      name,
      html_url,
      description,
      language,
      stargazers_count,
      pushed_at,
      fork,
      archived,
    }));
  } finally {
    clearTimeout(timer);
  }
}

const errorMessage = (error) => {
  if (error.name === 'AbortError') return 'O GitHub demorou demais para responder.';
  if (error.message === 'rate-limit') return 'O limite de consultas à API do GitHub foi atingido por agora.';
  if (!navigator.onLine) return 'Você parece estar sem conexão.';
  return 'Não foi possível carregar os repositórios do GitHub agora.';
};

export function initRepos() {
  const root = document.querySelector('[data-repos]');
  if (!root) return;

  const list = root.querySelector('[data-repos-list]');
  const state = root.querySelector('[data-repos-state]');
  const { user } = root.dataset;
  const limit = Number(root.dataset.limit) || 6;
  const profileUrl = `https://github.com/${user}`;

  // html`` serializa listas sem separador (Array#toString colocaria vírgulas).
  const showList = (items, loaded) => {
    list.innerHTML = html`${items}`.toString();
    list.classList.toggle('is-loaded', loaded);
    list.hidden = false;
    state.hidden = true;
    state.innerHTML = '';
  };

  const showState = (content) => {
    list.hidden = true;
    list.innerHTML = '';
    state.innerHTML = content.toString();
    state.hidden = false;
    root.setAttribute('aria-busy', 'false');
  };

  const render = (repos) => {
    const visible = repos
      .filter((repo) => !repo.fork && !repo.archived && !hiddenRepos.includes(repo.name))
      .slice(0, limit);

    if (!visible.length) {
      showState(html`
        <p class="state__title">${icon('github')}Nenhum repositório público por aqui ainda.</p>
        <p>Os projetos aparecem nesta seção assim que forem publicados no GitHub.</p>
        <a class="text-link" href="${profileUrl}" target="_blank" rel="noopener noreferrer">Abrir o perfil no GitHub${icon('arrowUpRight')}</a>
      `);
      return;
    }

    showList(
      visible.map((repo) => repoCard(repo, repoNotes)),
      true,
    );
    [...list.children].forEach((item, i) => item.style.setProperty('--i', i));
    root.setAttribute('aria-busy', 'false');
  };

  const load = async () => {
    const cached = readCache();
    if (cached) {
      render(cached);
      return;
    }

    root.setAttribute('aria-busy', 'true');
    showList(repoSkeletons(limit), false);
    try {
      const repos = await fetchRepos(user);
      writeCache(repos);
      render(repos);
    } catch (error) {
      showState(html`
        <p class="state__title">${icon('alert')}${errorMessage(error)}</p>
        <p>Os cases acima não dependem disso; a lista completa continua no GitHub.</p>
        <div class="state__actions">
          <button class="btn btn--ghost btn--small" type="button" data-repos-retry>${icon('refresh')}<span>Tentar de novo</span></button>
          <a class="text-link" href="${profileUrl}" target="_blank" rel="noopener noreferrer">Abrir no GitHub${icon('arrowUpRight')}</a>
        </div>
      `);
      state.querySelector('[data-repos-retry]')?.addEventListener('click', load, { once: true });
    }
  };

  // Só busca quando a seção está a ~600px de aparecer.
  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      load();
    },
    { rootMargin: '600px 0px' },
  );
  observer.observe(root);
}

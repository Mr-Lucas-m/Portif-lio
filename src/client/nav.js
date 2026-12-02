// Header: estado "rolado", barra de progresso e seção ativa no menu (scrollspy).

export function initNav() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    header.style.setProperty('--progress', progress.toFixed(4));
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();

  const links = [...document.querySelectorAll('[data-nav]')];
  const sections = [...new Set(links.map((a) => a.dataset.nav))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !sections.length) return;

  const setActive = (id) => {
    links.forEach((a) => {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  // Ativa a seção que cruza a faixa central da tela; o hero não ativa nenhum item.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id === 'topo' ? null : entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => observer.observe(section));
  const hero = document.getElementById('topo');
  if (hero) observer.observe(hero);
}

// Iluminação guiada pelo cursor: brilho nos cartões [data-spotlight] e deslocamento
// suave da luz do hero. Só em dispositivos com mouse e sem preferência por menos movimento.

export function initPointerLight() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches) return;

  let pending = null;
  let frame = 0;

  const apply = () => {
    frame = 0;
    const { x, y, target } = pending;
    const card = target instanceof Element ? target.closest('[data-spotlight]') : null;
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${x - rect.left}px`);
      card.style.setProperty('--my', `${y - rect.top}px`);
    }
  };

  document.addEventListener(
    'pointermove',
    (event) => {
      pending = { x: event.clientX, y: event.clientY, target: event.target };
      if (!frame) frame = requestAnimationFrame(apply);
    },
    { passive: true },
  );

  const hero = document.querySelector('.hero');
  const light = document.querySelector('.hero__light');
  if (!hero || !light || reduced.matches) return;

  hero.addEventListener(
    'pointermove',
    (event) => {
      const rect = hero.getBoundingClientRect();
      const dx = (event.clientX - rect.left) / rect.width - 0.5;
      const dy = (event.clientY - rect.top) / rect.height - 0.5;
      light.style.setProperty('--lx', `${(dx * 60).toFixed(1)}px`);
      light.style.setProperty('--ly', `${(dy * 40).toFixed(1)}px`);
    },
    { passive: true },
  );
}

// Copiar para a área de transferência com retorno visual e anúncio para leitores de tela.

const RESET_MS = 2200;

export function initCopy() {
  const status = document.querySelector('[data-copy-status]');

  document.querySelectorAll('[data-copy]').forEach((button) => {
    const label = button.querySelector('[data-copy-label]');
    const idleText = label?.textContent ?? '';
    let timer = 0;

    const show = (state, text, announcement) => {
      button.dataset.state = state;
      if (label) label.textContent = text;
      if (status) status.textContent = announcement;
      clearTimeout(timer);
      timer = setTimeout(() => {
        delete button.dataset.state;
        if (label) label.textContent = idleText;
      }, RESET_MS);
    };

    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        show('copied', 'Copiado', 'E-mail copiado para a área de transferência.');
      } catch {
        show('failed', 'Use o link ao lado', 'Não foi possível copiar. Use o link do e-mail.');
      }
    });
  });
}

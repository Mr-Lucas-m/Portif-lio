import { html, external } from '../html.js';
import { icon } from '../icons.js';
import { profile, links } from '../../content/profile.js';

const channels = [
  { href: links.github, iconName: 'github', label: 'GitHub', value: `@${links.githubUser}`, isExternal: true },
  { href: links.linkedin, iconName: 'linkedin', label: 'LinkedIn', value: 'Perfil profissional', isExternal: true },
  { href: links.whatsapp, iconName: 'whatsapp', label: 'WhatsApp', value: links.phoneDisplay, isExternal: true },
  { href: links.cv, iconName: 'download', label: 'Currículo', value: 'PDF para download', download: links.cvDownloadName },
];

export const contactSection = () => html`
  <section class="section contact" id="contato" aria-labelledby="contato-title">
    <div class="container">
      <div class="contact__panel card card--feature" data-spotlight data-reveal>
        <div class="contact__light" aria-hidden="true"></div>
        <p class="eyebrow"><span class="eyebrow__index">06</span>Contato</p>
        <h2 class="contact__title" id="contato-title">Tem um sistema para tirar do papel <em>— ou do legado?</em></h2>
        <p class="contact__lead">${profile.availability}. Respondo por e‑mail ou WhatsApp.</p>

        <div class="contact__email">
          <a class="contact__address" href="mailto:${links.email}">${links.email}</a>
          <button class="btn btn--ghost btn--small" type="button" data-copy="${links.email}">
            <span class="copy-icon" aria-hidden="true">${icon('copy', 'copy-icon__idle')}${icon('check', 'copy-icon__done')}</span>
            <span data-copy-label>Copiar e-mail</span>
          </button>
          <span class="visually-hidden" role="status" data-copy-status></span>
        </div>

        <ul class="channels">
          ${channels.map(
            (c) => html`
              <li>
                <a class="channel" href="${c.href}" ${c.isExternal ? external : ''} ${c.download ? html`download="${c.download}"` : ''}>
                  <span class="channel__icon">${icon(c.iconName)}</span>
                  <span class="channel__text">
                    <span class="channel__label">${c.label}</span>
                    <span class="channel__value">${c.value}</span>
                  </span>
                  ${icon('arrowUpRight', 'channel__arrow')}
                </a>
              </li>
            `,
          )}
        </ul>
        <p class="contact__location">${icon('pin')}${profile.location}</p>
      </div>
    </div>
  </section>
`;

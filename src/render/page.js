import { html } from './html.js';
import { iconSprite } from './icons.js';
import { header } from './sections/header.js';
import { hero } from './sections/hero.js';
import { aboutSection } from './sections/about.js';
import { experienceSection } from './sections/experience.js';
import { casesSection } from './sections/cases.js';
import { projectsSection } from './sections/projects.js';
import { stackSection } from './sections/stack.js';
import { contactSection } from './sections/contact.js';
import { footer } from './sections/footer.js';
import { profile, links } from '../content/profile.js';

// Corpo inteiro da página, gerado no build (e a cada requisição no dev) pelo plugin do vite.config.js.
export const renderBody = () =>
  html`
    ${iconSprite()} ${header()}
    <main id="conteudo" tabindex="-1">
      ${hero()} ${aboutSection()} ${experienceSection()} ${casesSection()} ${projectsSection()} ${stackSection()}
      ${contactSection()}
    </main>
    ${footer()}
  `.toString();

// Dados estruturados (schema.org) para buscadores.
export const renderJsonLd = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: profile.role,
    address: { '@type': 'PostalAddress', addressRegion: 'PA', addressCountry: 'BR' },
    email: `mailto:${links.email}`,
    sameAs: [links.github, links.linkedin],
  }).replace(/</g, '\\u003c');

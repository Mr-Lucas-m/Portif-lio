import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/hero.css';
import './styles/sections.css';

import { initNav } from './client/nav.js';
import { initMenu } from './client/menu.js';
import { initReveal } from './client/reveal.js';
import { initPointerLight } from './client/pointer-light.js';
import { initCopy } from './client/copy.js';
import { initRepos } from './client/github.js';

initNav();
initMenu();
initReveal();
initPointerLight();
initCopy();
initRepos();

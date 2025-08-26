import { createHeader } from './src/components/header.js';
import { createHero } from './src/components/hero.js';
import { createAbout } from './src/components/about.js';
import { createServices } from './src/components/services.js';
import { createContact } from './src/components/contact.js';
import { createFooter } from './src/components/footer.js';

document.getElementById('app').innerHTML = `
  ${createHeader()}
  ${createHero()}
  ${createAbout()}
  ${createServices()}
  ${createContact()}
  ${createFooter()}
`;

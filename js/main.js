import { initMobileMenu } from './modules/mobileMenu.js';
import { initNavbarScroll } from './modules/navbarScroll.js';
import { initAccordion } from './modules/accordion.js';
import { initTheme } from './modules/theme.js';
import { initPricingToggle } from './modules/pricingToggle.js';
import { initSlider } from './modules/slider.js';
import { initScrollReveal } from './modules/scrollReveal.js';

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNavbarScroll();
  initAccordion();
  initTheme();
  initPricingToggle();
  initSlider();
  initScrollReveal();
});
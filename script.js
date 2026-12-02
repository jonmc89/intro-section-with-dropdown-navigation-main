const mobileMenuBtnEl = document.getElementById('mobileMenuBtn');
const mobileMenuEl = document.getElementById('mobileMenu');
const menuIconEl = document.getElementById('menuIcon');
const overlayEl = document.getElementById('overlay');

mobileMenuBtnEl.addEventListener('click', () => {
  if (mobileMenuBtnEl.getAttribute('aria-expanded') === 'false') {
    mobileMenuEl.hidden = false;
    mobileMenuEl.inert = false;
    mobileMenuBtnEl.setAttribute('aria-expanded', 'true');
    overlayEl.classList.add('overlay-visible');
    mobileMenuEl.classList.add('show-mobile-nav');
  } else {
    mobileMenuEl.hidden = true;
    mobileMenuEl.inert = true;
    mobileMenuBtnEl.setAttribute('aria-expanded', 'false');
    overlayEl.classList.remove('overlay-visible');
    mobileMenuEl.classList.remove('show-mobile-nav');
  }

  menuIconEl.src = menuIconEl.src.includes('icon-menu.svg')
    ? './images/icon-close-menu.svg'
    : './images/icon-menu.svg';
});

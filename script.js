// Variables

const mobileMenuBtnEl = document.getElementById('mobileMenuBtn');
const mobileMenuEl = document.getElementById('mobileMenu');
const menuIconEl = document.getElementById('menuIcon');
const overlayEl = document.getElementById('overlay');
const featuresListItemEL = document.getElementById('featuresListItem');
const featuresArrowDownEL = document.getElementById('featuresArrowDown');
const featuresDropDownEl = document.getElementById('featuresMenu');
const companyDropDownEl = document.getElementById('companyMenu');
const companyArrowDownEl = document.getElementById('companyArrowDown');
const companyListItemEl = document.getElementById('companyListItem');

// Mobile Menu

mobileMenuBtnEl.addEventListener('click', () => {
  if (mobileMenuBtnEl.getAttribute('aria-expanded') === 'false') {
    mobileMenuEl.inert = false;
    mobileMenuBtnEl.setAttribute('aria-expanded', 'true');
    overlayEl.classList.add('overlay-visible');
    mobileMenuEl.classList.add('show-mobile-nav');
  } else {
    mobileMenuEl.inert = true;
    mobileMenuBtnEl.setAttribute('aria-expanded', 'false');
    overlayEl.classList.remove('overlay-visible');
    mobileMenuEl.classList.remove('show-mobile-nav');
  }

  menuIconEl.src = menuIconEl.src.includes('icon-menu.svg')
    ? './images/icon-close-menu.svg'
    : './images/icon-menu.svg';
});

// Features Drop Down Menu

featuresListItemEL.addEventListener('click', () => {
  if (featuresListItemEL.getAttribute('aria-expanded') === 'false') {
    featuresDropDownEl.inert = false;
    featuresListItemEL.setAttribute('aria-expanded', 'true');
    featuresDropDownEl.classList.add('show-features-drop-down');
    featuresArrowDownEL.classList.add('arrow-rotate');
  } else {
    featuresDropDownEl.inert = true;
    featuresListItemEL.setAttribute('aria-expanded', 'false');
    featuresDropDownEl.classList.remove('show-features-drop-down');
    featuresArrowDownEL.classList.remove('arrow-rotate');
  }
});

// Company Drop Down Menu

companyListItemEl.addEventListener('click', () => {
  if (companyListItemEl.getAttribute('aria-expanded') === 'false') {
    companyDropDownEl.inert = false;
    companyListItemEl.setAttribute('aria-expanded', 'true');
    companyDropDownEl.classList.add('show-features-drop-down');
    companyArrowDownEl.classList.add('arrow-rotate');
  } else {
    companyDropDownEl.inert = true;
    companyListItemEl.setAttribute('aria-expanded', 'false');
    companyDropDownEl.classList.remove('show-features-drop-down');
    companyArrowDownEl.classList.remove('arrow-rotate');
  }
});

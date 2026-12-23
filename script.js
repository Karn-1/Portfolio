const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');

function updateThemeControls() {
  const dark = root.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  themeColor.setAttribute('content', dark ? '#191b20' : '#ffffff');
}

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  try {
    localStorage.setItem('portfolio-theme', nextTheme);
  } catch {}
  updateThemeControls();
});

updateThemeControls();

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

function setMenuOpen(open) {
  navigation.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) setMenuOpen(false);
});

window.matchMedia('(min-width: 681px)').addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false);
});

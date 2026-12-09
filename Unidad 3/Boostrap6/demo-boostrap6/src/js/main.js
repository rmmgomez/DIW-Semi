// Import our custom CSS
import '../scss/styles.scss'

// Import all of Bootstrap’s JS
import * as bootstrap from 'bootstrap'

// Alternar entre tema claro y oscuro
const toggleThemeBtn = document.getElementById('toggleThemeBtn')

toggleThemeBtn?.addEventListener('click', () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-bs-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-bs-theme', nextTheme);
});

// permitir cerrar los chips interactivos al pulsar la X
document.querySelectorAll('.chip-dismiss').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.closest('.chip')?.remove();
  });
});
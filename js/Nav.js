// Bên trong file Nav.js
export function initNav() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const navMobile = document.getElementById('nav-mobile');

  if (hamburgerBtn && navMobile) {
    hamburgerBtn.addEventListener('click', () => {
      navMobile.classList.toggle('hidden');
      navMobile.classList.toggle('active');
      hamburgerBtn.setAttribute(
        'aria-expanded',
        String(!navMobile.classList.contains('hidden'))
      );
    });
  }
}

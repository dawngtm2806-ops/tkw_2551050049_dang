/**
 * Module điều khiển Menu Mobile
 */
export function initMobileMenu() {
  const toggleBtn = document.querySelector('.hamburger-btn');
  const navMobile = document.getElementById('nav-mobile');

  if (!toggleBtn || !navMobile) return;

  function openMenu() {
    toggleBtn.setAttribute('aria-expanded', 'true');
    navMobile.classList.remove('hidden');
  }

  function closeMenu() {
    toggleBtn.setAttribute('aria-expanded', 'false');
    navMobile.classList.add('hidden');
  }

  function toggleMenu() {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Sự kiện Click vào nút Hamburger
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Đóng khi nhấn phím ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggleBtn.focus(); // Trả focus về nút bấm
    }
  });

  // Đóng khi click ra ngoài
  document.addEventListener('click', (e) => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded && !navMobile.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeMenu();
    }
  });
}
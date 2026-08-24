const THEME_STORAGE_KEY = 'f4f-theme';

export function initTheme() {
  const toggleButton = document.querySelector('.theme-toggle');
  if (!toggleButton) return;

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const initialTheme = savedTheme ?? 'dark';

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    
    // Đổi class cho cả body và html để đồng bộ CSS cũ lẫn Tailwind
    document.body.classList.toggle('light-mode', isLight);
    document.documentElement.classList.toggle('dark', !isLight);

    toggleButton.setAttribute('aria-pressed', String(!isLight));
    toggleButton.setAttribute(
      'aria-label',
      isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'
    );

    const iconSpan = toggleButton.querySelector('span');
    if (iconSpan) {
      iconSpan.textContent = isLight ? '☾' : '☀';
    }
  };

  applyTheme(initialTheme);

  toggleButton.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}
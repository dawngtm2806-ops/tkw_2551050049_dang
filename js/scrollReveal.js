/**
 * Module Scroll Reveal hiệu ứng lộ dần khi cuộn
 */
export function initScrollReveal() {
  // Kiểm tra cài đặt giảm chuyển động của hệ thống người dùng
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealElements = document.querySelectorAll('.reveal-on-scroll, .stat-box');
  if (revealElements.length === 0) return;

  if (prefersReducedMotion) {
    // Nếu người dùng bật reduced-motion -> Hiện tất cả ngay lập tức
    revealElements.forEach((el) => {
      el.classList.add('is-revealed', 'show');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed', 'show');
          obs.unobserve(entry.target); // Chỉ chạy animation 1 lần
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
}
/**
 * Module Accordion FAQ (Chỉ mở 1 item duy nhất)
 */
export function initAccordion() {
  const accordionContainer = document.querySelector('.faq-accordion');
  if (!accordionContainer) return;

  const items = accordionContainer.querySelectorAll('.faq-item');

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');

    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Đóng tất cả các mục khác
      items.forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector('.faq-trigger');
        if (otherTrigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
        }
        otherItem.classList.remove('is-active');
      });

      // Bật/tắt mục hiện tại
      if (!isExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        item.classList.add('is-active');
      }
    });
  });
}
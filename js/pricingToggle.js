/**
 * Module chuyển đổi Bảng Giá (Theo tháng / Theo năm)
 */
export function initPricingToggle() {
  const toggleBtn = document.querySelector('.pricing-toggle-btn');
  const priceElements = document.querySelectorAll('[data-price-monthly]');

  if (!toggleBtn || priceElements.length === 0) return;

  const formatter = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  });

  function updatePrices(isYearly) {
    priceElements.forEach((el) => {
      const monthly = parseFloat(el.getAttribute('data-price-monthly'));
      const yearly = parseFloat(el.getAttribute('data-price-yearly'));

      const targetPrice = isYearly ? yearly : monthly;
      
      // Sử dụng textContent để chống XSS và không dùng innerHTML
      el.textContent = formatter.format(targetPrice);
    });
  }

  toggleBtn.addEventListener('click', () => {
    const isYearly = toggleBtn.getAttribute('aria-checked') === 'true';
    const newState = !isYearly;

    toggleBtn.setAttribute('aria-checked', String(newState));
    updatePrices(newState);
  });

  // Khởi tạo ban đầu
  updatePrices(toggleBtn.getAttribute('aria-checked') === 'true');
}
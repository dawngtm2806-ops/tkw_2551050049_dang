export function initCertificateModal() {
  const dialog = document.getElementById('certificate-modal');
  const openButton = document.querySelector('.certificate-link');
  const closeButton = dialog?.querySelector('.certificate-close');

  if (!dialog || !openButton || !closeButton) return;

  openButton.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('.certificate-cta')?.addEventListener('click', () => dialog.close());
}

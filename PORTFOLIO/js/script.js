const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Preview overlay behavior
(() => {
  const overlay = document.getElementById('previewOverlay');
  const previewImage = document.getElementById('previewImage');
  const previewTitle = document.getElementById('previewTitle');
  const previewDescription = document.getElementById('previewDescription');
  const closeBtn = document.getElementById('previewClose');

  if (!overlay || !previewImage) return;

  function openPreview({ src, title = '', description = '' }) {
    previewImage.src = src;
    previewImage.alt = title || '';
    previewTitle.textContent = title || '';
    previewDescription.textContent = description || '';
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
  }

  function closePreview() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    previewImage.src = '';
  }

  // Click handlers for thumbnails and profile
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('.work-thumb, .profile-photo')) {
      const src = target.getAttribute('src') || '';
      const title = target.getAttribute('data-title') || target.getAttribute('alt') || '';
      const description = target.getAttribute('data-description') || '';
      openPreview({ src, title, description });
    }

    // close when clicking backdrop
    if (target.classList.contains('preview-backdrop')) {
      closePreview();
    }
  });

  closeBtn?.addEventListener('click', closePreview);

  // close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closePreview();
    }
  });
})();

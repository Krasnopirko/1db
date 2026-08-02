const quoteToggle = document.querySelector('#quote-toggle');
const quoteSource = document.querySelector('#quote-source');
const currentYear = document.querySelector('#current-year');
const aboutModal = document.querySelector('#about-modal');
const aboutDialog = aboutModal?.querySelector('.about-modal');
const openAboutButtons = document.querySelectorAll('[data-open-about]');
const closeAboutButtons = document.querySelectorAll('[data-close-about]');
const copyCardButton = document.querySelector('#copy-card');
const cardNumber = document.querySelector('#bank-card-number');
const copyStatus = document.querySelector('#copy-status');
let lastFocusedElement = null;

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (quoteToggle && quoteSource) {
  quoteToggle.addEventListener('click', () => {
    const isOpen = quoteToggle.getAttribute('aria-expanded') === 'true';
    quoteToggle.setAttribute('aria-expanded', String(!isOpen));
    quoteSource.setAttribute('aria-hidden', String(isOpen));
    quoteSource.classList.toggle('is-visible', !isOpen);
  });
}

function openAboutModal() {
  if (!aboutModal) return;
  lastFocusedElement = document.activeElement;
  aboutModal.hidden = false;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => aboutModal.classList.add('is-visible'));
  aboutDialog?.focus();
}

function closeAboutModal() {
  if (!aboutModal) return;
  aboutModal.classList.remove('is-visible');
  document.body.classList.remove('modal-open');
  window.setTimeout(() => {
    aboutModal.hidden = true;
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }, 180);
}

openAboutButtons.forEach((button) => button.addEventListener('click', openAboutModal));
closeAboutButtons.forEach((button) => button.addEventListener('click', closeAboutModal));

aboutModal?.addEventListener('click', (event) => {
  if (event.target === aboutModal) closeAboutModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && aboutModal && !aboutModal.hidden) closeAboutModal();
});

copyCardButton?.addEventListener('click', async () => {
  const value = cardNumber?.textContent?.replace(/\s+/g, '') || '4874100031125068';
  try {
    await navigator.clipboard.writeText(value);
    copyStatus.textContent = 'Номер картки скопійовано';
    copyCardButton.textContent = 'Скопійовано';
  } catch {
    copyStatus.textContent = 'Скопіюйте номер картки вручну';
  }

  window.setTimeout(() => {
    copyStatus.textContent = '';
    copyCardButton.textContent = 'Копіювати';
  }, 2200);
});


const bookDownloadTriggers = document.querySelectorAll('.book-download-button');
const supportDownloadModal = document.querySelector('#support-download-modal');
const supportDownloadDialog = supportDownloadModal?.querySelector('.support-download-dialog');
const supportDownloadYes = document.querySelector('#support-download-yes');
const supportDownloadNo = document.querySelector('#support-download-no');
const supportDownloadCloseButtons = document.querySelectorAll('[data-support-close]');
const supportDonateUrl = 'https://send.monobank.ua/jar/76bqXFxMmb';
let supportDownloadLastFocus = null;
let pendingBookDownloadTrigger = null;

function startBookDownload() {
  if (!pendingBookDownloadTrigger) return;

  const downloadLink = document.createElement('a');
  downloadLink.href = pendingBookDownloadTrigger.href;
  downloadLink.download = pendingBookDownloadTrigger.getAttribute('download') || '';
  downloadLink.style.display = 'none';
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
}

function openSupportDownloadModal(event) {
  if (!supportDownloadModal) return;
  event?.preventDefault();
  pendingBookDownloadTrigger = event?.currentTarget instanceof HTMLAnchorElement ? event.currentTarget : null;
  supportDownloadLastFocus = document.activeElement;
  supportDownloadModal.hidden = false;
  document.body.classList.add('download-modal-open');
  requestAnimationFrame(() => supportDownloadModal.classList.add('is-visible'));
  supportDownloadDialog?.focus();
}

function closeSupportDownloadModal() {
  if (!supportDownloadModal) return;
  supportDownloadModal.classList.remove('is-visible');
  document.body.classList.remove('download-modal-open');
  window.setTimeout(() => {
    supportDownloadModal.hidden = true;
    if (supportDownloadLastFocus instanceof HTMLElement) supportDownloadLastFocus.focus();
    pendingBookDownloadTrigger = null;
  }, 180);
}

bookDownloadTriggers.forEach((button) => button.addEventListener('click', openSupportDownloadModal));

supportDownloadYes?.addEventListener('click', () => {
  window.open(supportDonateUrl, '_blank', 'noopener,noreferrer');
  startBookDownload();
  closeSupportDownloadModal();
});

supportDownloadNo?.addEventListener('click', () => {
  startBookDownload();
  closeSupportDownloadModal();
});

supportDownloadCloseButtons.forEach((button) => {
  button.addEventListener('click', closeSupportDownloadModal);
});

supportDownloadModal?.addEventListener('click', (event) => {
  if (event.target === supportDownloadModal) closeSupportDownloadModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && supportDownloadModal && !supportDownloadModal.hidden) {
    closeSupportDownloadModal();
  }
});


// Load the exact public YouTube title for related-material cards when available.
async function hydrateYoutubeTitles() {
  const cards = document.querySelectorAll('[data-youtube-id]');
  await Promise.all(Array.from(cards, async (card) => {
    const videoId = card.getAttribute('data-youtube-id');
    const titleNode = card.querySelector('[data-youtube-title]');
    if (!videoId || !titleNode) return;

    const videoUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(videoUrl)}&format=json`;
    try {
      const response = await fetch(endpoint, { mode: 'cors' });
      if (!response.ok) return;
      const data = await response.json();
      if (typeof data.title === 'string' && data.title.trim()) {
        titleNode.textContent = data.title.trim();
        card.setAttribute('aria-label', `Відкрити відео «${data.title.trim()}» на YouTube`);
      }
    } catch {
      // The static Ukrainian fallback title remains visible if YouTube blocks the request.
    }
  }));
}

hydrateYoutubeTitles();
